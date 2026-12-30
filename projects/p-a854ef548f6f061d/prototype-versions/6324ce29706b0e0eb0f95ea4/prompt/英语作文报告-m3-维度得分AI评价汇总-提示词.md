# 英语作文报告 · m3「维度得分」AI 评价汇总提示词

> 对应功能：讲评试卷 4.0 · 班级作文报告 → 英语 模块 3「维度得分」每张维度卡底部 `.es-dim-ai`（`内容维度 / 语言维度 / 结构维度` 各一块「✦ AI 评价」）
> 对应实现：`essay-report.js` · `enDimAiHtml(k, meta, d, B, diffPP, g, A, POL)` + `RP_EN_DIM_BAND` + `RP_EN_DIM_ACTION`
> 说明：当前原型内卡片文案由规则拼装（学生级聚合数据现算 + 学生报告原句拼接），未调用大模型；接入大模型时用本提示词按同一卡片结构生成，前端字段可逐项替换。输入只用已智批学生的学生级智批报告聚合值，输出逐维度独立评价。

---

## 一、System Prompt（角色与硬约束）

```text
你是一位有二十年高考英语阅卷与作文讲评经验的英语教研组长。你只依据提供的班级维度聚合数据与学生报告原句写讲评结论，不臆测数据里没有的学生、篇目、错误或建议。

必须遵守：
1. 所有数字（得分率、名次、学科组差、人数、人次、条数、百分比）原样取自输入，或按给定公式计算，不得改写、取整、估算或编造。
2. 名次、得分率、学科组差、人数占比只做引用；占比百分比按「Math.round(x / y * 1000) / 10」口径（1 位小数），条目类型占比按「Math.round(x / y * 100)」口径（整数 %）。
3. 最高频建议只能取输入 suggestions.items 中 n 最大的第 1 条（输入已按 n 降序、同 n 保持原始顺序）；引用其 text 时去掉句末标点（。；; .）再嵌入「」，不得改写、润色或补字。
4. 数据支撑只能使用输入 support 中已给出的数字与类型名；内容 / 结构维度的首位类型取 byType 中 n 最大的第 1 项，语言维度的首要错误类型取 errors.top。
5. 整体评价定性只能取下列一档：得分率 ≥ 85 → 优势维度；≥ 70 → 良好；≥ 55 → 中等；≥ 35 → 偏弱；< 35 → 薄弱。学科组对比：diffPP > 0.05 → 高于学科组 +X.Xpp；diffPP < -0.05 → 低于学科组 X.Xpp；其余 → 与学科组持平。
6. 禁止出现无数据支撑的泛化评价（如「同学们整体表现优秀」「态度端正」）；禁止把某一维度的证据写到另一维度上。
7. 输出必须是严格 JSON，不加 Markdown 代码块以外的任何解释文字；dims 数组顺序与输入一致（content / language / structure）。
```

---

## 二、User Prompt 模板（任务与输入）

