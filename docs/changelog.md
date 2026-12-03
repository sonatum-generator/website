# Changelog

## 1.6.2

### New

- Score spacing is now configurable (View menu).
- Application text size can now be adjusted (View > Interface size).
- Auto clefs: staves change clef with the music to spare ledger lines (Part editor > Clef strategy).
- Octave lines: 8va, 8vb, 15ma and 15mb take over where clefs alone leave too many ledger lines.
- Multi-project editing: up to ten projects open at once, in tabs (File > Projects).
- The user guide now has a glossary of unfamiliar terms or meanings (Help > User guide).
- Score can now be scrolled sideways, panned and zoomed via trackpad and mouse.

### Improved

- Editor lists and generator tab bars are easier to scroll sideways.
- The score zoom slider now zooms around the selection.
- Octave-transposing instruments now default to octave clefs.
- Set and Toggle pitch go up by default, down with ⌥; a pitch toggled in is selected.
- Mid-measure system breaks are now rare.
- Audition: ⌥⇧Space plays the selection, ⌃⌘Space plays from it (filtered).
- Shift-click now selects everything in between, on every staff.
- Shift-click now selects notes by their timing, not their order.
- Measures paste into whichever parts match; parts empty in the copy are skipped.
- Copying selected voices is now permitted when some of them are empty.
- Dialogs and progress windows now open without flicker and block more reliably.
- All icons were revisited and now look sharp at any size.
- Icons are now more visible in the Project Structure panel when selected.
- The Project Structure panel is now easier to skim through.
- Inactive buttons are now easier to tell apart from active ones.
- Tuplet settings in the Cluster panel now read as a ratio (e.g. 3 : 2 sixteenths).
- A time signature can be set up first, then applied in one step (Measure panel).
- Visuals have been refined for improved ergonomics, legibility, aesthetics and flexibility.
- Memory usage has been reduced by up to 130 MB.

### Fixed

- Clicking a system with hidden empty staves no longer selects the wrong instrument.
- Editor panels now lose focus when hidden.
- Clicking an instrument's name in the score after opening another project now selects it.
- Accidentals now clear noteheads in augmented unisons between adjacent voices.
- Rests in a lower voice no longer collide with upper-voice noteheads or with their own beams.
- Section names and measure numbers no longer float far above the staff.
- A section starting a system no longer shows its name at the end of the previous system.
- The main window now opens centered on the primary display from the very start.
- Export ABC no longer writes black as "#0", which other ABC tools reject.
- Whole-note chords' selection now spans all their notes.
- Accidentals no longer overlap the note before them in dense, multi-staff passages.
- Tuplet brackets and their numbers no longer touch notes on the nearby staff.
- Quit no longer asks to discard changes that were all undone.
- Tuplet brackets now span the full width of their notes and rests.
- Delayed Editor edits, such as typing, can no longer result in lost or misplaced data.
- A second voice's rests no longer hide behind the first voice's; each can be clicked.
- Tuplet brackets no longer stand too low under chords, nor cut into them from above.
- Scroll bars no longer overlap list content.
- Time signatures' numbers are now centred on each other (e.g. 10 over 4).
- Fit selection is now unavailable when nothing is selected in the score.
- The Note editor now shows the correct instrument range.
- Erroneous tuba transposition was removed.

## 1.6.1

### New

- Set duration and Set duration in place: one keystroke per value, Whole to 64th.
- Audition menu: play all, the selection, or from it; ⇧⌘Space picks the mode; stop in place.
- Insert before / after (⌥⌘↩ / ⌃⌘↩): a cluster, measure, section or part beside the selected one.
- Overgrow and Shrink in place — duration steps that don't shift the following music.
- Set pitches and build or refine chords by note letter; pitch commands reorganized.
- Tie and Untie the selected notes (⌃= / ⌃⌥=).
- New instruments: French horn (single), Soprano, Alto, Tenor, Bass; new choir ensembles.

### Improved

- Nudging always crosses measure and section boundaries; the Nudge mode is retired.
- Previous / next sibling now continue into the next measure or section; "(force)" items retired.
- Entered pitch, duration, rest/note choice and instrument survive undo, redo and project changing.
- Transposing or resizing a single note sets the pitch or duration of the next one added.
- Refactor base score logic to improve tuplet handling and codebase maintainability.
- Notes added to existing chords no longer intermix with the original ones.
- A new part takes the last instrument chosen, or Piano; never a nameless part.
- Choosing an instrument or a tuplet duration takes effect at once, without a one-second wait.
- Audio renders up to ~4x faster on dense scores: playback starts up to 2x sooner, WAV export 2-4x.
- Notes end at their written length, for a crisper sound.

