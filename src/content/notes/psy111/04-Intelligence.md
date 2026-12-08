---
course: PSY111
lecture: "4"
title: Intelligence
created: 2026-12-07
takeaway: IQ 只量到智力的一部分；一个测验要稳定、量得准、有常模，分数才有意义。
---

# 04 Intelligence（智力）

> [!question] 开场问题
> 一台体重秤每次都显示比你真实体重多 5 kg。它"可靠"吗？"准确"吗？IQ 测验也一样：分数很稳定，不代表测到了你真正的智力。

## 一句话主线

Intelligence 是**从经验中学习、适应新情境、解决问题**的能力。理论在争它是**一种**能力（Spearman 的 g）还是**很多种**（Gardner、Sternberg），今天实证最强的是 **CHC**（crystallized + fluid）。测量从 Binet 的 mental age，到 Terman 的比率 IQ，再到今天的 **deviation IQ**（平均 100、标准差 15）。一个好测验要 **reliable、valid、standardised**。智力约一半来自遗传，但 Flynn effect 说明环境也很重要。

## 全局图

```mermaid
flowchart LR
    T[理论] --> G["Spearman<br/>g + s"]
    T --> M["Gardner<br/>9 种智能"]
    T --> S["Sternberg<br/>analytical · creative · practical"]
    T --> C["CHC<br/>crystallized + fluid（实证最强）"]
    T --> PF["P-FIT<br/>frontal + parietal"]
    ME[测量] --> B["Binet & Simon<br/>mental age"]
    B --> TE["Terman<br/>IQ = MA ÷ CA × 100"]
    TE --> D["今天：deviation IQ<br/>mean 100 · SD 15"]
    ME --> W["Wechsler<br/>WAIS · WISC · WPPSI"]
    Q[好测验] --> R[reliability]
    Q --> V[validity]
    Q --> SD["standardisation → norms"]
```

## 易混对比（选择题陷阱区）

| A | B | 区分钩子 |
|---|---|---|
| **Reliability**：每次测都**一样** | **Validity**：测到**应该测的东西** | 秤每次都多 5 kg：reliable 但 not valid |
| **Crystallized**：**学到的**知识和技能 | **Fluid**：在**陌生**情境中解决问题 | 新谜题 = fluid；词汇 = crystallized |
| **Spearman**：g + s，一种一般智力 | **Gardner**：9 种智能 | Gardner 被批评"更像能力，不是智力" |
| **Ratio IQ**：MA ÷ CA × 100 | **Deviation IQ**：和同年龄常模比较 | 比率 IQ 只能用到约 16 岁 |
| **Binet**：找出需要**补救教育**的孩子 | **Terman**：改成 Stanford-Binet，引入 IQ |  |
| **Cultural bias**：题目反映设计者的文化 | **Culture-fair test**：用非语言题（Raven's Progressive Matrices） |  |
| **Stereotype threat**：想到负面刻板印象 → 表现变差 | **Flynn effect**：IQ 分数随时代上升 | 两个都说明环境会影响分数 |
| **Analytical**：拆解、分析问题 | **Practical**：在生活中过得好 | Sternberg 的第三个是 creative：处理新情境 |

---

## 分节内容

### 1. 智力的理论

**Intelligence**：从经验中学习、获得知识、有效运用资源去适应新情境或解决问题的能力。

