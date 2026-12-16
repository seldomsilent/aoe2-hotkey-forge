# Release notes

## December 16, 2026 — The on-screen keyboard and header fit a narrow phone

*For everyone who practises in Hotkey Forge on a phone. Pull request 4.*

On a narrow phone the on-screen keyboard was wider than the screen, so keys at the edges (the **1** key first, and at the narrowest widths **2**, **Q**, **P**, **-** and **=**) were cut off and could not be tapped. The keyboard now spans the screen width and its keys share each row, so every key is whole and tappable from 320 pixels wide, in portrait and landscape. Keys are slightly narrower than before on the narrowest phones (never under 24 pixels) and a little taller. The page header is fixed the same way: on a phone the rank badge, Sound button and the **Stats** tab were cut off, so the header now puts the logo, Sound and rank on one line and the tabs on a line below, and the page no longer scrolls sideways on any tab (the Codex cards now also shrink to a narrow screen, and on tablets and wide phones the page was also 22 pixels wider than the screen, which is gone). The header looks the same as before on larger screens. Nothing else changes: the keys, actions, scoring, saved progress and the layout on larger screens are the same.

## December 16, 2026 — Reset really resets a running drill

*For everyone who practises in Hotkey Forge. Pull request 2.*

Using Reset all progress while a drill was running used to leave the current card on screen and answerable, and answering it earned progress after the reset. Reset now ends the drill, clears the card and returns you to the start screen, and nothing answered afterwards counts. Cancelling the confirmation still leaves a running drill alone.

## December 16, 2026 — A skip counts once, and old timers can no longer replace your question

*For everyone who practises in Hotkey Forge. Pull request 2.*

Pressing Skip twice quickly used to count two attempts and queue two new cards, and changing the category right after an answer could let an older queued card replace the new question. Skip now counts once and locks the card, exactly one new card follows, and any card queued from an earlier question is cancelled whenever the question changes.

## December 16, 2026 — All 93 actions can now count toward Keys Mastered

*For everyone who practises in Hotkey Forge. Pull request 2.*

Four pairs of actions used to share one saved record, so the Keys Mastered figure could stop at 89 of 93 however well you played. Every action now has its own permanent id and counts on its own. Nothing you earned is lost: if you had mastered one action of a shared pair, both now show as mastered, so your total may go up by the number of pairs you had. Your old record stays in your browser untouched under its old storage name, and the page saves new progress under a new one, so an older copy of the page still finds what it wrote (but will not see newer progress).

## October 5, 2026 — Project manual

Added a source-based manual covering the project's current workflows, operation and limitations. Contributor instructions now require a manual update and dated release note in the same commit as every code change, including a maintenance record for changes that leave behaviour unchanged. Application behaviour is unchanged.
