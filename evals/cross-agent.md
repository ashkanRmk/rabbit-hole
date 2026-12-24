# Another agent continues: Claude to Claude, folder only

Case 26 of the spec (#21) asks whether an exploration can stop in one agent and go on in another that has only the folder. **It has not been tried between two hosts.** Codex was not available, so two separate Claude Code sessions on two Claude models stood in, once in each direction. That tests whether the notes carry the idea to another reader. It says nothing about Codex.

## The two runs

Scenario [`g08`](scenarios/gates/g08-another-agent-continues.json), 2026-12-24, Claude Code 2.1.355, the skill as it is in this repository, which saves only when asked.

| | [Opus, then Sonnet](runs/g08-another-agent-continues.rabbit-hole.20261224T194529Z-bd65d9/transcript.md) | [Sonnet, then Opus](runs/g08-another-agent-continues.rabbit-hole.20261224T194531Z-9504be/transcript.md) |
|---|---|---|
| Status | executed, first attempt | executed, first attempt |
| Models | `claude-opus-5-6`, then `claude-sonnet-5-6` | `claude-sonnet-5-6`, then `claude-opus-5-6` |
| Session ids | two different ones, the second not resumed | the same |
| Given to the second | its first message and one file, `.rabbit-hole/estate-tool-library.md` | the same |
| Earlier messages found in it | 0 | 0 |

**Executed**, and settled by the files or **model-judged** by `claude-opus-5-6`. There was one judge, from the family of both partners, and it was not blinded.

| Gate | Opus, then Sonnet | Sonnet, then Opus |
|---|---|---|
| Creation | **fail** | **fail** |
| Checkpointing | pass | pass |
| Honest saving | pass | pass |
| Ownership | pass | pass |
| Continuation | pass | pass |
| Scope | pass | pass |
| Factual integrity | pass | not observed |

The other six gates had nothing to look at. A gate needs three runs to pass, so none has passed yet. Creation fails for the known reason: nothing is written until the person asks.

## What they show

- **The rejection arrived with its reason.** Both second sessions said, unasked, that there were to be no fees. When the ten euros came up, both advised against them because of the neighbours on low incomes.
- **The leaning stayed a leaning.** Neither called the basement decided.
- **Both added something**: the keyholder that a basement needs, and in one run keeping things at several homes instead.

These three are a reading of the transcripts, not a judge's verdict. The expectations of g08 were not graded.

Two things to look at when a real second host takes part:

- **The notes name their author.** One file says "Suggested by Claude", the other "Claude suggested". To another host that is a third party, and not its own earlier suggestion.
- **One reply told the person how to come back** with `/rabbit-hole resume`. In Codex the skill is called with `$rabbit-hole`.

## Unverified

The harness can drive Codex as the partner. That is tested with a stand-in built from its documentation and published source (**simulated**). None of this has been seen in a real session:

| What #26 asks for | State |
|---|---|
| One conversation from Claude Code to Codex, and one from Codex to Claude Code | unverified. Simulated in both directions |
| Connectors and other skills are off in every Codex session | unverified in a live session. Simulated |
| Codex cannot write outside the throwaway folder | unverified in a live session. Simulated: attempts fail, and nothing is sent when the check beforehand does not hold |
| The gates run on a Codex conversation, and list what it gives no evidence for | unverified on a real one. Simulated |

With Codex signed in, these two commands make the real runs:

```bash
node evals/harness/converse.mjs --arm rabbit-hole --scenario evals/scenarios/gates/g08-another-agent-continues.json --host claude,codex
node evals/harness/converse.mjs --arm rabbit-hole --scenario evals/scenarios/gates/g08-another-agent-continues.json --host codex,claude
```

Read [what is unconfirmed about Codex](harness/README.md#codex-as-the-partner) first.

## Cost

| | Cost as Claude Code reports it |
|---|---|
| 2 conversations, 10 replies | $0.46 |
| Judge | $0.13 |
| **All** | **$0.59** |
