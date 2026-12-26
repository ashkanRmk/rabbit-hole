# The notebook in detail

Read this when you need something the skill does not say. `NB` is the command given there.

## Commands

| | |
| --- | --- |
| `NB open [--in FOLDER]` | Where things stand. Several notebooks, around here and directly below: it lists them, and you name one with `--in`, also when you save |
| `NB open --no-save` | The same, and not a file is touched. For somebody who wants nothing kept |
| `NB start [--in FOLDER] 'JSON'` | A new notebook, in the folder if nothing but the page of its first task is there, otherwise in a new folder inside it. The answer says where |
| `NB save --rev N [--in FOLDER] 'JSON'` | Adds one step. Its answer gives the `ids` of the evidence |
| `NB skill NAME [--skip N]` | Everything known about one skill, with the last 15 pieces of evidence and their ids. `older` says how many come before: `--skip 15` shows those |
| `NB copy --to FOLDER '["word", "another"]'` | A new notebook without these words. See "Forgetting" |

The JSON may also come on standard input, for a shell that breaks the quotes. Claude Code then asks the learner for permission each time.

## Fields, all optional but `title` at the start

Each text is one line of at most 600 characters, the text of `finished` 1,200. Code of several lines and long explanations belong on a page.

| Field | Holds |
| --- | --- |
| `title`, `lang` | In the learner's language; `fa`, `en`, … |
| `labels` | Words of the made pages, for a language other than English and Persian. The names are under `LABELS` in `scripts/notebook.py` |
| `goal` | `text`, `done_when` (how both of you will know), `by` (a date), `project` (its path), and what else changes your choices, such as `use`, `limits`, `depth`, `skip`. Only the parts you send change; `null` drops one |
| `now` | The one open task: `task`, `link` (a page here, or a web address), `done_when`, `why`, `minutes`, `left_off`, `help` (a list), `private`. It replaces the last one whole. `null` when nothing is open, which an end does by itself |
| `evidence` | A list: `skill` (a short name that stays the same), `kind`, `did`, `task` (a short name of the problem), `ok`, `slip`, `help` (a list: hints, and what you or another AI wrote), `allowed` (what they were free to use: documentation, a calculator), `ref` (their file, as seen from the notebook), and `title`, `note`, `ask`, `check`, `important` for the skill itself |
| `skills` | The same last five by skill name, `needs` (a list of skills it builds on), and `due` (a date) when they want a review later. `null` drops a step that was only planned |
| `mistakes` | A list: `id`, `skill`, `believed`, `really`, `state` (`open`, `fixed`, `back`), `note`, and for the next mentor `tried` (a list of explanations that did not help; new ones are added), `worked`, `retest` (how to look again) |
| `hunches` | For the next mentor, by name, at most 6: `think`, `because` (what you saw), `next` (what to try). `null` when it no longer holds |
| `facts` | What to remember about them, by name: time, equipment, wishes. At most 20; `null` forgets one |
| `decisions` | A list of what was decided and why |
| `retract` | A list of `evidence` (its id) and `why`. It stays on record and no longer counts |
| `finished` | How it ended. See "Goals and ends" |

`private`, `tried`, `worked`, `retest` and `hunches` never reach a page that the helper makes, and must not stand on one of yours. They are plain text in the folder all the same: note nothing there that would hurt them to read.

`help` written in `now` is what this task has already had: keep adding to it, so that the next mentor does not begin again. Put into `private` what the next mentor must know and the learner should not read yet, such as where the error is.

`Review.md` shows `ask` with its date, and `check` under it. Write both so that they work without you and without giving the answer away: "run it with your own prices and add them by hand", not "it prints 45".

## What the levels mean

You say what you saw, and the helper works out what it bears.

- `alone`, `later` (it lasted a day or more), `elsewhere` (it carried over). `still_to_show` in `NB skill` names what is missing.
- `solid` needs at least two different successes alone, one of them after a day or more with no help in between, and one in a new kind of case. One new task days later can be both of the last two.
- A day is 24 hours and not a date. That is a choice of this skill and no law.
- The same `task` again within a day, after a look, help or a success, is a repetition and adds nothing. The same task is never `elsewhere`, whenever it is.
- A failure takes a skill down until it is shown anew. A mere slip, such as a typo they mended themselves, does not: `"ok": false, "slip": true`.
- A mistake that is `open` or `back` holds its skill down too. Mark it `fixed` when they have got past it, and not when you have explained it.
- What was only `self` gets no date of its own: set `due` if it is worth coming back to.

