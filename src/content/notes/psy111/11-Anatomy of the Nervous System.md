---
course: PSY111
lecture: "11"
title: Anatomy of the Nervous System
created: 2026-12-07
takeaway: 大脑左右两边大多管对侧的身体。
---

# 11 Anatomy of the Nervous System（神经系统解剖）

> [!question] 开场问题
> 一个人中风后，看、听、摸的感觉都少了一部分，嗅觉却完全正常。损伤最可能在哪里？为什么偏偏是嗅觉没事？

## 一句话主线

Nervous system 分 **CNS**（brain + spinal cord）和 **PNS**；PNS 再分 somatic（随意肌）和 **autonomic**（sympathetic 打或逃，parasympathetic 休息和消化）。脑从下往上像三层楼：**hindbrain** 保命（medulla、pons、cerebellum），**midbrain** 中转和反射（colliculi、substantia nigra），**forebrain** 处理感觉、情绪和记忆（thalamus、hypothalamus、limbic system），最外层是 **cortex** 的四个 lobes。研究大脑的方法分四类：损毁、刺激、看结构、看功能。

## 全局图

```mermaid
flowchart TD
    NS[Nervous system] --> CNS["CNS<br/>brain + spinal cord"]
    NS --> PNS[PNS]
    PNS --> SOM["Somatic<br/>afferent：感官 → CNS<br/>efferent：CNS → 肌肉"]
    PNS --> ANS[Autonomic]
    ANS --> SYM["Sympathetic<br/>fight-or-flight"]
    ANS --> PAR["Parasympathetic<br/>rest-and-digest"]
    CNS --> SC["Spinal cord<br/>grey 在中间 · white 在外面"]
    CNS --> HB["Hindbrain：保命<br/>medulla · pons · cerebellum"]
    HB --> MB["Midbrain：中转<br/>colliculi · substantia nigra"]
    MB --> FB["Forebrain<br/>thalamus · hypothalamus · limbic system"]
    FB --> CX["Cortex<br/>frontal · parietal · occipital · temporal"]
```

## 易混对比（选择题陷阱区）

| A | B | 区分钩子 |
|---|---|---|
| **Thalamus**：感觉中继站（嗅觉除外） | **Hypothalamus**：饿、渴、体温，控制 pituitary | hypo = 下面 |
| **Grey matter**：cell bodies，处理、反射（脊髓中间） | **White matter**：myelinated axons，上下传（脊髓外面） | 大脑正好相反：grey 在外面（cortex） |
| **Sympathetic**：心跳快、瞳孔放大、消化停 | **Parasympathetic**：心跳慢、消化恢复、省能量 | S = Stress，P = Peace |
| **Somatic**：随意肌 | **Autonomic**：不随意肌、器官、glands |  |
| **Medulla**：呼吸、心跳、吞咽 | **Cerebellum**：平衡、协调、学会的动作 | 生命中枢是 medulla |
| **Hippocampus**：形成新的 declarative memory | **Amygdala**：恐惧 |  |
| **Superior colliculus**：视觉 | **Inferior colliculus**：听觉 | 眼睛在耳朵上面 |
| **Broca's area**（左 frontal）：听得懂，说不顺 | **Wernicke's area**（左 temporal）：说得流利，没有意义 | Broken speech vs Wordy nonsense |
| **CT**：X-ray，体内有金属也能做 | **MRI**：磁场，有金属不能做，更清楚 |  |
| **PET**：放射性葡萄糖 | **fMRI**：血氧变化 | 两个都看功能 |
| **EEG**：时间准、位置粗 | **fMRI**：位置准 |  |
| **TMS**：磁脉冲，非侵入 | **DBS**：植入电极，侵入 | tDCS = 很弱的直流电，非侵入 |
| **Sagittal**：分左右 | **Coronal**：分前后 | horizontal 分上下 |
| **Ipsilateral**：同侧 | **Contralateral**：对侧 | 身体大多由对侧半球控制 |

---

## 分节内容

### 1. 方向词：两两成对

