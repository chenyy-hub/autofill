# 简填 Pro · Bug 与适配优化记录本

> 本文件仅记录站点兼容性问题与脱敏后的 DOM 特征（绝不包含个人简历隐私数据），便于持续 OTA 迭代与回归验证。

| 编号 | 发现版本 | 站点 / 框架 | 问题描述 | 根因定位 | 修复版本 | 状态 |
| --- | --- | --- | --- | --- | --- | --- |
| BUG-001 | v1.0.0 | 国企表格型表单 | 教育经历扁平 `<label><input>` 错将入学日期填入学校输入框 | `nearestControlsFromLabel` 未检查兄弟节点自身是否为控件 | v1.0.0 | ✅ 已修复 |
| BUG-002 | v1.0.0 | 国企表格型表单 | 家庭成员表格未自动增行且字段错位 | `family` 缺失于 `repeatAddTokens`，`recordBlocks` 未按 `tbody tr` 拆行 | v1.0.0 | ✅ 已修复 |
| BUG-003 | v1.1.0 | `gangyan.zhiye.com`（北森 Phoenix） | 技能模块狂建大量空卡片且未填入；家庭成员新建多行未填 | `skills`/`family` 锚点命中同卡多字段导致拆块失败，且增行无失败刹车与上限 | v1.2.0 | ✅ 已修复 |
| BUG-004 | v1.1.0 | `gangyan.zhiye.com`（北森 Phoenix） | `性别` 错抓隔壁列 `民族` 下拉框 | 双列表单未校验控件归属标题是否属于其他标准字段 | v1.2.0 | ✅ 已修复 |
| BUG-005 | v1.1.0 | `gangyan.zhiye.com`（北森 Phoenix） | `招聘渠道` 单选组（宣讲会/双选会/介绍/网络/其他）不匹配 | 缺少完整问句别名与「官网/牛客→网络」同义词映射 | v1.2.0 | ✅ 已修复 |
| BUG-006 | v1.2.1 | `gangyan.zhiye.com`（北森 Phoenix） | 含企业名问句「是否有亲属在钢研集团任职？」与「竞业禁止协议」未命中 | 缺少带企业名插值的正则语义识别与 `nonCompeteAgreement` 字段 | v1.2.2 | ✅ 已修复 |
| BUG-007 | v1.2.1 | `gangyan.zhiye.com`（北森 Phoenix） | 「家庭地址」未识别、重复模块日期扫描误报、`郑重声明` 仍报 Warning | `address` 缺别名、`matchRepeatControl` 缺起止日期、黑名单未过滤 `labelOf` | v1.2.2 / v1.2.3 | ✅ 已修复 |
| BUG-008 | v1.2.2 | `gangyan.zhiye.com`（北森 Phoenix） | `民族` 下拉弹窗未能选中 | 北森 `sc-*` Portal 弹窗未走 DOM 差分侦测，且点中了包裹父容器而非叶子节点 | v1.2.3 | ✅ 已修复 |
| BUG-009 | v1.2.3 | `gangyan.zhiye.com`（北森 Phoenix） | `籍贯` / `户口所在地` 双栏地区选择器（`全部省市` + `已选地区 0/1`）点不进去 | 北森双栏地区弹窗需「中间层点文字/右箭头下钻 + 末级点左侧单选圆圈」并校验 `已选地区 1/1` 后再点 `确定` | v1.3.0 | ✅ 已修复 |
| BUG-010 | v1.2.3 | Windows 邮件待办 | 邮箱连接指引不清，且本机无 `uv` 导致桥接安装脚本报错 | `install-windows.ps1` 强依赖 `uv` 且需手填扩展 ID，缺少 QQ/163/126 预设与授权码指引 | v1.3.0 | ✅ 已修复 |
| BUG-011 | v1.3.0 | `sinochem.hotjob.cn`（大易 HotJob / AntD） | `毕业时间*?`、`国籍/地区`、`学习成绩排名` 被误判为 76% 低置信拦截 | `labelOf` 混入 `autocomplete="off/nope"` 且重复拼接 4 次、`normalizeText` 未去掉问号 `?` | v1.3.1 | ✅ 已修复 |
| BUG-012 | v1.3.0 | `sinochem.hotjob.cn`（大易 HotJob / AntD） | `紧急情况时联系人`、血亲/近姻亲回避、其他部门意愿、招聘途径多选框未命中 | 缺少大易/央企特有问句别名与语义正则 | v1.3.1 | ✅ 已修复 |
| BUG-013 | v1.3.0 | `sinochem.hotjob.cn`（大易 HotJob / AntD） | `ant-rate` 只读星级/简历完整度控件触发多余 Warning；外语得分/奖励类型/期刊分类/论文作者未识别 | `radioGroups` 未排除 `.ant-rate`，`REPEAT_DEFS` 缺大易子字段别名 | v1.3.1 | ✅ 已修复 |
| BUG-014 | v1.3.1 | `sinochem.hotjob.cn`（大易 HotJob / AntD v3） | `出生日期*` 日历卡死在 `1990年 1月` 遮挡后续控件；`性别*` 无 `name` 单选组未点选；AntD 下拉框二次点击被切关 | `fillDateLikeControl` 先调 Phoenix 误点 AntD 日历多次、`chooseAntDate` 对中文 `1990年` 返回 `NaN`；`ant-radio-input` 无 `name` 且文字在 `.ant-radio-wrapper`；`openAndDetectPortal` 对 `.ant-select` 二次点击切关 | v1.3.2 | ✅ 已修复 |
| BUG-015 | v1.3.2 | `job.ndig.com.cn`（Element Plus `el-table`） | 教育/家庭/实习/项目表格无法拆出多行（始终只认 1 行）且家庭成员把姓名错塞进称谓下拉框 | Element Plus `.el-table` 将表头 `.el-table__header` 与表体 `.el-table__body` 拆为两个独立 `<table>`，原逻辑仅查本表 `tHead` 导致列头提取为空且拆行失败 | v1.3.3 | ✅ 已修复 |
| BUG-016 | v1.3.3 | `job.ndig.com.cn`（Element Plus） | 实习起止时间 `.el-range-input` 未填；教育无日期时学校错填进起止时间；项目两列表「项目内容+从事内容」未匹配；基础信息单行「语言能力」被误判为重复模块；其他技能特长/学校社团经历/爱好特长/期望年薪(万元)缺映射 | 新增 `fillElementPlusDateRange`、禁非日期字段写入日期框、适配两列表项目与合并「工作单位及职务」、`specialty` 兜底取 `hobbies`、排除非表格单行 `语言能力` | v1.3.4 | ✅ 已修复 |
| BUG-017 | v1.3.3 | `job.ndig.com.cn`（Element Plus） | 重复填写第 1 条已有内容时触发 `REPEAT_BLOCK_STOPPED_SAFETY` 中断第 2 条；Element Plus 随机 ID `el-id-*` 与 `必填项` 拉低置信度；`奖项证书`、`是否接受相似性岗位调剂`、`单位`、`起止时间` 扫描报 Warning | `fillRecord` 区分 `skipped` 与空失败避免二次补填误刹车；`labelOf` 清洗 `el-id-*`/占位词/校验红字；新增 `awardsSummary`、`willingAdjust` 与 `work.company` 别名、`matchRepeatControl` 识别 `起止时间`/`.el-range-input`、`school` 冲突过滤档案保管问句 | v1.3.4 | ✅ 已修复 |
| BUG-018 | v1.3.4 | `app.mokahr.com`（MokaHR / atsx） | `邮箱*` 漏填且报 `必填项未填写`；`毕业时间*` 填完年份后月份错成 `1` | MokaHR 邮箱可编辑 AutoComplete/combobox 走 `chooseControl` 失败未回退直接输入；拆分 `[年][月]` 占位符在 `.atsx-select-selection__placeholder` 且旧正则对 `"2027-06"` 的「月」误提取年份 `2027`，且 `fillBaseFields` 未联动填写兄弟月份下拉 | v1.3.5 | ✅ 已修复 |
| BUG-019 | v1.3.4 | `app.mokahr.com`（MokaHR / atsx） | `自我描述`（placeholder `简介`）与 `获奖经历`（`获奖时间` `[年][月]` + `奖项名称`）未填入 | 右侧目录锚点菜单（非 `<nav>`/`<aside>`）干扰 `findSection`/`findControlNearLabel`；`FIELD_DEFS.summary` 缺 `简介` 且未进优先队列；`fillYearMonthParts` 仅支持起止双日期（4 个下拉）不支持单日期 `获奖时间`（1 年 + 1 月） | v1.3.5 | ✅ 已修复 |
| BUG-020 | v1.3.4 | `app.mokahr.com`（全站通用） | 多个必填与可选字段留空，但侧边栏「诊断」仍显示 `Err 0 Warn 0` | `fillCurrentFrame` 缺少填后残留空项兜底审计，且 `sidepanel.js` 在切页/加载后自动触发的 `runScan(true)` 会把带警告的填写诊断覆盖清零 | v1.3.5 | ✅ 已修复 |
| BUG-021 | v1.3.5 | `jsdg.zhaopin.com`（智联 Element Plus） | `目前居住地址`、`婚育状况`、`校园经历`、`个人角色`、`入职日期`、`最高个人荣誉`、`目前状态(2027届)` 与 4 条国企处分/失信/劳动纠纷合规问句未识别；已填表格行因 `field_input_KEY_*`/`table_*`/`0 / 50` 误报 20+ 条 Warning | `labelOf` 过滤智联随机 `name`、示例占位符与带空格字数计数器；`scanCurrentFrame` 与 `fillBaseFields` 跳过已有值控件的缺值/未识别误报；补齐国企合规单选正则与上述别名 | v1.3.6 | ✅ 已修复 |
| BUG-022 | v1.3.6 | `jsdg.zhaopin.com`（智联 Element Plus） | Element Plus 只读下拉（`民族`、`学历`、`称谓`、`学校名称`、`专业`）均报 `未检测到弹窗`；`工作（实习）经历` 下 `* 工作描述：` 与紧急联系人三联框（`姓名`/`关系`/`联系方式`）漏填；`职称、职业资格` 低置信误报为 `family.position` 报错 | `openAndDetectPortal` 专项适配 Element Plus（直点 `.el-select__wrapper`/`.el-input__wrapper` + `aria-controls`/`.el-popper` 侦测 + `ArrowDown` 兜底，杜绝二次点击切关）；补齐 `工作（实习）经历` 标题与 `matchEmergencyTriplet` 三联框识别；收紧 `auditUnfilledAfterFill` 重复字段置信度阈值至 `>=80` | v1.3.7 | ✅ 已修复 |
| BUG-023 | v1.3.7 | `sinochem.hotjob.cn`（大易 HotJob） | 扫描误报「资料库暂无项目经历/家庭成员/论文」；`其他途径` 误归类为 `papers.name`、`创业担任职位` 误归类为 `family`、`奖励取得时间` 误归类为 `certificates`、`其他计算机语言` 误归类为外语 `languages`、`发表期刊名称` 未匹配 `papers.journal` | `scanCurrentFrame` 补齐读取 `family`/`projects`/`papers`/`portfolio` 4 个存储键；移除 `papers.name`/`portfolio.name` 裸词 `名称` 并补齐 `发表期刊名称`、`奖励取得时间`、`其他计算机语言`；为 `languages`/`family` 增加防误匹配守卫并清洗条件提示型占位符 | v1.3.8 | ✅ 已修复 |
| BUG-024 | v1.3.8 | `xiaoyuan.zhaopin.com`（智联校招 Element Plus） | `work.position` 错把职位名填进 `职位月薪(税前)` 而把 `职务` 留空并误报为 `family.position`；只读 Element Plus `离职时间` 日期选择器填不进且报 `NO_ALIAS_MATCH`；实习经历内 `工作类型`、`是否有证明人` 漏填且后者误报为 `education.witness`；`[添 加 / 取 消]` 逐条保存卡片报增行失败 Error | 新增 `chooseElementPlusDate`（支持 Element Plus `.el-picker-panel` 年/月/日切换与「至今」快捷选择）；补齐 `work.position`（`职务`）、`work.salary`（`职位月薪`）、`work.type`（`工作类型`，实习区块默认推断「实习」）、`work.hasWitness`（`是否有证明人`，默认推断「否」）；为 `position`/`witness` 增加防冲突守卫并过滤 `[添加/取消]` 逐条提交按钮误点 | v1.3.9 | ✅ 已修复 |
| BUG-025 | v1.3.9 | `app.mokahr.com`（MokaHR Sugar Design `sd-Input`） | `民族`/`籍贯`/`国家/地区`/`能否异地工作` 全报 `DATE_WIDGET_FAILED`，教育/实习/家庭/语言/获奖内几乎所有 `sd-Input-common-input-*` 控件被跳过；`项目经历` 选错 `blockTitle-*` 标题条导致点击「添加」后找不到新增卡片；`年/月 至今` 拆框误报 `education.current`；`公司规模/性质`、`高考数学分数`、`应聘职位`、`项目描述` 误归类 | `isDateControl` 对 `className` 使用裸 `/mm/` 正则误命中 `sd-Input-co[mm]on-input-*` 导致全站控件被判为日期框而中止写入；收紧 `isDateControl` 仅对 `placeholder/aria` 检查日期词；`findSection` 跳过 `blockTitle-*` 仅标题容器并支持父级重绑；`fillControlCore` 可编辑无弹窗控件回退直接输入；补齐 `年/月` 优先识别、`company/languages/family/work.description` 冲突守卫及 `干部经历`/`入党转正时间`/`能否异地工作`/`应聘职位`/`犯罪/解雇` 规则 | v1.3.10 | ✅ 已修复 |
| BUG-026 | v1.3.10 | 全站通用（MV3 侧边栏重载热注入 / 后台填表） | 点击侧边栏 `↻ 重载` 后未刷新网页直接点填表，报 `Cannot access contents of url ... Extension manifest must request permission to access this host` | `manifest.json` 将 `https://*/*` 与 `http://*/*` 放在 `optional_host_permissions`，而 MV3 侧边栏与后台 Service Worker 调用 `chrome.scripting.executeScript` 不会继承 `activeTab` 权限；将其移入 `host_permissions` 并优化错误提示 | v1.3.11 | ✅ 已修复 |
| BUG-027 | v1.3.11 | `app.mokahr.com`（MokaHR Sugar Design） | `获奖时间`/`起止时间` 拆框 `年`/`月` 报 `(未检测到弹窗)`；项目经历内 `职务` 漏填且误归类为 `family.position`；家庭成员 `是否紧急联系人` 误匹配为联系人姓名、`是何关系` 缺别名；获奖卡片内 `干部经历`/`获奖经历` 与高中学位空白触发多条误报 `CONTROL_STILL_EMPTY` | 新增 `findSugarDesignPortal` 与 `body` 二级定位浮层侦测，单击 `sd-Input` 后直接识别弹窗杜绝二次点击切关；补齐 `projects.role`（`职务`）、`family.relation`（`是何关系`）、`family.isEmergencyContact`（`是否紧急联系人` 自动填是/否）与 `awards.description`（`获奖经历`）；`emergencyContactName` 增加 `是否` 冲突守卫，`auditUnfilledAfterFill` 跳过已处理重复块内的基础字段重复误报 | v1.3.12 | ✅ 已修复 |

---

## 如何新增 Bug 记录
1. 在目标网申页打开侧边栏 → 切到 **「诊断」** 标签页。
2. 在任意 Error / Warning 卡片上点 **「记入 Bug」**（或点 **「将当前报错全部记入 Bug」**）。
3. 攒完后点 **「导出 Markdown Bug 清单」**，直接粘贴给 AI 即可批量修复并同步归档到本文件。
