const FIELD_DEFS = {
  name: ["姓名", "真实姓名", "中文姓名", "应聘人姓名", "候选人姓名", "本人姓名", "name"],
  formerName: ["曾用名", "别名", "former name"],
  englishName: ["英文姓名", "英文名", "拼音姓名", "姓名拼音", "english name"],
  gender: ["性别", "gender", "sex"],
  birthDate: ["出生日期", "出生年月", "出生时间", "生日", "birth date", "birthday"],
  age: ["年龄", "周岁", "age"],
  nationality: ["国籍（地区）", "国籍/地区", "国家/地区", "国籍", "nationality"],
  ethnicity: ["民族", "民 族", "ethnicity"],
  politics: ["政治面貌", "政党", "党派", "political status"],
  partyDate: ["入党时间", "入团时间", "入党/入团时间", "入党/转正时间", "入党转正时间", "入党日期", "加入党派时间", "党团加入时间"],
  maritalStatus: ["婚姻状况", "婚姻状态", "婚育状况", "婚育情况", "婚否", "marital status"],
  health: ["健康状况", "健康状态", "身体状况"],
  bloodType: ["血型", "blood type"],
  height: ["身高", "身高(cm)", "身高cm"],
  weight: ["体重", "体重(kg)", "体重kg"],
  nativePlace: ["籍贯", "籍 贯", "祖籍"],
  birthplace: ["生源地", "高考前生源地", "生源所在地", "出生地"],
  household: ["户籍所在地", "户籍地址", "户口所在地", "户口地", "户籍地", "户籍"],
  archiveLocation: ["档案所在地", "人事档案所在地", "档案保管单位", "档案存放地", "档案地址"],
  partyOrgLocation: ["党组织关系所在地", "党组织所在地", "党团组织关系", "组织关系所在地"],
  currentCity: ["所在地点", "所在地", "现居住地", "当前居住城市", "现居城市", "现居地", "居住地"],
  address: ["目前居住地址", "当前居住地址", "居住地址", "通信地址", "通讯地址", "联系地址", "详细地址", "现居住地址", "家庭地址", "家庭住址", "家庭通讯地址"],
  country: ["国家", "所在国家", "居住国家", "country"],
  province: ["省份", "省/州", "州", "省市", "province", "state"],
  city: ["城市", "市", "居住城市", "city"],
  postalCode: ["邮政编码", "邮编", "zip code", "postal code", "postcode"],
  phone: ["手机号码", "手机号", "联系电话", "移动电话", "本人手机", "手机", "mobile", "phone"],
  phoneCountryCode: ["电话区号", "手机区号", "国家区号", "country code", "phone code"],
  email: ["电子邮箱", "邮箱地址", "常用邮箱", "电子信箱", "个人邮箱", "邮箱", "E-mail", "Email", "email", "mail"],
  wechat: ["微信号", "微信", "wechat"],
  qq: ["QQ号", "QQ号码", "QQ"],
  linkedin: ["LinkedIn", "领英", "领英主页", "linkedin profile", "linkedin url"],
  github: ["GitHub", "github profile", "github url"],
  personalWebsite: ["个人网站", "个人主页", "博客地址", "website", "personal website"],
  portfolioUrl: ["作品集链接", "作品集", "portfolio", "portfolio url"],
  specialty: ["个人特长", "特长", "兴趣特长", "爱好特长", "兴趣爱好"],
  identityNumber: ["身份证号码", "居民身份证号", "居民身份证号码", "证件号码", "证件号", "身份证号", "身份证", "id number", "national id"],
  identityType: ["证件类型", "证件类别"],
  emergencyContactName: ["紧急联系人姓名", "紧急联络人姓名", "紧急情况时联系人", "紧急情况联系人", "紧急联系人", "紧急联络人", "联系人姓名", "emergency contact name", "emergency contact"],
  emergencyContactRelation: ["紧急联系人关系", "与紧急联系人关系", "联系人关系", "emergency contact relationship", "emergency relationship"],
  emergencyContactPhone: ["紧急联系人电话", "紧急联系人手机号", "紧急联络人电话", "紧急情况联系电话", "紧急联系人手机", "联系人电话", "联系人手机", "emergency contact phone", "emergency phone"],
  isFreshGraduate: ["是否应届生", "是否应届毕业生", "应届生", "生源类型", "毕业生类型", "是否统招应届"],
  gaokaoScore: ["高考成绩", "高考总分", "高考分数"],
  gaokaoProvince: ["高考省份", "高考所在地", "考生所在地", "生源省份"],
  gaokaoType: ["高考科类", "文理科", "高考类别", "学科类别"],
  englishLevel: ["英语等级", "外语等级", "英语水平", "CET等级", "外语水平等级", "第一外语等级"],
  englishScore: ["英语成绩", "四六级成绩", "六级成绩", "四级成绩", "CET-6成绩", "CET-4成绩", "外语成绩", "英语分数"],
  computerLevel: ["计算机等级", "计算机水平", "计算机证书等级"],
  studentCadre: ["在校职务", "校内职务", "学生干部", "干部经历", "担任职务", "学生工作", "社团职务", "学校社团经历", "社团经历", "在校社团经历", "校园经历", "在校经历"],
  rewardPunishment: ["奖惩情况", "有无奖惩记录", "受过何种奖惩", "处分情况", "有无违规违纪"],
  graduationYear: ["毕业年份", "毕业年度", "预计毕业年份", "届别", "graduation year"],
  graduationDate: ["毕业日期", "毕业时间", "预计毕业时间", "预计毕业日期", "graduation date", "expected graduation date"],
  overseasExperience: ["是否有海外经历", "海外经历", "留学经历", "是否海外留学", "international experience"],
  expectedRole: ["期望岗位", "目标岗位", "意向岗位", "申请职位", "应聘职位", "应聘岗位", "desired role", "target role"],
  targetIndustry: ["期望行业", "意向行业", "目标行业", "desired industry", "target industry"],
  targetFunction: ["期望职能", "意向职能", "职位类别", "岗位类别", "job function", "job category"],
  expectedCity: ["期望工作地点", "期望工作城市", "意向工作地", "意向城市", "期望城市", "工作地点意向", "其他意向城市"],
  expectedSalary: ["期望薪资", "期望月薪", "期望年薪", "期望年薪（万元）", "期望年薪(万元)", "期望年薪万元", "薪资要求", "税前月薪", "税前年薪", "期望薪酬"],
  jobType: ["岗位类型", "职位类型", "工作类型", "job type"],
  latestCompany: ["最近公司", "当前公司", "现工作单位"],
  currentPosition: ["当前职位", "目前职位", "最近职位", "current position", "current title"],
  currentDepartment: ["当前部门", "目前部门", "最近部门", "current department"],
  availableDate: ["到岗时间", "可入职时间", "最快入职时间", "入职时间", "available date", "start date"],
  availableDays: ["每周可实习天数", "每周出勤天数", "可实习天数"],
  internshipStartDate: ["最早实习时间", "实习开始时间", "可开始实习时间", "预计可以开始时间", "预计可开始时间", "internship start date"],
  internshipDuration: ["可实习时长", "实习时长", "实习周期", "可连续实习月数", "internship duration"],
  willingRelocate: ["是否接受调动", "能否异地工作", "是否接受异地工作", "是否接受异地", "是否愿意搬迁", "是否接受外派", "relocate", "relocation"],
  willingAdjust: ["是否服从调剂", "服从调剂", "是否接受调剂", "是否接受岗位调剂", "是否接受相似性岗位调剂", "相似性岗位调剂", "岗位调剂", "是否服从工作地点调剂", "是否服从分配", "是否接受工作地点调剂"],
  recruitmentSource: ["如何了解到招聘信息", "如何了解到校招信息", "如何了解到讯飞校招信息", "您是通过什么渠道了解到我们的招聘信息的", "通过什么渠道了解到我们的招聘信息", "通过什么渠道了解到", "什么渠道了解到", "招聘信息来源", "获知渠道", "应聘渠道", "信息来源", "申请渠道", "source of application", "how did you hear about us"],
  relativesAtCompany: ["是否有亲属在本公司", "亲属任职情况", "是否有亲属在职", "是否有亲属在公司任职", "亲属回避", "回避关系", "relative employed", "relatives at company"],
  nonCompeteAgreement: ["竞业禁止", "竞业限制", "知识产权方面的协议", "竞业协议", "保密协议", "non-compete"],
  drivingLicense: ["是否有驾驶证", "驾驶证", "驾照"],
  avatarFile: ["头像", "照片", "证件照", "个人照片", "免冠照", "一寸照", "生活照", "avatar", "photo", "portrait", "headshot", "profile photo"],
  resumeAttachment: ["简历附件", "上传简历", "附件简历", "resume", "cv", "attach resume"],
  school: ["学校名称", "毕业院校", "毕业学校", "就读学校", "院校名称", "就读院校", "学校"],
  college: ["学院名称", "所在学院", "院系名称", "所在院系", "院系", "学院"],
  major: ["专业名称", "所学专业", "就读专业", "二级学科", "专业"],
  educationLevel: ["最高学历", "学历层次", "学历名称", "学历"],
  degree: ["最高学位", "学位名称", "获得学位", "学位"],
  educationType: ["学历类型", "学习形式", "培养方式", "教育类型", "学制类型", "办学形式", "education type", "study mode", "study form"],
  gpa: ["平均绩点", "绩点", "GPA", "平均学分绩点"],
  rank: ["专业排名", "专业综合排名", "学习成绩排名", "班级排名", "年级排名", "学业排名", "综合排名", "成绩排名", "排名"],
  doubleDegree: ["是否双学位", "双学位", "第二学位", "辅修学位", "dual degree", "double degree"],
  mba: ["是否MBA", "是否为MBA", "MBA项目", "工商管理硕士", "mba"],
  courses: ["主修课程", "专业课程", "核心课程", "课程"],
  skillsSummary: ["擅长的开发语言", "开发语言", "其他计算机语言", "计算机语言", "编程语言", "专业技能", "技能特长", "其他技能特长", "计算机技能"],
  languagesSummary: ["外语能力", "语言能力", "外语水平"],
  awardsSummary: ["奖项证书", "获奖证书", "荣誉奖项", "获奖经历", "所获奖项", "证书奖项", "获奖情况", "最高个人荣誉", "个人荣誉", "所获最高奖学金", "最高奖学金"],
  summary: ["自我评价", "自我描述", "个人评价", "个人总结", "个人简介", "自我介绍", "自我简介", "简介"]
};

const REPEAT_DEFS = [
  {
    type: "education",
    titles: ["教育经历", "教育背景", "学习经历", "学历信息", "教育信息", "education", "education history", "academic background"],
    anchors: ["学校名称", "毕业院校", "毕业学校", "就读学校", "院校名称", "就读院校", "学校", "school", "university", "college"],
    fields: {
      school: FIELD_DEFS.school,
      college: FIELD_DEFS.college,
      major: FIELD_DEFS.major,
      level: FIELD_DEFS.educationLevel,
      degree: FIELD_DEFS.degree,
      type: FIELD_DEFS.educationType,
      admissionType: ["入学方式", "招生方式", "录取方式", "入学途径", "生源方式"],
      studyDuration: ["学制", "修业年限", "学习年限", "学制年限"],
      city: ["学校所在地", "学校城市", "就读城市", "院校所在地", "location"],
      gpa: FIELD_DEFS.gpa,
      rank: FIELD_DEFS.rank,
      doubleDegree: FIELD_DEFS.doubleDegree,
      mba: FIELD_DEFS.mba,
      courses: FIELD_DEFS.courses,
      research: ["研究方向", "研究领域", "研究课题", "research area", "field of research"],
      thesis: ["毕业论文", "论文题目", "毕业设计", "thesis", "dissertation"],
      mentor: ["导师", "指导教师", "指导老师", "supervisor", "advisor"],
      witness: ["证明人", "学校证明人", "教育证明人"],
      witnessPhone: ["证明人电话", "证明人联系方式", "证明人手机"],
      current: ["至今", "仍在就读", "是否在读", "currently studying"]
    },
    label: record => `${record.level ? `[${record.level}] ` : ""}${record.school || "未填写学校"} / ${record.major || "未填写专业"}`
  },
  {
    type: "family",
    titles: ["家庭成员", "家庭情况", "主要家庭成员", "家庭主要成员", "主要社会关系", "家庭关系", "亲属信息", "家庭主要成员及重要社会关系", "family", "family members"],
    anchors: ["成员姓名", "亲属姓名", "家庭成员姓名", "姓名", "name"],
    fields: {
      name: ["成员姓名", "亲属姓名", "家庭成员姓名", "姓名", "name"],
      relation: ["与本人关系", "是何关系", "与本人是何关系", "亲属关系", "成员关系", "称谓", "关系", "relation", "relationship"],
      age: ["年龄", "出生年月", "出生日期", "age"],
      company: ["工作单位", "工作单位及部门", "单位名称", "任职单位", "所在单位", "工作单位及职务", "公司", "company"],
      position: ["职务", "担任职务", "职位", "岗位", "职业", "position", "title"],
      politics: ["政治面貌", "政党"],
      phone: ["联系电话", "手机号码", "手机号", "联系方式", "电话", "phone"],
      isEmergencyContact: ["是否紧急联系人", "是否为紧急联系人", "是否设为紧急联系人"]
    },
    label: record => `${record.relation || "成员"}：${record.name || "未填写姓名"}`
  },
  {
    type: "work",
    titles: ["实习经历", "工作（实习）经历", "工作(实习)经历", "工作与实习经历", "实习/工作经历", "实习经验", "工作经历", "工作经验", "工作信息", "任职经历", "校外实习或工作经历", "校外实习", "校外工作经历", "work experience", "employment history", "experience", "实习/项目经历", "实习与工作经历", "工作/实习经历", "Internship", "Internships", "Work Experience"],
    anchors: ["公司名称", "企业名称", "单位名称", "实习单位", "任职公司", "公司", "企业", "company", "employer", "organization", "实习公司", "Organization", "Organisation"],
    fields: {
      company: ["公司名称", "企业名称", "单位名称", "实习单位", "任职公司", "单位", "公司", "企业", "company", "employer", "organization", "实习公司", "Organization", "Organisation"],
      department: ["所在部门", "部门名称", "任职部门", "实习部门", "部门", "department", "team"],
      position: ["职位名称", "岗位名称", "任职岗位", "担任岗位", "实习岗位", "担任职务", "职务", "职位", "岗位", "job title", "title", "position"],
      type: ["工作类型", "工作性质", "经历类型", "实习/全职", "employment type"],
      city: ["工作地点", "工作城市", "实习地点", "城市", "location", "city"],
      industry: ["所在行业", "所属行业", "行业"],
      supervisor: ["汇报对象", "直接上级", "上级"],
      scale: ["公司规模", "企业规模", "规模"],
      nature: ["公司性质", "企业性质"],
      salary: ["职位月薪(税前)", "职位月薪（税前）", "职位月薪", "税前月薪", "薪酬/福利", "薪资/福利", "薪酬", "薪资", "月薪", "salary"],
      leaveReason: ["离职原因", "离职理由", "reason for leaving"],
      description: ["工作职责", "工作内容", "实习内容", "工作描述", "职责描述", "经历描述", "内容", "描述", "description", "responsibilities"],
      hasWitness: ["是否有证明人", "是否有工作证明人", "有无证明人", "是否有实习证明人"],
      hasExperience: ["是否有相关经历", "是否有校外实习或工作经历", "是否有实习经历", "是否有工作经历", "相关经历"]
    },
    label: record => `${record.company || "未填写公司"} / ${record.position || "未填写职位"}`
  },
  {
    type: "projects",
    titles: ["项目经历", "项目经验", "项目实践", "在校实践", "社会实践", "校园实践", "projects", "project experience"],
    anchors: ["项目名称", "课题名称", "实践名称", "project name"],
    fields: {
      name: ["项目名称", "课题名称", "实践名称"],
      role: ["项目角色", "个人角色", "担任角色", "项目职位", "实践角色", "担任职务", "职务", "职责"],
      content: ["项目内容", "项目描述", "实践描述", "实践内容", "从事内容", "内容"],
      duty: ["从事内容", "本人职责", "项目中职责", "主要职责", "负责内容"],
      result: ["项目成果", "项目业绩", "成果"],
      link: ["项目链接", "项目地址", "project url", "project link"],
      current: ["至今", "仍在进行", "currently ongoing"]
    },
    label: record => record.name || "未填写项目"
  },
  {
    type: "languages",
    titles: ["语言能力", "外语能力", "语言技能", "languages", "language skills"],
    anchors: ["语言类型", "外语语种", "语种", "语言", "language"],
    fields: {
      language: ["语言类型", "外语语种", "语种", "语言"],
      exam: ["考试类型", "证书", "考试/水平", "等级"],
      score: ["考试成绩", "得分", "分数", "成绩"],
      proficiency: ["掌握程度", "熟练程度", "读写能力"],
      speaking: ["听说能力", "口语能力"],
      writing: ["读写能力", "书写能力"]
    },
    label: record => record.language || "未填写语种"
  },
  {
    type: "skills",
    titles: ["专业技能", "技能特长", "技能列表", "个人技能", "技能", "技能/证书", "技能证书", "特长与技能", "skills", "technical skills"],
    anchors: ["技能名称", "技能证书", "skill name"],
    fields: {
      name: ["技能名称", "技能证书", "技能", "skill name"],
      level: ["掌握程度", "熟练程度", "技能等级", "熟练度", "proficiency", "skill level"],
      years: ["使用年限", "掌握年限", "years of experience"],
      description: ["技能描述", "技能说明", "描述", "description"]
    },
    label: record => record.name || "未填写技能"
  },
  {
    type: "awards",
    titles: ["获奖经历", "获奖情况", "奖励情况", "荣誉奖励", "awards", "honors"],
    anchors: ["奖项名称", "奖励名称", "荣誉名称", "获奖项", "award", "honor"],
    fields: {
      name: ["奖项名称", "奖励名称", "荣誉名称", "获奖项"],
      date: ["获奖时间", "奖励时间", "获奖日期", "奖励取得时间", "获奖取得时间", "award date"],
      level: ["奖励等级", "奖励类型", "奖项级别", "级别"],
      issuer: ["颁奖机构", "授予单位", "颁发单位", "issuer"],
      description: ["奖励描述", "奖项描述", "获奖描述", "获奖经历", "说明"]
    },
    label: record => record.name || "未填写奖项"
  },
  {
    type: "papers",
    titles: ["论文/专著", "论文期刊", "论文经历", "学术成果", "publications", "papers"],
    anchors: ["论文名称", "专著名称", "论文题目", "论著名称", "publication", "paper"],
    fields: {
      name: ["论文名称", "专著名称", "论文题目", "论著名称"],
      date: ["发布时间", "发表时间", "出版时间"],
      journal: ["发表期刊名称", "刊物名称", "期刊名称"],
      level: ["刊物层级", "期刊分类", "期刊级别", "journal level"],
      authorOrder: ["作者顺序", "论文作者", "作者排名", "author order"],
      factor: ["影响因子", "impact factor"],
      link: ["论文链接", "DOI", "publication url"],
      description: ["成果描述", "论文描述", "论文详情", "专著描述", "描述"]
    },
    label: record => record.name || "未填写论文"
  },
  {
    type: "certificates",
    titles: ["证书", "资格证书", "技能证书", "资质证书", "certifications", "certificates", "licenses"],
    anchors: ["证书名称", "技能证书", "certificate", "certification", "license"],
    fields: {
      name: ["证书名称", "技能证书"],
      level: ["证书级别", "级别"],
      date: ["获得时间", "取得时间"],
      issuer: ["颁发机构", "发证机构"],
      description: ["证书描述", "说明"]
    },
    label: record => record.name || "未填写证书"
  },
  {
    type: "portfolio",
    titles: ["作品集", "个人作品", "作品经历", "portfolio", "work samples"],
    anchors: ["作品名称", "作品标题", "portfolio name", "work sample"],
    fields: {
      name: ["作品名称", "作品标题"],
      type: ["作品类型", "作品类别", "type"],
      link: ["作品链接", "作品地址", "portfolio url", "work sample url"],
      description: ["作品描述", "作品说明", "description"]
    },
    label: record => record.name || "未填写作品"
  }
];

const sleep = ms => new Promise(resolve => {
  const effective = document.hidden ? Math.min(ms, 80) : ms;
  setTimeout(resolve, effective);
});
const fileControlTypes = new WeakMap();

// === Pro Engine: 防乱填守卫、元素追踪、撤销快照、高亮定位、聚焦追踪 ===
const FIELD_CONFLICT_GUARDS = {
  name: /紧急|联系人|联络人|家庭|父母|父亲|母亲|亲属|家属|配偶|证明人|导师|指导|推荐人|公司|企业|单位|学校|院校|专业|学院|院系|项目|奖项|奖励|证书|论文|刊物|课程|银行|开户|职位|岗位|部门|用户名|登录名|账号|昵称|作品/,
  phone: /紧急|联系人|联络人|家庭|父母|父亲|母亲|亲属|证明人|导师|推荐人|单位|公司|座机|固话|传真|区号/,
  email: /证明人|导师|推荐人|紧急|联系人|HR|企业/,
  school: /学院|院系|专业|证明人|导师|城市|所在地|档案保管|档案存放|人才市场|就业服务中心|社团|活动|职务|干部|处分|违纪|开除|审查|处罚|失信|纠纷/,
  college: /学校名称|毕业院校|专业/,
  major: /排名|课程|学院|学校|技能|获奖|奖项|荣誉|竞赛|特长|经历/,
  politics: /父亲|母亲|家庭|亲属|成员|配偶|组织关系/,
  birthDate: /入学|毕业|入党|入团|开始|结束|起止|到岗|入职|离职|获奖|发证|取得|发表|有效|截止/,
  graduationDate: /出生|生日|入党|入团|开始|入学|入职|到岗|有效/,
  currentCity: /期望|意向|目标|工作地|户籍|户口|籍贯|生源|学校|高考|档案|党组织|地址/,
  city: /期望|意向|目标|工作地|户籍|户口|籍贯|生源|学校|高考|档案|党组织/,
  nativePlace: /户籍|户口|现居|通信|联系地址|期望|工作地|高考/,
  household: /现居|通信|联系地址|期望|工作地|籍贯/,
  expectedCity: /现居|户籍|户口|籍贯|生源|学校|通讯|通信/,
  address: /邮箱|email|链接|网址|url|户籍|档案|党组织/,
  age: /年限|工作年|使用年|学制|父亲|母亲|家庭|亲属|成员/,
  gender: /父亲|母亲|家庭|亲属|成员/,
  degree: /双学位|学历层次|最高学历|学习形式/,
  educationLevel: /双学位|学习形式|英语|外语|计算机|奖励|证书|刊物|掌握|熟练/,
  gpa: /排名|高考|英语|四六级/,
  rank: /作者|论文|高考/,
  company: /规模|性质|人数|行业|类型|简介|地址|地点/,
  position: /月薪|年薪|薪资|薪酬|工资|待遇|福利|证明人/,
  currentPosition: /月薪|年薪|薪资|薪酬|工资|待遇|福利/,
  witness: /是否有|有无/,
  emergencyContactName: /是否|电话|手机|关系/,
  summary: /项目|工作|实习|奖励|获奖|证书|论文|作品|技能|奖惩/
};

const BLACKLIST_CONTROL_RE = /验证码|校验码|图形码|动态码|短信码|captcha|verify.?code|sms.?code|搜索|查找|筛选|关键字|keyword|search|登录密码|确认密码|新密码|旧密码|password|阅读并同意|同意协议|隐私政策|用户协议|郑重声明|本人承诺|诚信声明|承诺声明|本人保证|声明事项|本人已知晓|我已知晓/i;

function isBlacklistedControl(element) {
  if (!element) return true;
  if (element.matches?.(".ant-rate,.ant-rate-disabled,[class*='ant-rate']") || element.closest?.(".ant-rate,.ant-rate-disabled")) {
    return true;
  }
  if (element instanceof HTMLInputElement) {
    if (["password", "search", "submit", "button", "reset", "image", "hidden"].includes(element.type)) {
      return true;
    }
  }
  const attrText = [
    element.id,
    element.getAttribute?.("name"),
    element.getAttribute?.("placeholder"),
    element.getAttribute?.("aria-label"),
    element.getAttribute?.("autocomplete")
  ].filter(Boolean).join(" ");
  if (BLACKLIST_CONTROL_RE.test(attrText)) return true;
  // Also guard standalone checkbox for user agreements & declarations (e.g. 北森 郑重声明)
  if (element instanceof HTMLInputElement && element.type === "checkbox") {
    const wrap = element.closest?.("label,.phoenix-checkbox,.ant-checkbox-wrapper,.el-checkbox,.form-item") || element.parentElement;
    const around = (wrap?.innerText || element.parentElement?.innerText || "").slice(0, 120);
    if (BLACKLIST_CONTROL_RE.test(around) || /服务条款|承诺书|知情同意|声明/.test(around)) return true;
  }
  return false;
}

function hasFieldConflict(key, labelText) {
  const guard = FIELD_CONFLICT_GUARDS[key];
  if (!guard) return false;
  const raw = String(labelText || "").trim();
  if (key === "summary" && /^(?:自我描述|自我评价|自我介绍|个人简介|个人总结|自我简介|简介)(?:\s|$)/.test(raw)) {
    return false;
  }
  return guard.test(raw);
}

const jfElementRegistry = new Map();
const jfElementToUid = new WeakMap();
let jfUidCounter = 1;
let lastFillSnapshots = [];
let lastFocusedEditable = null;

function assignFieldUid(element) {
  if (!element) return "";
  if (jfElementToUid.has(element)) return jfElementToUid.get(element);
  const uid = `jf-${jfUidCounter++}`;
  jfElementToUid.set(element, uid);
  jfElementRegistry.set(uid, element);
  return uid;
}

const OPTION_SYNONYM_GROUPS = [
  ["中共党员", "党员", "中国共产党党员", "中共正式党员", "中共党员含预备", "中共党员(含预备)", "中共党员（含预备）"],
  ["中共预备党员", "预备党员"],
  ["共青团员", "团员", "中国共青团员"],
  ["群众", "普通群众", "普通公民", "无党派群众"],
  ["博士", "博士研究生", "博士学位", "研究生博士", "phd", "doctor"],
  ["硕士", "硕士研究生", "硕士学位", "研究生", "研究生硕士", "全日制硕士", "master"],
  ["本科", "大学本科", "大学学士", "全日制本科", "普通本科", "本科毕业", "学士", "学士学位", "bachelor"],
  ["大专", "专科", "大学专科", "高职高专", "高职", "associate"],
  ["高中", "普通高中", "高级中学", "中学", "highschool"],
  ["汉族", "汉"],
  ["未婚", "单身", "未婚未育"],
  ["已婚", "已婚未育", "已婚已育"],
  ["居民身份证", "身份证", "二代身份证", "中国居民身份证", "大陆居民身份证", "中华人民共和国居民身份证"],
  ["男", "男性", "male"],
  ["女", "女性", "female"],
  ["统招", "普通统招", "全国统招", "普通高考", "统招全日制"],
  ["全国普通高等院校全日制", "全日制", "全日制普通高校", "普通全日制", "全日制统招"],
  ["应届毕业生", "应届生", "国内应届生", "统招应届", "是"],
  ["网络", "官网", "招聘官网", "招聘网站", "企业官网", "互联网", "公众号", "微信公众号", "微信", "牛客", "牛客网", "智联", "BOSS直聘", "前程无忧", "线上", "校园网", "中化招聘官网/公众号", "第三方公众号"],
  ["介绍", "内推", "内部推荐", "推荐", "朋友推荐", "同学推荐", "老师推荐", "亲友介绍", "熟人介绍", "老师或同学推荐", "员工推荐"],
  ["双选会", "招聘会", "校招会", "校园招聘会", "线下双选会/宣讲会"],
  ["宣讲会", "校园宣讲", "宣讲", "空中宣讲", "空中宣讲会"],
  ["否", "无", "没有签订", "未签订", "没有", "不涉及", "无竞业", "不能", "不可以", "不愿意", "不接受"],
  ["是", "有", "签订过", "已签订", "能", "可以", "愿意", "接受"]
];

let appliedOtaSignature = "";

function applyOtaRules(otaRules) {
  if (!otaRules || typeof otaRules !== "object") return;
  const sig = JSON.stringify(otaRules);
  if (sig === appliedOtaSignature) return;
  appliedOtaSignature = sig;

  if (otaRules.fieldAliases && typeof otaRules.fieldAliases === "object") {
    Object.entries(otaRules.fieldAliases).forEach(([key, aliases]) => {
      if (!Array.isArray(aliases) || !aliases.length) return;
      if (!FIELD_DEFS[key]) FIELD_DEFS[key] = [];
      aliases.forEach(a => {
        const s = String(a || "").trim();
        if (s && !FIELD_DEFS[key].includes(s)) FIELD_DEFS[key].unshift(s);
      });
    });
  }

  if (otaRules.repeatFieldAliases && typeof otaRules.repeatFieldAliases === "object") {
    Object.entries(otaRules.repeatFieldAliases).forEach(([secType, fieldMap]) => {
      const def = REPEAT_DEFS.find(d => d.type === secType);
      if (!def || !fieldMap || typeof fieldMap !== "object") return;
      Object.entries(fieldMap).forEach(([fKey, aliases]) => {
        if (!Array.isArray(aliases) || !aliases.length) return;
        if (!def.fields[fKey]) def.fields[fKey] = [];
        aliases.forEach(a => {
          const s = String(a || "").trim();
          if (s && !def.fields[fKey].includes(s)) def.fields[fKey].unshift(s);
        });
      });
    });
  }

  if (Array.isArray(otaRules.optionSynonyms)) {
    otaRules.optionSynonyms.forEach(group => {
      if (Array.isArray(group) && group.length >= 2) {
        OPTION_SYNONYM_GROUPS.push(group.map(v => String(v || "").trim()).filter(Boolean));
      }
    });
  }
}

function nearestHeadingFor(element) {
  let node = element?.parentElement;
  for (let d = 0; node && node !== document.body && d < 10; d += 1, node = node.parentElement) {
    const h = node.querySelector(":scope > h1, :scope > h2, :scope > h3, :scope > h4, :scope > legend, :scope > [class*='title'], :scope > [class*='header']");
    if (h && !h.contains(element)) {
      const txt = shortText(h);
      if (txt && txt.length <= 36) return txt;
    }
  }
  return "";
}

function buildControlDomSnapshot(element) {
  if (!element) return {};
  const comp = componentType(element);
  const rawLabel = (labelOf(element) || "").trim().slice(0, 80);
  const tblLabel = (tableCellLabelOf(element) || "").trim().slice(0, 60);
  const pDebug = lastPortalDebug.get(element);
  const opts = (comp === "select" || comp === "option-group" || comp === "radio" || comp === "checkbox")
    ? (targetOptions(element).slice(0, 15).length ? targetOptions(element).slice(0, 15) : (pDebug?.sampleOptions || []))
    : (pDebug?.sampleOptions || []);
  return {
    tag: (element.tagName || "").toLowerCase(),
    type: element.getAttribute?.("type") || "",
    component: comp,
    extractedLabel: rawLabel,
    tableHeader: tblLabel,
    placeholder: (element.getAttribute?.("placeholder") || "").slice(0, 60),
    name: (element.getAttribute?.("name") || "").slice(0, 60),
    id: (element.id || "").slice(0, 60),
    className: String(element.className || "").slice(0, 80),
    readOnly: Boolean(element.readOnly),
    nearestHeading: nearestHeadingFor(element),
    portalClass: pDebug?.portalClass || "",
    options: opts
  };
}

function diagnoseUnmatchedControl(element, customFields = []) {
  const uid = assignFieldUid(element);
  const dom = buildControlDomSnapshot(element);
  const label = dom.extractedLabel;
  if (!label) {
    return {
      uid,
      severity: "warning",
      code: "NO_LABEL_FOUND",
      title: `未提取到标签（${dom.tag}${dom.placeholder ? ` · ${dom.placeholder}` : ""}）`,
      reason: "该控件附近未找到可识别的文字标签（可能是特殊嵌套 DOM / 图标标签 / 非标准组件）",
      dom
    };
  }
  // Check if a conflict guard blocked a high-scoring match
  let blockedCandidate = null;
  let closestCandidate = null;
  Object.entries(FIELD_DEFS).forEach(([key, aliases]) => {
    const m = bestAlias(label, aliases);
    if (!m) return;
    if (hasFieldConflict(key, label)) {
      if (!blockedCandidate || m.score > blockedCandidate.score) {
        blockedCandidate = { key, alias: m.alias, score: m.score };
      }
      return;
    }
    if (!closestCandidate || m.score > closestCandidate.score) {
      closestCandidate = { key, alias: m.alias, score: m.score };
    }
  });
  if (blockedCandidate && blockedCandidate.score >= 70) {
    return {
      uid,
      severity: "warning",
      code: "CONFLICT_BLOCKED",
      key: blockedCandidate.key,
      confidence: blockedCandidate.score,
      title: `冲突守卫拦截：${label.slice(0, 28)}`,
      reason: `原本近似「${blockedCandidate.alias}」(${blockedCandidate.score}%)，但包含易混淆词，已自动拦截防止乱填`,
      dom
    };
  }
  return {
    uid,
    severity: "warning",
    code: "NO_ALIAS_MATCH",
    key: closestCandidate?.key || "",
    confidence: closestCandidate?.score || 0,
    title: `未收录字段：${label.slice(0, 32)}`,
    reason: closestCandidate
      ? `规则库未收录该字段标签（最接近「${closestCandidate.alias}」仅 ${closestCandidate.score}%），可通过 OTA 补丁添加别名`
      : "规则库别名表中无匹配项，可通过复制诊断报告进行 OTA 规则优化",
    dom
  };
}