### Fixed

- Fix tenor and contrabass clefs rendering, display and export.
- Transposed notes stay within C0 to G9; a note that would leave that range stays where it is.
- A pitch transposition or scaling that changes nothing no longer records an undo step.
- Scale intervals moves pitches again, and consolidates a selection of clusters.
- Export ABC no longer writes ties that lead nowhere.
- A tuplet's first note that outgrows its tuplet now resets to a plain beat, with no leftover dot.
- Single-note tuplets no longer crash the score display; they show the number only, no bracket.
- Automatic line breaks inside beamed notes no longer crash the score display.
- Rests in a second voice no longer go missing when they make the measure too long.
- Violin's F4 (MIDI 65) was silent.
- Eleven more silent notes, across Vibraphone, Bass guitar, Flute, Viola, Harp and Harpsichord.
- Progress windows no longer open too narrow on a secondary display.
- Playback never stopped when the score or selection ended with a rest.

## 1.6.0

### New

- Engine version shown in the Multiline progress dialog and Info sheet.
- With the nudge lock off, measures nudge across section boundaries.

### Improved

- Multiline Generator ~11x faster.
- Metric Placement rebuilt: weighs syncopation, beat division and preparation; all beats treated alike.
- Seeds saved with earlier versions may produce different music.
- Measures copy and paste whole, across all parts, time signature included.
- Larger text in prompts, progress windows and the Project/Section fields.
- Hovering the score shows an element at once, faintly, and leaves selected ones alone.
- Selected elements show solid, with the music under them clearly visible.
- Templates, the startup project and the Multiline Generator's presets remade for the current engine.

### Fixed

- Pasting a measure before/after grew one part only, breaking the layout.
- Pasted measures lost their time signature.
- Wrong accidentals where two voices share a staff.
- A measure inserted before a wider one showed its width until reload.
- Prompt dialogs dropped their last line of text.
- Selecting measures across several parts could crash the app.
- Deleting adjacent elements left the Project selected.
- Cut was offered on a section's only measure.
- A nudge that moved nothing still added an undo step.
- Deleting measures across sections could leave a section empty.
- Nudging same-name instruments (e.g., two violins) misbehaved, and sections disagreed on their order.
- Range selection in some older projects also picked a stray element, pages away.
- Selecting in the score no longer sends the view to another page.
- Every selected element stays highlighted, across page turns, edits and undo.
- The selection is hidden during playback and comes back, in view, when playback stops.
- Selecting in the score, including a part's name or a right-click, no longer scrolls the score.
- Fit Selection and Fit Width go to the selection's page first.
- Fitting the selection zooms out until all of it shows, e.g. a part's name on every system.
- During playback, the score keeps every sounding note in view, zooming out if needed.
- An edit that moves the selection to another page now follows it there and brings it into view.
- The Multiline Generator's settings no longer crash when its presets folder holds other files.

## 1.5.9

### New

- Multiline Generator rebuilt as a standalone engine: 2-3x faster, and more stable.
- Seeded randomness: repeat a generation exactly, or explore variants you can return to.
- Two new Multiline parameters: Metric Placement and Voice Cohesion.
- Diatonic transposition, alongside the chromatic one.
- Fixed-interval shortcuts: octave, fifth, third (diatonic) and semitone (chromatic).
- Longer / shorter duration on `⌘]` and `⌘[`.
- Transposition now reaches a single note inside a chord.
- Walk the score hierarchy from the keyboard: parent, first child, previous and next sibling.
- Double-dotted durations are available again.
- The first generator is preselected when a project opens.
- Macros menu reorganized; one-keystroke commands grouped under "Time savers".

### Improved

- The project structure panel refreshes what changed, instead of rebuilding the whole tree.
- macOS shortcuts moved off chords the system and its text fields already claim.
- Copy, cut and paste work in text fields again.
- Larger, consistent text in dialogs, editor panels and generator configuration.
- Keys no longer alter a focused control by accident.

### Fixed

- Playback hung when started on a note tied from an earlier one.
- Undo restored the wrong selection, or none at all.
- Rectangular selection behaved unintuitively once it crossed a measure.
- Macros ignored multiple selection, acting on one element only.
- Notes colliding on the same pitch behaved differently by route, and could crash unpredictably.
- Pitches were an octave off where an accidental crossed an octave boundary.
- Adding an element on another page left it unhighlighted, and did not turn the page.
- Turning pages stranded a selection border and dropped the highlight.
- The editor offered dots that cannot be written.
- A major overhaul of a significant portion of the codebase, correcting long-standing errors.
