/**
 * GDY Surface Protection Lab —— 保护膜行业知识与应用数据栏目内容层。
 *
 * 约定（与 src/data/guides.ts 一致）：
 *  - zh / en 两套完整文案，其余 5 个语种回落英文；
 *  - 只写「口径、方法、字段、数据源」，不写虚构试验结论、不写价格、不写客户名称；
 *  - 所有数值型统计由 src/lib/lab.ts 从 content/*.json 实时计算，本文件不硬编码记录数。
 */

export const LAB_VERSION = "1.0";
export const LAB_UPDATED = "2026-12-22";

export interface LabPillar {
  id: string;
  title: string;
  desc: string;
  href: string;
  metric: string;
  metricLabel: string;
}

export interface LabPrinciple {
  title: string;
  desc: string;
}

export interface LabMethod {
  id: string;
  title: string;
  scope: string;
  variables: string;
  steps: string[];
  records: string[];
  criterion: string;
  reference: string;
}

export interface LabField {
  code: string;
  name: string;
  type: string;
  domain: string;
  why: string;
}

export interface LabDataset {
  id: string;
  title: string;
  desc: string;
  fields: string;
  update: string;
  statKey: "models" | "series" | "specFields" | "specRows" | "industries" | "terms" | "news" | "methods" | "fields";
  statSuffix: string;
  href: string;
}

export interface LabRoadmapItem {
  title: string;
  desc: string;
}

export interface LabCopy {
  brand: string;
  langNote: string;
  versionLabel: string;
  updatedLabel: string;
  nav: {
    overview: string;
    methods: string;
    data: string;
    selection: string;
    conditions: string;
    updates: string;
  };
  home: {
    badge: string;
    title: string;
    subtitle: string;
    intro: string;
    pillarsTitle: string;
    pillarsIntro: string;
    principlesTitle: string;
    principlesIntro: string;
    dataTitle: string;
    dataIntro: string;
    roadmapTitle: string;
    roadmapIntro: string;
    roadmapStatus: string;
    roadmapNote: string;
    citationTitle: string;
    citationIntro: string;
    citationFormat: string;
    citationNote: string;
    contributeTitle: string;
    contributeDesc: string;
    contributeButton: string;
  };
  methods: {
    badge: string;
    title: string;
    intro: string;
    labels: {
      scope: string;
      variables: string;
      steps: string;
      records: string;
      criterion: string;
      reference: string;
    };
    tocTitle: string;
  };
  data: {
    badge: string;
    title: string;
    intro: string;
    statsTitle: string;
    statsIntro: string;
    distTitle: string;
    distIntro: string;
    headers: { id: string; name: string };
    statLabels: {
      models: string;
      series: string;
      specFields: string;
      specRows: string;
      industries: string;
      terms: string;
      news: string;
      methods: string;
      fields: string;
    };
  };
  selection: {
    badge: string;
    title: string;
    intro: string;
    filters: string;
    series: string;
    adhesive: string;
    keyword: string;
    all: string;
    reset: string;
    columns: { code: string; name: string; series: string; adhesive: string; peel: string; temp: string; thickness: string };
    empty: string;
    count: string;
    note: string;
  };
  conditions: {
    badge: string;
    title: string;
    intro: string;
    headers: { code: string; name: string; type: string; domain: string; why: string };
    templateTitle: string;
    templateIntro: string;
    templateNote: string;
    copyLabel: string;
  };
  common: {
    breadcrumbHome: string;
    updated: string;
    version: string;
    disclaimerTitle: string;
    disclaimer: string;
    viewDataset: string;
    backToLab: string;
    readMethod: string;
  };
  pillars: LabPillar[];
  principles: LabPrinciple[];
  methodsList: LabMethod[];
  fields: LabField[];
  datasets: LabDataset[];
  roadmap: LabRoadmapItem[];
  meta: Record<string, { title: string; description: string }>;
}

