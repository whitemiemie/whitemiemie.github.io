---
course: PSY111
lecture: "7–8"
title: Learning
source: faecdc3d0f50
created: 2026-12-07
---

# 07–08 Learning

> [!question] Opening question
> The sound of a dentist's drill makes you tense, even though the sound itself doesn't hurt; your phone buzzes and you can't help picking it up. How are these two kinds of "learning" different? And: a child watches someone hit a Bobo doll but doesn't hit it themselves. Have they learned anything?

## The storyline in one sentence

Learning is a **relatively permanent** change in behaviour brought about by experience. There are three routes: **classical conditioning** learns to link one stimulus with another, and the response is **involuntary** (Pavlov); **operant conditioning** learns the link between behaviour and its **consequences**, and the behaviour is **voluntary** (Thorndike, Skinner); **cognitive learning** shows that learning can happen in the mind without showing straight away (Tolman, Köhler, Seligman, Bandura).

## The big picture

```mermaid
flowchart TD
    L[Learning] --> CC["Classical conditioning<br/>Pavlov · involuntary responses<br/>key: the stimulus before"]
    L --> OC["Operant conditioning<br/>Thorndike · Skinner · voluntary behaviour<br/>key: the consequence after"]
    L --> CO["Cognitive learning<br/>learned doesn't mean shown right away"]
    CC --> CC1["UCS → UCR<br/>NS + UCS paired repeatedly<br/>CS → CR"]
    CC --> CC2["generalization · discrimination<br/>extinction · spontaneous recovery"]
    OC --> OC1["reinforcement ↑ · punishment ↓<br/>positive = add · negative = remove"]
    OC --> OC2["schedules: FR · VR · FI · VI"]
    CO --> CO1["Tolman: latent learning<br/>Köhler: insight<br/>Seligman: learned helplessness<br/>Bandura: observational learning"]
```

## Easily confused pairs (multiple-choice traps)

| A | B | How to tell them apart |
|---|---|---|
| **NS**: the bell **before** pairing | **CS**: the bell **after** pairing | two stages of the same stimulus |
| **UCR**: the inborn response | **CR**: the learned response | the same kind of response, different triggers |
| **Generalization**: responding to **similar** stimuli too | **Discrimination**: responding only to the original CS |  |
| **Extinction**: the CS keeps coming without the UCS → the CR disappears | **Spontaneous recovery**: after a rest, the CR briefly comes back |  |
| **Higher-order conditioning**: using an **already-learned CS** to train a new CS | **Generalization**: **similar** stimuli also trigger the CR | a common mistake: calling a response to a similar stimulus higher-order. If there aren't two layers of pairing in the question, it isn't higher-order |
| **Positive reinforcement**: adding something pleasant | **Negative reinforcement**: removing something unpleasant | both make behaviour **increase** |
| **Negative reinforcement**: behaviour increases | **Punishment**: behaviour decreases | negative means "remove", not "bad" |
| **Positive punishment**: adding something unpleasant | **Negative punishment**: removing something wanted |  |
| **Negative reinforcement**: removes something **unpleasant**, behaviour increases | **Negative punishment**: removes something **wanted**, behaviour decreases | taking away a phone so he plays less = negative punishment |
| **Primary reinforcer**: meets a biological need | **Secondary reinforcer**: only works after being paired with a primary one (money, praise) |  |
| **Fixed** ratio / interval: a set number or set time | **Variable** ratio / interval: an unpredictable number or time | variable is harder to extinguish; ratio gives faster responding |
| **Instinctive drift**: trained behaviour **slides back to instinct** | **Biological preparedness**: some associations are **inborn and easy to learn** | a raccoon "washing" coins vs taste aversion |
| **Latent learning**: Tolman, learned but not shown | **Insight**: Köhler, suddenly seeing it | trial and error is Thorndike |
| **Latent learning**: learned while exploring on your own, shown when there's a reward | **Observational learning**: learned by watching others, shown when there's motivation | both show learning ≠ performance |
| **Classical**: antecedent; the response is triggered (elicited) | **Operant**: consequence; the behaviour comes from the individual (emitted) |  |

---

