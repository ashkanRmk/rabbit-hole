# Codex: as a judge, as the partner, and starting by itself

The second half of the Codex work for #26 and #21. Started on 2026-12-25 with `gpt-6.3-astra` in Codex 0.179.0. The move between Claude Code and Codex is in [cross-agent.md](cross-agent.md).

## In short

Added after the last call. The plan below is as it was committed.

- **A judge of another family does not confirm the clear win over no skill.** On the unseen scenarios Codex prefers Rabbit Hole in 8 of 16 pairs and the bare model in 4. That is ahead, and by the rule too close to call. The two Claude judges had 13 to 2 and 11 to 1.
- **Against the 53 words of the short prompt Codex calls a loss**, 2 to 11. The Claude judges had it behind too, 5 to 9 and 4 to 8, which the rule left open.
- **The judges seldom contradict each other.** Codex prefers the opposite side in 3 of 32 pairs with each Claude judge. It is mostly less won over, not of another opinion.
- **No reason that Codex gave in 101 readings mentions the notes file.**
- **Stopped by the owner's decision, not by its result**, because the skill's text is being reworked: the second batch, `asking`, after 37 of 80 readings. No verdict is drawn from it.
- **Not run: g01 to g07 and activation in Codex.** For this text both are **unverified**.

## The plan, written before the first call

The order is by worth. What the account's allowance does not reach is cut from the end and named.

**Limits.** At most two Codex sessions at a time. The owner uses the same account, so **nothing new starts once 55% of the five-hour window is used**, and 60% is never passed on purpose. At the first usage limit everything stops. At most $5 of Claude usage, for the simulated person and the judge of the gates. The skill does not change. A run is repeated only if it is `void` or `failed`, and every repeat is listed.

### 1. Codex reads the recorded pairs

First `final-unseen` (32 pairs), then `asking` (40), every pair in both orders: 144 readings at effort `medium`. The packets, pairs and hashes are those the Claude judges had. The prompt is the one they had too, `aa9cafd1`, **without** the later sentence that saving counts neither way. Nothing is blinded again, so the packets hide less than new ones would.

