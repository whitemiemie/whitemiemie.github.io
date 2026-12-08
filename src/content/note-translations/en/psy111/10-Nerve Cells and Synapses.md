---
course: PSY111
lecture: 10
title: Nerve Cells and Synapses
source: b2709f666b8a
created: 2026-11-19
---

# 10 Nerve Cells and Synapses

> [!question] Opening question
> Your finger touches a hot pan, and you pull your hand back in less than a second. **Inside a single neuron**, that signal is electrical; **between two neurons**, it's chemical. How does each part work? And how does the next neuron decide whether to pass the signal on?

## The storyline in one sentence

**Inside a neuron, it's electrical**: a stimulus reaches threshold → Na⁺ flows in, K⁺ flows out → an all-or-none action potential jumps along the axon section by section. **Between neurons, it's chemical**: Ca²⁺ enters → exocytosis releases the transmitter → the transmitter binds to receptors, producing an EPSP or IPSP → only when these add up to threshold does the next neuron fire.

## The big picture

```mermaid
flowchart LR
    subgraph E1["Inside the neuron: electrical signal"]
        DEN["Dendrite<br/>receives"] --> SOMA["Soma"]
        SOMA --> HIL["Axon hillock<br/>the action potential starts here"]
        HIL -->|"saltatory conduction"| TER["Axon terminal"]
    end
    subgraph E2["Between neurons: chemical signal"]
        CLEFT["Synaptic cleft"] -->|"binds to receptor sites"| POST["Postsynaptic neuron<br/>EPSP or IPSP"]
    end
    TER -->|"Ca²⁺ enters → exocytosis"| CLEFT
    POST -->|"summation reaches threshold"| NEXT["Next action potential"]
    CLEFT -.->|"reuptake · enzymatic degradation · diffusion"| OFF(("Cleared"))
```

```mermaid
flowchart LR
    R["Resting −70 mV<br/>pump keeps up the concentration gradient<br/>channels closed"] -->|"stimulus reaches threshold<br/>channels open"| D["Depolarization<br/>Na⁺ rushes in → +40 mV"]
    D -->|"peak: Na⁺ channels close at once<br/>K⁺ channels still open"| RE["Repolarization<br/>K⁺ rushes out, potential falls back"]
    RE --> HY["Hyperpolarization<br/>drops below −70<br/>K⁺ channels close"]
    HY -->|"pump restores the ion distribution"| R
```

> [!tip] The dam and the floodgate
> **The pump is like pumping water up behind a dam**: it uses ATP and works all the time, piling Na⁺ up outside. **A stimulus that reaches threshold is like opening the floodgate**: Na⁺ rushes in down the gradient on its own, using no energy. The concentration gradient only decides "which way it flows once the gate opens"; **what decides when the gate opens is the threshold**.

## Easily confused pairs (multiple-choice traps)

| A | B | How to tell them apart |
|---|---|---|
| **Depolarization**: Na⁺ in, becomes positive | **Repolarization / hyperpolarization**: K⁺ out, back to negative and below −70 | Na⁺ in = up; K⁺ out = down |
| **Absolute** refractory: no stimulus is strong enough | **Relative** refractory: needs a stronger stimulus than usual | |
| **Afferent** = sensory, carries information **into** the CNS | **Efferent** = motor, carries commands **out of** the CNS | **SAME**: Sensory Afferent, Motor Efferent; a = arrive, e = exit |
| **Oligodendrocytes**: myelin in the CNS; damage is usually permanent | **Schwann cells**: myelin in the PNS; can reconnect and repair | |
| **Action potential**: all-or-none | **PSP (EPSP/IPSP)**: graded, can add up | only the action potential is all-or-none |
| **EPSP**: positive ions flow in, depolarization, the accelerator | **IPSP**: K⁺ flows out or Cl⁻ flows in, hyperpolarization, the brake | |
| **Temporal** summation: repeated in the same place within a short time | **Spatial** summation: inputs from different places at the same time | temporal = time, spatial = space |
| **Exocytosis**: transmitter released | **Reuptake**: transmitter taken back | exo = outward |
| **Agonist**: mimics or enhances (benzodiazepine → GABA) | **Antagonist**: blocks or weakens (antipsychotics → dopamine) | SSRIs and MAOIs are neither: they change the **amount** of transmitter |
| **Ionotropic**: opens a channel directly, <1 ms, very brief | **Metabotropic**: G-protein + second messenger, about 30 ms later, lasts seconds to minutes | ionotropic is fast, used for vision; metabotropic is slow, used for taste, smell, attention |
| **Glutamate**: main excitatory | **GABA**: main inhibitory | |
| **Neurotransmitter**: crosses the synapse, fast, local | **Hormone**: carried by the blood, affects many organs, long-lasting | |
| **Sherrington**: inferred synapses and summation from dog reflexes | **Loewi**: showed synaptic transmission is chemical | Sherrington originally thought it was electrical |

