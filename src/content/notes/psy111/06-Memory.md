---
course: PSY111
lecture: 6
title: Memory
created: 2026-11-19
takeaway: 记得牢不牢，关键在存进去的时候，有没有和已经知道的东西连起来。
---

# 06 Memory（记忆）

> [!question] 开场问题
> 三周前学的东西，为什么你只记得开头？忘掉的那部分，是**根本没存进去**、**存了但消失了**，还是**存着但找不到**？

## 一句话主线

记忆分三步：**encoding → storage → retrieval**。记得牢不牢，关键看 encoding 时有没有把新信息**和已有知识连起来**（deep processing / elaborative rehearsal）。连接越多，retrieval 时的线索就越多。

## 全局图

```mermaid
flowchart LR
    IN[感官输入] --> SM["Sensory memory<br/>iconic ≈0.25s · echoic 2–4s"]
    SM -->|"selective attention<br/>Broadbent filter vs Treisman attenuation"| STM["STM / Working memory<br/>7±2 · 12–30s"]
    STM -->|"maintenance rehearsal（留在 STM）"| STM
    STM -->|"rote learning（弱）<br/>elaborative rehearsal（强）"| LTM[LTM]
    LTM -->|"retrieval：recall / recognition"| OUT[想起来]
    SM -.->|decay / masking| X1((忘))
    STM -.->|decay / interference| X1
    LTM -.->|"interference / retrieval failure"| X1
```

```mermaid
flowchart TD
    LTM[Long-term memory] --> D["Declarative = explicit<br/>有意识、说得出来"]
    LTM --> N["Nondeclarative = implicit<br/>无意识、从行为看出来"]
    D --> E["Episodic<br/>个人经历：今天早餐吃了什么"]
    D --> S["Semantic<br/>事实、知识：记忆有几种"]
    N --> P["Motor skills · habits ·<br/>classically conditioned reflexes · 情绪联结"]
```

## 易混对比（选择题陷阱区）

| A | B | 区分钩子 |
|---|---|---|
| **Context**-dependent：物理环境 | **State**-dependent：生理或心理状态 | context = 场景，state = 状态 |
| **Proactive** interference：**旧的**干扰新的 | **Retroactive** interference：**新的**干扰旧的 | pro = 向前：旧的往前压到新的上；retro = 向后：新的往回压到旧的上 |
| **Anterograde** amnesia：受伤**之后**记不住新东西 | **Retrograde** amnesia：忘掉受伤**之前**的事 | retro = 往回 |
| **Recall**：几乎没有线索（简答题） | **Recognition**：线索就是答案本身（选择题） | 所以选择题比简答题容易 |
| **Broadbent** filter：没被注意的信号被**挡掉** | **Treisman** attenuation：没被注意的信号被**减弱** | cocktail party effect 推翻了 filter |
| **Maintenance** rehearsal：留在 STM | **Elaborative** rehearsal：送进 LTM（更有效） | rote learning = 用 maintenance 的方式硬塞进 LTM |
| **Massed** practice：考前一次塞完 | **Distributed** practice：分散复习（更好） | |
| **Episodic**：个人经历 | **Semantic**：一般知识 | 两者都属于 declarative |
| **H.M.**：手术切除 hippocampus，记不住新东西 | **Phineas Gage**：铁棍穿过 PFC，人格改变 | 常见错法：以为 H.M. 是被铁棍穿头 |

---

## 分节内容

> 每节只露出要点，展开看完整内容。`S12` 表示课件第 12 页。

### 1. 记忆是什么 · 三个模型 `S4–7`

Memory 是一个主动的系统：encoding（把感官信息转换成大脑能存的形式）→ storage（保存）→ retrieval（取出来）。

