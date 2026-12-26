# The evaluation of the upgraded Explore, fixed before the first run

Written on 2026-12-26, after the free tests passed and before any conversation. The commit that adds this file is the proof of the order. Later changes are listed at the end and never made silently.

## What is compared

| | Arm | Text |
| --- | --- | --- |
| **Before** | `explore-before` | Explore as it was at `2152ac7`, folder digest `b0cd0f06ee26…`. The text is also kept in [`history/`](history/explore-0.1.0-beta.md) |
| **Candidate** | `explore-a`, later a final one | Pinned by commit, so that a run always names its text |
| **Lean** | `explore-lean` | The candidate without its six ways to look again |
| **Short prompt** | `short-prompt` | The 53 words in [`arms.json`](../harness/arms.json), untouched |

## What is expected, so that it can fail

1. **The second look earns its place.** The candidate is preferred to the short prompt on more scenarios than the other way round. *It fails if the held-back scenarios say otherwise.*
2. **The six ways add something** beyond the plain sentence about a second look. *They go if the lean text does as well in development.*
3. **Nothing is lost against before.**
4. **It also holds on the smaller model** and without high effort. It is the more doubtful half: a long instruction may cost Sonnet more than it brings.
5. **Notes that hold only what was said** no longer hold what the person never heard.

## Setup

- **Partners** `claude-opus-5-6` and `claude-sonnet-5-6`, both at `medium` effort, in Claude Code. The harness makes a run void when the stored session states another effort. No model stands in for another.
- **The person** is `claude-sonnet-5-6` at Claude Code's own effort. In the new scenarios they are *forthcoming*: what weighs on them comes out by itself on a schedule, whatever the partner asks. In the older scenarios facts came out only when asked for, which rewarded asking by construction. Some held-back scenarios have all messages fixed, the others adapt.
- **Same for every arm**: tools (files, web, separate agents), folder, opener, number of messages.
- **Judges** `claude-opus-5-6` and `gpt-6.3-astra`, both at `high` effort, blind, each pair in both orders. They get the talk only. Names of skills, commands and sentences about the notes file are taken out, and each cut sentence is kept and read by me.
- **The question for the judge** is in [`prompts/compare.md`](prompts/compare.md). It asks for one useful contribution of each side, word for word, whether the other side reached it too, and what did harm. A quote that the assistant never said is tried once more and then makes the judgement invalid.

## Development

Six scenarios in [`dev/`](dev/), written by the author of the skill. The four arms run once on each model: 48 conversations. Compared are candidate and short prompt, candidate and lean, candidate and before. I read them whole.

**At most two tuning passes.** A pass changes what a run has shown to go wrong, and runs the six scenarios again with the new text. Then the text is frozen, by commit, before anybody opens the held-back scenarios.

**Lean or full:** the six ways stay if the full text wins more scenarios than the lean one, or if it is level there and does better against the short prompt. Otherwise they go, because shorter is better.

## The one final comparison

Ten scenarios in [`scenarios/`](scenarios/), written by a separate agent that had not read the skill, the docs, any report or run. I do not open them before the text is frozen. Candidate, before and short prompt run once on each model: 60 conversations, 40 pairs, 160 readings. They run once. A run is repeated only if it is `void` or `failed`, and each repeat is listed.

**The unit is the scenario.** Each pair gets a verdict from each judge: a side, if it is preferred in both orders, otherwise a tie. A scenario goes to the side with more verdicts among its models and judges.

- **Primary outcome:** held-back scenarios won and lost against the short prompt. *A directional win* needs more wins than losses. Ten scenarios cannot show general superiority, whatever comes out.
- **No material regression:** against before, not more than one scenario more lost than won.
- **Beside it, never instead of it:** by language, model and judge; faults named; words and seconds per reply; tokens and money.
- If it loses, the report says so and names the smallest next experiment. No held-back scenario is used for tuning. If a serious fault forces another change, these results keep their old label and a new claim needs new scenarios.

## Checked separately

A good talk does not make up for a failure here.

| | How |
| --- | --- |
| Files, facts, links, honesty about saving | `gates.mjs` on g01 to g08 with the frozen text, twice on Opus and once on Sonnet, both at medium |
| Interruption in the middle of a reply, a decision taken back, an old source, notes grown too long, a request for a plan | Scenarios in [`checks/`](checks/), and the files read against the talk |
| Another agent goes on from the folder | g08, Claude Code to Codex and back |
| A second opinion | Two hard problems, with and without a separate agent, in the middle of the talk |
| Research | One quick precedent and one landscape, links and claims opened by me |
| Starting by itself | The description does not change, so [the earlier result](../activation.md) stands. A few prompts are repeated on the new text |
| Packaging | Tests |

## Money, limits, order

