const $ = sel => document.querySelector(sel);
const $$ = sel => [...document.querySelectorAll(sel)];

let activeTab = null;
let storeData = {};
let lastReviewItems = [];
let lastPendingItems = [];
let lastDiagnostics = [];
let lastFillDiagUrl = "";
let currentFilter = "all";
let currentDiagFilter = "all";
let currentQuickCat = "all";
let eduPolicy = { order: "auto", highSchool: "auto", onlyHighest: false };
let lastScanEduPlan = null;
let toastTimer = null;

const QUICK_OTA_TARGETS = [
  ["name", "姓名"], ["gender", "性别"], ["birthDate", "出生日期"], ["phone", "手机号"],
  ["email", "电子邮箱"], ["identityNumber", "身份证号"], ["ethnicity", "民族"],
  ["politics", "政治面貌"], ["partyDate", "入党/入团时间"], ["nativePlace", "籍贯"],
  ["birthplace", "生源地"], ["household", "户籍所在地"], ["currentCity", "现居住地"],
  ["address", "通信地址"], ["archiveLocation", "档案所在地"], ["partyOrgLocation", "党组织所在地"],
  ["isFreshGraduate", "是否应届生"], ["gaokaoScore", "高考成绩"], ["gaokaoProvince", "高考省份"],
  ["gaokaoType", "高考科类"], ["englishLevel", "英语等级"], ["englishScore", "英语成绩"],
  ["computerLevel", "计算机等级"], ["expectedRole", "期望岗位"], ["expectedCity", "期望城市"],
  ["expectedSalary", "期望薪资"], ["willingAdjust", "是否服从调剂"], ["willingRelocate", "是否接受异地"],
  ["relativesAtCompany", "亲属在职情况"], ["studentCadre", "在校职务"], ["rewardPunishment", "奖惩情况"],
  ["emergencyContactName", "紧急联系人"], ["emergencyContactRelation", "紧急联系人关系"],
  ["emergencyContactPhone", "紧急联系人电话"], ["school", "学校"], ["college", "学院"],
  ["major", "专业"], ["educationLevel", "学历"], ["degree", "学位"], ["educationType", "学习形式"],
  ["graduationDate", "毕业时间"], ["gpa", "GPA"], ["rank", "专业排名"], ["summary", "自我评价"]
];

function esc(str = "") {
  const d = document.createElement("div");
  d.textContent = String(str ?? "");
  return d.innerHTML;
}

function showToast(msg, tone = "") {
  const el = $("#spToast");
  el.textContent = msg;
  el.className = `sp-toast show ${tone}`;
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
}

function hostOf(url) {
  try { return new URL(url).hostname.replace(/^www\./, "") || "当前页面"; }
  catch { return "当前页面"; }
}

function hasAi(settings = {}) {
  const providers = Array.isArray(settings.aiProviders) ? settings.aiProviders : [];
  if (providers.some(p => p.enabled !== false && p.apiBase && p.model && p.apiKey)) return true;
  return Boolean(settings.apiConfigured || (settings.apiKey && settings.model));
}

async function getCurrentTab() {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  activeTab = tab || null;
  $("#spHost").textContent = activeTab ? hostOf(activeTab.url) : "未检测到网页";
  return activeTab;
}

async function sendToTab(tabId, payload) {
  if (!tabId) return { error: "未找到当前网页标签" };
  try {
    return await chrome.tabs.sendMessage(tabId, payload);
  } catch (err) {
    const msg = String(err?.message || err);
    if (/Receiving end does not exist|Could not establish connection|message port closed/i.test(msg)) {
      try {
        await chrome.scripting.executeScript({ target: { tabId, allFrames: true }, files: ["content.js"] });
        await new Promise(r => setTimeout(r, 140));
        return await chrome.tabs.sendMessage(tabId, payload);
      } catch (e2) {
        const em = String(e2?.message || e2);
        if (/must request permission|Cannot access contents of url/i.test(em)) {
          return { error: "扩展刚重载或未获该页热注入权限，请按 F5 刷新当前网页后再试" };
        }
        return { error: `无法注入脚本（可能是浏览器内置页）：${em}` };
      }
    }
    return { error: msg };
  }
}

async function loadStore() {
  storeData = await chrome.storage.local.get([
    "personal", "education", "family", "projects", "awards", "languages", "skills",
    "certificates", "customFields", "profiles", "activeProfileId", "settings", "bgFillJobs",
    "otaRules", "diagnosticLogs", "bugRecords", "otaRemoteUrl", "otaLastReloadAt"
  ]);
  const settings = storeData.settings || {};
  eduPolicy = {
    order: "auto",
    highSchool: "auto",
    onlyHighest: false,
    ...(settings.educationPolicy || {})
  };
  $("#optStrict").checked = settings.strictMode !== false;
  $("#optFamily").checked = settings.fillFamily !== false;
  $("#optBgNotify").checked = settings.bgNotify !== false;

  // Populate profiles
  const profiles = storeData.profiles || [];
  const sel = $("#spProfile");
  sel.innerHTML = "";
  if (!profiles.length) {
    sel.add(new Option("尚未创建简历（点右侧管理台录入）", ""));
    sel.disabled = true;
  } else {
    sel.disabled = false;
    profiles.forEach(p => {
      sel.add(new Option(p.name, p.id, p.id === storeData.activeProfileId, p.id === storeData.activeProfileId));
    });
  }
  updateProfileMeta();

  const aiOn = hasAi(settings);
  $("#spAiBadge").textContent = aiOn ? "AI 脱敏映射已就绪" : "纯本地规则";
  $("#spAiBadge").className = `pill ${aiOn ? "indigo" : "green"}`;

  syncEduControls();
  renderEduPreview();
  renderQuickFields();
  renderBgJobs(storeData.bgFillJobs || []);
  renderOtaStatus(storeData.otaRules);
  renderDiagHistory(storeData.diagnosticLogs || []);
  renderBugTracker(storeData.bugRecords || []);
  const defaultOtaUrl = "https://raw.githubusercontent.com/chenyy-hub/autofill/main/ota-rules.json";
  if ($("#otaRemoteUrl")) {
    $("#otaRemoteUrl").value = storeData.otaRemoteUrl || defaultOtaUrl;
  }
  const curVer = chrome.runtime.getManifest().version;
  if ($("#otaRuntimeInfo")) $("#otaRuntimeInfo").textContent = `运行版本 v${curVer}`;
  if (storeData.otaLastReloadAt && Date.now() - storeData.otaLastReloadAt < 8000) {
    chrome.storage.local.remove("otaLastReloadAt");
    showToast(`已 OTA 重载至最新 v${curVer}（资料已保留）`, "ok");
  }
}

function updateProfileMeta() {
  const profiles = storeData.profiles || [];
  const cur = profiles.find(p => p.id === $("#spProfile").value) || profiles[0];
  if (!cur) {
    $("#spProfileMeta").textContent = "请先在管理台填写基本信息与教育经历";
    return;
  }
  const eduCount = (storeData.education || []).length;
  const famCount = (storeData.family || []).length;
  const workCount = (cur.work || []).length;
  const att = cur.attachment ? ` · 附件：${cur.attachment}` : "";
  $("#spProfileMeta").textContent = `教育 ${eduCount} 段 · 实习 ${workCount} 段 · 家庭 ${famCount} 人${att}`;
}