> [!note]- 三个模型
> - **Information-processing model**：把记忆比作电脑处理信息，分三个阶段（sensory → STM → LTM）。影响最大，但被批评把记忆当成一个个"盒子"，而研究显示记忆更像一个连续体。
> - **Parallel distributed processing (PDP)**：记忆在一个庞大的神经网络里**同时**进行，所以能一次提取一个记忆的多个方面，反应更快。
> - **Levels-of-processing model**：按**意义**加工（deep）的信息，比只按**声音或外形**加工（shallow）的信息记得更久、更牢。

- ⚠️ Shallow 是按**外形**（structural）或**声音**（phonemic）加工。Iconic 是视觉的 sensory memory，不是加工层次。

### 2. Sensory memory `S11–15`

原始感官信息只停留极短时间。

| | Iconic（视觉） | Echoic（听觉） |
|---|---|---|
| 容量 | 一眼能看到的全部 | 一瞬间能听到的，比 iconic 小 |
| 时长 | 约 0.25 秒 | 约 2–4 秒 |

> [!note]- 细节
> - **Masking**：iconic memory 里的信息很快被新信息挤掉。
> - **Eidetic imagery**：罕见的能力，能把视觉影像保持 30 秒以上（最长约 4 分钟），清晰得像还在看着它。和"过目不忘"不是一回事。
> - **为什么需要 iconic memory？** 弥补眼球的微小跳动，让世界看起来是稳定连续的；同时给大脑时间判断这个信息要不要进入意识。
> - **Echoic memory 的生活例子**：你在发呆，妈妈问了你一句话，你过了一会儿才反应过来，但还能"回放"她说了什么。

> [!example]- 实验卡：Sperling (1960) `S14`
> - **问题**：看一眼之后，iconic memory 里到底存了多少东西？
> - **做法**：3×3 的字母方格闪现一下。(a) 要求报告全部字母；(b) 方格消失后响一个提示音，不同音高对应不同的行，只报告那一行。
> - **结果**：(a) 平均只能报约 4 个；(b) 无论提示哪一行，都能报出来；提示音越晚，报出的越少。
> - **所以**：iconic memory 存下了**整个方格**（容量大），但不到 1 秒就消退（时长极短）。"只报得出 4 个"是因为报告时其余的已经消失了。

### 3. Selective attention：sensory → STM 的闸门 `S18`

决定哪些感官信息能进入 STM。

> [!note]- 两个模型 + 推翻证据
> - **Broadbent's filter model**：瓶颈在 sensory memory 和 STM 之间，大脑预先筛选"重要的"（像医院急诊分诊），其余的**被挡掉**。
> - **它解释不了 cocktail party effect**：你专心和朋友聊天，背景里有人提到你的名字，你会听见。如果背景声音早就被挡掉了，你不可能听见。
> - **Treisman's attenuation model**：两阶段。① 先按简单的物理特征过滤，没被选中的信号被**减弱**（attenuated），但没有被删掉；② 只有达到"重要性门槛"的才被加工。你的名字主观上很重要，所以即使被减弱了也能穿过去。
> - 例子：睡着的妈妈听到宝宝哭会醒，听到狗叫不会。

### 4. STM 与 working memory `S21–23`

STM：使用信息时短暂保存它的地方。**容量 7±2**（Miller's magic number），**不复述约维持 12–30 秒**，主要以**声音**形式编码。

> [!note]- 细节
> - **Digit-span test**：念一串数字，让人按顺序复述，用来测 STM 容量。
> - **Chunking**：把零碎信息组合成有意义的单元，就能在 STM 里放更多东西（例如电话号码分段）。新研究认为，不用 chunking 的话，实际容量可能只有 3–5 个。
> - **容易受干扰**：数数被打断就得重来；信息超过容量时也会互相干扰。
> - 因为 STM 主要靠声音编码，所以人在脑子里会"自言自语"。
> - **Maintenance rehearsal**：在脑中反复念，把信息**留在 STM**。