---

## Section by section

> Each section shows only the key points; expand to see the full content. `N8` = slide 8 of the Nerve Cells and Impulses slides, `S8` = slide 8 of the Synapses slides.

## Part A: Nerve Cells and Impulses

### 1. Introduction `N4–6`

- **Santiago Ramón y Cajal** (1852–1934) was the first to propose that the cells of the nervous system are **separate from each other**, not fused together.
- Nervous system = **CNS** (brain + spinal cord) + **PNS** (everything else throughout the body).
- The two main kinds of cells in the nervous system: **neurons** (receive and send information) and **glial cells** (the main support structure).

### 2. Structure of a neuron `N8`

| Part | Function |
|---|---|
| **Dendrites** | Receive information from other neurons |
| **Soma** (cell body) | Keeps the cell alive |
| **Nucleus** | Inside the soma; contains the chromosomes |
| **Axon hillock** | The bulge where the axon leaves the soma; **the action potential starts here** (N34) |
| **Axon** | Carries information from the soma to the axon terminals |
| **Myelin sheath** | A fatty layer wrapped around the axon: insulates, protects, speeds up conduction |
| **Axon terminals** | At the **end** of the axon, responsible for communicating with other cells; the vesicles holding transmitter are here |
| **Membrane** | Separates the inside of the cell from the outside |

**Direction of the signal**: dendrite (receives) → soma → axon hillock → axon → axon terminal (sends)

### 3. Three kinds of neurons `N10–15`

Only the neurons in the **spinal cord** fall neatly into three kinds; there are too many kinds of neurons in the brain to classify simply, so we can only say some brain areas handle sensory processing and others handle motor processing (S1).

| | Direction | Also called |
|---|---|---|
| **Sensory neuron** | From the sense organs → CNS. Example: it's the first to fire when you touch a hot pan | **Afferent** (receives information) |
| **Interneuron** | In the **centre of the spinal cord**; receives information from sensory neurons, then sends commands to muscles through motor neurons; also makes up most of the brain's neurons | |
| **Motor neuron** | From the CNS → muscles (skeletal and smooth muscle, such as the stomach); directly controls all muscle movement | **Efferent** (sends information) |

### 4. Glial cells `N16–21`

| Type | Function |
|---|---|
| **Astrocytes** | Synchronise axon activity; clear away waste after neurons die; control blood flow to each brain area, widening blood vessels to bring more nutrients when brain activity increases |
| **Microglia** | Remove waste, viruses, fungi and other harmful **microorganisms**, like an immune system |
| **Oligodendrocytes** (CNS) | Form the myelin sheath; damage is **more likely to be permanent** |
| **Schwann cells** (PNS) | Form the myelin sheath; **can reconnect and repair** after damage |
| **Radial glia** | Guide neuron migration and the growth of axons and dendrites during early brain development; once development ends, most become neurons and some become other glial cells |

### 5. Cell membrane, channels and the pump `N23–24`

- The cell membrane is **semipermeable**: some molecules pass through freely, others need **channels** or a **pump** to get in or out.
- Many channels are **gated**: whether they open or close depends on conditions, such as **voltage**. Particular ions can only pass when the channel is open.
- **Sodium-potassium pump**: each cycle pumps **3 Na⁺ out and 2 K⁺ in**, and needs **ATP**.

### 6. Resting potential `N25–27`

The state of a neuron when it isn't firing: **−70 mV**, with the inside of the cell more negative than the outside.

| Inside the cell | Outside the cell |
|---|---|
| More negatively charged anions | More **Na⁺** |
| More **K⁺** | More Cl⁻ |

Both Na⁺ and K⁺ channels are closed (slide note: some sources say K⁺ channels are partly open). This difference in charge is the **potential**, like a drawn bow, ready for rapid firing.

