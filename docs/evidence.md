# What we know about Explore

What was measured, what goes wrong, and where it was tested. The short version is in the [README](../README.md#before-you-install). Master has reports of its own, on [its present text](../evals/master/0.3.0-beta/report.md) and on [the one before](../evals/master/report.md).

Explore was rewritten on 26 December 2026. So there are two kinds of evidence here, and they are kept apart: what was measured with **the present text**, and what was measured with **earlier ones**, when the skill was still called Rabbit Hole and started with `/rabbit-hole`.

## The present text

It was compared with this prompt, which keeps no notes:

> Be my brainstorming partner and help me think something through. Share ideas and angles I might be missing, ask me questions when you need to, and tell me honestly when something doesn't hold up. Let's keep it a conversation, so please don't jump straight to a finished plan. Here's what's on my mind:

Ten conversations that nobody had used for writing the skill were run once with each, on Claude Opus 5.6 and Sonnet 5.6 at medium effort. Two judges, one from Claude and one from OpenAI, read them in pairs without knowing which was which, and without seeing the notes.

| Ideas where one side was preferred | Explore | The prompt | Neither |
| --- | --- | --- | --- |
| **Both judges, both models** | **7** | **1** | **2** |
| With Opus | 5 | 0 | 5 |
| With Sonnet | 3 | 4 | 3 |
| For the judge from Claude | 6 | 0 | 4 |
| For the judge from OpenAI | 3 | 3 | 4 |

**With Opus it was ahead. With Sonnet it was no better than the prompt.** And only the judge of Claude's own family saw a clear difference; for the one from OpenAI the two are level.

More ideas won than lost is what the plan had asked for. It is a direction and not a proof. Against Explore as it was before, the judge from OpenAI preferred the present text on 5 ideas, the old one on 1, and neither on 4.

The people were simulated, the ideas are ten, and each ran once per model. The [full report](../evals/explore/report.md) has every scenario, what went wrong, and what it cost. The [plan](../evals/explore/plan.md) was fixed before the first run and lists every departure.

**You pay for it in time.** A reply took about 20 seconds on Opus and 13 on Sonnet, against 10 and 8 with the prompt, and a talk cost two to two and a half times as much. Part of that is the notes.

## Earlier texts

Two Claude models read pairs of conversations and judged which one served the person better. For the first test Codex, a model of another family, [read the same pairs](../evals/codex.md). The figures are pairs won, lost and undecided, for each judge. The ideas were new to the skill.

| | Against the same model without a skill | Against the prompt above |
| --- | --- | --- |
| [First test](../evals/final.md), the Claude judges | 13–2–1 and 11–1–4: ahead | 5–9–2 and 4–8–4: slightly behind, too close to call |
| First test, Codex | 8–4–4: too close to call | 2–11–3: **behind** |
| [Second test](../evals/asking.md), other people, one sentence of the skill changed, the Claude judges | 5–3–0 and 5–2–1: too close to call | 7–4–5 and 4–3–9: too close to call |

The text after these tests opened wider and said more, because the owner tried the skill on an idea of their own and missed that. It was [run and read](../evals/wide.md), and compared only with the present one.

The earlier text was clearly ahead of the bare model once, and only for judges of its own family. It was no better than the prompt, and for Codex worse. On the eight ideas it was developed with, the text of the first test got only 4–4–0 and 4–2–2 against the bare model. No real person took part in the comparisons: partner, people and all judges but one are Claude. The simulated people tell most when asked, which favours the prompt, as it asks most.

## Known limits

The model mostly follows its instructions, but nothing enforces them.

**Seen with the present text:**

- **It can settle a question too early.** The judge from OpenAI named this more than twice as often as with the prompt: a guess about you that sounds like a fact, or a test that could only come out one way.
- **It can push its own view.** Both judges named this often, in the prompt's talks as well. In one talk it told a man to let a relative finish a job he was doing by hand, before it knew what the job meant to him.
- **On Sonnet the notes can lag behind.** The first lines, which should say where things stand now, sometimes still hold a question that has been answered. A remark that changes nothing can land in the notes too.
- **After an interruption, tell it again what you said last.** If a reply is cut off before the notes are saved, your last message is in no file. In both tests of that, the next session asked for it again, and repeated an answer that had been heard as if it had been missed. Cut off after the save, one session of two said what had been missed.
- **One line of the notes often stays English** in a talk in another language.
- **Notes can hold a question it never asked you.** Found in at least two of 20 conversations.

**Seen with earlier texts, and not measured again:**

- **It can start when you did not mean it.** With an older description, "Create GitHub issues for the onboarding redesign we decided on yesterday" started it, or made the model open its file, in 9 of 18 sessions; the records do not say which. With the present description, but an earlier text behind it, the skill was called in [none of 44 sessions](../evals/activation.md) that should leave it alone. In one of them, 1 of 5 with this request, the model opened the skill's file, it seems to look for notes. That counted as a start until the owner decided, after seeing the result, that only a call does. None of these sessions left a file.
- **If you are stuck and want to find the answer yourself**, it may be pleasant company and little help. In the test written for that, the bare model and the prompt [both did better](../evals/final.md#part-4-the-development-scenarios-side-by-side). With a later text the simulated writer did find it, in [both of two runs](../evals/asking.md#added-later-three-scenarios-the-shorter-text-had-not-met) that were compared with nothing.
- **It can say that it saved something it did not.** An earlier text named things as saved that were not there, in [three of about 90 conversations](../evals/saving.md). The wording after that did not pass its own strict test, but it named nothing wrongly in it. In [26 later ones](../evals/wide.md) one goodbye said "It's all in `IDEA.md`" when a thought was missing. Look at the file when it matters.
- **It can get a detail wrong** that its own source has right. [Once in those 26](../evals/wide.md#the-final-round-the-talk-holds-two-gates-fail) it put a village in the wrong part of Germany. By our rule that fails the test for facts. Open the link when something rests on it.
- **It can link a page it could not open**, against its own rule. That happened once in 45 conversations with an earlier text, and it said so.
- **Saving takes time.** With an earlier wording the median reply took [about 13 seconds, against 7 without notes](../evals/continuation.md#what-it-costs).
- **It cannot promise** that a save is complete when a reply is cut off, or that two sessions in one folder will not overwrite each other.

## Where it works

**Claude Code** 2.1.355 on macOS. The present text went through 33 conversations there and in Codex: the 20 that were compared, and 13 that check single things, such as coming back after an abrupt end, notes you changed by hand, a folder that cannot be written to, and [others that the report lists](../evals/explore/report.md#checked-separately). Installing was tested with earlier texts, and so was starting [by itself](../evals/activation.md#results), in all 39 sessions that should start it. The description that decides this has not changed since.

**Codex** 0.179.0 on macOS. With the present text one scenario was run once each way: an exploration begun in Claude Code went on in Codex from the folder alone, and one begun in Codex went on in Claude Code. An earlier text did the same [three times each way](../evals/cross-agent.md), and in one of these six Codex named something as saved that was not in the file. Whole conversations there have not been compared with anything.

By its [documentation](https://developers.openai.com/codex/skills) a skill you copy by hand goes to `~/.agents/skills/`. Start it by name, because by default Codex shows the model only the names of skills. A much earlier version started by itself in [20 of 30 requests](../evals/activation/codex.json) that should start it, and was opened in 8 of 30 that it should have left alone. Those sessions used the owner's own Codex folder, so personal instructions may have played a part.

**The survey of what already exists** was seen by the owner only, with earlier texts. Its instructions have been rewritten since, and not run.

**Not tested:** desktop apps, editor extensions, other agents, Linux, Windows, and languages other than English and Persian. The Persian of an earlier text sounded natural to the owner of this project, who read two conversations. Nobody else has judged it.
