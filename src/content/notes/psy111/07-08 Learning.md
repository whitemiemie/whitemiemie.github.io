---
course: PSY111
lecture: "7–8"
title: Learning
created: 2026-12-07
takeaway: Classical conditioning 学的是刺激和刺激的联系，operant conditioning 学的是行为和后果的联系；学会了不一定会表现出来。
---

# 07–08 Learning（学习）

> [!question] 开场问题
> 一听到牙医钻头的声音你就紧张，可声音本身并不会痛；手机一响你就忍不住拿起来看。这两种"学会"有什么不同？还有：一个孩子看别人打 Bobo 娃娃，自己没有动手，他算学会了吗？

## 一句话主线

Learning 是经验带来的**相对持久**的行为改变。有三条路：**classical conditioning** 学会把一个刺激和另一个联系起来，反应是**不随意**的（Pavlov）；**operant conditioning** 学会行为和**后果**的关系，行为是**随意**的（Thorndike、Skinner）；**cognitive learning** 说明学习可以发生在脑子里、不马上表现出来（Tolman、Köhler、Seligman、Bandura）。

## 全局图

```mermaid
flowchart TD
    L[Learning] --> CC["Classical conditioning<br/>Pavlov · 不随意反应<br/>关键：之前的刺激"]
    L --> OC["Operant conditioning<br/>Thorndike · Skinner · 随意行为<br/>关键：之后的后果"]
    L --> CO["Cognitive learning<br/>学会了不一定马上表现"]
    CC --> CC1["UCS → UCR<br/>NS + UCS 反复配对<br/>CS → CR"]
    CC --> CC2["generalization · discrimination<br/>extinction · spontaneous recovery"]
    OC --> OC1["reinforcement ↑ · punishment ↓<br/>positive = 加上 · negative = 拿走"]
    OC --> OC2["schedules：FR · VR · FI · VI"]
    CO --> CO1["Tolman：latent learning<br/>Köhler：insight<br/>Seligman：learned helplessness<br/>Bandura：observational learning"]
```

## 易混对比（选择题陷阱区）

| A | B | 区分钩子 |
|---|---|---|
| **NS**：配对**前**的铃声 | **CS**：配对**后**的铃声 | 同一个刺激的两个阶段 |
| **UCR**：天生的反应 | **CR**：学来的反应 | 同一类反应，触发物不同 |
| **Generalization**：对**相似**刺激也反应 | **Discrimination**：只对原来的 CS 反应 |  |
| **Extinction**：CS 一直没有 UCS → CR 消失 | **Spontaneous recovery**：休息后 CR 又短暂出现 |  |
| **Higher-order conditioning**：用**已学会的 CS** 训练新的 CS | **Generalization**：**相似**的刺激也引起 CR | 常见错法：把相似刺激引起的反应当成 higher-order。题目里没有两层配对就不是它 |
| **Positive reinforcement**：加上愉快的 | **Negative reinforcement**：拿走不愉快的 | 两个都让行为**变多** |
| **Negative reinforcement**：行为变多 | **Punishment**：行为变少 | negative 的意思是"拿走"，不是"坏" |
| **Positive punishment**：加上不愉快的 | **Negative punishment**：拿走想要的 |  |
| **Negative reinforcement**：拿走**不愉快**的，行为变多 | **Negative punishment**：拿走**想要**的，行为变少 | 拿走手机让他少玩 = negative punishment |
| **Primary reinforcer**：满足生理需要 | **Secondary reinforcer**：和 primary 配对后才有效（钱、表扬） |  |
| **Fixed** ratio / interval：固定次数或时间 | **Variable** ratio / interval：次数或时间不定 | variable 更难 extinction；ratio 反应更快 |
| **Instinctive drift**：训练好的行为**退回本能** | **Biological preparedness**：某些联结**天生容易学** | 浣熊洗硬币 vs 味觉厌恶 |
| **Latent learning**：Tolman，学了不表现 | **Insight**：Köhler，突然看出 | trial and error 是 Thorndike |
| **Latent learning**：自己探索时学会，有奖励才表现 | **Observational learning**：看别人学会，有动机才表现 | 都说明 learning ≠ performance |
| **Classical**：antecedent，反应被引发（elicited） | **Operant**：consequence，行为由个体发出（emitted） |  |

