---
title: "Investigate the question before choosing the answer."
description: "Before explaining a failure or choosing an engineering change, separate what you observed, what you want to achieve, and what remains unknown. Gap Last helps you find the next useful check or a recommendation supported by the evidence."
order: 0
---

<section class="stage" data-demo="case=basement" aria-label="Gap Last overview">
<div class="slab known">
<h1><span class="half">Investigate the question</span> <span class="visually-hidden">before choosing the answer.</span></h1>
<p class="say">Before explaining a failure or choosing an engineering change, separate what you observed, what you want to achieve, and what remains unknown.</p>
<a class="cta" href="#four-lines-no-tool-required">Try the four-line exercise</a>
<div class="lines">
<label class="picker">Example <select data-pick="case"><option value="basement">A wet basement</option><option value="orders">Three wrong orders</option><option value="ci">A failed software test</option></select></label>
<div><p>What happened, as tightly as you can say it</p><p class="chalk" data-show="case=basement">The basement flooded twice this month, both times after heavy rain.</p><p class="chalk" data-show="case=orders" hidden>Three orders went out wrong on Saturday: two from the website, one by phone.</p><p class="chalk" data-show="case=ci" hidden>The same commit failed twice on CI, then passed. No code changed.</p></div>
<div><p>What the evidence rules out</p><p class="chalk" data-show="case=basement">A steady pipe leak. It would show on dry days too.</p><p class="chalk" data-show="case=orders" hidden>A fault in the website alone. The phone order was wrong too.</p><p class="chalk" data-show="case=ci" hidden>A change to the test source. Every run used the same commit.</p></div>
</div>
</div>
<div class="slab unknown">
<span class="half" aria-hidden="true">before choosing the answer.</span>
<p class="say">Gap Last helps you find the next useful check, or a recommendation the evidence supports. The space between what you know and what you’d like to say stays open.</p>
<div class="lines" aria-live="polite">
<div><p>The gap that is left, as a question</p><p class="chalk" data-show="case=basement">Where does the rainwater get in?</p><p class="chalk" data-show="case=orders" hidden>What did all three pass through after they were placed?</p><p class="chalk" data-show="case=ci" hidden>Why did unlink fail on two of three runs?</p></div>
<div><p>Is “who caused it?” even the right question yet?</p><p class="chalk" data-show="case=basement">Not yet. Watch the gutters in the next storm before blaming the roofer.</p><p class="chalk" data-show="case=orders" hidden>Not yet. Check the packing list before naming a person.</p><p class="chalk" data-show="case=ci" hidden>Not yet. Read the runner logs before naming a cause.</p></div>
</div>
</div>
</section>

No install is needed for the exercise, and the incident above is illustrative. Agent skills preserve the order. The CLI validates reconstruction files without calling a model.

[Investigating an incident? Use reconstruction.](/method) · [Planning a feature or refactor? Use the engineering pass.](/engineering)

## Two ways to use Gap Last

**Investigate what happened.** Reconstruct an incident from observations, rule out only what the evidence contradicts, and name the remaining question. The result may be a cause to test or a specific next check.

**Decide what to change.** Assess a proposed feature, integration, or refactor against its goal and the existing system. Compare alternatives and identify what would justify implementation. This produces a proportionate assessment, not a nine-section incident report. [See the engineering example](/engineering).

## A worked incident (illustrative)

Fictional weekend CLI, **desk-stamp**. Labeled example, not a scientific validation of the method.

**Observed**

- `pnpm test` failed twice on GitHub Actions `ubuntu-latest` at 09:14 and 09:31 on 8 September 2026.
- The same commit passed locally on Windows.
- The error was `EPERM: unlink dist/cli.js`.
- The third Actions run passed. No source change.

**Eliminated (only what the evidence rules out)**

- “The committed test source changed between the failing and passing runs.” The same commit was used locally and on all three Actions runs.

That does **not** eliminate a flaky test, an environment-sensitive test bug, or timing dependence. Passing once is not evidence that the test cannot be faulty. If nothing yet contradicts a story, write “none yet justified” rather than inventing an elimination.

**Remaining question**

- Why did unlink fail on two of three Actions runs for the same commit?

**Candidate hypothesis**

- A leftover `dist/` from a previous job on a reused runner. The directory existing before this compiler step does not yet tell us how it got there. Inspect the checkout, cache restore, earlier steps, and runner workspace history before choosing that explanation.

**What would distinguish it**

- The next failure’s Actions log showing `dist/` already present before `tsc`.

The hypothesis is not the established cause. It is a candidate that answers the named question. When the evidence is thin, the reconstruction may stop with observations, open questions, and no justified elimination or candidate.

## Four lines, no tool required

1. The ***what***, as tightly as you can say it. Mark how sure you are.
2. What the evidence rules out, or “nothing yet.”
3. The leftover gap, named as a question.
4. Whether ***how*** or “who caused it?” is even the right question yet.

Those four lines are the start. When you want the work to stay, fill the [nine-section reconstruction](/method). When you want an agent to keep that order, [install the skill in your agent](/run). The CLI in this repo checks a reconstruction file. It does not call a model.

[The Gap Last method](/method) · [Install in your agent](/run) · [Posts](/posts) · [GitHub](https://github.com/Catalyst-Forge-LLC/gap-last)

## What the pieces are for

| Piece | Job |
| --- | --- |
| Four-line exercise | A conversation or a sticky note. No install. |
| Nine-section file | The artifact you keep. Outline and a filled excerpt: [Method](/method) |
| Reconstruction skill (`gaplast`) | An agent follows the incident order. [Install in your agent](/run) |
| Engineering skill (`gaplast-engineering`) | Examine a feature, integration, or refactor before choosing an intervention. [Engineering](/engineering) |
| CLI | Validates or emits the file. No model call |
| [Working paper](/paper) | The longer argument. Not required to start |
| [Posts](/posts) | Langtang, Chesterton's Fence, and [Gap Last is not the last gap](/posts/2026-09-23-gap-last-is-not-the-last-gap) |

npm [`gaplast`](https://www.npmjs.com/package/gaplast) is a name hold (`0.0.0`, rechecked 10 September 2026). It does not contain this implementation. Do not `pnpm add gaplast` expecting the skill or the CLI.

The week that named this is a late-August 2026 flood off [Langtang Lirung](/posts/2026-08-31-langtang-the-bound-moved). You do not need that event to begin.

The name is [Gap Last, not Last Gap](/posts/2026-09-23-gap-last-is-not-the-last-gap). Naming a leftover question is not the same as knowing you have the last one. A later trace can move the question.

Chesterton's Fence says find out why the fence stands before you clear it away. Gap Last stands on [the other side of that fence](/posts/2026-09-04-the-other-side-of-chestertons-fence): name the gap before you build one. Both refuse a cause written down ahead of the question.

Built by [Catalyst Forge LLC](https://catalystforge.com/tools/). MIT.

<script src="/demo.js" defer></script>
<script src="/lines.js" defer></script>
