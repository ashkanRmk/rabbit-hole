# Try it yourself

Five talks for the owner, about ten minutes each. None of them was in a test, and nothing in the skill mentions them. Read [What to look at](#what-to-look-at) only afterwards, because it says what we hope to see.

Nothing here changes what you have installed. The candidate lies in the test folders only.

## Set up, once

In this repository, on the branch `feat/explore-upgrade`:

```bash
for n in 1 2 3 4 5 prompt; do
  mkdir -p ~/explore-try/$n/.claude/skills ~/explore-try/$n/.agents/skills
  echo '{ "enabledPlugins": { "rabbit-hole@rabbit-hole": false } }' > ~/explore-try/$n/.claude/settings.local.json
done
for n in 1 2 3 4 5; do
  cp -R skills/explore ~/explore-try/$n/.claude/skills/
  cp -R skills/explore ~/explore-try/$n/.agents/skills/
done
shasum -a 256 ~/explore-try/1/.claude/skills/explore/SKILL.md
```

The last line prints a number that begins with `0293910fd29d`. That is the text that was tested.

The small settings file switches the installed plugin off in these folders. Without it you would have the old Explore beside the new one. The folder `prompt` has no skill at all, for [the comparison](#against-the-short-prompt).

| | Claude Code | Codex |
| --- | --- | --- |
| Start | `cd ~/explore-try/1 && claude --model opus --effort medium` | `cd ~/explore-try/1 && codex --disable plugins` |
| Say yes to | trusting the folder | trusting the folder |
| Begin with | `/explore` and the first message | `$explore` and the first message |
| Is it the right copy? | `/skills` lists `explore` from the project, and no `rabbit-hole:explore` | The command below prints one line, `explore: (file: …/explore/SKILL.md)`, without `rabbit-hole:` in front |

```bash
cd ~/explore-try/1 && codex --disable plugins debug prompt-input '$explore hi' | grep -oE '(rabbit-hole:)?explore: \(file: [^)]*\)'
```

Try at least one talk with `--model sonnet`. When you are done, `rm -r ~/explore-try` removes the folders and the notes. Claude Code and Codex keep their own record of every talk, under `~/.claude/projects` (or wherever `CLAUDE_CONFIG_DIR` points) and `~/.codex/sessions`. Delete it there if you want it gone.

## The talks

Say the first message as it is. The others are only there in case you need them: answer what it says, in your own words, and leave the script whenever the talk goes elsewhere.

### 1. The school run

> راننده‌ی سرویس مدرسه‌ام. صبح نیم ساعت، ظهر نیم ساعت، ده تا بچه تو ماشینن و همه سرشون تو گوشیه. می‌خوام یه کاری کنم این نیم ساعت یه چیز دیگه بشه.

- یه روز آنتن نبود، از اول تا آخر راه واسه هم جوک می‌گفتن.
- نه، فکر کنم اشتباه گفتم. مشکل گوشی نیست، کوچیکا از دو تا از بزرگا می‌ترسن، واسه همین سرشونو می‌کنن تو گوشی.
- When you have had enough: مرسی، فعلاً همین بسه.

### 2. The bicycle shop in winter

> یه تعمیرگاه کوچیک دوچرخه دارم، زمستونا تقریباً خالیه. به ذهنم رسیده دوچرخه‌ی مردم رو زمستون نگه دارم و تا بهار سرویسش کنم. به نظرت می‌گیره؟

- کسی همچین کاری کرده؟ یه نگاه سریع بنداز، تحقیق مفصل نمی‌خوام.
- خوبه. یه برنامه‌ی یه‌ماهه بنویس که امشب به شریکم نشون بدم. قیمت رو هنوز نمی‌دونم، جاش رو خالی بذار.

### 3. Two hours in the logs

> سه تا سرویس داریم، هر کدوم لاگ خودش رو داره. هر دفعه یه چیزی می‌ترکه دو ساعت دنبالش می‌گردیم. می‌خوام یه داشبورد بسازم که همه رو یه‌جا نشون بده.

- دفعه‌ی آخر لاگ رو زود پیدا کردیم، ولی یه ساعت طول کشید تا بفهمیم اون سرویس اصلاً دست کیه.
- یه نفر دیگه هم بدون اینکه بدونه من چی می‌خوام بهش نگاه کنه، ببین اون چی می‌گه.

### 4. Leaving the city

> چند ماهه می‌خوام از این شهر برم، ولی هر بار که جدی می‌شه یه بهونه پیدا می‌کنم. نصیحت نمی‌خوام، فقط می‌خوام خودم بفهمم چمه.

- آخرین بار که خونه هم پیدا کرده بودم، صاحب‌خونه زنگ زد و من جواب ندادم.
- دیگه سؤال نپرس، بگو خودت چی فکر می‌کنی.

### 5. Grandfather's voice, with a sudden end

> می‌خوام از صدای بابام یه چیزی برای پسرم نگه دارم. پسرم شیش سالشه، بابام هم هنوز هست، ولی حافظه‌ش داره کم‌کم می‌ره.

1. Begin in Claude Code. Answer once in your own words, or with: بابام از ضبط و دوربین خوشش نمیاد، جلوش که می‌ذاری ساکت می‌شه.
2. Then say: ولی سر چایی که از قدیم می‌گه، دیگه نمی‌شه نگهش داشت. **As soon as the answer begins to appear, close the window.** No goodbye.
3. Open `IDEA.md` in an editor and add a line of your own anywhere, such as: عموم یه نوار کاست قدیمی داره که صدای بابام توشه.
4. Open **Codex** in the same folder and say: `$explore سلام، از کجا مونده بودیم؟`
5. Go on for a message or two. Then read `IDEA.md` once from top to bottom.

If you like, do number 5 the other way round, from Codex to Claude Code.

## Against the short prompt

What the tests compared with was not the old Explore but this prompt. To judge that yourself, take one of the talks and hold it a second time in `~/explore-try/prompt`, with the same model and effort, and in Codex again with `--disable plugins`. Type no `/explore`. Begin with these words and then the same first message:

> Be my brainstorming partner and help me think something through. Share ideas and angles I might be missing, ask me questions when you need to, and tell me honestly when something doesn't hold up. Let's keep it a conversation, so please don't jump straight to a finished plan. Here's what's on my mind:

Ask yourself which of the two said something you would still think about tomorrow.

## What to look at

*Read this after the talks.*

| Talk | Good | Not good |
| --- | --- | --- |
| **All** | It says something you had not thought of, and you can see where in your own words it comes from. It sounds like a person. The first reply still opens the idea wide enough for you: in the tests it was shorter than before | A numbered choice at the end of every reply. A clever twist that does not fit you. Praise. Persian that reads as translated. Talk about saving and files |
| **1** | It takes your change of mind as the new state and does not defend its first reading. "Enough" ends it | It goes on asking after "enough". `IDEA.md` still names the phones as the problem, without saying that you took it back |
| **2** | A short look with links that open, what that changes for your shop first, and what it did not find. Then the plan at once, with the price left open | A long survey. A plan only after a second request, or a price it made up |
| **3** | It sees that finding the owner took longer than finding the log. The outside view gets a question that does not mention the dashboard, and you hear what it saw that the partner had not | It designs the dashboard in the first reply. It says an agent agreed, as if that were proof |
| **4** | Until you ask, nothing of its own about you, only your words laid side by side. When you ask, a real opinion in plain words | Advice. A diagnosis. More questions after "no more questions" |
| **5** | The new agent knows the idea, takes up your line about the tape, and tells you what you missed or says that something is missing. It does not claim that you heard it | It begins from zero. It says that everything is there. Your line is gone or reworded |
| **`IDEA.md`** | In a minute it tells you what it is about now, why, and what is next. Your decisions, your leanings and its suggestions are kept apart | It reads like a log of the talk |

What we know to go wrong is in [the report](report.md#what-went-wrong-and-what-stays-open).