| 意思 | 名字 | 帮你记 |
|---|---|---|
| 上 | superior = **dorsal** | 鲨鱼的背鳍叫 dorsal fin |
| 下 | inferior = **ventral** | 肚子那一面 |
| 前 | anterior = **rostral** | rostrum = 鸟喙、鼻子 |
| 后 | posterior = **caudal** | cauda = 尾巴 |
| 中间 / 侧边 | medial / lateral |  |
| 同侧 / 对侧 | ipsilateral / contralateral | ipsi = same，contra = opposite |

切面：**sagittal** 分左右（箭从额头正中射进去）；**coronal** 分前后（从耳朵绕到耳朵的发箍）；**horizontal** 分上下。

- ⚠️ 前 = anterior = **rostral**
- ⚠️ 侧边是 **lateral**，不是 parietal（parietal 是 lobe）。

### 2. 神经系统的分支

```text
Nervous system
├─ CNS = brain + spinal cord
└─ PNS = 脑和spinal cord以外的所有神经
   ├─ Somatic：随意肌（voluntary muscles）
   │   ├─ sensory / afferent：感官 → CNS
   │   └─ motor / efferent：CNS → 肌肉
   └─ Autonomic（ANS）：不随意肌、器官、glands
       ├─ Sympathetic：fight-or-flight
       └─ Parasympathetic：eat-drink-and-rest
```

### 3. Sympathetic vs parasympathetic

> [!tip]
> **身体不能一边逃命一边消化。** 危险时血液送去肌肉和心脏，消化先停；危险过去之后再调回正常。

|  | Sympathetic（S = Stress） | Parasympathetic（P = Peace） |
|---|---|---|
| 什么时候 | 压力、危险、arousal | arousal 之后恢复；平时的日常运作 |
| 心跳 | ↑ 加快 | ↓ 放慢 |
| 呼吸 | ↑ 加快 | ↓ 放慢 |
| 消化 | ↓ 暂停 | ↑ 恢复、加快 |
| pupils | 放大 | 缩小 |
| 唾液 | 减少（紧张时口干） | 增加 |
| 一句话 | prepares the organs for vigorous activity | restores normal functioning, conserves energy |

- ⚠️ pupils**放大**属于 **sympathetic**

### 4. spinal cord

- ⚠️ **Grey matter 在中间**：cell body + dendrite，是处理中心，**负责反射**
- ⚠️ **White matter 在外围**：有髓axon（myelin 是脂肪所以发白），像电线，把信息**送到脑**或spinal cord其他部分
- 反射弧：receptor → sensory neuron → interneuron（在 grey matter）→ motor neuron → muscle

### 5. Hindbrain 与 midbrain

| 结构 | 功能 | 损伤后 |
|---|---|---|
| **Medulla**（最低，紧接spinal cord） | 呼吸、吞咽、心跳 | 危及生命 |
| **Pons**（medulla 上方） | 连接 cerebellum 和脑的上部；睡眠、做梦、arousal |  |
| **Cerebellum**（pons 后面，褶皱多） | 快速动作、平衡、协调；学来的反射、技能、习惯；注意转移、时间判断 | 笨拙、失衡、口齿不清、分不清节奏快慢 |
| Reticular formation | 穿过 medulla 和 pons；attention、alertness、arousal |  |
| Tectum：**superior colliculus** | **视觉**（眼睛在耳朵上面） |  |
| Tectum：**inferior colliculus** | **听觉** |  |
| Tegmentum | 中间层，含部分 reticular formation 和传导通路 |  |
| **Substantia nigra** | 产生 **dopamine**，让身体准备好动作 | dopamine 太少 → Parkinson's |

- Hindbrain = medulla + pons + cerebellum。Hindbrain 的结构 + midbrain + 其他结构 = **brain stem**
- ⚠️ **midbrain → substantia nigra → dopamine → readiness for movement → 太少 = Parkinson's**
- ⚠️ 生命中枢是 **medulla**，不是 cerebellum

### 6. Forebrain 的subcortical 结构