function syncEduControls() {
  $("#eduOrder").value = eduPolicy.order || "auto";
  $("#eduHighSchool").value = eduPolicy.highSchool || "auto";
  const presetKey = eduPolicy.onlyHighest ? "only_highest"
    : (eduPolicy.order === "auto" && eduPolicy.highSchool === "auto") ? "auto"
    : (eduPolicy.order === "desc" && eduPolicy.highSchool === "exclude") ? "desc_no_hs"
    : (eduPolicy.order === "desc" && eduPolicy.highSchool === "include") ? "desc_hs"
    : (eduPolicy.order === "asc" && eduPolicy.highSchool === "include") ? "asc_hs"
    : "";
  $$("#eduPresets .chip").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.preset === presetKey);
  });
}

function eduRankLocal(record) {
  const v = `${record?.level || ""} ${record?.degree || ""}`.toLowerCase();
  if (/博士|phd|doctor/.test(v)) return 5;
  if (/硕士|研究生|master/.test(v)) return 4;
  if (/本科|学士|bachelor/.test(v)) return 3;
  if (/大专|专科|associate/.test(v)) return 2;
  if (/高中|中专|highschool/.test(v)) return 1;
  return 0;
}

function computeLocalEduPreview() {
  const rows = Array.isArray(storeData.education) ? storeData.education : [];
  if (!rows.length) return { list: [], summary: "资料库暂无教育经历，请先前往管理台添加" };
  if (lastScanEduPlan && lastScanEduPlan.preview?.length) {
    return {
      list: lastScanEduPlan.preview,
      summary: lastScanEduPlan.summaryText,
      hints: lastScanEduPlan.detectedHints || []
    };
  }
  let items = rows.map((r, i) => ({ r, i, rank: eduRankLocal(r) }));
  if (eduPolicy.onlyHighest) {
    const best = items.reduce((a, b) => (b.rank > a.rank ? b : a), items[0]);
    items = [best];
  } else if (eduPolicy.highSchool === "exclude" || eduPolicy.highSchool === "auto") {
    const filtered = items.filter(x => x.rank > 1 || (x.rank === 0 && !/高中|中专|初中|中学/.test(`${x.r.level || ""}${x.r.school || ""}`)));
    if (filtered.length) items = filtered;
  }
  const effOrder = eduPolicy.order === "auto" ? "desc" : eduPolicy.order;
  if (effOrder === "desc") items.sort((a, b) => (b.rank - a.rank) || (a.i - b.i));
  else if (effOrder === "asc") items.sort((a, b) => (a.rank - b.rank) || (a.i - b.i));
  return {
    list: items.map(x => `${x.r.level || "学历"}·${x.r.school || "未填学校"}`),
    summary: eduPolicy.onlyHighest ? "仅最高学历" : `${effOrder === "desc" ? "最高学历起" : effOrder === "asc" ? "最低学历起" : "资料库原序"} · ${eduPolicy.highSchool === "include" ? "含高中" : "不含高中"}`,
    hints: []
  };
}

function renderEduPreview() {
  const info = computeLocalEduPreview();
  const tag = $("#eduDetectedTag");
  if (info.hints && info.hints.length) {
    tag.classList.remove("hidden");
    tag.textContent = "已识别页面要求";
  } else {
    tag.classList.add("hidden");
  }
  const hintHtml = info.hints?.length
    ? `<span class="edu-hint-note">页面提示：${esc(info.hints.join("；"))}</span>`
    : "";
  const seq = info.list.length
    ? `本次填写顺序：${info.list.map((s, idx) => `<b>${idx + 1}.</b> ${esc(s)}`).join(" → ")}`
    : esc(info.summary);
  $("#eduPreview").innerHTML = `${hintHtml}${seq}`;
}

async function saveSettingsPatch(patch) {
  const { settings = {} } = await chrome.storage.local.get(["settings"]);
  const next = { ...settings, ...patch };
  await chrome.storage.local.set({ settings: next });
  storeData.settings = next;
}

async function applyEduPolicyChange() {
  lastScanEduPlan = null;
  syncEduControls();
  await saveSettingsPatch({ educationPolicy: eduPolicy });
  renderEduPreview();
  if (activeTab?.id && /^https?:\/\//i.test(activeTab.url || "")) {
    await runScan(true);
  }
}

function renderReviewList() {
  const filledItems = lastReviewItems.filter(i => i.state === "green");
  const pendingItems = lastPendingItems;
  const unmatchedItems = lastReviewItems.filter(i => i.state === "yellow" && i.status !== "待确认");
  const allCount = lastReviewItems.length;

  $("#cntAll").textContent = allCount;
  $("#cntPending").textContent = pendingItems.length;
  $("#cntFilled").textContent = filledItems.length;
  $("#cntUnmatched").textContent = unmatchedItems.length;

  const box = $("#reviewList");
  let rows = [];
  if (currentFilter === "pending") {
    rows = pendingItems.map(p => ({ isPending: true, ...p }));
  } else if (currentFilter === "filled") {
    rows = filledItems;
  } else if (currentFilter === "unmatched") {
    rows = unmatchedItems;
  } else {
    // 全部：待确认置顶，方便用户一眼看到被防乱填拦截的字段
    rows = [
      ...pendingItems.map(p => ({ isPending: true, ...p })),
      ...lastReviewItems.filter(i => i.status !== "待确认")
    ];
  }

  if (!rows.length) {
    box.innerHTML = `<div class="empty-tip">当前分类暂无条目</div>`;
    return;
  }

  box.innerHTML = rows.map((item, idx) => {
    if (item.isPending) {
      return `
        <div class="review-item pending-card" data-uid="${esc(item.uid || "")}">
          <div class="review-left">
            <span class="pill yellow">待确认</span>
            <div class="review-text">
              <strong>${esc(item.pageLabel)}</strong> → ${esc(item.matchedLabel)} (${item.confidence}%)
              <span class="review-sub">拟填：${esc(item.previewValue || item.value)}</span>
            </div>
          </div>
          <button class="btn-mini confirm" type="button" data-confirm-idx="${idx}" data-uid="${esc(item.uid || "")}" data-val="${esc(item.value || "")}">填入</button>
        </div>
      `;
    }
    const pillClass = item.state === "green" ? "green" : item.state === "yellow" ? "yellow" : "";
    return `
      <div class="review-item" data-uid="${esc(item.uid || "")}">
        <div class="review-left">
          <span class="pill ${pillClass}">${esc(item.status || "提示")}</span>
          <div class="review-text">${esc(item.label)}</div>
        </div>
      </div>
    `;
  }).join("");

  box.querySelectorAll(".review-item[data-uid]").forEach(row => {
    row.addEventListener("click", async e => {
      if (e.target.closest("button")) return;
      const uid = row.dataset.uid;
      if (!uid || !activeTab?.id) return;
      const res = await sendToTab(activeTab.id, { type: "HIGHLIGHT_FIELD", uid });
      if (!res?.ok) showToast(res?.error || "未能定位该控件", "err");
    });
  });

  box.querySelectorAll("button[data-confirm-idx]").forEach(btn => {
    btn.addEventListener("click", async e => {
      e.stopPropagation();
      const uid = btn.dataset.uid;
      const val = btn.dataset.val;
      if (!uid || !activeTab?.id) return;
      btn.disabled = true;
      btn.textContent = "填入中";
      const res = await sendToTab(activeTab.id, { type: "FILL_SINGLE_FIELD", uid, value: val });
      if (res?.ok) {
        lastPendingItems = lastPendingItems.filter(p => p.uid !== uid);
        lastReviewItems.unshift({ uid, label: `手动确认：已填入「${val.slice(0, 24)}」`, state: "green", status: "已填写" });
        $("#btnUndo").disabled = !res.canUndo;
        renderReviewList();
        showToast("已确认并安全填入", "ok");
      } else {
        btn.disabled = false;
        btn.textContent = "填入";
        showToast(res?.error || "单条填入失败，请尝试快捷点填", "err");
      }
    });
  });
}