| 理论 | 核心 | 批评 / 补充 |
|---|---|---|
| Spearman | **g factor**（一般智力：推理、解决问题）+ **s factor**（特定领域的能力）；一种智力好 → 整体也好 | 把智力过度简化 |
| Gardner | **多元智能**：原本 7 种，现在 **9 种**（语言、逻辑数学、视觉空间、音乐、身体动觉、人际、内省、自然、存在） | 证据很少；这些更像「能力」而不是智力（Hunt, 2001） |
| Sternberg | **Triarchic**：**analytical**（拆解问题）、**creative**（处理新情境、想新方法）、**practical**（用信息在生活中过得好、成功） |  |
| CHC（Cattell-Horn-Carroll） | **crystallized**（学到的知识和技能）+ **fluid**（在陌生情境中解决问题、适应）+ 其他能力；Carroll 的**三层**阶层模型 | **研究最多、实证支持最强、最全面**；很多新的智力测验以它为基础 |
| P-FIT | **Parieto-Frontal Integration Theory**：**frontal lobe和parietal lobe**对智力很重要（还有 posterior cingulate、insula 和部分subcortical 区域） | working memory 和 fluid intelligence 有关 |

> [!tip]
> Sternberg 怎么用：同一件事「开咖啡店」——**A**nalytical：分析成本和竞争对手的数据；**C**reative：想出别人没有的新菜单或营销点子；**P**ractical：懂得怎么跟供应商讲价、怎么让顾客回头。考试分数高 ≈ analytical；会做生意、会处理人际 ≈ practical。

- ⚠️ CHC 的人物顺序：Cattell（Spearman 的学生，提出 crystallized / fluid）→ Horn（Cattell 的学生，加入更多能力）→ Carroll（三层模型）。
- ⚠️ P-FIT 的 I 是 **Integration**，不是 interpretation。

### 2. 测量智力

- **Binet & Simon**：法国教育部委托设计，用来找出学得比别人慢、需要**补救教育**的孩子。学得快的孩子会给出年纪较大孩子的答案。**Mental age**：一般孩子能答对某一层级题目的平均年龄。
- **Terman**（Stanford-Binet）采用 **Stern** 的方法：**IQ = MA ÷ CA × 100**（比率智商），大约只能用到 16 岁。例：10 岁、心理年龄 12 → 12 ÷ 10 × 100 = **120**。
- 今天：用**同年龄组的常模**比较（deviation IQ）；Stanford-Binet 第五版。
- **Wechsler**：WAIS（成人）、WISC（儿童）、WPPSI（学前）；有语言和非语言题；总分 + 5 个 index：verbal comprehension、working memory、visual spatial、processing speed、fluid reasoning。

### 3. 测验的建构

| 概念 | 意思 | 用体重秤举例 |
|---|---|---|
| **Reliability** | 同一批人每次测，分数都**一样** | 每次站上去都显示 65 kg |
| **Validity** | 真的测到它**应该测的东西** | 显示的是你**真正的**体重 |
| **Standardisation** | 把测验给一大群**有代表性**的人做；他们的分数叫 **norms**，以后的人都和这个常模比较 | 先量 1 万个同龄人，才知道 65 kg 算重还是轻 |

一台秤每次都多显示 5 kg：**reliable 但 not valid**（稳定但不准）。Reliable 是 valid 的前提，但不保证 valid。

**Deviation IQ**：假设 IQ 呈常态分布，平均数 **100**，标准差约 **15**。130 = 高于平均 2 个标准差；70 = 低于 2 个标准差。

- **Cultural bias**：IQ 测验反映设计者文化的语言、方言、内容。例：DOG – CAR – CAT – BIRD – FISH 哪个最不一样？不同文化答案不同。**Culture-fair** 测验用非语言能力，例如 **Raven's Progressive Matrices**（抽象推理）。
- 用处：预测学业和工作表现相当有效；在神经心理学中评估头部受伤、学习障碍、神经心理疾病。

### 4. 个体差异

- **Intellectual disability**（intellectual developmental disorder）：IQ **低于 70**，**而且**适应行为严重不足（conceptual、social、practical 三个领域），限制在**发展期**就开始；程度从 mild 到 profound。原因：环境剥夺、染色体和遗传疾病（Down syndrome）、酒精（fetal alcohol syndrome）、营养不良、环境毒素。
- **Giftedness**：约 **2%** 的人 IQ ≥ 130。Terman 的纵向研究：大多数资优儿童长大后很成功；批评：Terman 太投入这些孩子的生活，不够客观。
- **Emotional intelligence**：察觉、管理自己的情绪来帮助思考和达成目标，也能理解别人的感受。EI 高 ↔ 和一般智力相关、人际关系较好、别人评价较好、学业和工作表现较好、心理健康较好。

