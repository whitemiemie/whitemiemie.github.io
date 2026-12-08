---
course: PSY111
lecture: "12"
title: Sensation and Perception
created: 2026-12-07
takeaway: Sensation 是 receptor 把能量转成神经信号，perception 是大脑用经验和预期把这些信号组织成有意义的东西。
---

# 12 Sensation and Perception（感觉与知觉）

> [!question] 开场问题
> 上课时你听不到冷气的声音，同一道菜越吃越没味道。这两种"感觉消失"发生在同一个地方吗？还有：盯着一个绿色方块看 30 秒，再看白墙，为什么会看到红色？

## 一句话主线

**Sensation** 是 receptor 被某种能量激活，经过 **transduction** 变成神经信号；**perception** 是大脑把这些信号组织、解释成有意义的经验。每种感觉都可以按"刺激 → receptor → 通路 → cortex"来记：视觉（rods / cones → optic nerve → occipital）、听觉（hair cells → auditory nerve → temporal）、味觉、嗅觉（唯一不经过 thalamus）、皮肤感觉和疼痛（gate-control）。知觉靠 Gestalt 原则、深度线索和 constancy 来组织，并且同时用 bottom-up 和 top-down 两种加工。

## 全局图

```mermaid
flowchart LR
    E["能量：光 · 声波 · 化学物质 · 压力"] --> R[Receptor]
    R -->|transduction| N[神经信号]
    N --> TH[Thalamus]
    TH --> CX["Cortex<br/>视觉 → occipital · 听觉 → temporal<br/>触觉 → parietal · 味觉 → insula"]
    N -.嗅觉不经过 thalamus.-> OB["Olfactory bulb → piriform cortex<br/>orbitofrontal cortex · amygdala"]
    CX --> P["Perception<br/>Gestalt · depth cues · constancy<br/>bottom-up + top-down"]
```

## 易混对比（选择题陷阱区）

| A | B | 区分钩子 |
|---|---|---|
| **Absolute threshold**：有没有一个刺激 | **JND**：两个刺激有没有不同 | 两个都是 50% |
| **Habituation**：**大脑**不再注意 | **Sensory adaptation**：**receptor** 不再送信号 | 冷气声 vs 菜越吃越淡 |
| **Subliminal stimulus**：**能**激活 receptor | **Supraliminal**：强到被意识察觉 | subliminal 不是"完全没作用" |
| **Rods**：暗光、无颜色、在周边 | **Cones**：颜色、细节、在 fovea |  |
| **Trichromatic**：三种 cones → 解释色觉缺陷 | **Opponent-process**：成对抑制 → 解释 afterimage |  |
| **Protanopia**：红 cones | **Deuteranopia**：绿 cones | tritanopia = 蓝；第一、第二、第三 |
| **Amplitude** → brightness / volume | **Wavelength** → colour / pitch | purity → saturation / timbre |
| **Pacinian corpuscle**：pressure | **Ruffini ending**：pressure 和 stretch | Meissner = touch；free nerve endings = 痛、温、触 |
| **Proximity**：**空间**近 | **Contiguity**：**时间**近 | continuity = 连续的线条 |
| **Closure**：补完整 | **Similarity**：长得像 |  |
| **Binocular cues**：convergence、binocular disparity | **Monocular cues**：其余全部 | accommodation 和 motion parallax 都是 monocular |
| **Convergence**：两眼向内转，靠**肌肉**感觉 | **Binocular disparity**：两眼影像**不同**，越近差越大 | 两眼轮流看手指会跳 = disparity |
| **Bottom-up**：从感觉特征拼出整体 | **Top-down**：用已有知识去解释 | 常见错法：把两者的方向说反 |
| **Perceptual set**：预期影响你看到什么 | **Perceptual constancy**：条件变了仍知觉为同一个东西 |  |

---

## 分节内容

### 1. 感觉与阈限

- **Sensation**：感觉器官里特殊的receptor被激活的过程。
- **Sensory receptor**：特化的neuron，被不同形式的**能量**刺激（不是被neurotransmitter）。例如眼睛的receptor被光刺激。
- **Transduction**：把外界刺激转成神经活动。