async function runScan(skipAi = false) {
  await getCurrentTab();
  if (!activeTab?.id || !/^https?:\/\//i.test(activeTab.url || "")) {
    $("#scanMetric").textContent = "(非网页)";
    return;
  }
  const res = await sendToTab(activeTab.id, {
    type: "SCAN_FORM",
    educationPolicy: eduPolicy,
    strictMode: $("#optStrict").checked,
    skipAi
  });
  if (res?.error) {
    $("#scanMetric").textContent = "(未连接)";
    return;
  }
  $("#scanMetric").textContent = `识别 ${res.count || 0} / 共 ${res.total || 0} 控件`;
  $("#btnUndo").disabled = !res.canUndo;
  if (res.educationPlan) {
    lastScanEduPlan = res.educationPlan;
    renderEduPreview();
  }
  if (Array.isArray(res.diagnostics)) {
    const sameFilledPage = Boolean(lastFillDiagUrl && activeTab?.url === lastFillDiagUrl && lastDiagnostics.length > 0);
    if (!skipAi || !sameFilledPage) {
      lastDiagnostics = res.diagnostics;
      if (!skipAi) lastFillDiagUrl = "";
      renderDiagnostics();
    }
  }
  if (!lastReviewItems.length && Array.isArray(res.previewFields) && res.previewFields.length) {
    lastReviewItems = res.previewFields.map(f => ({
      uid: f.uid,
      label: `${f.pageLabel}${f.matchedLabel ? ` → ${f.matchedLabel}` : ""}${f.confidence ? ` (${f.confidence}%)` : ""}`,
      state: f.state,
      status: f.status
    }));
    renderReviewList();
  }
}

async function runForegroundFill(mode) {
  await getCurrentTab();
  if (!activeTab?.id) return showToast("未找到当前网页", "err");
  const btns = [$("#btnSupplement"), $("#btnFull"), $("#btnScan")];
  btns.forEach(b => b.disabled = true);
  try {
    const res = await sendToTab(activeTab.id, {
      type: "FILL_FORM",
      mode,
      uploadResume: mode === "full" && $("#optUpload").checked,
      educationPolicy: eduPolicy,
      strictMode: $("#optStrict").checked,
      fillFamily: $("#optFamily").checked
    });
    if (res?.error) {
      showToast(res.error, "err");
      return;
    }
    lastReviewItems = res.items || [];
    lastPendingItems = res.pendingReview || [];
    lastDiagnostics = res.diagnostics || [];
    lastFillDiagUrl = activeTab?.url || "";
    if (res.educationPlan) {
      lastScanEduPlan = res.educationPlan;
      renderEduPreview();
    }
    $("#btnUndo").disabled = !res.canUndo;
    currentFilter = "all";
    renderReviewList();
    renderDiagnostics();
    if (lastDiagnostics.length) {
      chrome.runtime.sendMessage({
        type: "SAVE_DIAGNOSTIC_LOG",
        host: hostOf(activeTab?.url || ""),
        url: activeTab?.url || "",
        title: activeTab?.title || "",
        source: "foreground",
        diagnostics: lastDiagnostics
      }).then(r => { if (r?.logs) renderDiagHistory(r.logs); }).catch(() => {});
    }
    const okCnt = lastReviewItems.filter(i => i.state === "green").length;
    const errCnt = lastDiagnostics.filter(d => d.severity === "error").length;
    const warnCnt = lastDiagnostics.filter(d => d.severity === "warning").length;
    showToast(`完成：成功 ${okCnt}${errCnt ? ` · 报错 ${errCnt}` : ""}${warnCnt ? ` · 警告 ${warnCnt}` : ""}`, errCnt ? "err" : "ok");
    await recordLocalHistory(res, mode);
  } finally {
    btns.forEach(b => b.disabled = false);
  }
}

async function recordLocalHistory(result, mode) {
  try {
    const items = result?.items || [];
    const matched = items.filter(i => /已填写|已选择|已上传/.test(i.status || "")).map(i => i.label);
    const unmatched = items.filter(i => /未匹配|待确认|资料缺失/.test(i.status || "")).map(i => i.label);
    const skipped = items.filter(i => /跳过/.test(i.status || "")).map(i => i.label);
    const site = hostOf(activeTab?.url || "");
    const resolved = await chrome.runtime.sendMessage({
      type: "RESOLVE_COMPANIES",
      records: [{ id: "sp", hostname: site, url: activeTab?.url || "", title: activeTab?.title || "" }]
    });
    const company = resolved?.resolutions?.find(r => r.id === "sp")?.company || "";
    const record = {
      company,
      site,
      url: activeTab?.url || "",
      pageTitle: activeTab?.title || "",
      time: new Date().toLocaleString(),
      status: unmatched.length ? "未完成" : "已完成",
      note: "",
      matched,
      unmatched,
      skipped,
      profile: result?.profile,
      mode
    };
    const { fillHistory = [] } = await chrome.storage.local.get(["fillHistory"]);
    const keyOf = r => String(r.company || r.site || "").trim().toLowerCase();
    const k = keyOf(record);
    const next = [record, ...fillHistory.filter(r => keyOf(r) !== k)].slice(0, 100);
    await chrome.storage.local.set({ fillHistory: next });
  } catch {}
}

// === Background Queue UI ===
async function refreshTabPicker() {
  const res = await chrome.runtime.sendMessage({ type: "BG_LIST_TABS" });
  const tabs = res?.tabs || [];
  const box = $("#tabPickerList");
  if (!tabs.length) {
    box.innerHTML = `<div class="empty-tip">当前窗口没有可填写的网页标签</div>`;
    return;
  }
  box.innerHTML = tabs.map(t => `
    <label class="tab-row">
      <input type="checkbox" class="bg-tab-chk" data-tab-id="${t.tabId}" data-title="${esc(t.title)}" data-url="${esc(t.url)}" ${t.isRecruitment ? "checked" : ""}>
      <div class="tab-info">
        <div class="tab-title">${esc(t.title)}</div>
        <div class="tab-host">${esc(t.host)}${t.active ? " · 当前页" : ""}</div>
      </div>
      ${t.isRecruitment ? '<span class="pill indigo">网申</span>' : ""}
    </label>
  `).join("");
}