- ⚠️ 判断智力障碍不能只看 IQ，还要看**适应行为**和**发展期起病**。

> [!example]- 实验卡：Terman 的资优儿童纵向研究
> - **问题**：IQ 很高的孩子，长大以后会怎样？
> - **做法**：Lewis Terman 找到一批 IQ 很高的孩子，长期追踪他们直到成年。
> - **结果**：大多数人长大后都是成功的成年人。
> - **所以**：高 IQ 和后来的成就有关。但这个研究被批评不够客观：Terman 太投入这些"孩子"的生活了。

### 5. 先天与后天

- Twin and adoption studies：**遗传关系越近，IQ 相关越高**；IQ 的 heritability 约 **0.50**。
- **Flynn effect**：现代化国家的 IQ 分数随时间**持续上升**（基因不可能变这么快 → 环境的作用）。
- **The Bell Curve**（Herrnstein & Murray, 1994）：对智力遗传性有争议的说法。
- **Stereotype threat**：意识到对自己群体的负面刻板印象，会让人在智力测验上表现变差。
- ⚠️ 带着刻板印象去考、结果变差 = **stereotype threat**，不是 Flynn effect。

---

## 跨课链接

- **[[01-Introduction to Psychology]]**：scientific method；cognitive perspective。
- **[[02-03 Personality]]**：reliability、validity、standardisation 也用来评价 personality inventories。
- **[[05-Motivation and Emotion]]**：Dweck 的 self-theory：认为智力可以改变的人，成就动机更高。
- **[[06-Memory]]**：crystallized intelligence 依赖 semantic memory；P-FIT 提到 working memory 和 fluid intelligence 有关。
- **[[11-Anatomy of the Nervous System]]**：P-FIT 说的 frontal lobe、parietal lobe、cingulate、insula 都在解剖那章。

## 用在学习上

- 遇到 reliability / validity 的题，先翻译成体重秤：每次都显示一样 = reliable，显示的是真正的体重 = valid。
- 考试分数主要量到的是 analytical intelligence。Creative 和 practical 要从别的地方看，分数只量到了能力的一部分。
- 把智力看成可以改变的（Dweck，见 [[05-Motivation and Emotion]]），才会愿意用"合上书讲一遍 → 找错 → 再练"这种费力但有效的复习方法。

## 延伸问题

> [!question]- 一个测验可以 reliable 但不 valid 吗？反过来呢？
> 可以 reliable 但不 valid：一台秤每次都多显示 5 kg，结果很稳定，但不准。反过来不行：如果每次测的结果都不一样，就谈不上测得准。所以 reliability 是 validity 的前提，但不保证 validity。

> [!question]- Heritability 约 0.5，是不是说一个人的智力一半来自基因？
> 不是。Heritability 说的是**一群人**之间的 IQ 差异，有多大比例和基因差异有关，不能用到单个人身上。而且它会随环境改变：如果所有人的环境都差不多，剩下的差异就更多来自基因，heritability 就会变高。

> [!question]- Flynn effect 说明了什么？
> 现代化国家的 IQ 分数几十年来持续上升，而基因不可能变得这么快，所以环境（营养、教育、对抽象思考的熟悉程度）对分数的影响很大。这也是 IQ 测验需要定期重新建立 norms 的原因之一。

---

## 术语

