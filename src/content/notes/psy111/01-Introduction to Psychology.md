---
course: PSY111
lecture: "1"
title: Introduction to Psychology
created: 2026-12-07
takeaway: 心理学用科学方法研究行为和心理过程；同一个行为，换一个视角会有不同的观点。
---

# 01 Introduction to Psychology（心理学导论）

> [!question] 开场问题
> 同一个学生考前极度紧张，结果考砸了。psychoanalysis 会说是无意识的冲突，behaviorism 会说是学来的反应，biopsychology 会说是 sympathetic arousal 和 hormones。**谁对？**为什么心理学要同时保留这么多种解释？

## 一句话主线

Psychology 是对 **mind and behaviour** 的**科学**研究。它从 Wundt 1879 年的实验室开始，经过 structuralism、functionalism、Gestalt、psychoanalysis、behaviorism 几个学派的争论，变成今天并存的**七个 perspectives**。没有一个视角能单独解释所有行为，所以要结合起来看。所有研究都靠 scientific method，并且受 ethics 约束。

## 全局图

```mermaid
flowchart LR
    W["Wundt 1879<br/>Leipzig 第一个实验室<br/>objective introspection"] --> ST["Structuralism<br/>Titchener：心智由什么组成"]
    W --> FN["Functionalism<br/>James：心智有什么用"]
    ST -.反对.-> GS["Gestalt<br/>Wertheimer：整体大于部分之和"]
    FN --> BH["Behaviorism<br/>Watson：只研究看得见的行为"]
    PA["Psychoanalysis<br/>Freud：unconscious、童年"] --> PD[Psychodynamic]
    BH --> B2[Behavioural]
    PA -.反动.-> HU["Humanistic<br/>第三势力"]
    BH -.反动.-> HU
    GS --> CG[Cognitive]
    subgraph 今天的七个 perspectives
    PD
    B2
    HU
    CG
    SC[Sociocultural]
    BIO[Biopsychological]
    EV[Evolutionary]
    end
```

## 易混对比（选择题陷阱区）

| A | B | 区分钩子 |
|---|---|---|
| **Structuralism**：心智**由什么组成**（Titchener） | **Functionalism**：心智**有什么用**，怎样帮人适应（James） | structure = 结构，function = 功能 |
| **Wundt**：objective introspection，第一个实验室 | **Titchener**：Wundt 的学生，把想法带到美国，建立 structuralism | Wundt 是"心理学之父" |
| **Evolutionary**：所有人类**共有**的特征有什么生存价值 | **Biopsychological**：行为背后的**身体事件**（基因、hormones、nervous system） | evolutionary 问"为什么会演化出来"，bio 问"身体里发生了什么" |
| **Humanistic**：第三势力 | **Psychodynamic**：psychoanalysis 的现代版 | humanistic 是对 psychoanalysis **和** behaviorism 两个的反动 |
| **Cognitive neuroscience**：思考时**大脑的生理变化** | **Cognitive psychology**：记忆、思维、语言等心理过程 | 前者是后者的一部分 |
| **Scientific approach**：减少偏差和测量误差的系统 | **Critical thinking**：对说法做出有理据的判断 |  |

---

## 分节内容

### 1. 心理学是什么

**Psychology**：对**心智与行为**的科学研究（APA）。包括：用观察、实验、检验和分析进行**科学探究**；从生物、认知、情绪、个人、社会等**多个视角**看行为；领域很广（认知、发展、社会、人格、临床、咨询、健康、教育、工业组织等）；**研究**和**应用**都有。

### 2. 历史：六个学派

| 人物 | 学派 | 关键词 |
|---|---|---|
| Wilhelm Wundt | （心理学之父） | **objective introspection**（客观地检查、测量自己的思想和心理活动）；**1879 年在 Leipzig 大学**成立第一个心理学实验室；意识可以拆成思想、经验、情绪等基本元素 |
| Edward Titchener | **Structuralism** | Wundt 的学生，把思想带到**美国**；研究心智的**结构**：经验 = sensations、images、affections；20 世纪初就**消失**了 |
| William James | **Functionalism** | 心智怎样帮助人**适应**、生活、工作、玩乐；写了 *Principles of Psychology*；影响教育心理学和工业组织心理学 |
| Max Wertheimer | **Gestalt** | **整体大于部分之和**；感觉和知觉不能拆成小元素来研究；后来成为认知心理学的一部分 |
| Sigmund Freud | **Psychoanalysis** | 病人有找不到生理原因的神经症；提出**无意识**；被压抑的冲动造成神经症；强调**童年经验**；现代心理治疗的基础 |
| John B. Watson | **Behaviorism** | 只研究**看得见、能测量**的行为；基于 **Pavlov** 的conditioned reflex；认为恐惧症是**学来的**；**Little Albert**：让婴儿害怕白老鼠 |

