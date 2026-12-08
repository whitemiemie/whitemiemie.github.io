---
course: PSY111
lecture: 6
title: Memory
source: 29e28711875f
created: 2026-11-19
---

# 06 Memory

> [!question] Opening question
> Why do you only remember the beginning of what you learned three weeks ago? Was the forgotten part **never stored**, **stored but gone**, or **stored but impossible to find**?

## The storyline in one sentence

Memory has three steps: **encoding → storage → retrieval**. Whether something sticks depends mainly on whether, during encoding, the new information was **connected to what you already know** (deep processing / elaborative rehearsal). The more connections, the more cues you have at retrieval.

## The big picture

```mermaid
flowchart LR
    IN[Sensory input] --> SM["Sensory memory<br/>iconic ≈0.25s · echoic 2–4s"]
    SM -->|"selective attention<br/>Broadbent filter vs Treisman attenuation"| STM["STM / Working memory<br/>7±2 · 12–30s"]
    STM -->|"maintenance rehearsal (stays in STM)"| STM
    STM -->|"rote learning (weak)<br/>elaborative rehearsal (strong)"| LTM[LTM]
    LTM -->|"retrieval: recall / recognition"| OUT[Remembered]
    SM -.->|decay / masking| X1((Forgotten))
    STM -.->|decay / interference| X1
    LTM -.->|"interference / retrieval failure"| X1
```

```mermaid
flowchart TD
    LTM[Long-term memory] --> D["Declarative = explicit<br/>conscious, can be put into words"]
    LTM --> N["Nondeclarative = implicit<br/>unconscious, shows in behaviour"]
    D --> E["Episodic<br/>personal experiences: what you had for breakfast today"]
    D --> S["Semantic<br/>facts and knowledge: how many kinds of memory there are"]
    N --> P["Motor skills · habits ·<br/>classically conditioned reflexes · emotional associations"]
```

## Easily confused pairs (multiple-choice traps)

| A | B | How to tell them apart |
|---|---|---|
| **Context**-dependent: the physical environment | **State**-dependent: your physical or mental state | context = the setting, state = your condition |
| **Proactive** interference: **old** information interferes with new | **Retroactive** interference: **new** information interferes with old | pro = forward: the old pushes forward onto the new; retro = backward: the new pushes back onto the old |
| **Anterograde** amnesia: can't remember new things **after** the injury | **Retrograde** amnesia: forgets what happened **before** the injury | retro = backward |
| **Recall**: almost no cues (short-answer questions) | **Recognition**: the cue is the answer itself (multiple choice) | that's why multiple choice is easier than short answer |
| **Broadbent** filter: unattended signals are **blocked** | **Treisman** attenuation: unattended signals are **weakened** | the cocktail party effect overturned the filter model |
| **Maintenance** rehearsal: stays in STM | **Elaborative** rehearsal: goes into LTM (more effective) | rote learning = forcing things into LTM by maintenance rehearsal |
| **Massed** practice: cramming everything right before the exam | **Distributed** practice: spaced-out revision (better) | |
| **Episodic**: personal experiences | **Semantic**: general knowledge | both are declarative |
| **H.M.**: hippocampus surgically removed, couldn't form new memories | **Phineas Gage**: an iron rod went through his PFC, his personality changed | a common mistake: thinking H.M. was the one with the iron rod through his head |

---

## Section by section

> Each section shows only the key points; expand to see everything. `S12` means slide 12.

### 1. What memory is · three models `S4–7`

Memory is an active system: encoding (turning sensory information into a form the brain can store) → storage (keeping it) → retrieval (getting it back out).

> [!note]- The three models
> - **Information-processing model**: compares memory to a computer processing information, in three stages (sensory → STM → LTM). The most influential, but criticised for treating memory as separate "boxes" when research suggests it's more of a continuum.
> - **Parallel distributed processing (PDP)**: memory happens **simultaneously** across a huge neural network, so several aspects of a memory can be retrieved at once, and responses are faster.
> - **Levels-of-processing model**: information processed by **meaning** (deep) is remembered longer and better than information processed only by **sound or appearance** (shallow).

- ⚠️ Shallow processing is by **appearance** (structural) or **sound** (phonemic). Iconic is the visual sensory memory, not a level of processing.

### 2. Sensory memory `S11–15`

Raw sensory information stays for only a very short time.