> [!question]- Why is the inside of the cell negative at rest?
> (Added from general knowledge) Each cycle the pump sends out **3 positive charges** and brings in only **2 positive charges**, so the inside loses 1 **positive** charge overall; add the many negatively charged large molecules already inside the cell, and the inside ends up more negative.

### 7. Action potential `N28–33`

The action potential is the nerve impulse: the charge inside the axon **flips from negative to positive**. Each action potential lasts about **1 millisecond**, and they usually fire in rapid succession.

| Stage | What happens | Potential |
|---|---|---|
| Resting | The pump keeps up the concentration gradient; channels are closed | −70 mV |
| Threshold reached | Stimulation from other neurons is strong enough; Na⁺ and K⁺ channels open | |
| **Depolarization** | **Na⁺ rushes in**, and the inside of the cell becomes positive | +40 mV (note: some books say +30) |
| Peak | **Na⁺ channels close at once**; K⁺ channels are still open | |
| **Repolarization → hyperpolarization** | **K⁺ rushes out**; the potential falls back and drops below −70, then the K⁺ channels close | Below −70 |
| Reset | The pump restores the ion distribution | Back to −70 |

> [!note]- Threshold · all-or-none · coding strength
> - **Threshold of excitement**: above this level, any stimulus causes large-scale depolarization; below it, there's no action potential.
> - **All-or-none**: a neuron either fires at full strength or doesn't fire at all.
> - The action potentials of a given neuron are **all the same strength and speed**. So a strong stimulus doesn't produce a bigger or faster action potential; strength is coded by **firing rate** and **the number of neurons firing**.

> [!note]- Refractory period
> After an action potential, there's a period when the neuron finds it hard to fire again:
> - **Absolute refractory period**: no matter how strong the stimulus, no action potential can be produced.
> - **Relative refractory period**: a stronger stimulus than usual is needed.
> - The slides don't mark where these fall. (General textbooks) The absolute period is roughly from depolarization through most of repolarization, when the Na⁺ channels have just closed and can't open again yet; the relative period is roughly the hyperpolarization phase as it climbs back to −70.

### 8. Conduction of the action potential `N34–36`

- The action potential starts at the **axon hillock**. Once Na⁺ enters at one point, positive ions flow inside the axon to the neighbouring region, slightly depolarizing the next stretch of membrane → it reaches threshold → the voltage-gated Na⁺ channels there open. It's like **toppling dominoes**: each stretch produces a complete action potential again, so the signal doesn't weaken by the time it reaches the end.
- The **myelin sheath** makes it faster. Between the myelin segments are uncovered gaps called **nodes of Ranvier**. The action potential is only regenerated at each node, so it looks like it **jumps** from one node to the next: this is **saltatory conduction**.

> [!note]- Speaker notes: myelin also saves energy `N36`
> In an axon without myelin, Na⁺ has to enter at every point and then be pumped back out. In a myelinated axon, Na⁺ only enters at the nodes, so the pump has much less work to do.

---

## Part B: Synapses

### 9. What a synapse is `S5–6`

Neurons communicate at junctions called **synapses** by **passing on chemicals**.
- **Presynaptic neuron**: the neuron sending the message
- **Postsynaptic neuron**: the neuron receiving the message

### 10. Sherrington: inferring the synapse from reflexes `S7–12`

> [!example]- Study card: Sherrington (1906)
> - **Question**: how do neurons communicate with each other?
> - **Method**: studied **dog reflexes** (automatic muscle responses to stimuli), and coined the word "synapse".
> - **Results** (three observations):
>   1. Reflexes are **slower** than conduction along an axon: an axon conducts at about 40 m/s, but through a reflex arc it's sometimes only 15 m/s or slower, and less consistent.
>   2. Several weak stimuli presented at **slightly different times** or **slightly different places** produce a stronger reflex than a single stimulus.
>   3. When one set of muscles relaxes, another set is excited (for example, the flexor is inhibited and the extensor is excited, S16).
> - **So**: ① the delay happens at special junctions between neurons → the **synapse**; ② → **temporal summation** and **spatial summation**; ③ → synapses can **inhibit** as well as excite (corresponding to what was later called the IPSP).
> - But Sherrington thought synaptic transmission was **electrical**: "too fast to be chemical" (S20 notes). Loewi later proved him wrong.