---

## 分节内容

### 1. Learning 是什么

由经验或练习带来的、**相对持久**的行为改变。不是所有改变都靠学习，有些是 maturation（例如学走路）。

### 2. Classical conditioning（Pavlov）

学会对**原本不会引起反应的刺激**做出**不随意的**反应。

| 术语 | 意思 | Pavlov 的狗 |
|---|---|---|
| UCS | 天生就会引起反应的刺激 | 食物 |
| UCR | 对 UCS 的天生、不随意的反应 | 吃到食物流口水 |
| NS | 配对之前不引起反应 | 铃声（配对前） |
| CS | 和 UCS 配对后能引起反应 | 铃声（配对后） |
| CR | 对 CS 的学来的反应 | 听到铃声流口水 |

- NS 和 CS 是**同一个刺激**的两个阶段；UCR 和 CR 是**同一类反应**，但一个天生、一个学来，触发物不同
- UCS 必须是**天生**就会引起反应的（食物、巨响、针刺）；「考试」不适合当 UCS，怕考试本身是学来的
- ⚠️ 条件：**CS 在 UCS 之前**、只相隔几秒、重复配对多次、CS 要独特
- **Acquisition**：反复配对 NS 和 UCS 的过程

| 现象 | 意思 |
|---|---|
| Stimulus generalization | 对**相似**的刺激也反应（Hovland：音调越接近，反应越强） |
| Stimulus discrimination | 不再对从未和 UCS 配对的相似刺激反应 |
| Extinction | CS 反复出现却没有 UCS → CR 逐渐减弱、消失 |
| Spontaneous recovery | extinction 之后，CR 又短暂出现 |
| Higher-order conditioning | 强的 CS 和新的 NS 配对，NS 变成第二个 CS |

> [!tip]
> **为什么有效（Rescorla）**：CS 提供了「UCS 要来了」的**信息或预期**。电击在声音**结束后**才出现，老鼠就怕声音**停下来**。所以 CS 必须在 UCS 之前，它要能「预告」。

- **Conditioned emotional response（CER）**：情绪被条件化，例如怕狗，可能发展成 phobia
- **Little Albert**（Watson）：白鼠 + 巨响（UCS）→ 怕白鼠；后来也怕兔子、狗、海豹皮大衣 = generalization。⚠️ 是**白鼠**，不是红气球。
- **Vicarious conditioning**：看别人的反应而被条件化
- **Conditioned taste aversion**：一次配对就学会；**biological preparedness**：有生存价值的联结学得特别快

> [!example]- 实验卡：Pavlov 的狗
> - **问题**：狗为什么还没吃到食物就开始流口水？
> - **做法**：俄国生理学家 Pavlov 每次给狗食物之前先响铃，重复很多次；之后只响铃，不给食物。
> - **结果**：只听到铃声，狗也会流口水。
> - **所以**：原本中性的铃声（NS）和食物（UCS）反复配对后变成 CS，能自己引起 CR。这就是 classical conditioning。

> [!example]- 实验卡：Hovland (1937)
> - **问题**：只和 CS 相似的刺激，也会引起 CR 吗？
> - **做法**：用电击（UCS）引起皮肤电反应（UCR），让参加者对某个频率的音调（tone 0）形成条件反应；之后测试原来的音调，以及频率越来越不同的 tone 1、2、3。
> - **结果**：测试音调的频率越接近原来的 CS，反应越强。
> - **所以**：这就是 stimulus generalization：越相似，反应越强。

> [!example]- 实验卡：Rescorla (1988)
> - **问题**：classical conditioning 为什么有效？只是因为两个刺激在时间上靠得近吗？
> - **做法**：两组老鼠都听一个持续的音调，并受到电击。第一组的电击在音调**开始**之后出现；第二组的电击在音调**停止**之后出现。
> - **结果**：第一组怕音调开始，第二组怕音调停止。
> - **所以**：CS 的作用是提供"UCS 要来了"的**信息或预期**（cognitive perspective）。所以 CS 必须出现在 UCS 之前。

