---
course: PSY111
lecture: 10
title: Nerve Cells and Impulses + Synapses
created: 2026-11-19
takeaway: 神经元里面靠电、之间靠化学；下一个神经元发不发，要看信号加起来够不够。
---

# 10 Nerve Cells and Synapses（神经细胞、神经冲动与突触）

> [!question] 开场问题
> 手指碰到热锅，不到一秒你就缩手了。这个信号在**一个神经元内部**是电的，在**两个神经元之间**是化学的。这两段各是怎么完成的？下一个神经元又凭什么决定"要不要继续往下传"？

## 一句话主线

**神经元内部靠电**：刺激达到 threshold → Na⁺ 进、K⁺ 出 → all-or-none 的动作电位沿 axon 一节一节跳过去。**神经元之间靠化学**：Ca²⁺ 进入 → exocytosis 放出递质 → 递质结合受体，产生 EPSP 或 IPSP → 叠加起来达到 threshold，下一个神经元才发放。

## 全局图

```mermaid
flowchart LR
    subgraph E1["神经元内部：电信号"]
        DEN["Dendrite<br/>接收"] --> SOMA["Soma"]
        SOMA --> HIL["Axon hillock<br/>动作电位从这里开始"]
        HIL -->|"saltatory conduction"| TER["Axon terminal"]
    end
    subgraph E2["神经元之间：化学信号"]
        CLEFT["Synaptic cleft"] -->|"结合 receptor sites"| POST["Postsynaptic neuron<br/>EPSP 或 IPSP"]
    end
    TER -->|"Ca²⁺ 进入 → exocytosis"| CLEFT
    POST -->|"summation 达到 threshold"| NEXT["下一个动作电位"]
    CLEFT -.->|"reuptake · enzymatic degradation · diffusion"| OFF(("清除"))
```

```mermaid
flowchart LR
    R["Resting −70 mV<br/>pump 一直在维持浓度差<br/>通道关着"] -->|"刺激达到 threshold<br/>通道打开"| D["Depolarization<br/>Na⁺ 涌入 → +40 mV"]
    D -->|"峰值：Na⁺ 通道立刻关<br/>K⁺ 通道还开着"| RE["Repolarization<br/>K⁺ 涌出，电位往回降"]
    RE --> HY["Hyperpolarization<br/>降到 −70 以下<br/>K⁺ 通道关"]
    HY -->|"pump 恢复离子分布"| R
```

> [!tip] 水坝和闸门
> **Pump 像把水抽上水坝**：要耗 ATP，平时一直在做，把 Na⁺ 堆在外面。**达到 threshold 的刺激像打开闸门**：Na⁺ 顺着落差自己冲进来，不耗能。浓度差只决定"开了以后往哪边流"，**决定什么时候开的是 threshold**。

## 易混对比（选择题陷阱区）

| A | B | 区分钩子 |
|---|---|---|
| **Depolarization**：Na⁺ 进，变正 | **Repolarization / hyperpolarization**：K⁺ 出，变回负并低于 −70 | Na⁺ 进 = 往上；K⁺ 出 = 往下 |
| **Absolute** refractory：多强的刺激都不行 | **Relative** refractory：要比平常更强的刺激 | |
| **Afferent** = sensory，把信息送**进** CNS | **Efferent** = motor，把命令送**出** CNS | **SAME**：Sensory Afferent, Motor Efferent；a = arrive，e = exit |
| **Oligodendrocytes**：CNS 的 myelin，损伤多半是永久的 | **Schwann cells**：PNS 的 myelin，能重新连接和修复 | |
| **Action potential**：all-or-none | **PSP（EPSP/IPSP）**：graded，会叠加 | 只有动作电位是全或无 |
| **EPSP**：正离子流入，去极化，油门 | **IPSP**：K⁺ 流出或 Cl⁻ 流入，超极化，刹车 | |
| **Temporal** summation：同一处、短时间内重复 | **Spatial** summation：不同位置同时输入 | temporal = 时间，spatial = 空间 |
| **Exocytosis**：递质放出去 | **Reuptake**：递质被收回去 | exo = 往外 |
| **Agonist**：模拟或增强（benzodiazepine → GABA） | **Antagonist**：阻断或减弱（抗精神病药 → dopamine） | SSRI、MAOI 两个都不是：它们改变的是递质的**量** |
| **Ionotropic**：直接开通道，<1 ms，很短 | **Metabotropic**：G-protein + second messenger，约 30 ms 后，持续几秒到几分钟 | ionotropic 快，用于视觉；metabotropic 慢，用于味觉、嗅觉、注意 |
| **Glutamate**：主要兴奋 | **GABA**：主要抑制 | |
| **Neurotransmitter**：跨过突触，快、局部 | **Hormone**：经血液运送，影响多个器官，持久 | |
| **Sherrington**：用狗的反射推出 synapse 和 summation | **Loewi**：证明突触传递是化学的 | Sherrington 本来以为是电的 |