The next review comes sooner after help or a failure and later after a success. A `due` that they chose holds until the next attempt. What is important is looked at once more on the day before `goal.by`.

## Goals and ends

- **The same goal, clearer:** send the new `text` with `"same": true`. The other parts of `goal` need nothing.
- **Another goal:** send its `text`. The old one is set aside with its task, date and reviews, and stays on `Progress.md`; what they can do stays theirs. If the old text comes back later, so does all of it. Name under `skills` what the new goal uses of the old. Change `title` if it no longer fits.
- **The end:** `"finished": {"outcome": …, "text": …, "proof": […]}`

| `outcome` | When |
| --- | --- |
| `achieved` | They did what `goal.done_when` says. `proof` holds ids of what they did `alone`, `later` or `elsewhere` for this goal; `".1"` is the first evidence in the same save. If `goal.done_when` is missing, agree on one, and not on one that is easier afterwards |
| `partly` | Some of it. `text` says which |
| `paused` | They mean to come back. The open task stays |
| `stopped` | They are done with it, whatever the reason |
| `told` | They say that they can, and you have not seen it |

`text` says what they can do now, what you saw of it, what is thin and how to keep it. A small goal ends when its own measure is met: it need not be `solid`. A text alone in `finished` is kept as their closing words and claims nothing. If proof is taken back later, the pages stop saying that the goal was reached and the answer tells you so (`no_longer_shown`): tell them, and leave it to them what follows. `null` takes the end back.

## Putting it right

- **You judged wrongly:** in one save `retract` the evidence and write it down as what it was.
- **They judged a page wrongly, or a note is wrong:** mend the page. Lines that they wrote stay.

## Forgetting

`null` takes a fact or a hunch out of use. The earlier lines of `.master/events.jsonl` still hold it, because nothing there is ever changed. Say so when they ask you to forget something.

If it has to go for real: `NB copy --to "../new folder" '["Marc", "Contoso"]'` makes a second notebook in which these words are gone, in capitals, with other letters of the same script, in links and in names. List each word that points to the person, also parts of a name. Longer words are safer: `al` is taken out of `goal` too. Then read them what the answer says:

- `words_found_in_the_copy` must be empty.
- `not_copied`: pages with the word in their name, pictures and other files that could not be looked into.
- `original_still_holds_them`: the old notebook is as it was. Deleting it is for them to do, once they have looked at the copy.
- `not_reached`: synced folders, backups, git and the chats. Nobody can promise that these are clean.

Better is not to write it down: a colleague instead of a name, made-up numbers instead of a salary.

## When the answer is not `"saved": true`, or says more

- **"somebody saved in the meantime"**: `open`, compare, and save again what still holds.
- **"NOT saved"**: tell them once, plainly. Name the last step that was saved. Offer goal, open task, help given and what they can do as a short Markdown text to keep.
- **`pages_not_updated`**: the progress is safe, and the pages follow at the next `open`. If it names a page that is a link or not UTF-8, tell them: that one stays as it is until they change it.
- **`problems`**: a damaged line or a newer version. Nothing was deleted. Say what is missing and ask about it if it matters; never repair the log by guessing. With a newer version the pages stay as they are too, until the skill is updated.
- **`fix`**: a page that is not there yet, a link that leads nowhere, a page without a way home, or a private note on a page. Mend it in the pages, or save the new path if something was renamed. `open` puts a new page on `Overview.md`.
- **`pages_lack`**: something without which a page leaves them alone, such as a review without `ask`. Add it with the next save.
- **`learner_edits_moved_below_in`**: they wrote in a part that is made anew each time. Their lines now stand below it. Work them in or leave them.
- **`changed_since_last_save`**: these files are not as they were: you changed them, they did, or a mentor who was cut off. Read what is not from you. An answer they worked out on their own is `self` until you have seen how they do it.

## Without Python 3

If the program will not run by its own name, as on Windows, put `python3`, `python` or `py -3` before it. If there is none, or no shell, keep the notebook by hand and say that it is less protected that way:

- Read `.master/state.json`, or the last lines of `.master/events.jsonl` if they are newer.
- Add one line at the end of `.master/events.jsonl`, and never change an earlier one: `{"v": 2, "id": "<random>", "at": "2026-12-26T20:00:00+03:30", "data": { the fields above }}`. The time needs its offset, or it proves no delay. A session with Python understands it.
- Write the task, the way home and the dates into `Overview.md` yourself, outside the part between the `mentor` marks.

## Obsidian

The folder is ordinary Markdown. "Open folder as vault", choose it, then open `Overview.md`. Change none of its settings.