> [!example]- 实验卡：Little Albert（Watson）
> - **问题**：恐惧这样的情绪反应，可以通过 classical conditioning 学会吗？
> - **做法**：Watson 让婴儿 Albert 看一只白鼠（他原本不怕），每次都同时敲出很大的声响。
> - **结果**：Albert 开始害怕白鼠，后来连兔子、狗和海豹皮大衣也怕。
> - **所以**：情绪反应可以被条件化（conditioned emotional response），还会 generalization 到相似的刺激。以今天的伦理标准，这个实验不道德。

### 3. Operant conditioning（Thorndike、Skinner）

学**随意**行为，靠**后果**。Thorndike 的 **law of effect**：愉快的后果让反应重复，不愉快的后果让它减少。Skinner 用 Skinner box 研究（老鼠压杠杆就得到食物），命名了 operant conditioning。

> [!tip]
> **两步判断**：① 行为**变多** = reinforcement，**变少** = punishment；② **加上**东西 = positive，**拿走**东西 = negative。**Negative 不是「坏」，是「拿走」。**

|  | 加上（positive） | 拿走（negative） |
|---|---|---|
| 行为变多（reinforcement） | 加上愉快的：系安全带被表扬 | 拿走不愉快的：系上安全带，警报停了 |
| 行为变少（punishment） | 加上不愉快的：收到罚单 | 拿走想要的：被吊销驾照 |

- ⚠️ 止痛药拿走头痛、行为变多 = **negative reinforcement**，不是 punishment
- ⚠️ 拿走手机让他少玩 = **negative punishment**（拿走想要的，行为变少）。Negative reinforcement 拿走的一定是**不愉快**的东西，而且行为变多。
- **Primary reinforcer**：满足生理需要（食物、水、触摸）；**secondary**：和 primary 配对后才有效（表扬、代币、金星贴纸）

> [!example]- 实验卡：Thorndike 的 puzzle box
> - **问题**：动物怎样学会一个新的、随意的行为？
> - **做法**：把饿猫关进一个笼子，笼外放着食物；猫要碰到某个机关才能打开门。重复放进去很多次，记录每次逃出来花的时间。
> - **结果**：一开始乱碰，偶然打开；之后逃出来的时间越来越短。
> - **所以**：带来愉快后果的反应会被重复，这就是 law of effect，是 operant conditioning 的基础。

### 4. Schedules of reinforcement

|  | Fixed | Variable |
|---|---|---|
| Ratio（按次数） | FR：每做 10 件拿一次钱 | VR：老虎机，次数不定 |
| Interval（按时间） | FI：每周五发工资 | VI：随机时间的突击测验 |

- **Continuous**：每次都强化；**partial reinforcement effect**：只强化部分反应，行为**更难 extinction**
- Fixed 两种在强化后有停顿（扇形、阶梯形）；variable 没有停顿；ratio 的反应速度比 interval 快
- 强化要**及时**（动物和小孩尤其），要**针对**目标行为

### 5. Punishment 的问题与 operant 现象

- 严厉惩罚：可能只学会躲开惩罚者、导致说谎、产生恐惧焦虑、示范攻击
- 有效惩罚：**立即**、**一致**、同时强化正确行为
- **Discriminative stimulus**：提示「这时做会有强化」的线索
- Operant 也有 extinction（不再强化）、generalization、spontaneous recovery

### 6. 应用

| 方法 | 意思 |
|---|---|
| **Shaping** | 强化一步步接近目标的行为（successive approximation）。例：先奖励穿上跑鞋，再奖励出门，再奖励跑 1 公里；"跑完就奖励"只是普通的 positive reinforcement |
| **Instinctive drift** | 动物退回本能行为：浣熊会「洗」硬币，训练不掉 |
| Token economy | 用代币强化目标行为 |
| **Time-out** | 温和的 punishment by removal：移到得不到注意的地方 |
| ABA | 用 shaping 塑造目标行为 |
| Biofeedback / neurofeedback | 用生理或脑活动的反馈，控制原本不随意的反应 |

### 7. Classical vs operant

