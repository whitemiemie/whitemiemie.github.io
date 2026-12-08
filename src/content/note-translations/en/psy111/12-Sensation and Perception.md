---
course: PSY111
lecture: "12"
title: Sensation and Perception
source: 5bc03c2b3e3c
created: 2026-12-07
---

# 12 Sensation and Perception

> [!question] Opening question
> In class you stop hearing the air conditioner, and the same dish tastes blander the more you eat. Do these two kinds of "fading sensation" happen in the same place? And one more: if you stare at a green square for 30 seconds and then look at a white wall, why do you see red?

## The storyline in one sentence

**Sensation** is when receptors are activated by some form of energy and, through **transduction**, turn it into neural signals; **perception** is the brain organising and interpreting those signals into meaningful experience. Each sense can be remembered as "stimulus → receptor → pathway → cortex": vision (rods / cones → optic nerve → occipital), hearing (hair cells → auditory nerve → temporal), taste, smell (the only one that bypasses the thalamus), and skin senses and pain (gate-control). Perception is organised by Gestalt principles, depth cues and constancy, and uses both bottom-up and top-down processing at once.

## The big picture

```mermaid
flowchart LR
    E["Energy: light · sound waves · chemicals · pressure"] --> R[Receptor]
    R -->|transduction| N[Neural signal]
    N --> TH[Thalamus]
    TH --> CX["Cortex<br/>vision → occipital · hearing → temporal<br/>touch → parietal · taste → insula"]
    N -.smell bypasses the thalamus.-> OB["Olfactory bulb → piriform cortex<br/>orbitofrontal cortex · amygdala"]
    CX --> P["Perception<br/>Gestalt · depth cues · constancy<br/>bottom-up + top-down"]
```

## Easily confused pairs (multiple-choice traps)

| A | B | How to tell them apart |
|---|---|---|
| **Absolute threshold**: is there a stimulus at all | **JND**: are two stimuli different | both are 50% |
| **Habituation**: the **brain** stops paying attention | **Sensory adaptation**: the **receptors** stop sending signals | air-conditioner noise vs a dish tasting blander |
| **Subliminal stimulus**: **can** activate receptors | **Supraliminal**: strong enough to reach awareness | subliminal doesn't mean "no effect at all" |
| **Rods**: dim light, no colour, in the periphery | **Cones**: colour, detail, in the fovea |  |
| **Trichromatic**: three kinds of cones → explains colour vision deficiencies | **Opponent-process**: inhibition in pairs → explains afterimages |  |
| **Protanopia**: red cones | **Deuteranopia**: green cones | tritanopia = blue; first, second, third |
| **Amplitude** → brightness / volume | **Wavelength** → colour / pitch | purity → saturation / timbre |
| **Pacinian corpuscle**: pressure | **Ruffini ending**: pressure and stretch | Meissner = touch; free nerve endings = pain, temperature, touch |
| **Proximity**: close in **space** | **Contiguity**: close in **time** | continuity = continuous lines |
| **Closure**: filling in to make it complete | **Similarity**: looking alike |  |
| **Binocular cues**: convergence, binocular disparity | **Monocular cues**: all the rest | accommodation and motion parallax are both monocular |
| **Convergence**: both eyes turn inward; sensed through the **muscles** | **Binocular disparity**: the two eyes' images are **different**; the closer, the bigger the difference | a finger that jumps when you look with each eye in turn = disparity |
| **Bottom-up**: building the whole from sensory features | **Top-down**: using existing knowledge to interpret | a common mistake: getting the two directions the wrong way round |
| **Perceptual set**: expectations affect what you see | **Perceptual constancy**: perceived as the same thing even when conditions change |  |

---

## Section by section

### 1. Sensation and thresholds

- **Sensation**: the process of activating special receptors in the sense organs.
- **Sensory receptor**: a specialised neuron stimulated by different forms of **energy** (not by neurotransmitters). For example, the receptors in the eye are stimulated by light.
- **Transduction**: turning an outside stimulus into neural activity.

