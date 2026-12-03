# Getting the most out of SONATUM

The users who get the most out of SONATUM are not those who search for the
“right settings”, but those who learn how to **steer behavior** and
**recognize useful outcomes** early.


## Common knowledge

SONATUM separates **global generation behavior** from **trait-specific
controls**.

- Global settings define *how the system behaves overall*  
  (e.g. how strict it is, how exploratory it may be, how strongly it
  reacts to context).

- Trait-specific controls define *particular aspects of the music being
  shaped*  
  (pitch movement, density, consonance, rhythm, and so on).

This division is intentional.

### Biases, tendencies, and limits
In SONATUM, you are not programming music. You are **biasing musical judgment**.

Most parameters in SONATUM do not say “do this”. Instead, they say things like:

- prefer this
- avoid that
- allow this within limits
- react more strongly to that

This mirrors real composition practice. Very little music is written by absolute rules. Most of it emerges from weighted decisions under pressure.

If your results feel chaotic, your biases are too weak. If they feel rigid, your limits are too tight.


### Work principles

SONATUM will never give you *the* solution. It will give you **several plausible ones**. Your task is not to eliminate variation, but to decide:
- which variations are informative,
- which are irrelevant,
- which point toward something worth pursuing.

Treat each generation as a *question answered*, not as a result delivered.

Regenerate when:
- the overall behavior feels wrong,
- the trajectory misses its target,
- density, register, or energy are off in principle.

Edit when:
- the idea is right but the surface needs adjustment,
- local details obscure an otherwise useful draft,
- you are committing to material rather than testing it.

Editing too early hides structural problems. Regenerating too late wastes time.

A good draft will never be polished. However, it should tell you:
- whether the process holds over time,
- where tension accumulates or dissipates,
- how voices interact,
- whether the form reads clearly *without explanation*.

If you find yourself fixing a lot of notes, stop and ask whether the **process**
needs adjusting instead.

### Deciding what to keep

Keep material that:
- clarifies a direction,
- suggests continuation,
- survives multiple hearings.

Discard material that:
- only works once,
- requires justification,
- collapses outside its immediate context.

SONATUM is designed to make discarding cheap. Use that advantage.

### Tips for effective generating

- Work in short Sections.
- Change one parameter group at a time.
- Generate multiple times before judging.
- Use Undo/Redo deliberately.
- Save/duplicate Projects when something feels promising.

The goal is not to converge quickly. It is to **learn quickly**.

## The Multiline Generator

The **Multiline Generator** is SONATUM’s most general-purpose generator.
It produces anything from a single line to dense polyphony, from loose counterpoint to compact homophonic blocks, depending on how its parameters are biased.

It is best understood not as a “melody generator” or a “harmony generator”, but as a **simultaneous-event generator**: at each step, it decides _how many voices_ act, _how they relate_, and _how they evolve in context_.

This makes it both powerful and unforgiving: small parameter changes can have large musical consequences.

### What it is good at

- exploring textural density and thinning
- shaping register over time
- balancing melodic independence vs. vertical coherence
- producing evolving polyphony or chordal writing
- prototyping formal trajectories rather than motifs

If you are unsure which generator to start with, this is usually the right one.

### Parameters

Parameters fall into two broad categories:
- **global / generic parameters** (gray): they affect the generator’s overall decision-making behavior;
- **musical trait parameters** (colored): they bias specific musical aspects.

Some parameters can be **animated**, meaning their value evolves over musical time via envelopes. This is often where the generator becomes truly expressive.

Below is a practical description of each parameter, focusing on _musical effect_, not implementation.

**Use Seeded Randomness**, **Random Seed**, **Metric Placement** and **Voice Cohesion** are recent additions. They are described here so you know they exist; their behavior may still change.

#### 1. Use Seeded Randomness (global, boolean)
Whether a generation can be repeated exactly.
- Off → every run yields different material
- On → the same seed, with the same parameters, yields the same music

Engages the **Random Seed** parameter below.

---

#### 2. Random Seed (global)
The seed used when the switch above is on.
- Same seed and same configuration → identical output, every time
- A different seed explores an alternative you can always return to