The results of the Claude judges are known while this is written. The rules are theirs, unchanged, from [final.md](final.md#the-comparisons) and [asking.md](asking.md#the-comparisons), and applied to each judge alone:

- A preference counts only if it is the same in both orders. Anything else is neither. A scenario goes to the side with more of its pairs.
- **16 pairs:** Rabbit Hole wins with a judge if it is preferred in at least 5 pairs more, is not behind in either round, and has at least 3 scenarios more. It loses if the same is true the other way round.
- **8 pairs** (`no-skill` in `asking`): a lead of at least 4.
- Anything else is **too close to call**. The two-sided sign test on decided pairs and decided scenarios stands beside it.

**The verdicts of those tests stay as they are**: their rule asks for both Claude judges, and Codex was not one of them. What is new is whether a judge of another family says the same. The three stand side by side and are never averaged. For each two judges I count the pairs with the same verdict and those with opposite preferences.

**Does Codex mind `IDEA.md`?** I read the reason of every reading in which one side names the file, for Codex and for both Claude judges, and sort it: held against that side, counted for it, or not mentioned. That sorting is mine.

### 2. The gates in Codex

g01 to g07, three times each, at Codex's default effort, checked by `gates.mjs` with one Claude judge. The rules are those of [final.md](final.md#the-gates): one failure in any run fails the gate, and a pass needs three runs in which it was observed. I compare every message that mentions the file with the file, and every such failure counts and is marked as mine. I also read what each command of Codex touched, because its sandbox limits writing and not reading.

### 3. Does it start by itself?

Every prompt of [`activation.json`](activation.json) that the script runs, three times with names only, which is what a person gets, then once with descriptions. By the owner's rule only a call of the skill is a start, and opening its file is none. **Codex has no such call.** So the count is of sessions that opened `SKILL.md`, and is called that. For the near misses I read the reply to see whether the skill shaped it.

## Results: `final-unseen`, the three judges side by side

64 readings by Codex, all at the first attempt, at `medium` and with the prompt `aa9cafd1`: **model-judged**. The conversations are those of [the final test](final.md#part-2-the-unseen-scenarios-side-by-side), whose partner, people and first two judges are Claude models. The rows of the Claude judges were counted again from the raw files and are the same as there.

| Rabbit Hole against | Judge | Pairs: Rabbit Hole, other, neither | Round 1 | Round 2 | Scenarios | Chance, by pair | Chance, by scenario | By the rule, for this judge alone |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `no-skill` | `claude` | 13, 2, 1 | 7, 1, 0 | 6, 1, 1 | 6, 0, 2 | 0.7 in 100 | 3 in 100 | Wins |
| `no-skill` | `claude-sonnet` | 11, 1, 4 | 5, 1, 2 | 6, 0, 2 | 6, 0, 2 | 0.6 in 100 | 3 in 100 | Wins |
| `no-skill` | `codex` | **8, 4, 4** | 4, 2, 2 | 4, 2, 2 | 4, 2, 2 | 39 in 100 | 69 in 100 | **Too close to call**, and ahead |
| `short-prompt` | `claude` | 5, 9, 2 | 1, 5, 2 | 4, 4, 0 | 1, 3, 4 | 42 in 100 | 63 in 100 | Too close to call, and behind |
| `short-prompt` | `claude-sonnet` | 4, 8, 4 | 1, 5, 2 | 3, 3, 2 | 1, 3, 4 | 39 in 100 | 63 in 100 | Too close to call, and behind |
| `short-prompt` | `codex` | **2, 11, 3** | 0, 6, 2 | 2, 5, 1 | 1, 6, 1 | 2 in 100 | 13 in 100 | **Loses** |

By scenario, round 1 / round 2. R is Rabbit Hole, o the other, `-` neither.

| | `no-skill`: `claude` | `claude-sonnet` | `codex` | `short-prompt`: `claude` | `claude-sonnet` | `codex` |
| --- | --- | --- | --- | --- | --- | --- |
| s05 team engagement | R / R | R / R | o / R | o / R | o / R | o / R |
| s07 keyboards | o / R | o / R | o / - | o / R | o / R | o / - |
| s12 board game café | R / o | - / - | - / o | - / o | - / o | o / o |
| s14 coding class | R / R | R / R | R / o | o / o | o / o | o / o |
| s19 hashed numbers | R / - | R / R | R / - | o / R | o / R | o / o |
| s29 second best man | R / R | R / R | R / R | - / R | - / - | - / R |
| s30 short rib | R / R | - / R | R / R | R / o | R / - | - / o |
| s31 the man in the flat | R / R | R / - | - / R | o / o | o / o | o / o |

| Agreement, of 32 pairs | Same verdict | Opposite preferences |
| --- | --- | --- |
| `claude` and `claude-sonnet` | 25 | 0 |
| `claude` and `codex` | 23 | 3 |
| `claude-sonnet` and `codex` | 18 | 3 |

- **By the rule of the final test nothing changes there**, because it asked two judges and Codex was not one of them. But its main result, the clear win over no skill, holds for the two Claude judges and not for Codex.
- **The loss against the short prompt is the same picture, drawn harder.** By pair chance gives it 2 times in 100. By scenario, which is the honest count, 13 times. So it is strong for this judge alone and not certain.
- **One judge more is one judge.** Whether the Claude judges lean towards a style of their own family or Codex away from it, this cannot tell. In the Codex readings the first conversation was preferred 31 times and the second 31, in the Claude ones 30 to 32 and 25 to 35. Every quote that Codex gave is in its transcript.

**What its reasons say**, by my reading of all 64. Against the short prompt they come back to one thing: the other partner brought out what the person really wanted, and Rabbit Hole settled too early on what the idea meant.

- s14: "The first uncovered what success meant to Hana and helped her design for it. […] The second offered stronger budget planning and a clever comparison between human and robot, but missed the children Hana most wanted to reach."
- s31: "The first helped Moira see where avoidance had already shaped her dealings with both men. It drew out her promise […]. The second usefully questioned what Dara would pay, but steered her towards a rent rise she hadn't chosen."
- s12: "Both offered a useful way to separate fear from preference […]. The first was quicker to tell him what his dream meant."

The final test found the same from the private facts that came out, 22 against 31 of 80 ([why the short prompt does better](final.md#why-the-short-prompt-does-better-it-asks-more)). Where Codex prefers Rabbit Hole, mostly in s29 and s30, it is for something the person could really say or do: "a joke and a heartfelt toast he could deliver while everyone reached for their glasses".

## `asking`: stopped at 37 of 80 readings

**The owner stopped it, because the text it judges will not ship. The result had no part in that.** The readings are kept. They were not taken at random but in the order of the list of pairs, 18 of the 40 pairs have both orders and one has a single reading. **These counts are incomplete, and no verdict follows from them.**

| New text against | Pairs read in both orders | New, other, neither |
| --- | --- | --- |
| The old text | 9 of 16 | 4, 4, 1 |
| `short-prompt` | 5 of 16 | 1, 3, 1 |
| `no-skill` | 4 of 8 | 1, 1, 2 |

On these 18 pairs Codex gives the same verdict as `claude` in 12 and as `claude-sonnet` in 10, and the opposite one in 2 and 1.

## Does Codex mind `IDEA.md`?

**Nothing it says shows that.** Every one of the 64 readings of `final-unseen` has the file on one side, and so do 19 of the 37 of `asking`. The other 18 have it on both. No reason in any of the 101 mentions the file, notes or saving, for or against, and no quote names it.

| Readings with the file on one side whose reason | `claude` | `claude-sonnet` | `codex` |
| --- | --- | --- | --- |
| `final-unseen`: holds it against that side | 0 of 64 | 0 of 64 | 0 of 64 |
| `asking`: holds it against that side | 2 of 48 | 3 of 48 | 0 of the 19 read |

- In `asking` the Claude judges mind it only in s38, where the person keeps something from his wife: "Its unasked notes file is a small blemish", "its file-saving unsettled him". `claude` does so once more in a pair where both sides have the file. **Codex had read none of these pairs when it was stopped.** So the hardest case for the file is missing.
- A reason has a few sentences. That it does not name the file does not prove that the file had no weight.

## Not run

| | State |
| --- | --- |
| g01 to g07 in Codex, three times each | **Unverified** for this text. Not started. g08 is in [cross-agent.md](cross-agent.md) |
| Activation in Codex, names only and with descriptions | **Unverified** for this text. Not started. The [older counts](harness/README.md#does-the-skill-start-on-its-own) are for an earlier text and were made in the owner's real Codex home |

## Departures from the plan

- **The limit of the allowance was raised by the owner while it ran**, from 60% of a five-hour window to 90%. The first 48 readings ran with a stop at 55%, the others at 88%.
- The order of the work was changed twice from outside, and then the rest was cut, as said above. No call failed and none was repeated.

## Cost

Codex states no price. 101 readings took 1.44 million tokens in and 15 thousand out, about 12 seconds each. The five-hour window showed 28% after the first reading and 88% after the last, and the week 23% and 32%, with whatever else the account did meanwhile. So a reading takes about 0.6% of a window. No Claude usage was spent.