function renderBgJobs(jobs = []) {
  const runningCount = jobs.filter(j => j.status === "queued" || j.status === "running").length;
  const badge = $("#bgActiveBadge");
  if (runningCount > 0) {
    badge.textContent = String(runningCount);
    badge.classList.remove("hidden");
  } else {
    badge.classList.add("hidden");
  }

  const box = $("#bgJobList");
  if (!jobs.length) {
    box.innerHTML = `<div class="empty-tip">暂无后台任务。你可以从上方批量勾选，或在「智能填表」页点击「后台填此页」。</div>`;
    return;
  }

  box.innerHTML = jobs.map(j => {
    const statusMap = {
      queued: ["排队中", "indigo"],
      running: [j.phase || "填写中", "indigo"],
      done: ["已完成", "green"],
      error: ["失败", "red"],
      cancelled: ["已取消", ""]
    };
    const [stText, stCls] = statusMap[j.status] || [j.status, ""];
    const pct = j.status === "done" ? 100 : (j.percent || (j.status === "running" ? 15 : 0));
    const fillCls = j.status === "done" ? "done" : j.status === "error" ? "error" : "";
    const detail = j.status === "done"
      ? `成功 ${j.matchedCount || 0} · 待确认 ${j.pendingCount || 0} · 未匹配 ${j.unmatchedCount || 0}`
      : j.status === "error"
        ? (j.error || "执行失败")
        : `${j.host || ""} · ${j.createdAt || ""}`;

    return `
      <div class="job-card">
        <div class="job-top">
          <span class="job-title" title="${esc(j.title)}">${esc(j.title)}</span>
          <span class="pill ${stCls}">${esc(stText)}</span>
        </div>
        <div class="job-progress-bar">
          <div class="job-progress-fill ${fillCls}" style="width:${pct}%"></div>
        </div>
        <div class="job-foot">
          <span>${esc(detail)}</span>
          <div class="job-actions">
            ${(j.status === "queued" || j.status === "running")
              ? `<button class="link-btn" data-cancel-job="${esc(j.id)}" type="button">取消</button>`
              : `<button class="link-btn" data-focus-tab="${j.tabId}" type="button">前往核对</button>`}
          </div>
        </div>
      </div>
    `;
  }).join("");

  box.querySelectorAll("[data-cancel-job]").forEach(btn => {
    btn.onclick = async () => {
      const res = await chrome.runtime.sendMessage({ type: "BG_CANCEL_JOB", jobId: btn.dataset.cancelJob });
      renderBgJobs(res?.jobs || []);
    };
  });
  box.querySelectorAll("[data-focus-tab]").forEach(btn => {
    btn.onclick = async () => {
      const res = await chrome.runtime.sendMessage({ type: "BG_FOCUS_TAB", tabId: Number(btn.dataset.focusTab) });
      if (!res?.ok) showToast("该标签页可能已关闭", "err");
    };
  });
}

async function enqueueTabs(tabs, mode) {
  if (!tabs.length) return showToast("请至少勾选 1 个目标标签页", "err");
  const res = await chrome.runtime.sendMessage({
    type: "BG_ENQUEUE_FILL",
    tabs,
    mode,
    uploadResume: mode === "full" && $("#optUpload").checked,
    educationPolicy: eduPolicy,
    strictMode: $("#optStrict").checked,
    fillFamily: $("#optFamily").checked
  });
  if (res?.ok) {
    renderBgJobs(res.jobs || []);
    showToast(`已将 ${res.count || tabs.length} 个页面加入后台填写队列`, "ok");
  } else {
    showToast(res?.error || "加入后台队列失败", "err");
  }
}

// === Quick Click-to-Fill UI ===
function buildQuickItems() {
  const items = [];
  const p = storeData.personal || {};
  const basicMap = [
    ["name", "姓名"], ["gender", "性别"], ["birthDate", "出生日期"], ["phone", "手机号"],
    ["email", "电子邮箱"], ["identityNumber", "身份证号"], ["ethnicity", "民族"],
    ["politics", "政治面貌"], ["nativePlace", "籍贯"], ["birthplace", "生源地"],
    ["household", "户籍所在地"], ["currentCity", "现居住地"], ["address", "通信地址"],
    ["emergencyContactName", "紧急联系人"], ["emergencyContactPhone", "紧急联系人电话"]
  ];
  basicMap.forEach(([k, label]) => {
    if (p[k]) items.push({ cat: "basic", label, value: String(p[k]) });
  });

  const soeMap = [
    ["partyDate", "入党/入团时间"], ["bloodType", "血型"], ["isFreshGraduate", "是否应届生"],
    ["gaokaoScore", "高考成绩"], ["gaokaoProvince", "高考省份"], ["gaokaoType", "高考科类"],
    ["englishLevel", "英语等级"], ["englishScore", "英语成绩"], ["computerLevel", "计算机等级"],
    ["expectedSalary", "期望薪资"], ["willingAdjust", "是否服从调剂"],
    ["archiveLocation", "档案所在地"], ["partyOrgLocation", "党组织所在地"],
    ["studentCadre", "在校职务"], ["rewardPunishment", "奖惩情况"], ["relativesAtCompany", "亲属在职情况"]
  ];
  soeMap.forEach(([k, label]) => {
    if (p[k]) items.push({ cat: "soe", label, value: String(p[k]) });
  });

  (storeData.education || []).forEach((e, idx) => {
    const tag = `教育${idx + 1}(${e.level || ""})`;
    if (e.school) items.push({ cat: "education", label: `${tag} 学校`, value: e.school });
    if (e.major) items.push({ cat: "education", label: `${tag} 专业`, value: e.major });
    if (e.college) items.push({ cat: "education", label: `${tag} 学院`, value: e.college });
    if (e.start || e.end) items.push({ cat: "education", label: `${tag} 起止时间`, value: `${e.start || ""} - ${e.end || ""}` });
    if (e.gpa) items.push({ cat: "education", label: `${tag} GPA`, value: e.gpa });
    if (e.rank) items.push({ cat: "education", label: `${tag} 专业排名`, value: e.rank });
    if (e.courses) items.push({ cat: "education", label: `${tag} 主修课程`, value: e.courses });
  });

  const activeProfile = (storeData.profiles || []).find(pr => pr.id === $("#spProfile").value) || storeData.profiles?.[0];
  (activeProfile?.work || []).forEach((w, idx) => {
    const tag = `实习${idx + 1}`;
    if (w.company) items.push({ cat: "work", label: `${tag} 公司`, value: w.company });
    if (w.position) items.push({ cat: "work", label: `${tag} 职位`, value: w.position });
    if (w.description) items.push({ cat: "work", label: `${tag} 内容描述`, value: w.description });
  });
  if (activeProfile?.summary) {
    items.push({ cat: "work", label: "自我评价", value: activeProfile.summary });
  }

  (storeData.family || []).forEach((f, idx) => {
    const tag = `家庭(${f.relation || idx + 1})`;
    if (f.name) items.push({ cat: "family", label: `${tag} 姓名`, value: f.name });
    if (f.company) items.push({ cat: "family", label: `${tag} 工作单位`, value: f.company });
    if (f.position) items.push({ cat: "family", label: `${tag} 职务`, value: f.position });
    if (f.politics) items.push({ cat: "family", label: `${tag} 政治面貌`, value: f.politics });
    if (f.phone) items.push({ cat: "family", label: `${tag} 电话`, value: f.phone });
  });

  (storeData.customFields || []).forEach(cf => {
    if (cf.label && cf.value) items.push({ cat: "custom", label: cf.label, value: String(cf.value) });
  });

  return items;
}

