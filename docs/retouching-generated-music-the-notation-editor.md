# Retouching generated music: the notation editor

## Disclaimer: barebone editing by contract

SONATUM includes a notation editor, but it is **not a score editor in the traditional sense**.

It exists to **retouch generated material**, not to author music from scratch.
This is a deliberate design choice, not a missing feature.

If you approach the editor as a finishing environment, you will be disappointed.
If you approach it as a **decision-support tool**, it does exactly what it should.

The in-app editor is designed for **touch-ups that help you decide whether the material is worth keeping**:
- fix local pitch issues,
- adjust durations and ties,
- clarify rhythmic intent,
- correct obvious artifacts of generation,
- test small alternatives without regenerating.

It is intentionally frugal, shallow, and forgiving.

The editor is **not** meant for:
- long-form composition,
- engraving,
- complex rhythmic structures,
- articulation, dynamics, or expressive markings,
- final score preparation.

If you find yourself shaping form, orchestrating extensively, or refining notation for performance, you are already past the point where SONATUM should remain involved.

### When editing in SONATUM makes sense

Edit in-app when:
- the process is right, but details are slightly off,
- you want to audition small corrections quickly,
- regeneration would destroy useful context,
- you are still evaluating an idea.

Editing at this stage is part of **assessment**, not commitment.

### When exporting is the better choice

Export and continue elsewhere when:
- the musical direction is confirmed,
- the material survives repeated listening,
- further work is no longer exploratory,
- engraving, orchestration, or mixing become current concerns.

SONATUM’s job is finished at that point.

### Tips for effective editing

- Edit sparingly; regenerate boldly.
- Fix symptoms only after addressing causes.
- _Avoid polishing material you are still unsure about_.
- Use the editor to *test*, not to *rescue*.

> The notation editor is a **transitional space**: use it to progress from exploration to commitment, then move on.

## Understanding how SONATUM “understands” music

SONATUM’s notation editor is built around a **generation-first model**.
To use it effectively, it helps to understand a few structural assumptions
that differ from traditional notation software.

This is not a data model explanation.
It is a **mental model** for editing without surprises.

### Project and Score

A **Project** (`.sona`) is the outer container of your work.
It holds both music and the Generators that produce it.

The **Score** contains the music itself.
Nothing outside the Score is audible.

---

### Sections: where generation happens

A **Section** is an addressable region of the Score.

Generators write **into Sections**, overwriting existing content.

Think of Sections as **experimental zones**:
small enough to regenerate, large enough to hear form.

Sections are independent in content, but identical in structure.

---

### Parts: instruments, not occurrences

A **Part** represents an instrument instance.

The same Part exists across all Sections.
If you change an instrument, clef, or staff count,
you change it everywhere.

For instruments that use more than one clef, SONATUM adds clef changes wherever a passage would otherwise need many ledger lines, mid-measure if necessary.

To control this, open the Part editor and set **Clef strategy**:
- **auto** (default): uses the clefs chosen under **Clef pool**.
- **manual**: one clef per staff, set under **Clef(s)**.

Where even the best clef leaves a passage far above or below the staff, SONATUM uses an octave line: 8va or 15ma above, 8vb or 15mb below. The Notes keep their pitch; only where they are drawn changes. Singers' Parts never get octave lines. To leave them out for a Part, clear **Use octave lines** in the Part editor.

This is why SONATUM is consistent across generated material,
and why Parts feel “global” while Sections feel “local”.

Instruments of the same name (e.g., Violin 1 and Violin 2) stay together.
Nudging one swaps it with its neighbour inside the group;
at the group's edge, the whole group moves past the next instrument.

---

### Measures: shared time containers

Measures exist **across Parts**.

Deleting, moving, copying or pasting a Measure in one Part affects all Parts.
This enforces temporal alignment and avoids hidden desynchronization.

Measures are **elastic**:
they may be underfull or overfull.
SONATUM adapts their effective duration automatically.

Do not expect strict bar arithmetic here.
Expect continuity.

