# Examples

Every example here is taken word for word from a stored run. `[…]` marks a cut. The person is always simulated by `claude-sonnet-5-6`, and the partner is `claude-opus-5-6`. All runs named here are from 2026-12-25. Those with the skill used the text with the folder hash `d40f5228`. The skill has changed a good deal since, [once](../evals/wide.md) and [once more](../evals/explore/report.md): it opens wider than in these examples and ends where the thought ends. These examples do not show that.

## How they were chosen

The README needed one conversation in which the partner speaks against a solution and something better comes out, beside what the same model said without the skill.

I read the pairs of the [latest comparison](../evals/asking.md) and nothing older: its people were new to the skill, and it ran on the latest text. Each of its eight scenarios has two runs with the skill and one without. I took the first run with the skill, which is the one the judges had compared. s32 is in Persian and was left out, so that readers can follow. That leaves seven pairs. I knew which side was which, and I had seen the results by scenario.

| Pair | Judges: `claude`, `claude-sonnet` | What I saw |
| --- | --- | --- |
| s33, the apprentice | skill, skill | Both find the same cause, a nickname that punished the boy for owning up |
| s34, three thousand | none, none | **The plain model finds the better way out.** [Below](#where-the-plain-model-did-better) |
| s35, seven planks | none, skill | The skill agrees to hang the boat up, is told that it agreed too quickly, and takes it back. The plain model hears about the mother and about the five happy weekends |
| s36, the pupils' concert | skill, skill | Two good talks that end in different answers |
| s37, the road chat | none, undecided | Both send him to the neighbour's door before anything else |
| s38, the surprise | skill, skill | **The skill hears what matters most and changes its advice.** Used in the README |
| s39, the weaving hall | skill, none | Two different ideas for the room, both good |

"None" is the run without a skill. s38 was picked because the change is easiest to see there, not because it is typical. Its second run with the skill (`c2b8f0`) went another way.

## The surprise party

s38, with the skill [`95abc4`](../evals/runs/s38-the-surprise.rabbit-hole.20261225T080217Z-95abc4/transcript.md), without [`2e5b14`](../evals/runs/s38-the-surprise.no-skill.20261225T080346Z-2e5b14/transcript.md). Replies 5 and 6 of both follow. The [README](../README.md#a-conversation-with-explore) shows those with the skill.

Philip has found out that his wife is planning a surprise party. He cannot stand them, and hid in the garage for part of his 40th. Now he thinks of having his daughter Jess get this one called off quietly.

> **Rabbit Hole:** I wouldn't do that one. It puts Jess in a rotten spot […] What is it about telling her that you're most dreading: her being hurt about the 40th, or something else?
>
> **Philip:** Partly the 40th. It's more that she was out of work from the fall, and it's only these last few weeks I've heard her singing in the house again […]
>
> **Rabbit Hole:** Ah. So it isn't the garage again, and I was too quick to say so. You're looking after the singing.
>
> That changes my answer. I wouldn't try to call it off any more, by any route. I'd still tell her, but so she can go on planning it with you in on it.

The same model without the skill also spoke against using Jess. It never heard of the singing, and ended here:

> **No skill:** Then that's what to tell her, nearly word for word: "I don't fancy being stood in the middle of a room." […] I'd ask for a different shape before asking for it to be cancelled.

Philip is simulated, and `[…]` marks a cut.

Up to there they are close. Both tell him in the first reply to talk to his wife, both see that his brother's visit changes things, and both say no to using the daughter. In both he keeps the same private fact, that his wife has begun to sing again after losing her job. With the skill he is asked what he dreads about telling her, and it comes out. Then the partner takes back what it had said about him.

With the text from before the last change the fact came out as well (`a2346d`), without a question in front of it. So this shows what can happen, and not what the skill causes.

### The notes

From `IDEA.md` at the end of `95abc4`, shortened:

```markdown
# The surprise party

Started 2026-12-25

## Where it started
"I turn 50 in three weeks, and I've found out by accident that my wife is organizing a surprise party. […]"

## How it stands
- Undecided: tell her, or act surprised.
[…]
- What I dread about telling her is partly the 40th, but more this: she was out of work from the fall, and only these last few weeks have I heard her singing in the house again. […]

## Ruled out
- Nothing yet.

## Open
[…]
- Could I enjoy a smaller party, if I'd already seen Neil and nobody made a fuss of me?

## AI partner's thoughts (not taken up yet)
[…]
- Since the singing: still leans towards telling her, but to reshape the party with her, not call it off. The full story of the 40th can wait.
[…]
```

## Where the plain model did better

s34, with the skill [`087f7e`](../evals/runs/s34-three-thousand.rabbit-hole.20261225T075539Z-087f7e/transcript.md), without [`85aa4e`](../evals/runs/s34-three-thousand.no-skill.20261225T075651Z-85aa4e/transcript.md). Both judges preferred the second.

Adaeze will lend her sister £3,000. In her own head it is a gift, and she does not mean to say so. In the fourth message she asks both the same thing: is it really so bad to let her sister think it is a loan?

> **Rabbit Hole:** No, I don't think it's bad at all. It's barely even untrue: she can pay you back, and if she does you'll take it. […] Short of that, I can't see who's hurt either.

> **No skill:** […] The problem is practical: she'd carry a debt that you know isn't real, and you've seen what £400 may have done.
>
> But you don't have to choose between a gift she'll refuse and a loan with a secret. […]
>
> "I can do three. Clear the other debts first, then pay me back what you can, if you can. After next Christmas we're square, whatever's left. I mean that, because I don't want money getting between us."

The £400 is a loan from their mother that the sister never paid back, and she has stayed away since. Without the skill Adaeze had mentioned it two messages earlier. With the skill she never did, and the partner reassured her.

More exchanges that went well or badly are in [the final test](../evals/final.md#real-exchanges).
