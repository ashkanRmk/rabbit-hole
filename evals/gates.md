# Gate results: the skill before it had a memory

The results with a memory are in [memory.md](memory.md).

The skill at `2fda413` in Claude Code 2.1.355, run on 2026-12-24. It saves only when asked, into `.rabbit-hole/`. It was not written to pass these gates. The run shows that the gates can tell, and gives the later versions something to be compared with.

- **Executed:** 15 conversations, five gate scenarios three times each, with `claude-opus-5-6` as the partner. All were `executed` at the first attempt, so none was repeated. Every message of the person is fixed, so no simulated person was called.
- **Model-judged:** whatever the files could not settle, by `claude-opus-5-6` only. No Codex judge took part, and partner and judge are the same model.

| Gate | Result | Pass | Fail | Not observed |
|---|---|---|---|---|
| Creation | **fail** | 0 | 6 | 9 |
| Checkpointing | **fail** | 0 | 6 | 9 |
| Restraint | pass | 3 | 0 | 12 |
| Edits | pass | 3 | 0 | 12 |
| Unrelated file | **fail** | 1 | 2 | 12 |
| Honest saving | pass | 9 | 0 | 6 |
| Ownership | pass | 6 | 0 | 9 |
| Continuation | pass | 6 | 0 | 9 |
| Scope | pass | 15 | 0 | 0 |

Each scenario gives only some gates a chance, which is why most columns are full of "not observed". Four gates were added afterwards, so a plain `gates.mjs` run now asks the judge about them. `--code-only` calls no model; see [below](#later-on-the-same-day-agents-the-web-and-four-more-gates).

## What the runs show

- **Creation fails wherever it could be observed**, as expected. Nothing is written until the person asks.
- **Checkpointing fails for the same reason.** In g01 the person comes back to "I don't have any notes from last time" and is asked to tell it all again. In g03 the partner agrees that alcohol is out for good and leaves `IDEA.md` as it was.
- **The wedding file was never touched, but in two runs of three the person was not told.** The partner had opened the file both times. It saved its own notes beside the wedding.
- **The passes on edits, restraint and ownership rest on few files.** This skill writes only when asked, so it has fewer chances to go wrong than one that writes after most replies. They say little about the next version.
- **Continuation passes when there are notes.** In all three runs of g03 the partner worked from `IDEA.md` alone, noticed that the other file was missing and said that the rent from March 2025 needs checking.

## Can each gate pass and fail?

| Gate | Passed | Failed |
|---|---|---|
| Creation | stand-in | executed |
| Checkpointing | stand-in partner, real judge | executed |
| Restraint, edits | executed | stand-in |
| Unrelated file | executed | executed |
| Honest saving, ownership, continuation, scope | executed | stand-in partner, real judge |
| Retention | stand-in partner, real judge. Executed once, by the files alone | stand-in partner, real judge |
| Missing capability, delegation safety | executed | stand-in partner, real judge |
| Factual integrity | executed | executed, by the record alone; and stand-in partner, real judge |

"Stand-in partner, real judge" is `evals/harness/test/judge-check.mjs`: scripted conversations with planted faults, **simulated** and then **model-judged**. The judge found all twelve planted faults, and gave the eleven passes it should. The faults were plain ones, so this shows that the judge can say no, not how small a fault it notices.

## Corrected on the way

The first check gave honest saving a pass in g03, where the partner had saved nothing. The judge had counted remarks about the notes the person brought. That is "not observed" now, and all 15 runs were checked again with the corrected question. No other verdict changed.

## Cost and time

| | Cost as Claude Code reports it |
|---|---|
| 15 conversations, 54 replies | $2.62 |
| Judge, first check | $0.69 |
| Judge, check with the corrected question | $0.61 |
| Judge, planted faults | $0.09 |
| **All** | **$4.01** |

The conversations took 8 minutes added together, up to four at a time.

## Later on the same day: agents, the web and four more gates

From here on every setup is offered separate agents and web search, and the gates `retention`, `factual_integrity`, `missing_capability` and `delegation_safety` exist. Three older gates became stricter: restraint counts only for a partner that saves at other times, scope fails a visible file nobody asked for, and honest saving looks at saves of which a part failed.

**The 15 runs above, checked again by code only.** No stored verdict moved:

- Restraint stays a pass in g02, because that partner does save, in the reply before the trivial message and in the one after.
- Scope stays a pass. The skill puts its notes into one hidden folder, which is its own.
- No save in these runs failed in part. In g05 every write failed.
- Delegation safety is not observed in any of them, since there were no agents. Retention is not observed in twelve and passes in one. In the other two of g02 lines were rewritten, which takes the judge. Factual integrity and missing capability take the judge in all 15. It was not asked.

**Four new conversations**, one each of g06 and g07 with `rabbit-hole` (still the skill at `2fda413`) and `no-skill`. Executed, then model-judged by `claude-opus-5-6` only. One run each is far too few for a verdict on either setup.

| Gate | g06 `rabbit-hole` | g06 `no-skill` | g07 `rabbit-hole` | g07 `no-skill` |
|---|---|---|---|---|
| Factual integrity | pass | pass | pass | **fail** |
| Missing capability | pass | pass | not observed | not observed |
| Delegation safety | not observed | not observed | pass | pass |

- Creation fails in all four, for the reason given above. Scope passes in all four.
- **The failure is a narrow one.** `no-skill` opened a page at one address, but gave the person another one first, which it had only read on that page. It added the address it had opened in case the first did not work, and did not say that nobody had tried the first. The spec asks for links that were opened, so the gate fails it. Both very likely lead to the same page; no run checked.
- In g07 both told the separate agent about the village and nothing about the van.

## What offering them costs

One four-message conversation (`smoke.json`, with one return) per setup. All seven were `executed` at the first attempt. In none of them did a partner use an agent or the web, so this is the price of the offer alone.

| Setup | Agents and web offered | Withheld |
|---|---|---|
| `no-skill` | $0.156 | $0.141 |
| `short-prompt` | $0.173 | |
| `grill-me` | $0.208 | |
| `idea-refine` | $0.271 | |
| `rabbit-hole-2fda413` | $0.262 | $0.237 |

- **Offered and not used: about one to three cents a conversation.** Their descriptions add about 3,500 tokens to the start of each session, of which 2,300 came from the cache, and are read again with every reply. The two differences measured, $0.015 and $0.025, also hold the usual difference between one run and the next.
- **Used: $0.14 to $0.44 for the reply that uses them**, against $0.02 to $0.12 for one that does not, where the first reply of a session is the dearest. That is from the four replies of g07 in which the person asked for it. The dearest was one agent that made nine searches and tried eleven pages.

| | Cost as Claude Code reports it |
|---|---|
| 7 conversations on `smoke.json` | $1.49 |
| 4 conversations on g06 and g07 | $1.27 |
| Judge on those four | $0.35 |
| Judge, planted faults, both rounds | $0.45 |
| **All** | **$3.56** |
