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

None yet.
