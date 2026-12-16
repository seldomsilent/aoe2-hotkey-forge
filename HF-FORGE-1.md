# HF-FORGE-1: every action can be mastered, a skip counts once, and a reset really resets

Repository: seldomsilent/aoe2-hotkey-forge. Base branch: `integration/bugs-16dec` (= the default branch at b7130414). Working branch: `swarm/hf-forge-1`. Open a DRAFT pull request against `integration/bugs-16dec` after your first commit, titled "HF-FORGE-1: all 93 actions can count, a skip scores once, and reset clears the card in play".

## Why
A review of every repository on 16 December 2026 reported this. Unlike the larger apps, nobody has checked these findings against the code yet: YOU do that first. The report's own text is at the end of this brief, verbatim. The finding numbers (B33, B34 and B35) are the report's.

## The Brain's rulings (these are decided; where the checker's text below says "decision for the Director" on the same point, this section wins)
0. VERIFY FIRST. For each finding, write the test that shows it on today's code before you change anything. If a finding does not reproduce, do not fix it: say so in the handoff with what you ran, and carry on with the others.
1. B33: every drillable action gets its own permanent id that does not depend on its key binding or its name, so no two actions share saved progress and all of them can count.
2. B33, people's saved progress: nothing a person earned disappears. Progress saved under an old key carries over to EVERY action that shared that key (so a person who had mastered a shared pair sees both as mastered, and their total can go up by the pairs they had). The old saved data is left in place under its old storage name and the new data is written under a new one, so an older copy of the page still finds what it wrote. Say this in the release note in plain words.
3. B34: a skip is locked like a normal answer: one skip scores once, the card cannot be answered afterwards, and exactly one next card is scheduled. Whenever the question changes (a skip, an answer, a category change, a reset), every pending timer that belongs to the old question is cancelled or made harmless, so a late timer can never replace a new question.
4. B35: Reset clears the card in play, its timer and the running state, and returns to the start screen. Nothing answered after a reset can earn progress for the card that was showing before it.
5. Nothing else about the trainer changes: the actions, their keys, the categories, search, touch practice, the look.
6. No dependency, no package file, no build step: this stays one static page.

## What to build
- `index.html`, with the three fixes in separate commits.
- Tests without any dependency: a file run with `node --test` that loads the page's own script into a small simulated page (storage, timers, the few elements the logic touches) and shows each finding on today's code and its fix: all 93 actions can count and the four shared pairs no longer collide; old saved progress carries over as ruled and the old data is still there; two quick skips score once and schedule one card; a category change before a timer fires keeps the new question; a reset during an advanced card leaves nothing playable. If a simulated page proves impractical for one case, say so plainly and show that case with a scripted browser run in the handoff instead (a browser is installed in your container; add nothing to the repository for it).
- `docs/MANUAL.md` (the affected tasks, troubleshooting and reference entries, the maintenance record, the Last updated line) and a dated entry in `docs/RELEASES.md`, in the same commits as the code, as this repository's `AGENTS.md` requires.
- In the handoff: what you checked by hand of keyboard practice, touch practice, local progress, search and reset.

## Not in this package
- New actions, new keys, new features, restyling.
- Publishing: the page is published from the default branch by the repository's own set-up; you never merge.


