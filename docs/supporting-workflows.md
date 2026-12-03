# Supporting Workflows

SONATUM includes a small set of auxiliary tools meant to support **decision-making**, **comparison**, and **structural exploration**. They are not compositional ends in themselves, but practical accelerators once material exists.

---

## Score-Editing Aids

Three menus make retouching a score faster. Their commands act on the selection at once, without a dialog.

- **Macros ▸ Time savers**: one-keystroke edits.
  - **Transpose pitch**: moves pitches by fixed intervals (§ *Transposing Material*, below).
  - **Set pitch** and **Toggle pitch**: enter pitches by note letter (§ *Setting and Toggling Pitches*).
  - The duration commands: step or set lengths (§ *Adjusting Durations*).
  - **Ties**: **Tie** (`⌃=`) ties each selected Note to the next Note of the same pitch, where there is one;
    **Untie** (`⌃⌥=`) clears the selected Notes' ties. A selected Cluster stands for all its Notes.
- **Selection**: walks the Score from the keyboard (*Retouching generated music*, § *Moving the selection from the keyboard*).
- **Audition**: plays the selection, or from it, so that harmony and orchestration decisions can be made with ease (*Retouching generated music*, § *Listening to part of the score*).

---

## Score Spacing

**View ▸ Score spacing** sets how densely the score is laid out on screen: **Tight** fits more measures on each system, **Loose** fewer, and **Balanced** (the default) sits in between. Systems break between measures; only a measure too wide for a whole system is split. The choice is kept across sessions and does not affect exports.

---

## Transposing Material

Transposition in SONATUM is a **structure-preserving operation**. It applies equally to single events and to large spans of music, and it works in two ways: **chromatic**, by a stated number of semitones, and **diatonic**, by a number of staff steps.

### Typical uses
- testing registral placement;
- checking balance across instruments;
- producing doublings or parallel layers;
- rapidly auditioning alternative pitch levels.

### Parameters
- **Direction**: up or down.
- **Interval**: simple chromatic interval.
- **Additional octaves**: for compound transpositions.
- **Keep existing**: retain original material alongside the transposed result (useful for doublings or parallel harmony).

The dialog transposes chromatically. Diatonic transposition is reached through the shortcuts below.

### Fixed-interval shortcuts

Under **Macros ▸ Time savers ▸ Transpose pitch**, four intervals are available as single keystrokes, without opening the dialog:

| Interval | Up | Down |
|---|---|---|
| Octave | `⌘8` | `⌥⌘8` |
| Fifth | `⌘5` | `⌥⌘5` |
| Third | `⌘3` | `⌥⌘3` |
| Semitone | `⌘2` | `⌥⌘2` |

The octave, fifth, and third move **diatonically** — by staff steps, so the written interval is what you asked for and its exact size follows the material. The semitone moves **chromatically**.

These apply to whatever the selection addresses, down to a single Note inside a chord.

### Gotchas & limitations
- There is no scale- or mode-aware logic: diatonic here means "by staff steps", not "within a key".
- All music is represented at **sounding pitch**; there is no hidden instrument transposition to compensate for.
- Extreme transpositions may push material outside reasonable instrumental ranges — SONATUM does not correct for this automatically.
- Undo aggressively: transposition is easy to apply and just as easy to revert.

---

## Setting and Toggling Pitches

Under **Macros ▸ Time savers**, two submenus enter pitches by note letter, A to G:

- **Set pitch** — `⌃` + letter: the selected Notes take that letter's pitch. A selected Cluster holding a single Note works too; rests and chords are left alone.
- **Toggle pitch** — `⌃⇧` + letter: all selected Clusters, whether selected directly or through their Notes, gain the pitch, or lose it if they already hold it. Empty Clusters may gain Notes this way, so rests turn into notes or chords; non-empty ones can lose all content, so chords become notes or rests.

By default, setting or toggling a pitch uses the nearest pitch of that letter above the selected one. Hold `⌥` to use the nearest one below instead.

Pitches entered this way are always naturals. A Note's own letter leaves it in place, so you can't reach its octave this way; use **Transpose pitch** (`⌘8` / `⌥⌘8`) instead.

If no single pitch is selected, the application uses the last pitch it remembers. A pitch is remembered whenever a single Note is edited, transposed, set, or toggled in.

### Gotchas & limitations
- A chord holds each pitch once: a Note set onto a pitch the chord already holds moves on to the next letter.

---

## Scaling Pitch Content

Pitch scaling alters the **intervallic structure** of existing melodic material. It is not transposition: absolute pitches may change unpredictably, but *relationships* are transformed in controlled ways.