- **Temporal summation**: weak stimuli **repeated** within a short time build up, so even a stimulus too weak on its own can trigger a nerve impulse.
- **Spatial summation**: inputs from **several places** build up and trigger a nerve impulse.

### 11. EPSP and IPSP `S13–18`

> [!question] Is a PSP a substance or a phenomenon?
> A **phenomenon**: a **change in membrane voltage** in the postsynaptic cell (S14).

| | EPSP (excitatory postsynaptic potential) | IPSP (inhibitory postsynaptic potential) |
|---|---|---|
| How it's produced | **Positive ions flow into** the postsynaptic cell | **K⁺ flows out** or **Cl⁻ flows in** |
| Change in potential | **Graded** depolarization (it can be bigger or smaller) | Temporary hyperpolarization |
| Effect | Makes an action potential **more likely** | An active "**brake**" that suppresses excitation |
| If threshold isn't reached | **Fades quickly** | |

- A single neuron can have **thousands of synapses**, and temporal and spatial summation can happen at the same time.
- Whether an action potential is produced depends on **the balance of IPSPs and EPSPs at that moment**.

> [!tip] The leaky bucket
> Think of the postsynaptic neuron as a **leaky bucket**: EPSPs pour water in, IPSPs scoop water out, and only when the water reaches the line (threshold) does it overflow, which means an action potential.
> - The bucket leaks → EPSPs that don't add up **fade quickly**.
> - One tap pouring in quick succession, stacking up before the water leaks away → **temporal summation**.
> - Several taps pouring at once → **spatial summation**.
> - So "more EPSPs than IPSPs" doesn't necessarily mean it overflows: it depends on whether the water comes in fast enough and in large enough amounts.

### 12. Loewi: transmission is chemical `S20–22`

> [!example]- Study card: Otto Loewi
> - **Question**: is synaptic transmission electrical or chemical?
> - **Method** (the slides only show a figure; the following is added from general knowledge): stimulating the nerve to a frog's heart slowed its heartbeat; when the fluid around this heart was transferred to a second heart, the second heart's beat slowed too.
> - **Results**: stimulating the nerve **releases something** that can slow or speed up the heartbeat. What was transferred was a **chemical**, not free electricity.
> - **So**: synaptic transmission relies on chemicals, that is, **neurotransmitters** (chemicals that cross the synapse and let neurons communicate).
> - But the idea was slow to be accepted: in 1940 most people still thought chemical synapses were the exception, and it wasn't until **1950** that chemical transmission was established as the nervous system's main way of communicating.

### 13. Steps of synaptic transmission `S23–29`

1. **Synthesis**: small-molecule transmitters are made in the axon terminal, large ones in the cell body.
2. **Storage**: transmitters are held in **synaptic vesicles** (small sacs) in the presynaptic terminal.
3. **Release**: an action potential arrives → **Ca²⁺ enters** → the vesicles release transmitter into the synaptic cleft; this is called **exocytosis**.
4. **Binding**: the transmitter crosses the cleft and binds to **receptor sites** on the postsynaptic neuron. Receptors are proteins on the surface of dendrites (or of certain muscle and gland cells), shaped to fit only particular transmitters, like a **lock and key**.
5. **Separation**: the transmitter leaves the receptor, so the next stimulation can happen.
6. **Clearance**:
   - **Reuptake**: taken back by the presynaptic neuron and repacked into vesicles
   - **Enzymatic degradation**: its structure is changed by an enzyme so it can no longer act on receptors. Example: **monoamine oxidase (MAO)** breaks down serotonin, dopamine and norepinephrine
   - **Diffusion**: drifts away
7. (Speaker notes) The postsynaptic cell may also send **negative feedback** to slow further release of the transmitter.

> [!tip] The exam may include a label-the-diagram question
> S28–29 are a label-the-diagram exercise, with 8 labels to fill in: neurotransmitters, synaptic vesicles, exocytosis, receptors, binding to receptor, reuptake, enzymatic degradation, diffusion.

### 14. Seven neurotransmitters `S30–32`

| Transmitter | Excitatory / inhibitory | Functions |
|---|---|---|
| **Acetylcholine (ACh)** | Excitatory or inhibitory | arousal, attention, memory; controls muscle contraction |
| **Norepinephrine (NE)** | Mainly excitatory | arousal, mood |
| **Dopamine (DA)** | Excitatory or inhibitory | movement control, pleasure |
| **Serotonin (5-HT)** | (not stated in the slides) | sleep, mood, anxiety, appetite |
| **GABA** | **Mainly inhibitory** | sleep; inhibits movement |
| **Glutamate** | **Mainly excitatory** | learning, memory formation, nervous system development, synaptic plasticity |
| **Endorphins** | Inhibitory neuromodulator | pain relief |

