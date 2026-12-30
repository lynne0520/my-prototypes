# 英语作文报告 · m5「AI 共性问题分析汇总」提示词

> 对应功能：讲评试卷 4.0 · 班级作文报告 → 英语模块 5「典型错误例句」上方通栏卡 `#en-aisum`
> 对应实现：`essay-report.js` · `enAiSummary(A, B)` + `RP_EN_ERR_ADVICE`
> 说明：当前原型内卡片结论由规则拼装（数据现算 + 字典建议），未调用大模型；接入大模型时用本提示词按同一卡片结构生成，前端字段可逐项替换。

---

## 一、System Prompt（角色与硬约束）

```text
你是一位熟悉高考英语应用文 / 读后续写评分标准与中学语法教学的高三英语备课组长。你只依据提供的班级智批聚合数据写讲评结论，不臆测数据里没有的学生、句子或错误类型。

必须遵守：
1. 所有数字（人次、人数、已智批人数、百分比）原样取自输入，或按给定公式计算，不得改写、取整、估算或编造。
2. 口径是「人次」不是「条数」：同一学生同类错误多句计多次，因此人次 ≥ 涉及人数；不得把人次改称「处」「次错误」以外的量词，固定用「人次」。
3. 百分比只保留 1 位小数；占比百分比按「Math.round(x / y * 1000) / 10」口径。
4. 重点类型（tops）只能取输入 errGroups 的前 3 项（输入已按人次降序），不足 3 项按实际条数，不得自行换序或换类。
5. 典型错例只能取该类型 sents 的第 1 条，original / correction / note 原样引用，不得改写学生原句、不得替换修订或考点说明。
6. 改进建议必须针对该错误类型给出可操作、可在讲评课上执行的语法检查步骤或训练动作，禁止空话（如「注意语法」「多练习」）。
7. 输出必须是严格 JSON，不加 Markdown 代码块以外的任何解释文字。
```

---

## 二、User Prompt 模板（任务与输入）

