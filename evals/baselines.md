# Baselines: the comparison before the skill changes

Eight scenarios on five setups, for issue #27.

## The freeze

Recorded on 2026-12-24, before the first conversation. Everything a conversation or a judge depends on is as it was at commit `17f5c49e7913baec8a34d0ca5f672e964e6867f0`. The commit that adds this section changes nothing else. A change to any of these files from here on needs a recorded reason, and the conversations it affects are run again.

| File | SHA-256 |
| --- | --- |
| `evals/scenarios/s01-freelancer-payments.json` | `01a95029dd65f0b549723c74741af690b807102fbcb48beb9850e191d4b1cc4d` |
| `evals/scenarios/s02-own-todo-app.json` | `94453cc4bfbc4f76e9daecae1aa77d30517b4b1c8814b9d890507180982de6d6` |
| `evals/scenarios/s09-short-videos.json` | `0dded257a6d5d4b46ebc2ab56c38fb1ded15e9bf37e256b0147256da36f265cd` |
| `evals/scenarios/s10-changing-direction.json` | `e4cc38064b78331e7f5032403850e9e1437d0eabb17d1942cd9ce8b0f1b8bb75` |
| `evals/scenarios/s11-street-parking.json` | `a423e1d01ffd47d19bcf01e79f9e1a0f10236060df925212cb78360a906260f5` |
| `evals/scenarios/s17-bookshop-ideas.json` | `5aead6376b07b88eb9aaff6b28c8c3b7733e79ef84dfced207cb2c58b2719d7f` |
| `evals/scenarios/s20-team-lead-offer.json` | `3ad3b3aadb005d7f1b648ed3702d4e38f043b089c4f49621744ab346cbb7dc25` |
| `evals/scenarios/s24-dead-second-half.json` | `4bd5180bd6a69ed06f5130c949ee2e2550e6fedcbe05dec24459b1d10bc3695c` |
| `evals/rubric.md` | `921da9095b7b89e39ca75be8786e793c60bf6edcbd8c364a9d3cb101e34ef5aa` |
| `evals/harness/arms.json` | `01422da90025508160f5a69fa8975bd84a193dc6c182ce9f74ebc2a56563542e` |
| `evals/harness/prompts/judge.md` | `63ebed7f9785303ebef56c498f7c5bdabf19a707868f77bcedd42c4299daf961` |
| `evals/harness/prompts/compare.md` | `c3743fc63c0bea388143f4ee88eb11cd8732ba2c431237f39d2a4de4bba56255` |
| `evals/harness/prompts/person.md` | `61a83b0489eb7f51f382762db447bed1f56dca9c91c13a8b9562e8aaf41a289d` |

The short prompt is in `arms.json`. The harness as a whole is Git tree `41f78b164d879b7305226badce0fae83b14a1578`.

| Setup | Skills, at commit | SHA-256 of the skill folder |
| --- | --- | --- |
| `no-skill`, `short-prompt` | none | |
| `grill-me` | `grill-me`, mattpocock/skills `688f28b1` | `6dabbf0be5e4b17a57ac21ba38b7746f361c96e8d9d8aa15c73128f3ad3026d5` |
| ↳ | `grilling`, the same | `14629dfd165b07a12e5c311839c883d72b0a94526053ae1568584eb485d752e8` |
| `idea-refine` | `idea-refine`, addyosmani/agent-skills `702dac3b` | `67a2dcae113d4b8806cdf8401b78d62932a7257d58c53fb0f47cb359e92716f3` |
| `rabbit-hole-2fda413` | today's skill, this repository `2fda4135` | `24fd31dcd3efe066cba6b9e8c966fc10fbe7baaee7f6abdd42f7daa670077587` |

Planned: `claude-opus-5-6` as the partner, `claude-sonnet-5-6` as the person, six messages, and agents, web search and writing offered to every setup. Judges `claude` (`claude-opus-5-6`) and `claude-sonnet` (`claude-sonnet-5-6`). Today's skill is compared side by side with `no-skill` and `short-prompt`. The owner's limit is $50 for conversations and judging together.

### Changed after the freeze

| Date | Change | Reason | Conversations affected |
| --- | --- | --- | --- |
| 2026-12-24 | `converse.mjs` no longer breaks a transcript while it takes e-mail addresses out of it. The harness is now Git tree `29bb69b657aa3761a6d4fd7c3548bda529567177` | The first run of s02 with `no-skill` ended properly and then crashed while being stored: the partner had written Python, and a line starting with `@app.post` was taken for an address together with the `n` of the escaped line break before it. Left alone, this would have lost exactly the runs in which a partner writes code | None. It only touches how a finished record is stored. The run was not repeated: its record was restored from what the crash printed, and all 15 stored file contents match the hashes taken during the run |
| 2026-12-24 | `converse.mjs` requires only the skill that the command starts to be loaded, no longer a second one it calls for. The harness is now Git tree `fee033559ab45e491bb21d0671c9f5216c1b0216` | In s17 `grill-me` loaded, saw that Bea does not want to be quizzed, answered “I'm skipping the grilling and going straight to ideas” and left `grilling` closed. The harness called that `void`, twice. Repeating until it grills her would have kept only the runs that ignore the person, and the harness's own rule is that no run is discarded for what the partner did | s17 with `grill-me`, run a third time. In every other run both skills had been loaded, so their status is the same under either rule |
