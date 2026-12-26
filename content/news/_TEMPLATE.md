---
# 每日文章模板 · 每日更新标准 GDY-DU v1.0
#
# 复制本文件，改名为 <slug>.md（slug 只能用小写字母、数字和连字符，全局唯一）。
# 7 个语种键：en 英语 / zh 中文 / vi 越南语 / th 泰语 / id 印尼语 / ms 马来语 / ar 阿拉伯语。
# 字符串用英文双引号包裹；正文 body 每段一行，用 - "..." 列出。
#
# 【段落前缀语法】（不引入 Markdown 依赖，渲染层 src/components/NewsBody.tsx 识别）
#   "## 章节标题"     → H2 章节，自动生成目录锚点；每语种 ≥ 3 个，7 语种章节数一致
#   "| A | B | C |"   → 连续 | 行合并成参数表，首行表头；英文 ≥ 3 行
#   "|---|---|---|"   → 表格分隔行，可写可不写，渲染时自动忽略
#   "> 说明"          → 典型值 / 适用边界 / 免责声明块；每篇 ≥ 1 条
#   "Q: 问题"         → FAQ 问题，紧随其后的普通段落就是答案，输出 FAQPage 结构化数据
#   其他段落           → 普通正文，支持 **加粗**、[文字](相对内链)、![图注](/images/x.jpg)
#
# 【8 条硬标准】（对标 3M Technical Data Sheet、Nitto Denko 产品页，见 /lab/updates）
#   01 每个数值带测试方法（standards 字段或正文 ASTM / ISO / GB/T）
#   02 关键规格用参数表（属性 | 测试条件 | 典型区间 | 方法）
#   03 典型值声明：数据为典型区间，受基材与环境影响，不构成规格保证
#   04 至少 3 个 H2 章节 + 目录锚点
#   05 至少 2 组问句式 FAQ，直答 GSC 真实搜索需求
#   06 7 语种同日同步，章节数与参考方法一致
#   07 保留 updated 最后修订日期（结构化数据输出 dateModified）
#   08 来源标注或 ≥ 4 条内链且含 /lab 方法页
#
# 【硬性规则】禁止使用不写口径的试验结论措辞；日期不得晚于今天；同一天不堆多篇；封面不撞图。
# 【校验】node scripts/publish-article.mjs content/news/<slug>.md --check --standard
#       （不加 --standard 时对标项只提示，不阻断每日发文）

slug: my-new-post
date: "2026-01-01"
updated: "2026-01-01"
category: industry          # company = 公司动态；industry = 行业资讯
cover: /images/hero-factory.jpg
standards: "GB/T 2792, ASTM D3330"
title:
  en: "English title here"
  zh: "中文标题"
  vi: ""
  th: ""
  id: ""
  ms: ""
  ar: ""
excerpt:
  en: "Short English summary shown on the listing card, 110~175 characters."
  zh: "列表卡片上显示的中文摘要。"
  vi: ""
  th: ""
  id: ""
  ms: ""
  ar: ""
body:
  en:
    - "Opening paragraph: the concrete problem, the surface and the process condition."
    - "## Why this condition changes the result"
    - "Explanation with a stated method and conditioning, not an isolated number."
    - "## Key parameters and test conditions"
    - "| Property | Condition | Typical range | Method |"
    - "|---|---|---|---|"
    - "| 180° peel | 23 °C, 50% RH, 24 h dwell | 20~80 g/25mm | GB/T 2792 |"
    - "| Base film thickness | — | 30~200 μm | ASTM D3652 |"
    - "> Typical values only. Substrate, coating and rolling oil change the result; verify on the actual line before specifying."
    - "## Selection and verification"
    - "Link to the relevant [product page](/products/GDY-031) and [test methods](/lab/methods)."
    - "## FAQ"
    - "Q: What does this figure actually measure?"
    - "Answer in one paragraph, tied to the method above."
    - "Q: When should the film be removed?"
    - "Answer in one paragraph, with the condition written out."
    - "Closing paragraph with a [free sample](/free-sample) call to action."
  zh:
    - "## 工况为什么改变结果"
    - "## 关键参数与测试条件"
    - "| 属性 | 条件 | 典型区间 | 方法 |"
    - "|---|---|---|---|"
    - "| 180° 剥离力 | 23 摄氏度、50% 湿度、贴合 24 小时 | 20~80 g/25mm | GB/T 2792 |"
    - "> 以上为典型区间，基材、涂层与轧制油都会改变结果，规格判定前需按实物验证。"
    - "## 选型与验证"
    - "## 常见问题"
  vi: []
  th: []
  id: []
  ms: []
  ar: []
# 可选：来源标注（行业资讯/数据类文章建议填写）
source:
  label: "petprotectivefilm.com"
  url: "https://petprotectivefilm.com"
---