### What “scaling” means
Scaling multiplies the size of melodic intervals:
- factors greater than 1 enlarge motion;
- factors less than 1 compress motion;
- a factor of 1 leaves material unchanged.

> Example: the melodic passage `E-F-G` (1,2) becomes E-F#-A# (2,4) after scaling its intervals by `2`.

This is a structural operation, not a stylistic one.

### Strategies
- **Constant factor**  
  All intervals are scaled uniformly.

- **Progressive**  
  Scaling factor evolves linearly across the selection, from start to end.

- **Threshold-based**  
  Only intervals above or below a given size are affected.

### Alignment options
Because scaling changes ambitus, the result can be:
- anchored to the original starting pitch;
- centered within the original range;
- aligned to the original ceiling or floor.

Alignment does not “fix” range issues—it merely positions the result predictably.

### Special cases
- Scaling toward zero collapses intervals into repeated pitches; these may be preserved or consolidated, and may include non-selected ones in the same Voice.
- Reversing direction while scaling yields chromatic inversion around a controllable axis.

### Gotchas & limitations
- All scaling results are rounded to semitone resolution.
- Aggressive scaling can quickly destroy playability or register sense.
- Best used as an **exploratory transform**, not as a refinement tool.

---

## Adjusting Durations

Every musical event addressed by the selection can be moved one step along the ladder of writable durations, without opening a dialog:

- **Longer** — `⌘]`
- **Shorter** — `⌘[`

Longer, Shorter, Overgrow and Shrink in place live under **Macros ▸ Time savers ▸ Change duration**.

Each event steps independently, and the ladder includes dotted values, so a plain eighth becomes a dotted eighth before it becomes a quarter. Events already at either end of the ladder simply stay where they are.

- **Overgrow** — `⌥⌘]`
- **Shrink in place** — `⌥⌘[`

These step a Cluster the same way, but the music that follows doesn't shift. Overgrow takes the extra length from the next Clusters in the Voice: they are consumed in full or in part, and a partly consumed one may be split into tied notes. With nothing left to consume, it can still grow up to a whole note. It doesn't cross the barline; instead, it overfills the Measure if needed. Shrink in place pads the freed space with rests, kept as condensed as possible. What is left of a rest a Cluster grows into is condensed the same way. The selection can be Clusters or Notes, with at most one Cluster per Voice.

**Set duration** — `⌃1` to `⌃7`, Whole to 64th — gives the selected Clusters that value, without a dot, whatever follows. **Set duration in place** — `⌃⌥1` to `⌃⌥7` — does the same the way Overgrow and Shrink in place would, keeping what follows in place. Both live under **Macros ▸ Time savers**.

### Gotchas & limitations
- Measures do not enforce their time signature, so stepping durations changes how full a Measure is rather than pushing material out of it.
- Tuplets are dissolved by the operation and re-derived afterwards from the durations that result.
- Overgrowing over a tuplet's first note ends the tuplet: its remaining notes become regular ones.
- The selection may be Notes, Clusters, Voices, or Measures; Parts and Sections are deliberately refused, as restyling every duration in a Part is not something to reach for with a keystroke.

---

## Templates, Saving, and Exporting

### Templates

Templates are **preconfigured starting points**, not special Project types.

- They are regular SONATUM Projects stored as templates.
- Opening a template always creates an **unsaved working copy**.
- Templates typically include:
  - predefined instrumentation;
  - one or more Sections;
  - a Generator already bound to a Section;
  - a preset already loaded.

The intended workflow is immediate:  
open → generate → listen.

You create a template simply by saving a Project into the templates folder.

---

### Save vs. Export

These serve different purposes.

- **Save**  
  Stores the current Project state as a SONATUM archive.  
  Use this while ideas are still evolving.

- **Export**  
  Converts musical content into an interchange or audio format.  
  Use this when SONATUM’s job is done.

Exporting does not affect the Project state.

Exported ABC files keep the automatic clef changes. To export each staff in its usual clef instead, turn off **File ▸ Export ▸ ABC clef changes**.

Exported ABC files also keep the octave lines. To leave them out, turn off **File ▸ Export ▸ ABC octave lines**.

---

### File Types

- **`.sona`** — SONATUM archive  
  The main Project file: Score, Generator bindings, choices and configuration.

- **`.sont`** — SONATUM template  
  A Project intended as a starting point; always opens unsaved.

- **`.sonp`** — SONATUM preset  
  Generator parameter sets, managed internally via presets.  
  Users do not manipulate these files directly.

---

### Practical advice

- Use templates to eliminate setup friction.
- Save often while exploring.
- Export only once material has proven itself.
- Treat macros as **structural probes**, not finishing tools.

Supporting workflows exist to help you decide faster—not to keep you inside SONATUM longer than necessary.
