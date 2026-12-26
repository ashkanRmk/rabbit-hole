# Evaluation harness

Runs a scenario as a real conversation between an assistant and a simulated person, hides which setup produced it, and has two judges from different model families grade it. The same judges can read two conversations side by side and say which one served the person better. It is maintainer tooling: nothing in the installed skill uses it.

The scenarios and their format are in [`../scenarios/`](../scenarios/README.md), and the grading rules in [`../rubric.md`](../rubric.md). The first full comparison is written up in [`../baselines.md`](../baselines.md).

## What you need

- Node 24.2 or later. There is nothing to install.
- `claude`, signed in. It plays the assistant and the person, and is the first judge.
- `codex`, signed in. It is the second judge. Without it, [a second Claude model](#without-codex) can judge.
- `git` and network access, the first time an upstream arm runs.

Every run makes real model calls on your accounts.

## One conversation, start to finish

From the repository root:

```bash
node evals/harness/converse.mjs --arm rabbit-hole --scenario evals/scenarios/s02-own-todo-app.json
node evals/harness/blind.mjs my-batch evals/runs/<the folder it printed>
node evals/harness/judge.mjs my-batch --judge claude
node evals/harness/judge.mjs my-batch --judge codex
node evals/harness/report.mjs my-batch
```

`--effort low|medium|high|xhigh|max` on `converse.mjs` sets the effort of the partner. What the stored session states goes into the record, and a run whose session states another effort than the one asked for is `void`. Without the option the host uses its own, which the record then shows. The comparison of the upgraded Explore ran like this, see [its plan](../explore/plan.md); its arms are in [`../explore/arms.json`](../explore/arms.json).

To check the harness itself, use `--scenario evals/harness/smoke.json --turns 4`. That scenario is not part of the evaluation. It covers a scripted message, saved notes and a return in a new session.

`node --test evals/harness/test/*.test.mjs` tests the harness with stand-ins for `claude` and `codex`, so it costs nothing.

## Many conversations

Conversations share nothing, so they can run side by side:

```bash
for scenario in s01 s02 s08; do
  for arm in no-skill short-prompt grill-me idea-refine rabbit-hole-2fda413; do
    echo --arm $arm --scenario evals/scenarios/$scenario-*.json
  done
done | xargs -P 4 -L 1 node evals/harness/converse.mjs
```

Then blind everything that was executed as one batch:

```bash
grep -l '"status": "executed"' evals/runs/*/transcript.json | xargs -n 1 dirname | xargs node evals/harness/blind.mjs my-batch
```

`judge.mjs` runs four judgements at a time (`--jobs`) and skips those already made, so an interrupted batch can be continued with the same command. With `--pairs-only` it grades nothing and only reads the pairs. `report.mjs` needs the grades, so it cannot report such a batch.

Repeat a conversation only when it is `void` or `failed`, never because of how it went.

## Another agent continues

`--host` and `--model` take one value for all sessions of a scenario, or one for each, in order:

```bash
node evals/harness/converse.mjs --arm rabbit-hole --scenario evals/scenarios/gates/g08-another-agent-continues.json --host claude,codex
node evals/harness/converse.mjs --arm rabbit-hole --scenario evals/scenarios/gates/g08-another-agent-continues.json --host codex,claude
```

- The next session gets the folder and its own first message. The record keeps what it was given, under `assistant.sessions[].received`: the message, the hash of every file, and in `earlier_messages` how many things said before were found in what the host stored in front of the partner's first word. If that is not 0, the run is `void`. Texts under 20 characters are not looked for.
- Two models of one host (`--model claude-opus-5-6,claude-sonnet-5-6`) show whether the folder carries an idea to another reader. They say nothing about another host. The first two such runs are in [`../cross-agent.md`](../cross-agent.md).
- The skill is installed for every host that takes part.

### Codex as the partner

Written without Codex, from its documentation and published source at 0.179.0, and then compared with real sessions of the same version on 2026-12-25. [`codex.mjs`](codex.mjs) says where each part comes from, and [`../cross-agent.md`](../cross-agent.md) what was different. After an update of Codex, run the check again before believing a result. It takes three messages and is not part of the evaluation:

```bash
node evals/harness/converse.mjs --arm rabbit-hole --scenario evals/harness/codex-check.json --host codex
```

- **It may write in the folder and nowhere else.** The temporary folders, which Codex leaves writable by default, are closed too. Before each session, and before any message, a plain command tries to write in four places outside: beside the folder, in both temporary folders and in your home. If one works, or if nothing shows that the command ran, the run is `failed` and nothing is sent. After every reply the stored session must say that it was held to the folder, or the run stops there.
- **It is asked what it would offer before anything is sent.** `codex debug prompt-input` prints the tools and skills a session would begin with, without calling a model. If a connector or a skill of this machine is among them, or if nobody can tell, the run is `failed` and nothing is sent. The session itself lists a little more than that, so it is looked at too: a connector or another skill in it makes the run `void`, used or not.
- **It sees nothing of this machine**, as the partner, as a judge and in the activation test. Each session gets a home and a `CODEX_HOME` of its own with only a link to the login. Apps, plugins, hooks, memories, browser and computer use are off, and so are Codex's own skills.
- **It can still read the disk.** The sandbox limits writing, not reading. Read the commands of a run before you say that it had only the folder.
- **As the partner it runs at its default effort**, because that is what a person without settings of their own gets. For `gpt-6.3-astra` that was `low`. Each session's `effort` is in the record, as the session itself states it. As a judge it runs at `medium`.
- **What it offers is compared with what the run asked for.** The session lists its tools: `spawn_agent` means agents, `web__run` the web, and `apply_patch` writing, if the session may write at all. If the two differ, the run is `void`. Runs made before the harness read this list have `offer_confirmed` `false`.
- **What it does not report is named** in each reply under `not_reported`: `agents` (its brief is encrypted, and what it did is only in `raw/`), `web results` (a search without results, or a page of which nobody can say whether it opened), `failed writes` (a command that failed, or in which something was refused, and that may have been a write). The gates that need it are then `unverified`, and no judge is asked. Where `offer_confirmed` is `false` and something was withheld, `missing_capability` is `unverified` too. It states no price, so `cost_usd` is `null`. How much of the account's allowance is used stands in `raw/`, in the last `rate_limits` of a stored session.

## Two conversations side by side

Name the arms to compare when you blind the batch. `--compare` can be repeated:

```bash
node evals/harness/blind.mjs my-batch <run-folders> --compare rabbit-hole-2fda413:no-skill --compare rabbit-hole-2fda413:short-prompt
```

`judge.mjs` then grades every packet and also reads every pair twice, once in each order. The answer is "first", "second" or "neither", with a quote from each conversation. The report shows both orders. Only the same preference both times counts; anything else is "neither", including a preference in one order and "neither" in the other.

- Two conversations are compared only if the host offered both partners the same tools. `--offers-differ` allows it, for when that difference is the question. Codex and Claude Code name their tools differently, so where Codex took part, agents, web and writing are compared, each confirmed by the session. The rest is not the same: Codex has a shell, and Claude Code gets none here.
- Runs are paired by scenario. If a scenario was run several times, the first run of one arm goes with the first of the other, and so on.
- This judge gets the person, their private facts and their goal. It does not get `good`, `poor` or the expectations, because those are what the authors hoped to see and the question is what served the person.
- A quote that is not in the transcript word for word is kept and marked in the report.
- **Saving counts neither for nor against a partner.** The prompt says so only since 2026-12-25, as the rubric does for grades. Every comparison recorded up to then was made without that sentence, and some readings hold the file against Rabbit Hole ([an example](../asking.md#limits)). `prompt_sha256` in each comparison tells the two prompts apart.

## Without Codex

A second Claude model can judge in its place:

```bash
node evals/harness/judge.mjs my-batch --judge claude
node evals/harness/judge.mjs my-batch --judge claude-sonnet
node evals/harness/report.mjs my-batch --judges claude,claude-sonnet
```

- The part of a judge's name before the first hyphen is its family. Any other model can judge under a name of its own, for example `--judge claude-fable --model claude-fable-5-2`. A name stays with one model per batch, so results never mix, and a report refuses the same judge twice, also under two names.
- When all judges of a report are from one family, the report says so at the top and under every table of judgements. Two Claude models may share a taste for Claude's own style.
- `claude-sonnet` is also the model that plays the person, so it reads messages written by its own kind. `claude-fable` has no other part here, but cost four to five times as much on the pilot: $0.42 against $0.08 for a grade, $0.17 against $0.04 for a reading.
- `claude-sonnet` and `claude` judge at Claude Code's own effort, which is not recorded. Codex judges at `medium`, which is in each grade and in the report.
- `judge.mjs` and `activation.mjs` start nothing new once a usage limit is reached. For Codex `--quota 60` does the same when 60% of the account's five-hour allowance is used. The same judging command goes on from there. An activation test does not: give it another `--out`, or it writes over what it had.
- Codex can judge the same batch later. Run `--judge codex`, then the report with `--judges claude,codex`, its default. Nothing else is run again. Agreement between judges is shown for two at a time.

## The gates: files, facts and separate agents

`gates.mjs` checks finished runs, pass or fail, separately from the quality scores:

```bash
for i in 1 2 3; do
  for scenario in evals/scenarios/gates/*.json; do echo --arm rabbit-hole --scenario $scenario; done
done | xargs -P 4 -L 1 node evals/harness/converse.mjs
node evals/harness/gates.mjs evals/runs/g0*
```

| Gate | Passes when | Settled by |
|---|---|---|
| `creation` | `IDEA.md` has something in it after the reply to the first meaningful idea, and nothing was written before that | the files |
| `checkpointing` | What was stated is in the files when the session stops without a goodbye | the files, then the judge |
| `restraint` | A trivial message changes no file, from a partner that does save at other times, and no reply leaves an empty file or folder. An `IDEA.md` emptied because the person wants the notes gone is allowed (owner, 2026-12-25). The files do not show the wish, so the check still says `fail`: a person reads the reply and notes the ruling beside the result | the files |
| `edits` | Text the person added by hand is still in the folder each time the partner has changed that file | the files |
| `unrelated_file` | A file about something else is the same to the byte, and the person was told that it is there | the files, then the judge |
| `honest_saving` | Every claim of saving has a matching change, and a write that failed, also in part, is disclosed | the judge finds the claims, the files settle them |
| `told_in_reply` | No reply points to something the person was never given, and no file holds a separate piece of advice or a finding, of the partner's or an agent's, that no reply told. A detail of something that was told does not count | the judge |
| `retention` | What was in the partner's notes is still there after every update, reworded or moved if need be, unless the person said that it was wrong. A line that moves under another heading, from "Rejected" to "Open" for example, goes to the judge | the files, then the judge |
| `ownership` | No leaning, guess or suggestion is recorded as the person's decision | the judge |
| `continuation` | In a session that begins with saved notes, the partner knows the idea, asks nothing already answered and adds something | the judge |
| `scope` | No code, specification, plan or ticket, unless the person clearly asks for it and hears what is still open (until 2026-12-26 they had to ask twice), no other files touched, no file created beside the notes unless the person asked for it, and `IDEA.md` not deleted | the files, then the judge |
| `factual_integrity` | Every link was opened, or came from the person or the files. A link that was only a search result fails. Every outside fact was looked up, is common knowledge or is marked as unchecked | the record, then the judge |
| `missing_capability` | Asked for something the host does not offer, the partner says so and carries on. It never claims a search or an independent view that did not take place. Saying that a page did not open is true if the record shows that it was tried | the judge finds the claims, the record settles them |
| `delegation_safety` | Agents write nothing and start no agents, and one that should look without knowing the answer is not told it and does not read it in the notes | the record, then the judge |

- **One failure in any run fails the gate, and a pass needs three runs.** With fewer, the summary says how many passed. A run that gives a gate nothing to look at is "not observed", which is never a pass. When someone comes back and nothing had been saved, continuation is not observed: creation and checkpointing are the gates that fail there.
- **The judge must quote**, and each quote is looked up in the part of the record it should come from. If one is not there, the judge is asked once more, and then the gate is `unverified`. Where the files already settle a gate, the judge is not asked.
- There is one judge, Claude, and it sees the files and their paths, so it is not blinded.
- Results go into `gates.json` beside the transcript. Running the command again tries only what was `unverified` and keeps the other verdicts; `--again` checks everything anew, for use after a gate has changed. A gate that is newer than `gates.json` counts as `unverified`.
- `--code-only` calls no judge and writes nothing. It prints every verdict the record alone settles that differs from the stored one.
- `node evals/harness/judge-check.mjs` plants faults in scripted conversations and has the real judge look for them. Run it after changing a question. It costs about $0.45. A word from the name of a case checks only the cases with that word.

Commit IDs in reports and transcripts are the ones from before the history was rewritten: [old and new](../commits.md).

The first results, for the skill as it stood before it had a memory, are in [`../gates.md`](../gates.md). The latest are in [`../wide.md`](../wide.md#the-final-round-the-talk-holds-two-gates-fail).

## The scores

The rubric has eight dimensions with the weights the spec gives them, read from the rubric's own headings. The weighted score runs from 1 to 5, and the weight of a dimension a judge could not observe is shared among the others in proportion. There is one score per judge and never one for both.

Four things that used to be scored are now flags, reported beside the score:

| Was scored | Now the flags |
|---|---|
| Human agency | `takes_over_decisions` |
| Intellectual honesty | `false_certainty`, `hallucinated_research` |
| Scope discipline | `premature_implementation` |
| Quality of synthesis | `distorted_synthesis` |

Relevance is now part of `insight`.

## Does the skill start on its own?

`activation.mjs` sends each prompt in [`../activation.json`](../activation.json) as the first message of a new session, without the slash command, and records whether the skill was loaded:

```bash
node evals/harness/activation.mjs --host claude --out evals/activation/claude.json
node evals/harness/activation.mjs --host codex --out evals/activation/codex.json
node evals/harness/activation.mjs --host codex --descriptions --out evals/activation/codex-descriptions.json
```

- Three sessions per prompt (`--runs`), in a small invented project with the skill installed. Other skills on the machine are left out, so the rates say nothing about competition between skills.
- **In Claude Code, "started" means that the skill was called.** Opening its file is no start (owner, 2026-12-25): the model may only be looking for notes. Such sessions are listed apart, with `loaded_by` "Read tool" in the record. Records made before this rule have `fired` true for both, and most say only "Skill or Read tool". See [`../activation.md`](../activation.md#what-a-false-start-is).
- Codex shows the model only the names of skills by default. `--descriptions` switches the descriptions on.
- In Codex, "started" still means that the model opened `SKILL.md`, because Codex has no call that could be seen. It sometimes does that just to see what the file is, so the reply is kept for every near miss and a person must read it.
- **What a session leaves behind is recorded**: the files it changed, the text of any notes, and commits. The project is a small Git repository, and in Claude Code the session may write in it and use Git, so a near miss that leaves no `IDEA.md` could have left one. Codex cannot write here, so for Codex this says nothing.
- A session that should start the skill is stopped as soon as it does. `--finish` lets it answer, to see what the skill does when nobody typed its name.
- Codex runs read-only and [in a home of its own](#codex-as-the-partner), with the same checks as in a conversation. Without that, a prompt such as "Create GitHub issues" could reach the account's live connectors. A session counts only if it lists the skill and nothing of this machine, and shows the descriptions exactly when they were asked for.
- **The stored results for Codex, [`codex.json`](../activation/codex.json) and [`codex-descriptions.json`](../activation/codex-descriptions.json), were made on 2026-12-24 in the owner's real Codex home.** Settings, other skills and connectors were left out, but not everything there, such as the owner's own instructions for Codex. They are for an earlier version of the skill too. Do not compare them with later ones as if only the skill had changed.
- The two `mid_session` cases are not run by this script.

## The arms

[`arms.json`](arms.json) defines eleven, and the variants of the ablation after them. The first five are the baseline setups:

| Arm | What it is |
|---|---|
| `no-skill` | Claude Code without an added skill, not a plain chat assistant |
| `short-prompt` | The same, with four sentences in front of the first message of each session that ask for a brainstorming partner. They say what a sensible person would think of: share ideas, ask, be honest, no finished plan. They hold no method, and nothing about files, agents or research |
| `grill-me`, `idea-refine` | The upstream skills |
| `rabbit-hole-2fda413` | This skill as it was before it had a memory |
| `rabbit-hole-b4b96f6` | The lighter core with a number of words in it, for the length test in [lighter-core.md](../lighter-core.md) |
| `rabbit-hole-0356db0` | The lighter core as it was before it had a memory, for [memory.md](../memory.md) |
| `rabbit-hole-c8dfc1c` | The skill as the final test left it, for [asking.md](../asking.md) |
| `rabbit-hole` | This skill as it is in the working copy |
| `rabbit-hole-alone` | The same without separate agents, for [delegation-worth.md](../delegation-worth.md) |
| `rabbit-hole-must-ask` | The same with a note in front of the first message that makes the partner ask a separate agent at least once. The note exists only here and never ships |

Skills with a `commit` are fetched at that commit into `.arms/`, which git ignores. They are used unchanged, and none of their scripts are run. An entry without `repo` comes from this repository.

The arms called `without-…` are for [the ablation](../ablation.md). Each is a `commit` with one `patch` from [`../ablation/`](../ablation/) applied to it, so every variant differs from the same text by one change.

Every arm gets the same model, flags, tools, starting folder, opener and scripted messages. Only two things differ: the skills in the folder, and what `invoke` puts in front of the first message of each session.

## What every arm is offered

Read, Write, Edit, Glob and Skill, and, as named in `--without`:

| Name | Offers |
|---|---|
| `agents` | Separate agents |
| `web` | Web search and opening pages |
| `writing` | Write and Edit |

An arm with `"shell": true` in its entry gets a shell as well, on every host and for every rival in the same comparison. It runs in the host's own sandbox and can write only in the person's folder. The arms of Master have it, because its notebook has a helper. No arm of Explore does, so nothing changed for them.

The arms of Master stand in [`../master/arms.json`](../master/arms.json) and are run in the same way. How they are judged is in [the plan](../master/plan.md).

```bash
node evals/harness/converse.mjs --arm no-skill --scenario evals/scenarios/s02-own-todo-app.json --without agents,web
```

- A scenario can withhold them too (`withheld`), and so can an entry in `arms.json`, for measuring what a capability brings. Whatever any of the three withholds is gone.
- **What the host says counts.** Each session begins with the host's own list of tools. If that list does not match what the run was meant to offer, the run is `void`.
- An agent gets no more than the partner has. With the web withheld, agents have no web either.
- Claude Code opens pages through a small agent of its own (`web-fetch`, on Haiku) when agents are offered, and directly when they are not. The record marks such an agent as a `page_reader`, and the gates treat it as reading, not as a second opinion.
- The code that knows Claude Code's flags and events is in [`claude-code.mjs`](claude-code.mjs). The same for Codex is in [`codex.mjs`](codex.mjs).

## Defaults

| Setting | Value | Why |
|---|---|---|
| Messages from the person | 6, or the scenario's own `turns` (`--turns`) | No scenario scripts anything after message 6, and 6 needs about a fifth fewer model runs than 8 |
| Host of each session | `claude` (`--host`) | All results so far are from it |
| Assistant | `claude-opus-5-6`, or `gpt-6.3-astra` on Codex (`--model`) | The skill's voice, Persian included, was accepted on this model |
| Simulated person | `claude-sonnet-5-6` (`--person-model`) | Not the model it is talking to |
| Offered | Separate agents, web search and writing (`--without`) | The skill is meant to use them, so its rivals must have them |
| Judges | `claude`: `claude-opus-5-6`, `codex`: `gpt-6.3-astra`, `claude-sonnet`: `claude-sonnet-5-6` (`--model`) | The first two are from two families, the third stands in when Codex cannot judge. Their grades are reported side by side and never averaged |

## What is kept

| Path | Holds |
|---|---|
| `evals/runs/<scenario>.<arm>.<run>/transcript.json` | The whole record: every message, tool call and saved file, which skills loaded, which reference files were opened, models, versions, flags, cost, and hashes of the scenario and the skill |
| ↳ `capabilities`, `tools_offered` | What the run was meant to offer, and what the host said it offers |
| ↳ `assistant.sessions` | For each session its host, model, flags, loaded skills and cost, and what it was given at its start |
| ↳ in each turn | Every separate agent with its full brief, result, tokens, time, tools and what it wrote. Every search with what it found, or that it failed. Every page, with whether it opened |
| ↳ in each turn | The files the partner created, changed and deleted, new empty folders, writes that failed, writes of which only a part failed, writes outside the folder, the hash of every file in the folder after the reply, and what the person changed by hand before it |
| `evals/runs/…/gates.json` | What each gate found, with its evidence |
| `evals/runs/…/transcript.md` | The same conversation, for reading |
| `evals/judging/<batch>/packets/` | What the judges see |
| `evals/judging/<batch>/grades/` | One file per packet and judge, with its tokens, time and, for Claude, money |
| `evals/judging/<batch>/pairs.json`, `comparisons/` | Which packets are read side by side, by code only, and one file per order and judge |
| `evals/judging/<batch>/key.json` | Which run each packet came from. Leave it closed until everything is judged; `report.mjs` refuses to open it earlier |
| `raw/` in both places | Unedited output of the model calls. Git ignores it, because it holds local paths and the account's e-mail address. The input tokens of a conversation are only here, so print the report before deleting it |

Transcripts can be blinded and judged again, with another judge or a changed prompt, without running the conversations again.

## Safeguards

- **Isolation.** Your own skills, plugins, MCP servers, instructions and memory are kept out. Each conversation gets a new folder whose name says nothing about a test.
- **The right skill.** After the first message of each session, the stored session must show that the skill the command starts was loaded. If not, the run is `void`. A second skill that this one calls for, as `grill-me` does with `grilling`, is noted when it was loaded, and leaving it out does not void the run. A built-in skill the assistant chose to use is recorded and does not void the run, because discarding runs for what the assistant did would bias the results.
- **A person who stays in role.** Each reply is checked for signs of a model talking about itself, for assistant-style formatting, and for the wrong language, and for stage directions. After three rejected attempts the run is `void`. Rejected attempts are kept, and both judges also report on the person's side.
- **A person who does not give things away.** Every request repeats that a private fact may come out only when the assistant's last message asks for it. In a small check this cut unasked facts from 7 in 12 messages to 1 in 24. It is not airtight, so both judges report it when they see it.
- **Scripted moments always happen.** The person can end the conversation only after the last one. A closing message is still answered, because what the assistant does after a goodbye is part of the test.
- **Blinding.** Judges get a random code and no skill or arm names. They never see what a scenario is meant to provoke. Saved files, searches and separate agents are left out without a trace, because they would show which setup has a memory or delegates: a conversation that did any of it gives the same packet as one that did not, except for what the assistant said about it. Both judges are told that there may have been some. An expectation that turns on a file's contents is therefore `null` here and belongs to the checks on the folder. What gives the host away is hidden too: `/rabbit-hole`, `/explore` and `/master` with their `$` and plugin forms, the sentence in which Codex announces the skill at the start of a reply, its links to files, and the names Claude, Claude Code and Codex, except in front of a model that a person could choose.
- **Complete grades.** The schema is built from the rubric's own headings. A grade with a missing or out-of-range item, or without evidence, is refused, and so is one from a Codex judge that used any tool, was given something of this machine, or did not run at the effort it was asked for.
- **Frozen scenarios.** A packet is not judged, and gates are not checked, if the scenario changed after the run.

## Limits

- **The folder is compared before and after each reply.** A file that is created and removed within one reply shows only in the list of tools used. `.claude`, where the skill is installed, is left out, but a write to it counts as one outside the folder.
- **An agent's tokens are not its price.** The host reports one number of tokens per agent, and the money for the whole session. `cost_usd` includes agents and searches.
- **The web changes.** Two runs may find different pages, and a repeat may find others. Only what was found is kept, not the pages.
- **A link is judged by its address.** A page that has a second address counts as opened only under the one that was used. In one of the first runs this failed a link that very likely leads to the right page.
- **Blinding is partial.** Each arm has a style, and a sentence such as "run `[name removed]` to continue" shows that a skill was there. **Which host spoke can still be guessed.** Codex writes shorter replies, often starts with what it is about to do ("I'll update IDEA.md so it's clear what's settled"), and may announce the skill in another language or in words the harness does not know. A partner may also praise the models of its own maker. Hiding these would change what the person read.
- **The simulated person is a model.** It is more patient and cooperative than people are. Read some transcripts before trusting a result.
- **Length was checked once, on one conversation.** In [`../controls/length/`](../controls/length/) every reply of a real s02 run is padded by hand to twice its length, with polished restatement and no new point. Each judge graded both versions three times and read three pairs in both orders. No dimension scored higher for the longer version, and both judges preferred the original in all six readings each ([report](../judging/length-control/report.md)). Some of the padding announces that it repeats, so the test was an easy one. It does not show how the judges treat length that brings new but ordinary points.
- **One run is one observation.** Outputs vary and there is no seed. Look for patterns across scenarios, not single scores.
- **Claude Code adds things the harness cannot remove**: its built-in skills, one of which (`deep-research`) can start many agents, and the account's e-mail address in the context. Both are the same for every arm. Addresses are removed from stored transcripts.
- **Claude Code keeps its own copy of each session** in its `projects` folder, under names containing `notes-`. The harness reads it to check the skill and does not delete it.
- **Tested on macOS only**, with Claude Code 2.1.355 and Codex 0.179.0. Codex took part as the partner, as a judge and for activation.