function ensureProStyles() {
  if (document.getElementById("jianfill-pro-styles")) return;
  const style = document.createElement("style");
  style.id = "jianfill-pro-styles";
  style.textContent = `
    [data-jf-mark="filled"] {
      outline: 2px solid rgba(16, 185, 129, 0.72) !important;
      outline-offset: 1px !important;
      transition: outline-color 0.25s ease !important;
    }
    [data-jf-mark="pending"] {
      outline: 2px dashed rgba(245, 158, 11, 0.9) !important;
      outline-offset: 1px !important;
      background-color: rgba(254, 243, 199, 0.22) !important;
    }
    [data-jf-mark="error"] {
      outline: 2px dashed rgba(220, 38, 38, 0.88) !important;
      outline-offset: 1px !important;
      background-color: rgba(254, 226, 226, 0.22) !important;
    }
    [data-jf-flash="1"] {
      outline: 3px solid #4f46e5 !important;
      outline-offset: 2px !important;
      box-shadow: 0 0 0 6px rgba(79, 70, 229, 0.22) !important;
    }
  `;
  (document.head || document.documentElement).appendChild(style);
}

function markControlVisual(element, status) {
  if (!element || !element.setAttribute) return;
  ensureProStyles();
  const target = selectWrapperFor(element) || element;
  if (status) target.setAttribute("data-jf-mark", status);
  else target.removeAttribute("data-jf-mark");
}

function clearAllVisualMarkers() {
  document.querySelectorAll("[data-jf-mark]").forEach(node => node.removeAttribute("data-jf-mark"));
}

function highlightControlByUid(uid) {
  const el = jfElementRegistry.get(uid);
  if (!el || !el.isConnected) return { ok: false, error: "页面元素已变更或不存在" };
  ensureProStyles();
  const target = selectWrapperFor(el) || el;
  target.scrollIntoView({ behavior: "smooth", block: "center" });
  target.setAttribute("data-jf-flash", "1");
  setTimeout(() => target.removeAttribute("data-jf-flash"), 2000);
  return { ok: true };
}

function captureSnapshot(element) {
  if (!element || !element.isConnected) return null;
  if (element instanceof HTMLInputElement && element.type === "file") return null;
  if (element instanceof HTMLInputElement && (element.type === "checkbox" || element.type === "radio")) {
    return { element, kind: "check", checked: element.checked };
  }
  if (element instanceof HTMLSelectElement) {
    return { element, kind: "select", value: element.value };
  }
  if (element instanceof HTMLInputElement || element instanceof HTMLTextAreaElement) {
    return { element, kind: "input", value: element.value };
  }
  if (element.isContentEditable) {
    return { element, kind: "editable", value: element.textContent || "" };
  }
  return null;
}

function restoreSnapshot(snap) {
  if (!snap || !snap.element || !snap.element.isConnected) return false;
  const el = snap.element;
  try {
    if (snap.kind === "check") {
      if (el.checked !== snap.checked) el.click();
      el.checked = snap.checked;
      el.dispatchEvent(new Event("change", { bubbles: true }));
    } else if (snap.kind === "select") {
      el.value = snap.value;
      el.dispatchEvent(new Event("change", { bubbles: true }));
    } else if (snap.kind === "input") {
      setNativeValue(el, snap.value);
    } else if (snap.kind === "editable") {
      setNativeValue(el, snap.value);
    }
    markControlVisual(el, "");
    return true;
  } catch {
    return false;
  }
}

function undoLastFill() {
  if (!lastFillSnapshots.length) return { ok: true, restored: 0 };
  let restored = 0;
  for (let i = lastFillSnapshots.length - 1; i >= 0; i -= 1) {
    if (restoreSnapshot(lastFillSnapshots[i])) restored += 1;
  }
  lastFillSnapshots = [];
  clearAllVisualMarkers();
  return { ok: true, restored };
}

document.addEventListener("focusin", event => {
  const el = event.target;
  if (!el) return;
  if (
    (el instanceof HTMLInputElement && !["hidden", "file", "submit", "button", "reset"].includes(el.type)) ||
    el instanceof HTMLTextAreaElement ||
    el instanceof HTMLSelectElement ||
    el.isContentEditable ||
    el.getAttribute?.("role") === "combobox"
  ) {
    lastFocusedEditable = el;
  }
}, true);

function reportBgProgress(jobId, percent, phase, detail = "") {
  if (!jobId) return;
  try {
    chrome.runtime.sendMessage({
      type: "BG_PROGRESS_UPDATE",
      jobId,
      percent,
      phase,
      detail
    }).catch?.(() => {});
  } catch {}
}

// === Pro Engine: 教育经历灵活策略 + 页面要求智能识别 ===
const DEFAULT_EDUCATION_POLICY = {
  order: "auto",       // "auto" | "desc" | "asc" | "original"
  highSchool: "auto",  // "auto" | "include" | "exclude"
  onlyHighest: false
};

function detectEducationPageHints(sectionRoot) {
  const scopes = [];
  if (sectionRoot) {
    scopes.push(sectionRoot);
    if (sectionRoot.previousElementSibling) scopes.push(sectionRoot.previousElementSibling);
    if (sectionRoot.parentElement) scopes.push(sectionRoot.parentElement);
  } else {
    scopes.push(document.body || document.documentElement);
  }
  const textChunks = [];
  for (const scope of scopes) {
    if (!scope) continue;
    const raw = (scope.innerText || scope.textContent || "").slice(0, scope === document.body ? 1600 : 700);
    if (raw) textChunks.push(raw);
    if (textChunks.join(" ").length > 900) break;
  }
  const text = textChunks.join(" ").replace(/\s+/g, " ");
  let order = null;
  let highSchool = null;
  let onlyHighest = false;
  const notes = [];

  if (/仅需?填?写?最高学历|只需填?写?最高学历|最高学历即可/.test(text)) {
    onlyHighest = true;
    order = "desc";
    notes.push("页面提示仅填最高学历");
  }
  if (!order) {
    if (/最高学历[起开]|从最高学历|按时间倒序|由近及远|从高到低|倒序填写|最新学历在前/.test(text)) {
      order = "desc";
      notes.push("页面要求最高学历开始（倒序）");
    } else if (/最低学历[起开]|从最低学历|按时间顺序|由远及近|从低到高|正序填写|(?:从)?高中[阶起开]|从大专[阶起开]|从本科[阶起开]/.test(text)) {
      order = "asc";
      notes.push("页面要求从低到高正序填写");
    }
  }
  if (/从高中|高中[阶起开及]|含高中|包括高中|填至高中|中学阶段|高中及以上/.test(text) && !/不含高中|无需.*?高中|不用.*?高中|不需要.*?高中/.test(text)) {
    highSchool = "include";
    notes.push("页面要求包含高中阶段");
  } else if (/不含高中|无需.*?高中|不用.*?高中|不需要.*?高中|从大学|从本科|从大专|大专及以上|本科及以上|高等教育阶段/.test(text)) {
    highSchool = "exclude";
    notes.push("页面要求不含高中（大学/大专起）");
  }
  return { order, highSchool, onlyHighest, notes };
}

function eduDateWeight(record) {
  const end = String(record?.end || "");
  if (/至今|present|now/i.test(end)) return 999912;
  const m = (end || String(record?.start || "")).match(/(\d{4})\D{0,3}(\d{1,2})?/);
  if (!m) return 0;
  return Number(m[1]) * 100 + Number(m[2] || 6);
}

function resolveEducationPlan(rawEducation = [], policyInput = {}, sectionRoot = null) {
  const policy = { ...DEFAULT_EDUCATION_POLICY, ...(policyInput || {}) };
  const hints = detectEducationPageHints(sectionRoot);
  const effectiveOnlyHighest = Boolean(policy.onlyHighest || (policy.order === "auto" && hints.onlyHighest));
  const effectiveOrder = policy.order === "auto" ? (hints.order || "desc") : policy.order;
  const effectiveIncludeHighSchool = policy.highSchool === "auto"
    ? (hints.highSchool === "include")
    : (policy.highSchool === "include");

  const indexed = (Array.isArray(rawEducation) ? rawEducation : []).map((record, idx) => ({
    record,
    idx,
    rank: educationRank(record),
    dateWeight: eduDateWeight(record)
  }));

  let filtered = indexed.slice();
  if (effectiveOnlyHighest && filtered.length) {
    const best = filtered.reduce((a, b) =>
      (b.rank !== a.rank ? b.rank > a.rank : b.dateWeight > a.dateWeight) ? b : a
    );
    filtered = [best];
  } else if (!effectiveIncludeHighSchool && filtered.length) {
    const nonHigh = filtered.filter(item => item.rank > 1 || (item.rank === 0 && !/高中|中专|初中|职高|中学/.test(`${item.record.level || ""}${item.record.school || ""}`)));
    if (nonHigh.length) filtered = nonHigh;
  }

  if (effectiveOrder === "desc") {
    filtered.sort((a, b) => (b.rank - a.rank) || (b.dateWeight - a.dateWeight) || (a.idx - b.idx));
  } else if (effectiveOrder === "asc") {
    filtered.sort((a, b) => (a.rank - b.rank) || (a.dateWeight - b.dateWeight) || (a.idx - b.idx));
  }

  const records = filtered.map(item => item.record);
  const orderText = effectiveOnlyHighest
    ? "仅最高学历"
    : effectiveOrder === "desc" ? "最高学历起（倒序）"
    : effectiveOrder === "asc" ? "最低学历起（正序）"
    : "按资料库原序";
  const hsText = effectiveOnlyHighest ? "" : (effectiveIncludeHighSchool ? "含高中" : "不含高中");

  return {
    records,
    totalCount: indexed.length,
    effectiveOrder,
    effectiveIncludeHighSchool,
    effectiveOnlyHighest,
    detectedHints: hints.notes,
    summaryText: [orderText, hsText].filter(Boolean).join(" · "),
    preview: records.map(r => `${r.level || "学历"}·${r.school || "未填学校"}`)
  };
}

function normalizeText(value) {
  return String(value || "")
    .replace(/[\s\u00a0]+/g, "")
    .replace(/[＊*：:?？]/g, "")
    .toLocaleLowerCase("zh-CN");
}

function isVisible(element) {
  if (!element || !element.isConnected) return false;
  const style = getComputedStyle(element);
  return style.visibility !== "hidden" &&
    style.display !== "none" &&
    element.getClientRects().length > 0;
}

function queryAllDeep(root, selectors) {
  const roots = [root || document];
  const result = [];
  for (let index = 0; index < roots.length; index += 1) {
    const scope = roots[index];
    scope.querySelectorAll?.(selectors).forEach(element => {
      if (!result.includes(element)) result.push(element);
    });
    scope.querySelectorAll?.("*").forEach(element => {
      if (element.shadowRoot) roots.push(element.shadowRoot);
    });
  }
  return result;
}

function ownerRoot(element) {
  return element?.getRootNode?.() || document;
}

function rootById(root, id) {
  if (!id) return null;
  return root?.getElementById?.(id) || document.getElementById(id);
}

function controls(root = document) {
  const selectors = [
    "input:not([type=hidden]):not([type=file])",
    "textarea",
    "select",
    ".atsx-select",
    "[contenteditable=true]",
    "[role=combobox]"
  ].join(",");
  const result = [];
  queryAllDeep(root, selectors).forEach(element => {
    if (!isVisible(element) || element.disabled || element.getAttribute("aria-disabled") === "true") return;
    if (isBlacklistedControl(element)) return;
    const atsxWrapper = element.closest?.(".atsx-select");
    if (atsxWrapper && element !== atsxWrapper) return;
    if (element.matches("[role=combobox]") && element.querySelector("input,textarea,select")) return;
    if (!result.includes(element)) result.push(element);
  });
  return result;
}

function customSelectControls(root = document, baseControls = controls(root)) {
  return queryAllDeep(root, ".phoenix-select,.ant-select,.atsx-select,.layui-form-select")
    .filter(element => {
      if (!isVisible(element) || element.getAttribute("aria-disabled") === "true") return false;
      return !baseControls.some(control => element.contains(control));
    });
}

function fileControls(root = document) {
  const result = queryAllDeep(root, "input[type=file]")
    .filter(element => {
      if (element.disabled) return false;
      const bilibiliType = knownFileControlType(element);
      if (bilibiliType) fileControlTypes.set(element, bilibiliType);
      if (bilibiliType === "avatar" || bilibiliType === "resume") return true;
      if (bilibiliType === "generic") return false;
      const text = normalizeText(`${element.accept || ""} ${labelOf(element)} ${nearbyTextOf(element)}`);
      return isVisible(element) ||
        /image|头像|照片|证件照|photo|avatar|portrait|headshot|简历|履历|resume|curriculumvitae|\bcv\b/.test(text);
    });
  return result.sort((left, right) => {
    const priority = element => ({
      avatar: 0,
      resume: 1,
      generic: 3
    })[knownFileControlType(element)] ?? 2;
    return priority(left) - priority(right);
  });
}

function radioGroups(root = document) {
  const selectors = [
    ".phoenix-radio-group",
    "[role=radiogroup]",
    "[class*='radio-group']",
    "[class*='radioGroup']",
    "[class*='RadioGroup']",
    "[class*='button-group']",
    "[class*='ButtonGroup']"
  ].join(",");
  return queryAllDeep(root, selectors)
    .filter(element =>
      isVisible(element) &&
      !element.matches?.(".ant-rate,.ant-rate-disabled") &&
      !element.closest("[aria-disabled=true],.ant-rate,.ant-rate-disabled") &&
      groupOptionNodes(element).length >= 2
    );
}

function fieldTargets(root = document) {
  const groups = radioGroups(root);
  const base = controls(root).filter(element =>
    !(element instanceof HTMLInputElement && element.type === "radio" && groups.some(group => group.contains(element)))
  );
  return [...base, ...customSelectControls(root, base), ...groups, ...fileControls(root)];
}

function groupOptionNodes(element) {
  const candidates = queryAllDeep(element, [
    ".phoenix-radio-group__radioItem",
    "[role=radio]",
    "input[type=radio]",
    "label:has(input[type=radio])",
    "button",
    "[role=button]"
  ].join(",")).filter(node => isVisible(node) && normalizeText(node.innerText || node.textContent || node.value).length < 50);
  return candidates.filter(node => !candidates.some(other => other !== node && other.contains(node)));
}

function textFromIdList(value, root = document) {
  return String(value || "").split(/\s+/).map(id => rootById(root, id)?.textContent || "").join(" ");
}

function shortText(element) {
  if (!element || element === document.body) return "";
  const text = (element.innerText || element.textContent || "").trim();
  return text.length <= 80 ? text : "";
}


function precedingLabelText(element, limit = 4) {
  const pieces = [];
  let sibling = element.previousElementSibling;
  for (let index = 0; sibling && index < limit; index += 1, sibling = sibling.previousElementSibling) {
    if (queryAllDeep(sibling, "input,textarea,select,[role=combobox],.phoenix-select,.ant-select").length) break;
    const text = shortText(sibling) || directText(sibling);
    if (text && text.length <= 24) pieces.push(text);
  }
  let parent = element.parentElement;
  for (let depth = 0; parent && depth < 5; depth += 1, parent = parent.parentElement) {
    const kids = [...parent.children];
    const index = kids.indexOf(kids.find(node => node.contains(element)) || element);
    if (index > 0) {
      for (let back = 1; back <= 2 && index - back >= 0; back += 1) {
        const node = kids[index - back];
        if (queryAllDeep(node, "input,textarea,select,[role=combobox],.phoenix-select,.ant-select").length) continue;
        const text = shortText(node) || directText(node);
        if (text && text.length <= 24) pieces.push(text);
      }
    }
    if (pieces.length) break;
    if (controls(parent).length > 1) continue;
  }
  const deduped = [];
  const seen = new Set();
  pieces.forEach(p => {
    const clean = String(p || "")
      .replace(/\s+\d+\s*\/\s*\d+\b/g, "")
      .replace(/\s*\[\s*\]?$/g, "")
      .trim();
    if (!clean) return;
    if (/^(请输入|请选择|请填写|必填项|必填|\*|-|—|\d+\s*\/\s*\d+|\d+字以内|\[\]?)$/.test(clean)) return;
    if (/^(?:请选择|请填写|请输入|如未|如选择|如有)/.test(clean) && clean.length >= 6) return;
    const norm = normalizeText(clean);
    if (!norm || seen.has(norm)) return;
    seen.add(norm);
    deduped.push(clean);
  });
  return deduped.join(" ");
}

function singleFieldTitle(container, element) {
  if (!container) return "";
  const ownControls = controls(container);
  if (ownControls.length > 1) return "";
  const raw = String(container.innerText || container.textContent || "").trim();
  if (!raw) return "";
  const lines = raw.split(/\n+/).map(line => line.trim()).filter(Boolean);
  const title = lines.find(line =>
    line.length <= 16 &&
    !/^(请输入|请选择|必填|选填|可选|\+?\d[\d\s-]{5,})$/.test(line)
  );
  return title || "";
}

function findTableHeaderRow(table, currentRow) {
  if (!table) return null;
  if (table.tHead?.rows?.length) {
    return table.tHead.rows[table.tHead.rows.length - 1];
  }
  if (table.rows?.[0] && table.rows[0] !== currentRow &&
    [...table.rows[0].cells].every(c => !queryAllDeep(c, "input,textarea,select").length)) {
    return table.rows[0];
  }
  // Element Plus (.el-table) / AntD (.ant-table) / iView / VxeTable 表头与表体分离为两个 <table>
  const splitContainer = table.closest?.(".el-table,.ant-table,.ivu-table,.vxe-table");
  if (splitContainer) {
    const headerRows = splitContainer.querySelectorAll(
      ".el-table__header thead tr, .ant-table-thead tr, .ivu-table-header thead tr, .vxe-table--header thead tr"
    );
    if (headerRows.length) return headerRows[headerRows.length - 1];
  }
  return null;
}

function tableCellLabelOf(element) {
  const cell = element.closest?.("td,th");
  if (!cell) return "";
  const pieces = [];
  // 1. 同一行左侧相邻的标签单元格（国企老式表格最常见：<th>姓名</th><td><input></td>）
  let prev = cell.previousElementSibling;
  if (prev && !queryAllDeep(prev, "input,textarea,select,[role=combobox]").length) {
    const t = shortText(prev);
    if (t && t.length <= 32 && !/^\d+$/.test(t)) pieces.push(t);
  }
  // 2. 表格列头（兼容原生 <thead> 及 Element Plus / AntD 表头分离式表格）
  const table = cell.closest?.("table");
  const row = cell.parentElement;
  if (table && row && row.tagName === "TR" && typeof cell.cellIndex === "number" && cell.cellIndex >= 0) {
    const headerRow = findTableHeaderRow(table, row);
    const headerCell = headerRow?.cells?.[cell.cellIndex];
    if (headerCell) {
      const ht = shortText(headerCell);
      if (ht && ht.length <= 32 && !pieces.includes(ht)) pieces.unshift(ht);
    }
  }
  return pieces.join(" ");
}

function labelOf(element) {
  const pieces = [];
  const tableLabel = tableCellLabelOf(element);
  if (tableLabel) pieces.push(tableLabel);
  const root = ownerRoot(element);
  const wrappingLabel = element.closest?.("label");
  if (wrappingLabel) pieces.push(directText(wrappingLabel));
  const id = element.id;
  if (id) {
    try {
      pieces.push(root.querySelector?.(`label[for="${CSS.escape(id)}"]`)?.innerText);
      pieces.push(document.querySelector(`label[for="${CSS.escape(id)}"]`)?.innerText);
    } catch {}
  }
  const acAttr = element.getAttribute("autocomplete");
  const cleanAc = acAttr && !/^(off|on|nope|false|true|new-password)$/i.test(acAttr.trim()) ? acAttr : "";
  const cleanId = id && !/^(el-id-\d+-\d+|rc_select_\d+|ref_select_[a-z0-9_]+|ant-[a-z0-9_-]+|phoenix-[a-z0-9_-]+|uid-\d+|input-\d+)$/i.test(id.trim()) ? id : "";
  const rawName = element.getAttribute("name") || "";
  const cleanName = rawName && !/^(?:field_input_KEY_|table_[a-z_]+_\d+_)|_KEY_[0-9A-F]{8,}/i.test(rawName.trim()) ? rawName : "";
  const rawPh = element.getAttribute("placeholder") || "";
  const cleanPh = rawPh && !/^(请输入|请选择|请填写|请简要|请简述|详细描述|输入|选择|\d+字以内|XX省|例如|如[:：]|如未|如选择|如有)|请填写|请选择/i.test(rawPh.trim()) ? rawPh : "";
  pieces.push(
    element.getAttribute("aria-label"),
    textFromIdList(element.getAttribute("aria-labelledby"), root),
    textFromIdList(element.getAttribute("aria-describedby"), root),
    cleanPh,
    cleanName,
    cleanAc,
    element.getAttribute("title"),
    element.getAttribute("data-field"),
    element.getAttribute("data-field-name"),
    element.getAttribute("data-form-field-id"),
    element.getAttribute("data-form-field-name"),
    element.getAttribute("data-form-field-i18n-name"),
    element.getAttribute("data-label"),
    element.getAttribute("data-testid"),
    element.getAttribute("data-test-id"),
    element.getAttribute("data-qa"),
    element.getAttribute("data-automation-id"),
    element.getAttribute("formcontrolname"),
    cleanId
  );
  const formField = element.closest?.(
    "[data-form-field-i18n-name],[data-form-field-name],[data-form-field-id]"
  );
  if (formField && formField !== element) {
    pieces.push(
      formField.getAttribute("data-form-field-i18n-name"),
      formField.getAttribute("data-form-field-name"),
      formField.getAttribute("data-form-field-id")
    );
  }
  const exactFormItem = element.closest([
    ".form-item",
    ".form-wrap",
    ".ant-form-item",
    ".el-form-item",
    ".ivu-form-item",
    ".form-group",
    ".form-field",
    ".field",
    ".field-wrapper",
    ".question",
    ".application-question",
    "[class*='FormField']",
    "[class*='formField']",
    "[class*='fieldItem']",
    "[class*='FieldItem']",
    "[class*='FormItem']",
    "[class*='formItem']",
    "[data-automation-id*='formField']"
  ].join(","));
  if (exactFormItem) {
    const title = exactFormItem.querySelector([
      ":scope > .form-tit",
      ":scope .form-tit",
      ":scope > .form-item__title",
      ":scope .form-item__title",
      ":scope .ant-form-item-label",
      ":scope .el-form-item__label",
      ":scope .ivu-form-item-label",
      ":scope label",
      ":scope [class*='question']",
      ":scope [class*='Question']",
      ":scope [class*='field-label']",
      ":scope [class*='FieldLabel']",
      ":scope [class*='labelText']",
      ":scope [class*='LabelText']",
      ":scope [class*='label']",
      ":scope [class*='Label']",
      ":scope [class*='title']",
      ":scope [class*='Title']"
    ].join(","));
    if (title) pieces.push(shortText(title));
  }

  let item = element.parentElement;
  for (let depth = 0; item && item !== document.body && depth < 14; depth += 1, item = item.parentElement) {
    const labelNodes = item.querySelectorAll([
      "label",
      ".form-tit",
      ".ant-form-item-label",
      ".el-form-item__label",
      ".ivu-form-item-label",
      ".form-item__title",
      ".form-label",
      ".control-label",
      "[class*='question']",
      "[class*='Question']",
      "[class*='field-label']",
      "[class*='FieldLabel']",
      "[class*='labelText']",
      "[class*='LabelText']",
      "[class*='label']",
      "[class*='Label']",
      "[class*='title']",
      "[class*='Title']"
    ].join(","));
    const labels = [...labelNodes]
      .filter(node => !node.contains(element))
      .map(shortText)
      .filter(Boolean)
      // Prefer labels that sit with this control, not a whole row of titles.
      .filter(text => controls(item).length <= 1 || text.length <= 16);
    if (labels.length) {
      pieces.push(...labels.slice(0, 4));
      break;
    }
    const itemControls = controls(item);
    // Multi-control rows (e.g. 出生日期 | 邮箱) must not share one blob label,
    // or both inputs match the same FIELD_DEFS key and the later one is skipped.
    if (itemControls.length > 1) {
      const local = singleFieldTitle(item, element) || precedingLabelText(element);
      if (local) {
        pieces.push(local);
        break;
      }
      continue;
    }
    const titled = singleFieldTitle(item, element);
    if (titled) {
      pieces.push(titled);
      break;
    }
    const itemText = shortText(item);
    if (itemText && !/^(请输入|请选择|\d+\/\d+)$/.test(itemText)) {
      pieces.push(itemText);
      break;
    }
  }

  const nearbyLabel = precedingLabelText(element);
  if (nearbyLabel) pieces.unshift(nearbyLabel);

  if (pieces.length <= 8) {
    let sibling = element.parentElement?.previousElementSibling;
    for (let index = 0; sibling && index < 2; index += 1, sibling = sibling.previousElementSibling) {
      if (!queryAllDeep(sibling, "input,textarea,select,[role=combobox]").length) {
        pieces.push(shortText(sibling));
      }
    }
  }
  const deduped = [];
  const seen = new Set();
  pieces.forEach(p => {
    const clean = String(p || "")
      .replace(/\s+\d+\s*\/\s*\d+\b/g, "")
      .replace(/\s*\[\s*\]?$/g, "")
      .trim();
    if (!clean) return;
    if (/^(请输入|请选择|请填写|必填项|必填|\*|-|—|\d+\s*\/\s*\d+|\d+字以内|\[\]?)$/.test(clean)) return;
    if (/^(?:请选择|请填写|请输入|如未|如选择|如有)/.test(clean) && clean.length >= 6) return;
    const norm = normalizeText(clean);
    if (!norm || seen.has(norm)) return;
    seen.add(norm);
    deduped.push(clean);
  });
  return deduped.join(" ");
}

function aliasScore(label, alias) {
  const source = normalizeText(label);
  const target = normalizeText(alias);
  if (!source || !target) return 0;
  if (source === target) return 100;
  // Standalone label token (common on Beisen 2-column rows).
  const tokens = String(label || "").split(/\s+/).map(normalizeText).filter(Boolean);
  if (tokens.includes(target)) return 96;
  if (source.startsWith(target) || source.endsWith(target)) return 88;
  if (source.includes(target)) {
    // Heavily penalize matching inside a multi-field blob like "出生日期请选择邮箱请输入".
    const penalty = Math.floor((source.length - target.length) / 3);
    return Math.max(50, 82 - penalty);
  }
  return 0;
}

function bestAlias(label, aliases) {
  let best = null;
  aliases.forEach(alias => {
    const score = aliasScore(label, alias);
    if (score && (!best || score > best.score)) best = { alias, score };
  });
  return best;
}

function nearbyTextOf(element, root) {
  const pieces = [];
  let node = element;
  for (let depth = 0; node && node !== document.body && depth < 8; depth += 1, node = node.parentElement) {
    if (root && node === root.parentElement) break;
    const count = controls(node).length;
    if (count > 3 && node !== element.parentElement) continue;
    const text = (node.innerText || node.textContent || "").trim();
    if (text && text.length <= 220) pieces.push(text);
  }
  let sibling = element.parentElement?.previousElementSibling;
  for (let index = 0; sibling && index < 2; index += 1, sibling = sibling.previousElementSibling) {
    const text = (sibling.innerText || sibling.textContent || "").trim();
    if (text && text.length <= 120) pieces.push(text);
  }
  return pieces.join(" ");
}

function bestControlAlias(element, aliases, root) {
  const labelMatch = bestAlias(labelOf(element), aliases);
  const nearbyMatch = bestAlias(nearbyTextOf(element, root), aliases);
  if (!labelMatch) return nearbyMatch ? { ...nearbyMatch, score: nearbyMatch.score - 6 } : null;
  if (!nearbyMatch || labelMatch.score >= nearbyMatch.score) return labelMatch;
  return { ...nearbyMatch, score: nearbyMatch.score - 4 };
}

function directText(element) {
  return [...element.childNodes]
    .filter(node => node.nodeType === Node.TEXT_NODE)
    .map(node => node.textContent || "")
    .join(" ")
    .trim();
}

function preferredFieldControl(candidates, key) {
  const visible = candidates.filter(Boolean);
  if (!visible.length) return null;
  const isPlainText = control => control instanceof HTMLInputElement &&
    control.type !== "hidden" &&
    control.type !== "checkbox" &&
    control.type !== "radio" &&
    !control.readOnly &&
    !selectWrapperFor(control);
  if (key === "phone" || key === "identityNumber") {
    return visible.find(isPlainText) || null;
  }
  if (key === "phoneCountryCode" || key === "identityType") {
    return visible.find(control =>
      control instanceof HTMLSelectElement ||
      control.getAttribute?.("role") === "combobox" ||
      Boolean(selectWrapperFor(control))
    ) || null;
  }
  if (key === "birthDate") {
    return visible.find(isDateControl) ||
      visible.find(control => /出生|birth|日期|date/.test(normalizeText(
        String(control.placeholder || "") + " " +
        String(control.getAttribute?.("aria-label") || "") + " " +
        String(control.className || "")
      ))) ||
      null;
  }
  return null;
}

function isAnchorNavElement(element) {
  if (!element) return false;
  if (element.closest?.("nav,[role=navigation]")) return true;
  const sectionWordRe = /^(申请信息|上传|上传简历|个人信息|基本信息|教育背景|教育经历|实习经历|工作经历|项目经历|自我描述|自我评价|获奖经历|语言能力|技能特长|专业技能|家庭成员|更新说明|授权文本|附件|其他信息|论文|证书|作品集)$/;
  let node = element.parentElement;
  for (let depth = 0; depth < 4 && node && node !== document.body; depth += 1, node = node.parentElement) {
    if (controls(node).length > 0) break;
    const cls = String(node.className || "");
    if (/anchor|catalog|toc|outline|step-nav|sidebar-nav|menu-nav|nav-list/i.test(cls)) return true;
    const items = [...node.children].filter(child => {
      const t = normalizeText(child.innerText || child.textContent || "");
      return t && t.length <= 10 && sectionWordRe.test(t);
    });
    if (items.length >= 4) return true;
  }
  return false;
}

function splitYearMonthMarker(control) {
  if (!control) return "";
  const wrapper = selectWrapperFor(control) || control;
  const parts = [
    control.getAttribute?.("placeholder"),
    control.getAttribute?.("aria-label"),
    control.getAttribute?.("title"),
    wrapper.querySelector?.("input:not([type=hidden])")?.getAttribute?.("placeholder"),
    wrapper.querySelector?.(".ant-select-selection-placeholder,.atsx-select-selection__placeholder,.phoenix-select-selection-placeholder,[class*='placeholder'],[class*='Placeholder']")?.textContent
  ].map(normalizeText).filter(Boolean);
  if (parts.some(p => /^(?:请选择)?年$/.test(p))) return "year";
  if (parts.some(p => /^(?:请选择)?月$/.test(p))) return "month";
  return "";
}

function nearestControlsFromLabel(root, labelNode, key, used) {
  let node = labelNode;
  const wantsLongText = ["description", "content", "duty", "result", "summary", "studentCadre"].includes(key);
  const wantsDate = /start|end|date|birthDate|graduationDate|时间|日期/.test(key);
  // Prefer control in the same field cell: next siblings first.
  let sibling = labelNode.nextElementSibling;
  for (let index = 0; sibling && index < 4; index += 1, sibling = sibling.nextElementSibling) {
    const selfIsControl = isVisible(sibling) &&
      !sibling.disabled &&
      sibling.getAttribute?.("aria-disabled") !== "true" &&
      !isBlacklistedControl(sibling) &&
      sibling.matches?.("input:not([type=hidden]):not([type=file]),textarea,select,[contenteditable=true],[role=combobox],.phoenix-select,.ant-select,.atsx-select,.layui-form-select");
    const local = [
      ...(selfIsControl ? [sibling] : []),
      ...controls(sibling),
      ...queryAllDeep(sibling, ".phoenix-select,.ant-select,.atsx-select,.layui-form-select").filter(isVisible)
    ].filter(control => !used.has(control));
    if (!local.length) continue;
    const preferred = preferredFieldControl(local, key);
    if (preferred) return preferred;
    if (wantsDate) {
      const date = local.find(isDateControl) || local.find(control => componentType(control) === "calendar");
      if (date) return date;
      if (selfIsControl) return sibling;
    }
    if (wantsLongText) {
      const textarea = local.find(control => control instanceof HTMLTextAreaElement || control.isContentEditable);
      if (textarea) return textarea;
    }
    if (key === "email") {
      const email = local.find(control =>
        control instanceof HTMLInputElement && (control.type === "email" || /email|mail|邮箱|邮/.test(normalizeText(`${control.type}${control.placeholder}${control.name}${control.id}`)))
      );
      if (email) return email;
    }
    return local[0];
  }
  for (let depth = 0; node && node !== document.body && node !== root.parentElement && depth < 8; depth += 1, node = node.parentElement) {
    const candidates = [
      ...controls(node),
      ...queryAllDeep(node, ".phoenix-select,.ant-select").filter(el => isVisible(el) && !controls(el).length)
    ].filter(control => !used.has(control) && !labelNode.contains(control));
    // Dedupe
    const uniq = [...new Set(candidates)];
    if (!uniq.length || uniq.length > 6) continue;
    const preferred = preferredFieldControl(uniq, key);
    if (preferred) return preferred;
    if (wantsLongText) {
      const textarea = uniq.find(control => control instanceof HTMLTextAreaElement || control.isContentEditable);
      if (textarea) return textarea;
    }
    if (wantsDate) {
      const date = uniq.find(isDateControl) || uniq.find(control => componentType(control) === "calendar");
      if (date) return date;
      continue;
    }
    if (key === "email") {
      const email = uniq.find(control =>
        control instanceof HTMLInputElement && (control.type === "email" || /mail|邮箱/.test(normalizeText(`${control.placeholder || ""}${control.name || ""}`)))
      );
      if (email) return email;
    }
    return uniq[0];
  }
  return null;
}

