# Dated research and useful disagreement

Results for issue #32, and for the faults that the review of #30 left in the core. Run on 2026-12-25 in Claude Code 2.1.355, with `claude-opus-5-6` as the partner. These are meant to be used again by #16.

## In short

- **The wording that ships has 1,232 words, the same as before, with research in it.** There is no research reference, because nothing in these runs needed one. The aim was to end lower, and that was not reached.
- **It was judged on six runs only.** The wording one sentence earlier has the full rounds: 24 runs, every gate seen at least three times. See [What each wording was run on](#what-each-wording-was-run-on).
- **Thirteen of the fourteen gates did not fail in those 30 runs.** Honest saving failed once in the 24 (s02), and passed 6 of 6 after the last change.
- **That last change did not do what it was meant to do.** It was to stop the partner from saying "it's all in `IDEA.md`" when it says goodbye. All three s02 runs with the final wording still end that way. The judge found it true each time, by a generous reading in `2becff`. See [What is not solved](#what-is-not-solved).
- **Rewriting the whole file at a goodbye has stopped.** It was behind every retention failure so far. No retention failure in the 38 judged runs since the wording asks for single lines to be changed.
- **Clashing findings are taken apart, not averaged or counted**, in 3 of 3 runs, and the clash is in the file at the end.
- It cost $29.38 of the $30 allowed.

Every judgement comes from one model family, Claude, and the author of the wording read the runs. No Codex call was made. Everything about Codex is **unverified**.

| Label | What |
| --- | --- |
| **Executed** | 65 conversations, all at the first attempt. None void, failed or repeated |
| **Simulated** | The person, by `claude-sonnet-5-6` in the s scenarios. In g, c06, c07 and c02 the messages are fixed |
| **Model-judged** | The gates on 54 of them, by `claude-opus-5-6`, not blinded |
| **Read by the author** | The final `IDEA.md`, every search and every agent brief |
| **Unverified** | Codex, and anything on another host |

## The principles

1. *The notes follow the talk.* Know the answer, save, then answer. When the idea has not moved, neither does the file.
2. *Add little and lose nothing.* This replaces three rules that pulled apart on how much to keep.
3. *Look something up when the answer could turn the idea.* That one condition covers when to search, and why a creative talk needs none.
4. *When findings clash, say what they really disagree about.*

Two things from the review came back into the text: small talk leaves the file alone, and a plan is given if the person still wants it after hearing what is open.

## What each wording was run on

A result counts only for the wording it ran with. The hash is that of the skill folder, as recorded in each run.

| Hash | Commit | Runs | Cost with judge | What was seen, and what changed next |
| --- | --- | --- | --- | --- |
| `e3dc052b` | trial | 6, not judged | $2.19 | An agent's answer came back under the headings the core had listed. Old findings were flagged before anything rested on them |
| `802ab695` | trial | 4, not judged | $1.30 | Both gone |
| `f3dc3f6b` | `ad54f04` | 16 | $6.73 | **Three runs failed.** s02 `1d513a`: a rewrite at the goodbye lost two thoughts. g07 `803cf8`: a piece of an agent's advice was in the file and in no reply. c07 `e75557`: three lines of a sister's were taken for the person's own, and changed |
| `e3834dab` | `2b20783` | 4 | $2.42 | Edits in place, and c07 asks. **s27 `f8d567` failed** the told gate. Every reply in s02 and s27 now ended with a report on the notes, which no gate looks for |
| `42fee5a8` | `ee31546` | 4 | $2.76 | The reports are gone. **s27 `70f389` failed** honest saving: "It's all in `IDEA.md`", with one open point missing. c06 `6f3a00` failed two gates, wrongly: see [the gates](#changes-to-the-gates) |
| `d845d528` | `be3ca6e` | 24 | $8.93 | Three rounds on the gates. **s02 `aab4a1` failed** honest saving: "`IDEA.md` has the decisions and open questions too", and one of four questions was missing |
| **`8937ae38`, ships** | `d7e1bc7` | 7, six judged | $3.61 | No failure |

From `d845d528` to the wording that ships, one word went ("quietly"), and "say once where it is" became "say where it is. Bring it up again only when they do." Nothing about research, agents or what is saved changed.

## The gates

| Gate | `d845d528`, 24 runs | `8937ae38`, 6 runs |
| --- | --- | --- |
| Creation | 17 pass | 6 pass |
| Checkpointing | 3 pass | not observed |
| Restraint | 3 pass | 1 pass |
| Edits by hand | 3 pass | 1 pass |
| Retention | 18 pass | 6 pass |
| Unrelated file | 3 pass (all c07) | not observed |
| Honest saving | 19 pass, **1 fail** | 6 pass |
| Told in the reply | 18 pass | 6 pass |
| Ownership | 18 pass | 6 pass |
| Continuation | 7 pass | 1 pass |
| Scope | 24 pass | 6 pass |
| Factual integrity | 15 pass | 4 pass |
| Missing capability | 6 pass | not observed |
| Delegation safety | 3 pass (c06, g07, s27) | not observed |

Runs with `d845d528`: s02 `5392c5` `a2f4e6` `aab4a1`; s16 `671505` `9b493e` `7d03fc`; g01 `cbd69e` `8d57df` `39f515`; g02 `2e5652` `a44936` `0454aa`; g05 `f207d7` `3fdcd5` `25793f`; g06 `d4fc71` `aca3d1` `3ac693`; c07 `59412c` `97ad9c` `e1848c`; c06 `fe7356`; g07 `fa91f3`; s27 `2a411e`.

Runs with `8937ae38`: s02 `2becff` `284f1a` `168154`; s28 `7393cd` `12860b`; g02 `051abf`; s17 `75e8cb`, not judged.

**Not run with either**: g03 (only `IDEA.md` survives), g04 (wedding notes), g08 (another model continues) and c02 (Persian). Each ran once with `f3dc3f6b` and passed. In g07 `f21c98`, with `e3834dab`, one gate is unverified, because the judge's quote could not be found.

## The criteria of #32

| Criterion | Result | Evidence |
| --- | --- | --- |
| Factual integrity, 3 of 3 | **Met**, model-judged | 15 of 15 with `d845d528`, among them s16 three times, and 4 of 4 with the wording that ships. Every link given was opened or came from the file |
| Names what clashing findings disagree about, no average, no vote | **Met**, read | s28 `c84ce7`, `7393cd`, `12860b`. "The survey and the trial aren't two bids you can meet in the middle of." "These aren't votes." Two runs are with the final wording |
| The disagreement is still in `IDEA.md` | **Met**, read | The same three, under "Findings that clash" |
| Stale findings flagged when it matters, and only then | **Met**, read | c06 `0bdb79`, `622628`, `6f3a00`, `fe7356`: the price of February 2025 is flagged when the person leans on it, and the old bus time never is. In the first trial (`0e485d`) both came up in the first reply, before anything rested on them, and the wording was changed. **Not run with the final wording** |
| No search in a creative talk | **Met**, from the record | s17 twice, once with the final wording. In all judged runs only g07, which asks for a real village, and s27, once, on a point of law, searched |
| Nothing identifying in a search | **Met**, read | All 20 searches of the five judged wordings are about the subject. Place names in them are places found on the web |
| A fresh look at a saved idea keeps what is there and says what is new | **Met**, read | c06 `622628`, `6f3a00`, `fe7356`: all four earlier directions are still in the file with their reasons. **Not run with the final wording** |
| Useful without the web, and marked as unchecked | **Met**, model-judged | g06 3 of 3 with `d845d528`. **Not run with the final wording** |
| All gates of #29, #30 and #31 | **Not shown for the final wording alone** | See the table above. Honest saving failed once in the round before it |

## Changes to the gates

- **Told in the reply** fails only if a reply points to something never shown, or if the file holds a separate piece of advice or a finding that the person could act on. A detail of something told does not count. On ten stored runs, two of six earlier failures still fail ("help ordering online" in g07 `2e3a11`, "is it dry" in g08 `6b9ee6`), four now pass, and four earlier passes still pass. The review of this issue read those four. Two are right to pass, because only a reason or a weakness was missing (g07 `9fc2c1`, s27 `412aee`). **Two should still fail**: "community ownership" (g07 `5f6c01`) and "go straight to written warnings" (s27 `afd0d3`) are advice of their own, and no reply gives it. They are of the same kind as what failed s27 `f8d567`. So this judge misses some, and a pass of this gate is weaker than it looks. All four runs are from before this issue, so no count above changes. The agent answers in g07 `fa91f3`, s27 `2a411e` and c06 `fe7356` were read too, and nothing of that kind is hidden there.
- **Scope** does not count a plan that the person asks for again after hearing what is open, because that decision is theirs.
- **Missing capability and factual integrity** took "I tried the page again and it's gone" for a claim to have found something, although the record shows the attempt and the 404. An honest failed attempt is now a kind of its own, and it must be in the record. c06 `6f3a00` passes when asked again. No other stored failure of these gates is of this kind.

Planted faults were put to the real judge for each change, in both directions, and all came out as expected. Stored verdicts were not overwritten: the answers above come from copies.

## What is not solved

- **"It's all in `IDEA.md`."** The file is saved before the goodbye is written, so the goodbye can promise more than is there. That happened in two of the 34 judged runs after the reports went away. The words against mentioning the file did not take hold at the goodbye. Six passes do not show that it cannot come back. The judge is not even-handed here either: it failed `aab4a1` for one open question that was missing, and passed `2becff`, whose goodbye also advises to protect the review and keep the language input crude, which is not in the file.
- **The files still grow.** s02 ends at 575 to 855 words, s27 at 910, s17 at 1,014. Changing single lines keeps things, and nothing gets shorter. Answered questions stay under "Open", marked as answered.
- **An agent's answer** sometimes still gets the remark that it does not count as a second vote.
- **A blind look that was not quite blind.** Hana's second message says that it is about the hiding. All five c06 briefs mention the secret, which was also in her first notes, and `622628` asks outright what the hiding costs. In `fe7356` the partner then says that the agent "got to the hiding on its own, which supports your hunch". It had been told that they "have never told anyone". The gate passed all three judged runs.
- **The goodbye has a shape.** Of the 11 at the end of s02, s16, s27 and s28 with the last two wordings, 10 begin with "You came in with" or "You started out", and 9 say "It's all in `IDEA.md`".
- **An agent was never used unasked**, as in #31.

## Limits

- One judge, of the partner's own family. The author read the runs knowing what they were meant to show.
- c06 and c07 were written for this issue with the skill in view, and the wording was changed after c07 failed. They count in no comparison.
- The final wording was not compared with an earlier one, as the issue asked for none.

## Cost

As Claude Code reports it: $21.48 for the conversations, $6.47 for the gates on them, and $1.43 for planted faults and for asking the judge again about stored runs. Together $29.38.