**What a transmitter does depends on which kind of receptor it binds to** (S32):
- ACh makes skeletal muscle contract, but slows the contraction of heart muscle.
- ACh in the hippocampus is involved in memory.
- **Too little** dopamine released in some brain areas → **Parkinson's disease**; **too much** in other areas → **schizophrenia**.

> [!tip] Memory aid: link transmitter, disorder and drug in one line
> - **Dopamine**: movement + pleasure → too little = Parkinson's, too much = schizophrenia → so antipsychotics are dopamine **antagonists**
> - **GABA**: the brake, sleep → the anti-anxiety drug benzodiazepine is a GABA **agonist**
> - **Serotonin**: mood, sleep, appetite, anxiety → SSRI antidepressants block its reuptake
> - **ACh**: muscles + memory → in early Alzheimer's, the ACh neurons in the hippocampus degenerate (see [[06-Memory]])
> - **Endorphins**: pain relief

> [!note]- Speaker notes: the raw materials for transmitters come from food
> - Choline → ACh (milk, eggs, peanuts)
> - Tryptophan → serotonin (soybeans)
> - Phenylalanine → dopamine, norepinephrine, epinephrine (milk, eggs, cheese, soybeans)

### 15. How drugs affect the synapse `S33–35`

**Acting on receptors**:
- **Agonist**: **mimics or enhances** the transmitter's effect at the receptor. Example: the anti-anxiety drug **benzodiazepine** is a GABA agonist.
- **Antagonist**: **blocks or weakens** the cell's response to the transmitter. Example: **antipsychotic drugs** are dopamine antagonists.
- (Speaker notes) Drugs or gene mutations that affect one kind of receptor may affect behaviour in specific ways.

**Changing the amount of transmitter in the synapse** (without acting directly on receptors):
- **SSRIs** (selective serotonin reuptake inhibitors): **block the reuptake of serotonin**, so serotonin stays in the cleft longer and can bind to receptors again and again.
- **MAOIs** (monoamine oxidase inhibitors): **block MAO**, so transmitters aren't broken down.

- ⚠️ The slides don't use the term competitive inhibitor: SSRIs don't touch the receptor, they just block reuptake. Antipsychotics **block** dopamine receptors; they don't enhance them.

### 16. Ionotropic vs metabotropic `S36–41`

Transmitter binds to receptor → opens ion channels on the postsynaptic side → ions flow → depolarization or hyperpolarization. Whether it produces an EPSP or an IPSP depends on **which kind of ion channel opens**; the effect also depends on whether the receptor is ionotropic or metabotropic.

| | Ionotropic | Metabotropic |
|---|---|---|
| Mechanism | Transmitter binds to the receptor and **immediately opens** an ion channel (transmitter-gated / ligand-gated) | Starts a slower chain of **metabolic reactions** |
| Speed | **< 1 ms** | About **30 ms** after the transmitter is released |
| Duration | Very short (half-life about 5 ms) | Seconds to minutes |
| Suited to | Information that needs updating as fast as possible, such as **vision** | Longer-lasting effects, such as **taste, smell, attention** |
| Common transmitters | glutamate, ACh (excitatory); GABA, glycine (inhibitory; glycine mainly in the spinal cord) | serotonin, dopamine and many others |

> [!note]- Steps of a metabotropic receptor `S41`
> 1. The transmitter binds to the metabotropic receptor, making the rest of the receptor protein **bend**.
> 2. The bending releases a **G-protein** (a molecule bound to GTP that stores energy).
> 3. The G-protein raises the concentration of a **second messenger**, such as **cyclic AMP**.
> 4. The second messenger carries the message to many places inside the cell: opening and closing ion channels, changing protein production, even activating chromosomes.

### 17. Hormones and negative feedback `S43–46`

**Hormone**: a chemical secreted by a gland or other cells and carried by the **blood** to other organs, where it changes their activity. Mostly produced by **endocrine glands**, hormones can cause **long-lasting** changes in **many parts** of the body.