A new version of SONATUM may realize the same seed differently.

---

#### 3. Analysis Window (global)
How much previously generated material is considered when deciding what comes next.

- Low values → short memory, local reactions
- High values → longer continuity, smoother evolution

Use smaller windows for volatile textures, larger ones for long arcs.

---

#### 4. Heterogeneity (global)
How tolerant the generator is of internal variety.
- Low values → uniform behavior, tighter identity
- High values → contrast, irregularity, mixed gestures

Useful when exploring “one idea, many realizations”.

---

#### 5. Hazard (global)
How willing the generator is to take risks.
- Low values → conservative, predictable outcomes
- High values → abrupt changes, surprises

Increase cautiously; this parameter "shakes" all others.

---

#### 6. Error Margin (global)
How strictly musical evaluations are enforced.
- Low values → strict judgment, fewer acceptable candidates
- High values → looser acceptance, rougher results

If generation frequently stalls or feels overly constrained, raise this slightly.

---

#### 7. Highest Permitted Pitch (musical)
Upper register limit, expressed relatively.
- Shapes tessitura and perceived brightness
- Animating this parameter is a common way to “open” the texture over time

---

#### 8. Lowest Permitted Pitch (musical)
Lower register limit.
- Controls gravity and weight
- Often animated in opposition to highest pitch to compress or expand register

---

#### 9. Durations Tendency (musical)
Bias toward shorter or longer durations.
- Lower values → shorter, more active rhythms
- Higher values → longer, sustained material

This affects tendency, not fixed values.

---

#### 10. Metric Placement (musical)
How idiomatically durations sit within the meter.
- Low values → durations favor syncopation, off-beat entries, and off-beat notes held into the next measure
- High values → durations favor the beat and its common divisions; syncopation only where prepared or already established

All beats are treated alike: this weighs how a rhythm sits in the meter, not strong beats against weak ones.

---

#### 11. Voice Cohesion (musical)
Whether voices read as continuous lines or as scattered activity.
- Low values → fragmented textures, pitches scattered across voices
- High values → voices emerge, peak, and recede before yielding to others

---

#### 12. Number of Voices (musical)
Controls how many concurrent voices are active.
- Low values → monophony or sparse polyphony
- High values → dense textures or chordal writing

Animating this parameter is an effective way to shape density.

---

#### 13. Use Melodic Model (musical, boolean)
Enables melodic continuity models.
- On → voices behave as lines
- Off → voices behave more as events

Usually enabled unless deliberately seeking fragmentation.

---

#### 14. Melodic Direction Balance (musical)

Applies a self-balancing melodic model to the top-most voice: upward motion tends to be answered by downward motion, larger intervals by smaller ones, excess directionality by correction. Also favors melodic entropy over repetition.

- Low values → unbalanced, contradictory lines;
- High values → strongly regulated lines;

Overuse can make melodies feel overly predictable.

---

#### 15. Intrinsic Consonance (musical)
Bias toward consonant or dissonant vertical results.
- Low values → friction, tension
- High values → stability, clarity

One of the most musically decisive parameters. Often animated to articulate form.

---

#### 16. Enforce Minimum Consonance (musical, boolean)
If enabled, enforces a hard lower bound on consonance.
- Useful for maintaining intelligibility
- Can suppress productive tension if overused

---

#### 17. Chord Progression (musical)
Controls voice-leading coherence between successive vertical structures. Does not imply tonality.
- Low values → permissive, abrupt voice leading;
- High values → extremely strict continuity; voices resist independent motion

Extreme high values result in parallel chordal blocks.

---

#### 18. Voice Restlessness (musical)
Controls temporal alignment of attacks across voices.
- Low values → voices change asynchronously; polyphony emerges
- High values → voices tend to attack together; homophonic behavior emerges

At the lowest settings, motion may stall almost completely.

---

#### 19. Harmonic Distribution (musical)
Controls progression of vertical spacing between adjacent notes in chordal structures.

- Low values → inverted pyramid: tighter spacing at the bottom, wider spacing toward the top
- High values → pyramid: wider spacing at the bottom, tighter spacing above