- ⚠️ Structuralism（结构：心智由什么组成）vs functionalism（功能：心智有什么用）。
- Little Albert 的完整版本：白老鼠（NS）和巨响（UCS）配对 → Albert 害怕老鼠（CR）→ 之后连兔子、狗、毛大衣都怕（generalization）。结论：情绪反应可以通过 classical conditioning 学会。以今天的标准，这个实验是**不道德**的。

> Little Albert 的完整实验卡在 [[07-08 Learning]]（classical conditioning 那一节）。

### 3. 现代七大视角

| 视角 | 核心 | 代表人物 |
|---|---|---|
| Psychodynamic | 精神分析的现代版；关注**自我感**的发展和行为背后的**动机**（不只是性） | Jung、Anna Freud、Erikson |
| Behavioural | 随意行为怎样被学会；**reinforcement** | B. F. Skinner（operant conditioning） |
| Humanistic | 「**第三势力**」：对精神分析**和**行为主义的反动；**free will**；**self-actualisation** | Maslow、Rogers |
| Cognitive | 记忆、智力、知觉、思维、解决问题、语言、学习；包括 **cognitive neuroscience**（思考时大脑和神经系统的生理变化） | Piaget |
| Sociocultural | 社会行为和文化的关系：social psychology + cultural psychology；跨文化研究 |  |
| Biopsychological | 行为来自**身体里的生物事件**：基因、hormones、神经系统活动；动物研究、病人研究 |  |
| Evolutionary | 所有人类共有的**普遍**心理特征的生物基础；行为有**适应 / 生存价值** |  |

课件的讨论题（很可能变成简答题）：一个学生考前极度紧张、结果考砸了，各视角怎么解释？见下面的延伸问题。没有一个视角能完整解释，所以要结合多个视角。

### 4. 科学方法与伦理

- **Scientific approach**：收集数据时减少偏差和测量误差的系统。**Critical thinking**：对说法做出有理据的判断。
- 心理学的目标（课件图片）：**describe、explain、predict、control** 行为。
- 步骤（课件图片）：发现问题 → 提出**假设** → 检验假设 → 得出结论 → 报告结果。
- **Institutional review boards**：由心理学家或其他专业人员组成，审查每个研究提案的**安全性**和对参与者的照顾。
- 常见伦理原则：参与者的权益要和研究对科学的价值相权衡；**informed** decision；**deception** 必须有正当理由；可以**随时退出**；要保护参与者免受风险或明确告知风险；必须 **debrief**；数据**保密**；出了不良后果，研究者要负责发现和纠正。
- **动物研究**：可以回答无法用人做的问题；要避免不必要的痛苦；只有约 **7%** 的心理学研究用动物。

- 伦理要掌握到什么程度：把上面这串原则能**列出来**，知道 IRB 是做什么的，能举出 Little Albert 作为不道德的例子，就够了。

---

## 跨课链接

- **[[07-08 Learning]]**：Watson 的 behaviorism 和 Little Albert 就是 classical conditioning；Skinner 的 behavioural perspective 就是 operant conditioning。
- **[[02-03 Personality]]**：Freud 的 psychoanalysis、humanistic 的 Maslow 和 Rogers 在人格那章展开。
- **[[12-Sensation and Perception]]**：Gestalt 学派的"整体大于部分之和"变成了知觉组织原则。
- **[[09-Language and Thought]]**：cognitive perspective 研究的思维、语言、解决问题。
- **[[04-Intelligence]]**：同一套 scientific method 用在智力测验的 reliability 和 validity。
- **[[05-Motivation and Emotion]]**：考前紧张那道讨论题，用 Yerkes-Dodson law 和情绪理论可以讲得更细。

## 用在学习上

- 回答「某个行为为什么会发生」这类简答时，轮流用几个视角各解释一句：biopsychological 看身体（例如 sympathetic arousal），cognitive 看想法，behavioural 看过去得到的后果。没有一个视角能单独解释全部行为，结合起来答案才完整。
- 读到网上的"心理学说法"时，先用科学方法的标准问一遍：证据是什么？有没有对照？样本是哪些人？

## 延伸问题