---

### Voices: fixed polyphony layers

Each Part always has a fixed number of **Voices**
(two per staff, whether they are used or not).

Voices are not created or deleted.
They are selected.

This guarantees stable polyphony
and avoids accidental structural edits while retouching.

---

### Clusters: musical events

A **Cluster** is the fundamental musical event.

- empty Cluster → rest
- one Note → note
- multiple Notes → chord

Duration, dots (single and double), and tuplets belong to the Cluster,
not to individual Notes.

The editor offers only the dots a value can actually carry: the shortest durations cannot be dotted, because the time a dot adds must itself be writable as a note.

Editing Clusters means editing **events**, not symbols.

---

### Notes: pitch only

A **Note** is a pitch element inside a Cluster.

Notes know nothing about duration or rhythm.
They only define pitch, octave, and ties.
Ties apply only while there's a matching next Note; the setting itself is kept nevertheless.

This separation is why SONATUM can consolidate,
merge, or reshape generated material safely.

---

### What this implies for editing

- Edit **locally**, think **globally**
- Expect structure to persist, content to change
- Fix events before fixing details
- If an edit propagates, it is by design

SONATUM’s editor is optimized for **retouching outcomes of processes**,
not for building notation atom by atom.

Once the music stops being experimental,
export it and move on.

## Essential guide: changing, removing, “nudging”, and adding music

SONATUM edits **musical structure**, not notation glyphs. All score editing follows a small set of consistent operations. Once understood, these apply everywhere.

### Editing existing material

To alter an existing musical element:

- select it either in the **score** or in the **Project Structure**;
- adjust its properties in the **editor panel** that becomes active.

For some element types, **batch editing** is supported:
- select multiple compatible elements using standard multi-selection (Shift / Cmd / Option);
- shared properties can then be edited simultaneously in the editor panel.

This procedure applies equally to pitch-related, time-related, and structural properties.

---

### Moving the selection from the keyboard

The Score is a hierarchy, and the **Selection** menu lets you walk it without reaching for the mouse:

- **Select parent** — `⌃⌘↑`
- **Select first child** — `⌃⌘↓`
- **Select previous / next sibling** — `⌃⌘←` and `⌃⌘→`

The sibling commands continue into the neighbouring container, which is the quickest way to walk a whole Voice Cluster by Cluster.

Combined with the editor panel, this is usually the fastest way to audit generated material: step through it, and read each element's properties as it becomes selected.

---

### Listening to part of the score

The **Audition** menu plays the whole Score, or what you have selected.

Its first item — `⇧⌘Space`, or **Play** in the toolbar — reads the selection, picks a mode, and is labelled after it:

- several Measures or Voices, or several Clusters or Notes within one Voice: **Play selection**, only what is selected;
- Clusters or Notes spread over several Voices: **Play from selection (filtered)**, only those Voices, from the earliest selected element to the end;
- a single Note, Cluster, Voice, Measure or Section: **Play from selection (all)**, everything from there to the end;
- anything else, including a Part (an instrument, not a moment in time): **Play all**.

While playback runs, the same item — and the same key — stops it, and its label says how:

- after a filtered playback, **Stop and stay**: the Clusters sounding at that moment become the selection, and the score stays where it is (with nothing sounding, the selection simply comes back);
- otherwise, **Stop and return**: the selection comes back, in view.

The toolbar's **Play** and **Stop** buttons show the same names as tooltips.

When the automatic choice is not the one you want, **Audition → Advanced** lists every mode. Two of them have keys of their own: `⌥⇧Space` for **Play selection**, `⌃⌘Space` for **Play from selection (filtered)**. These keys only start playback.

**Audition → Long selection gaps** decides what *Play selection* does with Measures holding nothing selected:
- **Skip** drops them; shorter gaps still play as written;
- **Preserve** plays them as silence.

---

### Deleting vs. clearing

There are two distinct ways of removing material:

- **Delete**  

  Removes the selected elements themselves.  
  Invoke via toolbar, context menu, or application menu.