|  | Absolute threshold | Just noticeable difference（JND / difference threshold） |
|---|---|---|
| 问的是 | **有没有**一个刺激 | 两个刺激**有没有不同** |
| 定义 | 能察觉到刺激的最低强度，**50%** 的时候察觉得到 | 两个刺激之间能察觉的最小差异，**50%** 的时候察觉得到 |
| 例子 | 安静房间里 20 英尺外的手表滴答声 | 手上的重量要加多少才觉得变重了 |

| 感觉 | 绝对阈限的例子 |
|---|---|
| 视觉 | 晴朗黑夜里 30 英里外的烛光 |
| 听觉 | 安静房间里 20 英尺外的手表滴答声 |
| 嗅觉 | 一滴香水扩散到三房的公寓 |
| 味觉 | 1 茶匙糖溶在 2 加仑水里 |
| 触觉 | 蜜蜂翅膀从 1 厘米高落到脸颊上 |

- **Subliminal stimuli**：低于意识觉察水平的刺激，强到**能激活receptor**，但不够强到被意识察觉（limin = threshold）。
- **Subliminal perception**：阈下刺激作用于无意识，**可能**影响行为。
- ⚠️ 课件里没有 Weber's law，不用花时间背。

|  | Habituation | Sensory adaptation |
|---|---|---|
| 发生在哪里 | **大脑**不再注意 | **receptor**不再送信号 |
| 定义 | 大脑停止注意持续不变的信息 | receptor对不变的刺激反应变弱 |
| 例子 | 上课时听不到冷气声 | 同一道菜越吃越没味道 |

眼睛会做很小的移动（**microsaccades**），防止视觉receptor出现 sensory adaptation。

### 2. 视觉：光与retina

| 光的物理特征 | 知觉成 |
|---|---|
| Amplitude（波的高度） | **Brightness**（越高越亮） |
| Wavelength（波长） | **Colour / hue** |
| Purity | **Saturation**（颜色的纯度） |

可见光约 **400 nm（紫）→ 500 nm（蓝）→ 700 nm（红）**。

```text
光进入眼睛 → 穿过 ganglion cells 和 bipolar cells → 到达最后面的 photoreceptors
神经信号的方向正好相反：
photoreceptors（rods & cones）→ bipolar cells（interneuron）→ ganglion cells → axon组成 optic nerve
```

|  | Rods | Cones |
|---|---|---|
| 负责 | **没有颜色**、对弱光敏感 | **颜色**和**清晰度** |
| 光线 | 弱光下表现好 | 明亮时表现好 |
| 分布 | retina**周边**（periphery） | **fovea** |

**Contralateral**：**左视野**的信息到**右**visual cortex，右视野到左visual cortex。注意说的是「视野」，不是「左眼」。

### 3. 颜色知觉：两个理论

|  | Trichromatic theory | Opponent-process theory |
|---|---|---|
| 提出者 | Thomas Young（1802），Helmholtz 修改（1852） | Ewald Hering（1874） |
| 核心 | retina有**三种 cones**：S（≈420 nm，蓝紫）、M（≈530 nm，绿）、L（≈560 nm，黄绿）；大脑看**三种 cones 的相对活动**来决定颜色 | 视觉neuron被一种颜色**刺激**、被另一种颜色**抑制**；成对：**红-绿、蓝-黄** |
| 能解释 | 颜色是怎么组合出来的；色觉缺陷 | **Afterimages** |

**afterimage**：一直盯着绿色 → 「绿细胞」疲劳（红细胞一直被抑制）→ 换成看白色 → 对立的「红细胞」较活跃 → 看到**红色**。

- ⚠️ 对立发生在 cones **之后**的视觉 neuron；cones 那一层是 trichromatic。两个理论讲的是不同层次，都对。
- （课外）外科医生穿绿色手术服：一直看红色血液，再看白布会出现绿色 afterimage；穿绿色，它就不显眼。

| 色觉缺陷 | 原因 | 分不清 |
|---|---|---|
| Monochromatic | cones 都不正常 | 只看到灰阶，像黑白电视 |
| Dichromatic: protanopia | **红** cones 不正常 | 红-绿 |
| Dichromatic: deuteranopia | **绿** cones 不正常 | 红-绿 |
| Dichromatic: tritanopia | 缺**蓝** cones | 蓝-黄 |

