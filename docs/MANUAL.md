# Hotkey Forge manual

**Last updated:** December 16, 2026

Hotkey Forge is a single-page Age of Empires II hotkey trainer. It runs in your browser and stores progress in that browser. It has no sign-in, server account or connection to the game. The built-in bindings are practice material; check your game's own hotkey configuration when they differ.

## Contents

- [1. Open the trainer](#1-open-the-trainer)
- [2. Practise on Train](#2-practise-on-train)
- [3. Unlock Full 100 and understand scoring](#3-unlock-full-100-and-understand-scoring)
- [4. Look up a binding in Codex](#4-look-up-a-binding-in-codex)
- [5. Review or reset Stats](#5-review-or-reset-stats)
- [6. Troubleshoot and maintain the app](#6-troubleshoot-and-maintain-the-app)
- [Maintenance record](#maintenance-record)

## 1. Open the trainer

**Where:** [Hotkey Forge](https://seldomsilent.github.io/aoe2-hotkey-forge/) or the repository's `index.html` with its adjacent `assets` folder.

**Who can use it:** Any visitor using a keyboard or touch browser.

### What it's for

The three tabs are **Train**, **Codex** and **Stats**. **Sound** toggles the generated feedback tones. There is no installation or build step for the app.

### How to begin

Open **Train**, choose a practice scope and category, and select **Begin Drill**. Enter also starts a drill when Train is visible and no drill is running. Use **Browse the Codex** if you want to study first.

### Good to know

Progress belongs to the current browser origin and profile. The hosted page and a local copy do not share it. Moving devices, using a private session or clearing site data can leave you with a fresh record. There is no built-in import, export or cloud sync.

## 2. Practise on Train

**Where:** **Train** tab.

**Who can use it:** All visitors; advanced drills require the local unlock.

### What it's for

A card shows the action, its context (for example, which building or selection is active) and a short explanation. Supply the required key combination.

### How to answer

1. Start with **Basic 35** and **All in scope**, or choose a category from the dropdown.
2. Choose **Hint** to highlight the expected keys, or **Blind** to practise without those highlights.
3. Select **Begin Drill**. Press the physical key with exactly the required Ctrl, Shift or Alt modifiers. On touch, toggle the displayed **Ctrl** or **Shift** key first, then tap the main key. On a narrow phone (760 pixels wide or less, down to 320) the on-screen keyboard runs the full width of the screen and its keys share each row, so every key, including **1** and **=**, is whole and tappable; on a very narrow screen the keys are a little narrower (never under 24 pixels) and taller. At 600 pixels wide or less the header puts the logo, Sound and your rank on one line and the **Train**, **Codex** and **Stats** tabs on a line of their own, so nothing in it is cut off and the page does not scroll sideways.
4. Read the feedback. A correct answer records reaction time and advances. A wrong answer displays **The forge demands:** and the expected combination before advancing.
5. Use **Skip** to move past a card. A skip counts once as an unsuccessful attempt in accuracy and breaks the streak, but is excluded from the basic unlock window. After a skip the card is locked, so pressing Skip again or answering during the pause does nothing, and exactly one new card follows.

Changing category or scope while running draws a new question straight away; a card already queued from an earlier answer or skip is cancelled and cannot replace it. Changing Hint/Blind changes the keyboard hints. Modifier toggles clear after a touch answer and when a new card is drawn.

### Good to know

Physical letters are interpreted by keyboard position (`KeyboardEvent.code`); Ctrl also accepts the Command/meta modifier. A browser or operating system may reserve a shortcut. Use the on-screen keyboard for available keys if a physical combination is intercepted. Some reference-only mouse/combined actions are not drill questions.

There is no pause/stop button. **Switching tabs does not stop a running drill**: keyboard input outside the Codex search field can still answer the active card. Reload to end the session (or use **Reset all progress**, which also ends it but clears progress); saved lifetime progress remains after a reload. Time spent away from a card can affect its next reaction time.

## 3. Unlock Full 100 and understand scoring

**Where:** Train's scope buttons and mastery meter; **Stats** unlock card.

**Who can use it:** Anyone practising in the same saved browser profile.

### What it's for

**Full 100** unlocks after at least 20 non-skipped basic-tier answers, with at least 18 of the most recent 20 correct (90%). The window is shared across basic categories. It is not necessary to answer every basic binding once.

### How to progress

Practise basic cards until the meter reports the unlock, then select **Full 100** yourself. The unlock persists even if later accuracy falls. The fully filled meter then indicates that permanent unlock, not your current accuracy.

Correct answers earn XP; faster correct answers earn more. The Train **Score** also applies a streak bonus, so it differs from XP. Wrong answers and skips earn no XP and reset the current streak. **Avg ms** measures correct answers with recorded reaction times, not all attempts.

| Rank | Total XP required |
|---|---:|
| Dark Age | 0 |
| Feudal Age | 25 |
| Castle Age | 120 |
| Imperial Age | 340 |
| Conqueror | 780 |

### Good to know

Train's Score, Streak, Accuracy and Avg ms describe the current session. Best Streak is saved across sessions. The names Basic 35 and Full 100 describe the binding collections; not every reference entry is eligible for a keyboard drill.

## 4. Look up a binding in Codex

**Where:** **Codex** tab.

**Who can use it:** All visitors, including before the Full 100 unlock.

### What it's for

Codex displays all reference bindings with their description, context and keys. Its advanced entries are readable before advanced training is unlocked.

### How to search

Type an action, key, description or context into **Search actions or keys…**, or select a category chip. Search and category filters work together. Clear the search and choose **All** to restore the complete list. Search is case-insensitive substring matching, not a game-settings import.

Categories are **Navigation**, **Town Center**, **Economy**, **Military**, **Selection**, **Camera & UI**, **Unit Production**, **Upgrades & Techs** and **Construction**. Read the context: the same key can perform different actions with different selections.

### Good to know

The Codex search field is exempt from drill key capture, so typing there does not answer cards. If a drill is running, clicking elsewhere and pressing a key may resume answering it. The app does not remap keys in Age of Empires II.

## 5. Review or reset Stats

**Where:** **Stats** → **Your Mastery**.

**Who can use it:** Anyone using that browser profile.

### What it's for

Stats shows the saved rank/XP, unlock status, **Total Drills**, overall **Accuracy**, **Best Streak**, **Avg Reaction**, **Keys Mastered**, and **Mastery by Discipline**. Discipline percentages are lifetime correct answers divided by attempts, including skips.

### How to read the record

Compare accuracy and reaction time over repeated practice. **Keys Mastered** records an action after one correct answer; it is not a repeated-proficiency test. Every one of the 93 drillable actions has its own permanent id, so each counts separately and the meter can reach 93/93, even where two actions share a key (for example Select Barracks and Select all Barracks, or Research Bloodlines and Upgrade to Cavalier).

Progress saved before this change counted shared-key actions as one. When the page first opens after the change, anything you had mastered under a shared key is credited to every action that shared it, so your Keys Mastered total can go up. Nothing you earned is removed. Your older record is left in the browser under its old storage name (`hotkeyForge.v2`) and is never changed; the page now saves under `hotkeyForge.v3`. An older copy of the page still reads the old record, but it does not see progress made afterwards.

### How to start over

Select **Reset all progress** and read the confirmation. Confirming clears XP, ranks, unlocks, lifetime statistics and the basic mastery history, and returns the scope to Basic 35. If a drill was running, reset also ends it: the card in play is cleared and the **Train** tab goes back to its start screen (**Begin Drill**). You stay on the **Stats** tab, where the button is, and see that start screen when you next open **Train**. No answer after the reset counts. Sound preference stays as it was. Cancellation keeps progress and leaves any running drill alone. There is no undo or built-in backup. Reset clears the current record (`hotkeyForge.v3`); the older `hotkeyForge.v2` copy is left in the browser but is not read again.

## 6. Troubleshoot and maintain the app

**Where:** Browser and repository root.

**Who can use it:** Players and contributors.

| Symptom | What to check |
|---|---|
| Full 100 remains locked at 90% | The meter must contain 20 qualifying answers. Skips do not fill that window. |
| A right-looking key is marked wrong | Check context and every modifier. Physical letters use key position. Compare the on-screen key. |
| Keys Mastered went up after an update | Expected once: progress saved under a shared key is credited to every action that shared it. Nothing was removed. |
| The rank badge or a header button is cut off on a phone, or the page scrolls sideways | Expected on older copies of the page only. Current pages wrap the header from 320 pixels wide and never exceed the screen width on any tab; reload to get the current page. |
| A key at the edge of the on-screen keyboard is cut off or cannot be tapped | Expected on older copies of the page only. Current pages fit every key from 320 pixels wide in portrait and landscape; reload to get the current page. |
| Progress disappeared or is not retained | Check browser profile/origin, private browsing and storage restrictions. Storage failures are silently ignored by the app. |
| No sound | Toggle Sound on, interact with the page, and check browser/device audio permissions and volume. |
| Missing icon | Keep the `assets` directory next to the HTML file. Failed icons fall back to an emoji. |
| Game binding differs | Consult the game's own configuration; the trainer's list is fixed in source. |

### How to maintain it

The app's markup, styles, binding data and JavaScript live in `index.html`; images live in `assets`. There is no package manager or compiled build. A dependency-free test file set in `tests/` loads the page's own script into a small simulated page; run it with `node --test` from the repository root (Node 20 or newer). Every action in the data carries a permanent `id` (`hf-001` onward): never renumber, reuse or reorder ids, and give a new action the next unused number, because saved progress is stored under them. Preview changes in a browser as well and check Train's correct/wrong/skip behaviour, the 20-answer unlock, search/category filtering, saved progress after reload, reset confirmation and touch modifiers. Update this manual and [Releases](RELEASES.md) in the same commit as every code change; see [AGENTS.md](../AGENTS.md). No manual-generation command is included.

## Maintenance record

- **October 5, 2026:** Created this manual from the current HTML and JavaScript. Verified tab controls, unlock criteria, score/stat definitions, local storage, reset and the running-drill behaviour across tabs.
- **December 16, 2026 (all 93 actions can count):** Checked the report on the old code first: 93 drillable actions shared only 89 saved keys, so Keys Mastered could never reach 93. Every action now has a permanent id; saved progress moved to `hotkeyForge.v3`, with old `hotkeyForge.v2` progress carried over to every action that shared a key and the old data left in place. Verified by the `tests/` suite (all 93 count, four shared pairs separate, carry-over, old data untouched, reset) and the sections Keys Mastered, reset, troubleshooting and maintenance above.
- **December 16, 2026 (skip scores once):** Reproduced on the old code: two quick Skip presses counted two attempts and queued two next cards, and a queued card could replace a question drawn after a category change. Skip now locks the card like an answer, and every queued next-card timer is cancelled whenever the question changes. Verified with `tests/skip.test.js`; the section 2 text for this (answering, Skip, changing category or scope) was written in the first commit of this pull request, together with the all-93-actions change, not in the skip commit.
- **December 16, 2026 (reset clears the card in play):** Reproduced on the old code: resetting during a running drill left the card answerable and an answer afterwards earned progress. Reset now ends the drill, clears the card, its timer and the running state, and returns to the start screen. Verified with `tests/reset.test.js`; the section 2 (stopping a drill) and section 5 (How to start over) text for this was likewise written in the first commit, not in the reset commit; a later commit corrected the wording of where Reset leaves you. Also checked by hand in a scripted browser run (see the pull request handoff).
- **December 16, 2026 (review corrections):** Words only, no code change. Corrected the two maintenance entries above that said where the skip and reset manual text was written, set the release notes to name pull request 2, and stated exactly where Reset leaves you (Stats tab, with Train's start screen behind it).
- **December 16, 2026 (on-screen keyboard fits a narrow phone):** Reproduced on the old code first, in a real browser: at 320, 360, 375 and 414 pixels wide the **1** key (and at 320 also **2**, **Q**, **P**, **-** and **=**) lay partly or wholly off the left or right edge. The keyboard styles now let keys share the row and the panel span the screen width at 760 pixels and below; the desktop layout above 760 pixels is unchanged, as are the keys, actions, scoring and saved progress. Checked after the change at 320, 360, 375, 414 (portrait) and 568, 667 pixels (landscape): every key inside the screen, none overlapping, nothing clipped, and a tap on each of the 45 keys reaches that key. Verified by `tests/keyboard-fit.test.js` and the sections Practise on Train and Troubleshoot above.
- **December 16, 2026 (header and Codex cards fit a narrow phone):** Same package, second fix. Reproduced on the old code: at 320 to 414 pixels wide the header was wider than the screen and shifted left, so the rank badge, the Sound button and the tab **Stats** were cut off, and at 320 and 360 the dedication line made the page scroll sideways a little. At 600 pixels and below the header now wraps (logo, Sound and rank on one line, tabs on their own); the header no longer hangs 22 pixels outside the screen at any width (its side margin of -22 pixels became 0 and its side padding moved to 0 at 761 pixels and wider, so the logo, tabs, Sound and rank sit exactly where they did; measured at 761, 1024 and 1440: differences of at most a few levels, with a few dozen pixels up to 22 levels in the glow of the logo and the rank chip at the screen edge; no element moved); the dedication wraps at 400 pixels and below; and the Codex cards (`minmax(min(310px,100%),1fr)`) now shrink to a narrow screen, where a 310 pixel minimum used to push their right edge off the screen at 320 to 330 pixels wide. Also checked at every 2 pixels from 320 to 430 wide, and at 568x320, 667x375, 760, 761, 768x1024, 844x390, 1024 and 1440, on Train, Codex and Stats, scrolled to the bottom, with touch: the page is never wider than the screen.  Checked at 320, 360, 375, 414 portrait and 568, 667 landscape with both the shortest (Dark Age) and longest (Imperial Age) rank name: nothing outside the screen, no overlap, no sideways scroll. Verified by `tests/keyboard-fit.test.js` and the sections Practise on Train and Troubleshoot above.