- **Clear**, available for some element types.

  Removes the *content* of selected elements while preserving their structural position.  
  This is especially relevant for musical events (named `clusters`), where clearing pitch content preserves time.

Use **Delete** to reshape structure.  
Use **Clear** to reshape sound without disturbing structure.

---

### Nudging: reordering without rewriting

Nudging reorders existing material in time or hierarchy.

- select one or more elements in the score;
- invoke **Nudge before** or **Nudge after**.

Nudging is the preferred way to:
- rearrange generated material,
- refine form,
- correct placement errors

...without duplicating or re-entering music.

---

### Adding material: containers first

New elements are always added **to a logical container**:

- to add a Measure, select its parent Part;
- to add musical events (i.e., `clusters`), select a Voice;
- to add pitch, select an existing event; the new pitch goes above the chord in the upper voice, and below it in the lower voice.

To add an element right beside an existing one instead, select it and invoke **Insert before** or **Insert after**: a Cluster (also from one of its Notes), a Measure (across all Parts), a Section, or a Part (of the same instrument, in every Section).

This leads to an important, non-obvious principle:

**Rests are not a separate type of element.**

A rest is a **musical event with no pitch content**.

- a silent event exists as a container;
- adding pitch to it turns silence into sound;
- removing pitch turns sound back into silence.

This design allows SONATUM to preserve time while freely transforming pitch content — an essential property when retouching generated music.

## What to take away

This editor is designed for **intervention**, not inscription. You do not “write” music here in the traditional sense; you reshape, correct, and reorganize musical material, likely generated.

### Musical events: one concept, three appearances

In SONATUM, notes, rests, and chords are the same kind of object.

- An event with no pitches appears as a rest.
- An event with one pitch appears as a note.
- An event with multiple pitches appears as a chord.

This distinction matters because:
- **removing pitches preserves time**;
- **removing the event reshapes time**.

Use this deliberately. Converting sound into silence is not the same as deleting structure.

---

### Time is flexible

Measures define a *reference span*, not a hard container.

- Events may underfill or overfill a Measure.
- Unoccupied time is implicit and shown as ghost rests.
- Ghost rests are not errors and do not require fixing.

Deleting events may cause later material to shift. Deleting pitch content does not.

---

### Nudging is the primary editing tool

Nudging reorders existing material without duplicating or destroying it.

Use nudging to reshape generated material without regenerating it:
- reposition events (notes, chords, or rests);
- reorder Measures;
- rearrange Sections.
- rearrange Voices.
- change order of instruments in the Score (in every Section at once).

Nudging can cross structural boundaries, which makes it a powerful form tool as well as a local correction mechanism.

When reshaping material, **nudge instead of copy–paste**.

---

### Copy, cut, and paste are structural

Copying and pasting operate on complete musical objects. Think of paste as *structural replacement or insertion*, not as a visual duplication.

Key points:
- Source and target must be of compatible types.
- A Measure is copied and pasted whole, across all Parts. Its time signature and bar type travel with it; a time signature that would only repeat the one in force is dropped.
- Multiple paste modes are available:
  - overwrite,
  - paste _into_ (target must be a logical parent, e.g., select a Voice to paste a Cluster into it),
  - paste _before_ / _after_.
- Multi-selection is supported.
- Commands are offered only where they apply: a Section's only Measure can be copied, not cut.

---

### Measures, Parts, Sections: scope matters

- Measures exist across all Parts. Editing a Measure affects the entire Score vertically.
- Parts exist across all Sections. Editing a Part affects all Sections horizontally.
- Sections define bounded musical regions. They exist for large-scale rearrangement and (re)generation.

---

### Editing Philosophy

SONATUM deliberately avoids deep notation workflows.

Use the editor to:
- fix pitch content,
- adjust durations,
- rebalance texture,
- correct local voice-leading issues,
- prepare material for export.

When notation detail becomes the goal, export and continue work in a dedicated environment.

The editor is doing its job when it stays out of your way.