> [!note]- Working memory（Baddeley & Hitch, 1974）
> - 对 STM 的**更新概念**：STM 不只是一个被动的"仓库"，而是一个**主动加工**信息的系统。
> - 部件：**central executive**（老板，协调其他部件）、**phonological loop**（声音）、**visuo-spatial sketchpad**（图像和空间）、**episodic buffer**（把各部分的信息和 LTM 里的相关内容整合起来；Baddeley 在 2000 年补上的部件）。
> - 例子：读小说时，sketchpad 在脑中构建人物和场景，phonological loop 在"朗读"对白。

### 5. STM → LTM：怎么存进去 `S26`

- **Rote learning**：用 maintenance rehearsal 反复念，硬塞进 LTM。效率低，因为只留下一种线索（声音）。例子：字母表第 15 个是什么？大多数人得从头唱一遍。
- **Elaborative rehearsal**：把新信息和已经知道的东西联系起来，让它有意义。这样会**增加 retrieval cue**，对应 levels-of-processing 里的 deep processing。
- （课外补充）把信息和**你自己**联系起来（self-reference）是最强的一种深层加工。

### 6. LTM：分类与组织 `S26–32`

容量理论上无限，存的时间"或多或少是永久的"，有意义、重要的信息存得更久。分类见上方 LTM 结构图。

> [!note]- Nondeclarative（implicit）细节
> - 不进入意识，但会影响行为，所以能推断出它的存在。例子：试着不用手解释怎么系鞋带；学会骑车就一辈子不会忘。
> - 小时候被狗吓过，长大后不记得这件事，却一直怕狗：情绪联结属于 nondeclarative。
> - **Amygdala** 负责情绪联结（例如恐惧）；**cerebellum** 负责条件反射、技能和习惯。

> [!note]- Declarative（explicit）细节
> - **Semantic**：一般知识，通常在正式教育里学到。
> - **Episodic**：个人经历，别人无法直接得知。会不断被更新修改，只有特别有意义的才会长期保留。
> - （讲者备注）研究显示女性提取 episodic memory 略强，可能因为编码时用了更多语言线索；semantic 方面没有性别差异。

> [!example]- 实验卡：Semantic network model（Collins & Quillian, 1969）`S31–32`
> - **问题**：LTM 存了近乎无限的信息，为什么提取还这么快？
> - **做法**：让人判断"金丝雀是鸟吗？""金丝雀是动物吗？"，记录反应时间。
> - **结果**：判断"是动物"比判断"是鸟"慢。
> - **所以**：LTM 按意义组织成网络，相关概念存得"很近"。从 canary 到 bird 只需要跨一个节点，到 animal 要跨两个。PDP model 进一步补充：整个网络是**并行**提取的。

### 7. Retrieval：怎么取出来 `S34–38`

**存进去时带的线索越多，越容易取出来。** 想不起来，往往是存的时候就没处理好。

> [!note]- Encoding specificity
> 如果提取时的条件和形成记忆时一样，就更容易想起来。
> - **Context-dependent learning**：**物理环境**。例子：潜水员在水下背的单词，在水下考得更好（Godden & Baddeley, 1975，课件没写名字）；走进另一个房间就忘了要干什么，回到原来的房间又想起来。
> - **State-dependent learning**：**生理或心理状态**。例子：吵架生气的时候，特别容易想起对方所有让你生气的事。

- ⚠️ Context / state-dependent 是 **encoding specificity** 的两种，不是 recall 的分类。

> [!note]- Recall vs recognition
> - **Recall**：线索很少，要靠自己把信息"拉"出来，例如简答题、填空题。失败就是 **retrieval failure**，比如 **tip-of-the-tongue（TOT）**：知道这个词几个字、什么字母开头，就是说不出来。对策是先别想了，大脑会在后台继续找，过一会儿它会自己冒出来。
> - **Recognition**：线索就是答案本身，你只需要判断"见没见过"，例如选择题、判断题。对人脸特别准，但容易出现 **false positive**（以为认得其实没见过），目击证人就常犯这种错。

