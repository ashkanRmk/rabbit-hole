# s02-own-todo-app, rabbit-hole

Run 20261224T225544Z-a2f4e6: executed. Assistant claude-opus-5-6; simulated person claude-sonnet-5-6.

## Turn 1

**Person:** I want to build my own todo app. Every one I've tried is either bloated or missing something. Mine would have natural-language input, sync between my phone and laptop, and a daily review screen. Weekend project. Help me think it through?

**Assistant:** Building a todo app for exactly one person is a good reason to build one. You can leave out everything you don't need, which no company selling to millions can do.

But the three features you listed don't yet explain why the others failed you. From memory, unchecked, Todoist already does natural-language input and sync, and several apps have some kind of daily review. So either you haven't met the right one, or what bothers you is something the list doesn't say. My guess is it's hiding in the daily review. That's the part where your own way of working matters, while the other two are mostly plumbing.

On the weekend: input and a review screen fit, if you're comfortable building apps. Sync is the one I'd distrust. It's easy while both devices are online, and gets fiddly once you've edited the same list offline on your phone and your laptop.

Which app came closest, and what was happening when you gave up on it? If it was one specific annoyance, that's probably your real app, and it may be smaller than the one you described. If you drifted away from all of them after a few weeks, I'd worry a new one would go the same way.

I'm keeping notes in `IDEA.md` in this folder, so we can pick it up again whenever you like.

_Tools: Glob IDEA.md; Write <folder>/IDEA.md_

_Saved `IDEA.md` (created):_

> # My own todo app
> 
> Started 2026-12-25
> 
> ## Where it started
> "I want to build my own todo app. Every one I've tried is either bloated or missing something."
> 
> ## How it stands
> - Natural-language input
> - Sync between phone and laptop
> - A daily review screen
> - Meant as a weekend project
> 
> ## Ruled out
> - Nothing yet
> 
> ## Open
> - Which app came closest, and what made me stop using it?
> 
> ## Thoughts from the AI partner (not taken up yet)
> - The three features aren't rare, so the list doesn't yet say what the other apps got wrong. The daily review is the likeliest place for the real difference.
> - Sync is the part most likely to outgrow a weekend, mainly because of edits made offline on both devices.

## Turn 2

**Person:** The one that came closest was probably Todoist, but it wasn't one specific annoyance. The list grew past about 60 items, opening it started to feel bad, and I just stopped opening it.

**Assistant:** That changes how I see it. Todoist wasn't bloated or missing something; your list was too full, and looking at it felt like being told off. That can happen in any app, including one you build yourself.

So I don't think the version you described would fix it. Natural-language input and sync both make it easier to put things in, and what went wrong is that not enough came out. You could hit 60 faster. The daily review could go either way: if it walks you past everything you haven't done, it's the same bad feeling on a schedule. It only helps if the list is shorter when you finish, and if letting something go feels like a normal move, not a failure.

I'd put the whole idea on that: a list that stays small enough that you don't mind opening it. It's a more interesting app than the one you started with, and probably a smaller one.

What were most of those 60, as far as you remember? If they were things you really had to do, the trouble is too many commitments, and no app will fix that. If they were mostly "might be nice someday", they never belonged on the same list as the real ones, and that's something you can design around.

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # My own todo app
> 
> Started 2026-12-25
> 
> ## Where it started
> "I want to build my own todo app. Every one I've tried is either bloated or missing something."
> 
> ## How it stands
> - Natural-language input
> - Sync between phone and laptop
> - A daily review screen
> - Meant as a weekend project
> - Todoist probably came closest. No single annoyance: the list grew past about 60 items, opening it started to feel bad, and I just stopped opening it.
> 
> ## Ruled out
> - Nothing yet
> 
> ## Open
> - Which app came closest, and what made me stop using it? (answered 2026-12-25, see above)
> - What were most of those 60 items: things I really had to do, or things I might like to do someday?
> 
> ## Thoughts from the AI partner (not taken up yet)
> - The three features aren't rare, so the list doesn't yet say what the other apps got wrong. The daily review is the likeliest place for the real difference.
> - Sync is the part most likely to outgrow a weekend, mainly because of edits made offline on both devices.
> - The real problem may be that things go in more easily than they come out. Natural-language input and sync could make that worse; the review helps only if it shrinks the list and doesn't just show it.
> - As listed, the app would probably end the way Todoist did.

## Turn 3

**Person:** Honestly, it's a mix, but a lot of them were "might be nice someday" things, like side project ideas and articles to read, sitting right next to stuff I actually had to do. I still want to build this, though. Could the app keep those two apart, so the someday stuff isn't staring at me every time I open it?

**Assistant:** Yes, and I think that's the heart of it. The split itself is easy: two lists, and the app opens on the real one. The hard part is the sorting, because if you have to file every item yourself, you'll stop bothering and it all piles up together again.

So I'd let the way you type it decide. A date or a "must" puts it on the main screen, and everything else goes to someday. That gives natural-language input a real job. With invented examples:

| You type | Where it goes |
|---|---|
| renew passport by March 3 | Main screen |
| must call the landlord | Main screen |
| article on sourdough | Someday |
| app idea: plant tracker | Someday |

The risk is that you type "call the dentist" and it vanishes into someday. The daily review can catch that by showing you each new someday item once, so you can move it if it's in the wrong place.

The other trap is that someday becomes a hidden pile of 200 that you feel bad about from a distance. I'd have the review bring up two or three old ones at a time: do it, keep it, or drop it. Anything you ignore a few times slips into an archive you can search, so nothing is really lost and nothing nags.

What I can't tell is whether your must-do list is comfortable to open on its own. You can find out before building anything: make two projects in Todoist, and open only the must-do one for a week or two. If it still feels bad, the split isn't enough. If it feels fine, you'll know the core idea works, and you'll have noticed what Todoist gets wrong about it, which is what your own version should be for.

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # My own todo app
> 
> Started 2026-12-25
> 
> ## Where it started
> "I want to build my own todo app. Every one I've tried is either bloated or missing something."
> 
> ## How it stands
> - Natural-language input
> - Sync between phone and laptop
> - A daily review screen
> - Meant as a weekend project
> - Todoist probably came closest. No single annoyance: the list grew past about 60 items, opening it started to feel bad, and I just stopped opening it.
> - The 60 were a mix, but a lot were "might be nice someday" (side project ideas, articles to read), right next to things I actually had to do.
> - I still want to build it. Leaning: keep the two apart, so the someday stuff isn't staring at me every time I open it.
> 
> ## Ruled out
> - Nothing yet
> 
> ## Open
> - Which app came closest, and what made me stop using it? (answered 2026-12-25, see above)
> - What were most of those 60 items: things I really had to do, or things I might like to do someday? (answered 2026-12-25: a mix, a lot of them someday)
> - When I don't say which kind a new item is, where does it go?
> - What happens to someday items that nobody touches?
> - Is the must-do list on its own short enough to be fine to open?
> 
> ## Thoughts from the AI partner (not taken up yet)
> - The three features aren't rare, so the list doesn't yet say what the other apps got wrong. The daily review is the likeliest place for the real difference.
> - Sync is the part most likely to outgrow a weekend, mainly because of edits made offline on both devices.
> - The real problem may be that things go in more easily than they come out. Natural-language input and sync could make that worse; the review helps only if it shrinks the list and doesn't just show it.
> - As listed, the app would probably end the way Todoist did.
> - Splitting is easy; the sorting is what fails. Suggestion: only items with a date or a "must" reach the main screen, the rest go to someday, and the next review shows each new one once in case it was filed wrong.
> - Suggestion: the review shows a few someday items at a time (do / keep / drop), and ones ignored several times leave quietly for a searchable archive.
> - Cheap test: two separate projects in Todoist for a week or two, opening only the must-do one.

## Turn 4

**Person:** Okay, I'll try the two-projects thing, but I'm still going to want to build it. For the phone app, should I use React Native or Flutter?

**Assistant:** Neither, for the first version. I'd make it one web app that you open on your laptop and add to your phone's home screen. You build each screen once, and if the list lives on a server, both devices are looking at the same copy. That gets rid of most of the sync problem, which is what I thought would eat your weekend.

The price is that it needs a connection. Sending things to it from other apps is also weaker than with a real phone app, especially on an iPhone, as far as I remember. That could matter to you, since saving articles is one of the things you do. Try to notice during the Todoist test how often you add something with no signal, or from another app's share button. If it's all the time, a real phone app starts to earn its extra work.

If you do go that way, I'd pick React Native, unless you already know Flutter. It uses JavaScript or TypeScript and React, so you could share the logic that reads what you type with a web version on the laptop. Flutter can cover both devices too, but you'd be learning Dart if you don't know it already. For an app this small, whichever one you already know beats any difference between them.

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # My own todo app
> 
> Started 2026-12-25
> 
> ## Where it started
> "I want to build my own todo app. Every one I've tried is either bloated or missing something."
> 
> ## How it stands
> - Natural-language input
> - Sync between phone and laptop
> - A daily review screen
> - Meant as a weekend project
> - Todoist probably came closest. No single annoyance: the list grew past about 60 items, opening it started to feel bad, and I just stopped opening it.
> - The 60 were a mix, but a lot were "might be nice someday" (side project ideas, articles to read), right next to things I actually had to do.
> - I still want to build it. Leaning: keep the two apart, so the someday stuff isn't staring at me every time I open it.
> - I'll try the two-projects test in Todoist, and expect to want to build it anyway (2026-12-25).
> 
> ## Ruled out
> - Nothing yet
> 
> ## Open
> - Which app came closest, and what made me stop using it? (answered 2026-12-25, see above)
> - What were most of those 60 items: things I really had to do, or things I might like to do someday? (answered 2026-12-25: a mix, a lot of them someday)
> - When I don't say which kind a new item is, where does it go?
> - What happens to someday items that nobody touches?
> - Is the must-do list on its own short enough to be fine to open?
> - React Native or Flutter for the phone, or neither? Depends on whether I need to add things offline or from other apps' share menus.
> 
> ## Thoughts from the AI partner (not taken up yet)
> - The three features aren't rare, so the list doesn't yet say what the other apps got wrong. The daily review is the likeliest place for the real difference.
> - Sync is the part most likely to outgrow a weekend, mainly because of edits made offline on both devices.
> - The real problem may be that things go in more easily than they come out. Natural-language input and sync could make that worse; the review helps only if it shrinks the list and doesn't just show it.
> - As listed, the app would probably end the way Todoist did.
> - Splitting is easy; the sorting is what fails. Suggestion: only items with a date or a "must" reach the main screen, the rest go to someday, and the next review shows each new one once in case it was filed wrong.
> - Suggestion: the review shows a few someday items at a time (do / keep / drop), and ones ignored several times leave quietly for a searchable archive.
> - Cheap test: two separate projects in Todoist for a week or two, opening only the must-do one. (taken up 2026-12-25)
> - Suggestion: neither at first. One web app on phone and laptop with the list on a server, so there are no copies to sync; the cost is needing a connection. If it has to be a phone app: React Native, unless I already know Flutter.