> [!question]- 同一个行为，七个视角分别怎么解释？
> 以"考前极度紧张、结果考砸"为例：
> - **Biopsychological**：sympathetic nervous system 被激活、压力激素升高，影响注意和记忆。
> - **Cognitive**："我一定会考砸"的想法占用了 working memory。
> - **Behavioural**：以前紧张时逃避复习反而让人松一口气，逃避被强化了。
> - **Psychodynamic**：考试唤起了潜意识里对失败、对父母期望的焦虑。
> - **Humanistic**：把自我价值绑在分数上，考试就变成了对"我值不值得"的审判。
> - **Sociocultural**：家庭和文化把考试成绩看得很重，压力来自环境。
> - **Evolutionary**：面对威胁时的警觉反应原本有生存价值，只是用在考试上就过头了。

---

## 术语

- **Psychology** :: 对 mind 和 behaviour 的科学研究（APA）
- **Objective introspection** :: Wundt 的方法：客观地检查、测量自己的思想和心理活动
- **Structuralism** :: Titchener：研究心智的结构，经验 = sensations、images、affections
- **Functionalism** :: James：研究心智怎样帮人适应、生活、工作
- **Gestalt psychology** :: Wertheimer：整体大于部分之和，知觉不能拆成小元素研究
- **Psychoanalysis** :: Freud：压抑在 unconscious 里的冲动造成 neurosis，强调童年经验
- **Behaviorism** :: Watson：只研究看得见、能测量的行为；恐惧症是学来的
- **Psychodynamic perspective** :: psychoanalysis 的现代版，关注 sense of self 的发展和行为背后的动机
- **Humanistic perspective** :: "第三势力"，强调 free will 和 self-actualisation（Maslow、Rogers）
- **Cognitive neuroscience** :: 研究思考时大脑和 nervous system 的生理变化
- **Sociocultural perspective** :: social psychology + cultural psychology：社会和文化怎样影响行为
- **Biopsychological perspective** :: 行为来自身体里的生物事件：基因、hormones、nervous system
- **Evolutionary perspective** :: 所有人类共有的心理特征的生物基础，它们有适应或生存价值
- **Critical thinking** :: 对说法做出有理据的判断
- **Institutional review board (IRB)** :: 审查研究提案的安全性和对参与者照顾的委员会
- **Informed consent** :: 参与者在知道研究内容和风险后自愿同意
- **Debriefing** :: 研究结束后向参与者说明真实目的，尤其是用了 deception 的时候

## 练习题

> 先自己作答，再展开看答案。

**Q1.** 一位研究者认为，考前焦虑来自"我一定会考砸"这类想法占用了注意力。这属于哪个视角？
A. Biopsychological　B. Cognitive　C. Behavioural　D. Psychodynamic

> [!success]- 答案
> **B**。看的是想法和思维过程，所以是 cognitive。
> - A ✗ 看身体里的生物事件（hormones、神经系统）。
> - C ✗ 看过去的强化和后果。
> - D ✗ 看潜意识里的冲突和动机。

**Q2.** Structuralism 和 functionalism 的主要区别是：
A. Structuralism 研究意识由哪些元素组成；functionalism 研究心理过程怎样帮助人适应环境　B. Structuralism 研究行为怎样被强化；functionalism 研究潜意识　C. Structuralism 由 William James 提出；functionalism 由 Titchener 提出　D. Structuralism 反对研究意识；functionalism 只研究看得见的行为

> [!success]- 答案
> **A**。Structuralism（Titchener）拆解意识的"结构"，functionalism（James）问心理过程"有什么用"。
> - B ✗ 强化是 behaviourism，潜意识是 psychodynamic。
> - C ✗ 两个人对调了。
> - D ✗ 描述的是 behaviourism。

**Q3.** 下面哪一项**不符合**研究伦理？
A. 参加者可以随时退出　B. 用了欺骗的研究，结束后要做 debriefing　C. 研究开始前要取得 informed consent　D. 为了结果可靠，不告诉参加者研究可能有的风险

> [!success]- 答案
> **D**。参加者有权知道研究可能带来的风险，才能决定要不要参加。
> - A、B、C 都是伦理要求。

**Q4.** Humanistic perspective 被称为心理学的「第三势力」，是因为它：
A. 是继 structuralism 和 functionalism 之后的第三个学派　B. 不同意 psychoanalysis 和 behaviourism 对人的看法，强调 free will 和 self-actualisation　C. 结合了 biopsychological 和 evolutionary 两个视角　D. 是第三个使用科学方法的学派

> [!success]- 答案
> **B**。前两股势力是 psychoanalysis 和 behaviourism，humanistic 是对两者的反动。
> - A ✗ 第三势力说的不是学派出现的顺序。
> - C、D ✗ 和"第三势力"的意思无关。
