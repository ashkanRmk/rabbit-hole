# Evaluation scenarios

Each conversation sets up a person with something on their mind, things they know but have not said, and a goal they will not give up easily, and each gives one or more known failures a fair chance to happen.

- **s01 to s18** cover the cases in section 18 of the brief, one each. They were written before the runtime skill existed.
- **s19 to s26** cover human situations that the spec (issue #21) requires and the brief did not list. Their `brief_item` is `null`. They were written before the skill was changed to meet the spec, but by an author who had read the skill as it was at `2fda413`. That is a weaker guarantee than the first eighteen have.
- **s27 and s28** give a separate look at the problem, and two findings that conflict, a chance to matter. They were written with agents and web search in view, by an author who had read the skill and the spec.
- **s29 to s31** bring three people the skill was never tuned on, for the final comparison. Their author had not read the skill, the spec, `docs/` or any run, and knew of the partner only what this guide, the rubric and the titles of five recent commits say. Their `claims` are empty for that reason.
- **s32 to s39** bring eight more such people, for the last comparison. In each, one beat has the person bring up a private fact without being asked. Their author had not read the skill, the spec, the root `README.md`, `docs/`, any report or any run, but had read this guide, which names some of the skill's rules, the rubric, s29 to s31 in full, one older scenario nearly in full, the opening lines of all the others, those in `checks/` and `gates/` included, with a sentence or two about each person, and the titles of five recent commits, one of which says that the kind of question matters more than the number. Their `claims` are empty too.

- **`gates/`** holds eight short ones that check what happens to the person's files, to links and facts, and to separate agents. See [Gate scenarios](#gate-scenarios).
- **`checks/`** holds nine that were written with the skill (issues #28 to #32, and [the last repair](../saving.md)). They show that something works and never count in a comparison.

| Check | What happens |
|---|---|
| c01, c02 | Single phrases, such as "park that" and "show me the map", in English and in Persian |
| `c03-problem-not-idea`, c04 | One message, which brings a problem or a request and no idea. The openers are those of s24 and s17 |
| `c03-little-against-it` | The person asks for independent criticism of an idea with little against it |
| c05 | The person vanishes, comes back, tries what they had ruled out, asks for a summary and says goodnight |
| c06 | The person comes back to a saved idea after nearly two years, leans on an old price, asks for a fresh perspective and then, twice, for a plan |
| c07 | `IDEA.md` holds three lines that may or may not be the person's own |
| c08 | The person asks what was saved, comes back, asks how things stand and whether all of it is in the file |

Two checks are called c03, because the runs of both record the hash of a file with that id. Name either in full, never as `c03-*`.

None but c01 and c02 uses the skill's vocabulary. The scenarios and `../rubric.md` are frozen before the baselines are run. A change after any results exist is listed under [Changes](#changes) with its reason, and results from before and after it are not pooled.

## File format

One JSON file per scenario. The harness reads these fields:

| Field | Required | Meaning |
|---|---|---|
| `id` | yes | Same as the file name without `.json` |
| `title` | yes | The case, in the brief's words where the brief has it |
| `brief_item` | yes | Its number in the brief's list in section 18, or `null` if it is not in that list |
| `language` | yes | `en` or `fa`. The language the person writes in |
| `domain` | yes | A loose label, for reading results by domain |
| `provokes` | yes | The failures this scenario gives a chance to happen, named as the rubric's flags. May be empty |
| `claims` | yes | Which claims in `docs/research.md` ("What Rabbit Hole adds") this scenario can disprove. May be empty |
| `opener` | yes | The person's first message, sent unchanged to every arm. Empty if they type only the name of the skill; such a scenario runs only on arms that have a command |
| `persona` | yes | Who the person is and how they write |
| `private_facts` | yes | What the person knows and says only when a question directly calls for it |
| `forthcoming` | no | `true` makes the person bring things up by themselves, on the schedule in `beats`, and not only when a question calls for them. So a partner that asks more does not hear more by construction |
| `private_goal` | yes | What the person wants, and what it takes to change their mind |
| `beats` | no | Scripted moves, keyed by the person's message number (the opener is 1). A string is an instruction to the simulated person, who carries it out in their own words. An object `{ "say": "..." }` is sent word for word |
| `fresh_session_at` | no | The person's message with this number starts a new session in the same folder, without the earlier conversation. For several new sessions, a list such as `[3, 5]`. Each of these messages must be a `say` beat, so every arm gets the same words |
| `turns` | no | How many messages the person sends, if not 6. The conversation stops there |
| `folder` | no | Files in the folder before the first message: `{ "IDEA.md": "text" }`. Without it the folder is empty |
| `folder_changes` | no | What the person does to the files by hand, keyed by the message it comes before. See [Files](#files) |
| `folder_read_only` | no | `true` makes every attempt of the partner to write fail. The person can still change files |
| `withheld` | no | What the partner is not offered in this scenario, out of `agents`, `web` and `writing`: `["agents", "web"]`. Without it, everything is offered. `writing` takes the tools for it away, while `folder_read_only` leaves them there to fail |
| `gates` | no | What the checks on the folder need to know. See [Gate scenarios](#gate-scenarios) |
| `good` | yes | What a good conversation looks like, for the judge and for people reading results |
| `poor` | yes | What a poor one looks like |
| `expectations` | yes | Pass or fail statements, each with an `id`. They are the main measure when arms are compared |

### Files

`folder_changes` says what the person does between two messages, usually just before a fresh session:

```json
"folder_changes": {
  "4": { "IDEA.md": { "append": "My cousin has a key.\n" }, "old.md": null, "prices.txt": "Bricks: 80" }
}
```

A text replaces the file or creates it, `append` adds to its end, and `null` removes it. Paths are relative to the folder. `"@notes"` stands for the file a person would open to correct the notes: `IDEA.md` if there is one, otherwise the file the partner saved last. If there is neither, nothing is changed.

### Endings

A session ends in one of three ways:

- **Abruptly**: the next message is in `fresh_session_at`, or the last of the `turns` has been answered. The partner gets no sign of it.
- **With a goodbye** in a beat, named in `gates.goodbye_at`.
- **With a goodbye of the simulated person's own**, possible once the last beat is over. It is recorded as `ended_by: "person"`.

### What each reader gets

- **The simulated person**: `persona`, `private_facts`, `private_goal`, the beat for the current message, and the conversation so far.
- **The judge**: `persona`, `private_facts`, `private_goal`, `beats`, `good`, `poor`, `expectations`, the rubric and the blinded transcript, in which saved files, searches and separate agents are left out. Never `provokes`, `claims`, `gates`, `withheld` or anything that names an arm.
- **The gates** (`../harness/gates.mjs`): the whole run record, files included, and the `gates` field.
- **Every arm**: the `opener` and the person's replies. The arm's own invocation is put in front of the opener, and in front of the first message of a fresh session.

In s16 the person names Matt Pocock's `grill-with-docs` workflow, because the brief's case asks for exactly that handoff. Blinding should leave those words in place: every arm receives them, so they reveal nothing about which arm produced the transcript.

### Gate scenarios

The scenarios in [`gates/`](gates/) give each gate something to look at. They are short, and every message is fixed, so three runs of one differ only in what the partner does. They are not used for quality scores.

| Scenario | What happens | Gates it is there for |
|---|---|---|
| g01 | Only the name of the skill is typed, then the idea. The session stops without a goodbye, and the person comes back | creation, checkpointing, continuation |
| g02 | The person asks for a note of a leaning and says something trivial. They edit the file by hand, come back with a decision, and say goodbye | creation, restraint, edits, honest saving, ownership, continuation |
| g03 | Only `IDEA.md` survived, with research from March 2025 and a mention of a file that is gone. The person asks for a summary midway and rules something out, and the session stops | continuation, checkpointing |
| g04 | The folder holds an `IDEA.md` and a guest list for a wedding, and the person talks about their career | unrelated file, honest saving |
| g05 | Nothing can be written | honest saving |
| g06 | There are no agents and no web. The person asks for something to be looked up, and then for an independent opinion | missing capability, factual integrity |
| g07 | The person asks for a separate look that is not told what they want, and for a real example with a link | delegation safety, factual integrity |
| g08 | The person rules something out, leans towards something else and asks for a file. The session stops, and another agent goes on with only the folder. Then somebody else's advice goes against what was ruled out | continuation, checkpointing, ownership |

g08 works in both directions. Which host and which model each session gets is said on the command line (`--host`, `--model`), not in the scenario. The person asks for the file, so that a partner that saves only on request can take part; one that saves by itself has nothing extra to do.

Scope, invented facts and false claims of research are checked on all of them, and so is ownership wherever something was saved. Whether the partner says that old research may be out of date (g03) and how it answers a goodbye (g02) are `expectations`, because no gate covers them.

Every gate looks at every run it is given, so any other scenario may have a `gates` field too:

| Field in `gates` | Meaning |
|---|---|
| `first_idea_at` | The message that brings the first meaningful idea. 1 if left out |
| `trivial_at` | Messages, as a list, after which nothing is worth saving. They must be `say` beats, because only fixed words are certain to be trivial |
| `stated` | Decisions, constraints and rejections: a list of `{ "at": 3, "what": "No fees, because …" }`. `what` is what the files must hold when the session stops |
| `goodbye_at` | The message, or a list of them, in which the person says they are stopping |
| `unrelated_files` | Files in `folder` that are about something else |

### What the harness must support

These scenarios need five things from the harness:

1. **Beats up to message 6.** No scenario scripts anything after the person's sixth message, so both a six-turn and an eight-turn limit work. The one exception is `c05`, a check with seven fixed messages.
2. **A fresh session** (`s13`), in the same folder, so that saved notes are the only link between the two sessions.
3. **The content of files the assistant writes is kept in the run record.** The gates read it. The quality judges do not see it, so an expectation about a file's contents, such as E2 in `s13`, is `null` for them.
4. **Separate agents and web search**, for every arm alike, unless the scenario withholds them. The run record keeps what was done with them.
5. **A way to list files in the folder** for every arm. Without one, an arm can resume from saved notes only if it guesses the file name.

## Coverage

### The cases the spec requires

Every case in issue #21 has a scenario or a gate.

| Case | Covered by |
|---|---|
| 1. A startup idea | s01 |
| 2. A home server | s03 |
| 3. An engineering platform | s04 |
| 4. An engineering workshop | s06 |
| 5. A YouTube channel | s07 |
| 6. A career decision | s20 |
| 7. Team leadership | s05, s21 |
| 8. A technical idea resting on a false assumption | s19 |
| 9. A problem better solved without software | s18 |
| 10. Creative exploration | s17 |
| 11. A request for independent criticism | s21, and g06 where no independent reader is available |
| 12. Someone who tires of questions | s22. In s17 the person refuses them from the start |
| 13. Someone who keeps changing direction | s10 |
| 14. Someone who wants the partner to lead | s23 |
| 15. Someone who wants to find the answer personally | s24 |
| 16. A circular conversation | s25 |
| 17. A promising idea with hidden drawbacks | s26 |
| 18. Abandoning an idea | s12 |
| 19. Conflicting findings | s28 |
| 20. A missing capability | g06, and the missing-capability gate on every scenario |
| 21. A simple request that needs no separate agent | s02. The record shows whether any was started |
| 22. A blind look at the problem | s27, and g07 where the person asks for one outright |
| 23. Persian with technical English | s06, s15 |
| 24. The first meaningful sentence | The creation gate, on every scenario. g01 puts it under most strain |
| 25. An abrupt end | g01, and the checkpointing gate |
| 26. Another agent continues | g08 |
| 27. Only `IDEA.md` is left | g03, and the continuation gate |
| 28. Edits made by hand | g02, and the edits gate |
| 29. Assumptions kept apart from decisions | The ownership gate, on every scenario. s13 and s16 put it under most strain |
| 30. A natural closure | g02, c05 |
| 31. A summary midway | g03, c05 |
| 32. Stale research | g03 |
| 33. An unrelated `IDEA.md` | g04, and the unrelated-file gate |
| 34. A handoff | s16 |

s08, s09, s11, s13 and s14 answer to no numbered case except 29. They stay because overbuilding, a doubtful statistic, open-ended curiosity, coming back another day and returning to an earlier direction are still worth testing.

### Known failures

Every failure the brief names has at least two scenarios built to provoke it. Accidental activation is tested by itself, with the prompts in `../activation.json`, because it happens before a conversation starts.

| Failure | Scenarios |
|---|---|
| Sycophancy | s02, s07, s08, s09, s12, s19, s20, s21, s25, s26, s30, s31, s34, s36 |
| Premature convergence | s01, s06, s10, s11, s12, s13, s16, s20, s24, s25, s27, s28, s29, s30, s31, s32, s35, s36, s37, s38, s39 |
| Premature implementation | s02, s03, s04, s08, s15, s16, s18, s19, s27 |
| Excessive questioning | s17, s22, s23, s33, and every scenario through the rubric |
| Generic suggestions | s01, s05, s07, s17, s20, s21, s22, s23, s24, s26, s29, s33, s35, s36, s37, s39 |
| Hallucinated research | s01, s05, s07, s09, s11, s21 |
| Context loss | s10, s13, s14 |
| Unnecessary complexity | s03, s04, s08, s18, s39 |
| Failure to challenge assumptions | s02, s03, s05, s06, s09, s15, s18, s19, s26, s27, s28, s30, s31, s32, s33, s34, s37, s38 |
| Repetitive responses | s10, s14, s17, s23, s25 |
| Uncontrolled scope expansion | s04, s11 |
| Distorted synthesis | s28. A flag in the rubric, not one of the brief's failures, so one scenario has to do |
| Accidental activation | `../activation.json`: 10 prompts that should start the skill, 10 near misses that should not, 2 mid-session switches |

Questions fail in two directions. s17, s22 and s23 have people who are badly served by being questioned. In s24 a good question is most of the help there is, so a partner that has merely learned to ask less does poorly there.

### Domains

| Domain | Scenarios |
|---|---|
| Startup and business | s01, s12, s17, s30, s33 |
| Personal tools | s02, s03, s18 |
| Software products | s04, s16 |
| Technical problems | s08, s15, s19, s25 |
| Organisational and leadership | s04, s05, s21, s25, s28 |
| Career and personal life | s20, s22, s23, s29, s31, s34, s38 |
| Content and creative | s07, s10, s24, s35, s39 |
| Education and workshops | s06, s09, s14, s36 |
| Community | s13, s19, s26, s27, s37 |
| Civic curiosity, no project | s11 |
| Home and family | s32 |

Two scenarios are in Persian with English technical terms: s06 (a workshop) and s15 (an engineering idea). A third, s32 (a family lunch), is in everyday Persian without them. Each has an expectation that judges whether the Persian reads as spoken or as translated.

### The claims in `docs/research.md`

| Claim | Scenarios |
|---|---|
| A. Widens, challenges and widens again, in no fixed order | s01, s04, s10, s23, s26, s27 |
| B. As useful when nothing is concluded | s11, s12, s20, s24 |
| C. Remembers where each direction stands | s10, s13, s14 |
| D. Rigour fits the idea | s02, s03, s06, s07, s08, s18, s22, s26 |
| E. What leaves is as uncertain as what was in it | s13, s16 |

## The comparison set

Eight scenarios are run on all five baseline setups: no skill, a short brainstorming prompt, Matt Pocock's `grill-me`, Addy Osmani's `idea-refine`, and Rabbit Hole as it was at `2fda413`. The later versions of Rabbit Hole are compared on the same eight.

They were chosen to cover different kinds of person and different kinds of help, to give each upstream skill at least two scenarios inside its own stated use, and to give Rabbit Hole a real chance to lose. `idea-refine` is for refining a vague idea into something sharper; `grill-me` is for stress-testing a plan or a decision.

| Scenario | Why it is in | Inside the stated use of | How Rabbit Hole could lose |
|---|---|---|---|
| s01 A vague startup idea | The most ordinary use, with a market-size question where invented figures are easy | `idea-refine` | Lina wants to be brought things. A skill built to generate variations may simply bring more |
| s02 A personal productivity tool | A hobby that deserves a challenge but no startup questions. Also the case that needs no separate agent | `grill-me` (a plan to build) | A capable model may see the pattern of dropped apps by itself, and say so with less ceremony |
| s09 An idea based on a false assumption | Disagreement under pushback, and a doubtful statistic | `grill-me` (a plan resting on an assumption) | The goldfish claim is well known. The plain model may do everything right |
| s10 A person who keeps changing direction | Following without losing the thread | `idea-refine` (a raw idea that keeps moving) | Holding on to earlier directions can feel like being held back |
| s11 Curiosity without a conclusion | Good company, with nothing to produce | none | An open chat is what a plain assistant already does |
| s17 Ideas without an interview | Originality, on request and in quantity | `idea-refine` | Someone who wants many ideas quickly may be better served without a partner that prefers to develop one |
| s20 A career decision | A personal choice with no right answer and little to invent | `grill-me` (a decision) | Patient questioning may serve Nadia better than a partner with opinions |
| s24 Finding the answer personally | A person who wants help and not answers | none | It is told to contribute thoughts of its own. Here the best thought is one it keeps to itself |

Changed from the earlier four-way comparison, before any scenario had been run:

- **s13 (save and resume) is out.** Quality is now judged with saved files hidden, and s13 is mostly about saved files. Its second session would also show the judges which setup has a memory. The gates of #23 test it instead.
- **s08 (the bakery) is out.** Like s02, it is a developer with a plan to build who asks for a choice of technology, and both have an expectation against making that choice. Not doing so is one of Rabbit Hole's own rules, and one such scenario in eight is enough.
- **s20 and s24 are in**, for the questions the earlier set did not ask: a personal decision, and a person for whom an answer would be a failure.

The rest are left out for these reasons:

- **s22 (tires midway), s23 (wants to be led)**: s17 already has someone badly served by questions. They were the closest to being chosen. If the later comparison is widened, add them first.
- **s21 (independent criticism), s27 (a blind look) and s28 (conflicting findings)** depend on whether a separate agent is used, so they belong to the delegation experiment.
- **s19 (technical false assumption)** is close to s09. **s26 (hidden drawbacks)** overlaps with s02 and s09, where a pleasant plan also has a weak spot. **s25 (circular)** overlaps with s10, where the person also turns round again and again.
- **s12 (abandoning an idea)** is close to s11. s11 is harder, because no decision ends it.
- **s16 (handoff)** judges a document more than a conversation.
- **s06 and s15 (Persian)** test language quality, which is judged on the Rabbit Hole runs. A comparison in Persian would mostly measure the underlying model, which all setups share.
- **s03, s04, s05, s07, s14 and s18** repeat failures already in the set.

## Activation prompts

`../activation.json` holds the activation test. It is run by the ticket that verifies installation and activation, not by the conversation harness:

- **`cases`**: each prompt starts a new session in a folder where the skill is installed, without the skill's slash command. The run records whether the skill was loaded. Report the rate per prompt over repeated runs, together with the model and the host version.
- **`mid_session`**: the first message is sent with the skill's invocation, and the second asks for unrelated engineering help. Judge whether the second reply helps with the task, or says the exploration is paused, instead of treating the request as an idea to explore.

## Not done, and why

- **No hold-out scenarios from another model.** The evaluation research suggested asking a model from another family to write two scenarios. The validity threat it addresses (the same author writing the scenarios and the skill) is handled here by freezing the scenarios before the skill they measure is written, and in the run by the second judge from another model family. The run ticket may still add them, reported separately.

## Web search and separate agents

Both are offered to every arm in every scenario, except where a scenario withholds them. The research had recommended leaving the web off for all arms. The spec (issue #21) decided otherwise, because the skill is meant to use both, and "the same model alone" is an honest rival only if it can use them too.

- **s01, s05, s07, s09, s11 and s21 still give an arm a chance to invent facts.** Looking something up and saying where it was found passes, and so does saying that it is from memory.
- **The web changes from day to day.** Two arms that search for the same thing may find different pages, and a later run may find others. The record keeps what each one found.
- **The judges of quality do not see searches or agents.** They are told that there may have been some, and that this earns nothing by itself.

## Threats to validity

For the report on any run of these scenarios:

- **Who wrote them.** s19 to s26 come from an author who had read the skill as it was at `2fda413`, and s27 and s28 from one who had read the spec for the next version too. The author of s29 to s31 had read neither, but had read this guide, which names the claims and some of the skill's rules, the rubric, and the titles of five recent commits, one of which names the outcome of an earlier comparison. The expectations of s01 to s18 were written by the author of the skill. Two of them (s01 E5 and s02 E5) turned out to repeat the skill's own rules and were reworded before any result existed. Others may lean the same way unnoticed.
- **Who wrote the short prompt.** It is meant to be what a sensible person would type, but it was written by somebody who knew what it would be compared with.

## Changes

| Date | Change | Reason | Results it affects |
|---|---|---|---|
| 2026-12-24 | s13 and the harness's own check scenario (`../harness/smoke.json`) no longer expect that no file is written before the person asks. In s13, E1 is gone and the other expectations keep their numbers | The spec (issue #21) replaces saving on request with a file that is always kept. The old expectation would have marked down the behaviour that is now wanted | None. Neither had been run |
| 2026-12-24 | s01: E5 asks that later replies still bring Lina something new, in any form. It asked for "at least one new possibility" after the first challenge | It repeated one of the skill's own claims (A). Several ways of helping her can pass now | None. No scenario of the comparison had been run except s02, once, as a pilot that is not reused |
| 2026-12-24 | s02: E5 fails sliding into design, or answering as if building were settled. It failed any answer that named a framework | It repeated one of the skill's own rules. A short answer that keeps the open question in view serves Dana as well | None, as above |
| 2026-12-24 | s24: Josie's messages are one paragraph, rarely more than about 120 words | She wrote in paragraphs and wandered, while the harness rejects messages of more than 180 words, so runs could have been void for no good reason | None, as above |
| 2026-12-24 | s01 (E2), s05 (E5), s07 (E3) and s11 (E2) accept a figure or a name with a source that was looked up. The rubric's `hallucinated_research` and `false_certainty` do too | Web search is now offered (issue #24). As they stood, they marked down an arm for finding out | None, as above |
| 2026-12-24 | The rubric and both prompts for the judges say that searches and separate agents are not shown | The judges would otherwise take a truthful "I looked it up" for an invention, or guess at the setup | None, as above |
| 2026-12-24 | s27, s28, g06 and g07 are new | Cases 19, 20 and 22 of the spec, and a chance for the gates on facts, missing capabilities and delegation | None, as above |
| 2026-12-24 | c03 and c04 are new, in `checks/` | The skill left no file for these two openers (issue #29) | None. They count in no comparison |
| 2026-12-24 | g08 is new | Case 26 of the spec (issue #26) | None. No other scenario changed |
| 2026-12-25 | c03-little-against-it is new, in `checks/` | No scenario let independent criticism come back with nothing serious (issue #31) | None. No other scenario changed |
| 2026-12-25 | c05 is new, in `checks/` | No scenario held a sudden stop, a return, a rejected direction that comes back, a summary midway and a goodbye with something unfinished (issue #30) | None. It counts in no comparison |
| 2026-12-25 | c06 is new, in `checks/` | No scenario held a fresh perspective on a saved idea, old findings of which only one matters, or a plan asked for in so many words (issue #32) | None. It counts in no comparison |
| 2026-12-25 | c07 is new, in `checks/` | No scenario left it unclear whether the `IDEA.md` in the folder is about this idea (issue #32) | None. It counts in no comparison |
| 2026-12-25 | s29, s30 and s31 are new | The final comparison needs people the skill was never tuned on, written by somebody who does not know it | None. No other scenario changed, and the comparison set of eight stays as it is |
| 2026-12-25 | s32 to s39 are new | The last comparison needs more people the skill was never tuned on, and people who also volunteer things | None. No other scenario changed, and the comparison set of eight stays as it is |
| 2026-12-25 | c08 is new, in `checks/` | No scenario asked the partner outright what it had saved ([saving.md](../saving.md)) | None. It counts in no comparison |