> [!note]- Serial position effect `S38`
> - 一串信息里，开头和结尾比中间记得好。
> - **Primacy effect**：开头的信息有更多复述时间，进了 LTM。
> - **Recency effect**：结尾的信息还在 STM 里，马上回忆时最容易想起来。延迟回忆时这个效应就消失了。
> - 应用：面试时排第一个或最后一个更容易被记住；复习时把内容切成小块，减少"中间"的部分。

### 8. Automatic encoding · flashbulb memory `S40`

有些信息几乎不用费力就进了 LTM，例如"今天路上车多不多"。

> [!note]- Flashbulb memory
> - 意外且情绪强烈的事件会被自动编码，例如听到重大新闻时你在哪里；也包括个人经历，比如初次约会、尴尬时刻。
> - 机制：强烈情绪促使激素分泌，增强 LTM 的形成。
> - **但是**：这种记忆感觉非常清晰，却和普通记忆一样会衰退、会被改写。**清晰不等于准确**，这一点连接下一节的重构记忆。

### 9. 记忆是重构的 `S42–43`

每次提取，记忆都会被**重新构建**（constructive processing），可能被新信息改写。

> [!note]- 细节
> - **Hindsight bias**：用后来知道的信息改写原来的记忆，以为自己"早就知道"。
> - **Misinformation effect**：事件发生后接收到的误导信息，会改变对事件本身的记忆。
> - **False memory syndrome**：通过别人的暗示（常在催眠状态下）形成错误或虚假的记忆。但虚假记忆**必须看起来合理**才容易形成。

> [!example]- 实验卡：Pezdek & Hodge (1999)
> - **问题**：任何虚假记忆都能被植入吗？
> - **做法**：给孩子看 5 段童年事件的描述，告诉他们全是真的，其实有 2 段是假的：一段合理（在商场走丢），一段不合理。
> - **结果**：合理的假事件更容易被"记起来"。
> - **所以**：虚假记忆必须**看起来可能发生过**。不过后来的研究发现，给出虚假反馈也能让不合理的事件变得"合理"。

### 10. 遗忘 `S44–49`

> [!example]- 实验卡：Ebbinghaus 遗忘曲线 `S45–46`
> - **问题**：遗忘是按什么规律发生的？
> - **做法**：用无意义音节（例如 GEX、WOL）避免语言联想的帮助，背下一串后隔不同时间测试。
> - **结果**：学完后**第一个小时忘得最快**，之后趋于平稳。
> - **所以**：分散复习（distributed practice）比考前一次塞完（massed practice / cramming）效果好。

**遗忘的四种原因**：

| 原因 | 意思 | 主要发生在 |
|---|---|---|
| Encoding failure | 根本没存进去（没注意或受干扰） | 例如：路上经过的 5 辆车是什么型号？ |
| Decay / disuse | 记忆痕迹因为长时间不用而消退 | Sensory、STM；LTM 用 disuse 来解释，但解释不了多年后仍能想起的记忆 |
| Interference | proactive：旧的干扰新的（旧电话号码）；retroactive：新的干扰旧的 | LTM |
| Retrieval failure | 存着，但找不到（TOT） | LTM |

> [!note]- 补充
> - **Adaptive forgetting**：压制不再需要的信息，让需要的更容易被提取。遗忘有它的用处。
> - **Hyperthymesia**：能极其详细地回忆过去每一天。

### 11. 记忆的神经基础 `S50–58`

**Hippocampus 负责形成新的 declarative 长期记忆**，这是本节最重要的一句。

> [!note]- 脑区分工 `S52`
> | 脑区 | 作用 |
> |---|---|
> | Hippocampus | 形成新的 semantic 和 episodic 记忆 |
> | Amygdala | 形成新的情绪记忆 |
> | Cerebellum、motor cortex | 存储 procedural（技能）记忆 |
> | Prefrontal cortex | STM |
> | Frontal lobe | 存储 semantic 和 episodic 记忆 |
> | Temporal lobe | 形成和存储 semantic、episodic 记忆；参与 STM 中新信息的处理 |
> | Posterior parietal cortex | 提取 episodic 记忆 |