- **Intelligence** :: 从经验中学习、获得知识、运用资源去适应新情境或解决问题的能力
- **g factor** :: Spearman：一般智力，影响所有任务
- **s factor** :: Spearman：特定领域的能力
- **Multiple intelligences** :: Gardner：9 种智能（语言、逻辑数学、视觉空间、音乐、身体动觉、人际、内省、自然、存在）
- **Triarchic theory** :: Sternberg：analytical、creative、practical 三种智力
- **Crystallized intelligence** :: 学到的知识和技能
- **Fluid intelligence** :: 在陌生情境中推理、解决问题、适应
- **CHC theory** :: Cattell-Horn-Carroll：crystallized + fluid 等能力的三层模型，实证支持最强
- **P-FIT** :: Parieto-Frontal Integration Theory：frontal 和 parietal lobe 对智力最重要
- **Mental age** :: 一般孩子能答对某一层级题目的平均年龄
- **Ratio IQ** :: Terman：MA ÷ CA × 100，大约只能用到 16 岁
- **Deviation IQ** :: 和同年龄的常模比较；平均 100、标准差约 15
- **Reliability** :: 同一批人每次测，分数都一致
- **Validity** :: 测验真的测到它应该测的东西
- **Standardisation** :: 先给一大群有代表性的人做，得到 norms 作为比较标准
- **Norms** :: 标准化样本的分数，之后的人都和它比较
- **Cultural bias** :: 测验内容反映设计者的文化，对其他文化的人不公平
- **Culture-fair test** :: 用非语言能力的测验，例如 Raven's Progressive Matrices
- **Intellectual disability** :: IQ < 70，而且适应行为严重不足，在发展期开始
- **Giftedness** :: 约 2% 的人，IQ ≥ 130
- **Emotional intelligence** :: 察觉、管理自己的情绪，也理解别人的感受
- **Flynn effect** :: 现代化国家的 IQ 分数随时间持续上升
- **Stereotype threat** :: 意识到对自己群体的负面刻板印象，测验表现变差

## 练习题

> 先自己作答，再展开看答案。

**Q1.** 一个 8 岁的孩子，心理年龄是 10 岁。用 ratio IQ 计算，他的 IQ 是：
A. 80　B. 100　C. 120　D. 125

> [!success]- 答案
> **D**。Ratio IQ = MA ÷ CA × 100 = 10 ÷ 8 × 100 = 125。
> - A ✗ 把 MA 和 CA 对调了。
> - C ✗ 是 12 ÷ 10 × 100 的结果。

**Q2.** 一份新的 IQ 测验，同一批人隔两周再做，分数几乎一样；但它的分数和学业、工作表现都没有关系。这份测验：
A. Reliable，但 validity 有问题　B. Valid，但 reliability 有问题　C. 既 reliable 又 valid　D. 还没有 standardisation，所以谈不上 reliability

> [!success]- 答案
> **A**。分数稳定 = reliable；预测不了它应该预测的东西 = validity 有问题。
> - B ✗ 正好相反。
> - D ✗ Reliability 和 standardisation 是两回事，没有常模也能检查分数稳不稳定。

**Q3.** 下面哪一项最能说明环境会影响 IQ 分数？
A. 同卵双胞胎的 IQ 相关比异卵双胞胎高　B. 现代化国家的 IQ 分数几十年来持续上升　C. IQ 的 heritability 约为 0.5　D. 判断智力障碍时要看适应行为

> [!success]- 答案
> **B**。Flynn effect：基因不可能在几十年里变这么多，所以是环境的作用。
> - A、C ✗ 说明的是遗传的作用。
> - D ✗ 讲的是诊断标准，和环境影响无关。

**Q4.** 按 deviation IQ（平均 100、标准差 15），IQ 85 表示：
A. 低于平均 1 个标准差　B. 低于平均 2 个标准差，符合 intellectual disability　C. 刚好在平均数上　D. 心理年龄比实际年龄小 15 岁

> [!success]- 答案
> **A**。100 − 15 = 85，低于平均 1 个标准差。
> - B ✗ 低于 2 个标准差是 70；而且判断智力障碍还要看适应行为。
> - D ✗ 把 deviation IQ 和 ratio IQ 的心理年龄混在一起了。