> [!note]- Hormone table `S45` (learn these first: melatonin, leptin, insulin, cortisol, epinephrine, oxytocin)
> | Organ | Hormone | Functions (some) |
> |---|---|---|
> | Hypothalamus | Various releasing hormones | Promote or inhibit the release of hormones by the pituitary |
> | Anterior pituitary | Thyroid-stimulating hormone (TSH) | Stimulates the thyroid gland |
> | | Luteinizing hormone (LH) | Stimulates ovulation |
> | | Follicle-stimulating hormone (FSH) | Promotes egg maturation (female), sperm production (male) |
> | | ACTH (adrenocorticotropic hormone) | Increases steroid hormone secretion by the adrenal gland |
> | | Prolactin | Increases milk production |
> | | Growth hormone | Promotes body growth |
> | Posterior pituitary | Oxytocin | Uterine contractions, milk release, sexual pleasure |
> | | Vasopressin | Raises blood pressure, reduces urine output |
> | Pineal | **Melatonin** | Sleepiness |
> | Adrenal cortex | Steroid | Regulates salt intake |
> | | Aldosterone | Reduces salt excreted in urine |
> | | **Cortisol** | Raises blood sugar and metabolism |
> | Adrenal medulla | **Epinephrine**, norepinephrine | Act like the sympathetic nervous system |
> | Pancreas | **Insulin** | Helps glucose enter cells |
> | | Glucagon | Converts stored fat into blood sugar |
> | Ovary | Estrogens, progesterone | Female sex characteristics, pregnancy |
> | Testis | Testosterone | Male sex characteristics, pubic hair |
> | Kidney | Renin | Regulates blood pressure; involved in hypovolemic thirst (thirst caused by low fluid volume) |
> | Fat cells | **Leptin** | Reduces appetite |

**Negative feedback**: a product in turn **reduces its own production**, bringing a state that has drifted too far back to normal. The slides use the thyroid as the example:

```mermaid
flowchart LR
    HY[Hypothalamus] -->|releasing hormone| AP[Anterior pituitary]
    AP -->|TSH| TH[Thyroid]
    TH -->|"T4, T3: raise metabolism, promote growth and maturation"| BODY[Whole body]
    TH -.->|"when too much: inhibits"| HY
    TH -.->|"when too much: inhibits"| AP
```

> Slide S46 is a figure; this diagram is drawn from the S45 table and general knowledge.

- ⚠️ The pituitary is not a second messenger. A second messenger (such as cyclic AMP) carries signals **inside the cell** and is a step in metabotropic receptors (section 16); the pituitary releases hormones such as TSH to direct other glands.

---

## Links to other chapters

- **[[06-Memory]]**: glutamate is involved in learning, memory formation and synaptic plasticity; ACh in the hippocampus is involved in memory, so the degeneration of ACh neurons in early Alzheimer's affects memory. LTP is plasticity at the level of the synapse.
-  **[[11-Anatomy of the Nervous System]]**: CNS / PNS; the reflex arc sensory → interneuron → motor; the hypothalamus and pituitary control hormones; "too little dopamine → Parkinson's" in S32 connects to how the substantia nigra is involved in movement.
-  **[[12-Sensation and Perception]]**: sensory neurons are where sensation starts; endorphins relieve pain, which connects to gate-control theory.
-  **[[05-Motivation and Emotion]]**: leptin reducing appetite, insulin, cortisol, epinephrine (acting like the sympathetic system), and the hypothalamus.

## Using it when studying

- When learning processes like ion channels, memorising the terms (Na⁺, K⁺, depolarization) isn't enough; you need to be able to tell the cause-and-effect sequence: what opens first, why it opens, when it closes. Memorising terms alone is shallow processing; turning it into a cause-and-effect story (the dam and the floodgate) is elaborative rehearsal (see [[06-Memory]]).
- Linking "transmitter → function / disorder → drug" into one line is easier than memorising three separate tables.

## Extension questions

> [!question]- What is the axon hillock, and how does it relate to threshold?
> The axon hillock is the small region where the cell body joins the axon; it's **where the decision to fire is made**. All EPSPs and IPSPs travel from the dendrites to the cell body and are added up at the axon hillock; if the net value at that moment reaches threshold, an action potential is triggered here and travels down the axon; if not, nothing happens (all-or-none). For the exam you can write: Summation of EPSPs and IPSPs takes place at the axon hillock; if the net potential there reaches threshold, an action potential is fired.