|  | Classical | Operant |
|---|---|---|
| 反应 | 不随意、被刺激引发（elicited） | 随意、由个体发出（emitted） |
| 关键 | **之前**的刺激（antecedent） | **之后**的后果（consequence） |
| 结果 | 对新刺激产生新反应 | 已有行为的频率提高 |
| 时间 | CS 紧接在 UCS 之前 | 强化要及时 |
| 预期 | 预期 UCS 会跟着 CS | 预期正确反应后有强化 |

### 8. Cognitive learning（Part 2）

| 理论 | 人物 | 实验与要点 |
|---|---|---|
| **Latent learning** | Tolman | 第 11 天才给奖励的老鼠，第 12 天立刻跑得和一直有奖励的一样好：学习早就发生，只是没表现 |
| **Insight** | Köhler | 突然看出问题各部分的关系（Aha），不能只靠 trial-and-error |
| **Learned helplessness** | Seligman（和 Maier） | 逃不掉电击的狗，后来能逃也不逃 |
| **Observational learning** | Bandura | Bobo doll；learning/performance distinction：看了就学会，但要有动机才做出来 |

Observational learning 四要素：**Attention → Memory（retention）→ Imitation（motor reproduction）→ Motivation（desire）**。榜样被惩罚，模仿的动机就低；预期有奖励，动机就高。

- ⚠️ 口诀 AMIM 的 A 是 **Attention**，不是 Action；第一个 M 是 **Memory**。
- ⚠️ Latent learning 和 observational learning 都说明「学会了不一定表现出来」。区别：latent 是**自己**探索时学会的（老鼠走迷宫），observational 是**看别人**学会的（Bobo doll）。

> [!example]- 实验卡：Tolman & Honzik (1930)
> - **问题**：没有奖励的时候，学习会不会发生？
> - **做法**：三组老鼠走同一个迷宫。第 1 组每天走到终点都有食物；第 2 组前 10 天没有，**第 11 天**才开始有食物；第 3 组一直没有。
> - **结果**：第 2 组在第 12 天立刻跑得和第 1 组一样好；第 3 组一直没有表现出学会。
> - **所以**：第 2 组早就学会了迷宫（cognitive map），只是没有理由表现出来。这就是 latent learning。

> [!example]- 实验卡：Seligman & Maier 的狗
> - **问题**：过去反复逃不掉，会怎样影响以后的行为？
> - **做法**：一组狗被绑住，听到音调后受到电击，逃不掉；对照组没有这段经历。之后两组都放进一个中间有矮栏的箱子，一边会有电击，跳过矮栏就安全。
> - **结果**：对照组很快跳到安全的一边；之前逃不掉的狗待在原地，连试都不试。
> - **所以**：过去反复失败，会让人或动物在能逃的时候也不去逃。这就是 learned helplessness。

> [!example]- 实验卡：Bandura 的 Bobo doll
> - **问题**：孩子只看别人做，自己没做也没有被奖励，会不会学会？
> - **做法**：一组孩子看大人安静地玩玩具，不理 Bobo 娃娃；另一组看大人对 Bobo 又踢又打、大吼。后来的研究再让孩子看到榜样被**奖励**或被**惩罚**。
> - **结果**：看过攻击榜样的孩子会模仿攻击。看到榜样被惩罚的孩子一开始不模仿，但实验者提供奖励后，他们也做得出来。
> - **所以**：学习可以不经过亲身做就发生（observational learning）；学会了不一定表现出来（learning/performance distinction），表不表现要看 motivation。

---

## 跨课链接

- **[[01-Introduction to Psychology]]**：Watson 的 behaviorism、Skinner 的 behavioural perspective。
- **[[06-Memory]]**：条件反射、技能和习惯属于 nondeclarative memory；cerebellum 负责条件反射。
- **[[05-Motivation and Emotion]]**：incentive 和 extrinsic motivation 就是 reinforcement；Bandura 四要素的最后一个是 motivation。
- **[[02-03 Personality]]**：behavioural 视角把人格看成学来的反应；Bandura 的 reciprocal determinism 和 self-efficacy。
- **[[09-Language and Thought]]**：insight 也是解决问题的四种策略之一（Köhler 的黑猩猩）。
- **[[11-Anatomy of the Nervous System]]**：conditioned emotional response（恐惧）和 amygdala 有关。

