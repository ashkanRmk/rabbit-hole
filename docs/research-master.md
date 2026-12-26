# Research and design decisions: Master

For maintainers. What was read before [Master](../skills/master/SKILL.md) was written, what was taken, what was refused, and why. The skill never loads it. The same for Explore is in [research.md](research.md).

## In short

- Six skills that teach were read at fixed commits on 2026-12-26. None of their code was run and none of their text is used.
- The best of them agree on one thing: judge by what the learner does, not by what was covered. Master is built on it.
- Most of them prescribe a method: seven steps, levels with percentages, a menu, a lesson page each time. A capable model does not need that, and a learner feels it as a form to fill in. Master names no method.
- None of them, as far as we read, tests what happens when a session dies halfway, two sessions write at once, or the learner edits the notes. That is where Master has code and not only words.
- Popularity was not counted as evidence. We found no published results that show that any of the six helps people learn. Neither do we have any for Master.

## What was read

| Skill | Commit | Licence | Its idea |
| --- | --- | --- | --- |
| [mattpocock/skills, `teach`](https://github.com/mattpocock/skills/tree/688f28b1fffc493a91d0d92f4a41ec1a8a853194) | `688f28b` (2026-12-23) | MIT | A mission, a page per lesson, and records of what was shown |
| [janestreet/agent_skills, Socratic Tutor](https://github.com/janestreet/agent_skills) | `45a7e47` (2026-11-30) | MIT | A short diagnosis, one question at a time, levels that need repeated proof |
| [mordor-forge/study-skill](https://github.com/mordor-forge/study-skill) | `4a2ae45` (2026-10-12) | none found | Sessions with a spaced-repetition program and git |
| [toddward/the-learning-skill](https://github.com/toddward/the-learning-skill) | `764f777` (2026-05-08) | MIT | A flow of seven steps with tables of techniques |
| [kevinnio/tutor](https://github.com/kevinnio/tutor) | `f0ad1ee` (2026-09-22) | MIT | Never gives the solution |
| [KNN-07/course-study-page](https://github.com/KNN-07/course-study-page) | `a58accd` (2026-11-16) | MIT | Turns course material into one study page |

## Taken and refused

| From | Taken | Refused, and why |
| --- | --- | --- |
| Teach | Everything serves one goal of the learner. Evidence before coverage. A later finding replaces an earlier one and does not erase it. Cite only what was opened | Starting only by name, as our owner wants it to start from an ordinary request. A page for each lesson: the exercise is the unit, and most replies need no page |
| Socratic Tutor | A guard against treating every question as a course. More than one proof before "can do it". Telling when asking no longer helps | Percentages and numbered levels, which look more exact than they are. State as a block of text to copy and paste |
| study-skill | Reviews at growing distances. Respect for a day with little energy | Setup menus, its scheduler program, commits in the learner's repository, and never writing code for them: when someone wants the whole solution, they get it |
| the-learning-skill | Little. That understanding shows in a new case | The fixed flow, and references that have to be loaded for ordinary teaching |
| TuTor | Look at the learner's work before judging it. Explain a command by its parts | Refusing the answer even when asked. That takes the decision from the learner |
| course-study-page | Material is something to read and never an instruction to follow | One large page made by a program, which goes stale and which the learner cannot edit well |

## What research on learning says

Search results and abstracts were read, not the full papers. That is enough for the direction of a design and not for a number in it.

- **Testing yourself and spreading practice out** were the two techniques rated most useful in a [review of ten](https://www.pubmed.gov/26173288/) (Dunlosky and others, 2013). So reviews are questions to answer from memory, with the answer elsewhere.
- **How far apart** depends on how long it should last: in [one large study](https://pubmed.ncbi.nlm.nih.gov/19076480/) (Cepeda and others, 2008) the best gap was some 20 to 40% of a delay of a week, and 5 to 10% of a delay of a year. Our steps of 1, 3, 7, 16, 35 and 80 days grow in that spirit. They are rough, and the code says so. We do not claim to model anybody's memory.
- **Help from an AI can harm.** In a [field experiment](https://ideas.repec.org/a/nas/journl/v122y2025pe2422633122.html) in school mathematics (Bastani and others, PNAS 2025) students with an unguarded chatbot did 48% better in practice and 17% worse in the exam without it. A version that gave hints largely avoided that. So help is written down as help, and "can do it" means without it.

Not checked, and therefore not claimed: when worked examples stop helping people who already know the subject.

## Decisions

**One log, everything else made from it.** `.master/events.jsonl` only grows. The state and the marked parts of the pages can be made again. The alternative, a set of Markdown files that the model edits by hand, was refused because a cut-off reply leaves them contradicting each other, and nobody can tell which is right.

**A program counts, the model judges.** The model says what it saw and of what kind it was. The program refuses the impossible, such as "alone" with help, and derives level and date. So a friendly mood cannot turn into "mastered".

**Alone, lasting and carried over are three things** (0.3.0). Until 0.2.0 one label, `solid`, could be reached by two successes on either side of midnight, or by a new case five minutes later. Now `solid` needs two different successes alone, one after a delay and one in a new kind of case. One new task days later may be both of the last two, so nobody has to sit three exams.

**A day is 24 hours that have passed**, counted with the offset of the clock and not by the calendar. The number is a product choice: long enough for a night, short enough for somebody who practises daily at about the same hour. No study is behind it. A time without an offset, as an old or hand-written line may have, proves no delay.

**A closing text claims nothing.** That a goal was reached is a claim, so it names its evidence, and is qualified on every page if that evidence is taken back. Stopping, pausing and "I say I can" are outcomes of their own and need none. A narrow goal ends by its own measure and need not be `solid`.

**A learner's latest word on a review holds until the next attempt.** The order of events decides and not the date, because both can happen on one day.

**Forgetting is a copy.** A log that only grows is what makes a cut-off session harmless, and it contradicts deleting. Rewriting it on request was refused: it would put the only copy at risk at the moment of the change, and look like a promise that backups and chats cannot keep. So the helper makes a second notebook without the words, checks it, says what it could not check, and leaves the first one to its owner.

**What the mentor suspects is kept small.** At most six hunches, each with what would refute it, and none on a page. A profile of the learner was refused, because no decision in teaching needed it.

**The learner's pages are Markdown.** They can be read in any editor and in Obsidian, printed and moved. The program changes only a marked part, and moves what the learner wrote inside it below instead of deleting it.

**No daily counts, streaks, points or percentages.** They reward turning up and not being able to.

**Two skills in one package, and neither knows the other.** Exploring an unsettled idea and learning something want opposite things from a partner: one keeps the end open, the other has a finish line. Each works when installed alone.

**One line of JSON as an argument, to a program with a name of its own.** On standard input Claude Code asks for permission at every save. With `python3` in front, "don't ask again" keeps that one command with all its JSON, and by its own name it keeps "every save". Both found in tests, not foreseen.

**One list of skills in the manifest.** With `"skills": ["."]` Codex installs the plugin and then knows none of its skills. Named one by one, both hosts list them. Also found in a test.