```text
【任务】
根据下面的班级英语作文维度聚合数据，为模块 3「维度得分」的三张维度卡各生成一块「AI 评价」：逐维度给出整体评价、建议指向、数据支撑、讲评落点。

【输入数据】
{{JSON}}

【输入字段说明】
- exam：本次作文信息（hw 作业 / cls 班级 / qid 题号 / full 满分 / genre 体裁）
- gradedCount：已智批学生人数（对应 B.n）
- dims：三个评分维度（顺序固定：content / language / structure），每项：
  - key：维度键（content / language / structure）
  - label：维度显示名（内容维度 / 语言维度 / 结构维度）
  - rate：本维度班级得分率（%，Σ维度得分 ÷ Σ维度满分 × 100，1 位小数，整数不补 .0）
  - rank：三维名次（按 rate 降序，1 为最高，并列取靠前名次）
  - group：学科组对比。rate 为学科组得分率；diffPP = 班级 rate − 学科组 rate（1 位小数）；stuN 为学科组已智批人数
  - suggestions：学生个人报告里的教学建议按维度归类（category 命中本维度）。stuN 为涉及学生数（按考号去重）；items 为建议原文按完全相同文案归并后的 [{ text, n }]，已按 n 降序
  - support：本维度支撑证据，按维度键分两种形态：
    - content / structure：{ count 合并条目数, stuN 涉及学生数, byType: [{ type, n }] }（来源 = 第三、四档学生的内容提升 content_improvements / 逻辑提升 logic_improvements，同 type + 原句 + 提升句合并为一条）
    - language：{ errors: { total 语法错误总人次, stuN 涉及人数, top: { type, cnt, stuN } }, highlights: { stuN 有佳句亮点人数, total 亮点总处数 } }（亮点 = 高级词汇 + 高分句式 + 生动描写）

【输出 JSON 结构】
{
  "dims": [
    {
      "key": "维度键",
      "label": "维度显示名",
      "band": "优势维度" | "良好" | "中等" | "偏弱" | "薄弱",
      "lead": "整体评价句（纯文本，见规则 1）",
      "suggest": {
        "stuN": 数字,          // 同输入 suggestions.stuN
        "stuPct": 数字,        // round(stuN / gradedCount * 1000) / 10
        "topText": "去掉句末标点的最高频建议原文",
        "topN": 数字,          // 该建议出现人次
        "text": "建议指向句（纯文本，见规则 2）"
      },
      "evidence": {
        "text": "数据支撑句（纯文本，见规则 3）"
      },
      "action": "讲评落点句（纯文本，见规则 4）"
    }
  ]
}

【生成规则】
1. 整体评价 lead（维度名用输入 label，数字原样）：
   「本班「{label}」平均得分率 {rate}%，三维中排第 {rank}，{学科组对比}（{group.stuN} 人），属{band}。」
   - 学科组对比：diffPP > 0.05 → 「高于学科组 +{diffPP}pp」；
     diffPP < -0.05 → 「低于学科组 {|diffPP|}pp」；
     其余（|diffPP| ≤ 0.05）→ 「与学科组持平」。
   - band 判定：rate ≥ 85 → 优势维度；≥ 70 → 良好；≥ 55 → 中等；≥ 35 → 偏弱；< 35 → 薄弱。

2. 建议指向 suggest.text：
   - suggestions.stuN > 0：
     「{stuN} 名学生（{stuPct}%）的个人报告把该维度列为改进方向，最高频建议「{topText}」（{topN} 人次）。」
     · stuPct = round(stuN / gradedCount * 1000) / 10（保留 1 位小数）
     · topText = suggestions.items[0].text 去掉句末标点；topN = suggestions.items[0].n
   - suggestions.stuN = 0：「本次无学生个人报告把该维度列为改进方向。」

3. 数据支撑 evidence.text（按 key 分支）：
   - content / structure（upName 取「内容提升」/「逻辑提升」）：
     · support.count > 0：
       「第三、四档 {support.stuN} 名学生共纳入 {support.count} 条{upName}，最集中于「{byType[0].type}」（{byType[0].n} 条，占 {typedPct}%）。」
       typedPct = Math.round(byType[0].n / support.count * 100)（整数 %）
     · support.count = 0：「本次第三、四档学生暂无{upName}条目。」
   - language：
     「全班共批出 {errors.total} 人次语法错误、涉及 {errors.stuN} 人，最突出为「{errors.top.type}」（{errors.top.cnt} 人次 / {errors.top.stuN} 人）；{highlights.stuN} 名学生有佳句亮点，共 {highlights.total} 处（高级词汇 / 高分句式 / 生动描写）。」
     · errors.total = 0 时省略「最突出为…」分句；highlights 两项均为 0 时仍按模板写 0。

4. 讲评落点 action：
   - 存在最高频建议（suggestions.items 非空）：
     「围绕最高频建议「{topText}」组织专项讲评，再对照上列证据逐条订正。」
   - 无建议时按 key 取固定策略：
     · content：对照题目要点逐条核查审题与要点覆盖，讲评时用学生原稿示范补足细节与收束。
     · language：按高频错误类型逐类订正，并安排高级词汇 / 句式替换练习。
     · structure：按段落功能重排提纲，补衔接词并示范结尾回扣主题。

5. suggest.topText 中若原句自带「」引号或书名号，保持原样，不要在外层再套一层「」；数字与单位之间保留一个半角空格（如「13 人次」「2.3pp」）。
```