const zh: LabCopy = {
  brand: "GDY Surface Protection Lab",
  langNote: "本栏目以中英文双语发布；其余 5 个语种界面沿用英文数据口径。",
  versionLabel: "公开版本",
  updatedLabel: "最近更新",
  nav: {
    overview: "总览",
    methods: "测试方法",
    data: "应用数据",
    selection: "选型矩阵",
    conditions: "工况字典",
    updates: "每日更新标准",
  },
  home: {
    badge: "行业知识与应用数据 · 公开参考",
    title: "把保护膜选型，变成\n一套可复现的行业公共语言",
    subtitle: "GDY Surface Protection Lab：整理行业案例、材料选型、客户工况和测试方法",
    intro:
      "同一个「不残胶」，十家工厂可能有十种判定方式。我们把 20 年制造与出货中反复用到的口径写下来：字段怎么定义、条件怎么记录、数据怎么引用。同行、经销商、采购与工程人员都可以按同一套编号讨论同一个问题——这是行业标准的起点。",
    pillarsTitle: "四项公开资产",
    pillarsIntro: "栏目由四类可引用的结构化资产组成，每一项都有独立编号与更新节奏。",
    principlesTitle: "我们怎么给行业立口径",
    principlesIntro: "不是宣布标准，而是先把自己的记录方式公开，接受同行校验与勘误。",
    dataTitle: "数据不是装饰：全部来自在产目录与公开知识库",
    dataIntro: "下面的数字由站点数据集实时统计，改一处产品资料，这里随之变化。",
    roadmapTitle: "下一步：从知识资产走向行业服务",
    roadmapIntro: "在具备足够专业能力与市场需求的前提下，探索以下方向。",
    roadmapStatus: "探索中",
    roadmapNote:
      "以上均为规划方向，尚未作为正式收费服务或认证项目对外提供；当前可使用的只有本栏目公开的参考方法、数据字典与选型矩阵。",
    citationTitle: "引用与勘误规范",
    citationIntro: "允许引用、允许用于选型对比，前提是保留编号与版本，且不改写原始数值。",
    citationFormat: "GDY Surface Protection Lab, GDY-SP-<编号>, v1.0 (2026-12-22), www.gdyfilm.com/<语种>/lab",
    citationNote:
      "数据勘误、字段建议、方法条件补充请通过联系页提交；采纳后在本栏目更新版本号与更新说明，旧版本引用仍可按编号追溯。",
    contributeTitle: "有工况想按统一口径描述？",
    contributeDesc: "把被贴材料、制程温度、贴合时长、后加工方式按工况字典发给我们，工程团队按同一套字段回复选型建议与样品方案。",
    contributeButton: "提交工况",
  },
  methods: {
    badge: "GDY-SP-M · 参考方法集",
    title: "测试方法：8 项可复现的记录口径",
    intro:
      "每项方法固定「适用范围 / 条件变量 / 步骤 / 必记字段 / 判定口径 / 参考标准」六段结构。所列公开标准为方法参考，括号中的条件与判定是 GDY 面向自身产品与来料的统一记录规范，不代表国家标准、行业标准或第三方认证结论。",
    labels: {
      scope: "适用范围",
      variables: "条件与变量",
      steps: "操作步骤",
      records: "必记字段",
      criterion: "判定与记录口径",
      reference: "参考标准",
    },
    tocTitle: "方法索引",
  },
  data: {
    badge: "GDY-SP-D · 公开数据集",
    title: "应用数据：看得见口径的数据集清单",
    intro:
      "每个数据集写明记录规模、字段构成、更新节奏与引用方式。数值由站点现有公开数据实时统计，不含客户名称、项目与价格信息。",
    statsTitle: "数据集规模（实时统计）",
    statsIntro: "数字来自 content/products.json、content/industries.json、content/news/*.md 与栏目方法/字典定义。",
    distTitle: "规格字段覆盖度",
    distIntro: "同一字段被多少在产型号记录 —— 反映哪些参数已经具备跨型号可比性，哪些仍需要行业共同补齐。",
    headers: { id: "数据集", name: "说明" },
    statLabels: {
      models: "在产型号",
      series: "产品系列",
      specFields: "规格字段种类",
      specRows: "规格记录行",
      industries: "行业工况",
      terms: "术语定义",
      news: "技术文章",
      methods: "参考方法",
      fields: "工况字段",
    },
  },
  selection: {
    badge: "GDY-SP-S · 选型矩阵",
    title: "按参数筛型号：面向合作伙伴的公开选型参考",
    intro:
      "从在产目录直接读取型号、胶系、剥离力、耐温、厚度与幅宽，不做推荐算法包装、不隐藏条件。筛选结果可点进型号页核对完整规格。",
    filters: "筛选条件",
    series: "产品系列",
    adhesive: "胶系",
    keyword: "型号 / 名称 / 应用关键词",
    all: "全部",
    reset: "重置",
    columns: {
      code: "型号",
      name: "名称",
      series: "系列",
      adhesive: "胶系",
      peel: "剥离力 (g/25mm)",
      temp: "耐温 (°C)",
      thickness: "厚度 (mm)",
    },
    empty: "没有符合条件的型号，试试放宽筛选条件。",
    count: "共 {n} 个型号",
    note: "参数取自公开产品资料的规格字段，选型需结合被贴表面与工艺条件验证；此处为参考工具，不是付费选型服务。",
  },
  conditions: {
    badge: "GDY-SP-F · 工况字段字典",
    title: "客户工况：先统一字段，再谈选型",
    intro:
      "脱敏后的工况按统一字段编码记录。同行按同一张表描述工况，不同批号、不同供应商的结果才有可比性。字段值域取自本站公开产品资料与行业常见工况分类。",
    headers: { code: "字段编号", name: "字段名", type: "类型 / 单位", domain: "值域 / 示例", why: "为什么必须记录" },
    templateTitle: "工况提交模板（脱敏）",
    templateIntro: "复制以下模板填写，客户名称、项目名称一律用脱敏编码代替。",
    templateNote: "工况记录仅用于选型与样品方案沟通，不对外公开具体客户、项目与商务条款。",
    copyLabel: "复制模板",
  },
  common: {
    breadcrumbHome: "首页",
    updated: "更新日期",
    version: "版本",
    disclaimerTitle: "口径声明",
    disclaimer:
      "本栏目是 GDY 公开的内部统一记录口径与产品资料参数，不构成国家标准、行业标准、检测报告或第三方认证结论；引用请注明编号与版本。",
    viewDataset: "查看数据集",
    backToLab: "返回 Lab 总览",
    readMethod: "查看方法",
  },
  pillars: [
    { id: "GDY-SP-C", title: "行业案例", desc: "按 6 大行业整理痛点、被贴材料与推荐结构，案例一律脱敏为工况编号。", href: "/cases", metric: "industries", metricLabel: "个行业工况" },
    { id: "GDY-SP-S", title: "材料选型", desc: "10 个系列、72+ 在产型号的胶系、剥离力、耐温与厚度参数可直接横向比较。", href: "/lab/selection", metric: "models", metricLabel: "个在产型号" },
    { id: "GDY-SP-F", title: "客户工况", desc: "12 个字段定义被贴表面、制程温度、贴合时长与后加工方式，统一描述语言。", href: "/lab/conditions", metric: "fields", metricLabel: "个工况字段" },
    { id: "GDY-SP-M", title: "测试方法", desc: "8 项参考方法固定条件变量与判定口径，让不同批次的记录可以互相对照。", href: "/lab/methods", metric: "methods", metricLabel: "项参考方法" },
  ],
  principles: [
    { title: "先编号，后引用", desc: "方法、字段、数据集各有稳定编号（M / F / D / S / C），讨论时引用编号而不是形容词。" },
    { title: "条件写全，结果才可复现", desc: "剥离力必须同时记录被贴基材、贴合时长、温湿度与剥离速度；只报一个数字不进入数据集。" },
    { title: "参数只取自公开资料", desc: "所有数值来自在产目录规格字段与公开知识库，资料参数与验证条件分开标注，不混写结论。" },
    { title: "全量脱敏", desc: "工况记录只保留材料、工艺与参数维度，客户名称、项目、价格与商务条款不进入公开栏目。" },
    { title: "版本可追溯、勘误公开", desc: "每次口径变更更新版本号与更新日期，旧编号保持可查，接受同行纠错。" },
  ],
  methodsList: [
    {
      id: "GDY-SP-M001",
      title: "180° 剥离强度（粘着力）记录规范",
      scope: "PET / PE / PVC / PP 保护膜与板材、玻璃、金属等被贴表面的粘着力记录。",
      variables: "被贴基材与表面状态；贴合压力与滚压次数；环境 23±2 °C / 50±5 %RH；剥离速度 300 mm/min；贴合后静置 20 min 与 24 h 两档。",
      steps: ["裁取 25 mm 宽试样并按 F01/F02 记录被贴基材", "标准滚压贴合后在恒温恒湿环境静置至规定时长", "沿 180° 方向以固定速度剥离，连续取值并剔除首尾异常段", "同时记录剥离后被贴面状态，转入 M003 判定"],
      records: ["型号 / 批号", "F01 被贴基材", "贴合时长与温湿度", "剥离速度", "剥离强度（g/25mm 或 N/25mm）", "档位（低 / 中 / 高粘）"],
      criterion: "以区间与档位共同记录，不单独报单点值；公开产品资料中的 20–500 g/25mm 为规格区间，选型需按实际工况验证。",
      reference: "参考 GB/T 2792、ASTM D3330 的 180° 剥离方法；条件与判定口径为 GDY 统一记录规范。",
    },
    {
      id: "GDY-SP-M002",
      title: "贴合时长与剥离力增长记录规范",
      scope: "评估长时间贴合、储运与高温制程后剥离力变化、撕除难度与残胶风险。",
      variables: "时间点 1 / 7 / 30 / 90 / 180 天；常温与 F04 制程温度两档；F06 湿度档；F07 后加工是否发生。",
      steps: ["按 M001 制作同批试样并分组", "在约定时间点分别测定剥离强度", "绘制剥离力—时间曲线，标出变化拐点", "把拐点对应的时长写入工况记录"],
      records: ["各时间点剥离强度", "温度变化档", "湿度档", "是否经后加工", "撕除难度定性描述"],
      criterion: "以「起始值 / 拐点时长 / 末期值」三元组记录，避免用「越久越难撕」这类不可复核的表述。",
      reference: "剥离方法参考 GB/T 2792、ASTM D3330；老化条件参考 GB/T 2423.3 恒定湿热思路。",
    },
    {
      id: "GDY-SP-M003",
      title: "残胶与表面转移定性判定",
      scope: "撕除后被贴面残留、雾影、胶转移与印痕的统一分级描述。",
      variables: "观察光源（自然光 / 斜射光）、观察距离、撕除角度与速度、撕除后放置时间、被贴表面材质。",
      steps: ["按 M001 完成撕除并固定观察条件", "目视与斜光观察被贴面", "按等级记录并留存影像", "必要时以指定擦拭方式复核"],
      records: ["等级 0–3", "观察光源与距离", "撕除角度 / 速度", "被贴面材质", "影像编号"],
      criterion: "0 无可见残留；1 轻微雾影可擦除；2 可见残留需清洁；3 明显胶转移。等级为内部定性口径，非第三方评级。",
      reference: "无对应公开分级标准；本项为 GDY 内部判定口径，方法与观察条件完全公开以便复核。",
    },
    {
      id: "GDY-SP-M004",
      title: "透光率与雾度记录规范",
      scope: "光学级、高透类 PET 保护膜与功能薄膜的外观与光学参数记录。",
      variables: "试样状态（贴离型膜 / 撕除后）、厚度、光源类型、测量点数。",
      steps: ["按 F09 记录厚度并清洁试样", "在规定光源下取多点读数", "记录平均值与离散范围", "与型号规格字段比对"],
      records: ["透光率 (%)", "雾度 (%)", "测量点数", "试样状态", "厚度"],
      criterion: "公开产品资料中的 ≥92% 等为规格下限，记录时须注明试样状态与测量点数，不与不同条件下的数值直接比较。",
      reference: "参考 ASTM D1003、GB/T 2410 的透光率 / 雾度测试方法。",
    },
    {
      id: "GDY-SP-M005",
      title: "表面电阻与防静电等级记录规范",
      scope: "防静电保护膜、电子制程用膜的静电耗散性能与适用边界记录。",
      variables: "温湿度、电极配置、施加电压、读数时间、试样调湿时长。",
      steps: ["试样在规定温湿度下调湿", "按电极配置施加电压并定时读数", "按量级归档到防静电 / 静电耗散档", "关联器件敏感度要求"],
      records: ["表面电阻 (Ω)", "温湿度", "施加电压", "读数时间", "器件敏感度要求"],
      criterion: "以量级区间记录；公开资料的 10⁶–10¹¹ Ω 覆盖导电/静电耗散至防静电量级，选型须结合器件规格，不按单一数值判定。",
      reference: "参考 ANSI/ESD S11.11、GB/T 1410 的表面电阻测试思路。",
    },
    {
      id: "GDY-SP-M006",
      title: "耐温与尺寸稳定性记录规范",
      scope: "需经烘烤、激光切割、热成型或高温储运的保护膜适用场景界定。",
      variables: "温度档（60 / 100 / 135–160 / 150–200 °C 等）、保温时长、受力状态、冷却方式、循环次数。",
      steps: ["按 F04 约定温度档放置试样", "保温后恢复至室温测量尺寸与外观", "记录收缩、卷曲、变色与胶层状态", "必要时按 M002 复测剥离力"],
      records: ["温度档与时长", "尺寸变化 (%)", "外观变化", "复测剥离强度", "循环次数"],
      criterion: "耐温值须与保温时长、受力状态同时记录；公开资料的 150–180 °C 一类区间不作为通用保证值。",
      reference: "尺寸变化参考 ASTM D1204 思路，湿热条件参考 GB/T 2423.3。",
    },
    {
      id: "GDY-SP-M007",
      title: "厚度 / 幅宽 / 长度规格记录规范",
      scope: "分切、涂布与出货规格的统一单位与值域记录。",
      variables: "测点位置、测量器具分辨率、是否含离型层、幅宽与卷长公差。",
      steps: ["沿幅宽取多点测量厚度", "记录是否含离型层与胶层", "核对幅宽、卷长与分切公差", "写入型号规格字段"],
      records: ["厚度 (mm 或 μm)", "幅宽 (mm)", "卷长 (m)", "含离型层与否", "公差"],
      criterion: "统一公制单位；公开资料常见值域为厚度 0.02–0.20 mm、幅宽 150–2100 mm、卷长 200–1000 m，规格值以型号页为准。",
      reference: "厚度测量参考 GB/T 6672 塑料薄膜薄片厚度测定思路。",
    },
    {
      id: "GDY-SP-M008",
      title: "工况记录与选型复现规范",
      scope: "把询价、打样、验证全过程按同一套字段留档，供跨批次、跨供应商对比。",
      variables: "GDY-SP-F01–F12 全部字段；脱敏编码规则；版本与勘误记录。",
      steps: ["按字段字典填写工况并分配脱敏编码", "记录候选型号与规格版本", "按 M001–M007 补齐验证条件", "结论与偏差一并归档，更新数据集版本"],
      records: ["脱敏工况编码", "F01–F12 字段值", "候选型号", "方法编号", "结论与偏差", "版本号"],
      criterion: "字段缺失须显式标注「未提供」，不得用默认值填充；任何结论都应能由编号回溯到原始记录。",
      reference: "GDY-SP-F 工况字段字典（本栏目）；脱敏原则参照公司公开信息管理口径。",
    },
  ],
  fields: [
    { code: "GDY-SP-F01", name: "被贴基材", type: "枚举", domain: "不锈钢 / 铝 / 冷轧板 / 玻璃 / 塑料板材 / PCB / ITO / 家电面板", why: "不同表面能与硬度直接决定胶系与粘力档，缺失时剥离力数值无法比较。" },
    { code: "GDY-SP-F02", name: "表面状态", type: "枚举", domain: "镜面 / 拉丝 / 磨砂 / 喷涂 / 覆膜 / HC / Primer / AS 处理", why: "镜面与拉丝面在残胶、印痕与排气要求上差异最大。" },
    { code: "GDY-SP-F03", name: "表面处理", type: "枚举", domain: "电晕 / 底涂 / 未处理 / 未知", why: "影响润湿与胶层转移风险，需与 F01、F02 分开记录。" },
    { code: "GDY-SP-F04", name: "制程温度", type: "数值 · °C", domain: "常温 / 60 / 100 / 135–160 / 150–200（公开资料值域）", why: "决定基材与胶系上限，是耐温类参数的先决条件。" },
    { code: "GDY-SP-F05", name: "贴合时长", type: "数值 · 天", domain: "1 / 7 / 30 / 90 / 180 / 365（含储运在途）", why: "剥离力随时间增长，脱离时长谈「不残胶」没有意义。" },
    { code: "GDY-SP-F06", name: "储运湿度", type: "数值 · %RH", domain: "常规 / 高湿（东南亚海运场景）/ 恒温恒湿", why: "高湿环境影响胶层与纸基、离型层稳定性。" },
    { code: "GDY-SP-F07", name: "后加工方式", type: "多选枚举", domain: "激光切割 / 冲压 / 折弯 / 烘烤 / UV 降粘 / 丝印 / CNC / 仅运输保护", why: "激光与烘烤是对保护膜最敏感的两类工况，必须单独标注。" },
    { code: "GDY-SP-F08", name: "目标剥离力", type: "数值 · g/25mm", domain: "20–500（公开规格区间，低 / 中 / 高粘档）", why: "把「粘度合适」变成可传达的数值区间与档位。" },
    { code: "GDY-SP-F09", name: "膜厚", type: "数值 · mm 或 μm", domain: "0.02–0.20 mm（公开资料常见值域）", why: "影响挺度、贴合排气与分切公差。" },
    { code: "GDY-SP-F10", name: "幅宽 / 卷长", type: "数值 · mm / m", domain: "幅宽 150–2100 mm；卷长 200–1000 m（公开资料值域）", why: "决定涂布与分切可行性，也影响报价口径。" },
    { code: "GDY-SP-F11", name: "胶系", type: "枚举", domain: "硅胶 / 亚克力 / PU / 橡胶型 / 无胶静电吸附 / 水性压敏胶", why: "胶系是残胶、排气与耐温差异的主因，优先于品牌型号讨论。" },
    { code: "GDY-SP-F12", name: "储存与撕除要求", type: "多选枚举", domain: "无残胶 / 易撕除 / 可印刷 / 耐 UV / 6–12 个月储存 / 防静电", why: "把最终验收要求前置，避免验证条件与商务要求脱节。" },
  ],
  datasets: [
    { id: "GDY-SP-D01", title: "在产型号规格库", desc: "10 个系列、72+ 在产型号的胶系、剥离力、耐温、厚度、幅宽、颜色等规格字段。", fields: "型号编号 / 系列 / 规格字段 id / 规格值 / 单位 / 应用场景", update: "随产品目录更新", statKey: "models", statSuffix: "个型号", href: "/services" },
    { id: "GDY-SP-D02", title: "行业应用工况库", desc: "6 大行业的痛点、被贴材料与推荐结构，按行业编号组织。", fields: "行业 id / 痛点 / 材料 / 推荐型号 / 多语种标题", update: "随行业方案更新", statKey: "industries", statSuffix: "个行业", href: "/cases" },
    { id: "GDY-SP-D03", title: "术语与定义集", desc: "保护膜选型高频术语的分组定义，供跨语言统一理解。", fields: "分组 / 术语 / 定义", update: "随术语表更新", statKey: "terms", statSuffix: "条术语", href: "/guides/glossary" },
    { id: "GDY-SP-D04", title: "参考方法集", desc: "8 项可复现的记录口径，六段式结构、带稳定编号。", fields: "方法编号 / 适用范围 / 条件变量 / 步骤 / 必记字段 / 判定口径 / 参考标准", update: "随版本 v1.0 起公开", statKey: "methods", statSuffix: "项方法", href: "/lab/methods" },
    { id: "GDY-SP-D05", title: "工况字段字典", desc: "12 个工况字段的类型、值域与记录理由，脱敏提交模板。", fields: "字段编号 / 名称 / 类型 / 值域 / 记录理由", update: "随版本 v1.0 起公开", statKey: "fields", statSuffix: "个字段", href: "/lab/conditions" },
    { id: "GDY-SP-D06", title: "技术文章库", desc: "选型、工艺、区域采购主题的多语种技术文章，每篇独立发布日期。", fields: "slug / 日期 / 分类 / 7 语种标题与正文 / 来源", update: "每日新增", statKey: "news", statSuffix: "篇文章", href: "/news" },
  ],
  roadmap: [
    { title: "付费应用验证服务", desc: "按公开方法编号出具工况验证记录，服务化仍在评估。" },
    { title: "海外经销商技术培训", desc: "把字段字典与测试方法做成经销商可复用的培训材料。" },
    { title: "定制保护膜联合开发", desc: "以统一工况字段为输入，缩短打样—验证的沟通链路。" },
    { title: "企业表面保护方案咨询", desc: "面向多产线、多材料的表面保护整体口径梳理。" },
    { title: "国际品牌 OEM 及 ODM 合作", desc: "以可引用、可追溯的数据口径支撑品牌方审厂与规格对接。" },
    { title: "面向合作伙伴的选型工具", desc: "在公开选型矩阵基础上，逐步增加按工况字段的条件化筛选。" },
  ],
  meta: {
    home: { title: "GDY Surface Protection Lab | 保护膜行业知识与应用数据", description: "光大远公开的保护膜行业知识与应用数据栏目：行业案例、材料选型、客户工况字典与 8 项测试方法参考口径，带稳定编号、版本号与引用规范。" },
    methods: { title: "保护膜测试方法参考口径 | GDY-SP-M", description: "8 项保护膜测试与记录方法：180° 剥离强度、贴合时长、残胶分级、透光率雾度、表面电阻、耐温、尺寸规格与工况复现，条件变量与判定口径全部公开。" },
    data: { title: "保护膜应用数据集与规格字段覆盖度 | GDY-SP-D", description: "公开数据集清单与实时统计：在产型号、产品系列、规格字段覆盖度、行业工况、术语、参考方法与技术文章，全部标明来源与更新节奏。" },
    selection: { title: "保护膜选型矩阵：按系列、胶系与参数筛选型号", description: "从在产目录直接读取的公开选型参考，按产品系列、胶系与关键词筛选型号，展示剥离力、耐温、厚度等规格字段。" },
    conditions: { title: "客户工况字段字典 GDY-SP-F | 保护膜选型统一口径", description: "12 个脱敏工况字段的类型、值域与记录理由，附工况提交模板，让不同批号、不同供应商的选型记录具备可比性。" },
    updates: { title: "每日更新标准 GDY-DU | 保护膜技术内容更新口径", description: "对标 3M、Nitto Denko 技术数据表的 8 条每日更新标准：数值带测试方法、参数表、典型值声明、章节锚点、FAQ、7 语种、版本治理与来源追溯，附真实更新日志。" },
  },
};