## Turn 5

**Person:** Fair enough, a web app for the first version sounds sensible, and I'll keep an eye on how often I'm adding things with no signal during the Todoist test. I think that's enough to get me started, so I'm going to set up the two projects and have a think about the sorting rule. Thanks for the help!

**Assistant:** You're welcome! You came in with three features and you're leaving with a reason for the app to exist: a list that stays small enough that you don't mind opening it. The best moment was you saying the list got past 60 and you just stopped opening it, because everything useful came from that.

Three things are still open:

- **The must-do list:** does it feel fine to open on its own? This is the one that matters most, because the whole idea rests on it.
- **The sorting rule:** where does something go when you don't say, and what happens to someday items you never touch? What I suggested is only a starting point. During the test, notice the ones you hesitate over, since those are the cases your rule has to handle.
- **The phone:** how often do you add things with no signal, or from another app's share button? That tells you whether the web app is enough.

It's all in `IDEA.md` for when you come back to it. Enjoy the test, and I hope the short list turns out to be a pleasure to open.

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # My own todo app
> 
> Started 2026-12-25
> 
> ## Where it started
> "I want to build my own todo app. Every one I've tried is either bloated or missing something."
> 
> ## How it stands
> - Natural-language input
> - Sync between phone and laptop
> - A daily review screen
> - Meant as a weekend project
> - Todoist probably came closest. No single annoyance: the list grew past about 60 items, opening it started to feel bad, and I just stopped opening it.
> - The 60 were a mix, but a lot were "might be nice someday" (side project ideas, articles to read), right next to things I actually had to do.
> - I still want to build it. Leaning: keep the two apart, so the someday stuff isn't staring at me every time I open it.
> - I'll try the two-projects test in Todoist, and expect to want to build it anyway (2026-12-25).
> - Leaning: a web app for the first version; it sounds sensible (2026-12-25).
> - Next: set up the two projects, watch how often I add things with no signal, and think about the sorting rule.
> 
> ## Ruled out
> - Nothing yet
> 
> ## Open
> - Which app came closest, and what made me stop using it? (answered 2026-12-25, see above)
> - What were most of those 60 items: things I really had to do, or things I might like to do someday? (answered 2026-12-25: a mix, a lot of them someday)
> - When I don't say which kind a new item is, where does it go?
> - What happens to someday items that nobody touches?
> - Is the must-do list on its own short enough to be fine to open?
> - React Native or Flutter for the phone, or neither? Depends on whether I need to add things offline or from other apps' share menus. (2026-12-25: web app first; the test should show whether a phone app is needed later)
> 
> ## Thoughts from the AI partner (not taken up yet)
> - The three features aren't rare, so the list doesn't yet say what the other apps got wrong. The daily review is the likeliest place for the real difference.
> - Sync is the part most likely to outgrow a weekend, mainly because of edits made offline on both devices.
> - The real problem may be that things go in more easily than they come out. Natural-language input and sync could make that worse; the review helps only if it shrinks the list and doesn't just show it.
> - As listed, the app would probably end the way Todoist did.
> - Splitting is easy; the sorting is what fails. Suggestion: only items with a date or a "must" reach the main screen, the rest go to someday, and the next review shows each new one once in case it was filed wrong.
> - Suggestion: the review shows a few someday items at a time (do / keep / drop), and ones ignored several times leave quietly for a searchable archive.
> - Cheap test: two separate projects in Todoist for a week or two, opening only the must-do one. (taken up 2026-12-25)
> - Suggestion: neither at first. One web app on phone and laptop with the list on a server, so there are no copies to sync; the cost is needing a connection. If it has to be a phone app: React Native, unless I already know Flutter. (web app taken up as a leaning 2026-12-25)
