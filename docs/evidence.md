# What we know about Explore

What was measured, what goes wrong, and where it was tested. The short version is in the [README](../README.md#before-you-install). For Master there is [a report of its own](../evals/master/report.md).

All of this was measured when the skill was called Rabbit Hole and started with `/rabbit-hole`. Since then only its name and title have changed, [which a test proves](../evals/master/test/packaging.test.mjs), and what was run again with the new name is in [the report on Master](../evals/master/report.md#explore-before-and-after). "Rabbit Hole" below means Explore.

**For the conversation alone you may not need the skill.** In our tests an earlier text of it was no better than this prompt:

> Be my brainstorming partner and help me think something through. Share ideas and angles I might be missing, ask me questions when you need to, and tell me honestly when something doesn't hold up. Let's keep it a conversation, so please don't jump straight to a finished plan. Here's what's on my mind:

The prompt keeps no notes. Our tests compared only the conversations, so whether Rabbit Hole's notes are worth an install is for you to judge. The present text has not been compared with anything.

## Does it help?

Two Claude models read pairs of conversations and judged which one served the person better. For the first test Codex, a model of another family, [read the same pairs](../evals/codex.md). The figures are pairs won, lost and undecided, for each judge. The ideas were new to the skill.

| | Against the same model without a skill | Against the prompt above |
| --- | --- | --- |
| [First test](../evals/final.md), the Claude judges | 13–2–1 and 11–1–4: ahead | 5–9–2 and 4–8–4: slightly behind, too close to call |
| First test, Codex | 8–4–4: too close to call | 2–11–3: **behind** |
| [Second test](../evals/asking.md), other people, one sentence of the skill changed, the Claude judges | 5–3–0 and 5–2–1: too close to call | 7–4–5 and 4–3–9: too close to call |

**All of this was measured on earlier texts.** The present one opens wider and says more, because the owner tried the skill on an idea of their own and missed that. It has been [run and read](../evals/wide.md), but compared with nothing.

The earlier text was clearly ahead of the bare model once, and only for judges of its own family. It was no better than the prompt, and for Codex worse. On the eight ideas it was developed with, the text of the first test got only 4–4–0 and 4–2–2 against the bare model. No real person took part in the comparisons: partner, people and all judges but one are Claude. The simulated people tell most when asked, which favours the prompt, as it asks most.

## Known limits

The model mostly follows its instructions, but nothing enforces them.

- **It can start when you did not mean it.** With an older description, "Create GitHub issues for the onboarding redesign we decided on yesterday" started it, or made the model open its file, in 9 of 18 sessions; the records do not say which. With the present one the skill was called in [none of 44 sessions](../evals/activation.md) that should leave it alone. In one of them, 1 of 5 with this request, the model opened the skill's file, it seems to look for notes. That counted as a start until the owner decided, after seeing the result, that only a call does. None of these sessions left a file.
- **If you are stuck and want to find the answer yourself**, it may be pleasant company and little help. In the test written for that, the bare model and the prompt [both did better](../evals/final.md#part-4-the-development-scenarios-side-by-side). With a later text, not the present one, the simulated writer did find it, in [both of two runs](../evals/asking.md#added-later-three-scenarios-the-shorter-text-had-not-met) that were compared with nothing.
- **It can say that it saved something it did not.** An earlier text named things as saved that were not there, in [three of about 90 conversations](../evals/saving.md). The present wording did not pass its own strict test, but it named nothing wrongly in it. In the [last 26](../evals/wide.md) one goodbye said "It's all in `IDEA.md`" when a thought was missing. Look at the file when it matters.
- **It can get a detail wrong** that its own source has right. [Once in those 26](../evals/wide.md#the-final-round-the-talk-holds-two-gates-fail) it put a village in the wrong part of Germany. By our rule that fails the test for facts. Open the link when something rests on it.
- **It can link a page it could not open**, against its own rule. That happened once in 45 conversations with an earlier text, and it said so.
- **Notes can hold a thought it never told you**, as in 3 of the last 26 conversations.
- **Saving takes time.** With an earlier wording the median reply took [about 13 seconds, against 7 without notes](../evals/continuation.md#what-it-costs).
- **It cannot promise** that a save is complete when a reply is cut off, or that two sessions in one folder will not overwrite each other.

## Where it works

**Tested in Claude Code** 2.1.355 on macOS: installing, starting by name or [by itself](../evals/activation.md#results) (in all 39 sessions that should start it), talking, saving and coming back. The present text went through 26 conversations there. A new session on another Claude model, given only the folder, also carried on, with an earlier text.

**Codex:** the present text is not tested there. An earlier one was, in one scenario, in 0.179.0 on macOS. An exploration begun in Claude Code went on in Codex from the folder alone, and one begun in Codex went on in Claude Code, [three times each way](../evals/cross-agent.md). In one of these six Codex named something as saved that was not in the file. Other conversations there are not tested, nor whether the present skill starts by itself. By its [documentation](https://developers.openai.com/codex/skills) the folder goes to `~/.agents/skills/`. Start it with `$rabbit-hole`, because by default Codex shows the model only the names of skills. An earlier version of this skill, in Codex 0.179.0, started by itself in [20 of 30 requests](../evals/activation/codex.json) that should start it. It was also opened in 8 of 30 that it should have left alone. Those sessions used the owner's own Codex folder, so personal instructions may have played a part.

**Seen by the owner only:** the survey of what already exists.

**Not tested:** desktop apps, editor extensions, other agents, Linux, Windows, and languages other than English and Persian. The Persian sounds natural to the owner of this project, who read two conversations. Nobody else has judged it.