## Section by section

### 1. What learning is

A **relatively permanent** change in behaviour brought about by experience or practice. Not every change comes from learning; some come from maturation (e.g. learning to walk).

### 2. Classical conditioning (Pavlov)

Learning to give an **involuntary** response to a **stimulus that didn't originally cause one**.

| Term | Meaning | Pavlov's dogs |
|---|---|---|
| UCS | A stimulus that naturally causes a response | Food |
| UCR | The natural, involuntary response to the UCS | Salivating when food arrives |
| NS | Causes no response before pairing | The bell (before pairing) |
| CS | Causes a response after being paired with the UCS | The bell (after pairing) |
| CR | The learned response to the CS | Salivating at the sound of the bell |

- The NS and CS are two stages of **the same stimulus**; the UCR and CR are **the same kind of response**, but one is inborn and one is learned, with different triggers
- The UCS must be something that **naturally** causes a response (food, a loud noise, a needle prick); "an exam" doesn't work as a UCS, because fear of exams is itself learned
- ⚠️ Conditions: **the CS comes before the UCS**, only a few seconds apart, paired many times, and the CS should be distinctive
- **Acquisition**: the process of repeatedly pairing the NS with the UCS

| Phenomenon | Meaning |
|---|---|
| Stimulus generalization | Responding to **similar** stimuli too (Hovland: the closer the tone, the stronger the response) |
| Stimulus discrimination | No longer responding to similar stimuli that were never paired with the UCS |
| Extinction | The CS keeps appearing without the UCS → the CR gradually weakens and disappears |
| Spontaneous recovery | After extinction, the CR briefly reappears |
| Higher-order conditioning | A strong CS is paired with a new NS, and the NS becomes a second CS |

> [!tip] Why it works (Rescorla)
> The CS provides **information or an expectation** that "the UCS is coming". When the shock only came **after the tone ended**, rats became afraid of the tone **stopping**. That's why the CS has to come before the UCS: it must be able to "announce" it.

- **Conditioned emotional response (CER)**: an emotion that has been conditioned, such as fear of dogs, which can develop into a phobia
- **Little Albert** (Watson): white rat + loud noise (UCS) → afraid of the white rat; later also afraid of rabbits, dogs and a sealskin coat = generalization. ⚠️ It was a **white rat**, not a red balloon.
- **Vicarious conditioning**: being conditioned by watching other people's reactions
- **Conditioned taste aversion**: learned from a single pairing; **biological preparedness**: associations with survival value are learned especially fast

> [!example]- Study card: Pavlov's dogs
> - **Question**: why do dogs start salivating before they even get the food?
> - **Method**: the Russian physiologist Pavlov rang a bell every time before feeding the dogs, many times over; then he rang the bell without giving food.
> - **Results**: hearing only the bell, the dogs still salivated.
> - **So**: the originally neutral bell (NS), after repeated pairing with food (UCS), becomes a CS that can trigger the CR on its own. This is classical conditioning.

> [!example]- Study card: Hovland (1937)
> - **Question**: can stimuli that are only similar to the CS also trigger the CR?
> - **Method**: electric shocks (UCS) were used to trigger a galvanic skin response (UCR), conditioning participants to a tone of a certain frequency (tone 0); then they were tested with the original tone and with tones 1, 2 and 3, each further away in frequency.
> - **Results**: the closer a test tone's frequency was to the original CS, the stronger the response.
> - **So**: this is stimulus generalization: the more similar, the stronger the response.

> [!example]- Study card: Rescorla (1988)
> - **Question**: why does classical conditioning work? Is it just because the two stimuli are close together in time?
> - **Method**: two groups of rats heard a continuous tone and received shocks. For the first group, the shock came after the tone **started**; for the second group, after the tone **stopped**.
> - **Results**: the first group feared the tone starting; the second group feared the tone stopping.
> - **So**: the CS works by providing **information or an expectation** that "the UCS is coming" (cognitive perspective). That's why the CS must come before the UCS.