| | Iconic (visual) | Echoic (auditory) |
|---|---|---|
| Capacity | Everything you can see at a glance | What you can hear in an instant, smaller than iconic |
| Duration | About 0.25 seconds | About 2–4 seconds |

> [!note]- Details
> - **Masking**: information in iconic memory is quickly pushed out by new information.
> - **Eidetic imagery**: a rare ability to hold a visual image for more than 30 seconds (up to about 4 minutes), as clearly as if you were still looking at it. It isn't the same as having a "photographic memory".
> - **Why do we need iconic memory?** It compensates for the tiny movements of the eyes, so the world looks stable and continuous; it also gives the brain time to decide whether the information should enter awareness.
> - **An everyday example of echoic memory**: you're daydreaming and your mum asks you something; you take a moment to react, but you can still "replay" what she said.

> [!example]- Study card: Sperling (1960) `S14`
> - **Question**: after one glance, how much is actually stored in iconic memory?
> - **Method**: a 3×3 grid of letters is flashed briefly. (a) Participants report all the letters; (b) after the grid disappears, a tone sounds, with different pitches for different rows, and participants report only that row.
> - **Results**: (a) on average only about 4 letters could be reported; (b) whichever row was cued, it could be reported; the later the tone, the fewer letters reported.
> - **So**: iconic memory stores **the whole grid** (large capacity) but fades in under a second (very short duration). "Only 4 letters reported" is because the rest had already faded while reporting.

### 3. Selective attention: the gate from sensory memory to STM `S18`

Decides which sensory information gets into STM.

> [!note]- Two models + the evidence that overturned one
> - **Broadbent's filter model**: the bottleneck is between sensory memory and STM; the brain screens in advance for what's "important" (like triage in a hospital emergency department), and the rest is **blocked**.
> - **It can't explain the cocktail party effect**: you're focused on talking with a friend, and someone in the background mentions your name, and you hear it. If background sound had already been blocked, you couldn't have heard it.
> - **Treisman's attenuation model**: two stages. ① First, filtering by simple physical features; unselected signals are **weakened** (attenuated) but not deleted; ② only those above an "importance threshold" are processed. Your name is subjectively important, so it gets through even when weakened.
> - Example: a sleeping mother wakes up when her baby cries, but not when a dog barks.

### 4. STM and working memory `S21–23`

STM: where information is held briefly while it's being used. **Capacity 7±2** (Miller's magic number), **lasts about 12–30 seconds without rehearsal**, mainly encoded as **sound**.

> [!note]- Details
> - **Digit-span test**: read out a string of digits and ask the person to repeat them in order, to measure STM capacity.
> - **Chunking**: grouping bits of information into meaningful units lets STM hold more (e.g. splitting a phone number into parts). Newer research suggests that without chunking, the real capacity may only be 3–5 items.
> - **Easily disrupted**: if you're interrupted while counting, you have to start again; information beyond capacity also interferes with itself.
> - Because STM relies mainly on sound, people "talk to themselves" in their heads.
> - **Maintenance rehearsal**: repeating information in your head to **keep it in STM**.

> [!note]- Working memory (Baddeley & Hitch, 1974)
> - An **updated concept** of STM: STM isn't just a passive "storeroom" but a system that **actively processes** information.
> - Components: the **central executive** (the boss, coordinating the other parts), the **phonological loop** (sound), the **visuo-spatial sketchpad** (images and space), and the **episodic buffer** (integrating information from the other parts with related content from LTM; added by Baddeley in 2000).
> - Example: when you read a novel, the sketchpad builds the characters and scenes in your mind while the phonological loop "reads" the dialogue aloud.

### 5. STM → LTM: how things get stored `S26`

- **Rote learning**: repeating something with maintenance rehearsal to force it into LTM. Inefficient, because it leaves only one kind of cue (sound). Example: what's the 15th letter of the alphabet? Most people have to sing it from the start.
- **Elaborative rehearsal**: connecting new information to what you already know so that it becomes meaningful. This **adds retrieval cues**, and corresponds to deep processing in the levels-of-processing model.
- (Beyond the course) Connecting information to **yourself** (self-reference) is one of the strongest forms of deep processing.

### 6. LTM: types and organisation `S26–32`

Capacity is in theory unlimited, and storage is "more or less permanent"; meaningful, important information is stored longer. For the types, see the LTM diagram above.

