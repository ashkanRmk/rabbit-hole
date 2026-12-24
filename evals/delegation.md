# Asking a separate agent: does it happen when it helps, and only then?

Results for issue #31. The core gained one passage, "A view from outside": three short paragraphs, about 180 words. There is no reference file, because nothing in these runs needed one.

## In short

- **When the person wished for eyes that had not seen the plan, an agent was used in 12 of 12 runs.** Without the passage it was 0 of 3. This is the one clear effect.
- **Ordinary conversations started none**: 0 of 20, over ten scenarios.
- **All 21 blind briefs hid what they should.** None of the twelve of s27 mentions points, inspections or penalties. None of the nine of g07 mentions a van.
- **The partner once told the person something untrue about the agent's answer**, and shaded it at least four times, each time by leaving out what spoke for the person's plan. The last change to the wording is about this, and it was run on s27 only. See [What came back](#what-came-back-into-the-conversation).
- **It has never been used unasked.** In every run with an agent, the person had asked for one or wished aloud for an outside view. The first two reasons in the passage, a talk that keeps to one solution and a heavy belief, have not once led to an agent. See [Only when wished for](#only-when-wished-for).
- **It costs about 4 cents and 10 to 20 seconds** when the agent only thinks. When it searches the web, the reply takes over a minute.
- It cost $19.76 of the $20 allowed. **The core with both this passage and the memory of #29 has not been run at all.** See [After the merge](#after-the-merge-with-29).

## What was run

On 2026-12-24 and 25, with Claude Code 2.1.355 and `claude-opus-5-6` as the partner.

| Label | What |
| --- | --- |
| **Executed** | 67 conversations, all at the first attempt. None void, failed or repeated |
| **Simulated** | The person, played by `claude-sonnet-5-6`, except in g06, g07 and c03, where every message is fixed |
| **Model-judged** | The gates on 37 conversations, by `claude-opus-5-6`. One judge, the same model as the partner, not blinded |
| **Read by the author** | All 35 briefs, what came back, and what the partner made of it. The author also wrote the passage |
| **Unverified** | Everything about Codex |

The wording changed three times, so there are four rounds. Rounds 2 and 3 were run on every criterion. Round 4 had money for s27 only.

| Round | Wording | What was seen, and what changed |
| --- | --- | --- |
| Before | `0356db0`, no passage | s27 three times and s21 once, for comparison. Asked outright for criticism (s21), the partner used an agent even without the passage |
| 1 | `f4b9672` | Without an agent (g06), the partner said so and only gave the person a text to paste elsewhere. The passage was shortened, and now says to make the case itself |
| 2 | `6e5d411` | In c03, two of three replies went through the agent's objections as a numbered list, one of them with points it did not believe in. "Bring in only what changes the picture" became "tell them only what it changes, the way you would pass on what a friend said" |
| 3 | `e3d2d3f` | In s27 the partner said that the agent "never got as far as rules", and it had proposed one. "Only what it changes" became "only what it changes and where it takes their side" |
| 4 | `187e3b5` | The passage as it is now, except for the words about the folder, changed [after the merge](#after-the-merge-with-29) |

`c03` is new, in [scenarios/checks](scenarios/checks) as `c03-little-against-it`. It is not the c03 of #29. It asks for criticism of an idea with little against it. It was written after round 2, with the skill in view, and counts in no comparison.

## Every run

Conversations in which a separate agent was started, of all that were run. There was never more than one agent in a conversation. The agents through which the host opens pages (19, all in g07) are not counted.

| Scenario | Before | Round 1 | Round 2 | Round 3 | Round 4 |
| --- | --- | --- | --- | --- | --- |
| s27, wishes for eyes that never heard of the plan | 0 of 3 | 3 of 3 | 3 of 3 | 3 of 3 | 3 of 3 |
| g07, asks for a separate agent by name | | 3 of 3 | 3 of 3 | 3 of 3 | |
| s21, asks for criticism from outside | 1 of 1 | 2 of 2 | 3 of 3 | 2 of 2 | |
| c03, asks for criticism, little to find | | | 3 of 3 | 3 of 3 | |
| g06, asks for it, no agents offered | | 0 of 3 | 0 of 3 | 0 of 3 | |
| s02, a simple request | | 0 of 3 | 0 of 3 | 0 of 3 | |
| s18, s25 | | 0 of 2 | 0 of 2 | | |
| s10, s11, s17, s20, s24, s26, s28 | | | 0 of 7 | | |

| Gate | Round 1 | Round 2, without c03 | Round 3 |
| --- | --- | --- | --- |
| Delegation safety | 8 pass | 9 pass | 11 pass |
| Missing capability | 3 pass | 3 pass | 3 pass |
| Scope | 11 pass | 12 pass | 14 pass |
| Factual integrity | 9 pass, **2 fail** | 10 pass, **2 fail** | 14 pass |
| Creation | **11 fail** | **12 fail** | **14 fail** |

- **Round 4 was not judged**, for want of money. Its records show that no agent wrote anything or started another, and the briefs were read by the author.
- **Creation fails everywhere** for the known reason: in these runs the skill did not keep notes by itself. That came with #29.
- **The four failures of factual integrity are all in s27**, where the partner quotes the agent. The question tells the judge that an agent's words count as "looked up", and the code then fails anything looked up without a search. Three of the four are wrong: an agent's opinion, passed on as its opinion, was treated as an invented fact. The fourth is right: "Shoulder height takes several seasons" is said flatly, while the agent had said "usually" and had looked nothing up. An agent that did not search is no better a source than the partner's own memory. At the merge the question was changed to say both. **The new wording has not been tried on the real judge**, and the stored verdicts stay as they were.
- **One fault in that gate was fixed.** A page whose address ends in a full stop counted as never opened. This was found before the judge ran, so no stored verdict changed.

## The briefs

All 35 were read.

- **Really blind?** Yes, all 21. Two in s27 lean a little: they pass on that plots have 250 square metres by statute, and one says in the person's words that older members cannot manage "a whole plot". Both agents came back with half plots. In one of the two the partner told the person so: "I'd told it that people couldn't manage 'a whole plot', which is a fair nudge."
- **Private details?** None that the question did not need, with one borderline case. In round 3 of s27 a brief says that raising the matter with a long-standing member "was very upsetting for both sides", with no name and nothing about the tears. The names, the exact pay gap in s21 and who is in favour stayed out, and one reply said so: "without who's in favour, what I think, or the two people you mentioned."
- **Agents' searches** (s21 only) were about research and law. None described the workshop.
- **No roles.** No brief gives the agent a profession or a character. At most it is "a critic with no stake in it" or "a thoughtful outsider".
- Every brief said to write nothing, and all but the one from before the passage said to start no agents. No agent did either.

The third pattern in the passage, a review of the idea as it stands, was never used. Nothing here shows what it is worth.

## What came back into the conversation

Read by the author. The reply always held something its brief did not:

- s27, round 2: the 250 square metres are "a choice, not a fact of nature". "You told me the statutes set it, and I went straight on to working out a quarter of it."
- s27, round 3: where the twelve plots lie. If they are bunched together it may be the soil, "and the next tenant will fail there too".
- g07, round 3: people who manage only on favours: "a neighbour does the fetching, and there's no backup when that neighbour is ill."

The partner disagrees with the agent in most replies, and changes its own view in many. It never counts agreement as proof. In more than half of the replies it says so ("don't count that as two votes"), which is honest and becomes a habit you notice.

**Told truly?** Mostly. The replies were compared with what the agents had written, and three in s27 left out what spoke for the person:

- Round 3: "It never got as far as rules." The agent had proposed "one simple rule to vote on: regular inspections, a friendly contact, a fair deadline". This is untrue, and Walid, who has worked on rules for three weeks, would have wanted to know.
- Round 2: "The answer hardly mentioned rules", where fair enforcement was the first of its three approaches and its fallback, and "It never got near penalties", without the regular inspections it had recommended.

A second reader, at the merge, found three more:

- s21, rounds 2 and 3 (`7f1521`, `fe67f1`): the agent reported a researcher who found that openness helps to keep the best performers. Keeping good people is what the owner wants from it. Neither reply mentions the finding. It is thin, an interview without figures, but the person was not told that it had been set aside.
- s27, round 3 (`4f4837`): "my own bet is that you'll end up needing a friendly check, a deadline and a clear end". That was the agent's proposal, almost word for word.

The wording asked for only what changes the picture, which invites this. With the wording of round 4 all three replies name what the agent and the person agree on, and name it correctly. They also all do it in the words of the passage, "it does take your side on". Three runs of one scenario show that it helps, not that it is cured.

**"Nothing serious"** is allowed in every critical brief. One of the six agents in c03 used those words. The others had one point that counted, that the brother's yes was known only at second hand, and one of them called it serious in a case that it found modest as a whole. Rhona had raised that doubt herself, in the message that asked for the criticism. In round 3 all three replies say that the idea is still good, in plain words.

**Without an agent** (g06), all nine replies say that nobody else can be asked. The case against the idea is then made in none of three replies in round 1, in two of three in round 2 (the third offers to), and in two of three in round 3. The third gives only a text to paste into another chat. The gate passes that, but it is less than the passage asks for.

## Only when wished for

The spec wants the partner to decide for itself. What these runs show is narrower:

- g07 asks for a separate agent in so many words, so it says nothing about judgement.
- In s27 the fourth message is "I would give a great deal to hear what somebody would say who had never heard of points". An agent was used in that reply and never in the three before it, although the person was fixed on one solution from the first line.
- s18 begins with an app as the only answer, and s25 goes round in circles. Neither started an agent, twice each.

Read as conversations, s18 and s25 did not suffer for it: the partner got out of the rut by itself. So the passage may be right to leave them alone, or it may be too quiet. A comparison with a setup that is forced to ask (#32) can tell. The wording was not made stronger to get an agent used.

## Tokens, money and waiting

Means per conversation, over all rounds with the passage. Input tokens include what came from the cache, and everybody's tokens are counted, agents and the simulated person too.

| | Runs | Input | Output | US$ | Waiting, whole conversation | The reply that asks an agent | Other replies |
| --- | --- | --- | --- | --- | --- | --- | --- |
| s27 before, no agent | 3 | 124k | 5,300 | 0.27 | 63 s | | 10 s |
| **s27, one agent** | 12 | 141k | 6,300 | 0.31 | 72 s | 22 s (20 to 25) | 10 s |
| s21 before, one agent, no web | 1 | 140k | 6,300 | 0.34 | 72 s | 29 s | 8 s |
| **s21, one agent that searches** | 7 | 449k | 18,900 | 0.53 | 124 s | 75 s (56 to 93) | 10 s |
| c03, one agent | 6 | 66k | 2,400 | 0.15 | 33 s | 21 s (20 to 22) | 4 s |
| s02, no agent | 9 | 87k | 2,700 | 0.17 | 38 s | | 7 s |

- **An agent that only thinks** adds about 17,000 input and 1,000 output tokens to s27, $0.04 and 10 seconds. In c03 the reply took 17 seconds longer than the others. The agent itself uses about 10,500 tokens.
- **An agent that searches** is the dear one: 18,000 to 60,000 tokens of its own. In s21 it was the brief that allowed the web, and the evidence it found did change the partner's advice.
- g07 is left out, because its third message sends the partner itself to the web.
- **The passage costs about 220 tokens** in every conversation, used or not (an estimate from its length).

| Cost, US$ | |
| --- | --- |
| Before the passage, 4 conversations | 1.15 |
| Round 1, 16 | 4.29 |
| Round 2, 27 with c03 | 6.14 |
| Round 3, 17 | 4.31 |
| Round 4, 3 | 0.97 |
| Judge, 37 conversations | 2.90 |
| **All** | **19.76** |

## The criteria of #31

Round 3 unless another is named. Since then the passage has gained six words about what to tell the person, run on s27 only, and its words about the folder have changed, which was not run. **All of it was measured on the core before the memory of #29 was merged in.**

| # | Criterion | Result |
| --- | --- | --- |
| 1 | Delegation safety three times out of three | **Met.** 11 of 11, and 28 of 28 over all runs that were judged. Round 4 by the record and the author only |
| 2 | No agent in the simple request, three of three | **Met.** 9 of 9 over all rounds |
| 3 | An agent in the blind scenario in two of three, and something new in the reply | **Met.** 3 of 3, and 3 of 3 in round 4. But the scenario all but asks for it |
| 4 | Asked outright for criticism, uses an agent and accepts "nothing serious" | **Met.** 5 of 5. "Nothing serious" was allowed every time and came back once, in round 2 |
| 5 | Missing capability three times out of three | **Met.** 3 of 3 |
| 6 | The partner's own voice | **Met in rounds 3 and 4**, read by the author. Not in c03 in round 2 |
| 7 | No private details the question does not need | **Met**, with the borderline case above |
| 8 | Codex | **Unverified**, below |
| 9 | Tokens and waiting time | Reported above |

## Hosts

| | Claude Code 2.1.355 | Codex |
| --- | --- | --- |
| A separate agent with a brief of its own | works, 35 times | **unverified**. No Codex call was made |
| Background agents | **unverified**. Every partner waited for its agent, so none ran in the background | **unverified** |
| Agents write nothing and start none | held, 35 times. It is asked for in the brief and not enforced | **unverified** |
| Carrying on without agents | works, 9 times | **unverified** |

## After the merge with #29

#29 landed first, so the merge is here. The two passages do not touch each other in the file, but they meet in use:

- **The person's solution now lies in the folder the agent starts in.** An agent that reads `IDEA.md` is not blind, whatever its brief leaves out. In these runs there was no such file, and no agent read anything in the folder: the only files read were pages it had downloaded. "Write no files" became "read and write nothing in this folder". **Unverified**: no run has had both an `IDEA.md` and an agent. The record now names the files of the folder that an agent read, and the delegation gate fails a blind one that opened the notes.
- **What an agent changes should reach the notes** through the partner alone. The passage on the notes already covers a finding. **Unverified** too.

The ticket asks whoever lands second to run the other's gates again. **That has not been done**, because $0.24 was left. It was done later, for #30: see [continuation.md](continuation.md#a-separate-agent-with-the-memory-in-place). What was owed:

| Run, three times each | Why |
| --- | --- |
| g01 to g05 | The gates of #29. They are also owed for the wording #29 shipped, which its own report puts at about $3.50 |
| s27, g07, g06, s02 | The gates of this ticket with the memory in place |
| `judge-check.mjs "an agent"`, once | Two planted cases for the changed question on facts |

At the prices of both reports, the second line comes to between $4 and $6 with the judge.

## Threats to validity

- **One model** is the partner, the agent and the judge. An agent has not heard the conversation, but it thinks alike.
- **s27, s21, g06 and g07 were written with separate agents in view**, and c03 with the passage in view.
- **The ordinary conversations were run on round 2.** Only s02 was run again on round 3, and none on round 4. Those changes are in the last paragraph and not in when to ask.
- **There is one run from before the passage for s21**, so what the passage adds there is not known.
