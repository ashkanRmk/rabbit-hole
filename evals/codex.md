# Codex: as a judge, as the partner, and starting by itself

The second half of the Codex work for #26 and #21. Started on 2026-12-25 with `gpt-6.3-astra` in Codex 0.179.0. The move between Claude Code and Codex is in [cross-agent.md](cross-agent.md).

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