---

## 分节内容

> 每节只露出要点，展开看完整内容。`N8` = Nerve Cells and Impulses 课件第 8 页，`S8` = Synapses 课件第 8 页。

## Part A：Nerve Cells and Impulses

### 1. 基本介绍 `N4–6`

- **Santiago Ramón y Cajal**（1852–1934）第一个提出：神经系统的细胞是**各自分开**的，不是长在一起的。
- 神经系统 = **CNS**（brain + spinal cord）+ **PNS**（遍布全身的其余部分）。
- 神经系统的两大类细胞：**neuron**（接收和发送信息）和 **glial cells**（主要的支持结构）。

### 2. 神经元的结构 `N8`

| 部位 | 作用 |
|---|---|
| **Dendrites** | 接收其他神经元的信息 |
| **Soma**（cell body） | 维持细胞生存 |
| **Nucleus** | 在 soma 里，含有染色体 |
| **Axon hillock** | axon 离开 soma 处的隆起，**动作电位从这里开始**（N34） |
| **Axon** | 把信息从 soma 送到 axon terminals |
| **Myelin sheath** | 包在 axon 外面的脂肪层：绝缘、保护、加快传导 |
| **Axon terminals** | 在 axon **末端**，负责和其他细胞沟通；装递质的 vesicles 在这里 |
| **Membrane** | 把细胞内外隔开 |

**信号方向**：dendrite（收）→ soma → axon hillock → axon → axon terminal（发）

### 3. 三种神经元 `N10–15`

只有**脊髓**里的神经元能清楚地分成三种；脑里的神经元种类太多，没法简单归类，只能说有些脑区负责感觉加工、有些负责运动加工（S1）。

| | 方向 | 别名 |
|---|---|---|
| **Sensory neuron** | 从感觉器官 → CNS。例：碰到热锅时最先发放的就是它 | **Afferent**（接收信息） |
| **Interneuron** | 在**脊髓中央**，从 sensory neuron 接收信息，再通过 motor neuron 向肌肉下命令；也是脑里神经元的主体 | |
| **Motor neuron** | 从 CNS → 肌肉（骨骼肌和平滑肌，例如胃），直接控制所有肌肉运动 | **Efferent**（发出信息） |

### 4. Glial cells `N16–21`

| 种类 | 作用 |
|---|---|
| **Astrocytes** | 让 axon 的活动同步；清除神经元死亡后的废物；控制各脑区的血流，脑活动增强时扩张血管、带来更多营养 |
| **Microglia** | 清除废物、病毒、真菌和其他有害**微生物**，像免疫系统 |
| **Oligodendrocytes**（CNS） | 形成 myelin sheath；损伤后**更可能是永久的** |
| **Schwann cells**（PNS） | 形成 myelin sheath；损伤后**能重新连接和修复** |
| **Radial glia** | 早期脑发育时引导神经元迁移、引导 axon 和 dendrite 生长；发育结束后大部分变成神经元，一部分变成其他 glial cells |

### 5. 细胞膜、通道和 pump `N23–24`

- 细胞膜是 **semipermeable**（半透性）：有些分子能自由通过，有些要靠**通道**或 **pump** 才能进出。
- 很多通道是 **gated**：开还是关取决于条件，例如**电压**。只有通道开着，特定离子才能通过。
- **Sodium-potassium pump**：每轮把 **3 个 Na⁺ 泵出、2 个 K⁺ 泵入**，需要 **ATP**。

### 6. Resting potential `N25–27`

神经元不发放时的状态，**−70 mV**，细胞内比细胞外更负。

| 细胞内 | 细胞外 |
|---|---|
| 更多带负电的 anions | 更多 **Na⁺** |
| 更多 **K⁺** | 更多 Cl⁻ |

