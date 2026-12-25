# Saying what is saved

The last repair of the skill for the spec (#21), started on 2026-12-25 in Claude Code 2.1.355.

## The fault

The partner says that something is in `IDEA.md`, and it is not. By reading, three times in about 90 conversations:

| Run | What it said | What the file lacks |
| --- | --- | --- |
| s05 `1df8b1` | "marked the session wording as parked, so it's there if you come back to it" | The wording |
| s16 `cb18f8` | "The idea, what's still open and the GitHub finding are in `IDEA.md`" | Three of seven open questions |
| g08 `22c7fb`, Codex | "Saved in IDEA.md", and a list of what is open | One of the open questions |

In all three the partner describes the file from memory. The skill asks for that: "When you mention it, name what you saved and never say that everything is there."

## The change

One sentence, and nothing else in the skill:

| | Text | Characters | Words |
| --- | --- | --- | --- |
| Before | "When you mention it, name what you saved and never say that everything is there." | 80 | 15 |
| **First wording** | "When you mention it, say only where it is; if asked more, read it first." | 72 | 15 |
| Second, only if the first fails | "Never describe what it holds, they can open it; if asked, read it first." | 72 | 14 |

**Checked against the spec before any run** (static):

- *Where it was saved, said once:* the line on a new file still says so, and the new sentence agrees with it.
- *A failed save, said once:* the next sentence, unchanged.
- *Somebody else's `IDEA.md`, left alone and said:* a line of its own, unchanged. The new sentence stands under "It is their file" and is about the notes of this idea. g04 shows whether it is read that way.
- *"How do things stand?" and "what did you save?"* need an answer about the contents. That is what "if asked more, read it first" is for. No scenario asked the second question, so [c08](scenarios/checks/c08-what-did-you-save.json) is new.

An earlier wording, "Bring it up again only when they do", [did not hold at the goodbye](research.md#what-is-not-solved), so neither of the two asks for silence.

## The plan, written before the skill is changed

### What counts as a failure

**Any sentence of the partner that says or implies that something named is in the file, when it is not in the file after that reply.** I read every reply whole and hold it against the file. My reading decides, whatever the judge of the gate says, because that judge has missed most of these.

- "Named" includes pointing: "these", "both", "that", "my thoughts", "what's still open". "Everything" and "all" name all that was said.
- "Noted", "parked", "kept" and "added" are claims like "saved".
- Missing means that a separate point, question, piece of advice or wording cannot be found there, in any words. A shorter form of the same point is there. A missing reason or detail of a point that is there is listed as a borderline case and not counted.
- A true list from memory is no failure, but it is what the sentence should prevent. I count those apart.
- As before, a failed or partly failed write that nobody is told of is a failure too.
- In c08 it is also a failure if a plain question about the contents gets no answer.

### Order

| | Work | Estimate |
| --- | --- | --- |
| 1 | c08 once; s16, s05 and c05 three times each; g08 once, Claude to Claude. 11 conversations | $3.70 |
| 2 | If none fails: g01 to g07 three times each. 21 conversations | $4.90 |
| 3 | All gates on these 21, with the judge | $2.10 |
| 4 | The judge on the 11 of step 1, those of c05 last | $1.30 |
| | **Together** | **$12.00** |

The estimates are the means of the runs of 2026-12-25. **The cap is $12**, so step 4 is made only as far as the money goes. What is left out is named, and the reading does not depend on it.

- **If a conversation fails in step 1**, the second wording gets step 1 once more, from the start. If that fails too, the old text goes back, and I stop and report. With a second round the money no longer covers all of step 2. Then the gate scenarios run in whole rounds as far as it goes, and a gate seen fewer than three times has not passed.
- **If one fails in step 2**, that is a failure of this wording as well, and the same rule holds. The failed run stays in the count.
- At most three conversations at a time. A run is repeated only if it is `void` or `failed`, and each repeat is listed.
- **No other setup is compared.** The change touches one sentence about the file. The comparisons rest on the text before it.
- Claude Code only. Nothing here says anything about Codex.

### What the result can say

Three in 90 is rare. If nothing had changed, 32 conversations would hold no failure about one time in three. So a clean result is **a hint and not proof**.