Influences perceived weight and grounding, spectral balance, clarity of inner voices.


### Working with animation

Any _animatable_ parameter can evolve over the duration of the target Section using an **envelope**.

This is often more powerful than setting a single static value.

Typical uses:
- opening register gradually
- increasing consonance toward a cadence
- thinning voices over time
- shifting from activity to stasis

Think of envelopes as _formal gestures_, not automation.

### Good practice
- Start with fewer parameters actively biased.
- Animate one or two key parameters instead of many.
- Regenerate several times before judging a configuration.
- Listen for behavior, not details.
- Save presets when a configuration teaches you something — even if you discard the output.

### Limitations & gotchas
- Generation overwrites the target Section.
- Extreme parameter combinations can lead to unstable or uninformative output.
- Over-constraining reduces variability without guaranteeing quality.
- Editing generated material too early can mask structural problems.

The Multiline Generator is at its best when used as a **decision amplifier**, not a note factory.

Used well, it does not give you answers. It gives you evidence.

## The Atonal Line Generator

The **Atonal Line Generator** is a legacy, single-line generator dedicated to producing **freely atonal melodic material**. It only writes to the **first staff** in the bound Section.

It is intentionally narrow in scope: one voice, no harmony, no texture decisions. In exchange, it offers fine-grained control over **melodic contour**, **intervallic behavior**, **rhythm**, and **balance**.

While it has been superseded in flexibility by the Multiline Generator, it remains useful when you want to **focus exclusively on line behavior**, especially for inner voices, descants, or raw solo material.

The generator treats pitch and duration as separate concerns:
- **Durations** are chosen stochastically, guided by weighted preferences.
- **Pitch** is shaped through balancing models that regulate:
  - step vs. skip motion,
  - ascending vs. descending tendencies.

The result is a line that moves, reacts to itself, and avoids obvious redundancy while remaining stylistically plausible in an atonal context.

### Parameters

All parameters are static (non-animated). Their effect must be judged statistically, across several generations.

#### Initial Direction Is Up
Selects the initial orientation of the melodic profile.

This parameter works in conjunction with **Climax Point** to define one of four archetypal contours:
- ascent
- descent
- peak
- valley

Enabling this option restricts the first segment of the melody to upward motion; disabling it enforces downward motion.

---

#### Initial Direction Weight
Controls how strongly later segments tend to imitate the initial direction.
- Low values → early direction has little long-term influence
- High values → persistent directional bias

At extreme values, this parameter can override the intended global contour.

---

#### Climax Point
Suggests the temporal location of the profile’s turning point. Expressed as a percentage of total length:
- 0% → immediate reversal
- 100% → no reversal

Used together with **Initial Direction Is Up**, this parameter determines whether the melody forms a peak, valley, ascent, or descent.

---

#### Use Rests
Enables the insertion of rests.

Usually left enabled, as rests contribute to phrasing, articulation, and perceptual clarity.

---

#### Notes to Rests Ratio
Controls the density of rests, if rests are enabled.
- Low values → punctuated, pointillistic lines
- High values → dense, almost breathless continuity

Extreme settings can be effective, but are stylistically assertive.

---

#### Durations
Defines **which note values are allowed** and how often they are favored.

Durations are selected via weighted odds, not fixed probabilities. Your input is treated as a tendency, not a prescription.

Use narrow selections for coherence; wide selections for volatility.

---

#### Step Motion Intervals
Defines **allowed intervals for step motion** (seconds and primes), with weighted preferences.

This parameter shapes cohesion and introspection.
Heavily biased step motion produces compact, inward lines.

---

#### Skip Motion Intervals
Defines **allowed intervals for skip motion** (all other intervals), with weighted preferences.

Skip motion introduces expansion, contrast, and instability.
Balance carefully against step motion to avoid either monotony or chaos.

---

#### Analysis Window
Controls how many recent notes are considered when deciding what comes next.
- Low values → short memory, reactive behavior
- High values → longer continuity, more deliberate motion

A value around 5 is often a good compromise.

---

#### Max Adjustment
Controls how strongly the analysis influences the next decision.
- Low values → weak corrective force, drifting lines
- High values → strong compensation, eloquent motion