Voltage-gated 的 Na⁺ 和 K⁺ 通道都关着，只有少量 K⁺ 通道一直开着，让 K⁺ 慢慢漏到细胞外（课件备注也提到"有些资料说 K⁺ 通道部分开着"）。这种电荷差就是**电位**，像拉满的弓，为快速发放做好准备。

> [!note]- 为什么细胞内是负的？
> 常见的误解是"里面失去了负电荷"，方向其实反了。（通识补充）
> - pump 每轮送出 **3 个正电荷**、只送进 **2 个正电荷**，里面净少了 1 个**正**电荷；
> - 静息时开着的少量 K⁺ 通道，让带正电的 K⁺ 慢慢漏出去；
> - 细胞内有很多带负电的大分子（例如蛋白质），它们出不去。
>
> 三者加起来，里面就比外面更负。

### 7. Action potential `N28–33`

动作电位就是神经冲动：axon 内部的电荷**从负翻转成正**。每个动作电位大约 **1 毫秒**，通常连续快速发放。

| 阶段 | 发生了什么 | 电位 |
|---|---|---|
| Resting | pump 一直在维持浓度差；通道关着 | −70 mV |
| 达到 threshold | 来自其他神经元的刺激够强，voltage-gated Na⁺ 通道迅速打开（K⁺ 通道也开始打开，但慢一些） | |
| **Depolarization** | **Na⁺ 涌入**，细胞内变正 | +40 mV（备注：也有书写 +30） |
| 峰值 | **Na⁺ 通道立刻关闭**，K⁺ 通道还开着 | |
| **Repolarization → hyperpolarization** | **K⁺ 涌出**，电位往回降并低于 −70，然后 K⁺ 通道关闭 | 低于 −70 |
| Reset | pump 恢复离子分布 | 回到 −70 |

> [!note]- Threshold · all-or-none · 强度编码
> - **Threshold of excitement**：超过这个水平，任何刺激都会引起大规模的 depolarization；达不到就没有动作电位。
> - **All-or-none**：要么全力发放，要么不发放。
> - 同一个神经元的动作电位**强度和速度都一样**。所以强刺激不会造成更大或更快的动作电位，而是靠**发放频率**和**参与发放的神经元数量**来区分。

> [!note]- Refractory period
> 动作电位之后，有一段时间神经元很难再次发放：
> - **Absolute refractory period**：无论刺激多强，都不可能再产生动作电位。
> - **Relative refractory period**：需要比平常更强的刺激才能产生。
> - 位置课件没有标。（一般教材）absolute 大约是 depolarization 到大部分 repolarization，Na⁺ 通道刚关、暂时打不开；relative 大约是 hyperpolarization 往回升到 −70 那段。

### 8. 动作电位的传导 `N34–36`

- 动作电位从 **axon hillock** 开始。Na⁺ 从某一点进入后，正离子在 axon 内流向相邻区域，让下一段膜稍微去极化 → 达到 threshold → 打开那里的 voltage-gated Na⁺ 通道。像**推倒多米诺骨牌**，每一段都重新产生一次完整的动作电位，所以传到末端也不会变弱。
- **Myelin sheath** 让它更快。Myelin 之间有一段段没包住的空隙，叫 **nodes of Ranvier**。动作电位只在每个 node 重新产生，看起来像从一个 node **跳**到下一个：这就是 **saltatory conduction**。

> [!note]- 讲者备注：myelin 也省能量 `N36`
> 没有 myelin 的 axon，每一点都要让 Na⁺ 进来，之后再靠 pump 泵出去。有 myelin 的 axon 只在 nodes 让 Na⁺ 进来，pump 的工作量少很多。

---

## Part B：Synapses

### 9. Synapse 是什么 `S5–6`

神经元之间在叫 **synapse** 的连接处靠**传递化学物质**来沟通。
- **Presynaptic neuron**：发出信息的神经元
- **Postsynaptic neuron**：接收信息的神经元

### 10. Sherrington：从反射推出 synapse `S7–12`