| 结构 | 功能 |
|---|---|
| **Thalamus** | 感觉中继站：除了**嗅觉**，感觉信息都先经过这里；损伤 → 失去部分感觉 |
| **Hypothalamus**（thalamus 前下方，pituitary 正上方） | 指挥 pituitary 释放hormones；调节体温、吃、喝、睡眠与清醒、性行为、情绪 |
| **Hippocampus**（海马形，temporal lobe内侧） | 形成新的**长期陈述性记忆** |
| **Amygdala**（杏仁形，在 hippocampus 旁边） | **恐惧反应和恐惧记忆** |
| Cingulate cortex（corpus callosum 正上方） | 情绪加工和认知加工 |
| **Basal ganglia** = caudate nucleus + putamen + globus pallidus | 运动控制、运动学习、执行功能 |

- Diencephalon = thalamus + hypothalamus
- Limbic system = thalamus + hypothalamus + hippocampus + amygdala + cingulate cortex：情绪、动机、记忆、学习
- ⚠️ **怕 = amygdala，记住新事 = hippocampus**
- Central canal（spinal cord中央）；4 个 **ventricles** 装着 cerebrospinal fluid：给脑做缓冲，储存hormones和养分

### 7. cerebral cortex

左右半球由 **corpus callosum** 连接。**Contralateral**：每个半球负责身体的**对侧**；hearing、vision 两边都送（bilateral），taste、olfaction 送到同侧（ipsilateral）。

| 叶 | 位置 | 功能 |
|---|---|---|
| **Occipital** | 后下方 | 视觉：primary visual cortex + visual association cortex |
| **Parietal** | 顶部偏后 | **somatosensory cortex**：触觉、温度、身体位置（课件也列了味觉） |
| **Temporal** | 两侧 | 听觉：primary auditory + auditory association cortex；也参与语言、学习、记忆 |
| **Frontal** | 前面和顶部 | 计划、人格、做决定、流利说话；**motor cortex**；**PFC** 执行功能 |

- **PFC**：working memory、inhibition、flexibility、self-control。**Phineas Gage** 左侧 PFC 受伤 → 冲动、缺乏抑制、人格改变
- **Broca's area**（左frontal lobe）：**Broken speech**，听得懂，自己说不顺
- **Wernicke's area**（左temporal lobe）：**Wordy nonsense**，说得流利，但没有意义

> [!example]- 实验卡：Phineas Gage
> - **问题**：frontal lobe，特别是 PFC 受伤，会改变什么？
> - **做法**：Gage 是一名铁路工人，一次爆炸意外让一根铁棍穿过他的头，伤到左侧 frontal lobe 的 PFC。他活了下来，研究者比较他受伤前后的行为。
> - **结果**：他变得冲动、缺乏抑制，熟人说他"不再是 Gage 了"。
> - **所以**：PFC 负责 inhibition、self-control 等 executive functions，也和人格有关。

### 8. 研究方法

| 类别 | 方法 | 要点 |
|---|---|---|
| 损毁 | Lesioning | 用电流破坏电线尖端的脑细胞（动物）；或研究已有脑损伤的人 |
| 刺激 | ESB | 较弱电流，让neuron像收到了信息 |
|  | **DBS**（侵入式） | 植入电极 |
|  | **TMS**（非侵入式） | 线圈在头上施加**磁**脉冲 |
|  | **tDCS**（非侵入式） | 头皮电极通入很弱的直流电 |
| 看结构 | **CT** | X-ray；**身体里有金属也能做** |
|  | **MRI** | 无线电波 + 磁场；**空间分辨率好** |
| 看功能 | **EEG** | 头皮电极记录电活动；**时间分辨率好、空间分辨率差** |
|  | **PET** | 注射放射性葡萄糖 |
|  | **fMRI** | 测血氧变化；图像更清楚 |

- ⚠️ 有金属夹、要看脑结构 → **CT**
- ⚠️ EEG 只**记录**电活动，不刺激；用电流刺激的是 ESB、tDCS、DBS。

### 9. 记忆法：把脑当成一栋楼