|  | Absolute threshold | Just noticeable difference (JND / difference threshold) |
|---|---|---|
| The question | **Is there** a stimulus at all | **Are** two stimuli **different** |
| Definition | The lowest intensity at which a stimulus can be detected, detected **50%** of the time | The smallest difference between two stimuli that can be detected, detected **50%** of the time |
| Example | A watch ticking 20 feet away in a quiet room | How much weight must be added to your hand before it feels heavier |

| Sense | Example of the absolute threshold |
|---|---|
| Vision | A candle flame 30 miles away on a clear, dark night |
| Hearing | A watch ticking 20 feet away in a quiet room |
| Smell | One drop of perfume spread through a three-room flat |
| Taste | 1 teaspoon of sugar dissolved in 2 gallons of water |
| Touch | A bee's wing falling onto your cheek from 1 cm above |

- **Subliminal stimuli**: stimuli below the level of conscious awareness, strong enough to **activate receptors** but not strong enough to be consciously noticed (limin = threshold).
- **Subliminal perception**: subliminal stimuli act on the unconscious and **may** affect behaviour.
- ⚠️ Weber's law isn't in the slides, so no need to spend time memorising it.

|  | Habituation | Sensory adaptation |
|---|---|---|
| Where it happens | The **brain** stops paying attention | The **receptors** stop sending signals |
| Definition | The brain stops attending to information that stays constant | Receptors respond less to an unchanging stimulus |
| Example | Not hearing the air conditioner in class | The same dish tasting blander the more you eat |

The eyes make tiny movements (**microsaccades**) that keep the visual receptors from sensory adaptation.

### 2. Vision: light and the retina

| Physical feature of light | Perceived as |
|---|---|
| Amplitude (height of the wave) | **Brightness** (the higher, the brighter) |
| Wavelength | **Colour / hue** |
| Purity | **Saturation** (how pure the colour is) |

Visible light runs from about **400 nm (violet) → 500 nm (blue) → 700 nm (red)**.

```text
Light enters the eye → passes through the ganglion cells and bipolar cells → reaches the photoreceptors at the very back
The neural signal travels in exactly the opposite direction:
photoreceptors (rods & cones) → bipolar cells (interneurons) → ganglion cells → their axons form the optic nerve
```

|  | Rods | Cones |
|---|---|---|
| Responsible for | **No colour**; sensitive to dim light | **Colour** and **sharpness** |
| Lighting | Work well in dim light | Work well in bright light |
| Location | **Periphery** of the retina | **Fovea** |

**Contralateral**: information from the **left visual field** goes to the **right** visual cortex, and the right visual field to the left visual cortex. Note that this is about the "visual field", not the "left eye".

### 3. Colour perception: two theories

|  | Trichromatic theory | Opponent-process theory |
|---|---|---|
| Proposed by | Thomas Young (1802), revised by Helmholtz (1852) | Ewald Hering (1874) |
| Core idea | The retina has **three kinds of cones**: S (≈420 nm, blue-violet), M (≈530 nm, green), L (≈560 nm, yellow-green); the brain decides the colour from **the relative activity of the three kinds of cones** | Visual neurons are **excited** by one colour and **inhibited** by another, in pairs: **red-green, blue-yellow** |
| Can explain | How colours are combined; colour vision deficiencies | **Afterimages** |

**Afterimage**: staring at green for a long time → the "green cells" tire (while the red cells have been inhibited the whole time) → you switch to looking at white → the opposing "red cells" are relatively more active → you see **red**.

- ⚠️ The opposition happens in the visual neurons **after** the cones; at the level of the cones it's trichromatic. The two theories describe different levels, and both are right.
- (Beyond the course) Surgeons wear green scrubs: after looking at red blood for a long time, a green afterimage appears when they look at a white cloth; if they wear green, it doesn't stand out.

| Colour vision deficiency | Cause | Can't tell apart |
|---|---|---|
| Monochromatic | None of the cones work properly | Sees only greyscale, like a black-and-white TV |
| Dichromatic: protanopia | **Red** cones don't work properly | Red-green |
| Dichromatic: deuteranopia | **Green** cones don't work properly | Red-green |
| Dichromatic: tritanopia | Missing **blue** cones | Blue-yellow |

