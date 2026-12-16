# HF-KEYS-1: the on-screen keyboard fits a narrow phone

Repository: seldomsilent/aoe2-hotkey-forge. Base branch: `integration/bugs-16dec` (the holding branch for the 16 December fixes, at bfdc320; it is NOT the default branch). Working branch: `swarm/hf-keys-1`. Open a DRAFT pull request against `integration/bugs-16dec` after your first commit, titled "HF-KEYS-1: the on-screen keyboard fits a narrow phone".

## Why
The independent reviewer of HF-FORGE-1 (pull request 2) noticed in a real browser that on a narrow phone the "1" key of the on-screen keyboard is cut off at the left edge. It is the same on the published page; nobody reported it. Touch practice is how a phone user plays, so a key that cannot be seen or tapped matters.

## The Brain's rulings (these are decided)
0. VERIFY FIRST in the installed browser at 320, 360, 375 and 414 pixels wide, portrait: record which keys are cut off or overlap on the base, with screenshots you look at yourself (add nothing to the repository for this).
1. At every width from 320 pixels up, in portrait and in landscape, every key of the on-screen keyboard is wholly inside the screen, none overlaps another, and the page never scrolls sideways.
2. Every key stays tappable: no key narrower than 24 pixels at 320 wide, and at 375 wide and above no key gets smaller than it is today. Labels stay readable (nothing clipped inside a key).
3. Nothing else changes: the actions, the keys, scoring, saved progress, the desktop layout at 761 pixels and wider.
4. No dependency, no package file, no build step: this stays one static page.

## What to build
- `index.html`: the styles (and only if needed the markup) of the on-screen keyboard.
- A test without any dependency that guards the fix as far as a test without a browser can (for example that the narrow-screen rules exist and the keyboard's row cannot be wider than its container); say plainly in the handoff what only the browser run proves.
- In the handoff: the widths you checked in the browser, by tap, before and after, and what you checked by hand of keyboard practice, touch practice, local progress, search and reset.
- `docs/MANUAL.md` (troubleshooting or the touch practice task if it mentions the layout, the maintenance record, the Last updated line) and a dated entry in `docs/RELEASES.md`, in the same commit as the code, as this repository's `AGENTS.md` requires.

## Not in this package
- New keys, new actions, restyling beyond what the fit needs.
- Publishing: you never merge.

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

# Detail (the Brain's own reading at bfdc320; re-read the code before you change it)

- `index.html` about line 212 (`@media(max-width:760px)`), about line 755 (the keyboard visualizer styles) and about line 799 (the physical keyboard).