const en: LabCopy = {
  brand: "GDY Surface Protection Lab",
  langNote: "Published in Chinese and English; the other five site languages use the English data definitions.",
  versionLabel: "Public version",
  updatedLabel: "Last updated",
  nav: {
    overview: "Overview",
    methods: "Test Methods",
    data: "Application Data",
    selection: "Selection Matrix",
    conditions: "Condition Dictionary",
    updates: "Daily Update Standard",
  },
  home: {
    badge: "Industry Knowledge & Application Data · Open Reference",
    title: "Turning protective film selection into a reproducible industry language",
    subtitle: "GDY Surface Protection Lab: industry cases, material selection, customer conditions and test methods",
    intro:
      "Ask ten factories what \"residue-free\" means and you get ten answers. We are publishing the definitions we use every day in 20+ years of manufacturing and shipping: how fields are defined, how conditions are recorded, how data is cited. Distributors, engineers, buyers and peers can discuss the same problem using the same IDs — that is where an industry standard begins.",
    pillarsTitle: "Four open assets",
    pillarsIntro: "The Lab is built from four citable, structured assets, each with its own IDs and update cadence.",
    principlesTitle: "How we set the reference",
    principlesIntro: "Not declaring a standard — publishing our own record-keeping first, open to peer review and errata.",
    dataTitle: "The data is not decoration: it comes from the live catalogue",
    dataIntro: "Every figure below is computed from the site datasets at build time, so a catalogue change is reflected here.",
    roadmapTitle: "Next: from knowledge assets to industry services",
    roadmapIntro: "Directions to explore once professional capability and market demand are sufficient.",
    roadmapStatus: "Exploring",
    roadmapNote:
      "All items above are roadmap directions, not current paid services or certification programmes. What is available today: the open methods, the field dictionary and the selection matrix.",
    citationTitle: "Citation & errata policy",
    citationIntro: "Citation and comparison are welcome, provided the ID and version are kept and source values are not rewritten.",
    citationFormat: "GDY Surface Protection Lab, GDY-SP-<ID>, v1.0 (2026-12-22), www.gdyfilm.com/<locale>/lab",
    citationNote:
      "Send errata, field proposals and method conditions via the contact page. Accepted changes update the version and change note; older references remain traceable by ID.",
    contributeTitle: "Have a condition to describe in the common format?",
    contributeDesc: "Send substrate, process temperature, dwell time and post-processing using the field dictionary; our engineers reply with selection advice and sample options in the same format.",
    contributeButton: "Submit a condition",
  },
  methods: {
    badge: "GDY-SP-M · Method Set",
    title: "Test methods: 8 reproducible recording definitions",
    intro:
      "Each method has six fixed sections: scope, condition variables, steps, required fields, criterion and reference. Public standards listed are method references; the conditions and criteria in brackets are GDY's unified recording definitions for its own products and incoming materials — not national standards, industry standards or third-party certification conclusions.",
    labels: {
      scope: "Scope",
      variables: "Conditions & variables",
      steps: "Procedure",
      records: "Required fields",
      criterion: "Criterion",
      reference: "Reference standards",
    },
    tocTitle: "Method index",
  },
  data: {
    badge: "GDY-SP-D · Open Datasets",
    title: "Application data: datasets with visible definitions",
    intro:
      "Each dataset states its record count, field structure, update cadence and citation format. Figures are computed from existing public site data; no customer names, projects or pricing appear here.",
    statsTitle: "Dataset scale (live count)",
    statsIntro: "Derived from content/products.json, content/industries.json, content/news/*.md and the Lab method/dictionary definitions.",
    distTitle: "Spec field coverage",
    distIntro: "How many active models record each spec field — showing which parameters are comparable across models and where the industry still needs common definitions.",
    headers: { id: "Dataset", name: "Description" },
    statLabels: {
      models: "Active models",
      series: "Product series",
      specFields: "Spec field types",
      specRows: "Spec records",
      industries: "Industry conditions",
      terms: "Defined terms",
      news: "Technical articles",
      methods: "Reference methods",
      fields: "Condition fields",
    },
  },
  selection: {
    badge: "GDY-SP-S · Selection Matrix",
    title: "Filter models by parameter: an open selection reference for partners",
    intro:
      "Model codes, adhesive systems, peel strength, temperature, thickness and width are read directly from the active catalogue — no recommendation black box, no hidden conditions. Open a model page to verify full specifications.",
    filters: "Filters",
    series: "Product series",
    adhesive: "Adhesive system",
    keyword: "Model / name / application keyword",
    all: "All",
    reset: "Reset",
    columns: {
      code: "Model",
      name: "Name",
      series: "Series",
      adhesive: "Adhesive",
      peel: "Peel (g/25mm)",
      temp: "Temp (°C)",
      thickness: "Thickness (mm)",
    },
    empty: "No models match. Try relaxing the filters.",
    count: "{n} models",
    note: "Values come from published spec fields; selection must be validated against the actual surface and process conditions. This is a reference tool, not a paid selection service.",
  },
  conditions: {
    badge: "GDY-SP-F · Condition Field Dictionary",
    title: "Customer conditions: common fields first, selection second",
    intro:
      "Anonymised conditions are recorded against one field set. When peers describe conditions with the same table, results from different batches and suppliers become comparable. Value ranges come from published product data and common industry condition categories.",
    headers: { code: "Field ID", name: "Field", type: "Type / unit", domain: "Domain / examples", why: "Why it must be recorded" },
    templateTitle: "Condition submission template (anonymised)",
    templateIntro: "Copy the template below; replace customer and project names with anonymised codes.",
    templateNote: "Condition records are used only for selection and sample planning; customer, project and commercial terms are never published.",
    copyLabel: "Copy template",
  },
  common: {
    breadcrumbHome: "Home",
    updated: "Updated",
    version: "Version",
    disclaimerTitle: "Scope statement",
    disclaimer:
      "This Lab publishes GDY's unified internal recording definitions and published product parameters. It is not a national standard, industry standard, test report or third-party certification conclusion; please cite the ID and version when referencing.",
    viewDataset: "View dataset",
    backToLab: "Back to Lab overview",
    readMethod: "View method",
  },
  pillars: [
    { id: "GDY-SP-C", title: "Industry cases", desc: "Pain points, substrates and recommended constructions across 6 industries; every case is anonymised to a condition code.", href: "/cases", metric: "industries", metricLabel: "industry conditions" },
    { id: "GDY-SP-S", title: "Material selection", desc: "10 series and 72+ active models with comparable adhesive, peel, temperature and thickness fields.", href: "/lab/selection", metric: "models", metricLabel: "active models" },
    { id: "GDY-SP-F", title: "Customer conditions", desc: "12 fields define surface, process temperature, dwell time and post-processing in one shared language.", href: "/lab/conditions", metric: "fields", metricLabel: "condition fields" },
    { id: "GDY-SP-M", title: "Test methods", desc: "8 reference methods fix condition variables and criteria so records from different batches can be compared.", href: "/lab/methods", metric: "methods", metricLabel: "reference methods" },
  ],
  principles: [
    { title: "Number it before citing it", desc: "Methods, fields and datasets carry stable IDs (M / F / D / S / C); discuss IDs, not adjectives." },
    { title: "Full conditions make results reproducible", desc: "A peel value must come with substrate, dwell time, temperature/humidity and peel speed; a bare number is not admitted to the dataset." },
    { title: "Parameters only from published sources", desc: "All values come from active catalogue spec fields and the public knowledge base; published parameters and validation conditions are labelled separately." },
    { title: "Fully anonymised", desc: "Condition records keep only materials, process and parameter dimensions — no customer names, projects, pricing or commercial terms." },
    { title: "Traceable versions, public errata", desc: "Every definition change updates the version and change note; old IDs stay resolvable and peer corrections are welcome." },
  ],
  methodsList: [
    {
      id: "GDY-SP-M001",
      title: "180° peel strength (adhesion) recording definition",
      scope: "Adhesion records for PET / PE / PVC / PP protective films on sheet, glass and metal surfaces.",
      variables: "Substrate and surface finish; application pressure and roll passes; 23±2 °C / 50±5 %RH; peel speed 300 mm/min; dwell 20 min and 24 h.",
      steps: ["Cut 25 mm specimens and record substrate per F01/F02", "Apply with standard rolling, then condition to the specified dwell", "Peel at 180° at fixed speed, average the stable segment", "Record the surface after peel and continue with M003"],
      records: ["Model / lot", "F01 substrate", "Dwell and ambient conditions", "Peel speed", "Peel strength (g/25mm or N/25mm)", "Adhesion tier (low / medium / high)"],
      criterion: "Record both range and tier, never a single point alone; the 20–500 g/25mm range in published specs is a specification band, not a guarantee for a specific condition.",
      reference: "Method reference: GB/T 2792, ASTM D3330; conditions and criteria are GDY unified recording definitions.",
    },
    {
      id: "GDY-SP-M002",
      title: "Dwell time and peel growth definition",
      scope: "Peel change, removal difficulty and residue risk after long dwell, storage, shipping or heat exposure.",
      variables: "Time points 1 / 7 / 30 / 90 / 180 days; ambient and F04 process temperature; F06 humidity; whether F07 post-processing occurred.",
      steps: ["Prepare same-lot specimens per M001 and split into groups", "Measure peel strength at each time point", "Plot peel vs time and mark the inflection point", "Write the inflection dwell into the condition record"],
      records: ["Peel at each time point", "Temperature band", "Humidity band", "Post-processing yes/no", "Removal difficulty (qualitative)"],
      criterion: "Record the triple (initial / inflection dwell / final) instead of vague statements such as \"harder to peel over time\".",
      reference: "Peel method per GB/T 2792, ASTM D3330; ageing conditions informed by GB/T 2423.3.",
    },
    {
      id: "GDY-SP-M003",
      title: "Residue and surface transfer assessment",
      scope: "Common grading for residue, haze, adhesive transfer and marks after film removal.",
      variables: "Light source (daylight / oblique), viewing distance, peel angle and speed, time after removal, substrate material.",
      steps: ["Complete removal per M001 under fixed observation conditions", "Inspect under daylight and oblique light", "Record the grade and archive an image", "Recheck with the specified wipe method if needed"],
      records: ["Grade 0–3", "Light source and distance", "Peel angle / speed", "Substrate", "Image ID"],
      criterion: "0 no visible residue; 1 slight haze, wipeable; 2 visible residue requiring cleaning; 3 clear adhesive transfer. An internal qualitative definition, not a third-party rating.",
      reference: "No public grading standard applies; this is a GDY internal criterion with fully published conditions for replication.",
    },
    {
      id: "GDY-SP-M004",
      title: "Transmittance and haze definition",
      scope: "Optical and high-clarity PET protective films and functional films.",
      variables: "Specimen state (with liner / removed), thickness, light source, number of measurement points.",
      steps: ["Record thickness per F09 and clean the specimen", "Take multi-point readings under the specified source", "Record mean and spread", "Compare with the model spec field"],
      records: ["Transmittance (%)", "Haze (%)", "Measurement points", "Specimen state", "Thickness"],
      criterion: "Values such as ≥92% in published specs are lower bounds; always state specimen state and measurement points before comparing across sources.",
      reference: "Method reference: ASTM D1003, GB/T 2410.",
    },
    {
      id: "GDY-SP-M005",
      title: "Surface resistance and antistatic class definition",
      scope: "Static-dissipative performance and application boundaries for antistatic and electronics-process films.",
      variables: "Temperature/humidity, electrode configuration, applied voltage, reading time, conditioning time.",
      steps: ["Condition specimens at specified temperature/humidity", "Apply voltage with the specified electrode setup and read at fixed time", "Classify by order of magnitude", "Link to device sensitivity requirements"],
      records: ["Surface resistance (Ω)", "Temperature/humidity", "Applied voltage", "Reading time", "Device sensitivity"],
      criterion: "Record by order of magnitude; the 10⁶–10¹¹ Ω range in published data spans dissipative to antistatic classes — selection must consider the device specification.",
      reference: "Approach informed by ANSI/ESD S11.11 and GB/T 1410.",
    },
    {
      id: "GDY-SP-M006",
      title: "Temperature and dimensional stability definition",
      scope: "Films exposed to baking, laser cutting, thermoforming or high-temperature shipping.",
      variables: "Temperature bands (60 / 100 / 135–160 / 150–200 °C etc.), dwell, load state, cooling method, cycle count.",
      steps: ["Expose specimens at the F04 temperature band", "Return to room temperature and measure dimensions/appearance", "Record shrinkage, curl, discoloration and adhesive state", "Recheck peel per M002 where relevant"],
      records: ["Temperature band and dwell", "Dimensional change (%)", "Appearance change", "Repeat peel strength", "Cycle count"],
      criterion: "A temperature rating is only meaningful with dwell and load state; bands such as 150–180 °C in published data are not universal guarantees.",
      reference: "Dimensional change informed by ASTM D1204; humid heat informed by GB/T 2423.3.",
    },
    {
      id: "GDY-SP-M007",
      title: "Thickness / width / length spec definition",
      scope: "Common units and value ranges for coating, slitting and shipment specs.",
      variables: "Measurement points, instrument resolution, liner included or not, width and roll length tolerance.",
      steps: ["Measure thickness at multiple points across the width", "State whether liner and adhesive are included", "Verify width, roll length and slitting tolerance", "Write into the model spec fields"],
      records: ["Thickness (mm or μm)", "Width (mm)", "Roll length (m)", "Liner included", "Tolerance"],
      criterion: "Use metric units; published ranges commonly 0.02–0.20 mm thickness, 150–2100 mm width, 200–1000 m roll length — the model page is authoritative.",
      reference: "Thickness measurement informed by GB/T 6672.",
    },
    {
      id: "GDY-SP-M008",
      title: "Condition recording and selection reproducibility",
      scope: "One field set for enquiry, sampling and validation records comparable across batches and suppliers.",
      variables: "All GDY-SP-F01–F12 fields; anonymisation coding; version and errata records.",
      steps: ["Fill the condition fields and assign an anonymised code", "Record candidate models and spec version", "Complete validation conditions per M001–M007", "Archive conclusion and deviation, update dataset version"],
      records: ["Anonymised condition code", "F01–F12 values", "Candidate models", "Method IDs", "Conclusion & deviation", "Version"],
      criterion: "Missing fields must be explicitly marked \"not provided\", never filled with defaults; every conclusion must trace back to source records by ID.",
      reference: "GDY-SP-F condition field dictionary (this Lab); anonymisation follows the company's public information policy.",
    },
  ],
  fields: [
    { code: "GDY-SP-F01", name: "Substrate", type: "Enum", domain: "Stainless steel / aluminium / cold-rolled sheet / glass / plastic sheet / PCB / ITO / appliance panel", why: "Surface energy and hardness drive adhesive system and adhesion tier; without it, peel values cannot be compared." },
    { code: "GDY-SP-F02", name: "Surface finish", type: "Enum", domain: "Mirror / brushed / matte / painted / laminated / HC / Primer / AS treated", why: "Mirror and brushed surfaces differ most on residue, marking and air-release requirements." },
    { code: "GDY-SP-F03", name: "Surface treatment", type: "Enum", domain: "Corona / primed / untreated / unknown", why: "Affects wetting and adhesive transfer risk; recorded separately from F01 and F02." },
    { code: "GDY-SP-F04", name: "Process temperature", type: "Number · °C", domain: "Ambient / 60 / 100 / 135–160 / 150–200 (published ranges)", why: "Sets the upper bound for substrate and adhesive system." },
    { code: "GDY-SP-F05", name: "Dwell time", type: "Number · days", domain: "1 / 7 / 30 / 90 / 180 / 365 (incl. transit)", why: "Peel grows over time; \"residue-free\" is meaningless without dwell." },
    { code: "GDY-SP-F06", name: "Storage humidity", type: "Number · %RH", domain: "Normal / high humidity (SEA sea freight) / controlled", why: "Humidity affects adhesive, paper-based and release-liner stability." },
    { code: "GDY-SP-F07", name: "Post-processing", type: "Multi-enum", domain: "Laser cutting / stamping / bending / baking / UV release / silk screen / CNC / transit protection only", why: "Laser and baking are the two most film-sensitive processes and must be flagged." },
    { code: "GDY-SP-F08", name: "Target peel strength", type: "Number · g/25mm", domain: "20–500 (published spec band; low / medium / high tiers)", why: "Turns \"right tack\" into a transmittable numeric range and tier." },
    { code: "GDY-SP-F09", name: "Film thickness", type: "Number · mm or μm", domain: "0.02–0.20 mm (common published range)", why: "Affects stiffness, air release and slitting tolerance." },
    { code: "GDY-SP-F10", name: "Width / roll length", type: "Number · mm / m", domain: "Width 150–2100 mm; length 200–1000 m (published ranges)", why: "Determines coating and slitting feasibility." },
    { code: "GDY-SP-F11", name: "Adhesive system", type: "Enum", domain: "Silicone / acrylic / PU / rubber-type / adhesive-free static cling / water-based PSA", why: "Main driver of residue, air release and temperature behaviour; discuss before brand or model." },
    { code: "GDY-SP-F12", name: "Storage & removal requirements", type: "Multi-enum", domain: "Residue-free / easy peel / printable / UV resistant / 6–12 month storage / antistatic", why: "Puts acceptance criteria up front so validation and commercial requirements stay aligned." },
  ],
  datasets: [
    { id: "GDY-SP-D01", title: "Active model specification library", desc: "10 series and 72+ active models with adhesive, peel, temperature, thickness, width and colour spec fields.", fields: "Model code / series / spec field id / value / unit / applications", update: "With catalogue updates", statKey: "models", statSuffix: "models", href: "/services" },
    { id: "GDY-SP-D02", title: "Industry condition library", desc: "Pain points, substrates and recommended constructions across 6 industries, keyed by industry id.", fields: "Industry id / pain points / materials / recommended models / localised titles", update: "With solution updates", statKey: "industries", statSuffix: "industries", href: "/cases" },
    { id: "GDY-SP-D03", title: "Terms & definitions", desc: "Grouped definitions of high-frequency protective film terms for shared understanding across languages.", fields: "Group / term / definition", update: "With the glossary", statKey: "terms", statSuffix: "terms", href: "/guides/glossary" },
    { id: "GDY-SP-D04", title: "Reference method set", desc: "8 reproducible recording definitions in a six-section structure with stable IDs.", fields: "Method id / scope / conditions / steps / fields / criterion / references", update: "Since public version v1.0", statKey: "methods", statSuffix: "methods", href: "/lab/methods" },
    { id: "GDY-SP-D05", title: "Condition field dictionary", desc: "12 fields with type, domain and rationale, plus an anonymised submission template.", fields: "Field id / name / type / domain / rationale", update: "Since public version v1.0", statKey: "fields", statSuffix: "fields", href: "/lab/conditions" },
    { id: "GDY-SP-D06", title: "Technical article library", desc: "Multilingual articles on selection, processes and regional sourcing, each with its own publication date.", fields: "slug / date / category / 7-language title & body / source", update: "Daily", statKey: "news", statSuffix: "articles", href: "/news" },
  ],
  roadmap: [
    { title: "Paid application validation service", desc: "Condition validation records issued against published method IDs; servitisation still under evaluation." },
    { title: "Overseas distributor technical training", desc: "Turn the field dictionary and methods into reusable distributor training material." },
    { title: "Joint development of custom films", desc: "Use one condition field set as input to shorten the sampling–validation loop." },
    { title: "Enterprise surface protection consulting", desc: "A unified definition across multiple lines and materials." },
    { title: "OEM & ODM cooperation with international brands", desc: "Citable, traceable data definitions to support brand audits and spec alignment." },
    { title: "Partner-facing selection tool", desc: "Evolve the public selection matrix toward condition-driven filtering." },
  ],
  meta: {
    home: { title: "GDY Surface Protection Lab | Protective Film Industry Knowledge & Application Data", description: "GDY's open industry knowledge and application data hub: cases, material selection, condition dictionary and 8 reference test methods with stable IDs, versioning and a citation policy." },
    methods: { title: "Protective Film Test Method Definitions | GDY-SP-M", description: "8 open recording definitions: 180° peel, dwell time, residue grading, transmittance & haze, surface resistance, temperature, dimensions and condition reproducibility." },
    data: { title: "Application Datasets & Spec Field Coverage | GDY-SP-D", description: "Open dataset catalogue with live counts: active models, series, spec field coverage, industries, terms, methods and technical articles, each with source and update cadence." },
    selection: { title: "Protective Film Selection Matrix: Filter by Series, Adhesive & Specs", description: "An open selection reference reading directly from the active catalogue, showing peel, temperature, thickness and other published spec fields." },
    conditions: { title: "Customer Condition Field Dictionary GDY-SP-F | Common Definitions", description: "12 anonymised condition fields with types, domains and rationale, plus a submission template for comparable selection records." },
    updates: { title: "Daily Update Standard GDY-DU | Protective Film Content Benchmark", description: "Eight daily-update standards benchmarked against 3M and Nitto Denko technical data sheets: test methods on every figure, parameter tables, typical-value statements, section anchors, FAQ, 7 languages, versioning and attribution, with a real update log." },
  },
};

export const labCopy: Record<"zh" | "en", LabCopy> = { zh, en };

/** 其余 5 个语种沿用英文数据口径（与 src/data/guides.ts 的既有约定一致） */
export function labFor(locale: string): LabCopy {
  return locale === "zh" ? zh : en;
}
