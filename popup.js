const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];
let currentTab = null;
let tabId = null;
let eduPolicy = { order: "auto", highSchool: "auto", onlyHighest: false };

function escapeHtml(value = "") {
  const node = document.createElement("div");
  node.textContent = value;
  return node.innerHTML;
}

function historyKey(record) {
  return String(record.company || record.site || "").trim().toLocaleLowerCase("zh-CN");
}

function latestByCompany(records) {
  const latest = new Map();
  records.forEach((record, index) => {
    const key = historyKey(record) || `__record_${index}`;
    const parsedTime = Date.parse(String(record.time || "").replace(/年|月/g, "/").replace(/日/g, ""));
    const candidate = { record, index, timestamp: Number.isNaN(parsedTime) ? 0 : parsedTime };
    const current = latest.get(key);
    if (!current || candidate.timestamp > current.timestamp ||
      (candidate.timestamp === current.timestamp && candidate.index < current.index)) {
      latest.set(key, candidate);
    }
  });
  return [...latest.values()]
    .sort((left, right) => right.timestamp - left.timestamp || left.index - right.index)
    .map(item => item.record);
}

function hasActiveAiProvider(settings = {}) {
  const providers = Array.isArray(settings.aiProviders) ? settings.aiProviders : [];
  if (providers.some(provider =>
    provider.enabled !== false && provider.apiBase && provider.model && provider.apiKey
  )) return true;
  return Boolean(settings.apiConfigured || (settings.apiKey && settings.model));
}

function pageHost(url) {
  try {
    return new URL(url).hostname.replace(/^www\./, "") || "当前页面";
  } catch {
    return "当前页面";
  }
}

function syncEduChips() {
  const presetKey = eduPolicy.onlyHighest ? "only_highest"
    : (eduPolicy.order === "auto" && eduPolicy.highSchool === "auto") ? "auto"
    : (eduPolicy.order === "desc" && eduPolicy.highSchool === "exclude") ? "desc_no_hs"
    : (eduPolicy.order === "desc" && eduPolicy.highSchool === "include") ? "desc_hs"
    : (eduPolicy.order === "asc" && eduPolicy.highSchool === "include") ? "asc_hs"
    : "";
  $$("#popupEduChips .chip").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.preset === presetKey);
  });
}

async function saveSettingsPatch(patch) {
  const { settings = {} } = await chrome.storage.local.get(["settings"]);
  await chrome.storage.local.set({ settings: { ...settings, ...patch } });
}

async function init() {
  $("#buildVersion").textContent = `v${chrome.runtime.getManifest().version}`;
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  currentTab = tab;
  tabId = tab?.id;
  const { profiles = [], activeProfileId, settings = {}, fillHistory = [], education = [], family = [] } =
    await chrome.storage.local.get(["profiles", "activeProfileId", "settings", "fillHistory", "education", "family"]);

  eduPolicy = { order: "auto", highSchool: "auto", onlyHighest: false, ...(settings.educationPolicy || {}) };
  $("#strictMode").checked = settings.strictMode !== false;
  syncEduChips();

  profiles.forEach(profile => {
    $("#profile").add(new Option(profile.name, profile.id, profile.id === activeProfileId, profile.id === activeProfileId));
  });
  if (!profiles.length) {
    $("#profile").add(new Option("请先创建简历版本", ""));
    $("#profile").disabled = true;
  }

  const updateResumeMeta = () => {
    const profile = profiles.find(item => item.id === $("#profile").value);
    if (!profile) {
      $("#target").textContent = "前往「资料与版本」录入简历信息";
      return;
    }
    const attachment = profile.attachment ? ` · ${profile.attachment}` : "";
    $("#target").textContent = `教育 ${education.length} 段 · 实习 ${profile.work?.length || 0} 段 · 家庭 ${family.length} 人${attachment}`;
  };
  updateResumeMeta();

  $("#profile").onchange = async () => {
    await chrome.storage.local.set({ activeProfileId: $("#profile").value });
    updateResumeMeta();
  };

  const apiConfigured = hasActiveAiProvider(settings);
  $("#apiStatus").textContent = apiConfigured ? "AI脱敏" : "纯本地";
  $("#apiStatus").className = `pill ${apiConfigured ? "green" : "gray"}`;
  $("#site").textContent = pageHost(tab?.url);

  const compactHistory = latestByCompany(fillHistory);
  if (compactHistory.length !== fillHistory.length) {
    await chrome.storage.local.set({ fillHistory: compactHistory });
  }
  if (compactHistory[0]) showHistory(compactHistory[0]);
  await scan();
}