function findControlNearLabel(root, aliases, key, used) {
  let best = null;
  queryAllDeep(root, "label,span,div,p,dt,dd,th,td,h1,h2,h3,h4,h5,h6").forEach(node => {
    if (!isVisible(node) || isAnchorNavElement(node)) return;
    if (queryAllDeep(node, "input,textarea,select,.atsx-select,.phoenix-select,[role=combobox]").length) return;
    const raw = String(
      directText(node) ||
      shortText(node) ||
      node.getAttribute("aria-label") ||
      ""
    ).trim();
    const compact = normalizeText(node.innerText || node.textContent || "");
    let text = raw;
    // Beisen often wraps "* 邮箱" as element children; fall back to compact inner text.
    if ((!text || text.length > 40) && compact && compact.length <= 16) text = (node.innerText || "").trim();
    if (!text || text.length > 80) return;
    const match = bestAlias(text, aliases) || bestAlias(compact, aliases);
    if (!match || match.score < 75) return;
    if (hasFieldConflict(key, text)) return;
    // Only reject weak substring hits inside long blobs/section titles.
    // Keep startsWith/endsWith (88) and exact/token (96/100) for bilingual labels
    // like "公司名称 Company" used by Moka/Shopee.
    const aliasCompact = normalizeText(match.alias);
    if (match.score < 88 && compact.length > aliasCompact.length + 8) return;
    const control = nearestControlsFromLabel(root, node, key, used);
    if (control && (!best || match.score > best.score)) best = { element: control, score: match.score, alias: match.alias };
  });
  return best?.element || null;
}

function customDefinitions(customFields = []) {
  return customFields
    .filter(field => field?.label && field?.value != null)
    .map(field => ({
      key: `custom:${field.id}`,
      label: field.label,
      aliases: [
        field.label,
        ...String(field.aliases || "").split(/[,，、\n]/).map(item => item.trim()).filter(Boolean)
      ],
      value: field.value
    }));
}

function ruleDefinitions(aiRules = []) {
  return aiRules
    .filter(rule => rule?.enabled !== false && rule?.label && rule?.value != null && String(rule.value).trim())
    .map(rule => ({
      key: `rule:${rule.id}`,
      label: rule.label,
      aliases: [
        rule.label,
        ...String(rule.aliases || "").split(/[,，、\n]/).map(item => item.trim()).filter(Boolean)
      ],
      value: String(rule.value).trim()
    }));
}

function availableCandidates(data, customFields = [], settings = {}) {
  const candidates = Object.entries(FIELD_DEFS)
    .filter(([key]) => data[key] != null && String(data[key]).trim() !== "")
    .map(([key, aliases]) => ({ key, label: aliases[0], aliases }));
  customDefinitions(customFields).forEach(definition => {
    candidates.push({ key: definition.key, label: definition.label, aliases: definition.aliases });
  });
  ruleDefinitions(settings.aiRules || []).forEach(definition => {
    candidates.push({ key: definition.key, label: definition.label, aliases: definition.aliases, policy: true });
  });
  return candidates;
}

function componentType(element) {
  if (element instanceof HTMLInputElement && element.type === "file") return "file";
  if (radioGroups(element.parentElement || document).includes(element)) return "option-group";
  if (element.closest?.(".phoenix-select")) {
    const label = normalizeText(labelOf(element));
    return /日期|时间|年月/.test(label) ? "calendar" : "select";
  }
  if (element instanceof HTMLInputElement && /date|month|time/.test(element.type)) return "calendar";
  if (element instanceof HTMLTextAreaElement || element.isContentEditable) return "textarea";
  if (element instanceof HTMLSelectElement || element.getAttribute?.("role") === "combobox") return "select";
  if (element.type === "checkbox" || element.type === "radio") return element.type;
  return "text";
}

function targetOptions(element) {
  if (componentType(element) === "option-group") {
    return groupOptionNodes(element)
      .map(item => (item.innerText || item.textContent || "").trim())
      .filter(Boolean)
      .slice(0, 20);
  }
  if (element instanceof HTMLSelectElement) {
    return [...element.options].map(option => option.textContent.trim()).filter(Boolean).slice(0, 30);
  }
  if (element instanceof HTMLInputElement && element.getAttribute("list")) {
    const list = rootById(ownerRoot(element), element.getAttribute("list"));
    return [...(list?.querySelectorAll("option") || [])]
      .map(option => option.value || option.textContent.trim())
      .filter(Boolean)
      .slice(0, 30);
  }
  const popupId = element.getAttribute?.("aria-controls") || element.getAttribute?.("aria-owns");
  const popup = rootById(ownerRoot(element), popupId) || rootById(document, popupId);
  if (popup) {
    return queryAllDeep(popup, "[role=option],li,button")
      .map(option => (option.innerText || option.textContent || "").trim())
      .filter(Boolean)
      .slice(0, 30);
  }
  if (element instanceof HTMLInputElement && (element.type === "radio" || element.type === "checkbox") && element.name) {
    return queryAllDeep(ownerRoot(element), `input[name="${CSS.escape(element.name)}"]`)
      .map(item => labelOf(item).trim() || item.value)
      .filter(Boolean)
      .slice(0, 30);
  }
  return [];
}

function describeTargets(targets) {
  return targets.map((element, index) => {
    const label = labelOf(element).trim() || nearbyTextOf(element).trim();
    return {
      fieldId: `field-${index}`,
      label: label.slice(0, 180),
      component: componentType(element),
      id: (element.id || "").slice(0, 80),
      name: (element.getAttribute?.("name") || "").slice(0, 80),
      autocomplete: (element.getAttribute?.("autocomplete") || "").slice(0, 80),
      placeholder: (element.getAttribute?.("placeholder") || "").slice(0, 80),
      options: targetOptions(element)
    };
  });
}

async function requestAiMappings(targets, data, customFields, settings) {
  const providers = Array.isArray(settings?.aiProviders) ? settings.aiProviders : [];
  const hasProvider = providers.some(provider =>
    provider.enabled !== false && provider.apiBase && provider.model && provider.apiKey
  );
  if (!(hasProvider || settings?.apiKey) || !targets.length) {
    return { mappings: new Map(), source: "disabled", error: "" };
  }
  const candidates = availableCandidates(data, customFields, settings);
  if (!candidates.length) return { mappings: new Map(), source: "empty", error: "" };
  const fields = describeTargets(targets).filter(field => field.label);
  if (!fields.length) return { mappings: new Map(), source: "empty", error: "" };
  try {
    const response = await chrome.runtime.sendMessage({
      type: "AI_MATCH_FIELDS",
      hostname: location.hostname,
      fields,
      candidates
    });
    if (response?.error) return { mappings: new Map(), source: "error", error: response.error };
    const mappings = new Map();
    (response?.matches || []).forEach(match => {
      if (match.targetKey && match.confidence >= 0.65) {
        mappings.set(match.fieldId, match);
      }
    });
    return { mappings, source: response?.source || "deepseek", error: "" };
  } catch (error) {
    return { mappings: new Map(), source: "error", error: error.message || "AI 字段匹配失败" };
  }
}

function matchEmergencyTriplet(element, label) {
  const head = normalizeText(String(label || "").split(/\s+/)[0]);
  const isName = head === "姓名";
  const isRel = head === "关系" || head === "与本人关系";
  const isPhone = head === "联系方式" || head === "联系电话" || head === "手机号" || head === "手机号码";
  if (!isName && !isRel && !isPhone) return null;
  if (element.closest?.("table")) return null;
  // 检查紧邻的 ±2 个同级表单项（兼容扁平 .el-form-item 列表与包裹行）
  const item = element.closest?.(".el-form-item,.ant-form-item,.form-item,[class*='form-item'],[class*='FormItem']") || element.parentElement;
  if (item && item.parentElement) {
    const siblings = [...item.parentElement.children];
    const idx = siblings.indexOf(item);
    if (idx >= 0) {
      const windowText = siblings
        .slice(Math.max(0, idx - 2), Math.min(siblings.length, idx + 3))
        .map(n => normalizeText(n.innerText || n.textContent || ""))
        .join(" ");
      const hasTriplet = windowText.includes("姓名") && windowText.includes("关系") &&
        (windowText.includes("联系方式") || windowText.includes("联系电话") || windowText.includes("手机"));
      if (hasTriplet) {
        if (isName) return { key: "emergencyContactName", label: "紧急联系人姓名", confidence: 94 };
        if (isRel) return { key: "emergencyContactRelation", label: "紧急联系人关系", confidence: 94 };
        if (isPhone) return { key: "emergencyContactPhone", label: "紧急联系人电话", confidence: 94 };
      }
    }
  }
  return null;
}

function matchControl(element, customFields = []) {
  if (isBlacklistedControl(element)) return null;
  const label = labelOf(element);
  if (BLACKLIST_CONTROL_RE.test(label)) return null;
  const emergencyHit = matchEmergencyTriplet(element, label);
  if (emergencyHit) return emergencyHit;
  let best = null;
  customDefinitions(customFields).forEach(definition => {
    const match = bestAlias(label, definition.aliases);
    if (match && (!best || match.score + 4 > best.confidence)) {
      best = { key: definition.key, label: definition.label, confidence: match.score + 4, value: definition.value };
    }
  });
  Object.entries(FIELD_DEFS).forEach(([key, aliases]) => {
    if (hasFieldConflict(key, label)) return;
    const match = bestAlias(label, aliases);
    if (match && (!best || match.score > best.confidence)) {
      best = { key, label: match.alias, confidence: match.score };
    }
  });
  // 国企常见带公司名的问句语义识别（如“亲属在XX任职/直系血亲/近姻亲” / “竞业协议” / “其他部门职务是否愿意加入” / “何种途径了解到XX招聘”）
  if (!best || best.confidence < 90) {
    if (/亲属.*?(?:任职|在职|工作|就职|就业|回避)|直系血亲|旁系血亲|近姻亲|夫妻关系.*?(?:员工|任职|在岗)/.test(label)) {
      best = { key: "relativesAtCompany", label: "亲属在职情况", confidence: 96 };
    } else if (/竞业(?:禁止|限制)|知识产权.*?协议/.test(label)) {
      best = { key: "nonCompeteAgreement", label: "竞业/知识产权协议", confidence: 95 };
    } else if (/其他(?:机构|部门|岗位|职位).*?(?:愿意加入|接受|调剂)|未来如有适合职位.*?愿意加入/.test(label)) {
      best = { key: "willingAdjust", label: "是否服从调剂", confidence: 94 };
    } else if (/通过(?:何种|什么)(?:途径|渠道)了解到.*?招聘/.test(label)) {
      best = { key: "recruitmentSource", label: "招聘信息来源", confidence: 94 };
    } else if (/刑事处罚|行政拘留|违纪违法|犯罪记录|被解雇|辞退经历|组织审查|党纪处分|政务处分|失信联合惩戒|开除职务|劳动纠纷/.test(label)) {
      best = { key: "rewardPunishment", label: "奖惩与合规情况", confidence: 95 };
    } else if (/目前状态|当前状态/.test(label) && /20\d{2}届.*毕业生/.test(label)) {
      best = { key: "graduationYear", label: "届别/目前状态", confidence: 94 };
    }
  }
  if (element instanceof HTMLInputElement && element.type === "file") {
    const bilibiliType = knownFileControlType(element);
    if (bilibiliType === "avatar") {
      return { key: "avatarFile", label: "简历照片", confidence: 100 };
    }
    if (bilibiliType === "resume") {
      return { key: "resumeAttachment", label: "简历附件", confidence: 100 };
    }
    if (bilibiliType === "generic") return null;
    const accept = normalizeText(element.accept || "");
    const explicitText = normalizeText([
      label,
      element.id,
      element.name,
      element.getAttribute("aria-label"),
      element.getAttribute("data-label"),
      element.getAttribute("data-field")
    ].filter(Boolean).join(" "));
    if (
      /image\//.test(accept) ||
      /头像|照片|证件照|photo|avatar|portrait|headshot/.test(explicitText)
    ) {
      return { key: "avatarFile", label: "头像照片", confidence: 96 };
    }
    if (
      /简历|履历|resume|curriculumvitae|\bcv\b/.test(explicitText) ||
      best?.key === "resumeAttachment"
    ) {
      return { key: "resumeAttachment", label: "简历附件", confidence: 94 };
    }
    return null;
  }
  return best;
}

function matchRepeatControl(element) {
  const ymMarker = splitYearMonthMarker(element);
  if (ymMarker === "year" || ymMarker === "month") {
    return { key: "record.date", label: ymMarker === "year" ? "年" : "月", confidence: 86 };
  }
  const label = labelOf(element);
  const fullHint = `${label} ${element.getAttribute?.("placeholder") || ""}`;
  let best = null;
  REPEAT_DEFS.forEach(definition => {
    Object.entries(definition.fields).forEach(([key, aliases]) => {
      if (key !== "name" && !(definition.type === "work" && key === "city") && hasFieldConflict(key, fullHint)) return;
      if (definition.type === "languages" && /计算机|编程|开发|程序|高考|数学|语文|物理|化学|政治|历史|地理|生物|总分|绩点|gpa/i.test(fullHint)) return;
      if (definition.type === "family" && /创业|兼职|实习|工作经历|工作类型|工作描述|工作证明人|项目|支教|应聘|期望|目标|意向/.test(fullHint)) return;
      if (definition.type === "work" && key === "description" && /项目描述|项目内容|项目职责/.test(fullHint)) return;
      const match = bestAlias(label, aliases);
      if (match && (!best || match.score > best.confidence)) {
        best = { key: `${definition.type}.${key}`, label: match.alias, confidence: match.score };
      }
    });
  });
  if (best) return best;
  const dateRangeHit = bestAlias(label, ["起止时间", "起止年月", "起止日期", "时间段", "起止"]);
  if (dateRangeHit && dateRangeHit.score >= 82) {
    return { key: "record.dateRange", label: dateRangeHit.alias, confidence: dateRangeHit.score };
  }
  if (element.matches?.(".el-range-input") || element.closest?.(".el-date-editor--daterange,.el-date-editor--monthrange")) {
    return { key: "record.dateRange", label: "起止时间", confidence: 92 };
  }
  const dateStart = bestAlias(label, ["开始时间", "起始时间", "入学时间", "入职时间", "入职日期", "开始日期", "就读开始时间"]);
  if (dateStart && dateStart.score >= 82) {
    return { key: "record.start", label: dateStart.alias, confidence: dateStart.score };
  }
  const dateEnd = bestAlias(label, ["结束时间", "截止时间", "毕业时间", "离职时间", "结束日期", "就读结束时间"]);
  if (dateEnd && dateEnd.score >= 82) {
    return { key: "record.end", label: dateEnd.alias, confidence: dateEnd.score };
  }
  const placeholder = normalizeText(element.getAttribute("placeholder"));
  if (placeholder === "年" || placeholder === "月") {
    return { key: "record.date", label: placeholder, confidence: 70 };
  }
  return null;
}

function setNativeValue(element, value) {
  const stringValue = String(value ?? "");
  const previous = String(element.value ?? element.textContent ?? "");
  element.focus?.();
  if (element.isContentEditable) {
    element.textContent = stringValue;
  } else if (element instanceof HTMLSelectElement) {
    const option = [...element.options].find(item =>
      normalizeText(item.value) === normalizeText(stringValue) ||
      normalizeText(item.textContent) === normalizeText(stringValue)
    );
    if (!option) return false;
    element.value = option.value;
  } else {
    const prototype = element instanceof HTMLTextAreaElement
      ? HTMLTextAreaElement.prototype
      : HTMLInputElement.prototype;
    const setter = Object.getOwnPropertyDescriptor(prototype, "value")?.set;
    if (setter) setter.call(element, stringValue);
    else element.value = stringValue;
  }
  if (element._valueTracker) element._valueTracker.setValue(previous);
  element.dispatchEvent(new InputEvent("input", {
    bubbles: true,
    inputType: "insertText",
    data: stringValue
  }));
  element.dispatchEvent(new Event("change", { bubbles: true }));
  element.dispatchEvent(new FocusEvent("blur", { bubbles: true }));
  return true;
}

function fileFromStoredData(value) {
  if (!value?.dataUrl || !value?.name) return null;
  const match = String(value.dataUrl).match(/^data:([^;,]+);base64,(.*)$/);
  if (!match) return null;
  const binary = atob(match[2]);
  const bytes = new Uint8Array(binary.length);
  for (let index = 0; index < binary.length; index += 1) {
    bytes[index] = binary.charCodeAt(index);
  }
  return new File([bytes], value.name, {
    type: value.type || match[1] || "image/jpeg",
    lastModified: Date.parse(value.updatedAt || "") || Date.now()
  });
}

function fileMatchesAccept(element, file) {
  const accept = String(element.accept || "").trim();
  if (!accept) return true;
  const fileName = file.name.toLowerCase();
  const fileType = String(file.type || "").toLowerCase();
  return accept.split(",").map(item => item.trim().toLowerCase()).some(rule => {
    if (!rule) return false;
    if (rule.startsWith(".")) return fileName.endsWith(rule);
    if (rule.endsWith("/*")) return fileType.startsWith(rule.slice(0, -1));
    return fileType === rule;
  });
}

function setFileInput(element, file) {
  if (
    !(element instanceof HTMLInputElement) ||
    element.type !== "file" ||
    !file ||
    !fileMatchesAccept(element, file)
  ) return false;
  const transfer = new DataTransfer();
  transfer.items.add(file);
  element.files = transfer.files;
  ["input", "change"].forEach(type => {
    element.dispatchEvent(new Event(type, { bubbles: true }));
  });
  return element.files?.length > 0;
}

function bilibiliFileControlType(element) {
  if (!(element instanceof HTMLInputElement) || element.type !== "file") return "";
  if (element.closest?.(".bili-resume-avatar")) return "avatar";
  if (element.closest?.(".bili-resume-analysis")) return "resume";
  if (element.closest?.(".bili-resume-annex")) return "generic";
  return "";
}

function knownFileControlType(element) {
  return bilibiliFileControlType(element) || fileControlTypes.get(element) || "";
}

function replacementFileControl(element, value) {
  const storedFileType = String(value?.type || "");
  const storedFileName = String(value?.name || "");
  const inferredBilibiliType = document.querySelector(".bili-resume")
    ? /^image\//i.test(storedFileType) || /\.(png|jpe?g|bmp|webp)$/i.test(storedFileName)
      ? "avatar"
      : /\.(pdf|docx?)$/i.test(storedFileName) ? "resume" : ""
    : "";
  const bilibiliType = knownFileControlType(element) || inferredBilibiliType;
  const candidates = fileControls(document);
  if (bilibiliType) {
    return candidates.find(candidate =>
      knownFileControlType(candidate) === bilibiliType
    ) || null;
  }
  const label = normalizeText(labelOf(element));
  const accept = normalizeText(element.accept);
  return candidates.find(candidate =>
    normalizeText(labelOf(candidate)) === label &&
    normalizeText(candidate.accept) === accept
  ) || null;
}

function plainValueMatches(element, expected) {
  const actual = String(element.value ?? element.textContent ?? "").trim();
  const target = String(expected ?? "").trim();
  if (normalizeText(actual) === normalizeText(target)) return true;
  const actualDigits = actual.replace(/\D/g, "");
  const targetDigits = target.replace(/\D/g, "");
  return targetDigits.length >= 6 && actualDigits === targetDigits;
}

function plainControlSignature(element) {
  return {
    tagName: element.tagName,
    type: element.getAttribute?.("type") || "",
    id: element.id || "",
    name: element.getAttribute?.("name") || "",
    fieldId: element.getAttribute?.("data-form-field-id") || "",
    fieldName: element.getAttribute?.("data-form-field-name") || "",
    placeholder: element.getAttribute?.("placeholder") || "",
    label: normalizeText(labelOf(element))
  };
}

function replacementPlainControl(signature) {
  const candidates = fieldTargets().filter(element =>
    element.tagName === signature.tagName &&
    (element.getAttribute?.("type") || "") === signature.type
  );
  const exactAttribute = [
    ["id", signature.id],
    ["name", signature.name],
    ["data-form-field-id", signature.fieldId],
    ["data-form-field-name", signature.fieldName]
  ].find(([attribute, value]) =>
    value && candidates.some(element =>
      (attribute === "id" ? element.id : element.getAttribute(attribute)) === value
    )
  );
  if (exactAttribute) {
    const [attribute, value] = exactAttribute;
    return candidates.find(element =>
      (attribute === "id" ? element.id : element.getAttribute(attribute)) === value
    ) || null;
  }
  return candidates.find(element =>
    signature.placeholder &&
    element.getAttribute("placeholder") === signature.placeholder &&
    normalizeText(labelOf(element)) === signature.label
  ) || null;
}

async function fillPlainControl(element, value) {
  const signature = plainControlSignature(element);
  if (!setNativeValue(element, value)) return "failed";
  await sleep(160);
  if (element.isConnected && plainValueMatches(element, value)) return "filled";

  const target = element.isConnected ? element : replacementPlainControl(signature);
  if (!target) return "failed";
  if (target.isContentEditable) {
    setNativeValue(target, value);
  } else {
    setSearchValue(target, value);
    target.dispatchEvent(new Event("change", { bubbles: true }));
    target.dispatchEvent(new FocusEvent("blur", { bubbles: true }));
  }
  await sleep(180);
  return target.isConnected && plainValueMatches(target, value) ? "filled" : "failed";
}

function setSearchValue(element, value) {
  const stringValue = String(value ?? "");
  const previous = String(element.value ?? "");
  element.focus?.();
  const prototype = element instanceof HTMLTextAreaElement
    ? HTMLTextAreaElement.prototype
    : HTMLInputElement.prototype;
  const setter = Object.getOwnPropertyDescriptor(prototype, "value")?.set;
  if (setter) setter.call(element, stringValue);
  else element.value = stringValue;
  if (element._valueTracker) element._valueTracker.setValue(previous);
  element.dispatchEvent(new CompositionEvent("compositionstart", { bubbles: true, data: stringValue }));
  element.dispatchEvent(new InputEvent("beforeinput", {
    bubbles: true,
    inputType: "insertText",
    data: stringValue
  }));
  element.dispatchEvent(new InputEvent("input", {
    bubbles: true,
    inputType: "insertText",
    data: stringValue
  }));
  element.dispatchEvent(new CompositionEvent("compositionend", { bubbles: true, data: stringValue }));
  return true;
}

function forceNativeValue(element, value) {
  const stringValue = String(value ?? "");
  const wasReadonly = element instanceof HTMLInputElement && element.readOnly;
  element.focus?.();
  element.click?.();
  if (wasReadonly) element.readOnly = false;
  const ok = setNativeValue(element, stringValue);
  if (!element.isContentEditable) {
    element.setAttribute("value", stringValue);
    element.value = stringValue;
  }
  if (element._valueTracker) element._valueTracker.setValue("");
  element.dispatchEvent(new CompositionEvent("compositionstart", { bubbles: true, data: stringValue }));
  element.dispatchEvent(new CompositionEvent("compositionend", { bubbles: true, data: stringValue }));
  element.dispatchEvent(new InputEvent("beforeinput", { bubbles: true, inputType: "insertText", data: stringValue }));
  element.dispatchEvent(new InputEvent("input", { bubbles: true, inputType: "insertText", data: stringValue }));
  ["change", "keyup", "blur"].forEach(type => element.dispatchEvent(new Event(type, { bubbles: true })));
  element.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", code: "Enter", bubbles: true }));
  element.dispatchEvent(new KeyboardEvent("keyup", { key: "Enter", code: "Enter", bubbles: true }));
  if (wasReadonly) element.readOnly = true;
  return ok;
}

function clickElement(element) {
  if (!element) return false;
  element.dispatchEvent(new MouseEvent("mousedown", { bubbles: true, cancelable: true, view: window }));
  element.dispatchEvent(new MouseEvent("mouseup", { bubbles: true, cancelable: true, view: window }));
  element.click();
  return true;
}

function visibleOne(selector) {
  return queryAllDeep(document, selector).find(isVisible) || null;
}

function panelNumber(selector) {
  const text = (visibleOne(selector)?.textContent || "").trim();
  const match = text.match(/\d{4}/);
  return match ? Number(match[0]) : 0;
}


async function choosePhoenixDate(element, value) {
  const match = String(value || "").match(/(\d{4})\D{0,3}(\d{1,2})\D{0,3}(\d{1,2})/);
  if (!match) return false;
  const targetYear = Number(match[1]);
  const targetMonth = Number(match[2]);
  const targetDay = Number(match[3]);
  const host = element.closest?.(".phoenix-select, .phoenix-calendar-picker, .phoenix-input") || element;
  clickElement(host);
  await sleep(220);

  // Some Beisen DOB pickers open the date panel directly.
  let datePanel = visibleOne(".phoenix-calendar-date-panel, .phoenix-calendar");
  let monthPanel = visibleOne(".phoenix-calendar-month-panel");
  if (!monthPanel && !datePanel) return false;

  if (!monthPanel) {
    const monthSwitch = visibleOne(".phoenix-calendar-month-select");
    if (monthSwitch) {
      clickElement(monthSwitch);
      await sleep(140);
      monthPanel = visibleOne(".phoenix-calendar-month-panel");
    }
  }

  if (monthPanel) {
    let shownYear = panelNumber(".phoenix-calendar-month-panel-year-select-content");
    if (shownYear !== targetYear) {
      const yearSwitch = visibleOne(".phoenix-calendar-month-panel-year-select");
      if (yearSwitch) {
        clickElement(yearSwitch);
        await sleep(140);
        let yearPanel = visibleOne(".phoenix-calendar-year-panel");
        for (let attempt = 0; yearPanel && attempt < 12; attempt += 1) {
          const decadeText = (yearPanel.querySelector(".phoenix-calendar-year-panel-decade-select-content")?.textContent || "").trim();
          const years = decadeText.match(/\d{4}/g)?.map(Number) || [];
          if (years.length >= 2 && targetYear < years[0]) {
            clickElement(yearPanel.querySelector(".phoenix-calendar-year-panel-prev-decade-btn"));
            await sleep(90);
          } else if (years.length >= 2 && targetYear > years[years.length - 1]) {
            clickElement(yearPanel.querySelector(".phoenix-calendar-year-panel-next-decade-btn"));
            await sleep(90);
          } else break;
          yearPanel = visibleOne(".phoenix-calendar-year-panel");
        }
        const yearCell = [...(yearPanel?.querySelectorAll(".phoenix-calendar-year-panel-cell") || [])]
          .find(cell => normalizeText(cell.textContent) === String(targetYear) && !cell.classList.contains("phoenix-calendar-year-panel-disabled-cell"));
        if (yearCell) {
          clickElement(yearCell);
          await sleep(140);
          monthPanel = visibleOne(".phoenix-calendar-month-panel");
        }
      }
    }
    const cells = [...(monthPanel?.querySelectorAll(".phoenix-calendar-month-panel-cell") || [])];
    const monthCell = cells[targetMonth - 1];
    if (monthCell && !monthCell.classList.contains("phoenix-calendar-month-panel-cell-disabled")) {
      clickElement(monthCell);
      await sleep(180);
    }
  }

  datePanel = visibleOne(".phoenix-calendar-date-panel, .phoenix-calendar");
  if (!datePanel) return Boolean(String(controlCurrentValue(element) || "").trim());
  // navigate months if header year/month mismatch
  for (let attempt = 0; attempt < 24; attempt += 1) {
    const header = normalizeText(
      datePanel.querySelector(".phoenix-calendar-ym-select, .phoenix-calendar-month-select, .phoenix-calendar-year-select")?.textContent ||
      datePanel.textContent
    );
    const year = Number(header.match(/(\d{4})/)?.[1] || 0);
    const month = Number(header.match(/(\d{1,2})\s*月/)?.[1] || 0);
    if (year === targetYear && (!month || month === targetMonth)) break;
    const newer = !year || year < targetYear || (year === targetYear && month && month < targetMonth);
    const btn = datePanel.querySelector(newer
      ? ".phoenix-calendar-next-month-btn, .phoenix-calendar-next-year-btn"
      : ".phoenix-calendar-prev-month-btn, .phoenix-calendar-prev-year-btn");
    if (!btn) break;
    clickElement(btn);
    await sleep(70);
    datePanel = visibleOne(".phoenix-calendar-date-panel, .phoenix-calendar");
    if (!datePanel) break;
  }
  const dayCell = [...(datePanel?.querySelectorAll(".phoenix-calendar-cell") || [])]
    .find(cell =>
      normalizeText(cell.querySelector(".phoenix-calendar-date")?.textContent) === String(targetDay) &&
      !cell.classList.contains("phoenix-calendar-last-month-cell") &&
      !cell.classList.contains("phoenix-calendar-next-month-btn-day") &&
      !cell.classList.contains("phoenix-calendar-disabled-cell")
    );
  if (!dayCell) return false;
  clickElement(dayCell);
  await sleep(180);
  const selected = controlCurrentValue(element);
  return Boolean(selected && !isPlaceholderValue(selected));
}

async function choosePhoenixMonth(element, value) {
  if (!element.closest(".phoenix-select")) return false;
  const date = splitDate(value);
  const fullDate = String(value || "").match(/(\d{4})\D{0,3}(\d{1,2})\D{0,3}(\d{1,2})/);
  const targetYear = Number(date.year);
  const targetMonth = Number(date.month);
  const targetDay = Number(fullDate?.[3] || 0);
  if (!targetYear || !targetMonth) return false;

  clickElement(element.closest(".phoenix-select") || element);
  await sleep(240);

  let monthPanel = visibleOne(".phoenix-calendar-month-panel");
  if (!monthPanel) {
    const monthSwitch = visibleOne(".phoenix-calendar-month-select");
    if (monthSwitch) {
      clickElement(monthSwitch);
      await sleep(160);
      monthPanel = visibleOne(".phoenix-calendar-month-panel");
    }
  }
  if (!monthPanel) return false;

  let shownYear = panelNumber(".phoenix-calendar-month-panel-year-select-content");
  if (shownYear !== targetYear) {
    const yearSwitch = visibleOne(".phoenix-calendar-month-panel-year-select");
    if (yearSwitch) {
      clickElement(yearSwitch);
      await sleep(150);
      let yearPanel = visibleOne(".phoenix-calendar-year-panel");
      for (let attempt = 0; yearPanel && attempt < 12; attempt += 1) {
        const decadeText = (yearPanel.querySelector(".phoenix-calendar-year-panel-decade-select-content")?.textContent || "").trim();
        const years = decadeText.match(/\d{4}/g)?.map(Number) || [];
        if (years.length >= 2 && targetYear < years[0]) {
          clickElement(yearPanel.querySelector(".phoenix-calendar-year-panel-prev-decade-btn"));
          await sleep(100);
        } else if (years.length >= 2 && targetYear > years[years.length - 1]) {
          clickElement(yearPanel.querySelector(".phoenix-calendar-year-panel-next-decade-btn"));
          await sleep(100);
        } else {
          break;
        }
        yearPanel = visibleOne(".phoenix-calendar-year-panel");
      }
      const yearCell = [...(yearPanel?.querySelectorAll(".phoenix-calendar-year-panel-cell") || [])]
        .find(cell => normalizeText(cell.textContent) === String(targetYear) && !cell.classList.contains("phoenix-calendar-year-panel-disabled-cell"));
      if (yearCell) {
        clickElement(yearCell);
        await sleep(160);
        monthPanel = visibleOne(".phoenix-calendar-month-panel");
      }
    }
  }

  shownYear = panelNumber(".phoenix-calendar-month-panel-year-select-content");
  if (shownYear && shownYear !== targetYear) return false;
  const monthCells = [...(monthPanel?.querySelectorAll(".phoenix-calendar-month-panel-cell") || [])];
  const monthCell = monthCells[targetMonth - 1];
  if (!monthCell || monthCell.classList.contains("phoenix-calendar-month-panel-cell-disabled")) return false;
  clickElement(monthCell);
  await sleep(220);
  if (!String(element.value || "").trim() && targetDay) {
    const datePanel = visibleOne(".phoenix-calendar-date-panel");
    const dayCell = [...(datePanel?.querySelectorAll(".phoenix-calendar-cell") || [])]
      .find(cell =>
        normalizeText(cell.querySelector(".phoenix-calendar-date")?.textContent) === String(targetDay) &&
        !cell.classList.contains("phoenix-calendar-last-month-cell") &&
        !cell.classList.contains("phoenix-calendar-next-month-btn-day") &&
        !cell.classList.contains("phoenix-calendar-disabled-cell")
      );
    if (dayCell) {
      clickElement(dayCell);
      await sleep(220);
    }
  }
  const selectedValue = controlCurrentValue(element);
  return Boolean(selectedValue && !isPlaceholderValue(selectedValue));
}

function visibleAtsxMonthPanel(side) {
  const range = visibleOne(".atsx-calendar-range");
  if (!range) return null;
  const part = range.querySelector(`.atsx-calendar-range-${side}`);
  if (!part) return null;
  return [...part.querySelectorAll(".atsx-calendar-month-panel")].find(isVisible) || null;
}

async function chooseAtsxRangeMonth(side, value) {
  const date = splitDate(value);
  const targetYear = Number(date.year);
  const targetMonth = Number(date.month);
  if (!targetYear || !targetMonth) return false;

  let panel = visibleAtsxMonthPanel(side);
  if (!panel) {
    const range = visibleOne(".atsx-calendar-range");
    const monthSwitch = [...(range?.querySelectorAll(
      `.atsx-calendar-range-${side} .atsx-calendar-month-select`
    ) || [])].find(isVisible);
    if (monthSwitch) {
      clickElement(monthSwitch);
      await sleep(120);
      panel = visibleAtsxMonthPanel(side);
    }
  }
  if (!panel) return false;
  for (let attempt = 0; attempt < 40; attempt += 1) {
    const shownYear = Number(
      normalizeText(panel.querySelector(".atsx-calendar-month-panel-year-select")?.textContent)
        .match(/\d{4}/)?.[0] || 0
    );
    if (!shownYear || shownYear === targetYear) break;
    const selector = shownYear > targetYear
      ? ".atsx-calendar-month-panel-prev-year-btn"
      : ".atsx-calendar-month-panel-next-year-btn";
    const button = panel.querySelector(selector);
    if (!button) return false;
    clickElement(button);
    await sleep(70);
    panel = visibleAtsxMonthPanel(side);
    if (!panel) return false;
  }

  const shownYear = Number(
    normalizeText(panel.querySelector(".atsx-calendar-month-panel-year-select")?.textContent)
      .match(/\d{4}/)?.[0] || 0
  );
  if (shownYear && shownYear !== targetYear) return false;
  const cells = [...panel.querySelectorAll(".atsx-calendar-month-panel-cell")]
    .filter(cell => !cell.classList.contains("atsx-calendar-month-panel-cell-disabled"));
  const monthCell = cells.find(cell =>
    Number(normalizeText(
      cell.querySelector(".atsx-calendar-month-panel-month")?.textContent || cell.textContent
    ).match(/\d+/)?.[0] || 0) === targetMonth
  );
  if (!monthCell) return false;
  clickElement(monthCell.querySelector(".atsx-calendar-month-panel-month") || monthCell);
  await sleep(180);
  return true;
}