Lobes 和 hindbrain / midbrain / forebrain 是两套分法吗？其实不冲突。它们是**楼层**和**房间**的关系：hindbrain → midbrain → forebrain 是从下往上的三层楼；四个 lobes 是**顶楼**（forebrain 的 cortex）里的四个房间。越往下越「保命」，越往上越「高级」。

```text
顶楼 Cortex（forebrain 最外层）：FPOT 四个房间
  ├─ Frontal：做事——motor cortex、计划、人格、Broca（说）
  ├─ Parietal：感觉身体——somatosensory cortex
  ├─ Occipital：看——primary visual cortex（后脑勺）
  └─ Temporal：听——auditory cortex、Wernicke（懂），在耳朵旁
楼上 Forebrain 的subcortical
  ├─ Thalamus = 收发室：除了嗅觉，所有感觉都先到这里再转发
  ├─ Hypothalamus = 恒温器：在 thalamus 下面（hypo = 下），管饿、渴、体温、睡眠，控制 pituitary
  ├─ Hippocampus = 新记忆（事实、事件；H.M.）
  ├─ Amygdala = 恐惧
  └─ Basal ganglia（caudate + putamen + globus pallidus）= 启动动作，接收 dopamine
一楼 Midbrain：中转 + 反射
  ├─ Superior / inferior colliculi：看到 / 听到东西时反射性地转头
  └─ Substantia nigra = substantia nigra，产生 dopamine → 坏了就是 Parkinson
地下室 Hindbrain：保命
  ├─ Medulla = 命：呼吸、心跳、吞咽
  ├─ Pons = 桥：连 cerebellum 和上面；睡眠、做梦、觉醒
  ├─ Cerebellum = 平衡、协调、学会的动作（骑车）
  └─ Reticular formation = 大楼保安：觉醒、选择性注意（决定什么信息能进来）
```

> [!tip]
> 一看到关键词就知道是谁：**呼吸心跳** → medulla；**平衡 / 骑车** → cerebellum；**觉醒 / 注意** → reticular formation；**感觉中转** → thalamus；**饿渴体温** → hypothalamus；**新记忆** → hippocampus；**恐惧** → amygdala；**dopamine + 动作** → substantia nigra（产生）/ basal ganglia（接收）；**缓冲垫（cushioning）** → cerebrospinal fluid（在 ventricles 里）。

**Grey vs white matter**：**白 = myelin**（myelin 是脂肪，看起来白）= axon = **长途电线**，负责把信息上下送到大脑；**灰 = cell body** = **本地机房**，负责处理，所以反射在grey matter就完成了。spinal cord里灰在中间（蝴蝶形）、白在外面。

| 方法 | 看什么 | 原理 | 把自己放进去记 |
|---|---|---|---|
| CT | 结构 | 多角度 X 光 | 撞到头、身上有金属，急诊要快速看有没有出血 → CT（不怕金属） |
| MRI | 结构（更清楚） | 强**磁**场 + 无线电波 | 要很清楚的结构图；**有金属不能做**（Magnet） |
| fMRI | 功能 | 血氧变化 | f = function：看你考试焦虑时哪一区「亮」 |
| PET | 功能 | 注射**放射性葡萄糖**，越活跃的区域吃得越多 | 像给宠物（pet）喂糖，看谁吃得多 |
| EEG | 功能 | 头皮电极记录电活动 | **时间准、位置粗**：像在体育馆外听欢呼，知道什么时候进球，不知道是谁进的（抓癫痫发作的那一刻） |
| TMS | 刺激 | 非侵入的磁脉冲，暂时干扰cortex | 暂时「关掉」一块，看会少了什么功能 |

---

## 跨课链接