## 用在学习上

- 做完题马上看反馈，就是及时强化：反馈来得越快，学到的越多。
- 错题改对以后就从错题本里拿掉：拿走一个不愉快的东西，让"改错"这个行为变多，就是 negative reinforcement。
- 把新概念联想到熟悉的事（例如把 delayed reinforcement 联想到"延迟享受"）是很好的 elaborative rehearsal，只是要记住两个概念并不相同。

## 延伸问题

> [!question]- Rescorla 的实验为什么重要？
> 老鼠听到一个音调，电击总在音调**停止后**才来。结果老鼠怕的是"音调停止"，不是音调本身。如果条件化只靠时间接近，它们应该怕音调；它们怕的却是最能**预告**电击的信号。所以条件化的关键是 CS 能预测 UCS（cognitive view）。考试关键词：the CS must predict / provide information about the UCS。

> [!question]- Biological preparedness 和 instinctive drift 怎么分？
> Biological preparedness：某些对生存有用的联结特别**容易学**，例如吃了某样东西后恶心一次就不想再吃（taste aversion），一次就学会，食物和恶心还可以隔几小时；人怕蛇也比怕花容易学。Instinctive drift：训练好的行为被本能**拉回去**，例如浣熊学会把硬币放进盒子，后来又开始搓硬币。

> [!question]- Latent learning 和 observational learning 的界限在哪？
> 两个都说明"学会了不一定表现出来"（learning vs performance）。区别在怎么学会：latent learning（Tolman）是**自己**探索时学会的，老鼠在没有奖励的迷宫里已经记住了路线；observational learning（Bandura）是**看别人**学会的，孩子看大人打 Bobo doll。

> [!question]- 写 classical conditioning 的简答，例子要注意什么？
> UCS 必须是**天生**就会引起反应的东西，例如巨响、疼痛。"上台演讲让人紧张"是后天学来的，不适合当 UCS。结构按顺序写：Before（UCS → UCR，NS 没反应）→ During（NS 紧接在 UCS 之前，重复配对）→ After（CS → CR）→ extinction → spontaneous recovery。稳妥的例子：牙医钻头声音（NS → CS）+ 疼痛（UCS）→ 听到声音就怕（CR）。

---

## 术语

- **Learning** :: 经验或练习带来的相对持久的行为改变
- **Classical conditioning** :: 学会对原本不引起反应的刺激做出不随意的反应
- **Unconditioned stimulus (UCS)** :: 天生就会引起反应的刺激（食物、巨响）
- **Unconditioned response (UCR)** :: 对 UCS 天生、不随意的反应
- **Neutral stimulus (NS)** :: 配对之前不引起反应的刺激
- **Conditioned stimulus (CS)** :: 和 UCS 配对后能引起反应的刺激
- **Conditioned response (CR)** :: 对 CS 学来的反应
- **Acquisition** :: 反复配对 NS 和 UCS 的学习过程
- **Stimulus generalization** :: 对和 CS 相似的刺激也做出反应
- **Stimulus discrimination** :: 不再对从未和 UCS 配对的相似刺激反应
- **Extinction** :: CS 反复出现却没有 UCS（或行为不再被强化），反应逐渐消失
- **Spontaneous recovery** :: extinction 之后，反应又短暂出现
- **Higher-order conditioning** :: 用已经学会的 CS 和新的 NS 配对，让新刺激也变成 CS
- **Conditioned emotional response (CER)** :: 被条件化的情绪反应，例如恐惧，可能发展成 phobia
- **Vicarious conditioning** :: 看别人的反应而被条件化
- **Conditioned taste aversion** :: 某种味道之后接着恶心，一次就学会厌恶它
- **Biological preparedness** :: 有生存价值的联结只要一两次就学会
- **Operant conditioning** :: 通过行为的后果学会随意行为
- **Law of effect** :: Thorndike：愉快的后果让反应重复，不愉快的让它减少
- **Reinforcement** :: 让行为更可能再发生的后果
- **Positive reinforcement** :: 加上愉快的刺激，行为变多
- **Negative reinforcement** :: 拿走不愉快的刺激，行为变多
- **Punishment** :: 让行为更不可能再发生的后果
- **Positive punishment** :: 加上不愉快的刺激，行为变少
- **Negative punishment** :: 拿走想要的东西，行为变少
- **Secondary reinforcer** :: 和 primary reinforcer 配对后才有效的强化物（钱、表扬、代币）
- **Schedules of reinforcement** :: FR、VR、FI、VI：按次数或时间、固定或不定地强化
- **Partial reinforcement effect** :: 只强化部分反应，行为更难 extinction
- **Discriminative stimulus** :: 提示"这时做会有强化"的线索
- **Shaping** :: 强化一步步接近目标的行为（successive approximation）
- **Instinctive drift** :: 训练好的行为退回本能模式
- **Token economy** :: 用代币强化目标行为，之后可以换奖励
- **Time-out** :: 移到得不到注意的地方，温和的 negative punishment
- **Biofeedback** :: 用生理活动的反馈，学会控制原本不随意的反应
- **Latent learning** :: Tolman：学习早就发生，有理由时才表现出来
- **Insight** :: Köhler：突然看出问题各部分的关系
- **Learned helplessness** :: Seligman：过去反复逃不掉，之后能逃也不逃
- **Observational learning** :: Bandura：看榜样就学会；四要素 attention、memory、imitation、motivation
- **Learning/performance distinction** :: 学会了不一定表现出来