async function send(type, payload = {}) {
  if (!tabId) return { error: "未找到当前标签页" };
  try {
    return await chrome.tabs.sendMessage(tabId, { type, ...payload });
  } catch (error) {
    const message = String(error?.message || error);
    if (/Receiving end does not exist|Could not establish connection|message port closed/i.test(message)) {
      try {
        await chrome.scripting.executeScript({ target: { tabId, allFrames: true }, files: ["content.js"] });
        await new Promise(resolve => setTimeout(resolve, 130));
        return await chrome.tabs.sendMessage(tabId, { type, ...payload });
      } catch (injectError) {
        return { error: `当前页面不支持脚本注入：${injectError.message || injectError}` };
      }
    }
    return { error: `通信失败：${message}` };
  }
}

async function scan() {
  const result = await send("SCAN_FORM", {
    educationPolicy: eduPolicy,
    strictMode: $("#strictMode").checked,
    skipAi: true
  });
  $("#detected").textContent = result?.total != null ? `${result.count}/${result.total}` : (result?.count ?? 0);
  $("#undo").disabled = !result?.canUndo;
  if (result?.educationPlan) {
    $("#eduHintInline").textContent = result.educationPlan.detectedHints?.length
      ? "已识别页面要求"
      : result.educationPlan.summaryText;
  }
  if (result?.error) show([{ label: result.error, state: "gray" }]);
}

function show(items) {
  $("#results").innerHTML = items.length
    ? items.slice(0, 40).map(item => `<div class="result-item"><span class="pill ${item.state || "gray"}">${escapeHtml(item.status || "提示")}</span><span>${escapeHtml(item.label)}</span></div>`).join("")
    : "<div class='muted'>没有可填写字段。</div>";
}

function showHistory(history) {
  $("#resultSummary").textContent = `匹配 ${history.matched?.length || 0} · 未匹配 ${history.unmatched?.length || 0}`;
  const rows = [
    ...(history.matched || []).map(label => ({ status: "已填", state: "green", label })),
    ...(history.unmatched || []).map(label => ({ status: "核对", state: "yellow", label })),
    ...(history.skipped || []).map(label => ({ status: "跳过", state: "gray", label }))
  ];
  show(rows);
}

async function resolveCompany(tab, hostname) {
  try {
    const result = await chrome.runtime.sendMessage({
      type: "RESOLVE_COMPANIES",
      records: [{ id: "current", hostname, url: tab?.url || "", title: tab?.title || "" }]
    });
    return result?.resolutions?.find(item => item.id === "current")?.company || "";
  } catch {
    return "";
  }
}

async function runFill(mode, button) {
  const { settings = {} } = await chrome.storage.local.get(["settings"]);
  const buttons = [$("#fill"), $("#supplement"), $("#bgFill")];
  buttons.forEach(item => item.disabled = true);
  const labelNode = button.querySelector("span") || button;
  const original = labelNode.textContent;
  labelNode.textContent = "填写中…";
  try {
    const result = await send("FILL_FORM", {
      mode,
      uploadResume: false,
      educationPolicy: eduPolicy,
      strictMode: $("#strictMode").checked,
      fillFamily: settings.fillFamily !== false
    });
    const items = result?.items || [{ label: result?.error || "填写失败", state: "gray" }];
    show(items);
    $("#undo").disabled = !result?.canUndo;

    if (!result?.error) {
      const matched = items.filter(item => /已填写|已选择|已上传/.test(item.status || "")).map(item => item.label);
      const unmatched = items.filter(item => /未匹配|未找到|待确认|资料缺失/.test((item.status || "") + item.label)).map(item => item.label);
      const skipped = items.filter(item => /跳过/.test(item.status || "")).map(item => item.label);
      const site = pageHost(currentTab?.url);
      const company = await resolveCompany(currentTab, site);
      const record = {
        company,
        site,
        url: currentTab?.url || "",
        pageTitle: currentTab?.title || "",
        time: new Date().toLocaleString(),
        status: unmatched.length ? "未完成" : "已完成",
        note: "",
        matched,
        unmatched,
        skipped,
        profile: result.profile,
        mode
      };
      const store = await chrome.storage.local.get(["fillHistory"]);
      const key = historyKey(record);
      const history = [record, ...(store.fillHistory || []).filter(item => historyKey(item) !== key)].slice(0, 100);
      await chrome.storage.local.set({ fillHistory: history });
      showHistory(record);
    }
    await scan();
  } finally {
    labelNode.textContent = original;
    buttons.forEach(item => item.disabled = false);
  }
}