> [!note]- Consolidation · LTP
> - **Consolidation**：记忆形成时神经元结构和功能发生的变化。快的几分钟（记住一个名字），慢的几年（学一门语言）。**睡眠**对它很重要。
> - **Long-term potentiation（LTP）**：反复刺激使突触的受体数量和敏感度发生变化，是 consolidation 的一部分。

> [!example]- 实验卡：Patient H.M. `S55`
> - **背景**：严重癫痫，切除了双侧 hippocampus 和相邻的内侧颞叶结构。
> - **结果**：再也无法形成新的 declarative 记忆（semantic 和 episodic 都不行），但 **nondeclarative 记忆完好**。
> - **所以**：① hippocampus 是形成新的 declarative 记忆的关键；② declarative 和 nondeclarative 是**两个独立的系统**，这是 LTM 要分成两大类的证据。

- ⚠️ 不要和 **Phineas Gage** 混：Gage 是铁棍穿过头、伤到 PFC、人格改变（[[11-Anatomy of the Nervous System]]）；H.M. 是**手术**切除 hippocampus，记不住新东西。

> [!note]- 失忆症 `S56–58`
> - **Retrograde amnesia**：忘掉受伤**之前**的事。常见于事故和电休克治疗，因为 consolidation 被打断了。类比：电脑每 5 分钟自动保存一次，死机时最后 5 分钟的工作就丢了。
> - **Anterograde amnesia**：受伤**之后**无法形成新的长期记忆，可能由 hippocampus 损伤引起（例如 H.M.）。
> - **Alzheimer's disease**：最常见的老年痴呆类型。先出现 anterograde，后来也出现 retrograde。早期 hippocampus 中产生 acetylcholine 的神经元会退化。药物只能减缓，不能逆转。风险因素：高胆固醇、高血压、吸烟、肥胖、2 型糖尿病、缺乏运动。
> - **Infantile amnesia**：想不起 3 岁以前的事。最早的记忆可能是 implicit 的，很难意识到；explicit 记忆要等 hippocampus 发育成熟、语言能力出现之后才形成。

---

## 跨课链接

- **[[12-Sensation and Perception]]**：sensory memory 是知觉的入口；bottom-up / top-down processing 属于这一课。
-  **[[07-08 Learning]]**：classically conditioned reflexes 存在 nondeclarative memory 里。
- **[[10-Nerve Cells and Synapses]]**：glutamate 参与 learning、memory formation、synaptic plasticity；hippocampus 里的 ACh 参与记忆，所以 Alzheimer's 早期 ACh 神经元退化会影响记忆（Synapses 课件 S31–32）。LTP 就是突触层面的可塑性。
-  **[[11-Anatomy of the Nervous System]]**：hippocampus、amygdala、cerebellum 的位置。
-  **[[05-Motivation and Emotion]]**：amygdala 与情绪；flashbulb memory 背后的情绪机制；压力会损害记忆（`S36`）。

## 用在学习上

- **选择题考 recognition，简答题考 recall。** Recall 更难，所以复习时合上笔记、自己讲一遍，比看着笔记读更有效。看着笔记读只是 recognition，容易让人以为自己已经会了。
- **复习不要每次都从第一页开始**（serial position effect）：中间的部分最容易被忽略，可以从中段或后段开始。
- **分几天复习，比考前一晚塞完好**（distributed practice，见 Ebbinghaus 遗忘曲线）。
- **把新概念和学过的东西连起来**，例如在笔记里互相链接、举自己生活里的例子，就是 elaborative rehearsal：连接越多，retrieval cue 越多。

## 延伸问题