> [!example]- 实验卡：Sherrington（1906）
> - **问题**：神经元之间怎么沟通？
> - **做法**：研究**狗的反射**（对刺激的自动肌肉反应），并创造了 "synapse" 这个词。
> - **结果**（三个观察）：
>   1. 反射比沿 axon 传导**慢**：axon 约 40 m/s，经过反射弧有时只有 15 m/s 或更慢，而且更不稳定。
>   2. 几个弱刺激在**略不同的时间**或**略不同的位置**出现，产生的反射比单个刺激强。
>   3. 一组肌肉被兴奋（收缩）时，和它作用相反的另一组肌肉会放松，例如同一条腿上的 flexor 和 extensor（S16）。
> - **所以**：① 延迟发生在神经元之间的特殊连接处 → **synapse**；② → **temporal summation** 和 **spatial summation**；③ → synapse 不只能兴奋，也能**抑制**（对应后来的 IPSP）。
> - 但 Sherrington 以为突触传递是**电的**，"太快了，不可能是化学的"（S20 备注），后来被 Loewi 推翻。

- **Temporal summation**：短时间内**重复**的弱刺激累积起来，单个太弱的刺激也能引发神经冲动。
- **Spatial summation**：来自**几个位置**的输入累积起来，引发神经冲动。

### 11. EPSP 与 IPSP `S13–18`

> [!note] PSP 是一种物质，还是一种现象？
> 是**现象**：突触后细胞**膜电压的变化**（S14）。

| | EPSP（excitatory postsynaptic potential） | IPSP（inhibitory postsynaptic potential） |
|---|---|---|
| 怎么产生 | **正离子流入**突触后细胞 | **K⁺ 流出**或 **Cl⁻ 流入** |
| 电位变化 | **graded** depolarization（分级的，有大有小） | 暂时的 hyperpolarization |
| 作用 | 让动作电位**更可能**发生 | 主动的"**刹车**"，压制兴奋 |
| 没达到 threshold | **很快消退** | |

- 一个神经元可以有**成千上万个突触**，temporal 和 spatial summation 可以同时发生。
- 会不会产生动作电位，取决于**此刻所有 EPSP 和 IPSP 加起来**能否达到 threshold。

> [!tip] 漏水的桶
> 把突触后神经元想成一个**会漏水的桶**：EPSP 是往里倒水，IPSP 是往外舀水，水位到刻度线（threshold）才溢出来，也就是产生动作电位。
> - 桶会漏 → EPSP 不叠加就**很快消退**。
> - 同一个水龙头快速连续倒水，赶在漏掉之前叠上去 → **temporal summation**。
> - 几个水龙头同时倒 → **spatial summation**。
> - 所以"EPSP 的数目比 IPSP 多"不一定溢出：要看倒得够不够快、够不够多。

### 12. Loewi：传递是化学的 `S20–22`

> [!example]- 实验卡：Otto Loewi
> - **问题**：突触传递是电的还是化学的？
> - **做法**（课件只有图，以下按通识补充）：刺激青蛙心脏的神经，心跳变慢；把这颗心脏周围的液体转移到第二颗心脏，第二颗心脏的心跳也变慢。
> - **结果**：刺激神经会**释放某种东西**，能抑制或加快心跳。转移过去的是**化学物质**，不是游离的电。
> - **所以**：突触传递靠化学物质，也就是 **neurotransmitter**（跨过突触、让神经元之间能沟通的化学物质）。
> - 但接受得很慢：1940 年大多数人还认为化学突触是例外，直到 **1950 年**，化学传递才被确立为神经系统主要的沟通方式。

### 13. 突触传递的步骤 `S23–29`

1. **合成**：小分子递质在 axon terminal 合成，大分子在 cell body 合成。
2. **储存**：递质装在突触前 terminal 的 **synaptic vesicles**（小囊）里。
3. **释放**：动作电位到达 → **Ca²⁺ 进入** → vesicles 把递质放进 synaptic cleft，这叫 **exocytosis**。
4. **结合**：递质跨过 cleft，结合突触后神经元上的 **receptor sites**。受体是 dendrite 表面（或某些肌肉、腺体细胞表面）的蛋白质，形状只适合特定的递质，像**锁和钥匙**。
5. **分离**：递质离开受体，下一次刺激才能发生。
6. **清除**：
   - **Reuptake**：被突触前神经元收回去，重新装进 vesicles
   - **Enzymatic degradation**：被酶改变结构，不能再作用于受体。例：**monoamine oxidase（MAO）** 分解 serotonin、dopamine、norepinephrine
   - **Diffusion**：扩散走