$("#openSidePanel").onclick = async () => {
  try {
    if (chrome.sidePanel?.open && currentTab?.windowId) {
      await chrome.sidePanel.open({ windowId: currentTab.windowId });
      window.close();
      return;
    }
  } catch {}
  chrome.tabs.create({ url: chrome.runtime.getURL("sidepanel.html") });
};

$$("#popupEduChips .chip").forEach(btn => {
  btn.onclick = async () => {
    const p = btn.dataset.preset;
    if (p === "auto") eduPolicy = { order: "auto", highSchool: "auto", onlyHighest: false };
    else if (p === "desc_no_hs") eduPolicy = { order: "desc", highSchool: "exclude", onlyHighest: false };
    else if (p === "desc_hs") eduPolicy = { order: "desc", highSchool: "include", onlyHighest: false };
    else if (p === "asc_hs") eduPolicy = { order: "asc", highSchool: "include", onlyHighest: false };
    syncEduChips();
    await saveSettingsPatch({ educationPolicy: eduPolicy });
    await scan();
  };
});

$("#strictMode").onchange = () => saveSettingsPatch({ strictMode: $("#strictMode").checked });
$("#scan").onclick = scan;
$("#fill").onclick = () => runFill("full", $("#fill"));
$("#supplement").onclick = () => runFill("supplement", $("#supplement"));
$("#undo").onclick = async () => {
  const res = await send("UNDO_LAST_FILL");
  $("#undo").disabled = true;
  show([{ status: "已撤销", state: "green", label: `已恢复 ${res?.restored || 0} 个控件原值` }]);
};

$("#bgFill").onclick = async () => {
  if (!currentTab?.id || !/^https?:\/\//i.test(currentTab.url || "")) {
    show([{ status: "提示", state: "yellow", label: "当前页面不支持后台填写" }]);
    return;
  }
  const { settings = {} } = await chrome.storage.local.get(["settings"]);
  const res = await chrome.runtime.sendMessage({
    type: "BG_ENQUEUE_FILL",
    tabs: [{ tabId: currentTab.id, title: currentTab.title, url: currentTab.url }],
    mode: "supplement",
    uploadResume: false,
    educationPolicy: eduPolicy,
    strictMode: $("#strictMode").checked,
    fillFamily: settings.fillFamily !== false
  });
  if (res?.ok) {
    $("#resultSummary").textContent = "后台执行中";
    show([{ status: "后台队列", state: "green", label: "已开始后台静默填写，你可以切去别的标签页，填完后自动通知" }]);
  } else {
    show([{ status: "失败", state: "yellow", label: res?.error || "加入后台失败" }]);
  }
};

$("#manage").onclick = () => chrome.runtime.sendMessage({ type: "OPEN_OPTIONS" });
$("#mailTasks").onclick = () => chrome.runtime.sendMessage({ type: "OPEN_MAIL" });
$("#reloadOta").onclick = () => chrome.runtime.sendMessage({ type: "OTA_RELOAD_EXTENSION" }).catch(() => chrome.runtime.reload());
chrome.runtime.sendMessage({ type: "OTA_CHECK_UPDATE" }).then(res => {
  if (res?.hasUpdate) {
    $("#reloadOta").textContent = `↑ 升级 v${res.diskVersion}`;
    $("#reloadOta").style.color = "#059669";
  }
}).catch(() => {});
init();