> [!tip] Memory aid
> **Pro**tanopia is the first (**Pr**imary = red), **Deu**teranopia the second (green), **Tri**tanopia the third (blue).

### 4. Hearing

| Physical feature of sound waves | Heard as |
|---|---|
| Wavelength (frequency, Hz) | **Pitch** |
| Amplitude | **Volume** (loudness) |
| Purity | **Timbre** |

Humans can hear about **20–20,000 Hz**. The inner ear: the **cochlea** (snail-shaped, filled with fluid) → the fluid surrounds the **basilar membrane** → the **organ of Corti** on top of it has **hair cells** (the auditory receptors) → their axons form the **auditory nerve**.

### 5. Taste and smell (the chemical senses)

- **Taste buds**: the taste receptor cells in the mouth, mostly on the tongue; each has about 20 receptors; the more taste buds, the more sensitive.
- Taste information goes to the **gustatory cortex**, in the **anterior insula** and **frontal operculum**.
- The five basic tastes: sweet, sour, salty, bitter, **umami** (savoury, glutamate, e.g. MSG); a possible sixth: **oleogustus** (fatty acids). The whole tongue can process every taste.
- **Olfaction**: the receptors are at the **top of the nasal cavity** and have cilia; signals go **directly** to the **olfactory bulbs** (**bypassing the thalamus**) → then on to the **piriform cortex** (primary olfactory cortex), the **orbitofrontal cortex** and the **amygdala**.

- ⚠️ The only sense that doesn't pass through the thalamus is **smell** (link this with the Anatomy chapter).

### 6. Skin senses and pain

| Receptor | Detects |
|---|---|
| Free nerve endings | Pain, touch, temperature |
| Meissner's corpuscle | **Touch** |
| Pacinian corpuscle | **Pressure** |
| Ruffini ending | Pressure and **stretch** |

**Gate-control theory**: pain signals have to get through a "gate" in the **spinal cord**. **Non-pain** signals from the body or the brain can close the gate → for example, rubbing a spot you've bumped makes it hurt less. **Endorphins** also inhibit the transmission of pain.

### 7. Perception: how it's organised

| Gestalt principle | Meaning | Example |
|---|---|---|
| Figure-ground | Seeing an object (figure) as standing out against a background | Reversible figures: vase / two faces |
| Proximity | Things **close together** are seen as a group | Dots close together are seen as a column |
| Similarity | Things that **look alike** are seen as a group | Dots of the same colour are seen as a row |
| Closure | **Filling in** an incomplete figure to make it whole | A circle with a gap is still seen as a circle |
| Continuity | Tending to see **continuous**, simple shapes | Two crossing lines are seen as two straight lines, not four segments |
| Contiguity | Two things close together **in time** are seen as related | You finish saying something and a door happens to slam, and you think it was aimed at you |

- ⚠️ **Contiguity** = time; **continuity** = continuous lines; **proximity** = distance in space.

### 8. Depth perception

| Monocular cues (one eye is enough) | Meaning |
|---|---|
| Linear perspective | Parallel lines seem to **converge** in the distance (railway tracks) |
| Relative size | Something whose size you know looks small → you judge it to be far away |
| Texture gradient | Texture gets finer and smaller the further away it is (pebbles on a beach) |
| Aerial (atmospheric) perspective | The further away, the **hazier** (distant mountains) |
| Overlap (interposition) | Whatever is blocked is behind |
| Motion parallax | When you move, **near** things seem to move **faster** and far things slower (out of a train window) |
| Accommodation | The brain uses changes in the **thickness of the lens** to judge distance |

| Binocular cues (need both eyes) | Meaning |
|---|---|
| Convergence | Both eyes turn towards the same object; the closer it is, the more they turn (a **muscle** cue) |
| Binocular disparity | The two eyes see different images; **the closer, the bigger the difference** |