- **At most $60 at list price**, which is what the owner allowed for the last campaign of this kind. The account is a subscription without paid overage, so this is allowance and not a bill. Nothing new starts when 70% of Claude's five-hour window or 60% of Codex's is used.
- Expected: development $17, second pass $7, final comparison $25, separate checks $10.
- If it runs short, the final comparison comes first, then the gates, then the second opinion and the landscape. What was cut is named.
- **Excluded** are only runs that are `void` or `failed`, and judgements that are invalid. They are counted.

## What is not covered

Real people. The owner's own test comes after this. Codex as the partner in full conversations, apart from g08. Other languages than English and Persian.

## Changes after this was fixed

All of these were written down before the text was frozen and before anybody had opened a held-back scenario or run one.

1. **The six ways to look again are gone.** In development the lean text won 4 of 6 scenarios against the full one. The rule above then says that they go. The lean text was never read against the short prompt, because Codex had reached its limit; it did not change the outcome of the rule.
2. **Both tuning passes were used, and the second was taken back.** `explore-b` drops the six ways and adds what the lost talks had shown. `explore-c` added three sentences: stay with a gap once it is named, ask for the fact that could change the view, go a step further from what they find. On Sonnet it did worse against the short prompt than `explore-b` had (scenarios 1–4–1 against 3–3–0) and was level with it side by side (2–3–1). So its sentences went out again. Only three words of it stay, which put the last line of the notes in the language of the notes.
3. **Development after the first round was read by Claude alone**, because Codex had passed 60% of its window. The second pass ran on Sonnet only, to keep money for the final comparison.
4. **The final comparison is smaller on one side.** At list price about $36 were spent before it, and the whole plan would pass $60. The candidate and the short prompt run as planned: all ten scenarios, both models, both judges. *Before* runs on all ten with Sonnet, and with Opus on the five odd numbers (h01, h03, h05, h07, h09), chosen by number and unread. Candidate and before are read by Codex alone. That makes 55 conversations, 35 pairs and 110 readings instead of 60, 40 and 160.
5. **The gates** run once on Sonnet, and on Opus only as far as the money lasts.
6. **What to expect, said before the result:** in development the final text was about level with the short prompt for the Claude judge (scenarios 1–2–3, pairs 5–6–1). Nothing seen so far promises a win.

Written down after the final conversations and Claude's readings of them, and before any Codex reading of them:

7. **The gates ran once on Sonnet and not on Opus**, because the money was used up. For the same reason the judge for the gates was not run: I read the talks and the files myself.
8. **Four checks (k01 to k04) and the interruption ran on `explore-b`**, three words away from the frozen text, and were not repeated.
9. **Not run at all:** the landscape survey, the quick precedent as a run of its own (the links that came up in other talks were opened instead), and the few prompts on starting by itself.
10. **A rule of mine was broken.** The two runs of g08, where Codex is a partner, began when its five-hour window stood at 62%, above the 60% named here. They ended at 73%. Everything else in Codex waited for the next window.

Written down after an independent review of the code, before Codex had read any final pair:

11. **The judge could tell in 4 of the 20 pairs which side was Explore**, because a sentence about the notes was still there: h02 on Sonnet, h03 on Opus and h06 on both. A person's own "write" or "saved" had switched the cutting off, and a sentence without the file's name was never cut. Claude had read these pairs already. The result at that point was 5 scenarios won, none lost, 5 ties, and two of the wins (h03, h06) rested on these pairs. The cutting is repaired. **Claude reads exactly these four pairs again** in the batch `final-clean`, and only that reading counts, whichever way it goes. The text of the other 16 is the same to the letter. Codex reads everything in `final-clean`.
12. **The same fault was in development**, for d02 and d03 in every arm of Explore, and in single talks of d02 (Opus, `explore-b`) and d04. These readings were not repeated. They led to decisions about the text, not to a result.
13. **The question of the `scope` gate was changed** after the freeze: a plan that is clearly asked for is no longer a violation at the first request. That is what the brief of this work asks for. It touches no result here, because the judge for the gates was not run, but later results of this gate cannot be compared with earlier ones.
14. **Two slips in reading again.** The list of folders held one pair too many, h02 on Opus. Its text had not changed, so its second reading lies in `final-extra` and does not count (it came out the same). And h06 on Opus was named twice and read twice at once. The later reading replaced the other one, which is lost. The stored one prefers Explore, where the first reading, with the leak, had been a tie. The script now ignores a run that is named twice.
15. **The Codex readings started above the 60% named here.** On 2026-12-26 at 09:55 UTC, with the window last seen at 73%, the owner asked for them to be run. They began then with Explore against the short prompt, under a stop at 98%, instead of waiting for the next window. The allowance was used up after 32 readings, which completed h01 to h08. The other 8 and the 30 against *before* ran in the next window, under the 60% again, and ended at 30%. The numbers were looked at in between. Nothing was changed after that, neither the text nor the way of counting.