7. （讲者备注）突触后细胞也可能发出 **negative feedback**，减缓递质的进一步释放。

> [!tip] 考试可能考填图
> S28–29 是填图练习，要填的 8 个标签：neurotransmitters、synaptic vesicles、exocytosis、receptors、binding to receptor、reuptake、enzymatic degradation、diffusion。

### 14. 七种神经递质 `S30–32`

| 递质 | 兴奋 / 抑制 | 功能 |
|---|---|---|
| **Acetylcholine（ACh）** | 兴奋或抑制 | arousal、attention、memory；控制肌肉收缩 |
| **Norepinephrine（NE）** | 主要兴奋 | arousal、mood |
| **Dopamine（DA）** | 兴奋或抑制 | 运动控制、愉悦感 |
| **Serotonin（5-HT）** | （课件没写） | sleep、mood、anxiety、appetite |
| **GABA** | **主要抑制** | sleep；抑制运动 |
| **Glutamate** | **主要兴奋** | learning、memory formation、神经系统发育、synaptic plasticity |
| **Endorphins** | 抑制性的神经调节物 | 止痛 |

**同一种递质的作用，取决于它结合的是哪种受体**（S32）：
- ACh 让骨骼肌收缩，却让心肌的收缩变慢。
- Hippocampus 里的 ACh 参与记忆。
- 某些脑区 dopamine 释放**太少** → **Parkinson's disease**；另一些脑区**太多** → **schizophrenia**。

> [!tip] 记法：把递质、病、药串成一条线
> - **Dopamine**：运动 + 愉悦 → 太少 = Parkinson's，太多 = schizophrenia → 所以抗精神病药是 dopamine **antagonist**
> - **GABA**：刹车、睡眠 → 抗焦虑药 benzodiazepine 是 GABA **agonist**
> - **Serotonin**：mood、sleep、appetite、anxiety → 抗抑郁药 SSRI 阻断它的 reuptake
> - **ACh**：肌肉 + 记忆 → Alzheimer's 早期 hippocampus 的 ACh 神经元退化（见 [[06-Memory]]）
> - **Endorphins**：止痛

> [!note]- 讲者备注：递质的原料来自食物
> - Choline → ACh（牛奶、鸡蛋、花生）
> - Tryptophan → serotonin（大豆）
> - Phenylalanine → dopamine、norepinephrine、epinephrine（牛奶、鸡蛋、奶酪、大豆）

### 15. 药物怎样影响突触 `S33–35`

**作用在受体上**：
- **Agonist**：在受体上**模拟或增强**递质的作用。例：抗焦虑药 **benzodiazepine** 是 GABA agonist。
- **Antagonist**：**阻断或减弱**细胞对递质的反应。例：**抗精神病药**是 dopamine antagonist。
- （讲者备注）影响某一种受体的药物或基因突变，可能以特定的方式影响行为。

**改变突触里递质的量**（不直接作用在受体上）：
- **SSRIs**（selective serotonin reuptake inhibitors）：**阻断 serotonin 的 reuptake**，serotonin 在 cleft 里停留更久，能反复结合受体。
- **MAOIs**（monoamine oxidase inhibitors）：**阻断 MAO**，递质不被分解。

### 16. Ionotropic vs metabotropic `S36–41`

递质结合受体 → 打开突触后的离子通道 → 离子流动 → 产生 depolarization 或 hyperpolarization。产生 EPSP 还是 IPSP，取决于**打开的是哪种离子通道**；效果还取决于受体是 ionotropic 还是 metabotropic。

| | Ionotropic | Metabotropic |
|---|---|---|
| 机制 | 递质结合受体，**立刻打开**离子通道（transmitter-gated / ligand-gated） | 启动一连串较慢的**代谢反应** |
| 速度 | **< 1 ms** | 递质释放后约 **30 ms** |
| 持续 | 很短（半衰期约 5 ms） | 几秒到几分钟 |
| 适合 | 要尽快更新的信息，例如**视觉** | 较持久的效果，例如**味觉、嗅觉、注意** |
| 常见递质 | glutamate、ACh（兴奋）；GABA、glycine（抑制；glycine 主要在脊髓） | serotonin、dopamine 等很多种 |