- **[[10-Nerve Cells and Synapses]]**：neuron、myelin、反射弧里的 sensory neuron / interneuron / motor neuron；dopamine 和 Parkinson's。
- **[[06-Memory]]**：hippocampus 形成新的 declarative memory（H.M.）；cerebellum 储存 procedural memory。
- **[[12-Sensation and Perception]]**：thalamus 是感觉中继站，嗅觉例外；occipital 管视觉、temporal 管听觉、parietal 管触觉。
- **[[05-Motivation and Emotion]]**：hypothalamus 的 VMH 和 LH 管饥饿；amygdala 和恐惧；sympathetic arousal 是情绪的身体成分。
- **[[09-Language and Thought]]**：Broca's area 和 Wernicke's area。
- **[[04-Intelligence]]**：P-FIT（frontal + parietal）。

## 用在学习上

- 结构多、名字长的时候，先用一个空间比喻把它们串起来（第 9 节"把脑当成一栋楼"：越往下越保命，越往上越高级），比一个个背功能有效。
- 研究方法用 self-reference 来记：想象自己在什么情况下会被安排做哪种检查。撞到头、身上戴着金属 → CT；想看焦虑时哪一区亮起来 → fMRI 或 PET；想抓住癫痫发作的那一刻 → EEG。

## 延伸问题

> [!question]- Thalamus 和 hypothalamus 有什么不同？
> **Thalamus** 是收发室：除了嗅觉，所有感觉都先进 thalamus，再转发到 cortex。所以视觉、听觉、触觉一起出问题、嗅觉却正常，共同的中转站 thalamus 最可疑。**Hypothalamus** 在它下面（hypo = 下），是身体的恒温器：饿、渴、体温、睡眠，并通过 pituitary 控制激素，不负责转发感觉。

> [!question]- 为什么脊髓和大脑里 grey matter 的位置正好相反？
> **White matter** = myelinated axons，是长途电线，负责把信息上下传送；**grey matter** = cell bodies、dendrites、interneurons，是本地机房，负责处理。脊髓里 grey 在中间（蝴蝶形），反射在这里就能完成；大脑里 grey 在外面，就是 cortex（原意是"树皮"）。两个地方相反，所以最容易混。

> [!question]- Caudate nucleus、putamen、globus pallidus 是什么？
> 三个合起来就是 **basal ganglia**，在 forebrain 深处，负责启动和控制动作。Midbrain 的 substantia nigra 产生 dopamine，送到 basal ganglia；dopamine 太少，动作就很难启动，这就是 Parkinson's disease。

> [!question]- Cerebrospinal fluid 做什么？
> 它在 ventricles 里，也包着脊髓，给脑当**缓冲垫**（cushioning），还帮忙运送养分、清除废物。它**不**传递神经信号。

---

## 术语

