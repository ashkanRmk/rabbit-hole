# The notebook in detail

Read this when you need something the skill does not say. `NB` is the command given there.

## Commands

| | |
| --- | --- |
| `NB open [--in FOLDER]` | Where things stand. Several notebooks, around here and directly below: it lists them, and you name one with `--in`, also when you save |
| `NB start [--in FOLDER] 'JSON'` | A new notebook, in the folder if nothing but the page of its first task is there, otherwise in a new folder inside it. The answer says where |
| `NB save --rev N [--in FOLDER] 'JSON'` | Adds one step |
| `NB skill NAME [--in FOLDER]` | Everything known about one skill, with the ids of the evidence |

The JSON may also come on standard input, for a shell that breaks the quotes. Claude Code then asks the learner for permission each time.

## Fields, all optional but `title` at the start

Each text is one line of at most 600 characters, `finished` 1,200. Code of several lines and long explanations belong on a page.

| Field | Holds |
| --- | --- |
| `title`, `lang` | In the learner's language; `fa`, `en`, … |
| `labels` | Words of the made pages, for a language other than English and Persian. The names are under `LABELS` in `scripts/notebook.py` |
| `goal` | `text`, `done_when`, and what else matters. Only the parts you send change |
| `now` | The one open task: `task`, `link` (a page here, or a web address), `done_when`, `why`, `minutes`, `left_off`, `help` (a list), `private`. It replaces the last one whole. `null` when nothing is open, which `finished` does by itself |
| `evidence` | A list: `skill` (a short name that stays the same), `kind`, `did`, `ok`, `help` (a list), `allowed` (what they could use: documentation, AI), `ref` (their file, as seen from the notebook), and `title`, `note`, `ask`, `important` for the skill itself |
| `skills` | The same last four by skill name, and `due` (a date) when they want a review later |
| `mistakes` | A list: `id`, `believed`, `really`, `state` (`open`, `fixed`, `back`), `note` |
| `facts` | What to remember about them, by name: time, equipment, wishes. At most 20; `null` forgets one |
| `decisions` | A list of what was decided and why |
| `retract` | A list of `evidence` (its id) and `why`. It stays on record and no longer counts |
| `finished` | One text: what they can do now, what you saw of it, what is thin, and how to keep it. This is the first page from then on. A new `goal` begins a new stretch by itself, and what was reached stays on `Progress.md`. `null` only if they take the same goal up again |

`help` written in `now` is what this task has already had: keep adding to it, so that the next mentor does not begin again. Put into `private` what the next mentor must know and the learner should not read yet, such as where the error is.

`Review.md` shows `ask` with its date, so write it so that it can be answered without you, and without giving the answer away. Later evidence decides again: one failure takes a skill down until it is shown anew. What was only `self` gets no date of its own: set `due` if it is worth coming back to.

## When the answer is not `"saved": true`

- **"somebody saved in the meantime"**: `open`, compare, and save again what still holds.
- **"NOT saved"**: tell them once, plainly. Name the last step that was saved. Offer goal, open task, help given and what they can do as a short Markdown text to keep.
- **`pages_not_updated`**: the progress is safe, and the pages follow at the next `open`. If it names a page that is a link or not UTF-8, tell them: that one stays as it is until they change it.
- **`problems`**: a damaged line or a newer version. Nothing was deleted. Say what is missing and ask about it if it matters; never repair the log by guessing.
- **`fix`**: a page that is not there yet, a link that leads nowhere, or a page without a way home. Mend it in the pages, or save the new path if something was renamed. `open` puts a new page on `Overview.md`.
- **`learner_edits_moved_below_in`**: they wrote in a part that is made anew each time. Their lines now stand below it. Work them in or leave them.
- **`changed_since_last_save`**: these files are not as they were: you changed them, they did, or a mentor who was cut off. Read what is not from you. An answer they worked out on their own is `self` until you have seen how they do it.

## Without Python 3

If the program will not run by its own name, as on Windows, put `python3`, `python` or `py -3` before it. If there is none, or no shell, keep the notebook by hand and say that it is less protected that way:

- Read `.master/state.json`, or the last lines of `.master/events.jsonl` if they are newer.
- Add one line at the end of `.master/events.jsonl`, and never change an earlier one: `{"v": 1, "id": "<random>", "at": "2026-12-26T20:00:00+03:30", "data": { the fields above }}`. A session with Python understands it.
- Write the task, the way home and the dates into `Overview.md` yourself, outside the part between the `mentor` marks.

## Obsidian

The folder is ordinary Markdown. "Open folder as vault", choose it, then open `Overview.md`. Change none of its settings.
