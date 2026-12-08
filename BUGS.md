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

---

## 如何新增 Bug 记录
1. 在目标网申页打开侧边栏 → 切到 **「诊断」** 标签页。
2. 在任意 Error / Warning 卡片上点 **「记入 Bug」**（或点 **「将当前报错全部记入 Bug」**）。
3. 攒完后点 **「导出 Markdown Bug 清单」**，直接粘贴给 AI 即可批量修复并同步归档到本文件。