> [!note]- Metabotropic 的步骤 `S41`
> 1. 递质结合 metabotropic 受体，使受体蛋白的其余部分**弯曲**。
> 2. 弯曲让 **G-protein**（和 GTP 结合、储存能量的分子）脱离。
> 3. G-protein 提高 **second messenger** 的浓度，例如 **cyclic AMP**。
> 4. Second messenger 把信息传到细胞内很多地方：开关离子通道、改变蛋白质的生产，甚至激活染色体。

### 17. Hormones 与 negative feedback `S43–46`

**Hormone**：由腺体或其他细胞分泌、经**血液**运送到其他器官、改变其活动的化学物质。主要由 **endocrine glands** 生产，能在身体**多个部位**引发**持久**的变化。

> [!note]- 激素表 `S45`（重点：melatonin、leptin、insulin、cortisol、epinephrine、oxytocin）
> | 器官 | 激素 | 功能（部分） |
> |---|---|---|
> | Hypothalamus | 各种 releasing hormones | 促进或抑制 pituitary 释放激素 |
> | Anterior pituitary | Thyroid-stimulating hormone（TSH） | 刺激 thyroid gland |
> | | Luteinizing hormone（LH） | 刺激排卵 |
> | | Follicle-stimulating hormone（FSH） | 促进卵子成熟（女）、精子生成（男） |
> | | ACTH（adrenocorticotropic hormone） | 增加 adrenal gland 的 steroid 激素分泌 |
> | | Prolactin | 增加乳汁分泌 |
> | | Growth hormone | 促进身体生长 |
> | Posterior pituitary | Oxytocin | 子宫收缩、乳汁排出、性快感 |
> | | Vasopressin | 升高血压、减少尿量 |
> | Pineal | **Melatonin** | 困倦 |
> | Adrenal cortex | Steroid | 调节盐的摄入 |
> | | Aldosterone | 减少尿中盐的排出 |
> | | **Cortisol** | 升高血糖和代谢 |
> | Adrenal medulla | **Epinephrine**、norepinephrine | 作用类似 sympathetic nervous system |
> | Pancreas | **Insulin** | 帮助葡萄糖进入细胞 |
> | | Glucagon | 升高血糖（动员储存的糖原和脂肪） |
> | Ovary | Estrogens、progesterone | 女性性征、怀孕 |
> | Testis | Testosterone | 男性性征、阴毛 |
> | Kidney | Renin | 调节血压，参与 hypovolemic thirst（体液量不足引起的口渴） |
> | Fat cells | **Leptin** | 降低食欲 |

**Negative feedback**：某个产物反过来**减少自己的生产**，让偏得太远的状态回到正常。课件用 thyroid 做例子：

```mermaid
flowchart LR
    HY[Hypothalamus] -->|releasing hormone| AP[Anterior pituitary]
    AP -->|TSH| TH[Thyroid]
    TH -->|"T4、T3：提高代谢、促进生长和成熟"| BODY[全身]
    TH -.->|"太多时：抑制"| HY
    TH -.->|"太多时：抑制"| AP
```

> 课件 S46 是一张图，这里按 S45 的表格和通识画出。

---

## 跨课链接

- **[[06-Memory]]**：glutamate 参与 learning、memory formation、synaptic plasticity；hippocampus 里的 ACh 参与记忆，所以 Alzheimer's 早期 ACh 神经元退化会影响记忆。LTP 就是突触层面的可塑性。
- **[[11-Anatomy of the Nervous System]]**：CNS / PNS；反射弧 sensory → interneuron → motor；hypothalamus 和 pituitary 管激素；substantia nigra 的 dopamine 神经元参与运动控制，所以 dopamine 太少会导致 Parkinson's（S32）。
- **[[12-Sensation and Perception]]**：sensory neuron 是感觉的起点；endorphins 止痛，接上 gate-control theory。
- **[[05-Motivation and Emotion]]**：leptin 降低食欲、insulin、cortisol、epinephrine（作用像 sympathetic），以及 hypothalamus。

## 用在学习上

- 离子通道这一段，最容易只记住名词（Na⁺、K⁺、depolarization），却接不上顺序和原因。用上面"水坝和闸门"的比喻把它串成一个因果故事，就是 [[06-Memory]] 里说的 elaborative rehearsal，比死背牢得多。

---

## 练习题

> 先自己作答，再展开看答案。