function renderQuickFields() {
  const kw = ($("#quickSearch").value || "").trim().toLowerCase();
  const list = buildQuickItems().filter(item => {
    if (currentQuickCat !== "all" && item.cat !== currentQuickCat) return false;
    if (!kw) return true;
    return item.label.toLowerCase().includes(kw) || item.value.toLowerCase().includes(kw);
  });
  const box = $("#quickFieldList");
  if (!list.length) {
    box.innerHTML = `<div class="empty-tip">暂无匹配资料项，可在「管理台」中补充个人与国企字段。</div>`;
    return;
  }
  box.innerHTML = list.map((item, idx) => `
    <div class="q-item" data-qidx="${idx}">
      <div class="q-head"><span>${esc(item.label)}</span><span>点击填入并复制</span></div>
      <div class="q-val">${esc(item.value)}</div>
    </div>
  `).join("");
  box.querySelectorAll(".q-item").forEach(node => {
    node.onclick = async () => {
      const item = list[Number(node.dataset.qidx)];
      try { await navigator.clipboard.writeText(item.value); } catch {}
      await getCurrentTab();
      const res = activeTab?.id
        ? await sendToTab(activeTab.id, { type: "FILL_FOCUSED_CONTROL", value: item.value, label: item.label })
        : { ok: false };
      if (res?.ok) {
        showToast(`已填入网页「${res.label || item.label}」并复制`, "ok");
      } else {
        showToast(`已复制「${item.label}」（先点击网页输入框可直接填入）`);
      }
    };
  });
}