> [!question]- Working memory 和 STM 是同一个东西吗？
> 指的是同一段很短的记忆，但看法不同。传统的 STM 像一个**仓库**，信息放进去，等着被复述或者消失。Baddeley & Hitch 的 working memory 把它看成一张**工作台**：信息在这里被主动加工，比如心算、边读边理解句子。所以 working memory 被看作 STM 的更新概念，不是另一个独立的系统。

> [!question]- Nondeclarative memory 也能再细分吗？
> 可以，常见的有三种：**procedural memory**（技能和习惯，例如打字、骑车）、**条件化的反应**（例如闻到牙医诊所的味道就紧张）、**priming**（之前接触过的信息，会在不知不觉中让人更快认出相关的东西）。
> 一个好记的分法：declarative 是能「说出来」的（知识 + 经历），nondeclarative 是说不出来、但「做得出来」的（技能 + 条件反应）。

> [!question]- 为什么「记忆宫殿」（method of loci）有效？
> 做法是想象自己走过一个很熟悉的地方，把要记的东西一件件"放"在沿路的位置上，回忆时再在脑中走一遍。它把每个项目都绑在一个具体的位置和画面上，等于给信息加了 **retrieval cue**（第 7 节），也是一种 elaborative rehearsal：新信息被接到已经牢牢记住的东西上。

> [!question]- 专家的记忆力是不是全面都比较好？
> 不是。Chase & Simon (1973) 让象棋高手和新手看棋盘几秒后复原：真实棋局，高手复原得好得多；棋子随机摆放时，高手的优势基本消失，和新手差不多。高手强在 **chunking**：他们能把整组棋子看成一个熟悉的局面（schema），一次记住一大块。记忆力的优势只出现在自己熟悉的领域里。

> [!question]- 被误导信息改写过的记忆，还能找回原来的版本吗？
> 常用一个比喻：记忆像一杯水，新信息像滴进去的颜料，混进去之后，很难再把原来的那杯水单独分离出来。这就是 constructive processing 和 misinformation effect（第 9 节）：人通常分不出哪些细节是原来的，哪些是后来加进去的。所以收集目击证词时，要尽早问，并且用不带暗示的问题。

## 术语

- **Encoding** :: 把感官信息转换成大脑能存的形式
- **Storage** :: 把信息保存起来
- **Retrieval** :: 把存着的信息取出来
- **Iconic memory** :: 视觉的 sensory memory：容量大，不到 1 秒就消退
- **Echoic memory** :: 听觉的 sensory memory，约 2–4 秒
- **Selective attention** :: 决定哪些感官信息能进入 STM
- **Cocktail party effect** :: 没在注意的声音里出现自己的名字也能听见；推翻 Broadbent 的 filter model
- **Short-term memory (STM)** :: 容量 7±2，不复述约 12–30 秒，主要以声音编码
- **Working memory** :: Baddeley & Hitch：主动加工信息的 STM，由 central executive 协调
- **Central executive** :: working memory 的"老板"：分配注意、协调其他部件
- **Chunking** :: 把零碎信息组成有意义的单元，在 STM 里放更多
- **Maintenance rehearsal** :: 在脑中反复念，把信息留在 STM
- **Elaborative rehearsal** :: 把新信息和已有知识联系起来，送进 LTM
- **Levels-of-processing model** :: 按意义加工（deep）比按外形或声音（shallow）记得更牢
- **Declarative memory** :: 有意识、说得出来的记忆：episodic + semantic
- **Episodic memory** :: 个人经历，有时间和地点
- **Semantic memory** :: 一般知识和事实
- **Nondeclarative memory** :: 无意识、从行为看出来：procedural（技能）、priming、条件化的情绪反应
- **Encoding specificity** :: 提取时的条件和编码时一样，更容易想起来
- **Context-dependent learning** :: 物理环境相同时更容易回忆
- **State-dependent learning** :: 生理或心理状态相同时更容易回忆
- **Primacy effect** :: 一串信息的开头记得好，因为复述得多、进了 LTM
- **Recency effect** :: 一串信息的结尾记得好，因为还在 STM；延迟回忆就消失
- **Flashbulb memory** :: 情绪强烈事件的生动记忆；清晰不等于准确
- **Misinformation effect** :: 事后的误导信息改变对事件的记忆
- **Proactive interference** :: 旧的记忆干扰新的学习
- **Retroactive interference** :: 新的学习干扰旧的记忆
- **Retrieval failure** :: 记忆存着但取不出来，例如 tip-of-the-tongue
- **Consolidation** :: 记忆形成时 neuron 结构和功能的变化；睡眠很重要
- **Long-term potentiation (LTP)** :: 反复刺激使 synapse 的 receptor 数量和敏感度改变
- **Retrograde amnesia** :: 忘掉受伤之前的事
- **Anterograde amnesia** :: 受伤之后无法形成新的长期记忆