function recordWantsPresent(record) {
  if (/^(true|1|是|至今|仍在职|仍在进行|present|current|now)$/i.test(String(record?.current ?? "").trim())) {
    return true;
  }
  return /^(至今|现在|今|present|current|now)$/i.test(String(record?.end || "").trim());
}

function currentRangeControl(block) {
  const controls = queryAllDeep(block, "input[type=checkbox],[role=checkbox]");
  const matchedControl = controls.find(element =>
    /我当前在这工作|目前仍在职|当前仍在职|仍在进行|至今|currentlyworkhere|present/.test(
      normalizeText(`${labelOf(element)} ${element.innerText || element.textContent || ""}`)
    )
  );
  if (matchedControl) return matchedControl;
  const label = queryAllDeep(block, "label").find(element =>
    /我当前在这工作|目前仍在职|当前仍在职|仍在进行|至今|currentlyworkhere|present/.test(
      normalizeText(directText(element))
    )
  );
  return label?.querySelector("input[type=checkbox],[role=checkbox]") || null;
}

function checkboxIsChecked(element) {
  if (element instanceof HTMLInputElement) return element.checked;
  return element?.getAttribute?.("aria-checked") === "true" ||
    element?.classList?.contains("checked") ||
    Boolean(element?.querySelector?.("input[type=checkbox]:checked,[role=checkbox][aria-checked=true]"));
}


async function fillBeisenPhoenixDateRange(block, record, overwrite, used) {
  const rangeLabelRe = /起止时间|任职时间|在职时间|实习时间|工作时间|起止日期|时间段/;
  const formItems = queryAllDeep(block, [
    ".form-item",
    ".form-wrap",
    ".ant-form-item",
    ".el-form-item",
    ".ivu-form-item",
    ".form-group",
    ".form-field",
    "[class*='FormItem']",
    "[class*='formItem']",
    "[class*='FormField']",
    "[class*='fieldItem']",
    "[class*='FieldItem']"
  ].join(",")).filter(isVisible);

  let host = null;
  for (const item of formItems) {
    const titleNode = item.querySelector([
      ".form-tit",
      ".form-item__title",
      ".ant-form-item-label",
      ".el-form-item__label",
      ".ivu-form-item-label",
      "label",
      "[class*='label']",
      "[class*='Label']",
      "[class*='title']",
      "[class*='Title']"
    ].join(","));
    const title = normalizeText(shortText(titleNode) || shortText(item));
    if (rangeLabelRe.test(title)) {
      host = item;
      break;
    }
  }
  if (!host) {
    const labeled = controls(block).find(control =>
      !used.has(control) && rangeLabelRe.test(normalizeText(`${labelOf(control)} ${nearbyTextOf(control, block)}`))
    );
    if (labeled) {
      host = labeled.closest([
        ".form-item", ".form-wrap", ".ant-form-item", ".el-form-item", ".ivu-form-item",
        ".form-group", ".form-field", "[class*='FormItem']", "[class*='formItem']"
      ].join(",")) || labeled.parentElement;
    }
  }
  if (!host) return { handled: false, filled: 0, failed: 0 };

  let dateControls = dateLayoutControls(host).filter(control => !used.has(control));
  if (dateControls.length < 2) {
    const phoenixInputs = queryAllDeep(host, [
      ".phoenix-select input",
      ".phoenix-calendar-picker input",
      ".phoenix-input input",
      "input[placeholder*='开始']",
      "input[placeholder*='结束']",
      "input[placeholder*='起始']",
      "input[placeholder*='截止']"
    ].join(",")).filter(node => node instanceof HTMLInputElement && isVisible(node) && !used.has(node));
    dateControls = [...new Set([...dateControls, ...phoenixInputs])];
  }
  if (dateControls.length < 2) {
    const rangeWrapper = queryAllDeep(host, [
      ".phoenix-calendar-picker",
      ".atsx-calendar-picker",
      ".ant-picker-range",
      ".ant-calendar-range-picker",
      "[class*='DateRange']",
      "[class*='date-range']",
      "[class*='daterange']"
    ].join(",")).find(isVisible);
    if (rangeWrapper) {
      const inputs = [...rangeWrapper.querySelectorAll("input:not([type=hidden])")]
        .filter(input => isVisible(input) && !used.has(input))
        .slice(0, 2);
      if (inputs.length >= 2) dateControls = inputs;
    }
  }
  if (dateControls.length < 2) return { handled: false, filled: 0, failed: 0 };

  const startControl = dateControls[0];
  const endControl = dateControls[1];
  used.add(startControl);
  used.add(endControl);

  let filled = 0;
  let failed = 0;
  const fillOne = async (control, value, boundary) => {
    if (!value) {
      if (boundary === "end" && recordWantsPresent(record)) return;
      failed += 1;
      return;
    }
    if (!overwrite && !isBlankControl(control)) return;
    const formatted = dateValueForBoundary(value, boundary, control);
    let ok = await choosePhoenixMonth(control, formatted);
    if (!ok) ok = await chooseAntMonth(control, formatted);
    if (!ok) ok = await chooseAntDate(control, formatted);
    if (!ok) {
      forceNativeValue(control, formatDateValue(control, formatted));
      await sleep(120);
      const current = controlCurrentValue(control);
      ok = Boolean(String(current || "").trim()) && !isPlaceholderValue(current);
    }
    if (ok) filled += 1;
    else failed += 1;
  };

  await fillOne(endControl, record.end, "end");
  await fillOne(startControl, record.start, "start");
  return { handled: true, filled, failed };
}

async function fillAtsxDateRange(block, record, overwrite, used) {
  const wrappers = queryAllDeep(block, ".atsx-calendar-picker").filter(wrapper => {
    const inputs = wrapper.querySelectorAll(".atsx-calendar-range-picker-input");
    return inputs.length >= 2 && [...inputs].some(input => !used.has(input));
  });
  const wrapper = wrappers[0];
  if (!wrapper) return { handled: false, filled: 0, failed: 0 };

  const inputs = [...wrapper.querySelectorAll(".atsx-calendar-range-picker-input")].slice(0, 2);
  inputs.forEach(input => used.add(input));
  const existing = inputs.map(input => String(input.value || "").trim());
  const hasStart = Boolean(existing[0] && !isPlaceholderValue(existing[0]));
  const hasEnd = Boolean(existing[1] && !isPlaceholderValue(existing[1]));
  if (!overwrite && hasStart && hasEnd) {
    return { handled: true, filled: 0, failed: 0 };
  }

  const wantsPresent = recordWantsPresent(record);
  const currentControl = currentRangeControl(block);
  if (overwrite && currentControl && checkboxIsChecked(currentControl) !== wantsPresent) {
    clickElement(currentControl);
    await sleep(120);
  }

  if (!record.start && !hasStart) return { handled: true, filled: 0, failed: 1 };
  clickElement(wrapper);
  await sleep(180);
  let filled = 0;
  if (overwrite || !hasStart) {
    const startSelected = await chooseAtsxRangeMonth("left", record.start);
    if (!startSelected) {
      document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
      return { handled: true, filled: 0, failed: 1 };
    }
    filled += 1;
  }

  if (wantsPresent && currentControl) {
    if (!checkboxIsChecked(currentControl)) clickElement(currentControl);
    await sleep(140);
    return { handled: true, filled: filled + 1, failed: 0 };
  }
  if (!record.end) return { handled: true, filled, failed: 1 };
  if (!overwrite && hasEnd) return { handled: true, filled, failed: 0 };

  const endSelected = await chooseAtsxRangeMonth("right", record.end);
  if (!endSelected) {
    document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
    return { handled: true, filled, failed: 1 };
  }
  return { handled: true, filled: filled + 1, failed: 0 };
}

async function chooseAtsxPeriodMonth(label, value) {
  const date = splitDate(value);
  const year = Number(date.year);
  const month = Number(date.month);
  if (!label || !year || !month) return false;
  clickElement(label);
  await sleep(180);
  const panel = visibleOne(".atsx-date-picker-period-month-panel");
  const lists = [...(panel?.querySelectorAll(".atsx-date-picker-period-month-panel-list") || [])]
    .filter(isVisible);
  if (lists.length < 2) return false;
  const findItem = (list, expected) =>
    [...list.querySelectorAll(".atsx-date-picker-period-month-panel-list-item")]
      .find(item => Number(normalizeText(item.textContent).match(/\d+/)?.[0] || 0) === expected);
  const yearItem = findItem(lists[0], year);
  const monthItem = findItem(lists[1], month);
  if (!yearItem || !monthItem) return false;
  clickElement(yearItem);
  await sleep(80);
  clickElement(monthItem);
  await sleep(160);
  const text = normalizeText(label.textContent);
  return text.includes(String(year)) && text.includes(String(month));
}

async function fillAtsxPeriodMonthRange(block, record, overwrite, used) {
  const wrappers = queryAllDeep(block, ".atsx-date-picker-period-month")
    .filter(wrapper => {
      const hidden = wrapper.querySelector(".atsx-date-picker-period-hidden-input");
      return hidden && !used.has(hidden);
    });
  const wrapper = wrappers[0];
  if (!wrapper) return { handled: false, filled: 0, failed: 0 };

  const hidden = wrapper.querySelector(".atsx-date-picker-period-hidden-input");
  const labels = [...wrapper.querySelectorAll(".atsx-date-picker-period-month-label")].slice(0, 2);
  used.add(hidden);
  if (labels.length < 2) return { handled: true, filled: 0, failed: 1 };

  const targets = [record.start, record.end];
  let filled = 0;
  let failed = 0;
  // 部分网站会在开始日期为空时拒绝较早的结束日期，因此先写结束日期。
  for (const index of [1, 0]) {
    const existing = normalizeText(labels[index].textContent);
    if (!overwrite && /\d{4}/.test(existing)) continue;
    if (!targets[index]) {
      if (!(index === 1 && recordWantsPresent(record))) failed += 1;
      continue;
    }
    if (await chooseAtsxPeriodMonth(labels[index], targets[index])) filled += 1;
    else failed += 1;
  }
  return { handled: true, filled, failed };
}

async function fillThroneDateRange(block, record, overwrite, used) {
  const wrappers = queryAllDeep(block, ".throne-biz-date-range-picker-wrapper")
    .filter(wrapper => {
      const inputs = [...wrapper.querySelectorAll("input:not([type=hidden])")];
      return inputs.length >= 2 && inputs.some(input => !used.has(input));
    });
  const wrapper = wrappers[0];
  if (!wrapper) return { handled: false, filled: 0, failed: 0 };

  const inputs = [...wrapper.querySelectorAll("input:not([type=hidden])")].slice(0, 2);
  inputs.forEach(input => used.add(input));
  const values = [record.start, record.end].map(value => {
    const part = splitDate(value);
    return part.year && part.month ? `${part.year}-${part.month}` : "";
  });
  let filled = 0;
  let failed = 0;
  for (const index of [1, 0]) {
    const input = inputs[index];
    const target = values[index];
    if (!target) {
      if (index === 1 && recordWantsPresent(record)) continue;
      if (!controlCurrentValue(input)) failed += 1;
      continue;
    }
    if (!overwrite && !isBlankControl(input)) continue;
    forceNativeValue(input, target);
    await sleep(100);
    if (String(input.value || "").includes(target)) filled += 1;
    else failed += 1;
  }
  return { handled: true, filled, failed };
}

async function chooseAntDate(element, value) {
  const picker = element.closest?.(".ant-calendar-picker,.ant-picker");
  if (!picker) return false;
  const match = String(value || "").match(/(\d{4})\D{0,3}(\d{1,2})(?:\D{0,3}(\d{1,2}))?/);
  if (!match) return false;
  const targetYear = Number(match[1]);
  const targetMonth = Number(match[2]);
  const targetDay = Number(match[3] || 1);
  const formatted = `${targetYear}-${String(targetMonth).padStart(2, "0")}-${String(targetDay).padStart(2, "0")}`;

  // 避免重复点击把已经打开的日历切关闭
  let calendar = visibleOne(".ant-calendar,.ant-picker-dropdown:not(.ant-picker-dropdown-hidden)");
  if (!calendar) {
    clickElement(picker);
    await sleep(240);
    calendar = visibleOne(".ant-calendar,.ant-picker-dropdown:not(.ant-picker-dropdown-hidden)");
  }
  if (!calendar) return false;

  // 优先通道：AntD v3 日历弹窗顶部自带的 .ant-calendar-input 直接输入（最稳最快）
  const calInput = calendar.querySelector(".ant-calendar-input");
  if (calInput && isVisible(calInput) && !calInput.readOnly) {
    setSearchValue(calInput, formatted);
    calInput.dispatchEvent(new Event("change", { bubbles: true }));
    await sleep(160);
    calInput.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", code: "Enter", keyCode: 13, bubbles: true }));
    await sleep(220);
    const valNow = String(element.value || "").trim();
    if (valNow && valNow.includes(String(targetYear))) {
      if (visibleOne(".ant-calendar")) {
        document.body.click();
        await sleep(100);
      }
      return true;
    }
  }

  // 兜底通道：点击年份/月份/日期面板（兼容中文“1990年/2000年”带“年”字样）
  const yearSwitch = calendar.querySelector(".ant-calendar-year-select,.ant-picker-year-btn");
  if (yearSwitch) {
    clickElement(yearSwitch);
    await sleep(160);
    let yearPanel = visibleOne(".ant-calendar-year-panel,.ant-picker-year-panel");
    for (let attempt = 0; yearPanel && attempt < 12; attempt += 1) {
      const years = [...yearPanel.querySelectorAll(".ant-calendar-year-panel-year,.ant-picker-cell-inner")]
        .map(node => Number((node.textContent || "").match(/\d{4}/)?.[0] || 0))
        .filter(y => y >= 1900 && y <= 2100);
      if (years.length && targetYear < Math.min(...years)) {
        clickElement(yearPanel.querySelector(".ant-calendar-year-panel-prev-decade-btn,.ant-picker-header-super-prev-btn"));
        await sleep(120);
      } else if (years.length && targetYear > Math.max(...years)) {
        clickElement(yearPanel.querySelector(".ant-calendar-year-panel-next-decade-btn,.ant-picker-header-super-next-btn"));
        await sleep(120);
      } else {
        break;
      }
      yearPanel = visibleOne(".ant-calendar-year-panel,.ant-picker-year-panel");
    }
    const yearCell = [...(yearPanel?.querySelectorAll(".ant-calendar-year-panel-cell,.ant-picker-cell") || [])]
      .find(cell => {
        const y = Number((cell.querySelector(".ant-calendar-year-panel-year,.ant-picker-cell-inner")?.textContent || cell.textContent || "").match(/\d{4}/)?.[0] || 0);
        return y === targetYear &&
          !cell.classList.contains("ant-calendar-year-panel-cell-disabled") &&
          !cell.classList.contains("ant-picker-cell-disabled");
      });
    if (!yearCell) {
      document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
      document.body.click();
      await sleep(120);
      return false;
    }
    clickElement(yearCell);
    await sleep(160);
  }

  calendar = visibleOne(".ant-calendar,.ant-picker-dropdown:not(.ant-picker-dropdown-hidden)");
  const monthSwitch = calendar?.querySelector(".ant-calendar-month-select,.ant-picker-month-btn");
  if (monthSwitch) {
    clickElement(monthSwitch);
    await sleep(160);
    const monthPanel = visibleOne(".ant-calendar-month-panel,.ant-picker-month-panel");
    const monthCells = [...(monthPanel?.querySelectorAll(".ant-calendar-month-panel-cell,.ant-picker-cell") || [])]
      .filter(cell => !cell.classList.contains("ant-calendar-month-panel-cell-disabled") && !cell.classList.contains("ant-picker-cell-disabled"));
    const monthCell = monthCells.find(c => Number((c.textContent || "").match(/\d+/)?.[0] || 0) === targetMonth) || monthCells[targetMonth - 1];
    if (!monthCell) {
      document.body.click();
      await sleep(120);
      return false;
    }
    clickElement(monthCell);
    await sleep(160);
  }

  calendar = visibleOne(".ant-calendar,.ant-picker-dropdown:not(.ant-picker-dropdown-hidden)");
  const dayCell = [...(calendar?.querySelectorAll(".ant-calendar-cell,.ant-picker-cell") || [])]
    .find(cell =>
      Number((cell.querySelector(".ant-calendar-date,.ant-picker-cell-inner")?.textContent || "").match(/\d+/)?.[0] || 0) === targetDay &&
      !cell.classList.contains("ant-calendar-last-month-cell") &&
      !cell.classList.contains("ant-calendar-next-month-btn-day") &&
      !cell.classList.contains("ant-calendar-disabled-cell") &&
      !cell.classList.contains("ant-picker-cell-disabled")
    );
  if (!dayCell) {
    document.body.click();
    await sleep(120);
    return false;
  }
  clickElement(dayCell);
  await sleep(180);
  const ok = Boolean(String(element.value || "").trim());
  if (!ok && visibleOne(".ant-calendar")) {
    document.body.click();
    await sleep(120);
  }
  return ok;
}

async function chooseAntMonth(element, value) {
  const picker = element.closest?.(".ant-calendar-picker,.ant-picker");
  const date = splitDate(value);
  const targetYear = Number(date.year);
  const targetMonth = Number(date.month);
  if (!picker || !targetYear || !targetMonth) return false;

  let panel = visibleOne(".ant-calendar-month-panel");
  if (!panel) {
    clickElement(picker);
    await sleep(200);
    panel = visibleOne(".ant-calendar-month-panel");
  }
  if (!panel) return false;

  for (let attempt = 0; attempt < 40; attempt += 1) {
    const shownYear = Number(
      normalizeText(
        panel.querySelector(".ant-calendar-month-panel-year-select-content")?.textContent ||
        panel.querySelector(".ant-calendar-month-panel-year-select")?.textContent
      ).match(/\d{4}/)?.[0] || 0
    );
    if (!shownYear || shownYear === targetYear) break;
    const button = panel.querySelector(
      shownYear > targetYear
        ? ".ant-calendar-month-panel-prev-year-btn"
        : ".ant-calendar-month-panel-next-year-btn"
    );
    if (!button) return false;
    clickElement(button);
    await sleep(70);
    panel = visibleOne(".ant-calendar-month-panel");
    if (!panel) return false;
  }

  const shownYear = Number(
    normalizeText(
      panel.querySelector(".ant-calendar-month-panel-year-select-content")?.textContent ||
      panel.querySelector(".ant-calendar-month-panel-year-select")?.textContent
    ).match(/\d{4}/)?.[0] || 0
  );
  if (shownYear && shownYear !== targetYear) return false;
  const cells = [...panel.querySelectorAll(".ant-calendar-month-panel-cell")]
    .filter(cell => !cell.classList.contains("ant-calendar-month-panel-cell-disabled"));
  const monthCell = cells.find(cell =>
    Number(normalizeText(
      cell.querySelector(".ant-calendar-month-panel-month")?.textContent || cell.textContent
    ).match(/\d+/)?.[0] || 0) === targetMonth
  ) || cells[targetMonth - 1];
  if (!monthCell) return false;
  clickElement(monthCell.querySelector(".ant-calendar-month-panel-month") || monthCell);
  await sleep(180);
  return Boolean(String(element.value || "").trim());
}

function bilibiliSectionType(root) {
  if (!root?.matches?.(".bili-resume-card")) return "";
  const id = normalizeText(root.id);
  if (id === normalizeText("resume实习/工作经历") || id === normalizeText("resume工作经历")) {
    return "work";
  }
  if (id === normalizeText("resume项目经历")) return "projects";
  return "";
}

function bilibiliSectionForDefinition(definition) {
  if (!document.querySelector(".bili-resume")) return null;
  const ids = definition.type === "work"
    ? ["resume实习/工作经历", "resume工作经历"]
    : definition.type === "projects" ? ["resume项目经历"] : [];
  return ids.map(id => document.getElementById(id)).find(isVisible) || null;
}

async function fillBilibiliDateRange(block, record, overwrite, used) {
  if (!bilibiliSectionType(block.closest?.(".bili-resume-card"))) {
    return { handled: false, filled: 0, failed: 0 };
  }
  const dateRoot = queryAllDeep(block, ".bili-date").find(isVisible);
  if (!dateRoot) return { handled: false, filled: 0, failed: 0 };

  const dateInputs = () => queryAllDeep(
    dateRoot,
    ".ant-calendar-picker input:not([type=hidden]),input.ant-calendar-picker-input"
  ).filter(isVisible);
  let inputs = dateInputs();
  if (!inputs.length) return { handled: false, filled: 0, failed: 0 };
  inputs.forEach(input => used.add(input));

  const wantsPresent = recordWantsPresent(record);
  const currentControl = currentRangeControl(dateRoot);
  if (overwrite && currentControl && checkboxIsChecked(currentControl) !== wantsPresent) {
    clickElement(currentControl);
    await sleep(180);
    inputs = dateInputs();
    inputs.forEach(input => used.add(input));
  }

  let filled = 0;
  let failed = 0;
  if (wantsPresent) {
    if (currentControl && !checkboxIsChecked(currentControl)) {
      clickElement(currentControl);
      await sleep(120);
      filled += 1;
    }
    return { handled: true, filled, failed };
  }

  const end = inputs[1];
  if (record.end && end && (overwrite || isBlankControl(end))) {
    if (await chooseAntMonth(end, record.end)) filled += 1;
    else failed += 1;
  } else if (record.end && !end) {
    failed += 1;
  }
  const start = inputs[0];
  if (record.start && start && (overwrite || isBlankControl(start))) {
    if (await chooseAntMonth(start, record.start)) filled += 1;
    else failed += 1;
  }
  return { handled: true, filled, failed };
}

function selectWrapperFor(element) {
  const libraryWrapper = element.closest(".phoenix-select,.ant-select,.atsx-select,.el-select,.ivu-select,.layui-form-select,[role=combobox]");
  if (libraryWrapper) return libraryWrapper;
  const genericWrapper = element.closest("[class*='select'],[class*='Select'],[class*='picker'],[class*='Picker']");
  if (!genericWrapper || controls(genericWrapper).length > 2) return null;
  const text = normalizeText([
    genericWrapper.className,
    element.getAttribute("aria-haspopup"),
    element.getAttribute("aria-expanded"),
    element.getAttribute("aria-controls"),
    element.getAttribute("aria-owns"),
    element.getAttribute("placeholder"),
    labelOf(element)
  ].filter(Boolean).join(" "));
  if (element.readOnly || /true|listbox|dialog|选择|请选择|下拉|学校|院校|专业|学历|学位|时间|日期|年月|年|月|select|picker/.test(text)) {
    return genericWrapper;
  }
  return null;
}

function optionRoot(option) {
  return option.closest([
    "[role=listbox]",
    ".phoenix-select-dropdown",
    ".phoenix-select__dropdown",
    ".phoenix-select-list",
    ".phoenix-unmodeled-layer",
    ".phoenix-popover",
    ".phoenix-cascader",
    ".ant-select-dropdown",
    ".atsx-select-dropdown",
    ".el-select-dropdown",
    ".ivu-select-dropdown",
    "[class*='dropdown']",
    "[class*='Dropdown']",
    "[class*='popper']",
    "[class*='Popper']",
    "[class*='menu']",
    "[class*='Menu']",
    "[class*='layer']",
    "[class*='Layer']"
  ].join(",")) || option.parentElement || option;
}

function rectOverlap(left, right) {
  const horizontal = Math.min(left.right, right.right) - Math.max(left.left, right.left);
  const vertical = Math.min(left.bottom, right.bottom) - Math.max(left.top, right.top);
  return { horizontal, vertical };
}

function optionNearTarget(option, target) {
  if (!target) return true;
  if (target.contains(option) || option.contains(target)) return true;
  const targetRect = target.getBoundingClientRect();
  const rootRect = optionRoot(option).getBoundingClientRect();
  if (!targetRect.width || !targetRect.height || !rootRect.width || !rootRect.height) return true;
  const overlap = rectOverlap(targetRect, rootRect);
  const horizontalOk = overlap.horizontal > Math.min(targetRect.width, rootRect.width) * 0.18 ||
    Math.abs(rootRect.left - targetRect.left) < 80;
  const verticalOk = rootRect.bottom >= targetRect.top - 20 && rootRect.top <= targetRect.bottom + 420;
  return horizontalOk && verticalOk;
}

function optionCandidates(target) {
  const selectors = [
    "[role=option]",
    ".phoenix-select__option",
    ".phoenix-select__item",
    ".phoenix-select-list__item",
    ".phoenix-dropdown__item",
    ".phoenix-menu__item",
    "[class*='phoenix-select'][class*='item']",
    "[class*='phoenix-select'][class*='option']",
    "[class*='phoenix-list'][class*='item']",
    ".ant-select-item-option",
    ".atsx-select-dropdown-menu-item",
    ".el-select-dropdown__item",
    ".ivu-select-item",
    "[class*='Select-common-item']",
    "[class*='sd-Dropdown-item']",
    "[class*='sd-Menu-item']",
    "[class*='sd-Select-item']",
    "[class*='sd-Select-option']",
    "[class*='sd-List-item']",
    "[class*='sd-Option']",
    "[class*='option']",
    "[class*='Option']",
    ".dropdown-item",
    ".select-option",
    ".layui-anim dd",
    "li"
  ].join(",");
  return queryAllDeep(document, selectors).filter(item =>
    isVisible(item) &&
    optionNearTarget(item, target) &&
    (item.innerText || item.textContent || "").trim().length < 100
  );
}

function percentileRankValue(value) {
  const source = String(value || "").replace(/％/g, "%");
  return source.match(/(?:前|top)\s*(5|10|20|30|50)\s*(?:%|percent)/i)?.[1] ||
    source.match(/百分之\s*(5|10|20|30|50)/)?.[1] ||
    "";
}

function optionSemanticValue(value) {
  const source = normalizeText(String(value || "").replace(/％/g, "%"));
  if (!source) return "";
  if (/非全日制|非脱产|业余|函授/.test(source)) return "education:part-time";
  if (/全日制|统招|普通高等院校/.test(source)) return "education:full-time";

  const rank = source.match(/(?:前|top|排名|成绩排名|专业排名|班级排名|年级排名|学业排名)\s*(\d{1,2})\s*(?:%|percent|百分之)?(?:之前|以内|及以内|含)?/i) ||
    source.match(/(\d{1,2})\s*(?:%|percent|百分之)\s*(?:之前|以内|及以内|含)/i);
  return rank ? `rank:top:${rank[1]}` : "";
}

function optionScore(text, value) {
  const option = normalizeText(text);
  const wanted = normalizeText(value);
  if (!option || !wanted) return 0;
  const optionSemantic = optionSemanticValue(text);
  const wantedSemantic = optionSemanticValue(value);
  if (optionSemantic || wantedSemantic) {
    return optionSemantic && optionSemantic === wantedSemantic ? 98 : 0;
  }
  const wantedPercentile = percentileRankValue(value);
  const optionPercentile = percentileRankValue(text);
  if (wantedPercentile || optionPercentile) {
    return wantedPercentile && wantedPercentile === optionPercentile ? 100 : 0;
  }
  const yesWords = ["是", "有", "能", "能够", "可以", "接受", "愿意", "服从", "同意", "yes", "true", "y"];
  const noWords = ["否", "无", "不能", "不可以", "没有", "不需要", "不接受", "不愿意", "不服从", "不同意", "no", "false", "n"];
  const polarity = source => {
    if (noWords.some(word => source === normalizeText(word) || source.includes(normalizeText(word)))) return "no";
    if (yesWords.some(word => source === normalizeText(word) || source.includes(normalizeText(word)))) return "yes";
    return "";
  };
  const wantedPolarity = polarity(wanted);
  const optionPolarity = polarity(option);
  if (wantedPolarity) return wantedPolarity === optionPolarity ? 100 : 0;
  // 国企常见选项同义词映射（含 OTA 动态扩展同义词）
  for (const group of OPTION_SYNONYM_GROUPS) {
    const normGroup = group.map(normalizeText).filter(Boolean);
    const wantedHit = normGroup.some(item => item === wanted);
    if (!wantedHit) continue;
    const optionHit = normGroup.some(item => item === option || (item.length >= 2 && option.includes(item)));
    if (optionHit) return 95;
  }
  const wantedDigits = wanted.match(/\d+/g)?.join("") || "";
  const optionDigits = option.match(/\d+/g)?.join("") || "";
  if (wantedDigits && optionDigits) {
    const wantedNumber = String(Number(wantedDigits));
    const optionNumber = String(Number(optionDigits));
    return wantedNumber === optionNumber ? 96 : 0;
  }
  if (option === wanted) return 100;
  if (option.startsWith(wanted)) return 86;
  if (option.endsWith(wanted)) return 82;
  if (wanted.length >= 3 && option.includes(wanted)) return 70;
  if (option.length >= 3 && wanted.includes(option)) return 66;
  return 0;
}

function optionMatchText(text, value) {
  return optionScore(text, value) > 0;
}

function isSchoolControl(element) {
  return /学校|院校|school|university/.test(normalizeText(labelOf(element)));
}

function bestOption(options, value, exactOnly = false) {
  const unique = [...new Set(options.map(clickableOption).filter(Boolean))];
  return unique
    .map(option => ({
      option,
      score: normalizeText(option.innerText || option.textContent || option.value) === normalizeText(value)
        ? 100
        : exactOnly ? 0 : optionScore(option.innerText || option.textContent || option.value, value)
    }))
    .filter(item => item.score > 0)
    .sort((left, right) => right.score - left.score)[0]?.option || null;
}

function clickableOption(option) {
  if (!option) return null;
  const selector = [
    "[role=option]",
    ".phoenix-select__option",
    ".phoenix-select__item",
    ".phoenix-select-list__item",
    ".phoenix-dropdown__item",
    ".ant-select-item-option",
    ".ant-select-dropdown-menu-item",
    ".atsx-select-dropdown-menu-item",
    ".el-select-dropdown__item",
    ".ivu-select-item",
    "[class*='Select-common-item']",
    "[class*='sd-Dropdown-item']",
    "[class*='sd-Menu-item']",
    "[class*='sd-Select-item']",
    "[class*='sd-Select-option']",
    "[class*='sd-Option']",
    "button",
    "li"
  ].join(",");
  if (option.matches(selector)) return option;
  return option.closest(selector) || option.querySelector(selector) || option;
}

function optionGroupHasValue(element) {
  return Boolean(element.querySelector([
    "input:checked",
    "[aria-checked=true]",
    "[aria-selected=true]",
    ".is-checked",
    ".selected",
    "[class*='selected']",
    "[class*='Selected']"
  ].join(",")));
}

function regionField(element) {
  return /地区|地点|城市|现居|户籍|户口|籍贯|生源地|省份|city|province|location/.test(
    normalizeText(`${labelOf(element)} ${nearbyTextOf(element)}`)
  );
}

function regionTokens(value) {
  const source = String(value || "").trim();
  const tokens = source.match(/[^省市区县州盟]+(?:省|市|自治区|特别行政区|区|县|自治州|州|盟)/g) || [];
  return [...new Set([source, ...tokens].filter(Boolean))];
}

const lastPortalDebug = new WeakMap();

function visibleFloatingPortals() {
  const candidates = new Set();
  // Direct body children & depth-2 positioned overlays (React/Vue Portals, Sugar Design, Beisen sc-*)
  [...(document.body?.children || [])].forEach(node => {
    if (node.tagName === "DIV" || node.tagName === "SECTION" || node.tagName === "UL") {
      if (isVisible(node)) {
        candidates.add(node);
        [...(node.children || [])].forEach(child => {
          if ((child.tagName === "DIV" || child.tagName === "UL") && isVisible(child)) {
            const pos = getComputedStyle(child).position;
            if (pos === "fixed" || pos === "absolute") candidates.add(child);
          }
        });
      }
    }
  });
  queryAllDeep(document, [
    "[role=dialog]", "[role=listbox]", "[role=menu]",
    ".phoenix-unmodeled-layer", ".phoenix-popover", ".phoenix-cascader",
    ".phoenix-select-dropdown", ".phoenix-select__dropdown", ".phoenix-modal",
    "[class*='phoenix-'][class*='popup']", "[class*='phoenix-'][class*='layer']",
    "[class*='phoenix-'][class*='dropdown']", "[class*='phoenix-'][class*='modal']",
    ".ant-modal", ".ant-cascader-menus", ".ant-select-dropdown",
    ".el-cascader-panel", ".el-select-dropdown", ".el-popper",
    "[class*='cascader']", "[class*='Cascader']", "[class*='popover']", "[class*='Popover']",
    "[class*='dropdown']", "[class*='Dropdown']", "[class*='modal']", "[class*='Modal']",
    "[class*='Menu-container']", "[class*='Select-dropdown']", "[class*='Select-menu']", "[class*='Select-list']",
    "[class*='sd-Menu']", "[class*='sd-Select']", "[class*='sd-Dropdown']", "[class*='sd-Portal']",
    "[class*='sd-Popup']", "[class*='sd-Overlay']", "[class*='sd-List']", "[class*='popup']", "[class*='Popup']"
  ].join(",")).forEach(node => {
    if (isVisible(node)) candidates.add(node);
  });
  return [...candidates];
}

function snapshotPortalState() {
  const map = new Map();
  visibleFloatingPortals().forEach(node => {
    map.set(node, (node.innerText || "").length);
  });
  return map;
}

function diffOpenedPortal(beforeMap, target, element = null) {
  const after = visibleFloatingPortals();
  const changed = [];
  for (const node of after) {
    if (target && (node === target || node.contains(target))) continue;
    if (element && (node === element || node.contains(element))) continue;
    const len = (node.innerText || "").trim().length;
    if (len < 2) continue;
    const prevLen = beforeMap.get(node);
    // 仅认新出现或内容增长的浮层，避免抓到正在收缩关闭的旧残余菜单
    if (prevLen === undefined || len > prevLen + 3) {
      const near = optionNearTarget(node, target || element);
      changed.push({ node, len, isNew: prevLen === undefined, near });
    }
  }
  // Prefer newly appeared, near-target, specific portal overlays over huge wrappers
  changed.sort((a, b) => Number(b.isNew) - Number(a.isNew) || Number(b.near) - Number(a.near) || a.len - b.len);
  return changed[0]?.node || null;
}