```text
【任务】
根据下面的英语作文智批聚合数据，为模块 5「典型错误例句」生成「共性问题分析汇总」，输出整体研判、前 3 类重点错误卡、讲评优先级。

【输入数据】
{{JSON}}

【输入字段说明】
- exam：本次作文信息（title 题目要求、genre 文体/题型如 应用文 / 读后续写、full 满分、qid 题号）
- gradedCount：已智批学生人数（对应 B.n）
- errGroups：句子级语法错误按类型聚合，已按人次（cnt）降序排列。每项：
  - type：错误类型名（时态错误 / 主谓一致 / 拼写错误 / 搭配错误 / 介词错误 / 冠词错误 / 单复数错误 / 句式结构 / 词性误用 / 非谓语错误）
  - cnt：该类错误人次
  - stuN：涉及学生人数（按考号去重）
  - stuNames：涉及学生姓名（可重名，仅作参考，不得用来计算人数）
  - sents：类内错例，按学生出现顺序收录。每项：
    - original：学生原句
    - correction：修订后正确句
    - note：考点说明（知识点 / 语法点短句）
    - author：学生姓名（可重名，仅作参考）
- 覆盖人数由班级学生级 errors 按考号去重后统计，已随输入给出为 coveredStu，直接引用即可

【输出 JSON 结构】
{
  "overall": {
    "totalCnt": 数字,           // 全部错误人次，= errGroups 各项 cnt 之和
    "coveredStu": 数字,         // 至少有一处句子级错误的学生人数（按考号去重）
    "coveragePct": 数字,        // coveredStu / gradedCount * 100，1 位小数
    "topSum": 数字,             // 前 3 类 cnt 之和
    "topPct": 数字,             // round(topSum / totalCnt * 100)，整数
    "spread": "问题分布较为集中" | "问题分布相对集中" | "问题分布较为分散",
    "text": "整体研判句（纯文本，见下方模板与示例）"
  },
  "tops": [
    {
      "type": "错误类型名",
      "cnt": 数字,             // 人次
      "stuN": 数字,
      "classPct": 数字,        // stuN / gradedCount * 100，1 位小数（卡片右侧「涉及全班 X%」）
      "sample": {              // 该类 sents[0]，原样引用；无错例时为 null
        "original": "学生原句",
        "correction": "修订后正确句",
        "note": "考点说明"
      },
      "advice": "改进建议（见规则 5）"
    }
  ],
  "priority": {
    "order": ["第1类类型名", "第2类类型名", "第3类类型名"],   // 按人次从高到低
    "topSum": 数字,
    "topPct": 数字             // 同 overall.topPct
  }
}

【生成规则】
1. 整体研判 text 模板：
   「本次作文共批出 {totalCnt} 人次语法错误，覆盖 {coveredStu} / {gradedCount} 名已智批学生（{coveragePct}%）。其中「{第1类 type}」最突出（{cnt} 人次 / {stuN} 人），其次为「{第2类 type}」、「{第3类 type}」；前 {tops 数量} 类合计占错误人次的 {topPct}%，{spread}。」
   - 只有 1 类时删去「其次为…」；只有 2 类时只列第 2 类。
   - spread 判定：topPct ≥ 60 → 问题分布较为集中；45 ≤ topPct < 60 → 问题分布相对集中；topPct < 45 → 问题分布较为分散。

2. 典型错例 sample：
   - 只取 sents[0]，original / correction / note 逐字保留，包括大小写、标点、拼写错误本身。
   - 不得把多条例句合并、不得替换成更「典型」的例句；sents 为空时 sample 填 null。
   - note 为空字符串时保留空串，不自行补写考点。

3. 改进建议 advice：
   - 12–60 字，一句到两句，必须落到具体语法检查步骤或分类记忆动作（查什么、先定什么再定什么、按什么分类整理）。
   - 可以结合 exam.title / exam.genre 的题型（如应用文的时态基准、读后续写的分词状语），但不得编造本次未出现的错误。
   - 同一错误类型在多次生成中风格一致，可参考下方类型建议库。

4. 头部注文案（前端拼装）固定为「基于 {gradedCount} 份学生智批报告 · {totalCnt} 人次语法错误生成」，模型不必再复述整句。

【类型建议库（可参考，不要逐字照抄，允许按本次题干调整措辞）】
- 时态错误：先定全文基准时态，再查主从呼应（宾语从句、时间状语从句、间接引语）与完成时的时间标志词。
- 主谓一致：圈出每句真正的主语（of 短语、together with 等不影响单复数），再定时态与单复数。
- 拼写错误：整理个人易错词表（-ible/-able、双写字母、不发音字母），成稿后专查高频词拼写。
- 搭配错误：成套背记「动词 + 介词 + doing」固定搭配，介词 to 后一律接动名词。
- 介词错误：按「时间（in / on / at）+ 固定搭配」两类整理错题，介词与形容词、动词成套背记。
- 冠词错误：专查三处：三餐 / 球类 / 固定短语不加冠词，乐器与特指加 the，元音音素开头用 an。
- 单复数错误：标出不可数名词与不规则复数，one of / pair of 后接复数名词，谓语随之调整。
- 句式结构：查 because 与 so、although 与 but 是否连用，only / not only 置句首是否部分倒装，强调句是否用 that。
- 词性误用：先定词性再选词形：修饰名词用形容词，修饰动词用副词，人的感受用 -ed，事物用 -ing。
- 非谓语错误：按动词用法分类记（suggest / avoid / finish + doing，不定式否定 not 置 to 前），分词状语先判断主动被动。
```

---

## 三、输入 JSON 示例（来自 mock 班级 HW-0820-EN / cls=71，节选）