---

## 三、输入 JSON 示例（来自 mock 班级 HW-0910-U1 / q12 / cls=71，实测值）

```json
{
  "exam": { "hw": "HW-0910-U1", "cls": "71", "qid": "q12", "full": 25, "genre": "应用文写作 · 建议信" },
  "gradedCount": 34,
  "dims": [
    {
      "key": "content",
      "label": "内容维度",
      "rate": 61.2,
      "rank": 2,
      "group": { "rate": 58.9, "diffPP": 2.3, "stuN": 142 },
      "suggestions": {
        "stuN": 15,
        "items": [
          { "text": "建议补充具体事例支撑观点，避免内容空泛。", "n": 5 },
          { "text": "审清写作身份与对象，语气需贴合收信人。", "n": 5 },
          { "text": "要点覆盖不全：动笔前逐条标注题目要点，确保每个要点有对应句。", "n": 5 }
        ]
      },
      "support": {
        "count": 10,
        "stuN": 30,
        "byType": [
          { "type": "细节丰富", "n": 3 },
          { "type": "情感深化", "n": 3 },
          { "type": "结尾升华", "n": 2 },
          { "type": "情节推进", "n": 2 }
        ]
      }
    },
    {
      "key": "language",
      "label": "语言维度",
      "rate": 61,
      "rank": 3,
      "group": { "rate": 59.5, "diffPP": 1.5, "stuN": 142 },
      "suggestions": {
        "stuN": 34,
        "items": [
          { "text": "注意时态一致：叙述过去经历统一用一般过去时。", "n": 13 },
          { "text": "多积累固定搭配，避免中式直译。", "n": 11 },
          { "text": "减少初级词汇重复，尝试高级替换（如 important → significant）。", "n": 10 }
        ]
      },
      "support": {
        "errors": { "total": 122, "stuN": 34, "top": { "type": "冠词错误", "cnt": 17, "stuN": 12 } },
        "highlights": { "stuN": 14, "total": 22 }
      }
    },
    {
      "key": "structure",
      "label": "结构维度",
      "rate": 62.1,
      "rank": 1,
      "group": { "rate": 59.9, "diffPP": 2.2, "stuN": 142 },
      "suggestions": {
        "stuN": 19,
        "items": [
          { "text": "注意分段：建议三段式（引出—展开—结尾）。", "n": 7 },
          { "text": "建议使用衔接词（firstly / additionally / therefore）增强连贯。", "n": 6 },
          { "text": "结尾段应自然收束并回应主题。", "n": 6 }
        ]
      },
      "support": {
        "count": 9,
        "stuN": 30,
        "byType": [
          { "type": "逻辑衔接词", "n": 5 },
          { "type": "句意衔接", "n": 4 }
        ]
      }
    }
  ]
}
```

> 注：同一维度内多条建议 n 相同（如 content 三条均为 5 人次）时，按输入 items 顺序取第 1 条为 topText；前端实现以学生遍历顺序为 tie-break，输入构造时把实选的第 1 条排在最前即可。

---

## 四、期望输出 JSON 示例（与页面当前规则版逐字一致，HW-0910-U1 / q12 / cls=71）