> [!note]- Details on nondeclarative (implicit) memory
> - It doesn't enter awareness but affects behaviour, which is how we can infer it exists. Examples: try explaining how to tie a shoelace without using your hands; once you learn to ride a bike, you never forget.
> - Being frightened by a dog as a small child, not remembering it as an adult, yet always being afraid of dogs: emotional associations are nondeclarative.
> - The **amygdala** handles emotional associations (e.g. fear); the **cerebellum** handles conditioned reflexes, skills and habits.

> [!note]- Details on declarative (explicit) memory
> - **Semantic**: general knowledge, usually learned through formal education.
> - **Episodic**: personal experiences that others can't know directly. They are constantly updated and revised, and only especially meaningful ones are kept long-term.
> - (Lecturer's note) Research shows women are slightly better at retrieving episodic memories, possibly because they use more verbal cues when encoding; there is no gender difference for semantic memory.

> [!example]- Study card: semantic network model (Collins & Quillian, 1969) `S31–32`
> - **Question**: LTM stores a nearly unlimited amount of information, so why is retrieval still so fast?
> - **Method**: people judged statements like "Is a canary a bird?" and "Is a canary an animal?", and their reaction times were recorded.
> - **Results**: judging "is an animal" was slower than judging "is a bird".
> - **So**: LTM is organised by meaning into a network, with related concepts stored "close together". Going from canary to bird crosses one node; going to animal crosses two. The PDP model adds that the whole network is retrieved **in parallel**.

### 7. Retrieval: how things are pulled out `S34–38`

**The more cues something is stored with, the easier it is to retrieve.** When you can't remember something, it's often because it wasn't processed well when it was stored.

> [!note]- Encoding specificity
> Memories are easier to retrieve when the conditions at retrieval match the conditions when the memory was formed.
> - **Context-dependent learning**: the **physical environment**. Examples: divers who learned words underwater did better when tested underwater (Godden & Baddeley, 1975; the slides don't name them); you walk into another room and forget why, then go back to the first room and remember.
> - **State-dependent learning**: your **physical or mental state**. Example: when you're angry during an argument, it's especially easy to recall everything the other person has ever done to annoy you.

- ⚠️ Context- and state-dependent learning are two kinds of **encoding specificity**, not types of recall.

> [!note]- Recall vs recognition
> - **Recall**: very few cues; you have to "pull" the information out yourself, as in short-answer or fill-in-the-blank questions. When it fails, that's **retrieval failure**, such as the **tip-of-the-tongue (TOT)** state: you know how long the word is and what letter it starts with, but you just can't say it. The fix is to stop trying for a while; your brain keeps searching in the background, and the word will pop up on its own.
> - **Recognition**: the cue is the answer itself; you only have to judge "have I seen this before?", as in multiple-choice or true/false questions. It's very accurate for faces, but prone to **false positives** (thinking you recognise something you've never seen), a mistake eyewitnesses often make.

> [!note]- Serial position effect `S38`
> - In a list of information, the beginning and end are remembered better than the middle.
> - **Primacy effect**: information at the start had more time for rehearsal and entered LTM.
> - **Recency effect**: information at the end is still in STM, so it's easiest to recall right away. With delayed recall, this effect disappears.
> - Applications: going first or last in an interview makes you more memorable; when revising, cut the material into small chunks to reduce the "middle".

### 8. Automatic encoding · flashbulb memory `S40`

Some information enters LTM with almost no effort, such as "was the traffic heavy on the way today?"

> [!note]- Flashbulb memory
> - Unexpected, emotionally intense events are encoded automatically, such as where you were when you heard major news; this also includes personal experiences like a first date or an embarrassing moment.
> - Mechanism: strong emotions trigger hormone release, which strengthens LTM formation.
> - **But**: these memories feel very vivid, yet they fade and get rewritten just like ordinary memories. **Vivid doesn't mean accurate**, which leads into the next section on reconstructed memory.

### 9. Memory is reconstructed `S42–43`

Every time a memory is retrieved, it is **rebuilt** (constructive processing) and may be rewritten by new information.

> [!note]- Details
> - **Hindsight bias**: rewriting the original memory with information learned later, and believing you "knew it all along".
> - **Misinformation effect**: misleading information received after an event changes the memory of the event itself.
> - **False memory syndrome**: wrong or false memories formed through other people's suggestions (often under hypnosis). But a false memory **has to seem plausible** to form easily.

> [!example]- Study card: Pezdek & Hodge (1999)
> - **Question**: can any false memory be implanted?
> - **Method**: children were shown descriptions of 5 childhood events and told they were all true, but 2 were false: one plausible (getting lost in a shopping mall) and one implausible.
> - **Results**: the plausible false event was more easily "remembered".
> - **So**: a false memory has to **seem like it could have happened**. However, later research found that giving false feedback can also make implausible events seem "plausible".

### 10. Forgetting `S44–49`

> [!example]- Study card: Ebbinghaus's forgetting curve `S45–46`
> - **Question**: what pattern does forgetting follow?
> - **Method**: using nonsense syllables (such as GEX, WOL) to avoid help from word associations, he memorised a list and tested himself after different intervals.
> - **Results**: forgetting is **fastest in the first hour** after learning, then levels off.
> - **So**: spaced revision (distributed practice) works better than cramming everything right before the exam (massed practice / cramming).

**Four causes of forgetting**:

| Cause | Meaning | Mainly happens in |
|---|---|---|
| Encoding failure | It was never stored (not attended to, or interfered with) | Example: what models were the 5 cars you passed on the way? |
| Decay / disuse | Memory traces fade from long disuse | Sensory memory, STM; LTM is explained by disuse, which can't explain memories that can still be recalled years later |
| Interference | proactive: the old interferes with the new (an old phone number); retroactive: the new interferes with the old | LTM |
| Retrieval failure | It's stored but can't be found (TOT) | LTM |

> [!note]- More
> - **Adaptive forgetting**: suppressing information that's no longer needed makes the needed information easier to retrieve. Forgetting has its uses.
> - **Hyperthymesia**: the ability to recall every day of one's past in extreme detail.

### 11. The neural basis of memory `S50–58`

**The hippocampus forms new declarative long-term memories**: the single most important sentence in this section.

> [!note]- Which brain area does what `S52`
> | Brain area | Role |
> |---|---|
> | Hippocampus | Forms new semantic and episodic memories |
> | Amygdala | Forms new emotional memories |
> | Cerebellum, motor cortex | Store procedural (skill) memories |
> | Prefrontal cortex | STM |
> | Frontal lobe | Stores semantic and episodic memories |
> | Temporal lobe | Forms and stores semantic and episodic memories; involved in processing new information in STM |
> | Posterior parietal cortex | Retrieves episodic memories |

> [!note]- Consolidation · LTP
> - **Consolidation**: the changes in the structure and function of neurons as a memory forms. Fast ones take minutes (remembering a name); slow ones take years (learning a language). **Sleep** is important for it.
> - **Long-term potentiation (LTP)**: repeated stimulation changes the number and sensitivity of a synapse's receptors; part of consolidation.

> [!example]- Study card: Patient H.M. `S55`
> - **Background**: severe epilepsy; both hippocampi and the neighbouring medial temporal lobe structures were removed.
> - **Results**: he could never again form new declarative memories (neither semantic nor episodic), but his **nondeclarative memory was intact**.
> - **So**: ① the hippocampus is key to forming new declarative memories; ② declarative and nondeclarative memory are **two separate systems**, which is the evidence for dividing LTM into two main types.

- ⚠️ Don't confuse him with **Phineas Gage**: Gage had an iron rod go through his head, damaging his PFC and changing his personality ([[11-Anatomy of the Nervous System]]); H.M. had his hippocampus **surgically** removed and couldn't remember new things.

> [!note]- Amnesia `S56–58`
> - **Retrograde amnesia**: forgetting what happened **before** the injury. Common after accidents and electroconvulsive therapy, because consolidation was interrupted. Analogy: a computer autosaves every 5 minutes, so when it crashes, the last 5 minutes of work are lost.
> - **Anterograde amnesia**: being unable to form new long-term memories **after** the injury, which can be caused by hippocampal damage (e.g. H.M.).
> - **Alzheimer's disease**: the most common type of dementia in older people. Anterograde amnesia comes first, then retrograde too. Early on, acetylcholine-producing neurons in the hippocampus degenerate. Medication can only slow it down, not reverse it. Risk factors: high cholesterol, high blood pressure, smoking, obesity, type 2 diabetes, lack of exercise.
> - **Infantile amnesia**: being unable to recall anything before age 3. The earliest memories may be implicit and hard to become aware of; explicit memories only form after the hippocampus matures and language develops.

---

## Links to other chapters

- **[[12-Sensation and Perception]]**: sensory memory is the entry point to perception; bottom-up / top-down processing belong to that chapter.
- **[[07-08 Learning]]**: classically conditioned reflexes are stored in nondeclarative memory.
- **[[10-Nerve Cells and Synapses]]**: glutamate is involved in learning, memory formation and synaptic plasticity; ACh in the hippocampus is involved in memory, which is why the early degeneration of ACh neurons in Alzheimer's affects memory (Synapses slides S31–32). LTP is plasticity at the level of the synapse.
- **[[11-Anatomy of the Nervous System]]**: where the hippocampus, amygdala and cerebellum are.
- **[[05-Motivation and Emotion]]**: the amygdala and emotion; the emotional mechanism behind flashbulb memories; stress damages memory (`S36`).

## Using it when studying

- **Multiple choice tests recognition; short answers test recall.** Recall is harder, so closing your notes and explaining things yourself is more effective than reading through your notes. Reading your notes is only recognition, and it easily fools you into thinking you already know it.
- **Don't always start revising from page one** (serial position effect): the middle part is the most easily neglected, so try starting from the middle or the end.
- **Revising over several days beats cramming the night before** (distributed practice; see Ebbinghaus's forgetting curve).
- **Connect new concepts to what you've already learned**, for example by linking notes to each other and using examples from your own life. That's elaborative rehearsal: the more connections, the more retrieval cues.

## Extension questions

> [!question]- Are working memory and STM the same thing?
> They refer to the same brief memory, but see it differently. Traditional STM is like a **storeroom**: information is put in and waits to be rehearsed or to disappear. Baddeley & Hitch's working memory sees it as a **workbench**: information is actively processed there, as in mental arithmetic or understanding a sentence while reading it. So working memory is seen as an updated concept of STM, not a separate system.

> [!question]- Can nondeclarative memory be divided further?
> Yes. Three common types: **procedural memory** (skills and habits, such as typing or riding a bike), **conditioned responses** (such as feeling tense at the smell of a dentist's clinic) and **priming** (information you've encountered before makes you recognise related things faster without realising it).
> An easy way to remember it: declarative memory is what you can "say" (knowledge + experiences); nondeclarative memory is what you can't say but can "do" (skills + conditioned responses).

> [!question]- Why does the "memory palace" (method of loci) work?
> You imagine walking through a very familiar place and "put" each thing you need to remember at a spot along the way, then walk through it again in your mind when recalling. It ties each item to a specific location and image, which adds **retrieval cues** (section 7). It's also a form of elaborative rehearsal: new information is attached to something you already know well.

> [!question]- Do experts have better memories across the board?
> No. Chase & Simon (1973) had chess masters and beginners look at a chessboard for a few seconds and then reconstruct it: for real game positions, masters did much better; when the pieces were placed randomly, the masters' advantage mostly disappeared, and they did about as well as beginners. Masters are good at **chunking**: they see a whole group of pieces as one familiar position (a schema) and remember a big chunk at once. The memory advantage only shows up in their own area of expertise.

> [!question]- Once a memory has been rewritten by misleading information, can the original version be recovered?
> A common analogy: memory is like a glass of water, and new information is like paint dropped into it. Once it's mixed in, it's very hard to separate out the original water. That's constructive processing and the misinformation effect (section 9): people usually can't tell which details are original and which were added later. That's why eyewitness statements should be collected as early as possible, using questions that don't suggest an answer.

## Key terms

- **Encoding** :: turning sensory information into a form the brain can store
- **Storage** :: keeping information
- **Retrieval** :: getting stored information back out
- **Iconic memory** :: visual sensory memory: large capacity, fades in under a second
- **Echoic memory** :: auditory sensory memory, about 2–4 seconds
- **Selective attention** :: decides which sensory information gets into STM
- **Cocktail party effect** :: hearing your own name in sound you weren't paying attention to; overturns Broadbent's filter model
- **Short-term memory (STM)** :: capacity 7±2, about 12–30 seconds without rehearsal, mainly encoded as sound
- **Working memory** :: Baddeley & Hitch: STM that actively processes information, coordinated by the central executive
- **Central executive** :: the "boss" of working memory: allocates attention and coordinates the other parts
- **Chunking** :: grouping bits of information into meaningful units to fit more into STM
- **Maintenance rehearsal** :: repeating information in your head to keep it in STM
- **Elaborative rehearsal** :: connecting new information to existing knowledge, moving it into LTM
- **Levels-of-processing model** :: processing by meaning (deep) is remembered better than processing by appearance or sound (shallow)
- **Declarative memory** :: conscious memory you can put into words: episodic + semantic
- **Episodic memory** :: personal experiences, with a time and a place
- **Semantic memory** :: general knowledge and facts
- **Nondeclarative memory** :: unconscious, shows in behaviour: procedural (skills), priming, conditioned emotional responses
- **Encoding specificity** :: memories are easier to retrieve when the conditions match those at encoding
- **Context-dependent learning** :: recall is easier in the same physical environment
- **State-dependent learning** :: recall is easier in the same physical or mental state
- **Primacy effect** :: the start of a list is remembered well, because it was rehearsed more and entered LTM
- **Recency effect** :: the end of a list is remembered well, because it's still in STM; disappears with delayed recall
- **Flashbulb memory** :: a vivid memory of an emotionally intense event; vivid doesn't mean accurate
- **Misinformation effect** :: misleading information afterwards changes the memory of an event
- **Proactive interference** :: old memories interfere with new learning
- **Retroactive interference** :: new learning interferes with old memories
- **Retrieval failure** :: a memory is stored but can't be retrieved, e.g. tip-of-the-tongue
- **Consolidation** :: changes in the structure and function of neurons as a memory forms; sleep is important
- **Long-term potentiation (LTP)** :: repeated stimulation changes the number and sensitivity of receptors at a synapse
- **Retrograde amnesia** :: forgetting what happened before the injury
- **Anterograde amnesia** :: being unable to form new long-term memories after the injury

---

## Self-test

> Try answering first, then expand to see the answer.

**Q1.** Ming memorises his notes in the library, and the exam is also held in the library; he does better than when tested elsewhere. This is:
A. State-dependent learning　B. Context-dependent learning　C. Proactive interference　D. Recency effect

> [!success]- Answer
> **B**. The library is the **physical environment**. If the question were "he drank coffee while memorising, and also drank coffee during the exam", that would be state-dependent.

**Q2.** You've changed to a new phone number, but whenever you give it out, your old number pops up first. This is:
A. Retroactive interference　B. Proactive interference　C. Encoding failure　D. Decay

> [!success]- Answer
> **B**. The **old** interferes with the new, so it's proactive.

**Q3.** The main conclusion of Sperling's partial-report experiment is:
A. Iconic memory holds about 4 items　B. Iconic memory has a large capacity but a very short duration　C. Echoic memory lasts longer than iconic memory　D. Attention determines the capacity of iconic memory

> [!success]- Answer
> **B**. A is the surface result of whole report, exactly the misunderstanding that partial report overturned. C is true in itself, but isn't the conclusion of this experiment.

**Q4.** Which phenomenon most directly challenges Broadbent's filter model?
A. Chunking　B. Cocktail party effect　C. Masking　D. Tip-of-the-tongue

> [!success]- Answer
> **B**. While focused on a conversation, you can still hear someone in the background say your name: unattended signals aren't completely blocked, just weakened (Treisman's attenuation model). Chunking, masking and tip-of-the-tongue have nothing to do with attentional filtering.

**Q5.** After H.M.'s hippocampus was removed, which ability was he most likely to **keep**?
A. Remembering the name of someone he just met　B. Remembering what he had for breakfast today　C. Learning a new hand skill through practice　D. Learning a new historical fact

> [!success]- Answer
> **C**. Motor skills are nondeclarative memory. A, B and D all require forming new declarative memories.

**Q6.** After a car accident, someone can't recall what happened in the few hours before it, but remembers what happens during their hospital stay normally. This is:
A. Anterograde amnesia　B. Retrograde amnesia　C. Infantile amnesia　D. Alzheimer's disease

> [!success]- Answer
> **B**. What's forgotten happened **before**; consolidation was interrupted.

**Short-answer practice**: use the levels-of-processing model to explain why "connecting new knowledge to your own experiences" leads to better memory than "copying it out repeatedly". Use the three terms elaborative rehearsal, maintenance rehearsal and retrieval cue.

> [!success]- Key points
> Copying out repeatedly is shallow processing / maintenance rehearsal (rote learning): it processes only appearance or sound and leaves very few retrieval cues, so retrieval almost requires reproducing it word for word. Connecting to your own experiences is deep processing / elaborative rehearsal: it processes meaning and attaches new information to your existing knowledge network, creating multiple retrieval cues, so it's easier to retrieve and lasts longer.