- ⚠️ Accommodation and motion parallax are both **monocular**, and are the most easily mistaken for binocular cues.
- ⚠️ Holding a finger in front of you and looking with each eye in turn makes it "jump" = **binocular disparity** (the two eyes' images differ). Convergence is the muscle sensation of both eyes **turning inward**.

### 9. Illusions, perceptual set, two kinds of processing

- **Hermann grid**: grey dots seem to appear at the intersections. **Müller-Lyer**: arrowheads pointing in or out make lines of the same length look different. **Moon illusion**: the moon on the horizon has buildings in front of it to compare with, so it looks bigger. **Rotating snakes**: partly caused by eye movements. **Enigma**: microsaccades make it look as if it's moving.
- **Perceptual set / expectancy**: past experience or expectations affect how you perceive: what you see depends on what you **expect** to see.
- **Top-down**: using existing knowledge to organise features into a whole (doing a jigsaw while looking at the finished picture). **Bottom-up**: building the whole from small features (doing the jigsaw without looking at the finished picture). Most of the time both are used together.
- **Perceptual constancy**: a door's shape changes as it opens, but it's still perceived as a rectangle (shape); a person walking away looks smaller but is still perceived as the same height (size); when the light dims, an apple is still red (brightness / colour).

---

## Links to other chapters

- **[[11-Anatomy of the Nervous System]]**: the thalamus is the sensory relay station; which senses the occipital, temporal and parietal lobes each handle.
- **[[10-Nerve Cells and Synapses]]**: receptors are specialised neurons; endorphins inhibit pain; stimulus strength is coded by firing frequency.
- **[[06-Memory]]**: sensory memory (iconic, echoic) is the entrance to perception.
- **[[09-Language and Thought]]**: mental imagery uses the same brain areas as vision, but with weaker activity, and is top-down.
- **[[01-Introduction to Psychology]]**: the Gestalt school (Wertheimer).

## Using it when studying

- Remember concepts with everyday examples: not hearing the air conditioner in class = habituation; the same dish tasting blander the more you eat = sensory adaptation; two remarks right after each other, and the listener thinks the second is a dig about the first = contiguity.
- When reading your notes, expectations also affect what you "see" (perceptual set): material you already know the answers to reads especially smoothly, which makes it easy to think you've learned it. So close your notes and explain it yourself.

## Extension questions

> [!question]- Is perceptual set the same thing as "interpreting events differently"?
> No. Perceptual set is about **perception**: the same ambiguous figure is seen as B if you expect a letter and as 13 if you expect a number. When the same failure is seen by one person as a chance to improve and by another as proof they're not good enough, that's **interpretation** of an event (cognitive appraisal), not perception.

> [!question]- How do you remember the three dichromatic colour vision deficiencies?
> Use the prefixes: **Prot**anopia = first = red cones don't work properly; **Deuter**anopia = second = green cones don't work properly; **Trit**anopia = third = blue cones don't work properly. The first two both mix up red and green; tritanopia mixes up blue and yellow. Monochromatic means seeing only greyscale.

> [!question]- Why does rubbing it make it hurt less?
> Gate-control theory: to get to the brain, pain signals first have to pass through a gate in the spinal cord. The **non-pain** touch signals produced by rubbing, pressing and stroking close the gate, so pain signals have a harder time getting through. The brain can also close the gate from the top down, which is why it hurts less when you're distracted or in a good mood.

> [!question]- Why does the same note sound different on a piano and a violin?
> Because their **timbre** is different. Pitch depends on frequency, loudness on amplitude, and timbre on the purity of the sound wave, that is, how many different frequencies are mixed in. When the two instruments play the same note, the fundamental frequency is the same, but the other frequencies mixed in are different.

---

## Key terms

- **Sensation** :: the process of activating special receptors in the sense organs
- **Transduction** :: turning an outside stimulus into neural activity
- **Absolute threshold** :: the lowest intensity at which a stimulus can be detected 50% of the time
- **Just noticeable difference (JND)** :: the smallest difference between two stimuli that can be detected 50% of the time
- **Subliminal stimulus** :: a stimulus that can activate receptors but is below the level of conscious awareness
- **Habituation** :: the brain stops attending to information that stays constant
- **Sensory adaptation** :: receptors respond less to an unchanging stimulus
- **Microsaccades** :: tiny eye movements that keep the visual receptors from sensory adaptation
- **Rods** :: sensitive to dim light, don't distinguish colour, found in the periphery of the retina
- **Cones** :: responsible for colour and sharpness, concentrated in the fovea
- **Fovea** :: the centre of the retina, where cones are most concentrated and vision is sharpest
- **Trichromatic theory** :: the relative activity of three kinds of cones determines colour
- **Opponent-process theory** :: visual neurons inhibit each other in pairs (red-green, blue-yellow); explains afterimages
- **Afterimage** :: after staring at a colour and then looking at white, you see its opposing colour
- **Protanopia** :: red cones don't work properly; can't tell red from green
- **Deuteranopia** :: green cones don't work properly; can't tell red from green
- **Tritanopia** :: missing blue cones; can't tell blue from yellow
- **Pitch** :: how high or low a sound is heard, from the frequency of the sound wave
- **Timbre** :: the quality of a sound, heard from the purity of the sound wave
- **Cochlea** :: the fluid-filled, snail-shaped structure in the inner ear
- **Hair cells** :: the auditory receptors on the organ of Corti
- **Gustatory cortex** :: the taste cortex, in the anterior insula and frontal operculum
- **Olfactory bulb** :: the first stop for smell signals, bypassing the thalamus
- **Gate-control theory** :: when the "gate" in the spinal cord is closed by non-pain signals, pain is reduced
- **Figure-ground** :: seeing an object as standing out against a background
- **Proximity** :: things close together are seen as a group
- **Similarity** :: things that look alike are seen as a group
- **Closure** :: filling in an incomplete figure to make it whole
- **Continuity** :: tending to see continuous, simple shapes
- **Contiguity** :: two things close together in time are seen as related
- **Convergence** :: both eyes turn towards the same object, turning more the closer it is (binocular)
- **Binocular disparity** :: the two eyes see different images; the closer, the bigger the difference
- **Monocular cues** :: depth cues that need only one eye: linear perspective, relative size, texture gradient, aerial perspective, overlap, motion parallax, accommodation
- **Perceptual constancy** :: still perceiving an object as the same size, shape and colour when conditions change
- **Perceptual set** :: past experience or expectations affect how you perceive
- **Top-down processing** :: using existing knowledge to organise features into a whole
- **Bottom-up processing** :: building the whole from small features

## Practice questions

> Try answering first, then expand to see the answer.

**Q1.** When you first walk into a café, the smell of coffee is strong; after sitting there for half an hour, you can hardly smell it. This is mainly:
A. Habituation　B. Sensory adaptation　C. A rise in the absolute threshold　D. Perceptual set

> [!success]- Answer
> **B**. The smell stays constant and the receptors respond less = sensory adaptation.
> - A ✗ in habituation the brain stops paying attention, while the receptors are actually still sending signals.

**Q2.** You stare at a green flag for 30 seconds, then look at a white wall and see a red flag. What best explains this?
A. Trichromatic theory　B. Opponent-process theory　C. Gate-control theory　D. Top-down processing

> [!success]- Answer
> **B**. The "green" cells tire, and the opposing "red" cells are relatively more active → a red afterimage.
> - A ✗ trichromatic theory explains how colours are combined and colour vision deficiencies, but can't explain afterimages.

**Q3.** When both eyes look at the same nearby object, each sees a slightly different image; the closer the object, the bigger the difference. This depth cue is:
A. Convergence　B. Binocular disparity　C. Motion parallax　D. Accommodation

> [!success]- Answer
> **B**. The difference between the two eyes' images = binocular disparity.
> - A ✗ convergence is the muscle sensation of both eyes turning inward.
> - C, D ✗ both are monocular cues.

**Q4.** According to gate-control theory, where is the "gate" that pain signals must pass through before reaching the brain?
A. Thalamus　B. Spinal cord　C. Somatosensory cortex　D. Free nerve endings

> [!success]- Answer
> **B**. The gate is in the spinal cord; the non-pain signals produced by rubbing can close it.

**Q5.** The only sense that bypasses the thalamus and goes directly to the olfactory bulb is:
A. Taste　B. Hearing　C. Smell　D. Touch

> [!success]- Answer
> **C**. Smell signals go to the olfactory bulb, then on to the piriform cortex, orbitofrontal cortex and amygdala.
> - All the other senses pass through the thalamus first and are then forwarded to the cortex.