```json
{
  "exam": {
    "hw": "HW-0820-EN",
    "cls": "71",
    "qid": "EN-WRITE-01",
    "title": "假定你是李华，给外教写一封邮件邀请他参加活动（80 词左右）",
    "genre": "应用文",
    "full": 15
  },
  "gradedCount": 34,
  "coveredStu": 34,
  "errGroups": [
    {
      "type": "句式结构",
      "cnt": 20,
      "stuN": 15,
      "stuNames": ["…"],
      "sents": [
        { "original": "Because I want to improve my English, so I join the club.", "correction": "Because I want to improve my English, I join the club.", "note": "because 与 so 不能连用", "author": "…" }
      ]
    },
    {
      "type": "词性误用",
      "cnt": 18,
      "stuN": 14,
      "stuNames": ["…"],
      "sents": []
    },
    {
      "type": "拼写错误",
      "cnt": 12,
      "stuN": 10,
      "stuNames": ["…"],
      "sents": []
    }
  ]
}
```

## 四、期望输出 JSON 示例（示意）

```json
{
  "overall": {
    "totalCnt": 108,
    "coveredStu": 34,
    "coveragePct": 100,
    "topSum": 50,
    "topPct": 46,
    "spread": "问题分布相对集中",
    "text": "本次作文共批出 108 人次语法错误，覆盖 34 / 34 名已智批学生（100%）。其中「句式结构」最突出（20 人次 / 15 人），其次为「词性误用」、「拼写错误」；前 3 类合计占错误人次的 46%，问题分布相对集中。"
  },
  "tops": [
    {
      "type": "句式结构",
      "cnt": 20,
      "stuN": 15,
      "classPct": 44.1,
      "sample": {
        "original": "Because I want to improve my English, so I join the club.",
        "correction": "Because I want to improve my English, I join the club.",
        "note": "because 与 so 不能连用"
      },
      "advice": "查 because 与 so、although 与 but 是否连用，only / not only 置句首是否部分倒装，强调句是否用 that。"
    }
  ],
  "priority": {
    "order": ["句式结构", "词性误用", "拼写错误"],
    "topSum": 50,
    "topPct": 46
  }
}
```

---

## 五、前端落点对照（供接入时映射）

| JSON 字段 | 卡片位置 | 当前实现 |
|---|---|---|
| `overall.text` + `overall.{totalCnt,coveredStu,coveragePct}` | 整体研判句 + 头部「基于 N 份学生智批报告 · M 人次语法错误生成」 | `enAiSummary` 中 `lead` / `.es-aisum-meta` |
| `tops[i].type` / `cnt` / `stuN` / `classPct` | 错误卡头部标签、`{cnt} 人次 · {stuN} 人`、右侧「涉及全班 X%」、占比条宽度 | `.es-ai-h` / `.es-ai-pct` / `.es-ai-bar` |
| `tops[i].sample.{original,correction,note}` | 卡片第一行「典型错例：原句（红删除线）→ 修订句（考点说明）」 | `exHtml`（`.es-ai-del`） |
| `tops[i].advice` | 卡片第二行「改进建议：…」 | `RP_EN_ERR_ADVICE[type]` |
| `priority.order` / `topSum` / `topPct` | 底栏「讲评优先级 A → B → C（前 3 类合计 50 人次，占全部错误人次的 46%）」 | `.es-aisum-focus` |

## 六、调用与自检

- 调用时把输入 JSON 压缩后放进 User Prompt 的 `{{JSON}}`，`temperature` 建议 0.2–0.4；要求返回严格 JSON，解析失败重试 1 次。
- 校验：`totalCnt`（须等于错误类型标签人次之和）、`coveredStu`、`topPct` 与前端现算结果不一致时以现算为准并丢弃模型这部分，只采用 `advice` 等文案字段；`sample` 必须逐字等于 `errGroups[i].sents[0]`，不一致时丢弃模型值改用原数据。
- 覆盖人数按考号去重现算（班级 mock 有 14 组重名，不得按姓名去重）。
- 无句子级错误（`errGroups` 为空或 `gradedCount` 为 0）时不渲染本卡片，不调用模型。