> [!tip]
> 记法：**Pro**tanopia 是第一个（**Pr**imary = 红），**Deu**teranopia 第二个（绿），**Tri**tanopia 第三个（蓝）。

### 4. 听觉

| 声波的物理特征 | 听成 |
|---|---|
| Wavelength（频率，Hz） | **Pitch**（音高） |
| Amplitude | **Volume**（大小声） |
| Purity | **Timbre**（音色） |

人类听得到约 **20–20,000 Hz**。内耳：**cochlea**（蜗牛形、充满液体）→ 液体包着 **basilar membrane** → 上面的 **organ of Corti** 有 **hair cells**（听觉receptor）→ axon组成 **auditory nerve**。

### 5. 味觉与嗅觉（化学感觉）

- **Taste buds**：口腔中的味觉receptor细胞，大多在舌头上；每个约 20 个receptor；味蕾越多越敏感。
- 味觉信息送到 **gustatory cortex**：在 **anterior insula** 和 **frontal operculum**。
- 五种基本味道：甜、酸、咸、苦、**umami**（鲜味，glutamate，例如 MSG）；可能的第六种：**oleogustus**（脂肪酸）。整个舌头都能处理各种味道。
- **Olfaction**：receptor在**鼻腔顶部**，有纤毛（cilia）；信号**直接**到 **olfactory bulbs**（**不经过 thalamus**）→ 再送到 **piriform cortex**（初级嗅觉cortex）、**orbitofrontal cortex**、**amygdala**。

- ⚠️ 唯一不经过 thalamus 的感觉是**嗅觉**（和 Anatomy 那章连起来）。

### 6. 皮肤感觉与疼痛

| receptor | 检测 |
|---|---|
| Free nerve endings | 疼痛、触觉、温度 |
| Meissner's corpuscle | **触觉**（touch） |
| Pacinian corpuscle | **压力**（pressure） |
| Ruffini ending | 压力和**拉伸** |

**Gate-control theory**：疼痛信号要通过**spinal cord**中的一个「闸门」。从身体或大脑来的**非疼痛**信号可以把闸门关上 → 例如揉撞到的地方，疼痛会减轻。**Endorphins** 也会抑制疼痛的传递。

### 7. 知觉：怎么组织

| Gestalt 原则 | 意思 | 例子 |
|---|---|---|
| Figure-ground | 把物体（figure）看成在背景上 | Reversible figures：花瓶 / 两张脸 |
| Proximity | **距离近**的看成一组 | 靠得近的点看成一列 |
| Similarity | **看起来像**的看成一组 | 同颜色的点看成一行 |
| Closure | 把不完整的图形**补完整** | 有缺口的圆还是看成圆 |
| Continuity | 倾向看成**连续**、简单的图形 | 两条交叉的线看成两条直线，不是四段 |
| Contiguity | **时间上**接近的两件事看成有关 | 说完一句话刚好门砰一声，以为是冲着自己 |

- ⚠️ **Contiguity** = 时间；**continuity** = 连续的线条；**proximity** = 空间距离。

### 8. 深度知觉

| Monocular cues（一只眼就够） | 意思 |
|---|---|
| Linear perspective | 平行线在远处看起来**汇合**（铁轨） |
| Relative size | 知道大小的东西看起来小 → 判断它在远处 |
| Texture gradient | 纹理越远越细、越小（沙滩上的石子） |
| Aerial (atmospheric) perspective | 越远越**朦胧**（远山） |
| Overlap (interposition) | 被挡住的东西在后面 |
| Motion parallax | 移动时，**近的**东西看起来动得**快**，远的动得慢（火车窗外） |
| Accommodation | 大脑用**水晶体厚度**的变化判断距离 |

| Binocular cues（需要两只眼） | 意思 |
|---|---|
| Convergence | 两眼转向同一物体；越近转得越多（**肌肉**线索） |
| Binocular disparity | 两眼看到的影像不同；**越近差异越大** |

- ⚠️ Accommodation 和 motion parallax 都是 **monocular**，最容易被误当成 binocular。
- ⚠️ 手指放在面前、左右眼轮流看会"跳" = **binocular disparity**（两眼影像不同）。Convergence 是两眼**向内转**的肌肉感觉。