**Q1.** 动作电位中，K⁺ 流出细胞，电位先往回降，再降到 −70 mV 以下。这两段分别叫：
A. Depolarization、hyperpolarization　B. Repolarization、hyperpolarization　C. Depolarization、repolarization　D. Hyperpolarization、resting potential

> [!success]- 答案
> **B**。Depolarization 只指 Na⁺ 涌入、电位升高的那一段。

**Q2.** Voltage-gated Na⁺ 通道打开的直接原因是：
A. Pump 把 Na⁺ 泵到细胞外　B. 细胞外的 Na⁺ 浓度太高　C. 刺激使膜电位达到 threshold　D. K⁺ 通道关闭

> [!success]- 答案
> **C**。A、B 是浓度差的来源，只决定 Na⁺ 往哪边流，不决定通道什么时候开。

**Q3.** 装着神经递质的 synaptic vesicles 位于：
A. Dendrite　B. Soma　C. Axon hillock　D. Axon terminal

> [!success]- 答案
> **D**。Dendrite 是接收的一端。

**Q4.** 手指碰到热锅，把"烫"的信息从手指送到脊髓的是：
A. Motor neuron（efferent）　B. Sensory neuron（afferent）　C. Interneuron　D. Schwann cell

> [!success]- 答案
> **B**。SAME：Sensory Afferent。接着由脊髓里的 interneuron 转给 motor neuron，motor neuron 让手缩回来。

**Q5.** 关于 EPSP，哪一项正确？
A. 和动作电位一样是 all-or-none　B. 是 graded depolarization，没达到 threshold 就很快消退　C. 由 K⁺ 流出引起　D. 只要 EPSP 的数目比 IPSP 多，就一定会产生动作电位

> [!success]- 答案
> **B**。C 描述的是 IPSP。D 是常见的误解：要看**此刻叠加的总和**能否达到 threshold，EPSP 会很快消退，所以时间也很重要。

**Q6.** Benzodiazepine（抗焦虑药）和 SSRI（抗抑郁药）的作用方式分别是：
A. 都是 agonist　B. GABA agonist；阻断 serotonin 的 reuptake　C. GABA antagonist；阻断 monoamine oxidase　D. Dopamine antagonist；阻断 serotonin 的 reuptake

> [!success]- 答案
> **B**。SSRI 不直接作用在受体上，而是让突触间隙里的 serotonin 变多、停留更久。

**Q7.** 某些脑区 dopamine 释放太少，最可能导致：
A. Schizophrenia　B. Parkinson's disease　C. 失眠　D. 疼痛加剧

> [!success]- 答案
> **B**。另一些脑区 dopamine 太多则和 schizophrenia 有关，所以抗精神病药是 dopamine antagonist。

**Q8.** 为什么 PNS 的神经受损后，比 CNS 更有可能修复？
A. PNS 的 myelin 由 Schwann cells 形成，它们能重新连接和修复　B. Microglia 只存在于 PNS　C. Radial glia 会在 PNS 里变成新的神经元　D. Astrocytes 会扩张 PNS 的血管

> [!success]- 答案
> **A**。CNS 的 myelin 由 oligodendrocytes 形成，损伤后更可能是永久的。

**简答题练习**：从 neuron A 的动作电位到达 axon terminal 开始，说明信号怎样传到 neuron B，以及 neuron B 会不会产生动作电位。要求用到 Ca²⁺、exocytosis、receptor sites、EPSP/IPSP、summation、threshold、reuptake。

> [!success]- 参考要点
> 动作电位到达 axon terminal，使 **Ca²⁺** 进入，促使 synaptic vesicles 通过 **exocytosis** 把神经递质释放到 synaptic cleft。递质跨过 cleft，结合 neuron B 上形状匹配的 **receptor sites**，打开离子通道：正离子流入产生 **EPSP**（graded depolarization），K⁺ 流出或 Cl⁻ 流入产生 **IPSP**（hyperpolarization）。Neuron B 同时接收成千上万个输入，通过 temporal 和 spatial **summation** 叠加；只有此刻 EPSP 压过 IPSP、总和达到 **threshold**，才会在 axon hillock 产生 all-or-none 的动作电位，否则 EPSP 很快消退。之后递质离开受体，通过 **reuptake**、enzymatic degradation 或 diffusion 被清除，下一次传递才能发生。