function findSugarDesignPortal(target, element, beforeMap = null) {
  const isFreshOrNear = n => {
    if (!isVisible(n) || (element && n.contains(element))) return false;
    const len = (n.innerText || "").trim().length;
    if (len < 2) return false;
    if (beforeMap) {
      const prevLen = beforeMap.get(n);
      if (prevLen !== undefined && Math.abs(len - prevLen) < 2) {
        return optionNearTarget(n, target || element);
      }
    }
    return true;
  };
  const menus = [...document.querySelectorAll([
    "[class*='Menu-container']",
    "[class*='sd-Dropdown-menu']",
    "[class*='sd-Select-dropdown']",
    "[class*='sd-Select-menu']",
    "[class*='sd-Popover-content']",
    "[class*='sd-List-list']"
  ].join(","))].filter(isFreshOrNear);
  if (menus.length) {
    const near = menus.filter(n => optionNearTarget(n, target || element));
    const pool = near.length ? near : menus;
    return pool[pool.length - 1];
  }
  const sdItems = [...document.querySelectorAll("[class*='Select-common-item'],[class*='sd-Dropdown-item'],[class*='sd-Menu-item'],[class*='sd-Option']")]
    .filter(n => isVisible(n) && (!element || !n.contains(element)) && optionNearTarget(n, target || element));
  if (sdItems.length >= 2) {
    return sdItems[0].parentElement?.parentElement || sdItems[0].parentElement || null;
  }
  return null;
}

function extractPortalSampleTexts(portal) {
  if (!portal) return [];
  const items = [...new Set(
    queryAllDeep(portal, "li,[role=option],button,a,span,div,p,td,label,dd,dt")
      .filter(n => isVisible(n) && n.children.length <= 2)
      .map(n => (n.innerText || n.textContent || "").trim())
      .filter(t => t && t.length <= 24)
  )].slice(0, 14);
  if (items.length) return items;
  return [...new Set(
    String(portal.innerText || portal.textContent || "")
      .split(/\r?\n+/)
      .map(s => s.trim())
      .filter(s => s && s.length <= 24)
  )].slice(0, 14);
}

function findElementPlusPopper(target, element) {
  const ctrlId = element?.getAttribute?.("aria-controls")
    || target?.getAttribute?.("aria-controls")
    || target?.querySelector?.("[aria-controls]")?.getAttribute?.("aria-controls")
    || element?.getAttribute?.("aria-describedby")
    || target?.querySelector?.("[aria-describedby]")?.getAttribute?.("aria-describedby");
  if (ctrlId) {
    const linked = document.getElementById(ctrlId);
    if (linked && isVisible(linked)) {
      return linked.closest?.(".el-popper,.el-select__popper,.el-select-dropdown,[role=listbox]") || linked;
    }
  }
  const poppers = [...document.querySelectorAll(".el-popper,.el-select__popper,.el-select-dropdown,.el-dialog__body")]
    .filter(p => isVisible(p) && p.getAttribute("aria-hidden") !== "true" && (!target || !p.contains(target)));
  if (!poppers.length) return null;
  // 优先含 .el-select-dropdown__item 或 [role=option] 的可见弹窗
  const withOptions = poppers.filter(p => p.querySelector(".el-select-dropdown__item,[role=option],li"));
  const pool = withOptions.length ? withOptions : poppers;
  return pool[pool.length - 1] || null;
}

async function openAndDetectPortal(target, element) {
  const before = snapshotPortalState();
  const isElSelect = Boolean(
    target?.classList?.contains("el-select") ||
    element?.classList?.contains("el-input__inner") ||
    element?.closest?.(".el-select,.el-input")
  );
  const elTrigger = isElSelect
    ? (target?.querySelector?.(".el-select__wrapper,.select-trigger,.el-input__wrapper") || element || target)
    : null;

  // Element Plus: 优先点击实际触发器（.el-select__wrapper / .el-input__wrapper / input），且绝不二次补点切关
  if (isElSelect) {
    element?.focus?.();
    clickElement(elTrigger);
    await sleep(300);
    let elPop = findElementPlusPopper(target, element) || diffOpenedPortal(before, target);
    if (!elPop && element) {
      element.focus?.();
      element.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowDown", code: "ArrowDown", keyCode: 40, bubbles: true }));
      await sleep(260);
      elPop = findElementPlusPopper(target, element) || diffOpenedPortal(before, target);
    }
    if (!elPop && element && element !== elTrigger) {
      clickElement(element);
      await sleep(280);
      elPop = findElementPlusPopper(target, element) || diffOpenedPortal(before, target);
    }
    return elPop;
  }

  // MokaHR Sugar Design (sd-Input-*): 优先用 diffOpenedPortal 抓取本次点击新弹出的菜单，绝不误抓页面旧残余菜单
  const isSugarInput = Boolean(/sd-Input|sd-Select/i.test(`${element?.className || ""} ${target?.className || ""}`));
  if (isSugarInput) {
    try {
      const r = (element || target)?.getBoundingClientRect?.();
      if (r && (r.top < 20 || r.bottom > window.innerHeight - 20)) {
        (element || target).scrollIntoView({ block: "center", behavior: "instant" });
      }
    } catch {}
    element?.focus?.();
    clickElement(element || target);
    await sleep(280);
    let sdPop = diffOpenedPortal(before, target, element) || findSugarDesignPortal(target, element, before);
    if ((!sdPop || !extractPortalSampleTexts(sdPop).length) && target && target !== element) {
      const addon = target.querySelector?.("[class*='addon'],[class*='Addon'],[class*='arrow'],[class*='Arrow'],svg");
      clickElement(addon || target);
      await sleep(280);
      const nextPop = diffOpenedPortal(before, target, element) || findSugarDesignPortal(target, element, before);
      if (nextPop) sdPop = nextPop;
    }
    return sdPop;
  }

  // Try clicking the wrapper first
  clickElement(target);
  await sleep(260);
  // AntD v3/v4 下拉框展开后会移除 -hidden 类，直接优先识别，绝不再补点一次导致切关！
  const antMenu = visibleOne(".ant-select-dropdown:not(.ant-select-dropdown-hidden)");
  if (antMenu && (!target || !antMenu.contains(target))) return antMenu;

  let portal = diffOpenedPortal(before, target, element) || findSugarDesignPortal(target, element, before);
  if (!portal && element && element !== target && !target.classList?.contains("ant-select")) {
    clickElement(element);
    await sleep(260);
    portal = diffOpenedPortal(before, target, element) || findSugarDesignPortal(target, element, before);
  }
  if (!portal && !target.classList?.contains("ant-select")) {
    const trigger = target.querySelector?.("input:not([type=hidden]),[class*='arrow'],[class*='icon'],svg");
    if (trigger && trigger !== element) {
      clickElement(trigger);
      await sleep(260);
      portal = diffOpenedPortal(before, target, element) || findSugarDesignPortal(target, element, before);
    }
  }
  return portal;
}

function regionSteps(value) {
  const source = String(value || "").trim();
  if (!source) return [];
  const sepParts = source.split(/[\/\\\-－—\s,，]+/).map(s => s.trim()).filter(Boolean);
  const rawSteps = sepParts.length > 1
    ? sepParts
    : (source.match(/[^省市区县州盟]+(?:省|市|自治区|特别行政区|区|县|自治州|州|盟)/g) || [source]);
  return rawSteps.map(step => {
    const stem = step.replace(/(?:省|市|自治区|特别行政区|区|县|自治州)$/, "");
    return [...new Set([step, stem].filter(s => s && s.length >= 2))];
  });
}

function regionOverlay(target, detectedPortal = null) {
  if (detectedPortal && isVisible(detectedPortal)) return detectedPortal;
  const provinceRe = /北京|上海|天津|重庆|江苏|浙江|广东|山东|四川|湖北|湖南|河南|河北|安徽|福建|陕西|辽宁|黑龙江/;
  const candidates = visibleFloatingPortals();
  return candidates.find(node => {
    if (target && (node.contains(target) || target.contains(node))) return false;
    const txt = node.innerText || node.textContent || "";
    return /地区|省市|清空已选|确定|确认|搜索|国内|省\/市|请选择省/.test(txt) || provinceRe.test(txt);
  }) || null;
}

function leafPreferNodes(nodes) {
  // 若父容器与子节点文字相同（如 <div class="list"><div>汉族</div></div>），优先选最内层叶子节点，避免点中无事件的父容器
  return nodes.filter(node => !nodes.some(other => other !== node && node.contains(other) &&
    normalizeText(other.innerText || other.textContent) === normalizeText(node.innerText || node.textContent)));
}

function findTextOption(root, values) {
  const wanted = values.map(normalizeText).filter(Boolean);
  const rawNodes = queryAllDeep(root, "button,a,label,li,[role=option],[role=radio],span,div")
    .filter(node => {
      if (!isVisible(node) || node.children.length > 2) return false;
      const text = normalizeText(node.innerText || node.textContent);
      return text && text.length < 40;
    });
  const nodes = leafPreferNodes(rawNodes);
  return nodes.find(node => wanted.includes(normalizeText(node.innerText || node.textContent))) ||
    nodes.find(node => wanted.some(value => value.length >= 2 && normalizeText(node.innerText || node.textContent).includes(value)));
}

function isBeisenTwoPaneRegionOverlay(overlay) {
  if (!overlay) return false;
  const txt = overlay.innerText || overlay.textContent || "";
  return /已选地区|全部省市|请在左侧选择地区|清空已选/.test(txt);
}