### 9. 错觉、知觉定势、两种加工

- **Hermann grid**：交叉处好像有灰点。**Müller-Lyer**：箭头向内或向外让一样长的线看起来不一样长。**Moon illusion**：地平线上的月亮前面有建筑物可以比较，看起来更大。**Rotating snakes**：部分是眼睛移动造成。**Enigma**：microsaccades 造成看起来在动。
- **Perceptual set / expectancy**：过去的经验或期待影响你怎么知觉——你看到什么，取决于你**预期**看到什么。
- **Top-down**：用已有的知识把特征组织成整体（拼图时看着完成图）。**Bottom-up**：从小特征拼出整体（不看完成图直接拼）。大多数时候两者同时使用。
- **Perceptual constancy**：门打开时形状变了，仍然知觉为长方形（shape）；走远的人看起来小了，仍然知觉为一样高（size）；光线暗了，苹果仍然是红的（brightness / colour）。

---

## 跨课链接

- **[[11-Anatomy of the Nervous System]]**：thalamus 是感觉中继站；occipital、temporal、parietal 各管哪种感觉。
- **[[10-Nerve Cells and Synapses]]**：receptor 是特化的 neuron；endorphins 抑制疼痛；刺激强度靠 firing frequency 编码。
- **[[06-Memory]]**：sensory memory（iconic、echoic）是知觉的入口。
- **[[09-Language and Thought]]**：mental imagery 和视觉用同样的脑区，但活动较弱，是 top-down。
- **[[01-Introduction to Psychology]]**：Gestalt 学派（Wertheimer）。

## 用在学习上

- 用生活里的例子记概念：上课时听不到冷气声 = habituation；同一道菜越吃越淡 = sensory adaptation；两句话紧挨着，听的人以为后一句在影射前一句 = contiguity。
- 看笔记时，预期也会影响你"看到"什么（perceptual set）：已经知道答案的内容读起来特别顺，容易以为自己会了。所以要合上笔记自己讲一遍。

## 延伸问题

> [!question]- Perceptual set 和"对事件的解释不同"是一回事吗？
> 不是。Perceptual set 说的是**知觉**：同一个模糊的图形，期待看字母就看成 B，期待看数字就看成 13。同一次失败，有人看成改进的机会、有人觉得自己不行，这是对事件的**解释**（cognitive appraisal），不属于知觉。

> [!question]- 三种 dichromatic 色觉缺陷怎么记？
> 用词头：**Prot**anopia = 第一 = 红 cones 不正常；**Deuter**anopia = 第二 = 绿 cones 不正常；**Trit**anopia = 第三 = 蓝 cones 不正常。前两种都是红绿分不清，tritanopia 是蓝黄分不清。Monochromatic 是只看得到灰阶。

> [!question]- 揉一揉为什么会没那么痛？
> Gate-control theory：疼痛信号要进大脑，得先过 spinal cord 里的一道闸门。揉、按、摸产生的**非疼痛**触觉信号会把闸门关上，疼痛信号就比较难通过。大脑也能从上往下关门，所以分心或心情好时也觉得没那么痛。

> [!question]- 同一个音，钢琴和小提琴为什么听起来不一样？
> 因为 **timbre**（音色）不同。Pitch 看频率，loudness 看 amplitude，timbre 看声波的 purity，也就是混了多少不同的频率。两种乐器弹同一个音，基本频率一样，但混进的其他频率不同。

---

## 术语