> [!question]- How do EPSPs and IPSPs decide whether the next neuron fires?
> Think of the next neuron as a scoreboard that starts at −70 mV and fires when it reaches threshold:
> - Each EPSP adds a few points (positive ions flow in, depolarization), bringing it **closer to** threshold.
> - Each IPSP takes a few points away (K⁺ flows out or Cl⁻ flows in, hyperpolarization), moving it **further from** threshold.
> - These points are small and fade quickly, so a single EPSP isn't enough.
> - Summation adds up the points **at the same moment**: temporal = the same synapse sending them in quick succession; spatial = many synapses sending them at once.
> - So if 12 EPSPs are spread out over 2 seconds, each fades before the next arrives, they don't add up, and the neuron may not fire.

> [!question]- Why does myelin both speed things up and save energy?
> Na⁺ can't enter where there's myelin; it can only enter at the nodes of Ranvier, so the action potential jumps between the nodes (saltatory conduction), which makes it fast. And because ions only move in and out at the nodes, the sodium-potassium pump has fewer ions to pump back afterwards, which saves energy.

> [!question]- How much of the history of synapse research do I need to know?
> Two people are enough: **Sherrington** studied dog reflexes, inferred that synapses exist and proposed temporal and spatial summation, but thought transmission was **electrical**; **Loewi** used frog hearts to show transmission is **chemical**.

## Key terms

- **Neuron** :: a cell in the nervous system that receives and passes on information
- **Dendrites** :: branches that receive information from other neurons
- **Soma** :: the cell body; keeps the cell working
- **Axon** :: a long fibre that carries information away from the soma
- **Axon terminal** :: the end of the axon, where synaptic vesicles release neurotransmitter
- **Myelin** :: a fatty layer wrapped around the axon that speeds up conduction
- **Saltatory conduction** :: the action potential jumps between nodes of Ranvier, faster and more energy-efficient
- **Glial cells** :: cells that support neurons: astrocytes, microglia, oligodendrocytes, Schwann cells, radial glia
- **Afferent neuron** :: sensory neuron: carries information from the senses into the CNS
- **Efferent neuron** :: motor neuron: carries commands from the CNS to the muscles
- **Resting potential** :: at rest, the inside of the membrane is more negative than the outside, about −70 mV
- **Sodium-potassium pump** :: uses ATP to pump 3 Na⁺ out and 2 K⁺ in
- **Threshold** :: only when the membrane potential reaches this value do voltage-gated Na⁺ channels open
- **Action potential** :: the all-or-none electrical signal once threshold is reached
- **Depolarization** :: Na⁺ flows in and the membrane potential rises to about +40 mV
- **Repolarization** :: at the peak, Na⁺ channels close and K⁺ flows out, so the potential falls back
- **Hyperpolarization** :: K⁺ keeps flowing out and the potential drops below −70 mV
- **All-or-none** :: either fires completely or doesn't fire at all
- **Refractory period** :: the time after an action potential when a neuron can't fire again at all (absolute) or finds it harder to (relative)
- **Synapse** :: where information passes between two neurons
- **Synaptic vesicles** :: small sacs in the axon terminal that hold neurotransmitter
- **Exocytosis** :: vesicles fuse with the membrane and release neurotransmitter into the synaptic cleft
- **Receptor sites** :: places on the postsynaptic neuron where neurotransmitter binds
- **EPSP** :: a graded potential that depolarizes the postsynaptic neuron, making it easier to fire
- **IPSP** :: a graded potential that hyperpolarizes the postsynaptic neuron, making it harder to fire
- **Temporal summation** :: adding up repeated inputs from the same synapse within a short time
- **Spatial summation** :: adding up inputs from many synapses at the same time
- **Axon hillock** :: the start of the axon, where PSPs are added up and the decision to fire is made
- **Reuptake** :: neurotransmitter is taken back into the axon terminal
- **Agonist** :: a substance that mimics or enhances a neurotransmitter's effect
- **Antagonist** :: a substance that blocks or weakens a neurotransmitter's effect
- **GABA** :: the main inhibitory neurotransmitter
- **Glutamate** :: the main excitatory neurotransmitter, involved in learning and memory
- **Ionotropic receptor** :: opens an ion channel directly; fast and brief
- **Metabotropic receptor** :: works through a G-protein and second messenger; slow and long-lasting
- **Hormone** :: a chemical signal released by glands and carried in the blood
- **Negative feedback** :: when a rise in a hormone is detected, the system reduces its secretion