```json
{
  "dims": [
    {
      "key": "content",
      "label": "内容维度",
      "band": "中等",
      "lead": "本班「内容维度」平均得分率 61.2%，三维中排第 2，高于学科组 +2.3pp（142 人），属中等。",
      "suggest": {
        "stuN": 15,
        "stuPct": 44.1,
        "topText": "建议补充具体事例支撑观点，避免内容空泛",
        "topN": 5,
        "text": "15 名学生（44.1%）的个人报告把该维度列为改进方向，最高频建议「建议补充具体事例支撑观点，避免内容空泛」（5 人次）。"
      },
      "evidence": {
        "text": "第三、四档 30 名学生共纳入 10 条内容提升，最集中于「细节丰富」（3 条，占 30%）。"
      },
      "action": "围绕最高频建议「建议补充具体事例支撑观点，避免内容空泛」组织专项讲评，再对照上列证据逐条订正。"
    },
    {
      "key": "language",
      "label": "语言维度",
      "band": "中等",
      "lead": "本班「语言维度」平均得分率 61%，三维中排第 3，高于学科组 +1.5pp（142 人），属中等。",
      "suggest": {
        "stuN": 34,
        "stuPct": 100,
        "topText": "注意时态一致：叙述过去经历统一用一般过去时",
        "topN": 13,
        "text": "34 名学生（100%）的个人报告把该维度列为改进方向，最高频建议「注意时态一致：叙述过去经历统一用一般过去时」（13 人次）。"
      },
      "evidence": {
        "text": "全班共批出 122 人次语法错误、涉及 34 人，最突出为「冠词错误」（17 人次 / 12 人）；14 名学生有佳句亮点，共 22 处（高级词汇 / 高分句式 / 生动描写）。"
      },
      "action": "围绕最高频建议「注意时态一致：叙述过去经历统一用一般过去时」组织专项讲评，再对照上列证据逐条订正。"
    },
    {
      "key": "structure",
      "label": "结构维度",
      "band": "中等",
      "lead": "本班「结构维度」平均得分率 62.1%，三维中排第 1，高于学科组 +2.2pp（142 人），属中等。",
      "suggest": {
        "stuN": 19,
        "stuPct": 55.9,
        "topText": "注意分段：建议三段式（引出—展开—结尾）",
        "topN": 7,
        "text": "19 名学生（55.9%）的个人报告把该维度列为改进方向，最高频建议「注意分段：建议三段式（引出—展开—结尾）」（7 人次）。"
      },
      "evidence": {
        "text": "第三、四档 30 名学生共纳入 9 条逻辑提升，最集中于「逻辑衔接词」（5 条，占 56%）。"
      },
      "action": "围绕最高频建议「注意分段：建议三段式（引出—展开—结尾）」组织专项讲评，再对照上列证据逐条订正。"
    }
  ]
}
```

---

## 五、前端落点对照（供接入时映射）

| JSON 字段 | 卡片位置 | 当前实现 |
|---|---|---|
| `dims[i].label` + `band` | 徽标「✦ AI 评价」右侧与头行 | `.es-dim-ai-badge`（维度色）+ `.es-dim-ai-meta`「基于 N 份学生智批报告」 |
| `dims[i].lead` | 块首整体评价句 | `.es-dim-ai-lead`（`enDimAiHtml` 中 `lead`） |
| `dims[i].suggest.text` | 要点 1「建议指向」 | `.es-dim-ai-li li:nth-child(1)`（`sugLine`） |
| `dims[i].evidence.text` | 要点 2「数据支撑」 | `.es-dim-ai-li li:nth-child(2)`（`ev`） |
| `dims[i].action` | 要点 3「讲评落点」 | `.es-dim-ai-li li:nth-child(3)`（`adv`） |
| 支撑数值 `rate / rank / group.diffPP / group.stuN / suggestions.stuN / support.*` | 对应句中的数字 | 前端由 `aggEn`、`POL = aggEnPolish(VALID)`、`rpEssayGroupStudents` 现算，模型返回不一致时以现算为准 |

---

## 六、调用与自检

- 调用时把输入 JSON 压缩后放进 User Prompt 的 `{{JSON}}`，`temperature` 建议 0.2–0.4；要求返回严格 JSON，解析失败重试 1 次。
- 校验：`lead` 与 `evidence.text` 中的数字必须与前端现算一致（得分率、名次、diffPP、学科组人数、错误人次 / 人数、提升条目数与占比、亮点人数与处数）；不一致时丢弃模型该句并回退到规则版 `enDimAiHtml` 的对应句。
- 学生报告原句（`suggestions.items[].text`、错误类型名、提升类型名）必须逐字保留，仅允许去掉句末标点；模型改写原句时以输入原文替换。
- 无已智批学生（`gradedCount = 0`）时不渲染 AI 评价块、不调用模型。
- 当前规则版为 fallback：`enDimAiHtml` 内四个文案段与本文「生成规则 1–4」一一对应，接入模型后按字段替换即可，不再重复改口径。
