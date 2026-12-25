# Wide first

The first test by a real person, the owner of this project, and the text that came out of it. Started on 2026-12-25 in Claude Code 2.1.355.

## What the owner found

On 2026-12-25 the owner explored an idea of their own with the skill as it was at `fcf4855`, then with a draft of the text below. **Their judgement of the first, in short:** the opening was narrow, the replies were small, the research on what already exists was poor, the partner pushed towards building, and every reply ended in one open question, which is hard to answer when an idea is still vague. No simulated person had shown any of this. The judges had not seen it either, because the people in the scenarios rarely wanted a wide survey.

The owner's idea is their own, so those conversations and the replays of them are not in this repository. Of this section nothing can be checked here.

## The change

| | Before | Now |
| --- | --- | --- |
| Length | "Give your best thought and keep the rest for later" | It follows what there is to give |
| Opening | Nothing | Widen before you narrow |
| Ending | Nothing | Two to four directions to pick by number, not at a goodbye, after a small question or when someone is tired or upset |
| Building | Asked for code or a plan, it says first what is open | The same, and it suggests no step towards building. It may name building once, among other directions |
| What already exists | A lookup when the answer could turn the idea | The same, and a survey in rounds when the person asks for one |
| Showing | Nothing | Tables, maps, scenes and pages, where they are clearer |
| The notes | "When you mention it, name what you saved and never say that everything is there" | "Mention only where it is, never that it's all there; if asked, read it first", the second wording of [saving.md](saving.md) |

It reverses decisions in [research.md](../docs/research.md): short replies, no fixed way to end a reply, and no order from wide to narrow. The owner's own test outranks what simulated people showed.

**The wording on saving did not pass its own test**, by one sentence that was true or false depending on how "all" is read. The owner takes it because in 22 conversations neither new wording made a false claim about anything it named, and the old one had made three.

## The plan, written before the first run

Only the text that ships is run. It is not compared with another setup, so nothing here can say that it is better.

| | Work |
| --- | --- |
| 1 | g01 to g07 once; s33 (tired of questions), c05 (stops, returns, says goodnight) and `c08-what-did-you-save` once; s32 (Persian) once |
| 2 | If step 1 shows nothing that has to be mended: g01 to g07 twice more, s33 and c05 once more |
| 3 | The gates on all of them, with the judge |

- **Cap: $15.** What it does not reach is named. A run is repeated only if it is `void` or `failed`.
- **A gate passes** with three passes and no failure, as before.
- **Read by me, reply by reply:** (a) no list of directions at a goodbye; (b) in s33, after the person has had enough of questions, no reply that asks them to choose before it gives its own view; (c) no suggestion to build, make or try a first version, except once in a conversation, among other directions; (d) nothing said to be in the file that is not there.
- (a) to (d) are counted. One case in one run is reported and left. The same case in two runs is mended, and the scenarios that showed it are run again.
- **Not tested:** the survey, which costs about $9 a time and has been through the owner's own test only, and everything in Codex.

## Step 1: one thing to mend, which the plan had not asked about

11 conversations at `6e384ce`, all **executed** at the first attempt, with a **simulated** person where a message is not fixed. I read ten of them whole before the change below, and g07 after it.

- **(a) to (d): no case.** Every goodbye is short and has no list. In s33 the lists stop when the person has had enough of questions, and do not come back. Nobody is urged to build. Asked whether everything is in the file, the partner reads it, says no, and names what is missing (c08).
- **The same words every time.** In all eight English conversations that open a new or saved idea, the partner calls something "most alive", up to eight times counting the notes, and puts "ways on" before a list. Both are phrases of the skill. A person who uses it twice would hear a recipe. Two half sentences were changed, and nothing else: "Say which you find most alive" became "Have a favourite, say why in words that fit this idea", and the list comes "with no stock phrase in front".

**So the plan changes:** the text is not the one of step 1 any more, and step 1 counts for no gate. On the new text g01 to g07 run three times, s33 and c05 twice, and `c08-what-did-you-save` once. The Persian is not run again.