High values are suited to soloistic material; lower values work better for background lines.


### Good practice
- Generate several variants before judging.
- Change one parameter group at a time.
- Use this generator for lines, not textures.
- Combine or edit results rather than expecting a finished melody.

### Limitations & gotchas
- Single voice only.
- No progress reporting.
- Writes to top staff only (you can temporarily nudge any instrument to this position).
- Does not observe the range of the current instrument.
- No parameter animation.
- Extreme configurations can contradict intended profiles.
- Musical quality emerges statistically, not deterministically.

The Atonal Line Generator is best treated as a line sketcher: frugal, focused, and disposable.

For anything involving texture, density, or form, the Multiline Generator is the better tool.

## The Atonal Harmony Generator

The **Atonal Harmony Generator** is a legacy generator dedicated to producing
**freely atonal, homophonic chordal textures**. It only writes to the **first staff** in the bound Section — multi-voice instruments (e.g., piano) are recommendable.

Its scope is deliberately narrow: it generates **homorhythmic vertical structures** (chorals, blocks, sustained harmonic fields), not polyphony or independent lines. Within that scope, it offers controlled exploration of harmonic substance, spacing, and progression.

While largely superseded by the Multiline Generator, it remains useful when you want to prototype **static or slowly evolving harmonic backgrounds** without engaging polyphonic complexity.

The generator operates in two conceptual stages:

1. It **enumerates possible chords** using stochastic selection within
   user-defined harmonic bounds.
2. It **orders and filters** these chords into a progression using deterministic
   criteria informed by recent context.

The result is not harmonic motion in the tonal sense, but **harmonic succession**: changes that read as intentional, controlled, and stylistically coherent in a freely atonal language.

All voices move together. There is no internal voice independence.

---

### Parameters

All parameters are static. As with other legacy generators, results must be judged **statistically**, across multiple generations.

#### Harmonic Ranks  
Defines the **intervallic substance** of the chords to be considered.

A harmonic rank is a group of related vertical intervals, ordered from more
consonant (thirds, sixths) to more dissonant (seconds, sevenths).

- Favoring consonant ranks → clearer, more stable sonorities
- Favoring dissonant ranks → dense, abrasive harmonic fields

Octaves (doublings) are handled automatically where appropriate.

---

#### Durations  
Defines which rhythmic values are allowed for the chordal blocks and how often they
are favored.

Only durations suitable for homorhythmic textures are available; very short values
(e.g. sixteenths) are intentionally excluded.

As elsewhere, weights express **tendencies**, not guarantees.

---

#### Lowest Permitted Note  
Sets the **lowest allowed pitch** for the generated harmony, expressed as a MIDI
note number.

Use this to control register weight and avoid unusable extremes.

---

#### Highest Permitted Note  
Sets the **highest allowed pitch**, also as a MIDI note number.

Together with the lowest limit, this defines the usable harmonic band.

---

#### Analysis Window  
Controls how many **previous chords** are considered when deciding the next one.

- Low values → abrupt changes, weak continuity
- High values → smoother progression, stronger local logic

Extremely high values may reduce variability.

---

#### Deterministics Strength  
Controls how strongly analytical decisions override randomness.

- Low values → exploratory, unstable progressions
- High values → conservative, repetitive motion

This parameter directly modulates the effect of `Analysis Window`.

### Good practice

- Use moderate harmonic ranks before exploring extremes.
- Keep analysis windows small for texture, larger for progression.
- Treat results as **background material**, not thematic statements.
- Combine multiple generations rather than refining a single one.

This generator excels at producing *usable harmonic mass* quickly.

---

### Limitations & gotchas

- Strictly homophonic output.
- No independent voice behavior.
- Writes to top staff only (you can temporarily nudge any multi-staff instrument to this position, e.g., piano).
- No animated parameters.
- Extreme deterministics values can freeze motion.
- Superseded in flexibility by the Multiline Generator.

The Atonal Harmony Generator is best understood as a **harmonic sketching tool**:
frugal, focused, and disposable.

For evolving harmony, polyphony, or form-level control, prefer the Multiline Generator.