async function pollFocusedInfo() {
  if (!$("#quickPanel").classList.contains("active")) return;
  await getCurrentTab();
  if (!activeTab?.id || !/^https?:\/\//i.test(activeTab.url || "")) return;
  const res = await sendToTab(activeTab.id, { type: "GET_FOCUSED_INFO" });
  $("#focusLabel").textContent = res?.focused
    ? `当前已锁定网页输入框：${res.label || "输入框"}（点下方条目直接填入）`
    : "先点击网页里的任意输入框，再点下方资料即可一键填入";
}

// === Diagnostics & OTA UI ===
function renderOtaStatus(otaRules) {
  const tag = $("#otaVersionTag");
  if (!tag) return;
  if (!otaRules || (!otaRules.fieldAliases && !otaRules.repeatFieldAliases && !otaRules.optionSynonyms)) {
    tag.textContent = "内置默认";
    return;
  }
  const aliasCnt = Object.values(otaRules.fieldAliases || {}).reduce((s, a) => s + (Array.isArray(a) ? a.length : 0), 0);
  const synCnt = (otaRules.optionSynonyms || []).length;
  tag.textContent = `${otaRules.version || "已热更新"} (+${aliasCnt}别名/+${synCnt}同义)`;
}

function buildSanitizedDiagPayload(entries, meta = {}) {
  return {
    tool: "简填 Pro",
    version: chrome.runtime.getManifest().version,
    exportedAt: new Date().toISOString(),
    privacyNote: "100% 脱敏诊断，仅含网页控件元数据与报错原因，不含任何个人简历值",
    site: meta.host || hostOf(activeTab?.url || ""),
    pageTitle: (meta.title || activeTab?.title || "").slice(0, 80),
    summary: {
      errors: entries.filter(d => d.severity === "error").length,
      warnings: entries.filter(d => d.severity === "warning").length
    },
    diagnostics: entries.map(d => ({
      severity: d.severity,
      code: d.code,
      title: d.title,
      reason: d.reason,
      key: d.key || "",
      confidence: d.confidence || 0,
      dom: d.dom || {}
    }))
  };
}

function renderDiagnostics() {
  const errs = lastDiagnostics.filter(d => d.severity === "error");
  const warns = lastDiagnostics.filter(d => d.severity === "warning");
  $("#diagErrCnt").textContent = `Err ${errs.length}`;
  $("#diagWarnCnt").textContent = `Warn ${warns.length}`;

  const badge = $("#diagBadge");
  const total = errs.length + warns.length;
  if (total > 0) {
    badge.textContent = String(total);
    badge.classList.remove("hidden", "warn-badge", "err-badge");
    badge.classList.add(errs.length ? "err-badge" : "warn-badge");
  } else {
    badge.classList.add("hidden");
  }

  const list = currentDiagFilter === "error" ? errs
    : currentDiagFilter === "warning" ? warns
    : lastDiagnostics;

  const box = $("#diagList");
  if (!list.length) {
    box.innerHTML = `<div class="empty-tip">当前筛选下没有报错或警告。</div>`;
    return;
  }

  const targetOptionsHtml = QUICK_OTA_TARGETS.map(([k, l]) => `<option value="${k}">${l} (${k})</option>`).join("");

  box.innerHTML = list.map((d, idx) => {
    const isErr = d.severity === "error";
    const dom = d.dom || {};
    const domLines = [
      `控件: <${dom.tag || "?"}${dom.type ? ` type=${dom.type}` : ""}> (${dom.component || "?"})`,
      dom.extractedLabel ? `提取标签: "${dom.extractedLabel}"` : "提取标签: (空)",
      dom.placeholder ? `placeholder: "${dom.placeholder}"` : "",
      (dom.name || dom.id) ? `name/id: ${dom.name || "-"} / ${dom.id || "-"}` : "",
      dom.nearestHeading ? `所属区块: ${dom.nearestHeading}` : "",
      dom.portalClass ? `展开弹窗: ${dom.portalClass}` : "",
      dom.options?.length ? `网页候选项: [${dom.options.slice(0, 10).join(" | ")}]` : ""
    ].filter(Boolean).join("\n");

    const canQuickBind = (d.code === "NO_ALIAS_MATCH" || d.code === "LOW_CONFIDENCE_GUARD") && dom.extractedLabel;
    return `
      <div class="diag-card ${isErr ? "is-error" : ""}" data-uid="${esc(d.uid || "")}">
        <div class="diag-card-head">
          <span class="pill ${isErr ? "red" : "yellow"}">${isErr ? "ERROR" : "WARN"}</span>
          <div style="display:flex;align-items:center;gap:5px;" data-stop="1">
            <span class="diag-code">${esc(d.code || "DIAG")}</span>
            <button type="button" class="link-btn" data-save-bug="${idx}" title="保存到 Bug 记录本方便后续统一修复">记入Bug</button>
          </div>
        </div>
        <div class="diag-title">${esc(d.title || "")}</div>
        <div class="diag-reason">${esc(d.reason || "")}</div>
        <div class="diag-dom">${esc(domLines)}</div>
        ${canQuickBind ? `
          <div class="diag-quick-bind" data-stop="1">
            <select data-bind-select="${idx}">${targetOptionsHtml}</select>
            <button type="button" class="btn-mini confirm" data-bind-btn="${idx}" data-alias="${esc(dom.extractedLabel)}">热绑定</button>
          </div>
        ` : ""}
      </div>
    `;
  }).join("");

  box.querySelectorAll(".diag-card[data-uid]").forEach(card => {
    card.addEventListener("click", async e => {
      if (e.target.closest("[data-stop]")) return;
      const uid = card.dataset.uid;
      if (!uid || !activeTab?.id) return;
      const res = await sendToTab(activeTab.id, { type: "HIGHLIGHT_FIELD", uid });
      if (!res?.ok) showToast(res?.error || "未能定位该控件", "err");
    });
  });

  box.querySelectorAll("[data-save-bug]").forEach(btn => {
    btn.addEventListener("click", async e => {
      e.stopPropagation();
      const d = list[Number(btn.dataset.saveBug)];
      if (!d) return;
      await addDiagnosticsToBugTracker([d]);
    });
  });

  box.querySelectorAll("[data-bind-btn]").forEach(btn => {
    btn.addEventListener("click", async e => {
      e.stopPropagation();
      const idx = btn.dataset.bindBtn;
      const alias = (btn.dataset.alias || "").trim().slice(0, 32);
      const sel = box.querySelector(`[data-bind-select="${idx}"]`);
      const targetKey = sel?.value;
      if (!targetKey || !alias) return;
      const res = await chrome.runtime.sendMessage({
        type: "APPLY_OTA_RULES",
        rules: {
          version: `local-${new Date().toISOString().slice(5, 16).replace("T", " ")}`,
          note: `热绑定 ${alias} -> ${targetKey}`,
          fieldAliases: { [targetKey]: [alias] }
        }
      });
      if (res?.ok) {
        renderOtaStatus(res.otaRules);
        showToast(`已热绑定「${alias}」→ ${targetKey}，正在重新扫描…`, "ok");
        await runScan(true);
      }
    });
  });
}

// === Persistent Bug Tracker ===
async function addDiagnosticsToBugTracker(diags = []) {
  if (!diags.length) return showToast("当前没有可记录的报错或警告");
  const { bugRecords = [] } = await chrome.storage.local.get(["bugRecords"]);
  const host = hostOf(activeTab?.url || "");
  const pageTitle = (activeTab?.title || "").slice(0, 60);
  const ver = chrome.runtime.getManifest().version;
  let added = 0;
  let seq = bugRecords.reduce((max, b) => Math.max(max, Number(b.seq || 0)), 0);
  const next = [...bugRecords];
  diags.forEach(d => {
    const sig = `${host}|${d.code}|${d.dom?.extractedLabel || d.title}`;
    if (next.some(b => b.sig === sig && b.status === "open")) return;
    seq += 1;
    added += 1;
    next.unshift({
      id: `BUG-${String(seq).padStart(3, "0")}`,
      seq,
      sig,
      status: "open",
      version: ver,
      time: new Date().toLocaleString(),
      host,
      pageTitle,
      severity: d.severity || "warning",
      code: d.code || "DIAG",
      title: d.title || "",
      reason: d.reason || "",
      dom: d.dom || {}
    });
  });
  const trimmed = next.slice(0, 100);
  await chrome.storage.local.set({ bugRecords: trimmed });
  renderBugTracker(trimmed);
  showToast(added ? `已记入 ${added} 条 Bug 记录` : "这些条目已在待修复 Bug 记录本中", "ok");
}

function renderBugTracker(records = []) {
  const box = $("#bugTrackerList");
  const cntTag = $("#bugCountTag");
  if (!box) return;
  const openCnt = records.filter(r => r.status === "open").length;
  if (cntTag) cntTag.textContent = records.length ? `(待修 ${openCnt} / 共 ${records.length})` : "";
  if (!records.length) {
    box.innerHTML = `<div class="empty-tip">暂无 Bug 记录。可在上方诊断条目中点「记入 Bug」。</div>`;
    return;
  }
  box.innerHTML = records.map(r => `
    <div class="diag-hist-item">
      <div class="diag-hist-info">
        <div class="diag-hist-host" title="${esc(r.title)}">
          <span class="pill ${r.status === "open" ? (r.severity === "error" ? "red" : "yellow") : "green"}">${r.status === "open" ? "待修" : "已修"}</span>
          ${esc(r.id)} · ${esc(r.host)}
        </div>
        <div class="diag-hist-meta">${esc(r.title)} (${esc(r.code)}) · v${esc(r.version)}</div>
      </div>
      <div style="display:flex;gap:6px;flex-shrink:0;">
        <button class="link-btn" type="button" data-toggle-bug="${esc(r.id)}">${r.status === "open" ? "标已修" : "重开"}</button>
        <button class="link-btn" type="button" data-del-bug="${esc(r.id)}" style="color:var(--red);">删</button>
      </div>
    </div>
  `).join("");

  box.querySelectorAll("[data-toggle-bug]").forEach(btn => {
    btn.onclick = async () => {
      const { bugRecords = [] } = await chrome.storage.local.get(["bugRecords"]);
      const updated = bugRecords.map(r => r.id === btn.dataset.toggleBug
        ? { ...r, status: r.status === "open" ? "fixed" : "open" }
        : r
      );
      await chrome.storage.local.set({ bugRecords: updated });
      renderBugTracker(updated);
    };
  });
  box.querySelectorAll("[data-del-bug]").forEach(btn => {
    btn.onclick = async () => {
      const { bugRecords = [] } = await chrome.storage.local.get(["bugRecords"]);
      const updated = bugRecords.filter(r => r.id !== btn.dataset.delBug);
      await chrome.storage.local.set({ bugRecords: updated });
      renderBugTracker(updated);
    };
  });
}

function renderDiagHistory(logs = []) {
  const box = $("#diagHistoryList");
  if (!box) return;
  if (!logs.length) {
    box.innerHTML = `<div class="empty-tip">尚无历史诊断记录。</div>`;
    return;
  }
  box.innerHTML = logs.map((entry, idx) => `
    <div class="diag-hist-item">
      <div class="diag-hist-info">
        <div class="diag-hist-host" title="${esc(entry.title || entry.host)}">${esc(entry.host)}</div>
        <div class="diag-hist-meta">${esc(entry.time)} · Err ${entry.errors || 0} / Warn ${entry.warnings || 0}</div>
      </div>
      <button class="link-btn" type="button" data-copy-log="${idx}">复制</button>
    </div>
  `).join("");
  box.querySelectorAll("[data-copy-log]").forEach(btn => {
    btn.onclick = async () => {
      const entry = logs[Number(btn.dataset.copyLog)];
      if (!entry) return;
      const payload = buildSanitizedDiagPayload(entry.diagnostics || [], entry);
      await navigator.clipboard.writeText(JSON.stringify(payload, null, 2));
      showToast(`已复制 ${entry.host} 脱敏诊断，可直接发给 AI 优化`, "ok");
    };
  });
}

async function checkDiskOtaUpdate(silent = true) {
  try {
    const res = await chrome.runtime.sendMessage({ type: "OTA_CHECK_UPDATE" });
    if (!res?.ok) return;
    const infoEl = $("#otaRuntimeInfo");
    const chip = $("#btnQuickReload");
    const banner = $("#otaUpdateBanner");
    if (res.hasUpdate) {
      if (infoEl) infoEl.textContent = `运行 v${res.runningVersion} → 发现新版 v${res.diskVersion}`;
      if (chip) { chip.textContent = `↑ v${res.diskVersion}`; chip.classList.add("has-update"); }
      if (banner) {
        $("#otaBannerText").textContent = `发现本地新版本 v${res.diskVersion}，点右侧一键热重载`;
        banner.classList.remove("hidden");
      }
      if (!silent) showToast(`发现本地新版本 v${res.diskVersion}，点击一键重载即可生效`, "ok");
    } else if (res.hasRemoteUpdate) {
      if (infoEl) infoEl.textContent = `运行 v${res.runningVersion}（GitHub 最新 v${res.remoteVersion}）`;
      if (chip) { chip.textContent = "↻ 重载"; chip.classList.remove("has-update"); }
      if (banner) banner.classList.add("hidden");
      if (!silent) showToast(`GitHub 仓库已有新版本 v${res.remoteVersion}，本地 git pull 后点重载即可`);
    } else {
      if (infoEl) infoEl.textContent = `当前已是最新 v${res.runningVersion}`;
      if (chip) { chip.textContent = "↻ 重载"; chip.classList.remove("has-update"); }
      if (banner) banner.classList.add("hidden");
      if (!silent) showToast(`当前已是最新版本 v${res.runningVersion}`);
    }
  } catch {}
}

async function triggerOtaReload() {
  showToast("正在热重载最新代码…", "ok");
  try {
    await chrome.runtime.sendMessage({ type: "OTA_RELOAD_EXTENSION" });
  } catch {
    chrome.runtime.reload();
  }
}

// === Event Wiring ===
function bindEvents() {
  $("#privacyBtn").onclick = () => $("#privacyDrawer").classList.toggle("hidden");
  $("#openOptions").onclick = $("#editResumeBtn").onclick = () => chrome.runtime.sendMessage({ type: "OPEN_OPTIONS" });
  $("#btnQuickReload").onclick = $("#btnBannerReload").onclick = $("#btnTabReload").onclick = triggerOtaReload;
  $("#btnCheckDiskOta").onclick = () => checkDiskOtaUpdate(false);
  $("#btnFetchRemoteOta").onclick = async () => {
    const url = ($("#otaRemoteUrl").value || "").trim();
    if (!url) return showToast("请先输入远程 ota-rules.json 地址", "err");
    $("#btnFetchRemoteOta").disabled = true;
    try {
      const res = await chrome.runtime.sendMessage({ type: "OTA_FETCH_REMOTE_RULES", url });
      if (!res?.ok) throw new Error(res?.error || "拉取失败");
      renderOtaStatus(res.otaRules);
      showToast(`远程 OTA 规则已更新 (${res.otaRules?.version || "已生效"})`, "ok");
      await runScan(true);
    } catch (err) {
      showToast(err.message || "远程 OTA 拉取失败", "err");
    } finally {
      $("#btnFetchRemoteOta").disabled = false;
    }
  };

  $$(".sp-tab").forEach(tabBtn => {
    tabBtn.onclick = () => {
      $$(".sp-tab").forEach(b => { b.classList.remove("active"); b.setAttribute("aria-selected", "false"); });
      $$(".sp-panel").forEach(p => p.classList.remove("active"));
      tabBtn.classList.add("active");
      tabBtn.setAttribute("aria-selected", "true");
      $(`#${tabBtn.dataset.panel}`).classList.add("active");
      if (tabBtn.dataset.panel === "bgPanel") {
        refreshTabPicker();
        chrome.runtime.sendMessage({ type: "BG_GET_JOBS" }).then(r => renderBgJobs(r?.jobs || []));
      } else if (tabBtn.dataset.panel === "quickPanel") {
        renderQuickFields();
        pollFocusedInfo();
      } else if (tabBtn.dataset.panel === "diagPanel") {
        renderDiagnostics();
        chrome.runtime.sendMessage({ type: "GET_DIAGNOSTIC_LOGS" }).then(r => renderDiagHistory(r?.logs || []));
      }
    };
  });

  $("#spProfile").onchange = async () => {
    await chrome.storage.local.set({ activeProfileId: $("#spProfile").value });
    storeData.activeProfileId = $("#spProfile").value;
    updateProfileMeta();
    renderQuickFields();
  };

  $$("#eduPresets .chip").forEach(btn => {
    btn.onclick = () => {
      const p = btn.dataset.preset;
      if (p === "auto") eduPolicy = { order: "auto", highSchool: "auto", onlyHighest: false };
      else if (p === "desc_no_hs") eduPolicy = { order: "desc", highSchool: "exclude", onlyHighest: false };
      else if (p === "desc_hs") eduPolicy = { order: "desc", highSchool: "include", onlyHighest: false };
      else if (p === "asc_hs") eduPolicy = { order: "asc", highSchool: "include", onlyHighest: false };
      else if (p === "only_highest") eduPolicy = { order: "desc", highSchool: "exclude", onlyHighest: true };
      applyEduPolicyChange();
    };
  });

  $("#eduOrder").onchange = () => {
    eduPolicy.order = $("#eduOrder").value;
    eduPolicy.onlyHighest = false;
    applyEduPolicyChange();
  };
  $("#eduHighSchool").onchange = () => {
    eduPolicy.highSchool = $("#eduHighSchool").value;
    eduPolicy.onlyHighest = false;
    applyEduPolicyChange();
  };

  $("#optStrict").onchange = () => saveSettingsPatch({ strictMode: $("#optStrict").checked });
  $("#optFamily").onchange = () => saveSettingsPatch({ fillFamily: $("#optFamily").checked });
  $("#optBgNotify").onchange = () => saveSettingsPatch({ bgNotify: $("#optBgNotify").checked });

  $("#btnSupplement").onclick = () => runForegroundFill("supplement");
  $("#btnFull").onclick = () => runForegroundFill("full");
  $("#btnScan").onclick = () => {
    lastReviewItems = [];
    lastPendingItems = [];
    runScan(false);
  };
  $("#btnUndo").onclick = async () => {
    await getCurrentTab();
    if (!activeTab?.id) return;
    const res = await sendToTab(activeTab.id, { type: "UNDO_LAST_FILL" });
    $("#btnUndo").disabled = true;
    showToast(`已撤销并恢复 ${res?.restored || 0} 个控件原值`, "ok");
  };
  $("#btnClearMarks").onclick = async () => {
    await getCurrentTab();
    if (activeTab?.id) await sendToTab(activeTab.id, { type: "CLEAR_MARKERS" });
    showToast("已清除网页高亮标记");
  };
  $("#btnBgCurrent").onclick = async () => {
    await getCurrentTab();
    if (!activeTab?.id || !/^https?:\/\//i.test(activeTab.url || "")) {
      return showToast("当前页面不支持后台填写", "err");
    }
    await enqueueTabs([{ tabId: activeTab.id, title: activeTab.title, url: activeTab.url }], "supplement");
  };

  $$("#resultFilters .fpill").forEach(btn => {
    btn.onclick = () => {
      $$("#resultFilters .fpill").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      currentFilter = btn.dataset.filter;
      renderReviewList();
    };
  });

  $("#refreshTabs").onclick = refreshTabPicker;
  $("#selectRecruitTabs").onclick = () => {
    $$(".bg-tab-chk").forEach(c => {
      c.checked = Boolean(c.closest(".tab-row")?.querySelector(".pill.indigo"));
    });
  };
  $("#btnStartBatchBg").onclick = async () => {
    const selected = $$(".bg-tab-chk:checked").map(c => ({
      tabId: Number(c.dataset.tabId),
      title: c.dataset.title,
      url: c.dataset.url
    }));
    await enqueueTabs(selected, $("#bgMode").value);
  };
  $("#btnClearJobs").onclick = async () => {
    const res = await chrome.runtime.sendMessage({ type: "BG_CLEAR_JOBS" });
    renderBgJobs(res?.jobs || []);
  };

  $("#quickSearch").oninput = renderQuickFields;
  $$("#quickCats .chip").forEach(btn => {
    btn.onclick = () => {
      $$("#quickCats .chip").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      currentQuickCat = btn.dataset.cat;
      renderQuickFields();
    };
  });

  // Diagnostics & OTA events
  $$("#diagFilters .fpill").forEach(btn => {
    btn.onclick = () => {
      $$("#diagFilters .fpill").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      currentDiagFilter = btn.dataset.df;
      renderDiagnostics();
    };
  });

  $("#btnCopyDiag").onclick = async () => {
    if (!lastDiagnostics.length) return showToast("当前页暂无诊断记录，请先点击扫描或填写");
    const payload = buildSanitizedDiagPayload(lastDiagnostics);
    await navigator.clipboard.writeText(JSON.stringify(payload, null, 2));
    showToast("已复制当前页脱敏诊断 JSON，可直接发给 AI 做 OTA 优化", "ok");
  };

  $("#btnExportDiag").onclick = () => {
    if (!lastDiagnostics.length) return showToast("当前页暂无诊断记录");
    const payload = buildSanitizedDiagPayload(lastDiagnostics);
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `jianfill-diag-${hostOf(activeTab?.url || "site")}-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast("已导出脱敏诊断 JSON 文件", "ok");
  };

  $("#btnApplyOta").onclick = async () => {
    const raw = ($("#otaJsonInput").value || "").trim();
    if (!raw) return showToast("请先粘贴 OTA JSON 规则补丁", "err");
    try {
      const parsed = JSON.parse(raw);
      const res = await chrome.runtime.sendMessage({ type: "APPLY_OTA_RULES", rules: parsed });
      if (!res?.ok) throw new Error(res?.error || "应用失败");
      renderOtaStatus(res.otaRules);
      $("#otaJsonInput").value = "";
      showToast("OTA 规则补丁已热生效！正在重新扫描当前页…", "ok");
      await runScan(true);
    } catch (err) {
      showToast(`JSON 格式错误或应用失败：${err.message || err}`, "err");
    }
  };

  $("#btnResetOta").onclick = async () => {
    await chrome.runtime.sendMessage({ type: "CLEAR_OTA_RULES" });
    renderOtaStatus(null);
    showToast("已重置自定义 OTA 补丁", "ok");
  };

  $("#btnCopyAllLogs").onclick = async () => {
    const res = await chrome.runtime.sendMessage({ type: "GET_DIAGNOSTIC_LOGS" });
    const logs = res?.logs || [];
    if (!logs.length) return showToast("暂无历史诊断记录");
    await navigator.clipboard.writeText(JSON.stringify({
      tool: "简填 Pro",
      version: chrome.runtime.getManifest().version,
      privacyNote: "100% 脱敏诊断汇总，不含任何个人隐私值",
      siteCount: logs.length,
      logs
    }, null, 2));
    showToast(`已复制全部 ${logs.length} 个站点的脱敏诊断汇总`, "ok");
  };

  $("#btnAddAllBugs").onclick = () => addDiagnosticsToBugTracker(lastDiagnostics);
  $("#btnCopyBugsMd").onclick = async () => {
    const { bugRecords = [] } = await chrome.storage.local.get(["bugRecords"]);
    const openBugs = bugRecords.filter(b => b.status === "open");
    const target = openBugs.length ? openBugs : bugRecords;
    if (!target.length) return showToast("Bug 记录本为空");
    const md = [
      `# 简填 Pro 待修复 Bug 清单（共 ${target.length} 条，100% 脱敏）`,
      "",
      ...target.map(b => [
        `### ${b.id} [${b.severity.toUpperCase()}] ${b.host} - ${b.title}`,
        `- **版本/时间**：v${b.version} · ${b.time}`,
        `- **错误码**：\`${b.code}\``,
        `- **原因**：${b.reason}`,
        `- **DOM**：\`<${b.dom?.tag || "?"}> (${b.dom?.component || "?"})\` 标签=\`${b.dom?.extractedLabel || ""}\` 弹窗=\`${b.dom?.portalClass || ""}\` 候选项=\`${(b.dom?.options || []).slice(0, 10).join(" / ")}\``,
        ""
      ].join("\n"))
    ].join("\n");
    await navigator.clipboard.writeText(md);
    showToast(`已复制 ${target.length} 条脱敏 Bug 清单，可直接发给 AI 修复`, "ok");
  };
  $("#btnClearFixedBugs").onclick = async () => {
    const { bugRecords = [] } = await chrome.storage.local.get(["bugRecords"]);
    const kept = bugRecords.filter(b => b.status === "open");
    await chrome.storage.local.set({ bugRecords: kept });
    renderBugTracker(kept);
    showToast("已清理所有标记为「已修」的 Bug 记录");
  };

  $("#btnClearLogs").onclick = async () => {
    const res = await chrome.runtime.sendMessage({ type: "CLEAR_DIAGNOSTIC_LOGS" });
    renderDiagHistory(res?.logs || []);
    showToast("已清空历史诊断记录");
  };

  // Live sync when storage or active tab changes
  chrome.storage.onChanged.addListener((changes, area) => {
    if (area !== "local") return;
    if (changes.bgFillJobs) renderBgJobs(changes.bgFillJobs.newValue || []);
    if (changes.diagnosticLogs) renderDiagHistory(changes.diagnosticLogs.newValue || []);
    if (changes.bugRecords) renderBugTracker(changes.bugRecords.newValue || []);
    if (changes.otaRules) renderOtaStatus(changes.otaRules.newValue);
    if (changes.personal || changes.education || changes.family || changes.profiles || changes.customFields) {
      loadStore();
    }
  });

  chrome.tabs.onActivated.addListener(async () => {
    lastScanEduPlan = null;
    lastReviewItems = [];
    lastPendingItems = [];
    lastDiagnostics = [];
    lastFillDiagUrl = "";
    await getCurrentTab();
    renderReviewList();
    renderDiagnostics();
    await runScan(true);
  });

  chrome.tabs.onUpdated.addListener((tabId, changeInfo) => {
    if (activeTab && tabId === activeTab.id && changeInfo.status === "complete") {
      lastScanEduPlan = null;
      getCurrentTab().then(() => runScan(true));
    }
  });

  setInterval(pollFocusedInfo, 1800);
}

async function init() {
  bindEvents();
  await loadStore();
  await getCurrentTab();
  await runScan(true);
  await checkDiskOtaUpdate(true);
  setInterval(() => checkDiskOtaUpdate(true), 15000);
}

init();