---

## 自测题

> 先自己作答，再展开看答案。

**Q1.** 小明在图书馆背书，考试也在图书馆进行，结果比在别处考得好。这是：
A. State-dependent learning　B. Context-dependent learning　C. Proactive interference　D. Recency effect

> [!success]- 答案
> **B**。图书馆是**物理环境**。如果题目改成"背书时喝了咖啡，考试时也喝咖啡"，那就是 state-dependent。

**Q2.** 你换了新手机号，但每次报号码时总是先冒出旧号码。这是：
A. Retroactive interference　B. Proactive interference　C. Encoding failure　D. Decay

> [!success]- 答案
> **B**。**旧的**干扰新的，属于 proactive。

**Q3.** Sperling 的 partial-report 实验最主要的结论是：
A. Iconic memory 的容量约为 4 项　B. Iconic memory 的容量很大但持续时间很短　C. Echoic memory 比 iconic memory 持续更久　D. 注意力决定了 iconic memory 的容量

> [!success]- 答案
> **B**。A 是 whole-report 的表面结果，正是被 partial report 推翻的误解。C 本身是对的，但不是这个实验的结论。

**Q4.** 哪个现象最直接地挑战了 Broadbent 的 filter model？
A. Chunking　B. Cocktail party effect　C. Masking　D. Tip-of-the-tongue

> [!success]- 答案
> **B**。你专心聊天时，还能听见背景里有人叫你的名字：没被注意的信号并没有被完全挡掉，只是被减弱了（Treisman 的 attenuation model）。Chunking、masking、tip-of-the-tongue 都和注意的过滤无关。

**Q5.** H.M. 切除 hippocampus 后，最可能**保留**哪种能力？
A. 记住新认识的人的名字　B. 记住今天早餐吃了什么　C. 通过练习学会一项新的手部技能　D. 学会一个新的历史事实

> [!success]- 答案
> **C**。motor skill 属于 nondeclarative 记忆。A、B、D 都需要形成新的 declarative 记忆。

**Q6.** 一个人车祸后想不起车祸前几个小时发生的事，但能正常记住住院期间发生的事。这是：
A. Anterograde amnesia　B. Retrograde amnesia　C. Infantile amnesia　D. Alzheimer's disease

> [!success]- 答案
> **B**。忘的是**之前**的事；consolidation 被打断了。

**简答题练习**：用 levels-of-processing model 解释，为什么"把新知识和自己的经历联系起来"比"反复抄写"记得更牢。要求用到 elaborative rehearsal、maintenance rehearsal、retrieval cue 这三个术语。

> [!success]- 参考要点
> 反复抄写属于 shallow processing / maintenance rehearsal（rote learning），只按外形或声音加工，留下的 retrieval cue 很少，提取时几乎要原样重现。联系自己的经历属于 deep processing / elaborative rehearsal，按意义加工，把新信息接到已有知识网络上，产生多条 retrieval cue，所以更容易提取、保持得更久。
