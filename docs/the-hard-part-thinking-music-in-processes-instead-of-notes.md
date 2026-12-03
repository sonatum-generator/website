# The hard part: thinking music in processes (instead of notes)

SONATUM does not ask you to stop thinking musically.  
It asks you to shift *where* musical decisions are made.

If you are used to composing note by note, this can feel unnatural at first.  
This document exists to make that shift intelligible—and useful.



## Why this is still music

SONATUM is not a classic stochastic generator.

It does not blindly emit notes, nor does it rely on arbitrary randomness dressed up as surprise. Its logic is much closer to what composition textbooks have described for decades: rules, tendencies, counterweights, and context-aware judgment.

The underlying idea is likely known to you through your past studies of species counterpoint, harmonic progression, voice leading, or formal trajectory:

> music emerges from *regulated choice*, not from absolute freedom.

SONATUM formalizes that idea.

Instead of deciding *which* note comes next, you decide:
- how pitch should evolve,
- how dense or sparse the texture should be,
- how consonant or dissonant the result should tend to be,
- how strongly the present should respond to the past.

Those decisions are musical. They simply operate at a different level of abstraction.

This is not a departure from composition practice.  
It is a compression of it.



## Understanding generated music, in principle

When you click **Generate**, SONATUM does not “compose a piece”.

It performs a sequence of generation cycles, each one making a local musical decision under global guidance.

At a high level, the workflow is this:

1. The generator proposes candidate musical material based on its parameters.
2. Each candidate is evaluated against musical criteria and contextual constraints.
3. One candidate is selected and added to the growing musical context.
4. The cycle repeats until the Section the Generator was bound to is filled.
5. The result is consolidated and written into the Section, replacing any previous content.

Internally, SONATUM works with abstract musical units rather than notated notes. These units carry information about pitch, duration and intended destination (instrument and voice).

Only after generation is complete does SONATUM resolve these abstractions into conventional notation: adjacent identical pitches are consolidated, their durations merged, and material is distributed into Parts, Voices and Measures.

This separation is intentional.

It allows the system to reason musically *before* committing to notation—much like a composer thinking through an idea before writing it down.

### Sections matter

A **Section** is more than a structural container, because you _bind_ Generators to Sections.

A bound-to Section defines:
- where generation starts,
- where it must stop,
- and which Parts (instruments) are involved.

When you generate, SONATUM writes *into the Section*, respecting its boundaries. Existing material inside that Section is overwritten; material outside it is untouched.

This makes Sections the natural unit of experimentation: small enough to iterate on, large enough to hear _form_ building up.


## Understanding compositional classes

One of the most important ideas in SONATUM is that many pieces of music are different *instances* of the same underlying process.

Consider these descriptions:

- “gradually rise in register, then collapse”
- “increase density and speed, then thin out”
- “move from instability to consonance”
- “start slow and sparse, end fast and saturated”

These are not pieces.  
They are **compositional classes**.

SONATUM is designed to explore such classes by generating multiple concrete realizations of the same process.

### Why results change from one generation to the next

Even with identical settings, repeated generations will not produce identical results.

This is not a bug. It is the point.

SONATUM balances:
- **consistency**, by respecting your constraints and tendencies,
- **variation**, by allowing multiple valid solutions,
- **surprise**, by avoiding deterministic repetition.

If you get wildly different results, your constraints are likely too weak.  
If you get nearly identical results, they may be too strong.

Learning to place that balance is part of learning to use the tool.

### Context matters

SONATUM does not decide in isolation.

Each generation step observes a **context window**: previously generated material influences what is considered acceptable next. This allows for continuity, reaction, and development over time.

As a result:
- early decisions matter,
- local changes propagate,
- form emerges through accumulation, not planning alone.


## What to take away

Thinking in processes does not replace musical intuition.  
It relocates it.

Instead of asking:
> “What note should come next?”

you ask:
> “What should *happen* next?”

SONATUM answers by producing sound—not truth.  
Your role remains unchanged: to listen, judge, discard, and commit.

The difference is that you can now do that _sooner_.