- **Central nervous system (CNS)** :: brain + spinal cord
- **Peripheral nervous system (PNS)** :: brain 和 spinal cord 以外的所有神经
- **Somatic nervous system** :: PNS 中控制随意肌的部分，分 afferent 和 efferent
- **Autonomic nervous system (ANS)** :: PNS 中控制不随意肌、器官和 glands 的部分
- **Sympathetic division** :: fight-or-flight：心跳加快、瞳孔放大、消化暂停
- **Parasympathetic division** :: rest-and-digest：恢复正常运作、保存能量
- **Grey matter** :: cell bodies 和 dendrites；脊髓里在中间，负责处理和反射
- **White matter** :: myelinated axons；脊髓里在外面，负责上下传信息
- **Reflex arc** :: receptor → sensory neuron → interneuron → motor neuron → muscle
- **Medulla** :: 最低的脑结构，管呼吸、心跳、吞咽
- **Pons** :: 连接 cerebellum 和脑的上部；参与睡眠、做梦、arousal
- **Cerebellum** :: 平衡、协调，以及学会的动作和技能
- **Reticular formation** :: 穿过脑干，管 attention、alertness、arousal
- **Substantia nigra** :: midbrain 中产生 dopamine 的结构；太少导致 Parkinson's
- **Superior colliculus** :: midbrain 的视觉反射中心
- **Inferior colliculus** :: midbrain 的听觉反射中心
- **Thalamus** :: 感觉中继站：除了嗅觉，感觉信息都先经过这里
- **Hypothalamus** :: 控制 pituitary；调节体温、饥饿、口渴、睡眠、性行为
- **Limbic system** :: thalamus、hypothalamus、hippocampus、amygdala、cingulate cortex：情绪、动机、记忆
- **Hippocampus** :: 形成新的长期 declarative memory
- **Amygdala** :: 恐惧反应和恐惧记忆
- **Basal ganglia** :: caudate nucleus + putamen + globus pallidus：运动控制和运动学习
- **Cerebrospinal fluid (CSF)** :: ventricles 里的液体，给脑做缓冲
- **Corpus callosum** :: 连接左右半球的神经纤维束
- **Contralateral control** :: 每个半球负责身体的对侧
- **Occipital lobe** :: 视觉
- **Parietal lobe** :: somatosensory cortex：触觉、温度、身体位置
- **Temporal lobe** :: 听觉，也参与语言理解和记忆
- **Frontal lobe** :: motor cortex、计划、人格、做决定、说话
- **Prefrontal cortex (PFC)** :: working memory、inhibition、self-control 等 executive functions
- **Broca's aphasia** :: 左 frontal 受损：听得懂，但说话慢而吃力
- **Wernicke's aphasia** :: 左 temporal 受损：说得流利，但没有意义
- **EEG** :: 头皮电极记录电活动；时间分辨率好、空间分辨率差
- **CT** :: 多角度 X-ray 看结构；体内有金属也能做
- **MRI** :: 磁场 + 无线电波看结构；更清楚，有金属不能做
- **PET** :: 注射放射性葡萄糖，看哪里活跃
- **fMRI** :: 测血氧变化，看大脑功能
- **TMS** :: 非侵入的磁脉冲，暂时干扰一块 cortex

## 练习题

> 先自己作答，再展开看答案。

**Q1.** 一个人的 medulla 严重受损，最可能危及：
A. 平衡和协调　B. 呼吸和心跳　C. 形成新的长期记忆　D. 视觉信息的中转

> [!success]- 答案
> **B**。Medulla 是生命中枢，管呼吸、心跳、吞咽。
> - A ✗ 是 cerebellum。
> - C ✗ 是 hippocampus。
> - D ✗ 是 thalamus。

**Q2.** 在大脑里，grey matter 和 white matter 的位置是：
A. Grey 在外面（cortex），white 在里面　B. Grey 在里面，white 在外面，和 spinal cord 一样　C. 两者混在一起，没有固定位置　D. Grey matter 只在 cerebellum 里

> [!success]- 答案
> **A**。大脑的 cortex 就是 grey matter，下面是 myelinated axons 组成的 white matter。
> - B ✗ Spinal cord 正好相反：grey 在中间。

**Q3.** 一个病人左边身体的触觉消失了，最可能受损的是：
A. 左边的 parietal lobe　B. 右边的 parietal lobe　C. 左边的 occipital lobe　D. 右边的 temporal lobe

> [!success]- 答案
> **B**。触觉在 parietal lobe 的 somatosensory cortex，而且是 contralateral：左边身体由右半球负责。
> - A ✗ 侧别错了。
> - C ✗ Occipital 管视觉。
> - D ✗ Temporal 管听觉。

**Q4.** 研究者想知道受试者看恐怖图片时，哪个脑区的血氧变化最大。应该用：
A. EEG　B. CT　C. fMRI　D. TMS

> [!success]- 答案
> **C**。fMRI 测血氧变化，能看出哪个区域在工作。
> - A ✗ EEG 记录电活动，时间准但位置粗。
> - B ✗ CT 看结构，不看功能。
> - D ✗ TMS 是用磁脉冲刺激，不是测量。

**Q5.** 上台演讲前心跳加快、瞳孔放大、口干、肚子不饿。这主要是：
A. Parasympathetic division　B. Sympathetic division　C. Somatic nervous system　D. Reticular formation

> [!success]- 答案
> **B**。Fight-or-flight：心跳加快、瞳孔放大、唾液减少、消化暂停。
> - A ✗ Parasympathetic 让身体恢复、消化增加。
> - C ✗ Somatic 管随意肌，不管器官和 glands。