---

## Self-test

> Try answering first, then expand to see the answer.

**Q1.** During an action potential, K⁺ flows out of the cell; the potential first falls back, then drops below −70 mV. These two phases are called:
A. Depolarization, hyperpolarization　B. Repolarization, hyperpolarization　C. Depolarization, repolarization　D. Hyperpolarization, resting potential

> [!success]- Answer
> **B**. Depolarization refers only to the phase where Na⁺ rushes in and the potential rises.

**Q2.** The direct reason voltage-gated Na⁺ channels open is:
A. The pump pumps Na⁺ out of the cell　B. The Na⁺ concentration outside the cell is too high　C. A stimulus brings the membrane potential to threshold　D. K⁺ channels close

> [!success]- Answer
> **C**. A and B are where the concentration gradient comes from; they only decide which way Na⁺ flows, not when the channels open.

**Q3.** The synaptic vesicles that hold neurotransmitter are located in the:
A. Dendrite　B. Soma　C. Axon hillock　D. Axon terminal

> [!success]- Answer
> **D**. The dendrite is the receiving end.

**Q4.** Your finger touches a hot pan. What carries the "hot" message from your finger to your spinal cord?
A. Motor neuron (efferent)　B. Sensory neuron (afferent)　C. Interneuron　D. Schwann cell

> [!success]- Answer
> **B**. SAME: Sensory Afferent. Then an interneuron in the spinal cord passes it to a motor neuron, and the motor neuron pulls your hand back.

**Q5.** Which statement about the EPSP is correct?
A. Like the action potential, it's all-or-none　B. It's a graded depolarization that fades quickly if threshold isn't reached　C. It's caused by K⁺ flowing out　D. As long as there are more EPSPs than IPSPs, an action potential will always be produced

> [!success]- Answer
> **B**. C describes the IPSP. D is a common mistake: what matters is whether **the total added up at that moment** reaches threshold; EPSPs fade quickly, so timing matters too.

**Q6.** How do benzodiazepines (anti-anxiety drugs) and SSRIs (antidepressants) work, respectively?
A. Both are agonists　B. GABA agonist; block the reuptake of serotonin　C. GABA antagonist; block monoamine oxidase　D. Dopamine antagonist; block the reuptake of serotonin

> [!success]- Answer
> **B**. SSRIs don't act directly on receptors; they increase the serotonin in the synaptic cleft and keep it there longer.

**Q7.** Too little dopamine released in certain brain areas is most likely to lead to:
A. Schizophrenia　B. Parkinson's disease　C. Insomnia　D. Increased pain

> [!success]- Answer
> **B**. Too much dopamine in other brain areas is linked to schizophrenia, which is why antipsychotics are dopamine antagonists.

**Q8.** Why are damaged nerves in the PNS more likely to repair than those in the CNS?
A. Myelin in the PNS is formed by Schwann cells, which can reconnect and repair　B. Microglia exist only in the PNS　C. Radial glia become new neurons in the PNS　D. Astrocytes widen blood vessels in the PNS

> [!success]- Answer
> **A**. Myelin in the CNS is formed by oligodendrocytes, and damage there is more likely to be permanent.

**Short-answer practice**: starting from the moment neuron A's action potential reaches the axon terminal, explain how the signal is passed to neuron B, and whether neuron B will produce an action potential. Use Ca²⁺, exocytosis, receptor sites, EPSP/IPSP, summation, threshold and reuptake.

> [!success]- Key points for a model answer
> The action potential reaches the axon terminal, causing **Ca²⁺** to enter, which prompts the synaptic vesicles to release neurotransmitter into the synaptic cleft through **exocytosis**. The transmitter crosses the cleft and binds to matching **receptor sites** on neuron B, opening ion channels: positive ions flowing in produce an **EPSP** (graded depolarization), while K⁺ flowing out or Cl⁻ flowing in produces an **IPSP** (hyperpolarization). Neuron B receives thousands of inputs at once, which add up through temporal and spatial **summation**; only if EPSPs outweigh IPSPs at that moment and the total reaches **threshold** is an all-or-none action potential produced at the axon hillock; otherwise the EPSPs fade quickly. Afterwards, the transmitter leaves the receptors and is cleared by **reuptake**, enzymatic degradation or diffusion, so the next transmission can happen.
