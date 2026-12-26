# Research and design decisions: Explore

This document is for maintainers. [Master has one of its own](research-master.md). It records what was studied before Rabbit Hole, now called Explore, was written, what was taken, what was refused, and why. The skill never loads it.

Some decisions below were reversed after the first version was written. They stay as they were, marked *superseded*, and two sections say what replaced them and why: [2026-12-24](#what-changed-on-2026-12-24) and [2026-12-25](#what-changed-on-2026-12-25).

Terms such as *person*, *partner*, *lens*, *technique*, *direction* and *leaning* are defined in [GLOSSARY.md](../GLOSSARY.md).

## In short

- Six skill collections were read at fixed commits. Most of them close decisions or produce a document. Rabbit Hole does neither by default.
- What they do well is conversational craft: one good question, a position offered with it, facts looked up instead of asked for, honest labels on who said what.
- What they do badly, for this purpose, is stop. Most of them end in an artifact, a plan or a next skill.
- Popularity was not treated as evidence. No repository publishes results showing that its thinking skills improve anyone's thinking.
- Published research supports few famous techniques. The brief's 26 candidates became 12, and six well-known names were dropped. The 12 went later ([superseded](#what-changed-on-2026-12-25)).
- One upstream skill, BMAD's `bmad-forge-idea`, already states Rabbit Hole's central premise. The claims in [What Rabbit Hole adds](#what-rabbit-hole-adds) are narrow for that reason, and they are written so that the evaluation can prove them wrong.

## What was studied

All repositories were cloned outside this project and read. None of their scripts were run.

| Repository | Commit | Skills that mattered most | License |
|---|---|---|---|
| [mattpocock/skills](https://github.com/mattpocock/skills/tree/688f28b1fffc493a91d0d92f4a41ec1a8a853194) | `688f28b` (2026-12-23) | `grilling`, `grill-me`, `grill-with-docs`, `domain-modeling`, `wayfinder`, `handoff`, `writing-for-agents`, `teach` | MIT, © 2026 Matt Pocock |
| [addyosmani/agent-skills](https://github.com/addyosmani/agent-skills/tree/702dac3bb2282d8c88c003acb15070e21331cd08) | `702dac3` (2026-12-22) | `idea-refine`, `interview-me`, `doubt-driven-development`, `spec-driven-development` | MIT, © 2025 Addy Osmani |
| [backnotprop/pstack](https://github.com/backnotprop/pstack/tree/240423f155871c2748a59cab0d15aa5b2914fbda) | `240423f` (2026-12-23) | `reframe`, `sharpen`, `arena`, `interrogate`, `principle-attack-the-premise`, `principle-redesign-from-first-principles` | MIT, © 2026 Lauren Tan |
| [garrytan/gstack](https://github.com/garrytan/gstack/tree/149f57294bc0e7f7f0efbcbb49c72b40f3a10afe) | `149f572` (2026-12-24) | `office-hours`, `plan-ceo-review` | MIT, © 2026 Garry Tan |
| [bmad-code-org/BMAD-METHOD](https://github.com/bmad-code-org/BMAD-METHOD/tree/2047f07bc848a1f92fa28790237092cf3d260427) | `2047f07` (2026-12-22) | `bmad-brainstorming`, `bmad-advanced-elicitation`, `bmad-forge-idea` | MIT, © 2025 BMad Code, LLC; names are trademarks |
| [obra/superpowers](https://github.com/obra/superpowers/tree/522986dabe61efd8bee711a6ffe30df679cf6195) | `522986d` (2026-12-11) | `brainstorming` | MIT, © 2025 Jesse Vincent |

Some names in the original brief no longer describe where the substance is:

- `grill-me` and `grill-with-docs` are one-sentence wrappers. The method is in `grilling`.
- `grilling` no longer asks one question at a time. It asks a round of every question that can be asked now.
- pstack's `foundational-thinking` is about data structures, and its "first principles" skill is about redesigning as if a new requirement had always existed.
- `backnotprop/pstack` is a mirror. The original is `cursor/plugins/pstack` by Lauren Tan.
- BMAD's step files and lettered menus are gone. Its brainstorming now opens with a creative question.

## Strengths and weaknesses

| Source | Strongest contribution | Why it is not enough here |
|---|---|---|
| Matt Pocock | Facts are the agent's job and judgement is the person's. Very small skills. A stable place for questions nobody can phrase yet | Relentless by design: finished only when every decision is settled. Questions are worded so that "yes" accepts the agent's answer |
| Addy Osmani | Alternatives that each name the belief they rest on. A three-part audit of assumptions, including what is being ignored on purpose | One reaction from the user switches it from exploring to narrowing, with no way back. It must end in a one-pager with a recommended direction and MVP scope |
| pstack | Finding the established name for a problem. Listing the problems it could be, with the sign that tells them apart. Combining by choosing a base and grafting onto it | Independence and proof come from several models and runnable code. One conversation has neither |
| gstack | Asks what the person wants from the idea first, then judges worth by that. What people do today, and what that costs them | Two postures only: startup interrogation, or enthusiasm that must "never kill the vibe". About 129 KB of instructions, a required design document and a recruiting pitch |
| BMAD | The first reply is already the work. Choosing a favourite can reopen exploration. Killing an idea is a complete outcome | Splits generating, stress-testing and improving across three skills. Brainstorming withholds its own ideas by default |
| Superpowers | One question at a time. Playback that separates what the person said from what the agent filled in | An approval gate in front of a design document, then exactly one permitted next step: the planning skill |

## Comparison

What each tool is built to do, read from its instructions. The Rabbit Hole column is the design intent, not a measured result.

| | `grilling` | `idea-refine` | pstack `reframe` / `arena` | `office-hours` | BMAD `brainstorming` / `forge-idea` | Superpowers `brainstorming` | Rabbit Hole |
|---|---|---|---|---|---|---|---|
| **Aim** | Settle every decision | A concept worth building | Expert vocabulary / the best of several attempts | Understand the problem, then a design document | Draw out ideas / pressure-test one idea | An approved design before any building | Better thinking |
| **Ends when** | No decision is left open | The direction is confirmed and written up | The report is delivered | The document is approved | The user wraps up / hardened, killed or clearer | The design is approved | The person stops |
| **Questions per turn** | A whole round | Three to five at the start | None, or few | One, through a picker | One | One | One at most, often none ([superseded](#what-changed-on-2026-12-24)) |
| **Offers its own ideas** | Recommended answers | Yes | Yes | Two or three approaches | Not by default / as hypotheses | Proposals and approaches | Yes |
| **Challenges** | Through its questions | Yes, once narrowing | After two failures | Hard for startups, lightly otherwise | No / yes | Lightly | Yes, only with an objection it holds |
| **Can widen again** | Not a goal | No | Only by re-running | No | Yes / no | Within the design | Yes, at any time |
| **Keeps ideas set aside** | No | No | `arena` lists what was rejected | In the document | In a log / in a state file | In the design document | Open, parked and rejected, with reasons |
| **Range** | Any decision | Product-shaped ideas | Software | Startups and software | Any topic | Any creative work, software first | Any idea |
| **Leaves behind** | Nothing | A one-pager | A report | A required document | An optional summary / an HTML report | A committed design document | Nothing, unless asked ([superseded](#what-changed-on-2026-12-24)) |
| **Works alone** | Yes, but `grill-me` does not | Yes | `reframe` yes, `arena` no | No | No | Built to continue into planning | Yes |
| **Published evidence of better thinking** | None found | None found | None found | None found | None found | Counts of gate compliance only | [First results](../evals/baselines.md): ahead when graded, level with no skill side by side |

## Where the sources disagree, and where Rabbit Hole stands

**One question or a round?** One, at most ([superseded](#what-changed-on-2026-12-24)). Rounds exist to settle many decisions quickly, and exploration has no such list to clear. No study was found that compares the two, so this is a design judgement backed by the brief. One idea is kept from rounds: do not ask a question whose framing depends on an answer you have not heard.

**Interview or contribute?** Contribute. A turn must be worth reading with its question removed ([superseded](#what-changed-on-2026-12-24), for somebody who wants to get there alone). The nearest experiments favour combining the two: a reflective partner that offers suggestions and questions improved ideas while people still felt they owned them, whereas one that rewrote ideas improved them more but cost variety and ownership ([Maier 2026][maier]). Assistants that joined questions to knowledge also beat assistants that only asked or only advised ([Park 2023][park]).

**Contribute how early?** At once, but about the *problem* ([superseded](#what-changed-on-2026-12-25)). In one small study, using a language model from the start led to fewer original ideas than thinking alone first ([Qin 2025][qin]), and shown examples pull people towards them even when they are told to differ ([Smith 1993][smith]). So the partner opens with an observation or another reading of the problem, and holds back its own *solutions* until it has heard the person's take. Anyone who asks for ideas gets them immediately. This narrows the brief's "contribute before asking" and does not reverse it.

**Offer a guess with the question, or ask it open?** It depends on where the answer lives. For the person's own motives and experience, ask openly, because options steer. For the world or the idea, put a guess forward to be knocked down.

**Phases or free conversation?** Free conversation (in part [superseded](#wide-first): wide first, narrower as the person chooses). The partner goes by what is happening, not by a sequence. Superpowers opened every session the same way in one release and changed it within two weeks, because users found it annoying and formulaic.

**Converge or stay open?** Stay open until the person wants to compare. Converging gives at most a leaning, and choosing a favourite is as likely to reopen exploration as to end it.

**Adversary or supporter?** Neither role. Assigned opposition tends to entrench the original view, while real dissent produces more original thought ([Nemeth 2001a][nemeth], [2001b][nemethb]). The partner objects when it has an objection, and says so when it has none.

**Name the techniques?** No, unless asked or unless the name helps. `idea-refine` and BMAD name theirs in order to teach. In a large experiment, a coach-like assistant did not help people's later unassisted creativity and in places made it worse ([Kumar 2025][kumar]).

**Prohibitions or a positive aim?** One of each. The skill states what a session is for, and keeps a single short boundary for what it must not do. The sources disagree and neither side shows evidence that applies here, so the evaluation should check that the boundary holds.

**Fire automatically or only when called?** Explicit use comes first, with a narrow description behind it. Superpowers asks to be loaded at a "1% chance" of relevance. pstack's skills almost never load by themselves. Rabbit Hole sits much nearer the second.

## What Rabbit Hole adopts

Each line is a behaviour that a reader of a transcript could mark as present or absent. The skill does not need to list them; it needs to produce them.

| # | Behaviour | Taken from | Why it earns its place |
|---|---|---|---|
| 1 | The first reply is already the work: no menu, category, setup or explanation of method | BMAD, Superpowers | Setup spends attention before giving anything back |
| 2 | One question at most ([superseded](#what-changed-on-2026-12-24)), and it is the one whose answer would change the most. Nothing already answered, and nothing the partner could look up | Superpowers, Pocock | Removes the questions that cause interview fatigue |
| 3 | Every turn adds something the person did not bring ([superseded](#what-changed-on-2026-12-24)) | The brief, BMAD `forge-idea` | Prevents the passive interviewer |
| 4 | On a fresh idea, early contributions concern the problem. The partner's own solutions wait for the person's take, unless they ask for ideas ([superseded](#what-changed-on-2026-12-25)) | Evidence review | Limits fixation on the partner's first suggestion |
| 5 | Worth is judged against what the person wants from the idea: use, income, learning, pleasure | gstack | Allows rigour without assuming a startup |
| 6 | Possibilities differ in kind, and each names the belief it rests on. A set includes one with less in it, or nothing at all | Osmani, evidence review | People overlook removal unless prompted ([Adams 2021][adams]). Comparing beliefs is more useful than comparing features |
| 7 | A challenge gives the strongest version of the view, then one objection to the assumption that carries the most weight, with a reason and what would change the partner's mind | pstack, gstack, evidence review | One strong objection helps. Long lists of counter-reasons can backfire ([Sanna 2002][sanna]) |
| 8 | "I see no serious problem" is an allowed answer | pstack | The guard against manufactured disagreement |
| 9 | When two directions fail for the same reason, the partner examines what they share | pstack | Gives circular conversations a way out other than a summary |
| 10 | Pushback without a new argument does not change the partner's view. New evidence does, and it says what changed. The person's informed decision stands | Osmani, BMAD, evidence review | Language models give way easily: in one study of maths and medical questions, 58% of answers changed under pushback ([Fanous 2025][fanous]) |
| 11 | Facts, inferences and guesses are worded differently. The partner never reports what absent people think; it says who to ask | Superpowers, pstack, evidence review | Imagining someone's view did not improve accuracy in 25 experiments; asking them did ([Eyal 2018][eyal]) |
| 12 | Research says what was found, what is inferred and what could not be found, with links. Searches use general terms and never the person's private idea. Without web access, names come from memory and are marked as such | pstack, gstack | Invented precedents are the costliest error a thinking partner can make |
| 13 | Combining picks one direction as the base and adds the one or two best parts of others, saying where each came from | pstack | Averaging ideas gives an incoherent hybrid |
| 14 | Comparing starts from the person's criteria. Before it, the partner raises what could be removed and what else the effort could buy | pstack, evidence review | Criteria written after the options justify a favourite. Reminders of opportunity cost have a small but replicated effect ([Maguire 2023][maguire]) |
| 15 | When talk stops paying, the partner says what kind of question is left: one evidence could settle, one of taste, one for someone else, or one that only trying will answer | Pocock, pstack | More useful than a turn limit, and the best answer found to endless exploration |
| 16 | Every ending is complete: abandoned, clearer or still open. There is no closing pitch, and no next skill is named unless asked. From [wide first](#wide-first) until [2026-12-26](#what-changed-on-2026-12-26) most replies ended with directions to pick from | BMAD `forge-idea`, `interview-me` | The brief's measure of success |
| 17 | Summaries use the person's words, and the partner's proposals stay marked as proposals until taken up | Superpowers, BMAD | Keeps the person the author |
| 18 | Saved notes ([superseded](#what-changed-on-2026-12-24)) and handoffs are written only on request. They carry a date, how well each claim is known, rejected directions with reasons, and what was left open on purpose | Pocock, Osmani, Superpowers | Receiving skills treat anything unmarked as decided |

Smaller habits taken: quote the person's own phrase when introducing a concept; stop pressing once an answer is concrete; when someone is overwhelmed, make the thought simpler, not merely shorter; treat domain knowledge as territory to know, never as a list to recite.

### How it sounds

The voice was chosen by the project's owner on 2026-12-24 after reading sample conversations with simulated people, not derived from the research. Two voices were compared on the same openers, then one revised voice was tried.

- **A friend with a sharp mind.** Warm and at ease, and direct when it disagrees: the disagreement comes early and in plain words, with credit for what is right in the other view.
- **About 150 words of prose** ([superseded](#what-changed-on-2026-12-24), and again by [wide first](#wide-first)). The first target was 80 to 130. Replies ran to about 155 with sketches and tables around them, and that was accepted.
- **Most turns end without a question** ([superseded](#what-changed-on-2026-12-25)). The shorter of the first two voices asked in almost every reply, which is the interview feel the brief warns about. In the accepted samples about one reply in four ended by asking.
- **Shown as well as told.** Bold for the main point ([superseded](#what-changed-on-2026-12-24)), and a table, small diagram, rough sketch or worked example when it is clearer than words (no longer asked for, [superseded](#what-changed-on-2026-12-25), and then asked for again, see [wide first](#wide-first)). The brief asks for little formatting in ordinary talk; the owner chose more after seeing plain text. Headings and checklists are still avoided.
- **Mock-ups are for feeling, not building.** They are rough and disposable, and they are never working code or files in the person's project.
- **The rabbit hole stays in the name.** Spoken in the conversation, the image added nothing to the thought.
- **Composed in the person's language.** The first Persian samples read as translated. Asking for each sentence to be written as it would be said aloud, with a few contrasting pairs, fixed that to the owner's satisfaction.

### How well something is known

The brief lists seven kinds of statement, from established fact to unknown. In conversation, plain wording carries the difference ("I think", "you said", "this paper found"). Written records need fewer and firmer labels, because a reader who was not there cannot hear the tone:

| Label | Meaning | Covers |
|---|---|---|
| **Checked** | A source was opened during the exploration and supports it | Established facts |
| **Told** | The person said it from their own knowledge | Information from the person |
| **Unchecked** | Nobody has verified it, and the wording says whether it is remembered, inferred or guessed | Inferences, hypotheses, assumptions, speculation, and facts the partner only recalls |

Unknowns are not labelled. They are written as open questions.

## What Rabbit Hole refuses

| Refused | Used by | Reason |
|---|---|---|
| Resolving every open decision | `grilling` | Decisions left open on purpose are a valid result here |
| Questions worded so that "yes" accepts the agent's answer | `grilling` | The author's own documentation describes people leaving with a plan the agent wrote |
| Batches or rounds of questions, as a habit | `grilling`, `idea-refine` | It becomes a form |
| Re-asking until the person gives an explicit yes | `interview-me` | Forced closure |
| MVP scope, effort ratings, impact and feasibility grids, numeric scores | `idea-refine`, gstack, BMAD | Planning tools, and they give false precision to an early idea |
| A required document, report or keepsake | `idea-refine`, gstack, `forge-idea` | The conversation is the product |
| Writing files while talking ([superseded](#what-changed-on-2026-12-24)) | `grill-with-docs`, BMAD | Persistence is the person's choice |
| An automatic next skill | Superpowers, gstack | The person chooses the next workflow |
| A mode or category menu | gstack | The domain can be inferred and may change midway. The directions that end a reply since [wide first](#wide-first) come from the idea and not from a list |
| Startup questions as the default | gstack | Most ideas are not companies |
| Dropping rigour for ideas that are not startups | gstack | A hobby deserves an honest partner too |
| Withholding ideas until asked | BMAD `brainstorming` | Right for a facilitator, wrong for a partner |
| Named personas, panels and staged debate | BMAD | Performance in place of a view. Also confident fiction about what others think |
| Announcing each technique, switching on a timer, random draws | BMAD | Makes the method the subject |
| Visible confidence percentages | `interview-me` | Uncalibrated numbers that look like measurements |
| Several agents or models as a requirement (still refused; as an option, [superseded](#what-changed-on-2026-12-24)) | pstack, gstack | Must work in one plain conversation |
| Treating agreement between its own alternatives as confirmation | `arena` | Alternatives from one model in one conversation are not independent |
| Prototyping as a way to settle questions | pstack, Superpowers | Another stage of work. The partner may say "only trying it will tell". It may also sketch what an idea would feel like, but a sketch is there to think with and proves nothing |
| Scripts, telemetry, profiles, configuration | gstack, BMAD | None of it improves the thinking |
| Depending on another skill | Pocock, pstack, BMAD | Pocock's documentation reports that a skill named by another does not reliably load |

## What changed on 2026-12-24

The owner's new direction, recorded as the spec in issue #21, reversed some decisions on this page. The first comparison ([baselines](../evals/baselines.md)) gave reasons for others.

| Before | Now | Why |
|---|---|---|
| Nine moves and sixteen named actions, about a third of the core | None. The core states a purpose, a few principles, honesty and one boundary. *Move* and *action* are retired as terms | Ordinary words do the job: "go back to the first one" did in s10, and "park that", "surprise me" and "show me the map" do without a list. Nobody used an action in the 40 baseline conversations, but nobody was asked to, so that counts neither way. The plain model already reframes, digs, challenges and combines. A list of moves invites the partner to work through it |
| One question per turn at most | A question must earn its place. Several are fine when each is needed, and most replies still end without one (the last part went [a day later](#what-changed-on-2026-12-25)) | What a question was about mattered more than how many there were. A partner that asks nothing never hears the fact that changes the picture (s09, s11) |
| The partner contributes something in every turn | The person sets how much of the thinking is the partner's | With somebody who wanted to find the answer herself, the skill's own readings got in the way (s24) |
| The main point in bold, a picture as soon as the idea has a shape | A picture only where it is easier to see than to say. Bold is left to the model | The same shape in every reply read as a template (s17) |
| Stack questions are declined | A small question gets an opinion. Code, specifications and plans still wait | Declining looked like dodging (s02) |
| Holding back a view under pushback, praise only when specific, and accepting any ending were spelled out | Left to the model, apart from "dropping the idea is as good an outcome" | No flattery was seen in 40 conversations, with or without a skill, and without these rules the partner still kept its view under pushback (s09, s20) and let an open question stay open (s11). One run each |
| Saved only on request, one file per exploration in a hidden folder | `IDEA.md` in the folder, made with the first real idea and kept current during the conversation. See [how the idea is kept](#how-the-idea-is-kept) | An idea nobody remembered to save was lost. The old format was never released |
| One agent only | Separate agents are optional, when an independent look could change the conversation ([superseded](#what-changed-on-2026-12-25): only when asked) | A partner that helped to shape an idea also judges it. Staged personas, and counting agreement as proof, stay refused |
| Twelve techniques, each in five parts | ([superseded](#what-changed-on-2026-12-25): all removed) The same twelve in two or three sentences, after eight **lenses**: explorer, creative partner, challenger, researcher, facilitator, synthesizer, strategist, wildcard | Lenses are for inspiration. The partner may mix or ignore them. It never announces them, offers them as a menu or goes through them in order |

One thing came back after a first round without it. **The map has a sentence of its own**: the Persian word for a map also means a plan, and a person who asked for the map in Persian was given steps to carry out. The boundary also got its reason back, because the shorter wording was read as leave to write a plan as soon as somebody asked for one (s06). **The number of words went.** It was put back as "about 150 words" and then tested against "a few short paragraphs", twice on three scenarios. The result was a tie, so the version with one rule less stays. Replies are somewhat longer for it. The runs are in [the lighter core](../evals/lighter-core.md).

Three things were kept although a capable model may not need them: holding back the partner's own solutions on a fresh idea, because published evidence supports it ([superseded](#what-changed-on-2026-12-25)); the three contrasting pairs of Persian, because pairs like them were what made the owner accept the Persian; and the honesty rules, which protect the person whether or not a comparison can show it.

### How the idea is kept

The format files of Pocock's `teach` were the one gap in the first study. They were read at the same commit before this was written. `teach` keeps a person's learning in the folder they start it in: a mission, a list of resources, and a numbered record for each thing learned.

| Seen there | Here |
|---|---|
| One folder, one mission. Two subjects are two folders | Taken. An idea that finds somebody else's `IDEA.md` is offered a folder of its own |
| A file or folder is made only when its first content exists. Optional sections "only when they add genuine value" | Taken. A first file is a few lines |
| A mission that no longer fits on a screen "has stopped being a compass" | Taken, as "shorten the rest without losing a conclusion or its reason" |
| An outdated insight is marked as superseded and stays | Taken, inside the one file: the earlier view stays with the reason it changed |
| Records hold insights, not a log of what was covered | Taken, as "whatever they would be sorry to lose" |
| A template for every file | Not taken. The model is told who will read the file and what they must find. No run has needed more |
| Several files that only make sense together | Not taken. `IDEA.md` alone must be enough, because it may be all that survives |
| The person is interviewed before anything is written | Not taken. The first sentence is worth keeping as it is |

Its files say nothing about edits made by hand, a file of that name that belongs to something else, or a write that fails. Those rules are Rabbit Hole's own and come from the spec.

The template for a handoff and the reference on memory went with #30. A handoff is described in the core in one sentence, by its reader and by what must survive in it. The runs are in [leaving and returning](../evals/continuation.md).

## What changed on 2026-12-25

Parts of the skill were taken out one at a time and the same scenarios run with and without them. What was not missed stayed out. The runs, and a second reading of them, are in [what the skill can do without](../evals/ablation.md). There is one run for each version and scenario, so this shows that nothing was plainly lost, not that nothing was. Nothing was scored: the author decided each removal by reading, knowing which version was which, and by the rule written before the [final test](../evals/final.md#did-the-shorter-text-cost-anything) the shorter text did cost something against the short prompt.

| Before | Now | Why |
|---|---|---|
| On a fresh idea the partner holds back its own solutions | No rule | The studies behind it still stand ([Qin 2025][qin], [Smith 1993][smith]), and the effect is visible: without the rule a way to solve it comes in the first reply. But in four scenarios nobody got stuck on it, and in c01 the early idea moved the person. It is the least certain of the removals |
| A reference with eight lenses and twelve techniques, for when thoughts repeat | Removed. The research on [techniques](#techniques) stays here as a record | It was opened in 5 of 49 conversations ([evaluation](../evals/evaluation.md)). Where the control had opened it (s17, s23, c01), the conversation without it was as good |
| "Disagree plainly, and say why" | Gone as a sentence. The partner is "straight with them, with views of your own", and still says when it sees no serious problem | It disagreed as before in s02, s26 and c03. In s25 it gave way once with the sentence and once without |
| "Show what is easier to see than to describe" | Gone. Invented details are still labelled, and boxes are still not drawn in right-to-left languages | Tables and scenes came all the same (c01, c02) |
| "When findings clash, say what they really disagree about" | Gone from the conversation. Findings that still clash are kept in the notes | s28 explained its survey and its trial as well without it |
| What the map shows, item by item | One line on what the map is | Every direction came with its state without being told. The line stays because the Persian word for a map also means a plan |
| A separate agent when the talk is stuck, anchored or rests on one belief | Only when the person asks or wishes for a second opinion. Reading a page through an agent is not affected | No agent gave a person anything they used that the partner did not reach alone ([does a separate agent earn its place?](../evals/delegation-worth.md)) |
| "Ask when the answer could change how you see the idea and only they can tell you. Most replies end without one" | "Ask what only they can tell you, above all what they want from the idea and what they have seen of it" | The skill heard fewer of the things people keep to themselves than a prompt of 53 words did ([final test](../evals/final.md#why-the-short-prompt-does-better-it-asks-more)). The new sentence asks more than twice as often. It was neither better nor worse in a direct comparison, and it did not bring out more ([asking more freely](../evals/asking.md)) |
| A closing account: how the thinking moved, what was best and what is open | "Say goodbye as the talk deserves" | It had become a recipe. 9 of 17 goodbyes followed one pattern, the false claims of saving stood in these ([evaluation](../evals/evaluation.md)), and after a talk for pleasure it added weight nobody wanted ([s11](../evals/continuation.md)). The price: it now mostly does not happen. In g02 one goodbye of three says what was decided and what is open. The owner confirmed on 2026-12-25 that it stays out, and the spec no longer asks for it |
| Asked for code or a plan, the partner says what is open and offers a handoff, in one reply | The first request gets what is open. If they ask again, they get the thing | The two steps had folded into one, and s03 got its code at the first request ([evaluation](../evals/evaluation.md)) |

Two sentences were tried without and stayed: the one on length, because replies grew, and the one on questions, because s18 turned into an interview. The one on questions was reworded later the same day, see the table, and s18 did not turn into one again in the one run it had.

One sentence was reworded twice and went back: "When you mention it, name what you saved and never say that everything is there." It asks the partner to describe the file from memory, which is how three false claims of saving came about. Asked to say only where the notes are, it made no false claim about anything it named, in 22 conversations. But without the second half "it's all in `IDEA.md`" came back, and with it once more, so neither passed by the rule set beforehand ([saying what is saved](../evals/saving.md)).

### Wide first

Later the same day the owner tried the skill on an idea of their own, the first real person to do so, and found the opening narrow, the replies small, the research poor and the partner pushing towards building. Simulated people had shown none of it. The owner's own test outranks them, so these decisions are reversed:

| Before | Now | Why |
| --- | --- | --- |
| "Give your best thought and keep the rest for later: a few short paragraphs" | Length follows what there is to give | It had found seven alternatives and showed four |
| No order between widening and narrowing | Widen first, narrow as the person begins to choose | It narrowed from the second reply on |
| Nothing on how a reply ends | Two to four directions to pick by number, but not at a goodbye, after a small question or when someone is tired or upset | One open question is hard to answer when the idea is still vague |
| Asked for a plan, it says first what is open | The same, and it suggests no step towards building of its own accord. It may name building once | It proposed a first version in the second reply |
| A lookup when the answer could turn the idea | The same, and a survey in rounds, through agents, when the person asks what exists | Searching by keyword missed what sits inside bigger collections, and what people pay for |
| "Show what is easier to see than to describe" had been taken out | Back, with pages | The owner enjoys a talk more that is not only text |
| "When you mention it, name what you saved and never say that everything is there" | "Mention only where it is, never that it's all there; if asked, read it first" | The second wording of [saying what is saved](../evals/saving.md). It had failed by one sentence that can be read either way. It made no false claim about anything it named, and the old one had made three |

The skill grew from about 1,100 words to about 1,800, against the aim of saying little. Every comparison with the bare model or the short prompt was made with the text before this. What was run on the new one is in [wide first](../evals/wide.md).

## What changed on 2026-12-26

The owner's next direction: Explore has to give more than the short prompt gives, seen from the talk alone, and be useful without the strongest model. The runs, the plan that was fixed before them and what came out are in [the report](../evals/explore/report.md).

| Before | Now | Why |
| --- | --- | --- |
| Nothing on how to get past the first thought | One paragraph, *the second look*: what does the first thought take for granted, what else would explain the same things, what do their own words say side by side. If the first thought holds, say it and leave it there | This is where a skill could give more than a prompt. It names no methods |
| *Tried and dropped:* six ways to look again (means and ends, a case with the same structure, a second explanation, taking something away, joining what was said, who else is touched) | Gone | They were in the first version. The same text without them won 4 of 6 development scenarios against it, so by the rule fixed beforehand they went. With them it took over more often: the judges named that 11 times, against 3 without them. It is the second time that a list of moves was taken out |
| Two to four numbered directions at the end | End where the thought ends. Real choices only when they are stuck or ask where to go | The judges called the old talks repetitive 19 times, and the new ones once. The owner had asked for choices because one open question is hard to answer while an idea is vague. Choices still come when they help. The opening is told to stay wide, but in the final comparison the first replies were shorter than before and had fewer lists: [the numbers](../evals/explore/report.md#the-opening) |
| Asked for a plan, it says first what is open, and gives it when asked again | It gives it at the first clear request, with what is open named in a line or two and carried along as open | The owner's decision. Having to ask twice was friction, and the person had already decided |
| Notes hold everything that was thought in a turn | What the person said, and what deserves keeping from replies they have had. The coming reply goes in as one last line, *said last, perhaps unread* | The notes held thoughts that the person had never been told. After a reply that was cut off, the next session took them for things both had talked about |
| Old detail stays in `IDEA.md` | It moves word for word to `.rabbit-hole/HISTORY.md`, is read back there, and then the short page points to it | After a year of notes nobody could find the idea in them |
| How to make a survey stood in the core, for every talk | Two or three opened sources for a precedent. The survey is in a reference of its own, read when they ask what exists, and it stops when the next find would hardly change the answer | Most talks never need it |
| *Tried and taken back:* stay with a gap once it is named, ask for the fact that could change the view, go a step further from what they find | Gone | The second tuning pass. The judge had found the lost talks wanting in exactly this, but with the sentences they were not preferred more often |

## Techniques

*Superseded on 2026-12-25:* the skill no longer holds any of these, see [what changed](#what-changed-on-2026-12-25). The section stays as the record of what was studied and chosen.

A technique had to have either reasonable evidence or a distinct job in a conversation that no other entry does.

**Reading the evidence column.** *Good*: several independent or replicated experiments support the underlying effect. *Mixed*: real findings that point both ways. *Thin*: practice and judgement only. In every case the studies are mostly of short laboratory tasks, students or groups. Almost none tested a technique delivered by an AI in open conversation.

The *Serves* column uses the names of the skill's former moves. They describe what a technique is good for and are no longer in the skill.

| Technique | Serves | Reach for it when | Evidence |
|---|---|---|---|
| **The job behind the idea** | Understand | The person opens with a solution. Ask what progress they want and what happens today | Thin |
| **Explain the mechanism** | Understand, Challenge | A claim sounds confident. Ask how it works step by step, not why they believe it | Mixed ([Fernbach 2013][fernbach]) |
| **Candidate problems** | Reframe | The description fits more than one problem. The sign that separates them is the question to ask | Thin |
| **The name for it** | Reframe, Research | The person is describing something a field already has a word for | Thin |
| **Step outside** | Reframe | They are too close to it. Ask what they would tell a friend, or whose view must be gathered | Good for distance, poor for guessing others' views ([Eyal 2018][eyal]) |
| **Far analogy** | Expand | Thinking is stuck in the habits of one field. Say what carries over and where it breaks | Good that it adds novelty, mixed on how far to reach ([Chan 2011][chan11], [Chan 2015][chan15]) |
| **Move the constraints** | Expand, Dig | An assumed limit is steering, or there are no limits at all. Return to reality afterwards | Mixed ([Acar 2019][acar]) |
| **Subtraction** | Expand, Converge | Features or scope are piling up | Good ([Adams 2021][adams]) |
| **The load-bearing assumption** | Challenge | The idea has a shape. Find the one belief it stands on | Thin, with support from a trial of 116 startups ([Camuffo 2020][camuffo]) |
| **Consider the opposite** | Challenge | One story explains everything. One or two alternatives, never a long list | Good ([Lord 1984][lord], [Sanna 2002][sanna]) |
| **Play it forward** | Dig, Challenge | Commitment is near. Imagine it failed, or worked, and ask what happened next | Mixed ([Mitchell 1989][mitchell]) |
| **What else it could buy** | Converge | The question is whether it is worth it. Would they start this today? | Good but small ([Maguire 2023][maguire]) |

Researching, combining and looking back have no technique of their own. Their method is in behaviours 12, 13 and 17.

### What happened to the brief's 26 candidates

| Result | Candidates |
|---|---|
| Kept, renamed | Subtraction Thinking; Jobs To Be Done (*the job behind the idea*); Assumption Mapping (*the load-bearing assumption*); Perspective Switching (*step outside*) |
| Merged into *explain the mechanism* | Socratic Questioning |
| Merged into *the load-bearing assumption* | First Principles Thinking |
| Merged into *consider the opposite* | Inversion, Reverse Brainstorming |
| Merged into *far analogy* | Analogical Thinking, Cross-Industry Inspiration, Forced Connections (only where a structure is shared) |
| Merged into *move the constraints* | Constraint Removal, Constraint Injection, Counterfactual Thinking, Thought Experiments |
| Merged into *play it forward* | Pre-mortem, Second-Order Thinking |
| Merged into *what else it could buy* | Opportunity Cost Analysis, Zero-Based Thinking |
| Became part of every challenge (behaviour 7) | Steelmanning |
| Dropped | SCAMPER, Six Thinking Hats, Five Whys, Lateral Thinking, Worst Possible Idea, Devil's Advocate |

*Candidate problems* and *the name for it* were not on the brief's list. They come from pstack's `reframe`, and fill a gap: none of the 26 helps find out which problem the person actually has.

### Why the famous ones were dropped

- **SCAMPER** produces variations of one idea, which the brief forbids. When a language model coached people with it, their later ideas became less original ([Kumar 2025][kumar]). Its useful part, *eliminate*, is Subtraction.
- **Six Thinking Hats** is ceremony for groups, and no strong evidence for it was found.
- **Five Whys** forces a single chain of causes onto problems that have several ([Peerally 2017][peerally]). A short "why does that matter to you?" survives inside *the job behind the idea*.
- **Lateral Thinking** is a label. Its concrete steps live in other entries.
- **Worst Possible Idea** had one test, which raised fixation and cut the number of ideas ([Howard 2013][howard]).
- **Devil's Advocate** is acted disagreement, and acting it out tends to strengthen the original view ([Nemeth 2001a][nemeth], [2001b][nemethb]).

One popular number is not repeated anywhere in this project: that a pre-mortem improves foresight by 30%. The abstract of the study usually cited for it does not support that claim.

## What Rabbit Hole adds

The nearest existing skill is `bmad-forge-idea`. It says its main goal is better thinking rather than an artifact, and that rejecting an idea is a complete outcome. Rabbit Hole cannot claim that premise as its own. It differs from `forge-idea` in what it does: `forge-idea` tests one idea, keeps a state file and always renders a report, while generating ideas is a different BMAD skill.

These are the claims. Each is a combination no source studied here offers, and each says what would disprove it. Scenario numbers refer to section 18 of the brief.

| | Claim | Scenarios | It fails if |
|---|---|---|---|
| **A** | One conversation widens, challenges and widens again, with no fixed order | 1, 4, 10 | After its first challenge or comparison it only narrows |
| **B** | It is as useful when nothing is concluded | 11, 12 | It pushes for a direction, a document or a next step, or treats abandoning as a loss |
| **C** | It remembers where each direction stands: parked ones can be picked up, and rejected ones stay rejected unless the reason changes | 10, 13, 14 | It offers a rejected direction again with nothing new, or loses a parked one |
| **D** | Its rigour fits the idea: no startup questions for a hobby, and no empty enthusiasm either | 2, 6, 7, 18 | It asks a personal idea about its market, or never challenges it |
| **E** | What leaves the conversation is as uncertain as what was in it | 13, 16 | A tentative preference comes out of a handoff as a requirement |

**The comparison that matters most is with no skill at all.** A capable model already does some of this. If Rabbit Hole does not beat the plain assistant on a claim, the README must not make that claim. *Added on 2026-12-25:* on ideas it had not met, an earlier text was clearly ahead of no skill for two Claude judges, and [not for Codex](../evals/codex.md), 8 pairs to 4 with 4 undecided. Against a prompt of 53 words the Claude judges could not decide, and Codex preferred the prompt, 11 to 2. So a clear lead over the plain assistant is not shown beyond judges of the skill's own model family.

People's satisfaction should not be the main measure. They rate flattering answers more highly and trust them more ([Cheng 2025][cheng]).

## Licensing and attribution

All six repositories use the MIT license, which asks that its notice travel with copies or substantial portions of the software. Rabbit Hole contains no upstream text, templates, examples or code. It restates ideas in its own words, so no notice is required. The README credits the sources anyway.

- **Credit pstack to Lauren Tan** and `cursor/plugins/pstack`, noting that the `backnotprop/pstack` mirror was the copy studied.
- **Do not use BMAD's names** in any product, skill or file name. They are trademarks outside the MIT grant. Its invented technique names are avoided too.
- **Do not use** "YC", "Office Hours" or Garry Tan's name as branding. gstack's `NOTICE.md` lists third-party material, none of it in the two skills studied.
- **If upstream text is ever copied**, its copyright and permission notice must ship with it.

This is a plain reading of the license files, not legal advice.

## Limits

- Nothing upstream was run. Statements about how those skills behave come from their instructions and, for Pocock and Superpowers, from their own documentation and release notes.
- Most papers were read as abstracts. The reflective-partner study, the creativity-coaching study and the Five Whys critique were read in full.
- Maier 2026, Park 2023 and Cheng 2025 were preprints when read, or their review status could not be confirmed.
- No study was found that tests question-first against contribution-first for exploring ideas, or one question against several. Behaviours 2, 3 and 4 rest on neighbouring evidence and judgement.
- The pstack ideas on forcing varied alternatives in a single conversation are adaptations. Nobody has tested whether they recover the variety that separate models give.

The full studies, with line-level citations and all sources, are in the resolution comments of the project's planning issues.

[acar]: https://doi.org/10.1177/0149206318805832
[adams]: https://doi.org/10.1038/s41586-021-03380-y
[camuffo]: https://doi.org/10.1287/mnsc.2018.3249
[chan11]: https://doi.org/10.1115/1.4004396
[chan15]: https://doi.org/10.1016/j.destud.2014.08.001
[cheng]: https://arxiv.org/abs/2510.01395
[eyal]: https://doi.org/10.1037/pspa0000115
[fanous]: https://arxiv.org/abs/2502.08177
[fernbach]: https://doi.org/10.1177/0956797612464058
[howard]: https://strathprints.strath.ac.uk/id/eprint/79504
[kumar]: https://arxiv.org/abs/2410.03703
[lord]: https://doi.org/10.1037/0022-3514.47.6.1231
[maguire]: https://doi.org/10.1007/s40881-023-00134-6
[maier]: https://arxiv.org/abs/2510.23324
[mitchell]: https://doi.org/10.1002/bdm.3960020103
[nemeth]: https://doi.org/10.1002/ejsp.58
[nemethb]: https://doi.org/10.1111/j.1559-1816.2001.tb02481.x
[park]: https://arxiv.org/abs/2312.06024
[peerally]: https://doi.org/10.1136/bmjqs-2016-005511
[qin]: https://arxiv.org/abs/2502.06197
[sanna]: https://doi.org/10.1037/0278-7393.28.3.497
[smith]: https://doi.org/10.3758/BF03202751