> [!example]- Study card: Little Albert (Watson)
> - **Question**: can an emotional response such as fear be learned through classical conditioning?
> - **Method**: Watson showed baby Albert a white rat (which he wasn't afraid of at first), making a very loud noise every time.
> - **Results**: Albert became afraid of the white rat, and later even of rabbits, dogs and a sealskin coat.
> - **So**: emotional responses can be conditioned (conditioned emotional response) and generalize to similar stimuli. By today's ethical standards, the experiment was unethical.

### 3. Operant conditioning (Thorndike, Skinner)

Learning **voluntary** behaviour through its **consequences**. Thorndike's **law of effect**: pleasant consequences make a response repeat; unpleasant consequences make it decrease. Skinner studied this with the Skinner box (a rat presses a lever and gets food) and named it operant conditioning.

> [!tip] Two-step check
> ① Behaviour **increases** = reinforcement; **decreases** = punishment. ② Something **added** = positive; something **removed** = negative. **Negative doesn't mean "bad"; it means "removed".**

|  | Add (positive) | Remove (negative) |
|---|---|---|
| Behaviour increases (reinforcement) | Add something pleasant: praised for wearing a seatbelt | Remove something unpleasant: buckle up and the alarm stops |
| Behaviour decreases (punishment) | Add something unpleasant: getting a fine | Remove something wanted: losing your driving licence |

- ⚠️ A painkiller removes a headache, and the behaviour increases = **negative reinforcement**, not punishment
- ⚠️ Taking away a phone so he plays less = **negative punishment** (removing something wanted, behaviour decreases). Negative reinforcement always removes something **unpleasant**, and the behaviour increases.
- **Primary reinforcer**: meets a biological need (food, water, touch); **secondary**: only works after being paired with a primary one (praise, tokens, gold-star stickers)

> [!example]- Study card: Thorndike's puzzle box
> - **Question**: how do animals learn a new, voluntary behaviour?
> - **Method**: a hungry cat was shut in a cage with food outside; it had to hit a particular mechanism to open the door. It was put in many times, and the time it took to escape was recorded each time.
> - **Results**: at first it fumbled around and opened the door by chance; after that, its escape time got shorter and shorter.
> - **So**: responses that lead to pleasant consequences are repeated. This is the law of effect, the foundation of operant conditioning.

### 4. Schedules of reinforcement

|  | Fixed | Variable |
|---|---|---|
| Ratio (by count) | FR: paid once for every 10 items made | VR: a slot machine, unpredictable count |
| Interval (by time) | FI: paid every Friday | VI: pop quizzes at random times |

- **Continuous**: reinforced every time; **partial reinforcement effect**: when only some responses are reinforced, the behaviour is **harder to extinguish**
- Both fixed schedules show a pause after reinforcement (scalloped, stepped patterns); variable schedules have no pause; ratio schedules give faster responding than interval schedules
- Reinforcement should be **immediate** (especially for animals and young children) and **specific** to the target behaviour

### 5. Problems with punishment, and operant phenomena

- Harsh punishment: may only teach people to avoid the punisher, lead to lying, create fear and anxiety, and model aggression
- Effective punishment: **immediate**, **consistent**, while also reinforcing the correct behaviour
- **Discriminative stimulus**: a cue signalling "doing it now will be reinforced"
- Operant conditioning also has extinction (no more reinforcement), generalization and spontaneous recovery

### 6. Applications

| Method | Meaning |
|---|---|
| **Shaping** | Reinforcing behaviours that come step by step closer to the goal (successive approximation). Example: first reward putting on running shoes, then going out the door, then running 1 km; "reward after finishing the run" is just ordinary positive reinforcement |
| **Instinctive drift** | Animals slide back to instinctive behaviour: raccoons "wash" coins and can't be trained out of it |
| Token economy | Using tokens to reinforce target behaviours |
| **Time-out** | A mild punishment by removal: being moved somewhere without attention |
| ABA | Using shaping to build target behaviours |
| Biofeedback / neurofeedback | Using feedback on physical or brain activity to control responses that are normally involuntary |

### 7. Classical vs operant

|  | Classical | Operant |
|---|---|---|
| Response | Involuntary, triggered by a stimulus (elicited) | Voluntary, comes from the individual (emitted) |
| Key | The stimulus **before** (antecedent) | The consequence **after** |
| Result | A new response to a new stimulus | An existing behaviour becomes more frequent |
| Timing | The CS comes just before the UCS | Reinforcement must be immediate |
| Expectation | Expect the UCS to follow the CS | Expect reinforcement after the correct response |

### 8. Cognitive learning (Part 2)

| Theory | Person | Experiment and key points |
|---|---|---|
| **Latent learning** | Tolman | Rats only rewarded from day 11 ran as well as the always-rewarded rats straight away on day 12: the learning had happened earlier but wasn't shown |
| **Insight** | Köhler | Suddenly seeing how the parts of a problem relate (Aha), which can't come from trial-and-error alone |
| **Learned helplessness** | Seligman (with Maier) | Dogs that couldn't escape shocks later didn't escape even when they could |
| **Observational learning** | Bandura | Bobo doll; learning/performance distinction: you learn by watching, but need motivation to do it |

The four elements of observational learning: **Attention → Memory (retention) → Imitation (motor reproduction) → Motivation (desire)**. If the model is punished, the motivation to imitate is low; if a reward is expected, motivation is high.

- ⚠️ In the mnemonic AMIM, A is **Attention**, not Action; the first M is **Memory**.
- ⚠️ Latent learning and observational learning both show that "learned doesn't mean shown". The difference: latent learning happens while exploring **on your own** (a rat in a maze); observational learning happens by **watching others** (the Bobo doll).

> [!example]- Study card: Tolman & Honzik (1930)
> - **Question**: does learning happen when there's no reward?
> - **Method**: three groups of rats ran the same maze. Group 1 found food at the end every day; group 2 had none for the first 10 days and only started getting food **on day 11**; group 3 never had any.
> - **Results**: group 2 immediately ran as well as group 1 on day 12; group 3 never showed signs of having learned.
> - **So**: group 2 had learned the maze long before (a cognitive map) but had no reason to show it. This is latent learning.

> [!example]- Study card: Seligman & Maier's dogs
> - **Question**: how does repeatedly being unable to escape in the past affect later behaviour?
> - **Method**: one group of dogs was strapped in, heard a tone and then received a shock they couldn't escape; a control group had no such experience. Afterwards both groups were put in a box with a low barrier in the middle; one side gave shocks, and jumping over the barrier was safe.
> - **Results**: the control dogs quickly jumped to the safe side; the dogs that previously couldn't escape stayed where they were and didn't even try.
> - **So**: repeated failure in the past can stop people or animals from escaping even when they can. This is learned helplessness.

> [!example]- Study card: Bandura's Bobo doll
> - **Question**: if children only watch someone else do something, without doing it themselves or being rewarded, do they learn it?
> - **Method**: one group of children watched an adult play quietly with toys, ignoring the Bobo doll; another group watched an adult kick, hit and yell at Bobo. Later studies also showed children the model being **rewarded** or **punished**.
> - **Results**: children who had watched the aggressive model imitated the aggression. Children who saw the model punished didn't imitate at first, but when the experimenter offered a reward, they could do it too.
> - **So**: learning can happen without doing something yourself (observational learning); learned doesn't mean shown (learning/performance distinction), and whether it's shown depends on motivation.

---

## Links to other chapters

- **[[01-Introduction to Psychology]]**: Watson's behaviorism; Skinner's behavioural perspective.
- **[[06-Memory]]**: conditioned reflexes, skills and habits are nondeclarative memory; the cerebellum handles conditioned reflexes.
- **[[05-Motivation and Emotion]]**: incentives and extrinsic motivation are reinforcement; the last of Bandura's four elements is motivation.
- **[[02-03 Personality]]**: the behavioural perspective sees personality as learned responses; Bandura's reciprocal determinism and self-efficacy.
- **[[09-Language and Thought]]**: insight is also one of the four problem-solving strategies (Köhler's chimpanzees).
- **[[11-Anatomy of the Nervous System]]**: the conditioned emotional response (fear) involves the amygdala.

## Using it when studying

- Checking feedback right after doing a question is immediate reinforcement: the faster the feedback, the more you learn.
- Once you've corrected a mistake, take it off your list of mistakes: removing something unpleasant so that "fixing mistakes" happens more is negative reinforcement.
- Linking a new concept to something familiar (e.g. linking delayed reinforcement to "delayed gratification") is good elaborative rehearsal, as long as you remember the two concepts aren't the same.

## Extension questions

> [!question]- Why is Rescorla's experiment important?
> The rats heard a tone, and the shock always came only **after the tone stopped**. The rats ended up afraid of "the tone stopping", not of the tone itself. If conditioning only depended on closeness in time, they should have feared the tone; instead they feared the signal that best **predicted** the shock. So the key to conditioning is that the CS predicts the UCS (the cognitive view). Exam keywords: the CS must predict / provide information about the UCS.

> [!question]- How do you tell biological preparedness and instinctive drift apart?
> Biological preparedness: some associations useful for survival are especially **easy to learn**. For example, feeling sick once after eating something is enough to put you off it (taste aversion): learned in one go, even with hours between the food and the nausea; people also learn to fear snakes more easily than flowers. Instinctive drift: trained behaviour gets **pulled back** by instinct. For example, a raccoon learns to put coins into a box, then starts rubbing the coins instead.

> [!question]- Where's the line between latent learning and observational learning?
> Both show that "learned doesn't mean shown" (learning vs performance). The difference is how it was learned: latent learning (Tolman) happens while exploring **on your own**, as when rats in a maze with no reward have already memorised the route; observational learning (Bandura) happens by **watching others**, as when children watch an adult hit the Bobo doll.

> [!question]- What should you watch out for in examples when writing a short answer on classical conditioning?
> The UCS must be something that **naturally** causes a response, such as a loud noise or pain. "Giving a speech makes people nervous" is learned, so it doesn't work as a UCS. Write it in order: Before (UCS → UCR, the NS causes no response) → During (the NS comes just before the UCS, paired repeatedly) → After (CS → CR) → extinction → spontaneous recovery. A safe example: the sound of a dentist's drill (NS → CS) + pain (UCS) → fear on hearing the sound (CR).

---

## Key terms

- **Learning** :: a relatively permanent change in behaviour brought about by experience or practice
- **Classical conditioning** :: learning to give an involuntary response to a stimulus that didn't originally cause one
- **Unconditioned stimulus (UCS)** :: a stimulus that naturally causes a response (food, a loud noise)
- **Unconditioned response (UCR)** :: the natural, involuntary response to the UCS
- **Neutral stimulus (NS)** :: a stimulus that causes no response before pairing
- **Conditioned stimulus (CS)** :: a stimulus that causes a response after being paired with the UCS
- **Conditioned response (CR)** :: the learned response to the CS
- **Acquisition** :: the learning process of repeatedly pairing the NS with the UCS
- **Stimulus generalization** :: responding to stimuli similar to the CS as well
- **Stimulus discrimination** :: no longer responding to similar stimuli that were never paired with the UCS
- **Extinction** :: the CS keeps appearing without the UCS (or the behaviour is no longer reinforced), and the response gradually disappears
- **Spontaneous recovery** :: after extinction, the response briefly reappears
- **Higher-order conditioning** :: pairing an already-learned CS with a new NS, so the new stimulus also becomes a CS
- **Conditioned emotional response (CER)** :: a conditioned emotional response, such as fear, which can develop into a phobia
- **Vicarious conditioning** :: being conditioned by watching other people's reactions
- **Conditioned taste aversion** :: a taste followed by nausea; aversion to it is learned in one go
- **Biological preparedness** :: associations with survival value are learned in just one or two pairings
- **Operant conditioning** :: learning voluntary behaviour through its consequences
- **Law of effect** :: Thorndike: pleasant consequences make a response repeat; unpleasant ones make it decrease
- **Reinforcement** :: a consequence that makes a behaviour more likely to happen again
- **Positive reinforcement** :: adding a pleasant stimulus; behaviour increases
- **Negative reinforcement** :: removing an unpleasant stimulus; behaviour increases
- **Punishment** :: a consequence that makes a behaviour less likely to happen again
- **Positive punishment** :: adding an unpleasant stimulus; behaviour decreases
- **Negative punishment** :: removing something wanted; behaviour decreases
- **Secondary reinforcer** :: a reinforcer that only works after being paired with a primary reinforcer (money, praise, tokens)
- **Schedules of reinforcement** :: FR, VR, FI, VI: reinforcing by count or by time, on a fixed or variable basis
- **Partial reinforcement effect** :: when only some responses are reinforced, the behaviour is harder to extinguish
- **Discriminative stimulus** :: a cue signalling "doing it now will be reinforced"
- **Shaping** :: reinforcing behaviours that come step by step closer to the goal (successive approximation)
- **Instinctive drift** :: trained behaviour slides back into an instinctive pattern
- **Token economy** :: using tokens to reinforce target behaviours, which can later be exchanged for rewards
- **Time-out** :: being moved somewhere without attention; a mild negative punishment
- **Biofeedback** :: using feedback on physical activity to learn to control responses that are normally involuntary
- **Latent learning** :: Tolman: learning happened earlier and is only shown when there's a reason to
- **Insight** :: Köhler: suddenly seeing how the parts of a problem relate
- **Learned helplessness** :: Seligman: after repeatedly being unable to escape, not escaping even when you can
- **Observational learning** :: Bandura: learning by watching a model; four elements: attention, memory, imitation, motivation
- **Learning/performance distinction** :: learned doesn't mean shown

## Practice questions

> Try answering first, then expand to see the answer.

**Q1.** His alarm keeps ringing; he gets up and switches it off, and the noise stops. After that, he gets up as soon as the alarm rings. "Getting up straight away" increases because of:
A. Positive reinforcement　B. Negative reinforcement　C. Negative punishment　D. Positive punishment

> [!success]- Answer
> **B**. Removing something unpleasant (the alarm's noise) makes the behaviour increase = negative reinforcement.
> - A ✗ nothing pleasant was added.
> - C, D ✗ punishment makes behaviour decrease.

**Q2.** Because their child plays games instead of doing homework, the parents confiscate his game console for a week. This is:
A. Positive punishment　B. Negative punishment　C. Negative reinforcement　D. Extinction

> [!success]- Answer
> **B**. Removing something wanted so that "gaming instead of homework" decreases = negative punishment.
> - A ✗ nothing unpleasant was added.
> - C ✗ negative reinforcement removes something unpleasant, and the behaviour increases.

**Q3.** A dog learns to salivate at a 1000 Hz tone. (1) It also salivates a little at 1100 Hz; (2) during training, 1500 Hz was never followed by food, and later it stops salivating at 1500 Hz. These two phenomena are:
A. Generalization; discrimination　B. Discrimination; generalization　C. Higher-order conditioning; extinction　D. Spontaneous recovery; discrimination

> [!success]- Answer
> **A**. Responding to similar stimuli too = generalization; responding only to the stimulus that was paired with the UCS = discrimination.
> - C ✗ higher-order conditioning uses an already-learned CS to pair with a new stimulus.

**Q4.** A child sees his older brother get scolded for swearing and doesn't copy him; later he sees a classmate praised by everyone for swearing, and immediately swears too, using exactly the same words as his brother. This shows:
A. Latent learning: you can only learn by exploring on your own　B. Learning and performance are different: he had learned it long before and only showed it once there was motivation　C. Insight: suddenly seeing the structure of a problem　D. Learned helplessness

> [!success]- Answer
> **B**. This is observational learning: he learned it while watching his brother, but waited until there was a benefit before doing it.
> - A ✗ he learned by watching others, not by exploring on his own.
> - C ✗ he isn't solving a problem.

**Q5.** Training a dog to ring a bell: first give a treat when it comes near the bell, then when it touches the bell, and finally only when it actually rings the bell. This is called:
A. Shaping　B. Instinctive drift　C. Higher-order conditioning　D. Token economy

> [!success]- Answer
> **A**. Reinforcing behaviours that come step by step closer to the goal = shaping (successive approximation).
> - B ✗ instinctive drift is learned behaviour sliding back to instinct.
> - D ✗ a token economy uses tokens as secondary reinforcers.