- **Sensation** :: 感觉器官里特殊的 receptor 被激活的过程
- **Transduction** :: 把外界刺激转成神经活动
- **Absolute threshold** :: 50% 的时候能察觉到刺激的最低强度
- **Just noticeable difference (JND)** :: 50% 的时候能察觉的两个刺激之间的最小差异
- **Subliminal stimulus** :: 能激活 receptor、但低于意识察觉水平的刺激
- **Habituation** :: 大脑停止注意持续不变的信息
- **Sensory adaptation** :: receptor 对不变的刺激反应变弱
- **Microsaccades** :: 眼睛很小的移动，防止视觉 receptor 出现 sensory adaptation
- **Rods** :: 对弱光敏感、不分颜色，在 retina 周边
- **Cones** :: 负责颜色和清晰度，集中在 fovea
- **Fovea** :: retina 中央 cones 最集中、视觉最清楚的地方
- **Trichromatic theory** :: 三种 cones 的相对活动决定颜色
- **Opponent-process theory** :: 视觉 neuron 成对互相抑制（红-绿、蓝-黄），解释 afterimage
- **Afterimage** :: 盯着一种颜色后看白色，看到它的对立色
- **Protanopia** :: 红 cones 不正常，分不清红绿
- **Deuteranopia** :: 绿 cones 不正常，分不清红绿
- **Tritanopia** :: 缺蓝 cones，分不清蓝黄
- **Pitch** :: 声波频率被听成的音高
- **Timbre** :: 声波纯度被听成的音色
- **Cochlea** :: 内耳里充满液体的蜗牛形结构
- **Hair cells** :: organ of Corti 上的听觉 receptor
- **Gustatory cortex** :: 味觉 cortex，在 anterior insula 和 frontal operculum
- **Olfactory bulb** :: 嗅觉信号的第一站，不经过 thalamus
- **Gate-control theory** :: 脊髓里的"闸门"被非疼痛信号关上，疼痛就减轻
- **Figure-ground** :: 把物体看成在背景上
- **Proximity** :: 距离近的看成一组
- **Similarity** :: 看起来像的看成一组
- **Closure** :: 把不完整的图形补完整
- **Continuity** :: 倾向看成连续、简单的图形
- **Contiguity** :: 时间上接近的两件事被看成有关
- **Convergence** :: 两眼转向同一物体，越近转得越多（binocular）
- **Binocular disparity** :: 两眼看到的影像不同，越近差异越大
- **Monocular cues** :: 一只眼就够的深度线索：linear perspective、relative size、texture gradient、aerial perspective、overlap、motion parallax、accommodation
- **Perceptual constancy** :: 条件改变时，仍把物体知觉为同样的大小、形状、颜色
- **Perceptual set** :: 过去的经验或期待影响怎样知觉
- **Top-down processing** :: 用已有的知识把特征组织成整体
- **Bottom-up processing** :: 从小特征拼出整体

## 练习题

> 先自己作答，再展开看答案。

**Q1.** 刚进咖啡店时闻到很浓的咖啡味，坐了半小时后几乎闻不到了。这主要是：
A. Habituation　B. Sensory adaptation　C. Absolute threshold 升高　D. Perceptual set

> [!success]- 答案
> **B**。气味持续不变，receptor 的反应变弱 = sensory adaptation。
> - A ✗ Habituation 是大脑不再注意，receptor 其实还在送信号。

**Q2.** 盯着一面绿色的旗看 30 秒，再看白墙，会看到一面红色的旗。最能解释这个现象的是：
A. Trichromatic theory　B. Opponent-process theory　C. Gate-control theory　D. Top-down processing

> [!success]- 答案
> **B**。"绿"细胞疲劳，对立的"红"细胞相对活跃 → 红色的 afterimage。
> - A ✗ Trichromatic 解释颜色怎样组合出来和色觉缺陷，解释不了 afterimage。

**Q3.** 两只眼睛看同一个近处的东西，各自看到的影像略有不同；东西越近，差别越大。这个深度线索是：
A. Convergence　B. Binocular disparity　C. Motion parallax　D. Accommodation

> [!success]- 答案
> **B**。两眼影像的差别 = binocular disparity。
> - A ✗ Convergence 是两眼向内转的肌肉感觉。
> - C、D ✗ 都是 monocular cues。

**Q4.** 根据 gate-control theory，疼痛信号要先通过哪里的「闸门」才能到大脑？
A. Thalamus　B. Spinal cord　C. Somatosensory cortex　D. Free nerve endings

> [!success]- 答案
> **B**。闸门在 spinal cord；揉一揉产生的非疼痛信号能把它关上。

**Q5.** 唯一不经过 thalamus、直接送到 olfactory bulb 的感觉是：
A. 味觉　B. 听觉　C. 嗅觉　D. 触觉

> [!success]- 答案
> **C**。嗅觉信号到 olfactory bulb，再送到 piriform cortex、orbitofrontal cortex 和 amygdala。
> - 其他感觉都先经过 thalamus 再转发到 cortex。