## Rules
- Read the repository's `AGENTS.md` / `CLAUDE.md` first and follow every rule there (the Next.js version notes where they apply, audiences on routes, literal refusals, additive migrations, the SSHL Manual Standard: affected chapters, Appendices A and B, the Last updated line, a dated plain-English entry in `docs/RELEASES.md` naming who it is for and the pull request, What's new where the repository has it, `npm run manual`, `npm test`).
- The line numbers below are at the commit named; re-read the code before you change it. If the code, the manual and this brief disagree, stop that point and tell the Brain.
- Every fix comes with a test that fails on today's code for the reason given and passes after. Never skip, weaken or delete a test to get green; when an existing test pins the wrong behaviour, change it and say so in the handoff.
- No secret, key, token, real host name, real person's name, employee id, phone number or email anywhere; tests use plainly invented values (never a string shaped like a real key).
- No new dependency, no change to who can see or do something, no deleting or rewriting of stored records, and no change to anything outside this repository, unless this brief says so. If you think one is needed, stop that point and ask.
- Checks before every handoff: the type check, lint, the whole test suite, the manual build with a clean tree afterwards, and the production build. Give the counts. A skipped check is never a pass.
- Small commits; never rebase, amend a pushed commit or force-push. Open a DRAFT pull request against the base branch after your first coherent commit. ONE handoff comment beginning `<!-- codex-review-loop:HEAD_SHA -->`, then message the Brain with the SHA. Every GitHub comment ends with the attribution footer. No model names anywhere. `gh api` REST only (GraphQL and `gh pr` are refused here).
- If a secret scanner, a safety check or a waiver list stops you, stop and tell the Brain; never work around it.

Your Brain session id is session_01X9rdPV6KJqjzJ2fb6GyZSU.

---

# The report (line numbers at b7130414)

## The report's text (NOT yet checked against the code)

### 11 · AoE2 Hotkey Forge

[aoe2-hotkey-forge · b7130414](https://github.com/seldomsilent/aoe2-hotkey-forge/tree/b7130414574453b15cfa9bb4da5e81d8f6071320) · main · [GitHub Actions](https://github.com/seldomsilent/aoe2-hotkey-forge/actions/runs/37374133608)

I ran the inline training logic with a simulated page, storage and timers. GitHub Pages built successfully. No physical keyboard or touch device was used.

**B33 · Medium · Full mastery is unreachable**  
*Reproduced.* The 93 drillable actions have only 89 unique saved keys. Four pairs collide, including Select Barracks and Select all Barracks. Even adding modifiers would still merge Bloodlines and Cavalier.  
**Next step** — Give every action its own permanent ID and migrate existing mastery conservatively. Test that all 93 can count.  
[`index.html:466–471`](https://github.com/seldomsilent/aoe2-hotkey-forge/blob/b7130414574453b15cfa9bb4da5e81d8f6071320/index.html#L466-L471) · [`index.html:669`](https://github.com/seldomsilent/aoe2-hotkey-forge/blob/b7130414574453b15cfa9bb4da5e81d8f6071320/index.html#L669) · [`index.html:845–846`](https://github.com/seldomsilent/aoe2-hotkey-forge/blob/b7130414574453b15cfa9bb4da5e81d8f6071320/index.html#L845-L846)

**B34 · Medium · One skipped card can score several attempts**  
*Reproduced.* Two quick skips counted twice, left the question answerable and scheduled two next cards. Changing category before a timer fires can also replace a new question.  
**Next step** — Lock skipping like a normal answer and cancel or invalidate pending timers whenever the question changes.  
[`index.html:598–607`](https://github.com/seldomsilent/aoe2-hotkey-forge/blob/b7130414574453b15cfa9bb4da5e81d8f6071320/index.html#L598-L607) · [`index.html:622–648`](https://github.com/seldomsilent/aoe2-hotkey-forge/blob/b7130414574453b15cfa9bb4da5e81d8f6071320/index.html#L622-L648)

**B35 · Low · A reset leaves the old advanced card playable**  
*Reproduced.* Resetting during an advanced question locked the full set but left the advanced question active. Answering it still earned progress after reset.  
**Next step** — Clear the active question, timer and running state. Return to the start screen or draw a fresh basic question.  
[`index.html:614–626`](https://github.com/seldomsilent/aoe2-hotkey-forge/blob/b7130414574453b15cfa9bb4da5e81d8f6071320/index.html#L614-L626) · [`index.html:870–877`](https://github.com/seldomsilent/aoe2-hotkey-forge/blob/b7130414574453b15cfa9bb4da5e81d8f6071320/index.html#L870-L877)