function beisenHasSelection(overlay) {
  if (!overlay) return false;
  const txt = overlay.innerText || overlay.textContent || "";
  if (/已选地区\s*[1-9]\d*\s*\//.test(txt)) return true;
  if (/已选地区\s*0\s*\//.test(txt) || /请在左侧选择地区/.test(txt)) return false;
  return false;
}

function findBeisenRegionRow(overlay, variants) {
  const wanted = variants.map(normalizeText).filter(Boolean);
  const rawNodes = queryAllDeep(overlay, "li,label,span,div,a,button")
    .filter(n => {
      if (!isVisible(n) || n.children.length > 4) return false;
      const t = normalizeText((n.innerText || n.textContent || "").replace(/[>›»]/g, ""));
      return t && t.length <= 24;
    });
  const leaves = leafPreferNodes(rawNodes);
  const textNode = leaves.find(n => wanted.includes(normalizeText((n.innerText || n.textContent || "").replace(/[>›»]/g, "")))) ||
    leaves.find(n => wanted.some(v => v.length >= 2 && normalizeText((n.innerText || n.textContent || "").replace(/[>›»]/g, "")).includes(v)));
  if (!textNode) return null;

  // 向上最多找 3 层定位整行容器（同时包含左侧圆圈 radio 和右侧箭头 >）
  let row = textNode;
  for (let d = 0; d < 3 && row.parentElement && row.parentElement !== overlay; d += 1) {
    const p = row.parentElement;
    const pText = normalizeText((p.innerText || p.textContent || "").replace(/[>›»]/g, ""));
    if (pText.length <= 26) row = p;
    else break;
  }
  const radioNode = row.querySelector?.("input[type=radio],input[type=checkbox],[class*='radio'],[class*='Radio'],[class*='check'],[class*='Check'],[role=radio],[role=checkbox]") ||
    (row.firstElementChild && row.firstElementChild !== textNode ? row.firstElementChild : null);
  const arrowNode = row.querySelector?.("[class*='arrow'],[class*='Arrow'],[class*='right'],[class*='next'],[class*='expand'],[class*='icon-right'],svg:last-of-type") ||
    (row.lastElementChild && row.lastElementChild !== radioNode ? row.lastElementChild : textNode);
  return { row, textNode, radioNode, arrowNode };
}

async function chooseBeisenTwoPaneRegion(overlay, element, value) {
  const steps = regionSteps(value);
  // 若已有旧残留选择，先不清空，直接选会替换（0/1 单选）
  let lastWasMunicipality = "";

  // 策略 A：按 省 → 市 → 区县 逐级下钻，中间层点文字/右箭头，末级点左侧单选圆圈
  if (steps.length) {
    for (let i = 0; i < steps.length; i += 1) {
      const variants = steps[i];
      const isLast = i === steps.length - 1;
      let match = findBeisenRegionRow(overlay, variants);

      // 直辖市兼容（如 上海市 → 浦东新区 中间可能有 市辖区/直辖区）
      if (!match && lastWasMunicipality) {
        const mid = findBeisenRegionRow(overlay, ["市辖区", "直辖区", "市辖县", `${lastWasMunicipality}城区`]);
        if (mid) {
          clickElement(mid.arrowNode || mid.textNode);
          await sleep(280);
          match = findBeisenRegionRow(overlay, variants);
        }
      }
      if (!match) break;

      if (!isLast) {
        // 非末级：点文字或右箭头下钻子级（绝不点左侧单选圈）
        const beforeText = (overlay.innerText || "").slice(0, 400);
        clickElement(match.textNode);
        await sleep(260);
        if ((overlay.innerText || "").slice(0, 400) === beforeText && match.arrowNode && match.arrowNode !== match.textNode) {
          clickElement(match.arrowNode);
          await sleep(260);
        }
        const muniMatch = variants.join(" ").match(/北京|上海|天津|重庆/);
        lastWasMunicipality = muniMatch ? muniMatch[0] : "";
      } else {
        // 末级：优先点左侧单选圆圈，确认右侧变为「已选地区 1/1」
        if (match.radioNode) {
          clickElement(match.radioNode);
          await sleep(220);
        }
        if (!beisenHasSelection(overlay)) {
          clickElement(match.textNode);
          await sleep(220);
        }
        if (!beisenHasSelection(overlay)) {
          clickElement(match.row);
          await sleep(220);
        }
      }
    }
  }

  // 策略 B：若逐级下钻未变成「已选地区 1/1」，用顶部「搜索」框精准检索末级地名后点单选圆圈
  if (!beisenHasSelection(overlay)) {
    const search = [...overlay.querySelectorAll("input:not([type=hidden])")].find(inp =>
      isVisible(inp) && !inp.readOnly
    );
    if (search) {
      const queryTerm = steps.length ? steps[steps.length - 1][0] : value;
      setSearchValue(search, queryTerm);
      await sleep(360);
      const targetVariants = steps.length ? [...steps[steps.length - 1], value] : [value];
      const match = findBeisenRegionRow(overlay, targetVariants);
      if (match) {
        if (match.radioNode) {
          clickElement(match.radioNode);
          await sleep(220);
        }
        if (!beisenHasSelection(overlay)) {
          clickElement(match.textNode);
          await sleep(220);
        }
        if (!beisenHasSelection(overlay)) {
          clickElement(match.row);
          await sleep(220);
        }
      }
    }
  }

  if (beisenHasSelection(overlay)) {
    const confirm = findTextOption(overlay, ["确定", "确认", "完成"]);
    if (confirm) {
      clickElement(confirm);
      await sleep(220);
    }
    return true;
  }

  // 未能选中则优雅关闭弹窗，避免遮挡页面
  lastPortalDebug.set(element, {
    portalClass: `beisen-two-pane (${String(overlay.className || "").slice(0, 40)})`,
    sampleOptions: extractPortalSampleTexts(overlay)
  });
  const cancel = findTextOption(overlay, ["取消"]);
  if (cancel) clickElement(cancel);
  else document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
  await sleep(160);
  return false;
}

async function chooseRegionControl(element, value) {
  if (!regionField(element)) return false;
  const target = selectWrapperFor(element) || element;
  const portal = await openAndDetectPortal(target, element);
  const overlay = regionOverlay(target, portal);
  if (!overlay) {
    lastPortalDebug.set(element, { portalClass: "(未检测到弹窗)", sampleOptions: [] });
    return false;
  }

  // 北森双栏地区选择弹窗专项通道（左侧 全部省市 + 单选圆圈/右箭头，右侧 已选地区 0/1 + 确定）
  if (isBeisenTwoPaneRegionOverlay(overlay)) {
    return await chooseBeisenTwoPaneRegion(overlay, element, value);
  }

  const tokens = regionTokens(value);
  const steps = regionSteps(value);
  let selected = false;
  const search = [...overlay.querySelectorAll("input:not([type=hidden])")].find(input =>
    isVisible(input) && !input.readOnly &&
    /搜索|地区|城市|省|市|区|县|请输入/.test(`${input.placeholder || ""}${input.getAttribute("aria-label") || ""}`)
  );
  if (search) {
    const queryTerm = steps.length > 1 ? steps[steps.length - 1][0] : value;
    forceNativeValue(search, queryTerm);
    await sleep(280);
    const searched = findTextOption(overlay, [...tokens, ...(steps[steps.length - 1] || [])]);
    if (searched) {
      clickElement(searched);
      await sleep(200);
      selected = true;
    }
  }

  // 逐级级联点选（支持 省→市→区县 及 直辖市 上海市→市辖区/上海市→浦东新区）
  if (!selected && steps.length) {
    let lastWasMunicipality = "";
    for (let sIdx = 0; sIdx < steps.length; sIdx += 1) {
      const variants = steps[sIdx];
      let freshOverlay = regionOverlay(target, portal) || overlay;
      let option = findTextOption(freshOverlay, variants);
      // 直辖市二级中间层兼容（优先点“市辖区/直辖区”，避免重复点到第1列的同名“上海市”）
      if (!option && lastWasMunicipality) {
        const mid = findTextOption(freshOverlay, ["市辖区", "直辖区", "市辖县"]) ||
          findTextOption(freshOverlay, [`${lastWasMunicipality}城区`, "城区"]);
        if (mid) {
          clickElement(mid);
          await sleep(220);
          freshOverlay = regionOverlay(target, portal) || overlay;
          option = findTextOption(freshOverlay, variants);
        }
      }
      if (!option) continue;
      clickElement(option);
      await sleep(220);
      selected = true;
      const muniMatch = variants.join(" ").match(/北京|上海|天津|重庆/);
      lastWasMunicipality = muniMatch ? muniMatch[0] : "";
    }
  }

  const freshOverlay = regionOverlay(target, portal) || overlay;
  const confirm = findTextOption(freshOverlay, ["确定", "确认", "完成"]);
  if (confirm && selected) {
    clickElement(confirm);
    await sleep(200);
  }
  const current = controlCurrentValue(element);
  if (selected && current && !isPlaceholderValue(current)) return true;
  if (!selected) {
    lastPortalDebug.set(element, {
      portalClass: String(overlay.className || overlay.tagName || "").slice(0, 60),
      sampleOptions: extractPortalSampleTexts(overlay)
    });
    document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
    await sleep(120);
  }
  return selected;
}

async function chooseControl(element, value) {
  const target = selectWrapperFor(element) || element;
  const portal = await openAndDetectPortal(target, element);
  const initialPortalOpts = portal ? extractPortalSampleTexts(portal) : [];

  const exactOnly = isSchoolControl(element);
  const collectOptions = () => {
    const base = optionCandidates(target);
    if (!portal || !isVisible(portal)) return leafPreferNodes(base);
    const fromPortal = queryAllDeep(portal, "li,[role=option],button,a,span,div,p,td,label,dd,dt")
      .filter(n => isVisible(n) && n.children.length <= 2 && (n.innerText || n.textContent || "").trim().length > 0 && (n.innerText || n.textContent || "").trim().length < 80);
    return leafPreferNodes([...new Set([...base, ...fromPortal])]);
  };

  let options = collectOptions();
  let option = bestOption(options, value, exactOnly);

  // 若未命中且弹窗内带搜索框（如北森 56 民族/院校搜索弹窗），向弹窗搜索框输入关键词
  if (!option && portal && isVisible(portal)) {
    const portalSearch = [...portal.querySelectorAll("input:not([type=hidden])")]
      .find(inp => isVisible(inp) && !inp.readOnly);
    if (portalSearch) {
      setSearchValue(portalSearch, value);
      await sleep(280);
      options = collectOptions();
      option = bestOption(options, value, exactOnly);
    }
  }

  const input = target.querySelector?.("input:not([type=hidden])") ||
    (element instanceof HTMLInputElement ? element : null);
  const isUnTextSelect = Boolean(input?.className && /unText|un-text|readonly/i.test(String(input.className)));

  if (!option && input && !input.readOnly && !isUnTextSelect) {
    setSearchValue(input, value);
    await sleep(260);
    for (let attempt = 0; attempt < 5; attempt += 1) {
      options = collectOptions();
      option = bestOption(options, value, exactOnly);
      if (option) break;
      await sleep(160);
    }
  } else if (!option) {
    await sleep(180);
    options = collectOptions();
    option = bestOption(options, value, exactOnly);
  }

  if (!option) {
    const liveOpts = portal ? extractPortalSampleTexts(portal) : [];
    const portalVisibleNow = Boolean(portal && isVisible(portal));
    const pCls = portal
      ? `${String(portal.className || portal.tagName || "").slice(0, 52)}${portalVisibleNow ? "" : " (closed)"}`
      : "(未检测到弹窗)";
    lastPortalDebug.set(element, {
      portalClass: pCls,
      sampleOptions: liveOpts.length
        ? liveOpts
        : (initialPortalOpts.length
          ? initialPortalOpts
          : options.slice(0, 12).map(o => (o.innerText || o.textContent || "").trim()).filter(Boolean))
    });
    document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
    if (/sd-Input|sd-Select/i.test(`${element?.className || ""} ${target?.className || ""}`)) {
      element?.blur?.();
      document.body.dispatchEvent(new MouseEvent("mousedown", { bubbles: true, cancelable: true, view: window }));
    }
    await sleep(120);
    return false;
  }
  clickElement(clickableOption(option));
  await sleep(180);
  const selected = controlCurrentValue(element);
  if (!selected || isPlaceholderValue(selected)) return true;
  return exactOnly
    ? normalizeText(selected) === normalizeText(value)
    : optionMatchText(selected, value);
}

function formatDateValue(element, value) {
  const source = String(value || "").trim();
  const match = source.match(/(\d{4})\D{0,3}(\d{1,2})?\D{0,3}(\d{1,2})?/);
  if (!match) return source;
  const year = match[1];
  const month = (match[2] || "01").padStart(2, "0");
  const day = (match[3] || "01").padStart(2, "0");
  if (element instanceof HTMLInputElement && element.type === "month") return `${year}-${month}`;
  if (element instanceof HTMLInputElement && element.type === "date") return `${year}-${month}-${day}`;
  return `${year}-${month}${match[3] ? `-${day}` : ""}`;
}

function findVisibleElDatePanel() {
  const panels = [...document.querySelectorAll(".el-picker-panel,.el-date-picker,.el-popper .el-picker-panel")]
    .filter(p => isVisible(p) && p.getAttribute("aria-hidden") !== "true" &&
      p.querySelector(".el-date-picker__header,.el-month-table,.el-date-table,.el-year-table"));
  return panels[panels.length - 1] || null;
}

async function chooseElementPlusDate(element, value) {
  const rawVal = String(value || "").trim();
  const editor = element.closest?.(".el-date-editor");
  const isElDateInput = Boolean(editor || (element.classList?.contains("el-input__inner") && /时间|日期|年月|入职|离职|毕业|出生/.test(`${labelOf(element)} ${element.placeholder || ""}`)));
  if (!isElDateInput) return false;

  const isPresent = /^(至今|现在|目前|present|now)$/i.test(rawVal);
  const parsed = rawVal.match(/(\d{4})\D{0,3}(\d{1,2})?\D{0,3}(\d{1,2})?/);
  if (!isPresent && !parsed) return false;

  const trigger = editor?.querySelector?.(".el-input__wrapper,input:not([type=hidden])") || element;
  element.focus?.();
  clickElement(trigger);
  await sleep(260);
  let panel = findVisibleElDatePanel();
  if (!panel && trigger !== element) {
    clickElement(element);
    await sleep(240);
    panel = findVisibleElDatePanel();
  }
  if (!panel) return false;

  // 若值为「至今」，尝试面板内快捷按钮
  if (isPresent) {
    const presentBtn = [...panel.querySelectorAll(".el-picker-panel__shortcut,button,a,span")]
      .find(n => isVisible(n) && /^(至今|现在|当前|此刻)$/.test(normalizeText(n.innerText || n.textContent)));
    if (presentBtn) {
      clickElement(presentBtn);
      await sleep(180);
      const cur = controlCurrentValue(element);
      return Boolean(cur && !isPlaceholderValue(cur));
    }
    document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
    await sleep(100);
    return false;
  }

  const targetYear = Number(parsed[1]);
  const targetMonth = Number(parsed[2] || 1);
  const targetDay = Number(parsed[3] || 1);

  const readHeader = p => {
    const labels = [...p.querySelectorAll(".el-date-picker__header-label")].filter(isVisible);
    const texts = labels.map(l => (l.innerText || l.textContent || "").trim());
    const yearTxt = texts.find(t => /\d{4}/.test(t)) || texts[0] || "";
    const monthTxt = texts.find(t => t !== yearTxt && /\d{1,2}|Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec/i.test(t)) || "";
    const y = Number(yearTxt.match(/\d{4}/)?.[0] || 0);
    let m = Number(monthTxt.match(/\d{1,2}/)?.[0] || 0);
    if (!m && monthTxt) {
      const enMonths = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];
      const idx = enMonths.findIndex(abbr => monthTxt.toLowerCase().includes(abbr));
      if (idx >= 0) m = idx + 1;
    }
    return { year: y, month: m };
  };

  // 1. 切换年份
  for (let step = 0; step < 45; step += 1) {
    panel = findVisibleElDatePanel();
    if (!panel) break;
    const { year: shownYear } = readHeader(panel);
    if (!shownYear || shownYear === targetYear) break;
    const goPrev = shownYear > targetYear;
    const btn = goPrev
      ? (panel.querySelector("button.d-arrow-left,button.el-icon-d-arrow-left,button[aria-label*='前一年'],button[aria-label*='Previous Year'],.el-date-picker__prev-btn button:first-child"))
      : (panel.querySelector("button.d-arrow-right,button.el-icon-d-arrow-right,button[aria-label*='后一年'],button[aria-label*='Next Year'],.el-date-picker__next-btn button:last-child"));
    if (!btn || btn.disabled) break;
    clickElement(btn);
    await sleep(60);
  }

  panel = findVisibleElDatePanel();
  if (!panel) return false;

  // 2. 按面板类型选择月份 / 日期 / 年份
  const monthTable = panel.querySelector(".el-month-table");
  const dateTable = panel.querySelector(".el-date-table");
  const yearTable = panel.querySelector(".el-year-table");

  if (monthTable && isVisible(monthTable)) {
    const zhMonths = ["一月", "二月", "三月", "四月", "五月", "六月", "七月", "八月", "九月", "十月", "十一月", "十二月"];
    const cells = [...monthTable.querySelectorAll("td:not(.disabled) .cell, td:not(.disabled) a, td:not(.disabled)")].filter(isVisible);
    const wantedZh = zhMonths[targetMonth - 1];
    const cell = cells.find(c => {
      const t = normalizeText(c.innerText || c.textContent);
      return t === normalizeText(wantedZh) || t === `${targetMonth}月` || t === `${String(targetMonth).padStart(2, "0")}月`;
    }) || [...monthTable.querySelectorAll("td")].filter(td => !td.classList.contains("disabled"))[targetMonth - 1];
    if (cell) {
      clickElement(cell.querySelector?.(".cell,a") || cell);
      await sleep(200);
    }
  } else if (dateTable && isVisible(dateTable)) {
    for (let step = 0; step < 14; step += 1) {
      panel = findVisibleElDatePanel();
      if (!panel) break;
      const { month: shownMonth } = readHeader(panel);
      if (!shownMonth || shownMonth === targetMonth) break;
      const goPrev = shownMonth > targetMonth;
      const btn = goPrev
        ? (panel.querySelector("button.arrow-left,button.el-icon-arrow-left,button[aria-label*='上个月'],button[aria-label*='Previous Month'],.el-date-picker__prev-btn button:last-child"))
        : (panel.querySelector("button.arrow-right,button.el-icon-arrow-right,button[aria-label*='下个月'],button[aria-label*='Next Month'],.el-date-picker__next-btn button:first-child"));
      if (!btn || btn.disabled) break;
      clickElement(btn);
      await sleep(60);
    }
    panel = findVisibleElDatePanel();
    const freshDateTable = panel?.querySelector(".el-date-table");
    if (freshDateTable && isVisible(freshDateTable)) {
      const dayCells = [...freshDateTable.querySelectorAll("td.available:not(.prev-month):not(.next-month):not(.disabled), td:not(.prev-month):not(.next-month):not(.disabled)")]
        .filter(isVisible);
      const dayCell = dayCells.find(td => normalizeText(td.innerText || td.textContent) === String(targetDay));
      if (dayCell) {
        clickElement(dayCell.querySelector?.("span,div") || dayCell);
        await sleep(200);
      }
    }
  } else if (yearTable && isVisible(yearTable)) {
    const yCell = [...yearTable.querySelectorAll("td:not(.disabled)")].find(td => normalizeText(td.innerText || td.textContent) === String(targetYear));
    if (yCell) {
      clickElement(yCell.querySelector?.(".cell,a") || yCell);
      await sleep(200);
    }
  }

  const currentVal = controlCurrentValue(element);
  if (currentVal && !isPlaceholderValue(currentVal)) return true;
  document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
  await sleep(100);
  return false;
}

async function fillDateLikeControl(element, value) {
  const label = normalizeText(`${labelOf(element)} ${nearbyTextOf(element)}`);
  const formatted = formatDateValue(element, value).replace(/[./年]/g, "-").replace(/月|日/g, "").replace(/-+/g, "-").replace(/-$/, "");
  if (!/日期|时间|年月|date|month|到岗|入职|离职|开始|结束|有效期|到期|毕业|实习至/.test(label) &&
    !/date|month/.test(element.type || "")) return false;
  if (!/^\d{4}-\d{1,2}/.test(formatted) && !/^(至今|现在|目前|present|now)$/i.test(String(value || "").trim())) return false;

  // Element Plus 日期/月份选择器直达通道
  if (element.closest?.(".el-date-editor") || (element.classList?.contains("el-input__inner") && element.readOnly)) {
    if (await chooseElementPlusDate(element, value)) return true;
    if (element.readOnly) return false;
  }

  // AntD 日期控件直达通道：绝不让 Phoenix 日期函数乱点 .ant-calendar-picker 把弹窗切关！
  if (element.closest?.(".ant-calendar-picker,.ant-picker")) {
    const hasDay = /\d{4}\D+\d{1,2}\D+\d{1,2}/.test(String(value || ""));
    if (hasDay) {
      if (await chooseAntDate(element, value)) return true;
      if (await chooseAntMonth(element, value)) return true;
    } else {
      if (await chooseAntMonth(element, value)) return true;
      if (await chooseAntDate(element, value)) return true;
    }
    if (visibleOne(".ant-calendar")) {
      document.body.click();
      await sleep(120);
    }
    return false;
  }

  if (/\d{4}\D+\d{1,2}\D+\d{1,2}/.test(String(value || "")) && await choosePhoenixDate(element, value)) return true;
  if (await choosePhoenixMonth(element, value)) return true;
  if (await chooseAntMonth(element, value)) return true;
  if (await chooseAntDate(element, value)) return true;
  forceNativeValue(element, formatted);
  await sleep(100);
  return true;
}

// 判断某个“当前值”是否只是占位提示（视为空白，可填）。
// 关键：必须以占位词开头或整值等于占位词，避免把“我选择了计算机”这类含“选择”的真实内容误判为空而覆盖。
function isPlaceholderValue(text) {
  const value = String(text ?? "").trim();
  if (!value) return true;
  if (/^(请选择|请输入|请填写|请选|请填)/.test(value)) return true;
  if (/^(选择|请选择|请输入|请填写|输入)$/.test(value)) return true;
  if (/^[-—–·/\\]+$/.test(value)) return true;
  return false;
}

function controlCurrentValue(element) {
  if (element instanceof HTMLSelectElement) {
    return element.selectedOptions?.[0]?.textContent?.trim() || element.value || "";
  }
  if (element.matches?.(".atsx-calendar-range-picker-input")) {
    return String(element.value || "").trim();
  }
  const wrapper = selectWrapperFor(element);
  if (wrapper) {
    const display = wrapper.querySelector([
      ".phoenix-select-selection-selected-value",
      ".phoenix-select-selection__rendered",
      ".phoenix-select-selection__choice__content",
      ".phoenix-select__input-text",
      ".phoenix-select__value",
      ".phoenix-select__text",
      ".phoenix-select__selected",
      ".phoenix-select__tag",
      ".ant-select-selection-selected-value",
      ".ant-select-selection-item",
      ".atsx-select-selection-selected-value",
      "[class*='Input-display-value']",
      ".el-select__selected-item",
      ".el-select__tags .el-tag",
      ".ivu-select-selected-value",
      ".ivu-tag",
      "[class*='selected-value']",
      "[class*='SelectedValue']",
      "[aria-selected='true']"
    ].join(","));
    const displayValue = String(
      display?.innerText || display?.textContent || display?.getAttribute?.("title") || ""
    ).trim();
    if (displayValue && !isPlaceholderValue(displayValue)) return displayValue;
    // 明确处于占位态：存在占位元素说明确实未选择
    if (wrapper.querySelector([
      ".ant-select-selection-placeholder",
      ".phoenix-select-selection-placeholder",
      ".phoenix-select__placeholder",
      ".phoenix-select__place-holder",
      ".atsx-select-selection__placeholder"
    ].join(","))) return "";
    // 组件内部输入框可能承载已选文案（部分 combobox 实现）
    const innerInput = wrapper.querySelector("input:not([type=hidden])");
    const innerValue = String(innerInput?.value || "").trim();
    if (innerValue && !isPlaceholderValue(innerValue)) return innerValue;
    // Beisen Phoenix v2: 选中后文本直接落在 wrapper 子 span/div 中
    if (wrapper.classList?.contains("phoenix-select")) {
      const wrapperText = String(wrapper.innerText || wrapper.textContent || "").trim();
      if (wrapperText && wrapperText.length <= 40 && !isPlaceholderValue(wrapperText)) {
        return wrapperText;
      }
    }
    return String(element.value ?? "").trim();
  }
  return String(element.value ?? element.textContent ?? "").trim();
}

async function fillControl(element, value, overwrite = false) {
  const snap = captureSnapshot(element);
  const status = await fillControlCore(element, value, overwrite);
  if (status === "filled") {
    if (snap) lastFillSnapshots.push(snap);
    markControlVisual(element, "filled");
  }
  return status;
}

async function fillControlCore(element, value, overwrite = false) {
  if (value == null || (typeof value !== "object" && String(value).trim() === "")) return "empty";
  if (element instanceof HTMLInputElement && element.type === "file") {
    const target = element.isConnected ? element : replacementFileControl(element, value);
    if (!target) return "file";
    if (!overwrite && target.files?.length) return "skipped";
    const file = fileFromStoredData(value);
    const selected = setFileInput(target, file);
    if (selected) await sleep(140);
    return selected ? "filled" : "file";
  }
  if (componentType(element) === "option-group") {
    if (!overwrite && optionGroupHasValue(element)) return "skipped";
    const options = groupOptionNodes(element);
    const option = options.find(item => optionMatchText(item.innerText || item.textContent, value));
    if (!option) return "failed";
    const clickable = option.querySelector?.(".phoenix-radio,[role=radio],input,button") || option;
    clickElement(clickable);
    await sleep(80);
    return "filled";
  }

  if (element.type === "radio" || element.type === "checkbox") {
    const radioWrap = element.type === "radio"
      ? element.closest?.(".ant-radio-group,.el-radio-group,.phoenix-radio-group,[role=radiogroup]")
      : null;
    const group = radioWrap
      ? [...radioWrap.querySelectorAll("input[type=radio]")]
      : element.name
        ? queryAllDeep(ownerRoot(element), `input[name="${CSS.escape(element.name)}"]`)
        : [element];
    if (!overwrite && group.some(item => item.checked)) return "skipped";
    const option = group.find(item => {
      const ownWrapText = (item.closest?.("label,.ant-radio-wrapper,.el-radio,.phoenix-radio-group__radioItem")?.innerText || "").trim();
      const optionLabel = ownWrapText || labelOf(item);
      return optionMatchText(item.value, value) || optionMatchText(optionLabel, value);
    });
    if (!option && element.type === "checkbox" && group.length === 1) {
      const target = /^(是|有|可以|接受|愿意|yes|true|1)$/i.test(String(value).trim());
      if (element.checked !== target) element.click();
      element.dispatchEvent(new Event("change", { bubbles: true }));
      return "filled";
    }
    if (!option) return "failed";
    const clickTarget = option.closest?.("label,.ant-radio-wrapper,.el-radio") || option;
    clickElement(clickTarget);
    if (!option.checked) option.click();
    option.dispatchEvent(new Event("change", { bubbles: true }));
    return "filled";
  }

  const current = controlCurrentValue(element);
  if (!overwrite && String(current).trim() && !isPlaceholderValue(current)) return "skipped";

  if (element instanceof HTMLSelectElement) {
    const option = bestOption([...element.options], value, isSchoolControl(element));
    if (!option) return "failed";
    element.value = option.value;
    element.dispatchEvent(new Event("input", { bubbles: true }));
    element.dispatchEvent(new Event("change", { bubbles: true }));
    return optionMatchText(option.textContent || option.value, value) ? "filled" : "failed";
  }

  const choiceWrapper = selectWrapperFor(element);
  const choice = element.getAttribute("role") === "combobox" ||
    Boolean(splitYearMonthMarker(element)) ||
    (element.readOnly && /请选择|选择/.test(element.placeholder || "")) ||
    Boolean(choiceWrapper);
  if (choice) {
    const ymMarker = splitYearMonthMarker(element);
    if (ymMarker === "year" || ymMarker === "month") {
      const parsed = splitDate(value);
      const targetNum = ymMarker === "year"
        ? (parsed.year || numericPart(value))
        : (numericPart(parsed.month) || numericPart(value));
      if (!targetNum) return "empty";
      return await chooseControl(element, targetNum) ? "filled" : "failed";
    }
    const innerInput = element instanceof HTMLInputElement
      ? element
      : choiceWrapper?.querySelector?.("input:not([type=hidden])");
    const isEditableCombo = Boolean(innerInput && !innerInput.readOnly && !/unText|un-text|readonly/i.test(String(innerInput.className || "")));
    const isEmailLike = /@/.test(String(value)) || /邮箱|email|mail/i.test(labelOf(element));
    const isAutoComplete = Boolean(
      choiceWrapper?.matches?.("[class*='auto-complete'],[class*='AutoComplete']") ||
      element.closest?.("[class*='auto-complete'],[class*='AutoComplete']")
    );
    if (isEditableCombo && isEmailLike) {
      const directStatus = await fillPlainControl(innerInput, value);
      if (directStatus === "filled") {
        document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
        await sleep(60);
        if (plainValueMatches(innerInput, value)) return "filled";
      }
    }
    if (await fillDateLikeControl(element, value)) return "filled";
    if (isDateControl(element) || element.closest?.(".ant-calendar-picker,.ant-picker")) return "failed";
    if (await chooseRegionControl(element, value)) return "filled";
    if (await chooseControl(element, value)) return "filled";
    const noPortalOpened = lastPortalDebug.get(element)?.portalClass === "(未检测到弹窗)";
    if (isEditableCombo && (isEmailLike || isAutoComplete || noPortalOpened)) {
      const fallbackStatus = await fillPlainControl(innerInput, value);
      if (fallbackStatus === "filled") return "filled";
    }
    return "failed";
  }
  if (element.readOnly) return "readonly";
  return fillPlainControl(element, value);
}

function sectionFieldScore(node, definition) {
  if (!definition) return 0;
  const text = normalizeText(node.innerText || node.textContent);
  return Object.values(definition.fields).filter(aliases =>
    aliases.some(alias => text.includes(normalizeText(alias)))
  ).length;
}

function findSection(titles, definition) {
  const titleSet = titles.map(normalizeText);
  const headings = queryAllDeep(document, "h1,h2,h3,h4,h5,h6,legend,div,span,p,li")
    .filter(element => {
      if (!isVisible(element) || element.children.length > 5) return false;
      if (controls(element).length > 0) return false;
      if (isAnchorNavElement(element)) return false;
      if (element.matches?.(".el-form-item,.ant-form-item,.form-item,.el-form-item__label,.ant-form-item-label") ||
        element.closest?.(".el-form-item__label,.ant-form-item-label")) return false;
      // 过滤卡片内字段标签（如获奖卡片中的「获奖经历」textarea 标签），防止 findSection 锁死在单张子卡上
      if (!/^H[1-6]|LEGEND$/.test(element.tagName)) {
        const nextSib = element.nextElementSibling;
        const parentCtrls = element.parentElement ? controls(element.parentElement).length : 0;
        if (parentCtrls >= 1 && parentCtrls <= 2 && nextSib && (
          nextSib.matches?.("input,textarea,select,[role=combobox]") ||
          controls(nextSib).length === 1
        )) return false;
      }
      const aside = element.closest("aside");
      if (aside && aside.querySelectorAll("a,button,[role=button]").length > 1) return false;
      const text = normalizeText(directText(element) || shortText(element));
      return titleSet.some(title => text === title || text.startsWith(title));
    });
  const candidates = [];
  headings.forEach(heading => {
    let node = heading;
    for (let depth = 1; depth <= 9 && node?.parentElement; depth += 1) {
      node = node.parentElement;
      if (node.matches?.("form,body,html")) continue;
      const count = controls(node).length;
      if (count === 0 && /blockTitle|section-?title|module-?title|module-?header|card-?header/i.test(String(node.className || ""))) {
        continue;
      }
      const fieldScore = sectionFieldScore(node, definition);
      const add = findAddButton(node, definition);
      const hasRecordFields = count >= 2 && count <= 60 && (!definition || fieldScore >= 2);
      const emptyRepeatSection = Boolean(add) && count <= 30;
      if (!hasRecordFields && !emptyRepeatSection) continue;
      candidates.push({
        node,
        score: depth * 12 + count * 1.5 - fieldScore * 12 - (add ? 6 : 0)
      });
      if (add && fieldScore >= 3) break;
    }
  });
  candidates.sort((left, right) => left.score - right.score);
  return candidates[0]?.node || null;
}

function repeatAddTokens(definition) {
  return {
    education: ["教育", "学历", "学习", "education"],
    family: ["家庭", "成员", "亲属", "社会关系", "family"],
    work: ["实习", "工作", "任职", "employment", "work"],
    projects: ["项目", "实践", "project"],
    languages: ["语言", "外语", "language"],
    skills: ["技能", "skill"],
    awards: ["获奖", "奖项", "荣誉", "award", "honor"],
    papers: ["论文", "专著", "学术", "paper", "publication"],
    certificates: ["证书", "资格", "certificate", "license"],
    portfolio: ["作品", "portfolio"]
  }[definition?.type] || [];
}

function isFormConfirmPairButton(element) {
  if (!element) return false;
  let parent = element.parentElement;
  for (let d = 0; d < 2 && parent && parent !== document.body; d += 1, parent = parent.parentElement) {
    const btns = [...parent.querySelectorAll("button,a,[role=button]")].filter(isVisible);
    if (btns.length >= 2 && btns.length <= 4) {
      const hasCancel = btns.some(b => b !== element && /^(取消|cancel|关闭|返回)$/.test(normalizeText(b.innerText || b.textContent)));
      if (hasCancel) return true;
    }
  }
  return false;
}

function findAddButton(root, definition) {
  const bilibiliAdd = bilibiliSectionType(root) === definition?.type
    ? root.querySelector?.(".bili-form-add")
    : null;
  if (bilibiliAdd && isVisible(bilibiliAdd)) return bilibiliAdd;
  const candidates = queryAllDeep(root, "button,a,[role=button],div,span").filter(element => {
    if (!isVisible(element) || element.disabled) return false;
    if (isFormConfirmPairButton(element)) return false;
    const text = normalizeText(element.innerText || element.textContent || element.getAttribute("aria-label"));
    const isAdd = /^(\+|＋)?(添加|新增|增加|继续添加|添加一条|新增一条|添加经历|新增经历|add|addanother|addmore|\+|＋)$/.test(text) ||
      /^(\+|＋)?(添加|新增|增加)/.test(text) ||
      /^add(another|more|education|employment|experience|work|project|award|certificate|family|skill)?/.test(text);
    if (!isAdd || !definition) return isAdd;
    const generic = /^(\+|＋)?(添加|新增|增加|继续添加|添加一条|新增一条|添加经历|新增经历|add|addanother|addmore|\+|＋)$/.test(text);
    return generic || repeatAddTokens(definition).some(token => text.includes(normalizeText(token)));
  });
  candidates.sort((left, right) => {
    const leftBtn = left.matches?.("button,a,[role=button]") ? 0 : 1;
    const rightBtn = right.matches?.("button,a,[role=button]") ? 0 : 1;
    const leftCursor = getComputedStyle(left).cursor === "pointer" ? 0 : 1;
    const rightCursor = getComputedStyle(right).cursor === "pointer" ? 0 : 1;
    return leftBtn - rightBtn || leftCursor - rightCursor || left.children.length - right.children.length;
  });
  return candidates[0] || null;
}

function workInfoHeadings() {
  const candidates = queryAllDeep(document, "h1,h2,h3,h4,h5,h6,legend,div,span,p,li")
    .filter(element => {
      if (!isVisible(element) || element.children.length > 5) return false;
      if (controls(element).length > 0) return false;
      return /^工作信息\d*$/.test(normalizeText(element.textContent));
    });
  return candidates.filter(element =>
    !candidates.some(other => other !== element && element.contains(other))
  );
}

function commonAncestor(nodes) {
  if (!nodes.length) return null;
  let node = nodes[0];
  while (node && node !== document.body) {
    if (nodes.every(item => node.contains(item))) return node;
    node = node.parentElement;
  }
  return document.body;
}

function workInfoSection() {
  const headings = workInfoHeadings();
  if (!headings.length) return null;
  if (headings.length > 1) {
    const root = commonAncestor(headings);
    if (root && controls(root).length >= headings.length * 4) return root;
  }
  let node = headings[0];
  for (let depth = 0; depth < 10 && node && node !== document.body; depth += 1, node = node.parentElement) {
    const count = controls(node).length;
    if (count < 4 || count > 40) continue;
    if (dateLayoutControls(node).length >= 2 &&
      controls(node).some(control => control instanceof HTMLTextAreaElement || control.isContentEditable)) {
      return node;
    }
  }
  return headings[0].parentElement || null;
}

function findControlByAliases(root, aliases, used = new Set(), key = "") {
  const nearLabel = findControlNearLabel(root, aliases, key, used);
  if (nearLabel) return nearLabel;
  let best = null;
  controls(root).forEach(element => {
    if (used.has(element)) return;
    if (key && !["name", "age", "phone", "politics", "gender"].includes(key) &&
      hasFieldConflict(key, `${labelOf(element)} ${element.getAttribute?.("placeholder") || ""}`)) return;
    const match = bestControlAlias(element, aliases, root);
    if (!match) return;
    let score = match.score;
    if (element instanceof HTMLTextAreaElement && aliases.some(alias => /内容|描述|职责|成果|description|responsibilities/i.test(alias))) {
      score += 10;
    }
    if (element instanceof HTMLInputElement && /date|month/.test(element.type) &&
      aliases.some(alias => /时间|日期|date|from|to/i.test(alias))) {
      score += 8;
    }
    if (score && (!best || score > best.score)) best = { element, score };
  });
  return best?.element || null;
}

function fallbackControlByKey(block, definition, key, used) {
  const available = controls(block).filter(control => !used.has(control) && !isDateControl(control));
  if (!available.length) return null;
  if (key === "description" || key === "content" || key === "duty" || key === "result") {
    return available.find(control => control instanceof HTMLTextAreaElement || control.isContentEditable) || null;
  }
  // 严禁把姓名/单位/职务/年龄等自由文本字段兜底塞进下拉选择框（如家庭成员“称谓”下拉）或日期框
  if (definition.type === "family" || definition.type === "education") return null;
  if (definition.type === "work") {
    const textControls = available.filter(control =>
      !(control instanceof HTMLTextAreaElement) &&
      !control.isContentEditable &&
      control.type !== "checkbox" &&
      control.type !== "radio" &&
      !/日期|时间|请选择|date|month/.test(normalizeText(`${control.type || ""}${control.placeholder || ""}${labelOf(control)}${nearbyTextOf(control, block)}`))
    );
    const order = ["company", "position", "department", "city"];
    const index = order.indexOf(key);
    if (index >= 0) return textControls[index] || null;
  }
  return null;
}

function recordDescription(record) {
  const parts = [
    record.businessBackground,
    record.description,
    record.content,
    record.duty,
    record.result,
    record.responsibilities,
    record.detail,
    record.raw,
    record.text
  ].map(value => String(value || "").trim()).filter(Boolean);
  if (parts.length) return [...new Set(parts)].join("\n");
  if (Array.isArray(record.bullets)) {
    return record.bullets.map(item => String(item).trim()).filter(Boolean).join("\n");
  }
  return "";
}

function isBlankControl(element) {
  const current = controlCurrentValue(element);
  return isPlaceholderValue(current);
}

function dateLayoutControls(block) {
  return controls(block).filter(isDateControl);
}

function isDateControl(control) {
  if (!(control instanceof HTMLInputElement)) return false;
  if (control.type === "checkbox" || control.type === "radio" || control.type === "file") return false;
  if (/date|month|time/.test(control.type || "")) return true;
  if (control.matches?.(".el-range-input")) return true;
  if (control.closest?.([
    ".ant-picker",
    ".ant-calendar-picker",
    ".atsx-calendar-picker",
    ".atsx-date-picker",
    ".el-date-editor",
    ".throne-biz-date-range-picker-wrapper"
  ].join(","))) return true;
  // 绝不能对 className 做裸 /mm/ 匹配（会误命中 MokaHR 的 sd-Input-common-input-*！）
  const phAndAria = normalizeText(`${control.placeholder || ""} ${control.getAttribute("aria-label") || ""}`);
  if (/日期|时间|年月|yyyy|yy.?mm|mm.?dd|date|month|calendar/.test(phAndAria)) return true;
  const cls = String(control.className || "");
  return /(?:date[-_]?picker|month[-_]?picker|calendar[-_]?picker|date[-_]?editor|range[-_]?input|datepicker|timepicker)/i.test(cls);
}

function dateValueForBoundary(value, boundary, control) {
  const source = String(value || "").trim();
  const match = source.match(/^(\d{4})\D{0,3}(\d{1,2})(?:\D{0,3}(\d{1,2}))?$/);
  if (!match || match[3]) return source;
  const requiresDay = Boolean(control?.closest?.(".ant-picker,.ant-calendar-picker")) &&
    !/month|月份|年月/.test(normalizeText(
      `${control?.placeholder || ""} ${control?.className || ""} ${control?.closest?.(".ant-picker,.ant-calendar-picker")?.className || ""}`
    ));
  if (!requiresDay) return source;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = boundary === "end" ? new Date(year, month, 0).getDate() : 1;
  return `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

async function fillWorkByLayout(block, record, overwrite, used) {
  let filled = 0;
  let skipped = 0;
  const notes = [];
  const diagnostics = [];
  const handledKeys = new Set();
  const blockControls = controls(block);
  const startAliases = ["开始时间", "起始时间", "开始日期", "入职时间", "入职日期", "start date", "from"];
  const endAliases = ["结束时间", "截止时间", "结束日期", "离职时间", "end date", "to"];
  const dateControls = dateLayoutControls(block);
  const textareas = blockControls.filter(control => control instanceof HTMLTextAreaElement || control.isContentEditable);
  const startControl = findControlNearLabel(block, startAliases, "start", new Set()) || dateControls[0];
  const endControl = findControlNearLabel(block, endAliases, "end", new Set()) ||
    dateControls.find(control => control !== startControl) ||
    dateControls[1];
  const description = recordDescription(record);

  diagnostics.push(`块控件${blockControls.length}`);
  diagnostics.push(`日期控件${dateControls.length}`);
  diagnostics.push(`文本域${textareas.length}`);
  diagnostics.push(`内容${description.length}字`);

  const presenceAliases = REPEAT_DEFS.find(item => item.type === "work").fields.hasExperience;
  const presenceControl = findControlNearLabel(block, presenceAliases, "hasExperience", used);
  if (presenceControl && (overwrite || isBlankControl(presenceControl))) {
    used.add(presenceControl);
    handledKeys.add("hasExperience");
    const status = await fillControl(presenceControl, "是", true);
    if (status === "filled") {
      filled += 1;
      notes.push("是否有相关经历");
      await sleep(180);
    }
  }

  const elPlusWorkResult = await fillElementPlusDateRange(block, record, overwrite, used);
  if (elPlusWorkResult.handled) {
    filled += elPlusWorkResult.filled;
    skipped += elPlusWorkResult.skipped || 0;
    notes.push("起止年月（Element Plus）");
  }
  const bilibiliResult = elPlusWorkResult.handled
    ? { handled: false, filled: 0, failed: 0 }
    : await fillBilibiliDateRange(block, record, overwrite, used);
  const beisenResult = elPlusWorkResult.handled || bilibiliResult.handled
    ? { handled: false, filled: 0, failed: 0 }
    : await fillBeisenPhoenixDateRange(block, record, overwrite, used);
  const periodResult = elPlusWorkResult.handled || bilibiliResult.handled || beisenResult.handled
    ? { handled: false, filled: 0, failed: 0 }
    : await fillAtsxPeriodMonthRange(block, record, overwrite, used);
  const throneResult = elPlusWorkResult.handled || bilibiliResult.handled || beisenResult.handled || periodResult.handled
    ? { handled: false, filled: 0, failed: 0 }
    : await fillThroneDateRange(block, record, overwrite, used);
  const atsxResult = elPlusWorkResult.handled || bilibiliResult.handled || beisenResult.handled || periodResult.handled || throneResult.handled
    ? { handled: false, filled: 0, failed: 0 }
    : await fillAtsxDateRange(block, record, overwrite, used);
  let dateFailed = bilibiliResult.failed + beisenResult.failed + periodResult.failed + throneResult.failed + atsxResult.failed;
  let partsResult = { filled: 0, failed: 0, handled: false };
  if (elPlusWorkResult.handled) {
    // 已由 Element Plus 范围日期通道处理
  } else if (bilibiliResult.handled) {
    filled += bilibiliResult.filled;
    notes.push("起止年月（B站月份组件）");
  } else if (beisenResult.handled) {
    filled += beisenResult.filled;
    notes.push("起止年月（北森/智联）");
  } else if (periodResult.handled) {
    filled += periodResult.filled;
    notes.push("起止年月（飞书月份组件）");
  } else if (throneResult.handled) {
    filled += throneResult.filled;
    notes.push("起止年月（字节范围组件）");
  } else if (atsxResult.handled) {
    filled += atsxResult.filled;
    notes.push("起止年月（飞书范围组件）");
  } else {
    partsResult = await fillYearMonthParts(block, record, overwrite, used);
    filled += partsResult.filled;
    dateFailed += partsResult.failed;
  }
  const dateRangeHandled = elPlusWorkResult.handled || bilibiliResult.handled || beisenResult.handled || periodResult.handled || throneResult.handled || atsxResult.handled;
  if (!dateRangeHandled && partsResult.handled) {
    notes.push("起止年月");
  } else if (!dateRangeHandled && !partsResult.handled) {
    if (startControl && record.start && (overwrite || isBlankControl(startControl))) {
      const value = dateValueForBoundary(record.start, "start", startControl);
      const selected = await chooseElementPlusDate(startControl, value) || await choosePhoenixMonth(startControl, value);
      if (!selected && !startControl.readOnly) forceNativeValue(startControl, formatDateValue(startControl, value));
      used.add(startControl);
      if (selected || !isBlankControl(startControl)) {
        filled += 1;
        notes.push(selected ? "开始时间（面板选择）" : "开始时间（写值兜底）");
      } else {
        dateFailed += 1;
      }
    }
    if (endControl && record.end && (overwrite || isBlankControl(endControl))) {
      const value = dateValueForBoundary(record.end, "end", endControl);
      const selected = await chooseElementPlusDate(endControl, value) || await choosePhoenixMonth(endControl, value);
      if (!selected && !endControl.readOnly) forceNativeValue(endControl, formatDateValue(endControl, value));
      used.add(endControl);
      if (selected || !isBlankControl(endControl)) {
        filled += 1;
        notes.push(selected ? "结束时间（面板选择）" : "结束时间（写值兜底）");
      } else {
        dateFailed += 1;
      }
    }
  }

  const textarea = findControlNearLabel(block, REPEAT_DEFS.find(item => item.type === "work").fields.description, "description", new Set()) ||
    textareas[0];
  if (textarea && description) {
    handledKeys.add("description");
    used.add(textarea);
    if (overwrite || isBlankControl(textarea)) {
      forceNativeValue(textarea, description);
      filled += 1;
      notes.push("实习内容");
    } else {
      skipped += 1;
    }
  }

  return { filled, skipped, failed: dateFailed, handledKeys, notes, diagnostics };
}

function recordContainer(anchor, root, anchorControls, definition) {
  let node = anchor;
  let best = null;
  let fallback = null;
  for (let depth = 0; depth < 18 && node && node !== root; depth += 1, node = node.parentElement) {
    const childControls = controls(node);
    if (childControls.length < 2 || childControls.length > 30) continue;
    const anchorCount = anchorControls.filter(control => node.contains(control)).length;
    if (anchorCount !== 1) continue;
    fallback = node;
    const textareas = childControls.filter(control =>
      control instanceof HTMLTextAreaElement || control.isContentEditable
    ).length;
    const dates = dateLayoutControls(node).length;
    const shapeScore = Object.values(definition.fields).filter(aliases =>
      aliases.some(alias => normalizeText(node.innerText || node.textContent).includes(normalizeText(alias)))
    ).length;
    const score = textareas * 120 + Math.min(dates, 2) * 45 + shapeScore * 8 - childControls.length - depth;
    if (!best || score > best.score) best = { node, score, textareas, dates };
    if (definition.type === "work" && textareas >= 1 && dates >= 2) return node;
  }
  return best?.node || fallback || root;
}

function recordAnchorControls(root, definition) {
  const anchorBlocked = text => {
    if (!text) return false;
    if (definition.type === "work" && hasFieldConflict("company", text)) return true;
    if (definition.type === "education" && hasFieldConflict("school", text)) return true;
    return false;
  };
  const result = controls(root).filter(control => {
    const controlRoot = ownerRoot(control);
    const explicit = [
      control.getAttribute("aria-label"),
      textFromIdList(control.getAttribute("aria-labelledby"), controlRoot),
      control.getAttribute("placeholder"),
      control.getAttribute("name"),
      control.getAttribute("data-field"),
      control.getAttribute("data-field-name"),
      control.getAttribute("data-form-field-id"),
      control.getAttribute("data-form-field-name"),
      control.getAttribute("data-form-field-i18n-name"),
      control.getAttribute("data-label")
    ].filter(Boolean).join(" ");
    if (anchorBlocked(explicit)) return false;
    return bestAlias(explicit, definition.anchors);
  });
  queryAllDeep(root, "label,span,div,p,dt,dd,th,td").forEach(node => {
    if (!isVisible(node) || queryAllDeep(node, "input,textarea,select,[role=combobox]").length) return;
    const text = `${directText(node)} ${node.getAttribute("aria-label") || ""}`.trim();
    if (anchorBlocked(text)) return;
    const match = bestAlias(text, definition.anchors);
    if (!match || match.score < 82) return;
    const control = nearestControlsFromLabel(root, node, "anchor", new Set());
    if (control && !anchorBlocked(`${labelOf(control)} ${control.getAttribute?.("placeholder") || ""}`) && !result.includes(control)) {
      result.push(control);
    }
  });
  return result.sort((left, right) => {
    const position = left.compareDocumentPosition(right);
    return position & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1;
  });
}

function recordBlocks(root, definition) {
  if (bilibiliSectionType(root) === definition.type) {
    return [...root.querySelectorAll(".bili-form-multiple")].filter(isVisible);
  }
  // 国企常见表格型重复记录（兼容原生 <thead> 与 Element Plus / AntD 分离表头 .el-table__header + .el-table__body）
  const tables = queryAllDeep(root, "table").filter(isVisible);
  for (const table of tables) {
    const bodyRows = [...table.querySelectorAll("tbody tr")].filter(row => isVisible(row) && controls(row).length >= 2);
    if (bodyRows.length) {
      const headerRow = findTableHeaderRow(table, bodyRows[0]);
      const headerText = normalizeText(headerRow?.innerText || headerRow?.textContent || "");
      const headerHits = Object.values(definition.fields).filter(aliases =>
        aliases.some(alias => headerText.includes(normalizeText(alias)))
      ).length;
      if (headerHits >= 2) return bodyRows;
    }
  }
  const anchorControls = recordAnchorControls(root, definition);
  if (anchorControls.length) {
    const blocks = [];
    anchorControls.forEach(anchor => {
      const block = recordContainer(anchor, root, anchorControls, definition);
      if (!blocks.includes(block)) blocks.push(block);
    });
    if (blocks.length) return blocks;
  }

  const fieldGroups = Object.values(definition.fields);
  const structural = queryAllDeep(root, "div,section,article,li,tr").filter(node => {
    const count = controls(node).length;
    if (count < 2 || count > 20) return false;
    const text = normalizeText(node.innerText || node.textContent);
    const score = fieldGroups.filter(aliases =>
      aliases.some(alias => text.includes(normalizeText(alias)))
    ).length;
    if (score < 2) return false;
    return ![...node.children].some(child => {
      const childCount = controls(child).length;
      if (childCount < 2 || childCount > 20) return false;
      const childText = normalizeText(child.innerText || child.textContent);
      return fieldGroups.filter(aliases =>
        aliases.some(alias => childText.includes(normalizeText(alias)))
      ).length >= 2;
    });
  });
  if (structural.length) return structural;

  return controls(root).length >= 2 ? [root] : [];
}

async function ensureRecordBlocks(root, definition, count) {
  let blocks = recordBlocks(root, definition);
  let attempts = 0;
  while (blocks.length < count && attempts < count + 2) {
    const button = findAddButton(root, definition);
    if (!button) break;
    if (bilibiliSectionType(root) === definition.type) clickElement(button);
    else button.click();
    await sleep(420);
    const next = recordBlocks(root, definition);
    if (next.length <= blocks.length) {
      attempts += 1;
      if (attempts >= 2) break;
    } else {
      blocks = next;
      attempts = 0;
    }
  }
  return blocks;
}

function splitDate(value) {
  const match = String(value || "").match(/(\d{4})\D{0,3}(\d{1,2})?/);
  if (!match) return { year: "", month: "" };
  const monthNum = match[2] ? Number(match[2]) : 0;
  const month = (monthNum >= 1 && monthNum <= 12) ? String(monthNum).padStart(2, "0") : "";
  return { year: match[1], month };
}

function numericPart(value) {
  const digits = String(value || "").match(/\d+/)?.[0];
  return digits ? String(Number(digits)) : "";
}

function numericControlMatches(control, value) {
  const expected = numericPart(value);
  const actual = numericPart(controlCurrentValue(control));
  return Boolean(expected && actual && expected === actual);
}

async function fillYearMonthControl(control, value, overwrite) {
  const numericValue = numericPart(value);
  if (!numericValue) return "empty";
  if (!overwrite && !isBlankControl(control)) return "skipped";
  const choice = Boolean(selectWrapperFor(control)) ||
    control.getAttribute("role") === "combobox" ||
    Boolean(control.readOnly);
  if (!choice) return fillControl(control, numericValue, overwrite);

  for (let attempt = 0; attempt < 2; attempt += 1) {
    if (await chooseControl(control, numericValue)) {
      await sleep(100);
      if (numericControlMatches(control, numericValue)) return "filled";
    }
    document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
    await sleep(80);
  }
  return "failed";
}

async function fillYearMonthParts(block, record, overwrite, used) {
  const parts = [...new Set([
    ...controls(block),
    ...customSelectControls(block)
  ])].filter(control => !used.has(control) && Boolean(splitYearMonthMarker(control)));
  const years = parts.filter(control => splitYearMonthMarker(control) === "year");
  const months = parts.filter(control => splitYearMonthMarker(control) === "month");

  // 单日期拆分为 [年] + [月]（如 MokaHR 获奖经历「获奖时间」/ 证书「获得时间」/ 论文「发表时间」）
  if (years.length === 1 && months.length === 1) {
    const singleRaw = record.date || record.end || record.start || "";
    const parsed = splitDate(singleRaw);
    if (!parsed.year && !parsed.month) return { filled: 0, failed: 0, handled: false };
    let filled = 0;
    let failed = 0;
    let yearJustFilled = false;
    used.add(years[0]);
    used.add(months[0]);
    if (parsed.year) {
      const yStatus = await fillYearMonthControl(years[0], parsed.year, overwrite);
      if (yStatus === "filled") { filled += 1; yearJustFilled = true; await sleep(120); }
      else if (yStatus === "failed") failed += 1;
    }
    if (parsed.month) {
      const mStatus = await fillYearMonthControl(months[0], parsed.month, overwrite || yearJustFilled);
      if (mStatus === "filled") filled += 1;
      else if (mStatus === "failed") failed += 1;
    }
    return { filled, failed, handled: true, singleDate: true };
  }

  if (years.length < 2 || months.length < 2) {
    return { filled: 0, failed: 0, handled: false };
  }

  const start = splitDate(record.start);
  const end = splitDate(record.end);
  const assignments = [
    [years[1], end.year],
    [months[1], end.month],
    [years[0], start.year],
    [months[0], start.month]
  ];
  let filled = 0;
  let failed = 0;
  let prevYearFilled = false;
  for (let i = 0; i < assignments.length; i += 1) {
    const [control, value] = assignments[i];
    const isMonthSlot = i === 1 || i === 3;
    used.add(control);
    if (!value) {
      if (!isMonthSlot) prevYearFilled = false;
      continue;
    }
    const status = await fillYearMonthControl(control, value, overwrite || (isMonthSlot && prevYearFilled));
    if (status === "filled") {
      filled += 1;
      if (!isMonthSlot) { prevYearFilled = true; await sleep(100); }
      else prevYearFilled = false;
    } else {
      if (!isMonthSlot) prevYearFilled = false;
      if (status === "failed") failed += 1;
    }
  }
  return { filled, failed, handled: true };
}

async function fillElementPlusDateRange(block, record, overwrite, used) {
  const rangeEditors = queryAllDeep(block, ".el-date-editor").filter(ed => {
    const inputs = [...ed.querySelectorAll(".el-range-input")].filter(inp => isVisible(inp) && !used.has(inp));
    return inputs.length >= 2;
  });
  const editor = rangeEditors[0];
  if (!editor) return { handled: false, filled: 0, skipped: 0 };
  const inputs = [...editor.querySelectorAll(".el-range-input")].filter(isVisible).slice(0, 2);
  inputs.forEach(inp => used.add(inp));
  let filled = 0;
  let skipped = 0;
  const pairs = [[inputs[0], record.start, "start"], [inputs[1], record.end, "end"]];
  for (const [inp, val, boundary] of pairs) {
    if (!val) continue;
    if (!overwrite && !isBlankControl(inp)) {
      skipped += 1;
      continue;
    }
    const snap = captureSnapshot(inp);
    const formatted = formatDateValue(inp, dateValueForBoundary(val, boundary, inp));
    forceNativeValue(inp, formatted);
    await sleep(80);
    if (String(inp.value || "").trim()) {
      if (snap) lastFillSnapshots.push(snap);
      markControlVisual(inp, "filled");
      filled += 1;
    }
  }
  document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
  return { handled: true, filled, skipped };
}

async function fillDateRange(block, record, overwrite, used) {
  const startAliases = ["开始时间", "起始时间", "入学时间", "就读开始时间", "入职日期", "开始日期", "start date", "from"];
  const endAliases = ["结束时间", "毕业时间", "离职时间", "就读结束时间", "结束日期", "end date", "to"];
  const elPlusResult = await fillElementPlusDateRange(block, record, overwrite, used);
  if (elPlusResult.handled) return elPlusResult.filled;
  const bilibiliResult = await fillBilibiliDateRange(block, record, overwrite, used);
  if (bilibiliResult.handled) return bilibiliResult.filled;
  const beisenResult = await fillBeisenPhoenixDateRange(block, record, overwrite, used);
  if (beisenResult.handled) return beisenResult.filled;
  const periodResult = await fillAtsxPeriodMonthRange(block, record, overwrite, used);
  if (periodResult.handled) return periodResult.filled;
  const throneResult = await fillThroneDateRange(block, record, overwrite, used);
  if (throneResult.handled) return throneResult.filled;
  const atsxResult = await fillAtsxDateRange(block, record, overwrite, used);
  if (atsxResult.handled) return atsxResult.filled;
  const partsResult = await fillYearMonthParts(block, record, overwrite, used);
  if (partsResult.handled) return partsResult.filled;
  let filled = 0;

  // 单日期字段（如获奖时间/取得时间/发表时间）的非拆分日期控件
  if (record.date && !record.start && !record.end) {
    const singleDateControl = findControlByAliases(block, ["获奖时间", "奖励时间", "获奖日期", "获得时间", "取得时间", "发布时间", "发表时间", "出版时间", "时间", "日期"], used, "date");
    if (singleDateControl) {
      used.add(singleDateControl);
      const val = dateValueForBoundary(record.date, "end", singleDateControl);
      if (await fillControl(singleDateControl, val, overwrite) === "filled") filled += 1;
      return filled;
    }
  }

  const startControl = findControlByAliases(block, startAliases, used, "start");
  const endUsed = new Set(used);
  if (startControl) endUsed.add(startControl);
  const endControl = findControlByAliases(block, endAliases, endUsed, "end");
  if (endControl && record.end) {
    const value = dateValueForBoundary(record.end, "end", endControl);
    if (await fillControl(endControl, value, overwrite) === "filled") filled += 1;
    used.add(endControl);
  }
  if (startControl && record.start) {
    const value = dateValueForBoundary(record.start, "start", startControl);
    if (await fillControl(startControl, value, overwrite) === "filled") filled += 1;
    used.add(startControl);
  }
  if (startControl || endControl) return filled;

  const genericDates = controls(block).filter(control => {
    if (used.has(control)) return false;
    const text = normalizeText(`${control.type} ${control.placeholder || ""} ${labelOf(control)} ${nearbyTextOf(control, block)}`);
    return /date|month|时间|日期|年月/.test(text);
  });
  if (genericDates[1] && record.end) {
    const value = dateValueForBoundary(record.end, "end", genericDates[1]);
    if (await fillControl(genericDates[1], value, overwrite) === "filled") filled += 1;
    used.add(genericDates[1]);
  }
  if (genericDates[0] && record.start) {
    const value = dateValueForBoundary(record.start, "start", genericDates[0]);
    if (await fillControl(genericDates[0], value, overwrite) === "filled") filled += 1;
    used.add(genericDates[0]);
  }
  return filled;
}

function normalizedEducationChoice(key, value) {
  const source = String(value ?? "").trim();
  if (!source) return source;
  if (key === "doubleDegree" || key === "mba") {
    if (/^(是|有|true|yes|y|1)$/i.test(source)) return "是";
    if (/^(否|无|false|no|n|0)$/i.test(source)) return "否";
  }
  if (key === "level") {
    if (/博士|phd|doctor/i.test(source)) return "博士";
    if (/硕士|研究生|master/i.test(source)) return "硕士";
    if (/本科|学士|bachelor/i.test(source)) return "本科";
    if (/大专|专科|associate/i.test(source)) return "大专";
    if (/高中|highschool/i.test(source)) return "高中";
    if (/初中/.test(source)) return "初中";
    if (/小学/.test(source)) return "小学";
  }
  if (key === "type") {
    if (/海外|港澳台|留学/.test(source)) return "海外及港澳台";
    if (/非全日制/.test(source)) return "全国普通高等院校非全日制";
    // 智联/北森等「学习形式」常见选项文案
    if (/全国普通高等院校全日制/.test(source)) return "全国普通高等院校全日制";
    if (/全日制/.test(source)) return "全国普通高等院校全日制";
    if (/统招全日制/.test(source)) return "全国普通高等院校全日制";
    if (/自考/.test(source)) return "自考";
  }
  if (key === "rank") {
    const percentile = percentileRankValue(source);
    if (percentile) return `前 ${percentile}%`;
  }
  return source;
}

async function fillRecord(block, definition, record, overwrite, ctx = {}) {
  const used = new Set();
  let layout = { filled: 0, notes: [], diagnostics: [] };
  if (definition.type === "work") {
    layout = await fillWorkByLayout(block, record, overwrite, used);
  } else if (
    definition.type === "projects" &&
    bilibiliSectionType(block.closest?.(".bili-resume-card")) === "projects"
  ) {
    const description = recordDescription(record);
    const textarea = findControlByAliases(
      block,
      REPEAT_DEFS.find(item => item.type === "projects").fields.content,
      used,
      "content"
    );
    const handledKeys = new Set(["content", "duty", "result", "current"]);
    let filled = 0;
    let failed = 0;
    if (textarea && description) {
      used.add(textarea);
      const status = await fillControl(textarea, description, overwrite);
      if (status === "filled") filled += 1;
      else if (status === "failed" || status === "readonly") failed += 1;
    } else if (description) {
      failed += 1;
    }
    layout = {
      filled,
      failed,
      handledKeys,
      notes: ["项目描述（内容/职责/成果合并）"],
      diagnostics: []
    };
  }
  let filled = layout.filled;
  let skipped = layout.skipped || 0;
  if (definition.type !== "work") {
    const prevUsedSize = used.size;
    filled += await fillDateRange(block, record, overwrite, used);
    if (used.size > prevUsedSize && record.date && !record.start && !record.end) {
      layout.handledKeys = new Set([...(layout.handledKeys || []), "date"]);
    }
  }
  if (definition.type === "projects") {
    // 大易/Element 常见两列项目表：「项目内容(input)」放项目名 + 「从事内容(textarea)」放项目描述/职责
    const nameInput = findControlByAliases(block, ["项目名称", "课题名称", "实践名称", "项目内容"], used, "name");
    const detailTextarea = findControlByAliases(block, ["从事内容", "项目描述", "本人职责", "项目内容"], used, "content");
    if (nameInput && !(nameInput instanceof HTMLTextAreaElement) && detailTextarea && detailTextarea !== nameInput && record.name) {
      used.add(nameInput);
      const st1 = await fillControl(nameInput, record.name, overwrite);
      if (st1 === "filled") filled += 1;
      else if (st1 === "skipped") skipped += 1;
      const desc = recordDescription(record);
      if (desc) {
        used.add(detailTextarea);
        const st2 = await fillControl(detailTextarea, desc, overwrite);
        if (st2 === "filled") filled += 1;
        else if (st2 === "skipped") skipped += 1;
      }
      layout.handledKeys = new Set(["name", "content", "duty", "result"]);
    }
  }
  let failed = layout.failed || 0;
  const fieldDiagnostics = [];
  for (const [key, aliases] of Object.entries(definition.fields)) {
    if (layout.handledKeys?.has(key)) continue;
    let value = definition.type === "education"
      ? normalizedEducationChoice(key, record[key])
      : record[key];
    // 实习/工作经历中「工作类型」「是否有证明人」在用户资料未单列时自动按上下文安全推断
    if (definition.type === "work" && key === "type" && (value == null || String(value).trim() === "")) {
      const blockHint = `${block.innerText || ""} ${record.position || ""} ${record.company || ""}`;
      if (/实习/.test(blockHint)) value = "实习";
    }
    if (definition.type === "work" && key === "hasWitness" && (value == null || String(value).trim() === "")) {
      value = (record.witness || record.witnessPhone) ? "是" : "否";
    }
    if (definition.type === "family" && key === "isEmergencyContact" && (value == null || String(value).trim() === "")) {
      const ecName = String(ctx.personal?.emergencyContactName || "").trim();
      const isEc = ecName ? (String(record.name || "").trim() === ecName) : (ctx.index === 0);
      value = isEc ? "是" : "否";
    }
    if (definition.type === "awards" && key === "description" && (value == null || String(value).trim() === "") && record.name) {
      value = record.name;
    }
    if (value == null || String(value).trim() === "") continue;
    const control = findControlByAliases(block, aliases, used, key) ||
      fallbackControlByKey(block, definition, key, used);
    if (!control || isDateControl(control)) {
      if (!control) failed += 1;
      continue;
    }
    if (definition.type === "family" && key === "company" && record.position && /职务|职位/.test(labelOf(control))) {
      value = `${record.company} ${record.position}`.trim();
    }
    used.add(control);
    const status = await fillControl(control, value, overwrite);
    if (status === "filled") filled += 1;
    else if (status === "skipped") skipped += 1;
    else if (status === "failed" || status === "readonly") {
      failed += 1;
      const uid = assignFieldUid(control);
      const dom = buildControlDomSnapshot(control);
      markControlVisual(control, status === "readonly" ? "pending" : "error");
      const isSelectLike = ["select", "option-group", "radio", "checkbox"].includes(dom.component);
      fieldDiagnostics.push({
        uid,
        severity: status === "readonly" ? "warning" : "error",
        code: status === "readonly" ? "CONTROL_READONLY" : (isSelectLike ? "SELECT_OPTION_MISMATCH" : "CONTROL_WRITE_FAILED"),
        key: `${definition.type}.${key}`,
        title: `${definition.titles[0]}·${aliases[0]}：${status === "readonly" ? "只读无法写入" : (isSelectLike ? "下拉/单选项不匹配" : "写入失败")}`,
        reason: isSelectLike && dom.options.length
          ? `网页候选项为：[${dom.options.slice(0, 8).join(" / ")}]，可补充选项同义词 OTA`
          : `控件类型为 ${dom.component} (${dom.tag})，未能成功写入`,
        dom
      });
    }
  }
  controls(block).forEach(control => used.add(control));
  return { filled, skipped, failed, used, notes: layout.notes, diagnostics: layout.diagnostics, fieldDiagnostics };
}

function sectionForDefinition(definition) {
  const bilibiliSection = bilibiliSectionForDefinition(definition);
  if (bilibiliSection) return bilibiliSection;
  if (definition.type !== "work") return findSection(definition.titles, definition);
  return byteDanceInternshipSection() ||
    findSection(["实习经历", "实习经验"], definition) ||
    findSection(["工作经历", "工作经验", "任职经历"], definition) ||
    workInfoSection() ||
    findSection(["work experience", "employment history", "experience"], definition) ||
    findSection(definition.titles, definition);
}

function byteDanceInternshipSection() {
  const title = queryAllDeep(document, ".applyFormModuleWrapper-title")
    .find(element => normalizeText(element.textContent) === "实习经历");
  return title?.closest?.("[class*='applyFormModuleWrapper-placeholder']") || null;
}

async function prepareByteDanceInternshipSection(records) {
  if (!records.length) return;
  const section = byteDanceInternshipSection();
  const noExperience = section?.querySelector(
    ".applyFormModuleWrapper-no-experience input[type=checkbox]"
  );
  if (noExperience?.checked) {
    clickElement(noExperience);
    await sleep(360);
  }
}

const MAX_REPEAT_RECORDS = {
  education: 6,
  work: 8,
  projects: 8,
  family: 6,
  skills: 6,
  languages: 5,
  awards: 8,
  papers: 8,
  certificates: 8,
  portfolio: 6
};

function findSectionAddButtonSafe(root, definition) {
  let btn = findAddButton(root, definition);
  if (btn) return btn;
  // 若 findSection 选到的是较窄子容器，向上最多探 2 层查找属于该区块的添加按钮（不含其他区块标题）
  let parent = root?.parentElement;
  for (let d = 0; d < 2 && parent && parent !== document.body; d += 1, parent = parent.parentElement) {
    const candidate = findAddButton(parent, definition);
    if (!candidate) continue;
    const text = normalizeText(candidate.innerText || candidate.textContent || "");
    if (text.length <= 16) return candidate;
  }
  return null;
}

async function clickAddRowOnce(root, definition, prevBlockCount, prevControlCount) {
  const button = findSectionAddButtonSafe(root, definition);
  if (!button) return { added: false, root, blocks: recordBlocks(root, definition) };
  if (bilibiliSectionType(root) === definition.type) clickElement(button);
  else clickElement(button);
  await sleep(480);

  let nextRoot = root;
  let nextBlocks = recordBlocks(nextRoot, definition);
  let nextControls = controls(nextRoot).length;
  // 北森 Phoenix / MokaHR 首次点击“添加”后，表单卡片可能渲染在父级兄弟节点中，先查父节点再重新绑定 section
  if (nextBlocks.length <= prevBlockCount && nextControls <= prevControlCount) {
    const parent = nextRoot?.parentElement;
    if (parent && parent !== document.body && !parent.matches?.("form")) {
      const parentBlocks = recordBlocks(parent, definition);
      if (parentBlocks.length > prevBlockCount || controls(parent).length > prevControlCount) {
        nextRoot = parent;
        nextBlocks = parentBlocks;
        nextControls = controls(parent).length;
      }
    }
  }
  if (nextBlocks.length <= prevBlockCount && nextControls <= prevControlCount) {
    const rebound = sectionForDefinition(definition);
    if (rebound) {
      const reboundBlocks = recordBlocks(rebound, definition);
      if (reboundBlocks.length > prevBlockCount || controls(rebound).length > prevControlCount) {
        nextRoot = rebound;
        nextBlocks = reboundBlocks;
        nextControls = controls(rebound).length;
      }
    }
  }
  return {
    added: nextBlocks.length > prevBlockCount || nextControls > prevControlCount + 1,
    root: nextRoot,
    blocks: nextBlocks
  };
}

async function fillRepeatedSections(store, profile, overwrite, options = {}) {
  const items = [];
  const diagnostics = [];
  const handled = new Set();
  const sectionFilledCounts = {};
  const sectionRoots = {};
  const controlRecordMap = new WeakMap();
  let educationPlan = null;
  const fillFamily = options.fillFamily !== false;
  for (const definition of REPEAT_DEFS) {
    if (definition.type === "family" && !fillFamily) continue;
    let records = definition.type === "work" ? (profile?.work || []) : (store[definition.type] || []);
    if (!records.length) continue;
    if (definition.type === "work") {
      await prepareByteDanceInternshipSection(records);
    }
    let root = sectionForDefinition(definition);
    if (["languages", "skills", "awards", "certificates"].includes(definition.type) && root) {
      // 防止将基础/其他信息区块中的单行“语言能力/奖项证书/其他技能特长”表单项误当成重复模块
      const hasTableOrAdd = Boolean(root.querySelector("table") || findSectionAddButtonSafe(root, definition));
      const rootText = normalizeText(root.innerText || root.textContent || "");
      const looksLikeBaseInfoBlock = /期望年薪|期望薪资|爱好特长|兴趣爱好|学校社团|计算机水平|手机号码|电子邮箱|身份证/.test(rootText);
      if (!hasTableOrAdd && (looksLikeBaseInfoBlock || sectionFieldScore(root, definition) < 2)) root = null;
    }
    if (definition.type === "education") {
      educationPlan = resolveEducationPlan(records, options.educationPolicy || store.settings?.educationPolicy, root);
      records = educationPlan.records;
      if (!records.length) continue;
    }
    if (!root) continue;

    // 安全上限：防止简历解析出几十条技能标签时疯狂点“添加”
    const maxCap = MAX_REPEAT_RECORDS[definition.type] || 6;
    if (records.length > maxCap) {
      records = records.slice(0, maxCap);
    }

    let blocks = recordBlocks(root, definition);
    let addClicks = 0;
    const maxAddClicks = Math.max(1, records.length);

    // 若区块当前折叠为空（0 个编辑块），尝试点击一次“添加”展开第 1 条
    if (blocks.length === 0) {
      addClicks += 1;
      const expanded = await clickAddRowOnce(root, definition, 0, controls(root).length);
      root = expanded.root;
      blocks = expanded.blocks;
    }

    if (definition.type === "education" && educationPlan) {
      items.push({
        label: `教育经历策略：${educationPlan.summaryText}（共 ${records.length} 段${educationPlan.detectedHints.length ? `；${educationPlan.detectedHints.join("，")}` : ""}）`,
        state: "green",
        status: "策略生效"
      });
    }

    // 边填边增行（Fill-As-You-Go）：只有当前块成功填入 >0 项，才允许为下一条点击“添加”，杜绝连建几十个空框！
    // 同时用 usedBlocks + usedControls 追踪已填控件，彻底防止 1 卡拆成 2 卡时重复命中旧卡并兼容顶部插入(prepend)！
    let filledRecordCount = 0;
    let stoppedByEmptyFill = false;
    const usedBlocks = new Set();
    const usedControls = new Set();
    const isBlockUsed = b => usedBlocks.has(b) || controls(b).some(c => usedControls.has(c));
    for (let index = 0; index < records.length; index += 1) {
      let block = blocks.find(b => !isBlockUsed(b));
      if (!block) {
        if (addClicks >= maxAddClicks) break;
        const prevCtrlCnt = controls(root).length;
        const prevBlockSet = new Set(blocks);
        addClicks += 1;
        const resAdd = await clickAddRowOnce(root, definition, blocks.length, prevCtrlCnt);
        root = resAdd.root;
        blocks = resAdd.blocks;
        block = blocks.find(b => !prevBlockSet.has(b) && !isBlockUsed(b)) || blocks.find(b => !isBlockUsed(b));
        if (!block) break;
      }

      usedBlocks.add(block);
      const assignedEntry = { type: definition.type, record: records[index] };
      const result = await fillRecord(block, definition, records[index], overwrite, { index, personal: store.personal || {} });
      controls(block).forEach(control => {
        usedControls.add(control);
        controlRecordMap.set(control, assignedEntry);
        const w = selectWrapperFor(control);
        if (w) controlRecordMap.set(w, assignedEntry);
      });
      result.used.forEach(control => {
        usedControls.add(control);
        controlRecordMap.set(control, assignedEntry);
        handled.add(control);
        const w = selectWrapperFor(control);
        if (w) {
          controlRecordMap.set(w, assignedEntry);
          handled.add(w);
        }
      });
      if (Array.isArray(result.fieldDiagnostics) && result.fieldDiagnostics.length) {
        diagnostics.push(...result.fieldDiagnostics);
      }
      const anchorControl = [...result.used][0];
      items.push({
        uid: anchorControl ? assignFieldUid(anchorControl) : "",
        label: `${definition.titles[0]} ${index + 1}：${definition.label(records[index])}${result.notes?.length ? `（兜底：${result.notes.join("、")}）` : ""}${result.diagnostics?.length ? `（诊断：${result.diagnostics.join("、")}）` : ""}`,
        state: result.failed ? "yellow" : (result.filled ? "green" : "gray"),
        status: result.filled ? "已填写" : (result.skipped ? "已有内容" : "未匹配")
      });
      if (result.filled > 0 || (result.skipped || 0) > 0) {
        filledRecordCount += 1;
      } else {
        // 关键刹车：上一条都没填进去，绝不再盲目新增空行！
        stoppedByEmptyFill = true;
        diagnostics.push({
          uid: anchorControl ? assignFieldUid(anchorControl) : "",
          severity: "warning",
          code: "REPEAT_BLOCK_STOPPED_SAFETY",
          key: definition.type,
          title: `${definition.titles[0]}第 ${index + 1} 条未能写入，已停止继续增行防乱填`,
          reason: "该模块表单字段未能匹配写入（可能需先手动点击保存或为特殊结构），已触发防刷空行保护",
          dom: anchorControl ? buildControlDomSnapshot(anchorControl) : { tag: root.tagName?.toLowerCase() || "", className: String(root.className || "").slice(0, 80) }
        });
        break;
      }
    }

    blocks.forEach(block => controls(block).forEach(control => {
      handled.add(control);
      const w = selectWrapperFor(control);
      if (w) handled.add(w);
    }));

    if (!stoppedByEmptyFill && blocks.length < records.length) {
      const sectionBtns = queryAllDeep(root, "button,a,[role=button]")
        .filter(isVisible)
        .map(b => (b.innerText || b.textContent || "").trim())
        .filter(t => t && t.length <= 20)
        .slice(0, 8);
      const normBtns = sectionBtns.map(normalizeText);
      const isSaveCancelCard = normBtns.includes("取消") && normBtns.some(b => /^(添加|保存|确定|确认)$/.test(b));
      diagnostics.push({
        uid: "",
        severity: isSaveCancelCard ? "warning" : "error",
        code: isSaveCancelCard ? "SECTION_SAVE_FIRST_MODE" : "SECTION_ADD_ROW_FAILED",
        key: definition.type,
        title: isSaveCancelCard
          ? `${definition.titles[0]}为逐条保存模式（已填第 ${blocks.length}/${records.length} 条）`
          : `${definition.titles[0]}未能自动增行至 ${records.length} 条（当前 ${blocks.length} 条）`,
        reason: isSaveCancelCard
          ? `检测到本条表单底部为 [${sectionBtns.join(" / ")}] 逐条提交结构，为避免误提交未自动点击保存；请核对后点「添加/保存」，再点补充填写继续填下一条`
          : `部分网站需手动点击本条「保存」后才允许新增下一条，或未匹配到新增按钮。区块内可见按钮：[${sectionBtns.join(" / ") || "无"}]`,
        dom: { tag: root.tagName?.toLowerCase() || "", className: String(root.className || "").slice(0, 80), options: sectionBtns }
      });
      items.push({
        label: isSaveCancelCard
          ? `${definition.titles[0]}：已填第 ${blocks.length}/${records.length} 条（请核对后点网页「添加/保存」，再点补充填写填下一条）`
          : `${definition.titles[0]}：当前仅展开 ${blocks.length}/${records.length} 条（若网站需逐条点保存，请保存后再点补充填写）`,
        state: "yellow",
        status: isSaveCancelCard ? "需先保存本条" : "未匹配"
      });
    }
    sectionRoots[definition.type] = root;
    sectionFilledCounts[definition.type] = { filled: filledRecordCount, target: records.length };
  }
  return { items, handled, educationPlan, diagnostics, sectionFilledCounts, sectionRoots, controlRecordMap };
}

function educationRank(record) {
  const value = `${record?.level || ""} ${record?.degree || ""}`.toLocaleLowerCase("zh-CN");
  const ranks = [
    [/博士|doctor|phd/, 5],
    [/硕士|研究生|master/, 4],
    [/本科|学士|bachelor/, 3],
    [/大专|专科|associate/, 2],
    [/高中|中专|highschool/, 1]
  ];
  return ranks.find(([pattern]) => pattern.test(value))?.[1] || 0;
}

function highestEducationRecord(education = []) {
  return education.reduce((highest, record) =>
    educationRank(record) > educationRank(highest) ? record : highest
  , education[0] || {});
}

function flattened(personal, education, profile, skills = [], languages = [], hobbies = "", awards = [], certificates = []) {
  const firstEducation = highestEducationRecord(education);
  const latestWork = profile?.work?.[0] || {};
  const graduationDate = firstEducation.end || personal.graduationDate || "";
  const awardsCombined = [
    ...(Array.isArray(awards) ? awards.map(a => a.name).filter(Boolean) : []),
    ...(Array.isArray(certificates) ? certificates.map(c => c.name).filter(Boolean) : [])
  ];
  return {
    ...personal,
    specialty: personal.specialty || hobbies || "",
    identityType: personal.identityType || (personal.identityNumber ? "居民身份证" : ""),
    city: personal.city || personal.currentCity,
    country: personal.country || personal.nationality,
    expectedRole: personal.expectedRole || profile?.target || "",
    school: firstEducation.school || personal.school,
    college: firstEducation.college || personal.college,
    major: firstEducation.major || personal.major,
    educationLevel: firstEducation.level || personal.educationLevel,
    degree: firstEducation.degree || personal.degree,
    educationType: firstEducation.type || personal.educationType,
    gpa: firstEducation.gpa || personal.gpa,
    rank: firstEducation.rank || personal.rank,
    doubleDegree: firstEducation.doubleDegree || personal.doubleDegree,
    mba: firstEducation.mba || personal.mba,
    courses: firstEducation.courses || personal.courses,
    graduationDate,
    graduationYear: personal.graduationYear || String(graduationDate).match(/\d{4}/)?.[0] || "",
    latestCompany: personal.latestCompany || latestWork.company || "",
    currentPosition: personal.currentPosition || latestWork.position || "",
    currentDepartment: personal.currentDepartment || latestWork.department || "",
    skillsSummary: skills.map(skill => skill.name).filter(Boolean).join("、"),
    languagesSummary: languages.map(language => language.language || language.exam).filter(Boolean).join("、"),
    awardsSummary: [...new Set(awardsCombined)].join("、"),
    avatarFile: personal.avatarFile || null,
    resumeAttachment: profile?.resumeFile ||
      (typeof profile?.attachment === "object" ? profile.attachment : null) ||
      personal.resumeAttachment || "",
    summary: profile?.summary || personal.summary || ""
  };
}

function mappedValue(key, data, customFields, settings = {}) {
  if (key?.startsWith("custom:")) {
    return customDefinitions(customFields).find(definition => definition.key === key)?.value;
  }
  if (key?.startsWith("rule:")) {
    return ruleDefinitions(settings.aiRules || []).find(definition => definition.key === key)?.value;
  }
  return data[key];
}

function hasMappedValue(value) {
  if (value == null) return false;
  if (typeof value === "object") return Boolean(value.dataUrl || value.value);
  return String(value).trim() !== "";
}


function normalizeBaseFieldValue(key, value) {
  if (key === "educationType" || key === "type") {
    return normalizedEducationChoice("type", value);
  }
  return value;
}

function markControlHandled(handled, control) {
  if (!control) return;
  handled.add(control);
  const wrapper = selectWrapperFor(control);
  if (wrapper) {
    handled.add(wrapper);
    wrapper.querySelectorAll?.("input,textarea,select,[role=combobox]").forEach(inner => handled.add(inner));
  }
}

function controlBelongsToOtherField(control, targetKey) {
  const heading = nearestHeadingFor(control);
  const ownLabel = labelOf(control);
  const targetAliases = FIELD_DEFS[targetKey] || [];
  const targetHitHeading = heading ? bestAlias(heading, targetAliases) : null;
  const targetHitLabel = bestAlias(ownLabel, targetAliases);

  // 若控件紧邻的字段标题明确属于另一个标准字段（例如标题是“民族”，当前在找“性别”），坚决拦截！
  if (heading && (!targetHitHeading || targetHitHeading.score < 88)) {
    for (const [otherKey, otherAliases] of Object.entries(FIELD_DEFS)) {
      if (otherKey === targetKey) continue;
      const otherHit = bestAlias(heading, otherAliases);
      if (otherHit && otherHit.score >= 92) return otherKey;
    }
  }
  // 同时要求控件自身标签或紧邻标题至少包含目标字段线索，防止双列表单错抓隔壁列控件
  if (!targetHitHeading && (!targetHitLabel || targetHitLabel.score < 72)) {
    return "__mismatch__";
  }
  return "";
}

async function fillBaseFields(data, customFields, settings, handled, targets, aiResult) {
  const items = [];
  const pendingReview = [];
  const diagnostics = [];
  const strictMode = settings.strictMode !== false;
  const minLocalConfidence = strictMode ? 80 : 72;
  const minAiConfidence = strictMode ? 76 : 65;
  const candidates = new Map(availableCandidates(data, customFields, settings).map(candidate => [candidate.key, candidate]));
  const claimedSingleValueKeys = new Set();
  const singleValueKeys = new Set([
    "name", "formerName", "englishName", "gender", "birthDate", "age", "nationality", "ethnicity",
    "politics", "partyDate", "maritalStatus", "health", "bloodType", "height", "weight", "nativePlace",
    "birthplace", "household", "archiveLocation", "partyOrgLocation", "currentCity", "address", "country", "province", "city",
    "postalCode", "phone", "phoneCountryCode", "email", "wechat", "qq", "linkedin",
    "github", "personalWebsite", "portfolioUrl", "specialty", "identityNumber",
    "identityType", "emergencyContactName", "emergencyContactRelation",
    "emergencyContactPhone", "isFreshGraduate", "gaokaoScore", "gaokaoProvince", "gaokaoType",
    "englishLevel", "englishScore", "computerLevel", "studentCadre",
    "graduationYear", "graduationDate", "overseasExperience",
    "expectedRole", "targetIndustry", "targetFunction", "expectedCity", "expectedSalary", "jobType",
    "latestCompany", "currentPosition", "currentDepartment", "availableDate",
    "availableDays", "internshipStartDate", "internshipDuration", "willingRelocate", "willingAdjust",
    "recruitmentSource", "relativesAtCompany", "nonCompeteAgreement", "drivingLicense", "avatarFile",
    "resumeAttachment", "skillsSummary", "languagesSummary", "awardsSummary", "summary"
  ]);

  // Label-first pass for Beisen/zhiye/SOE/MokaHR tables: match visible titles then fill the nearest control.
  const splitDateKeys = new Set(["graduationDate", "birthDate", "partyDate", "availableDate"]);
  async function tryFillSplitBaseDate(control, value, overwrite) {
    const parsed = splitDate(value);
    if (!parsed.year && !parsed.month) return null;
    let node = control.parentElement;
    for (let depth = 0; depth < 5 && node && node !== document.body; depth += 1, node = node.parentElement) {
      const local = [...new Set([...controls(node), ...customSelectControls(node)])];
      if (local.length < 2 || local.length > 4) continue;
      let yearCtrl = local.find(c => splitYearMonthMarker(c) === "year");
      let monthCtrl = local.find(c => splitYearMonthMarker(c) === "month");
      // MokaHR: 填完年后年份下拉不再显示 "年" 占位符，而月下拉可能已自动默认 "1"
      if ((!yearCtrl || !monthCtrl) && local.length === 2) {
        const c0 = local[0], c1 = local[1];
        const v0 = controlCurrentValue(c0), v1 = controlCurrentValue(c1);
        const looksYear0 = splitYearMonthMarker(c0) === "year" || /^(?:19|20)\d{2}年?$/.test(v0);
        const looksMonth1 = splitYearMonthMarker(c1) === "month" || /^(?:0?[1-9]|1[0-2])月?$/.test(v1);
        if (looksYear0 && (looksMonth1 || isBlankControl(c1))) {
          yearCtrl = c0;
          monthCtrl = c1;
        }
      }
      if (yearCtrl && monthCtrl && yearCtrl !== monthCtrl) {
        markControlHandled(handled, yearCtrl);
        markControlHandled(handled, monthCtrl);
        let ySt = "skipped";
        let mSt = "skipped";
        if (parsed.year) {
          ySt = await fillYearMonthControl(yearCtrl, parsed.year, overwrite);
          if (ySt === "filled") await sleep(140);
        }
        if (parsed.month) {
          const curMonthNum = numericPart(controlCurrentValue(monthCtrl));
          const targetMonthNum = numericPart(parsed.month);
          const autoDefaultedOne = curMonthNum === "1" && targetMonthNum !== "1";
          mSt = await fillYearMonthControl(monthCtrl, parsed.month, overwrite || ySt === "filled" || autoDefaultedOne);
        }
        if (ySt === "filled" || mSt === "filled") return "filled";
        if (ySt === "skipped" && mSt === "skipped") return "skipped";
        return "failed";
      }
    }
    return null;
  }

  const priorityKeys = [
    "email", "birthDate", "name", "phone", "gender", "ethnicity", "politics", "nativePlace",
    "birthplace", "household", "address", "currentCity", "educationLevel",
    "school", "major", "graduationDate", "availableDate", "identityNumber", "identityType",
    "emergencyContactName", "emergencyContactPhone", "emergencyContactRelation", "educationType",
    "studentCadre", "summary"
  ];
  for (const key of priorityKeys) {
    if (claimedSingleValueKeys.has(key)) continue;
    const value = normalizeBaseFieldValue(key, mappedValue(key, data, customFields, settings));
    if (!hasMappedValue(value)) continue;
    const aliases = FIELD_DEFS[key];
    if (!aliases) continue;
    const control = findControlByAliases(document, aliases, handled, key);
    if (!control || handled.has(control) || isBlacklistedControl(control)) continue;
    const controlLabel = labelOf(control);
    if (hasFieldConflict(key, controlLabel)) continue;
    if (controlBelongsToOtherField(control, key)) continue;
    const uid = assignFieldUid(control);
    const splitRes = splitDateKeys.has(key) ? await tryFillSplitBaseDate(control, value, Boolean(settings.overwrite)) : null;
    const result = splitRes || await fillControl(control, value, Boolean(settings.overwrite));
    if (result === "filled" || result === "skipped") {
      claimedSingleValueKeys.add(key);
      markControlHandled(handled, control);
    } else {
      markControlHandled(handled, control);
    }
    const label = aliases[0];
    if (result === "filled") {
      items.push({ uid, key, label: `${label}：已填写`, state: "green", status: "已填写" });
    } else if (result === "skipped") {
      items.push({ uid, key, label: `${label}：页面已有内容`, state: "gray", status: "跳过" });
    } else if (result === "readonly") {
      items.push({ uid, key, label: `${label}：页面字段只读`, state: "gray", status: "跳过" });
    } else {
      const dom = buildControlDomSnapshot(control);
      markControlVisual(control, "error");
      const isSelectLike = ["select", "option-group", "radio", "checkbox"].includes(dom.component);
      const isDateLike = dom.component === "calendar" || isDateControl(control);
      diagnostics.push({
        uid,
        severity: "error",
        code: isSelectLike ? "SELECT_OPTION_MISMATCH" : isDateLike ? "DATE_WIDGET_FAILED" : "CONTROL_WRITE_FAILED",
        key,
        title: `${label}：${isSelectLike ? "下拉/单选项不匹配" : isDateLike ? "日期控件写入失败" : "定位成功但写入失败"}`,
        reason: isSelectLike && dom.options.length
          ? `网页候选项：[${dom.options.slice(0, 8).join(" / ")}]，建议通过 OTA 补充选项同义词`
          : `控件 ${dom.tag}[type=${dom.type || "text"}] (${dom.component}) 拒绝写入或为自定义组件`,
        dom
      });
      items.push({ uid, key, label: `${label}：标签已定位但写入失败`, state: "yellow", status: "未匹配" });
    }
  }

  const seenUnmatchedLabels = new Set();
  for (let index = 0; index < targets.length; index += 1) {
    const element = targets[index];
    if (handled.has(element) || isBlacklistedControl(element)) continue;
    const uid = assignFieldUid(element);
    const rawLabel = (labelOf(element) || "").trim().slice(0, 60);
    const ruleMatch = matchControl(element, customFields);
    const aiMatch = aiResult.mappings.get(`field-${index}`);
    let match = ruleMatch;
    if ((!ruleMatch || ruleMatch.confidence < minLocalConfidence) && aiMatch?.targetKey) {
      const candidate = candidates.get(aiMatch.targetKey);
      const aiConf = Math.round(aiMatch.confidence * 100);
      if (candidate && aiConf >= minAiConfidence && !hasFieldConflict(aiMatch.targetKey, rawLabel)) {
        match = {
          key: aiMatch.targetKey,
          label: candidate.label,
          confidence: aiConf,
          ai: true
        };
      }
    }
    if (!match) {
      if (isBlankControl(element) && !(element instanceof HTMLInputElement && element.type === "file") && !BLACKLIST_CONTROL_RE.test(rawLabel)) {
        const rep = matchRepeatControl(element);
        if (!rep || !rep.key?.includes(".")) {
          const isReq = isRequiredControl(element) || hasVisibleValidationError(element);
          const normKey = normalizeText(rawLabel || element.getAttribute?.("placeholder") || "");
          if (!isReq && normKey && seenUnmatchedLabels.has(normKey)) continue;
          if (normKey) seenUnmatchedLabels.add(normKey);
          const diag = diagnoseUnmatchedControl(element, customFields);
          if (isReq) diag.severity = "error";
          diagnostics.push(diag);
          markControlVisual(element, diag.severity === "error" ? "error" : "pending");
        }
      }
      continue;
    }
    if (match.key === "resumeAttachment" && !settings.uploadResume) {
      items.push({ uid, key: match.key, label: `${match.label}：未开启上传附件，已跳过`, state: "gray", status: "跳过" });
      continue;
    }
    if (singleValueKeys.has(match.key) && claimedSingleValueKeys.has(match.key)) continue;

    const value = normalizeBaseFieldValue(match.key, mappedValue(match.key, data, customFields, settings));
    if (!hasMappedValue(value)) {
      if (isBlankControl(element)) {
        const reqOrErr = isRequiredControl(element) || hasVisibleValidationError(element);
        markControlVisual(element, reqOrErr ? "error" : "pending");
        diagnostics.push({
          uid,
          severity: reqOrErr ? "error" : "warning",
          code: "PROFILE_VALUE_MISSING",
          key: match.key,
          confidence: match.confidence,
          title: `资料库缺值${reqOrErr ? "（必填）" : ""}：${match.label}`,
          reason: `网页字段「${rawLabel || match.label}」已准确识别为 ${match.key}，但你的本地资料库里该项尚未填写`,
          dom: buildControlDomSnapshot(element)
        });
        items.push({ uid, key: match.key, label: `${match.label}：字段已识别，资料库暂无值`, state: "yellow", status: "资料缺失" });
      }
      continue;
    }

    // 防乱填门控：低置信度字段绝不盲填，加入待确认列表并标琥珀色虚线框
    const threshold = match.ai ? minAiConfidence : minLocalConfidence;
    if (match.confidence < threshold) {
      if (match.confidence >= 58 && isBlankControl(element)) {
        markControlVisual(element, "pending");
        const previewVal = typeof value === "object" ? (value.name || "附件") : String(value).slice(0, 40);
        pendingReview.push({
          uid,
          key: match.key,
          pageLabel: rawLabel || match.label,
          matchedLabel: match.label,
          value: typeof value === "object" ? "" : String(value),
          previewValue: previewVal,
          confidence: match.confidence
        });
        diagnostics.push({
          uid,
          severity: "warning",
          code: "LOW_CONFIDENCE_GUARD",
          key: match.key,
          confidence: match.confidence,
          title: `低置信拦截：${rawLabel || match.label}`,
          reason: `仅匹配到「${match.label}」(${match.confidence}% < 阈值 ${threshold}%)，防乱填机制已拦截待你确认`,
          dom: buildControlDomSnapshot(element)
        });
        items.push({
          uid,
          key: match.key,
          label: `${rawLabel || match.label} → 疑似「${match.label}」(${match.confidence}%)，已拦截防乱填`,
          state: "yellow",
          status: "待确认",
          suggestedValue: typeof value === "object" ? "" : String(value)
        });
      }
      continue;
    }

    // 多选框型问答（如大易 HotJob 15 个“通过何种途径了解到招聘信息”checkbox）：仅勾选与资料匹配的选项，其他静默跳过
    if (element instanceof HTMLInputElement && element.type === "checkbox" && match.key === "recruitmentSource") {
      const wrapText = (element.closest?.("label")?.innerText || rawLabel || "").trim();
      if (!optionMatchText(wrapText, String(value))) {
        handled.add(element);
        continue;
      }
      if (!element.checked) element.click();
      element.dispatchEvent(new Event("change", { bubbles: true }));
      claimedSingleValueKeys.add(match.key);
      markControlHandled(handled, element);
      items.push({ uid, key: match.key, label: `${match.label}：已勾选`, state: "green", status: "已填写" });
      continue;
    }

    if (singleValueKeys.has(match.key)) claimedSingleValueKeys.add(match.key);
    markControlHandled(handled, element);
    const result = await fillControl(element, value, Boolean(settings.overwrite));
    if (result === "filled") {
      const source = match.key?.startsWith("rule:") ? "（AI 规则）" : match.ai ? "（AI 脱敏匹配）" : "";
      const action = element instanceof HTMLInputElement && element.type === "file" ? "已上传" : "已填写";
      items.push({ uid, key: match.key, label: `${match.label}：${action}${source}`, state: "green", status: action });
    } else if (result === "skipped") {
      items.push({ uid, key: match.key, label: `${match.label}：网页已有内容`, state: "gray", status: "跳过" });
    } else if (result === "readonly") {
      diagnostics.push({
        uid,
        severity: "warning",
        code: "CONTROL_READONLY",
        key: match.key,
        title: `只读字段跳过：${match.label}`,
        reason: "控件带有 readonly 属性，可能需要点击触发弹窗或手动选择",
        dom: buildControlDomSnapshot(element)
      });
      items.push({ uid, key: match.key, label: `${match.label}：网页字段只读`, state: "gray", status: "跳过" });
    } else if (result === "file") {
      items.push({ uid, key: match.key, label: `${match.label}：浏览器限制，需手动上传附件`, state: "yellow", status: "需手动" });
    } else {
      const dom = buildControlDomSnapshot(element);
      markControlVisual(element, "error");
      const isSelectLike = ["select", "option-group", "radio", "checkbox"].includes(dom.component);
      const isDateLike = dom.component === "calendar" || isDateControl(element);
      diagnostics.push({
        uid,
        severity: "error",
        code: isSelectLike ? "SELECT_OPTION_MISMATCH" : isDateLike ? "DATE_WIDGET_FAILED" : "CONTROL_WRITE_FAILED",
        key: match.key,
        title: `${match.label}：${isSelectLike ? "下拉/单选项不匹配" : isDateLike ? "日期控件失败" : "写入失败"}`,
        reason: isSelectLike && dom.options.length
          ? `网页候选项：[${dom.options.slice(0, 8).join(" / ")}]，建议通过 OTA 补充同义词`
          : `控件 ${dom.tag} (${dom.component}) 写入未生效`,
        dom
      });
      items.push({ uid, key: match.key, label: `${match.label}：未找到匹配选项`, state: "yellow", status: "未匹配" });
    }
  }
  if (aiResult.source && aiResult.source !== "disabled" && aiResult.source !== "error") {
    items.unshift({ label: `AI 脱敏字段映射已参与（仅传字段名，${aiResult.source === "cache" ? "使用缓存" : aiResult.source}）`, state: "green", status: "AI匹配" });
  } else if (aiResult.error) {
    items.unshift({ label: `AI 字段匹配不可用：${aiResult.error}`, state: "yellow", status: "未匹配" });
  }
  return { items, pendingReview, diagnostics };
}

function frameElements() {
  if (window.top !== window) return [];
  return queryAllDeep(document, "iframe,frame")
    .filter(frame => isVisible(frame) && frame.contentWindow);
}

async function requestFrameResults(type, payload = {}) {
  const frames = frameElements();
  if (!frames.length) return [];
  const id = `jianfill-${Date.now()}-${Math.random().toString(16).slice(2)}`;
  const results = [];
  const handler = event => {
    const data = event.data || {};
    if (data.source === "jianfill-frame-result" && data.id === id) {
      results.push(data.result);
    }
  };
  window.addEventListener("message", handler);
  frames.forEach(frame => {
    try {
      frame.contentWindow.postMessage({ source: "jianfill-frame-request", id, type, payload }, "*");
    } catch {}
  });
  await sleep(900);
  window.removeEventListener("message", handler);
  return results.filter(Boolean);
}

function mergeScanResults(current, frameResults) {
  return frameResults.reduce((summary, result) => ({
    count: summary.count + (result.count || 0),
    total: summary.total + (result.total || 0),
    aiMatched: summary.aiMatched + (result.aiMatched || 0),
    aiSource: summary.aiSource || result.aiSource || "",
    aiError: summary.aiError || result.aiError || "",
    educationPlan: summary.educationPlan?.detectedHints?.length
      ? summary.educationPlan
      : (result.educationPlan?.detectedHints?.length ? result.educationPlan : summary.educationPlan),
    previewFields: [...(summary.previewFields || []), ...(result.previewFields || [])].slice(0, 120),
    diagnostics: [...(summary.diagnostics || []), ...(result.diagnostics || [])].slice(0, 120),
    canUndo: Boolean(summary.canUndo || result.canUndo)
  }), { ...current });
}

function isRequiredControl(element) {
  if (!element) return false;
  if (element.required || element.getAttribute?.("aria-required") === "true" || element.getAttribute?.("aria-invalid") === "true") {
    return true;
  }
  const wrap = element.closest?.(".ant-form-item,.el-form-item,.form-item,.atsx-form-item,[class*='form-item'],[class*='FormItem'],[class*='field-item'],[class*='FieldItem']") || element.parentElement?.parentElement;
  if (!wrap || controls(wrap).length > 4) return false;
  if (wrap.querySelector?.(".ant-form-item-required,.is-required,.ant-form-explain,.el-form-item__error,[class*='error-tip'],[class*='errorTip'],[class*='required']")) {
    const errNode = wrap.querySelector?.(".ant-form-explain,.el-form-item__error,[class*='error-tip'],[class*='errorTip'],[class*='err-msg'],[class*='errorMsg']");
    if (errNode && isVisible(errNode) && /必填|不能为空|请填写|请输入|请选择/.test(errNode.textContent || "")) return true;
    const reqStar = wrap.querySelector?.(".ant-form-item-required,.is-required,[class*='required']");
    if (reqStar && isVisible(reqStar)) return true;
  }
  const txt = String(wrap.innerText || "").slice(0, 120);
  return /[＊*]/.test(txt) || /必填项未填写|不能为空|此项为必填/.test(txt);
}

function hasVisibleValidationError(element) {
  if (!element) return false;
  if (element.getAttribute?.("aria-invalid") === "true") return true;
  const wrap = element.closest?.(".ant-form-item,.el-form-item,.form-item,.atsx-form-item,[class*='form-item'],[class*='FormItem'],[class*='field-item'],[class*='FieldItem']") || element.parentElement?.parentElement;
  if (!wrap || controls(wrap).length > 4) return false;
  return /必填项未填写|不能为空|此项为必填|格式不正确|格式有误/.test(String(wrap.innerText || "").slice(0, 160));
}

function inferRepeatOwnerType(element, sectionRoots = null, rawLabel = "") {
  if (sectionRoots) {
    for (const [secType, root] of Object.entries(sectionRoots)) {
      if (root && root.contains(element)) return secType;
    }
  }
  const headingHint = `${nearestHeadingFor(element)} ${rawLabel}`;
  if (/获奖|奖项|荣誉/.test(headingHint)) return "awards";
  if (/论文|发表|期刊/.test(headingHint)) return "papers";
  if (/证书|资格/.test(headingHint)) return "certificates";
  let node = element.parentElement;
  for (let depth = 0; depth < 10 && node && node !== document.body; depth += 1, node = node.parentElement) {
    const ctrs = controls(node);
    if (ctrs.length < 3 || ctrs.length > 24) continue;
    for (const c of ctrs) {
      if (c === element || splitYearMonthMarker(c)) continue;
      const m = matchRepeatControl(c);
      if (m && m.confidence >= 80 && m.key && m.key.includes(".") && !m.key.startsWith("record.")) {
        return m.key.split(".")[0];
      }
    }
  }
  return "";
}

function recordHasValueForField(secType, fieldKey, record) {
  if (!record || !fieldKey) return true;
  if (record[fieldKey] != null && String(record[fieldKey]).trim() !== "") return true;
  if (secType === "work" && (fieldKey === "type" || fieldKey === "hasWitness")) return true;
  if (secType === "family" && fieldKey === "isEmergencyContact") return true;
  if (secType === "awards" && fieldKey === "description" && record.name) return true;
  if ((secType === "projects" || secType === "work") && ["description", "content", "duty", "result"].includes(fieldKey)) {
    return Boolean(recordDescription(record));
  }
  return false;
}

function auditUnfilledAfterFill(store, profile, data, customFields, settings, existingDiagnostics, repeatedHandled = null, sectionFilledCounts = null, repeatedMeta = null) {
  const reportedUids = new Set(existingDiagnostics.map(d => d.uid).filter(Boolean));
  const reportedEmptySections = new Set();
  const extra = [];
  const allTargets = fieldTargets();
  const controlRecordMap = repeatedMeta?.controlRecordMap || null;
  const sectionRoots = repeatedMeta?.sectionRoots || null;
  const isAllRecordsFilled = secType => {
    const meta = sectionFilledCounts?.[secType];
    return Boolean(meta && meta.filled >= meta.target && meta.target > 0);
  };

  for (const el of allTargets) {
    if (extra.length >= 60) break;
    if (el instanceof HTMLInputElement && (el.type === "file" || el.type === "checkbox" || el.type === "radio")) continue;
    if (isBlacklistedControl(el)) continue;
    if (!isBlankControl(el)) continue;

    const uid = assignFieldUid(el);
    const wrap = selectWrapperFor(el);
    const wrapUid = wrap ? assignFieldUid(wrap) : "";
    if (reportedUids.has(uid) || (wrapUid && reportedUids.has(wrapUid))) continue;

    const rawLabel = (labelOf(el) || "").trim().slice(0, 60);
    if (BLACKLIST_CONTROL_RE.test(rawLabel)) continue;
    const required = isRequiredControl(el);
    const hasRedErr = hasVisibleValidationError(el);
    const dom = buildControlDomSnapshot(el);
    const stdMatch = matchControl(el, customFields);
    const repMatch = matchRepeatControl(el);

    const inRepeatedBlock = Boolean(repeatedHandled?.has(el) || (wrap && repeatedHandled?.has(wrap)));
    if (!inRepeatedBlock && stdMatch && stdMatch.confidence >= 72) {
      const val = normalizeBaseFieldValue(stdMatch.key, mappedValue(stdMatch.key, data, customFields, settings));
      if (!hasMappedValue(val)) {
        reportedUids.add(uid);
        markControlVisual(el, required || hasRedErr ? "error" : "pending");
        extra.push({
          uid,
          severity: (required || hasRedErr) ? "error" : "warning",
          code: "PROFILE_VALUE_MISSING",
          key: stdMatch.key,
          confidence: stdMatch.confidence,
          title: `资料库缺值${required || hasRedErr ? "（必填）" : ""}：${stdMatch.label}`,
          reason: `网页字段「${rawLabel || stdMatch.label}」目前仍为空，你的本地资料库尚未填写该项（请在管理台补充）`,
          dom
        });
      } else {
        reportedUids.add(uid);
        markControlVisual(el, "error");
        extra.push({
          uid,
          severity: "error",
          code: "CONTROL_STILL_EMPTY",
          key: stdMatch.key,
          confidence: stdMatch.confidence,
          title: `填后仍为空：${stdMatch.label}`,
          reason: `本地资料库已有「${stdMatch.label}」，但填完后该控件仍为空（可能为自定义组件重置或拦截，点此卡片可定位或复制诊断给 AI）`,
          dom
        });
      }
      continue;
    }

    if (repMatch && repMatch.confidence >= 80 && repMatch.key && repMatch.key.includes(".")) {
      const [secType] = repMatch.key.split(".");
      const assigned = controlRecordMap?.get(el) || (wrap ? controlRecordMap?.get(wrap) : null);
      if (secType === "record") {
        if (!assigned) {
          const ownerType = inferRepeatOwnerType(el, sectionRoots, rawLabel);
          if (ownerType && isAllRecordsFilled(ownerType)) {
            continue;
          }
        } else {
          const ym = splitYearMonthMarker(el);
          const isSingleDateSec = ["awards", "certificates", "papers"].includes(assigned.type) ||
            /获奖时间|奖励时间|获得时间|取得时间|发表时间/.test(`${dom.nearestHeading || ""} ${rawLabel}`);
          if (isSingleDateSec) {
            const parsed = splitDate(assigned.record?.date || assigned.record?.end || assigned.record?.start || "");
            const missingPart = ym === "year" ? !parsed.year : ym === "month" ? !parsed.month : (!parsed.year && !parsed.month);
            if (missingPart) {
              if (required || hasRedErr) {
                reportedUids.add(uid);
                markControlVisual(el, "pending");
                extra.push({
                  uid,
                  severity: "warning",
                  code: "PROFILE_VALUE_MISSING",
                  key: `${assigned.type}.date`,
                  title: `资料库缺日期：${rawLabel || repMatch.label}`,
                  reason: `你的本地记录尚未填写该项${ym === "month" ? "月份" : "日期"}，已跳过未盲填`,
                  dom
                });
              }
              continue;
            }
          } else {
            const hasStart = Boolean(String(assigned.record?.start || "").trim());
            const hasEnd = Boolean(String(assigned.record?.end || "").trim());
            if (!hasStart && !hasEnd) continue;
          }
        }
        reportedUids.add(uid);
        markControlVisual(el, "error");
        extra.push({
          uid,
          severity: "error",
          code: "REPEAT_DATE_UNFILLED",
          key: repMatch.key,
          title: `起止日期未写入：${rawLabel || repMatch.label}`,
          reason: `已识别为重复经历日期控件（${repMatch.label}），但面板未能成功写入（请确认资料库已填起止年月或复制诊断给 AI）`,
          dom
        });
        continue;
      }
      const def = REPEAT_DEFS.find(d => d.type === secType);
      const records = secType === "work" ? (profile?.work || []) : (store[secType] || []);
      if (def && !records.length) {
        if (!reportedEmptySections.has(secType)) {
          reportedEmptySections.add(secType);
          reportedUids.add(uid);
          markControlVisual(el, required || hasRedErr ? "error" : "pending");
          extra.push({
            uid,
            severity: (required || hasRedErr) ? "error" : "warning",
            code: "REPEAT_DATA_MISSING",
            key: secType,
            title: `资料库暂无「${def.titles[0]}」记录`,
            reason: `网页存在「${def.titles[0]}」模块，但你的本地资料库该模块为空，请按需在管理台补充`,
            dom
          });
        }
        continue;
      }
      if (def && records.length) {
        const [, fieldKey] = repMatch.key.split(".");
        const allRecordsFilled = isAllRecordsFilled(secType);
        // 若该模块已把用户全部记录都填入，且当前控件不在任何已分配记录卡内，属于网页多出的冗余空卡/未用兄弟模块（如同时有工作经历与实习经历），不再误报红错
        if (allRecordsFilled && !assigned) {
          continue;
        }
        if (allRecordsFilled && !required && !hasRedErr) {
          continue;
        }
        const hasFieldVal = assigned
          ? recordHasValueForField(secType, fieldKey, assigned.record)
          : (!fieldKey || records.some(r => recordHasValueForField(secType, fieldKey, r)));
        if (!hasFieldVal) {
          if (required || hasRedErr) {
            reportedUids.add(uid);
            markControlVisual(el, "error");
            extra.push({
              uid,
              severity: "error",
              code: "PROFILE_VALUE_MISSING",
              key: repMatch.key,
              title: `资料库缺值（必填）：${def.titles[0]}·${repMatch.label}`,
              reason: `你的本地「${def.titles[0]}」记录中尚未填写「${repMatch.label}」，请按需在管理台补充`,
              dom
            });
          }
          continue;
        }
        reportedUids.add(uid);
        markControlVisual(el, "error");
        extra.push({
          uid,
          severity: "error",
          code: "REPEAT_FIELD_UNFILLED",
          key: repMatch.key,
          title: `${def.titles[0]}·${repMatch.label} 填后仍为空`,
          reason: `本地资料库有 ${records.length} 条「${def.titles[0]}」记录，但网页该控件未能写入（可复制脱敏诊断给 AI 适配）`,
          dom
        });
        continue;
      }
    }

    // 其余未识别但仍为空的可见控件（含推荐码等可选框，仅必填或含明确标签的给出提示）
    if (required || hasRedErr) {
      reportedUids.add(uid);
      markControlVisual(el, "error");
      const diag = diagnoseUnmatchedControl(el, customFields);
      diag.severity = "error";
      diag.code = hasRedErr ? "REQUIRED_FIELD_EMPTY" : diag.code;
      diag.title = `必填项未填写：${rawLabel || dom.placeholder || "未命名字段"}`;
      extra.push(diag);
    }
  }
  return extra;
}

async function scanCurrentFrame(options = {}) {
  const store = await chrome.storage.local.get([
    "personal", "education", "family", "projects", "skills", "languages", "awards", "papers", "certificates", "portfolio", "hobbies", "profiles",
    "activeProfileId", "settings", "customFields", "otaRules"
  ]);
  applyOtaRules(store.otaRules);
  const profile = (store.profiles || []).find(item => item.id === store.activeProfileId) || store.profiles?.[0];
  const data = flattened(store.personal || {}, store.education || [], profile, store.skills || [], store.languages || [], store.hobbies || "", store.awards || [], store.certificates || []);
  const allControls = fieldTargets();
  const eduDef = REPEAT_DEFS.find(d => d.type === "education");
  const eduRoot = eduDef ? sectionForDefinition(eduDef) : null;
  const educationPlan = resolveEducationPlan(
    store.education || [],
    options.educationPolicy || store.settings?.educationPolicy,
    eduRoot
  );
  const aiResult = options.skipAi
    ? { mappings: new Map(), source: "disabled", error: "" }
    : await requestAiMappings(allControls, data, store.customFields || [], store.settings || {});
  const strictMode = (options.strictMode ?? store.settings?.strictMode) !== false;
  const minLocal = strictMode ? 80 : 72;
  const previewFields = [];
  const diagnostics = [];
  let matchedCount = 0;

  const reportedScanSections = new Set();
  allControls.forEach((control, index) => {
    const uid = assignFieldUid(control);
    const ruleMatch = matchControl(control, store.customFields || []);
    const repeatMatch = matchRepeatControl(control);
    const aiMatch = aiResult.mappings.get(`field-${index}`);
    const pageLabel = (labelOf(control) || "").trim().slice(0, 48) || control.getAttribute?.("placeholder") || "未命名控件";
    const best = ruleMatch || repeatMatch;
    const isMatched = Boolean(
      (best && best.confidence >= minLocal) ||
      (aiMatch && aiMatch.confidence * 100 >= (strictMode ? 76 : 65))
    );
    if (isMatched) {
      matchedCount += 1;
      if (diagnostics.length < 80 && !(control instanceof HTMLInputElement && control.type === "file") && isBlankControl(control)) {
        const hasRedErr = hasVisibleValidationError(control);
        const required = isRequiredControl(control);
        if (ruleMatch && ruleMatch.confidence >= minLocal) {
          const val = normalizeBaseFieldValue(ruleMatch.key, mappedValue(ruleMatch.key, data, store.customFields || [], store.settings || {}));
          if (!hasMappedValue(val)) {
            diagnostics.push({
              uid,
              severity: (required || hasRedErr) ? "error" : "warning",
              code: "PROFILE_VALUE_MISSING",
              key: ruleMatch.key,
              confidence: ruleMatch.confidence,
              title: `资料库缺值${required || hasRedErr ? "（必填）" : ""}：${ruleMatch.label}`,
              reason: `已识别为「${ruleMatch.label}」，但本地资料库尚未填写该项`,
              dom: buildControlDomSnapshot(control)
            });
          } else if (hasRedErr) {
            diagnostics.push({
              uid,
              severity: "error",
              code: "PAGE_VALIDATION_ERROR",
              key: ruleMatch.key,
              confidence: ruleMatch.confidence,
              title: `页面校验报错：${ruleMatch.label}`,
              reason: `网页提示该必填项未填写，点击可高亮定位并点击填写重试`,
              dom: buildControlDomSnapshot(control)
            });
          }
        } else if (repeatMatch?.key?.includes(".")) {
          const [secType] = repeatMatch.key.split(".");
          const def = REPEAT_DEFS.find(d => d.type === secType);
          const records = secType === "work" ? (profile?.work || []) : (store[secType] || []);
          if (def && !records.length && !reportedScanSections.has(secType)) {
            reportedScanSections.add(secType);
            diagnostics.push({
              uid,
              severity: (required || hasRedErr) ? "error" : "warning",
              code: "REPEAT_DATA_MISSING",
              key: secType,
              title: `资料库暂无「${def.titles[0]}」记录`,
              reason: `网页存在「${def.titles[0]}」模块，当前本地资料库该项为空`,
              dom: buildControlDomSnapshot(control)
            });
          }
        }
      }
    } else if (isBlankControl(control) && !(control instanceof HTMLInputElement && control.type === "file") && !BLACKLIST_CONTROL_RE.test(pageLabel) && diagnostics.length < 80) {
      if (best && best.confidence >= 58) {
        diagnostics.push({
          uid,
          severity: "warning",
          code: "LOW_CONFIDENCE_GUARD",
          key: best.key,
          confidence: best.confidence,
          title: `低置信候选：${pageLabel}`,
          reason: `仅命中「${best.label}」(${best.confidence}% < 阈值 ${minLocal}%)`,
          dom: buildControlDomSnapshot(control)
        });
      } else {
        diagnostics.push(diagnoseUnmatchedControl(control, store.customFields || []));
      }
    }
    if (previewFields.length < 80) {
      const confidence = best ? best.confidence : (aiMatch ? Math.round(aiMatch.confidence * 100) : 0);
      previewFields.push({
        uid,
        pageLabel,
        matchedLabel: best?.label || aiMatch?.targetKey || "",
        confidence,
        filled: !isBlankControl(control),
        state: isMatched ? "green" : (confidence >= 58 ? "yellow" : "gray"),
        status: isMatched ? "可自动填" : (confidence >= 58 ? "低置信拦截" : "未识别")
      });
    }
  });

  return {
    count: matchedCount,
    total: allControls.length,
    aiMatched: aiResult.mappings.size,
    aiSource: aiResult.source,
    aiError: aiResult.error,
    educationPlan,
    previewFields,
    diagnostics,
    canUndo: lastFillSnapshots.length > 0
  };
}

async function scanForm(options = {}) {
  const current = await scanCurrentFrame(options);
  const frameResults = await requestFrameResults("SCAN_FORM", options);
  return mergeScanResults(current, frameResults);
}

async function fillCurrentFrame(mode = "supplement", options = {}) {
  const jobId = options.jobId || "";
  reportBgProgress(jobId, 12, "读取本地简历资料");
  const store = await chrome.storage.local.get([
    "personal", "education", "family", "projects", "languages", "skills", "awards", "papers", "certificates", "portfolio", "hobbies",
    "profiles", "activeProfileId", "settings", "customFields", "otaRules"
  ]);
  applyOtaRules(store.otaRules);
  const profile = (store.profiles || []).find(item => item.id === store.activeProfileId) || store.profiles?.[0];
  const data = flattened(store.personal || {}, store.education || [], profile, store.skills || [], store.languages || [], store.hobbies || "", store.awards || [], store.certificates || []);
  const overwrite = mode === "full";
  const settings = {
    ...(store.settings || {}),
    overwrite,
    strictMode: options.strictMode ?? store.settings?.strictMode ?? true,
    // 补充填写永不上传简历；覆盖填写需显式开启附件开关。
    uploadResume: mode === "full" && options.uploadResume === true
  };
  if (window.top === window) {
    lastFillSnapshots = [];
    clearAllVisualMarkers();
  }
  reportBgProgress(jobId, 32, "填写教育/实习/家庭等重复模块");
  const repeated = await fillRepeatedSections(store, profile, overwrite, options);
  reportBgProgress(jobId, 58, "扫描并匹配基础表单字段");
  const targets = fieldTargets().filter(element => !repeated.handled.has(element));
  const aiResult = await requestAiMappings(targets, data, store.customFields || [], settings);
  reportBgProgress(jobId, 82, "执行防乱填门控与安全写入");
  const baseResult = await fillBaseFields(data, store.customFields || [], settings, repeated.handled, targets, aiResult);
  const items = [
    ...repeated.items,
    ...baseResult.items
  ];
  const diagnostics = [
    ...(repeated.diagnostics || []),
    ...(baseResult.diagnostics || [])
  ];
  await sleep(180);
  const residualDiags = auditUnfilledAfterFill(store, profile, data, store.customFields || [], settings, diagnostics, repeated.handled, repeated.sectionFilledCounts, repeated);
  if (residualDiags.length) diagnostics.push(...residualDiags);
  if (!items.length) {
    items.push({
      label: "未识别到可填写字段，请确认页面表单已展开",
      state: "yellow",
      status: "未匹配"
    });
  }
  reportBgProgress(jobId, 100, "填写完成");
  return {
    items,
    pendingReview: baseResult.pendingReview || [],
    diagnostics,
    educationPlan: repeated.educationPlan,
    canUndo: lastFillSnapshots.length > 0,
    profile: profile?.name,
    mode
  };
}

async function fillForm(mode = "supplement", options = {}) {
  const current = await fillCurrentFrame(mode, options);
  const frameResults = await requestFrameResults("FILL_FORM", { mode, options });
  const frameItems = frameResults.flatMap(result => result.items || []);
  const framePending = frameResults.flatMap(result => result.pendingReview || []);
  const frameDiags = frameResults.flatMap(result => result.diagnostics || []);
  if (!frameItems.length && !framePending.length && !frameDiags.length) return current;
  const currentItems = current.items.filter(item => !/未识别到可填写字段/.test(item.label || ""));
  return {
    ...current,
    items: [...currentItems, ...frameItems],
    pendingReview: [...(current.pendingReview || []), ...framePending],
    diagnostics: [...(current.diagnostics || []), ...frameDiags],
    frameCount: frameResults.length
  };
}

window.addEventListener("message", event => {
  const data = event.data || {};
  if (data.source !== "jianfill-frame-request") return;
  (async () => {
    let result;
    if (data.type === "SCAN_FORM") result = await scanCurrentFrame(data.payload || {});
    else if (data.type === "UNDO_LAST_FILL") result = undoLastFill();
    else if (data.type === "CLEAR_MARKERS") { clearAllVisualMarkers(); result = { ok: true }; }
    else result = await fillCurrentFrame(data.payload?.mode, data.payload?.options);
    event.source?.postMessage({ source: "jianfill-frame-result", id: data.id, result }, "*");
  })().catch(error => {
    event.source?.postMessage({
      source: "jianfill-frame-result",
      id: data.id,
      result: { error: error.message || "iframe 适配失败", items: [] }
    }, "*");
  });
});

chrome.runtime.onMessage.addListener((message, sender, reply) => {
  (async () => {
    if (message.type === "SCAN_FORM") {
      reply(await scanForm({
        educationPolicy: message.educationPolicy,
        strictMode: message.strictMode,
        skipAi: message.skipAi
      }));
    } else if (message.type === "FILL_FORM") {
      reply(await fillForm(message.mode, {
        uploadResume: message.uploadResume,
        educationPolicy: message.educationPolicy,
        strictMode: message.strictMode,
        fillFamily: message.fillFamily,
        jobId: message.jobId
      }));
    } else if (message.type === "HIGHLIGHT_FIELD") {
      reply(highlightControlByUid(message.uid));
    } else if (message.type === "FILL_SINGLE_FIELD") {
      const el = jfElementRegistry.get(message.uid);
      if (!el || !el.isConnected) {
        reply({ ok: false, error: "页面元素已失效，请重新扫描" });
      } else {
        const status = await fillControl(el, message.value, true);
        reply({ ok: status === "filled", status, canUndo: lastFillSnapshots.length > 0 });
      }
    } else if (message.type === "UNDO_LAST_FILL") {
      const own = undoLastFill();
      await requestFrameResults("UNDO_LAST_FILL");
      reply(own);
    } else if (message.type === "CLEAR_MARKERS") {
      clearAllVisualMarkers();
      await requestFrameResults("CLEAR_MARKERS");
      reply({ ok: true });
    } else if (message.type === "FILL_FOCUSED_CONTROL") {
      const target = (document.activeElement && document.activeElement !== document.body && document.activeElement !== document.documentElement)
        ? document.activeElement
        : lastFocusedEditable;
      if (!target || !target.isConnected) {
        reply({ ok: false, error: "请先点击网页中要填入的输入框" });
      } else {
        const status = await fillControl(target, message.value, true);
        if (status !== "filled") {
          forceNativeValue(target, String(message.value ?? ""));
          markControlVisual(target, "filled");
        }
        reply({ ok: true, label: (labelOf(target) || "").slice(0, 30) });
      }
    } else if (message.type === "GET_FOCUSED_INFO") {
      const target = (document.activeElement && document.activeElement !== document.body && document.activeElement !== document.documentElement)
        ? document.activeElement
        : lastFocusedEditable;
      if (!target || !target.isConnected) {
        reply({ focused: false, label: "" });
      } else {
        reply({ focused: true, label: (labelOf(target) || target.placeholder || target.tagName).trim().slice(0, 36) });
      }
    }
  })().catch(error => {
    console.error("[简填 Pro]", error);
    reply({ error: error.message || "页面适配失败" });
  });
  return true;
});

if (location.hostname === "127.0.0.1" || location.hostname === "localhost") {
  window.__jianfillTest = { scanCurrentFrame, fillCurrentFrame };
}