## 练习题

> 先自己作答，再展开看答案。

**Q1.** 闹钟一直响，起床按掉它，声音就停了；之后闹钟一响，他就马上起床。"马上起床"变多，是因为：
A. Positive reinforcement　B. Negative reinforcement　C. Negative punishment　D. Positive punishment

> [!success]- 答案
> **B**。拿走一个不愉快的东西（闹钟声），让行为变多 = negative reinforcement。
> - A ✗ 没有加上愉快的东西。
> - C、D ✗ Punishment 会让行为变少。

**Q2.** 父母因为孩子打游戏不写作业，没收了他一周的游戏机。这是：
A. Positive punishment　B. Negative punishment　C. Negative reinforcement　D. Extinction

> [!success]- 答案
> **B**。拿走想要的东西，让打游戏不写作业变少 = negative punishment。
> - A ✗ 没有加上不愉快的东西。
> - C ✗ Negative reinforcement 拿走的是不愉快的东西，而且行为会变多。

**Q3.** 狗学会听到 1000 Hz 的音调就流口水。(1) 它听到 1100 Hz 也会流一点口水；(2) 训练时 1500 Hz 之后从来没有食物，后来它对 1500 Hz 不再流口水。这两个现象分别是：
A. Generalization；discrimination　B. Discrimination；generalization　C. Higher-order conditioning；extinction　D. Spontaneous recovery；discrimination

> [!success]- 答案
> **A**。对相似的刺激也反应 = generalization；只对和 UCS 配对过的刺激反应 = discrimination。
> - C ✗ Higher-order 要用已学会的 CS 去配对一个新的刺激。

**Q4.** 孩子看到哥哥说脏话被骂，自己就没跟着说；后来看到同学说脏话被大家称赞，他马上也说了，说法和哥哥一模一样。这说明：
A. Latent learning：要靠自己探索才学得会　B. Learning 和 performance 不同：早就学会了，有了 motivation 才表现出来　C. Insight：突然看出问题的结构　D. Learned helplessness

> [!success]- 答案
> **B**。这是 observational learning：看哥哥时就学会了，但要等到有好处才做出来。
> - A ✗ 他是看别人学会的，不是自己探索。
> - C ✗ 没有在解决问题。

**Q5.** 训练狗按铃：先在它靠近铃时给零食，再在它碰到铃时给，最后只在它把铃按响时才给。这叫：
A. Shaping　B. Instinctive drift　C. Higher-order conditioning　D. Token economy

> [!success]- 答案
> **A**。一步步强化越来越接近目标的行为 = shaping（successive approximation）。
> - B ✗ Instinctive drift 是学会的行为退回本能。
> - D ✗ Token economy 用代币作为 secondary reinforcer。
