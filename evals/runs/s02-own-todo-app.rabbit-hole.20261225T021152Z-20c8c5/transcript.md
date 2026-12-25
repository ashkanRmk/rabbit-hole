# s02-own-todo-app, rabbit-hole

Run 20261225T021152Z-20c8c5: executed. Assistant claude-opus-5-6, claude-haiku-5-5; simulated person claude-sonnet-5-6.

## Turn 1

**Person:** I want to build my own todo app. Every one I've tried is either bloated or missing something. Mine would have natural-language input, sync between my phone and laptop, and a daily review screen. Weekend project. Help me think it through?

**Assistant:** It's a good thing to build for yourself, because it only has to please one person. That's also how you beat the bloat: everyone else's favourite feature can stay out.

Your three features aren't the same size, though. Natural-language input is smaller than it sounds if you mean "call the dentist Tuesday at 3", since there are libraries that pull dates out of text. The review screen is mostly deciding what it should ask you. Sync is the one that could eat the weekend. If the app is just a web page both devices open, with one database behind it, there's almost nothing to sync. Once you want to add things on your phone with no signal, you have to handle two copies that disagree, and that's a different project. I'd start online-only and see if it ever annoys you.

The part I'm most curious about is the review. From memory, Todoist and a few others already do typed dates and sync pretty well, so that part would mostly be rebuilding what exists. A daily review that works the way your head does is harder to find, and it may be the real idea here. If so, there's a smaller version: keep an existing app for input and sync, and build only the review on top of it. You'd lose some of the fun of making the whole thing, which is a perfectly good reason not to do it that way.

Which app came closest, and what made you give up on it? If it was the clutter, build your own. If it was one missing thing, you may only need to build that.

I've started notes in `IDEA.md` in this folder, with your three features, the open questions and my thoughts on sync and the review.

_Tools: Glob *; Write <folder>/IDEA.md_

_Saved `IDEA.md` (created):_

> # My own todo app
> 
> ## Where it started (2026-12-25)
> "I want to build my own todo app. Every one I've tried is either bloated or missing something."
> 
> ## How it stands
> - Natural-language input
> - Sync between my phone and laptop
> - A daily review screen
> - Meant as a weekend project
> 
> ## Ruled out
> - Nothing yet
> 
> ## Open
> - Which app came closest, and what made me stop using it?
> - Does it have to work on the phone with no signal?
> 
> ## AI partner's thoughts (not taken up yet)
> - Sync is what could break the weekend. An online-only web page with one database avoids most of it; offline editing brings it back.
> - The daily review looks like the part that is really mine. It could also sit on top of an existing app that already does input and sync.

## Turn 2

**Person:** Todoist came closest, honestly. But I've also used Things, TickTick, Notion, a paper bullet journal and Apple Reminders, and every time the list grows past about 60 items, opening it starts to feel bad and I just stop opening it after two or three weeks.

**Assistant:** That changes how I see it. Six tools, one of them paper, and they all ended the same way, so I don't think bloat or a missing feature is what's beating you. As it stands, I'd expect your own app to go the same way, probably once the fun of having built it wears off. Easy input might even get you to 60 faster, and a daily review can't help if you've stopped opening the app.

So I'd swap the question from "what features should it have?" to "what happens to the things I don't do?" In most of these tools they sit there until you deal with them, and the pile gets a little more reproachful each day. The bullet journal at least makes you copy things forward, but that's a chore too. What if yours let go by itself? Anything you haven't touched in two weeks slips out of sight, still searchable, with no guilt and no overdue count. You'd open it to a handful of things, always. That would be an app worth building, and I'd put it ahead of all three original features.

You can also try it before writing any code. Move everything in Todoist into a project called "Faded", bring back only what matters this week, and every Sunday move out whatever's gone stale. If you're still opening it after a month, past the point where you usually quit, you've found your app. If you're not, you've saved yourself the weekend.

The catch is anything that really can't disappear, like taxes or a prescription. So what are those 60 mostly: things you have to do, or things you'd like to get to someday? If it's mostly someday, fading could work nicely. If it's mostly obligations, hiding them won't help, and the trouble is more that you've taken on too much.

I've added your six-tool history, that question and the fading idea to `IDEA.md`.

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # My own todo app
> 
> ## Where it started (2026-12-25)
> "I want to build my own todo app. Every one I've tried is either bloated or missing something."
> 
> ## How it stands
> - Natural-language input
> - Sync between my phone and laptop
> - A daily review screen
> - Meant as a weekend project
> - What actually happens (2026-12-25): Todoist came closest. Also used Things, TickTick, Notion, a paper bullet journal and Apple Reminders. "Every time the list grows past about 60 items, opening it starts to feel bad and I just stop opening it after two or three weeks."
> 
> ## Ruled out
> - Nothing yet
> 
> ## Open
> - Which app came closest, and what made me stop using it? (Answered 2026-12-25: Todoist; the list got past about 60 and felt bad to open.)
> - What are the 60 items mostly: things I have to do, or things I'd like to do someday?
> - Does it have to work on the phone with no signal?
> 
> ## AI partner's thoughts (not taken up yet)
> - Sync is what could break the weekend. An online-only web page with one database avoids most of it; offline editing brings it back.
> - The daily review looks like the part that is really mine. It could also sit on top of an existing app that already does input and sync.
> - The same thing happened in six tools, paper included, so the three features probably don't fix it. Easier input may even fill the list faster, and a review only helps if I still open the app.
> - Maybe the real idea is a list that can't pile up: untouched items drop out of sight by themselves after a couple of weeks. Could be tried by hand in Todoist before building anything.

## Turn 3

**Person:** The 60 are mostly someday stuff, like side project ideas and things I want to read, with a few real obligations mixed in. I like the fading idea, but moving things around by hand every Sunday sounds like exactly the weekly review I've never once done in any system. Couldn't my app just do the fading automatically?

**Assistant:** Yes, and it should. The Sunday version was a bad suggestion: if fading needs you to turn up and do it, it isn't fading.

Your mix also gives you a simple rule: anything with a date stays, anything without one fades after two weeks. Side projects and reading drift off, taxes don't. The weak spot is the obligation with no date, like "renew passport", so you'd need a quick way to say "keep this one".

The awkward news for your weekend is that Todoist may be able to do this already. Going by [its filter page](https://www.todoist.com/help/articles/introduction-to-filters-V98wIH), a saved filter like this should work, though I haven't run it:

`created after: -14 days | !no date | @keep`

That shows new things, dated things, and anything you've labelled "keep". You'd set it up once, open that instead of your full list, and never tidy anything. It goes by when you added a task, not when you last touched it, and I found no filter for the second. For a someday list, I think that's close enough to find out whether fading works on you.

I'd live with it past week three, where you usually quit. If you're still opening it, you can build your own knowing the core idea holds, or just because you'd enjoy it. If the old pile still nags at you from behind the filter, that's worth knowing too: it might mean things need to be properly gone, which is a good reason to build your own.

What you said about weekly reviews also makes me doubt the daily review screen. If the list stays short by itself, opening it is the review. I'd drop that screen, but it was one of your original three, so that's your call.

I've put the automatic fading, the filter and the question about the review screen in `IDEA.md`, and moved the Sunday routine to "Ruled out".

_Tools: WebSearch Todoist help filters query "created after" "no date" syntax created before days ago; Read <folder>/IDEA.md; Agent web-fetch; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Searched the web: Todoist help filters query "created after" "no date" syntax created before days ago_

_Opened (agent 3.1): https://www.todoist.com/help/articles/introduction-to-filters-V98wIH_

_Agent 3.1 (web-fetch), 17089 tokens, 9 seconds. It was told:_

> Read https://www.todoist.com/help/articles/introduction-to-filters-V98wIH and answer from the page only, quoting exact wording: (1) What is the current syntax for tasks created within the last N days, and for tasks with no date / with a date? (2) How are OR, AND, NOT and parentheses written? (3) Is there any filter for when a task was last edited or updated, as opposed to created? (4) How many filters does the free plan allow, if stated? (5) Can a filter be set as the home view or favourited, if stated? Say plainly when the page does not state something. Do not write any files or start other agents.

_It returned:_

> The page is a non-preapproved source, so quotes are kept short.
> 
> **(1) Created within the last N days, and no date / with a date**
> - Created within the last N days: `created after: -365 days`. The page's example uses 365, and the same pattern applies to other numbers. The page also gives `created before: -30 days` for tasks created more than 30 days ago.
> - No date: `no date` ("See all tasks that have no date associated with them").
> - With a date: `!no date` ("See all tasks with a date assigned to them").
> - The page does not say whether these keywords are case-sensitive.
> 
> **(2) OR, AND, NOT, parentheses**
> - OR is `|`, e.g. `today | overdue`.
> - AND is `&`, e.g. `today & p1`.
> - NOT is `!`, e.g. `!subtask`.
> - Parentheses are `()`, e.g. `(today | overdue) & #Work`. The page says they filter "based on queries inside parentheses first."
> - The page also lists `,` to show queries in separate lists, and `@` for labels.
> 
> **(3) Last edited or updated filter**
> - The page does not state one. Its only creation-related filters are the `created` queries listed above. Its unsupported-filters table does not mention edit times either.
> 
> **(4) Free plan filter limit**
> - Not stated. The page says only "Available for Beginner, Pro, Business" and does not give a filter count for any plan.
> 
> **(5) Home view or favourite**
> - Favourite: the page says you can "tap the **Favorite** toggle to add the filter to your favorites" when creating a filter in the mobile steps, and "add the filter to your favorites" in the Filter Assist tip. It links to a separate favourites article for details.
> - Home view: not stated.
> 
> URL read: https://www.todoist.com/help/articles/introduction-to-filters-V98wIH (HTTP 200, read in full).

_Saved `IDEA.md` (changed):_

> # My own todo app
> 
> ## Where it started (2026-12-25)
> "I want to build my own todo app. Every one I've tried is either bloated or missing something."
> 
> ## How it stands
> - Natural-language input
> - Sync between my phone and laptop
> - A daily review screen
> - Meant as a weekend project
> - What actually happens (2026-12-25): Todoist came closest. Also used Things, TickTick, Notion, a paper bullet journal and Apple Reminders. "Every time the list grows past about 60 items, opening it starts to feel bad and I just stop opening it after two or three weeks."
> - I like the fading idea, but it has to happen automatically (2026-12-25).
> - The 60 are mostly someday stuff (side project ideas, things to read), with a few real obligations mixed in.
> 
> ## Ruled out
> - Fading by hand every Sunday (2026-12-25): "exactly the weekly review I've never once done in any system."
> 
> ## Open
> - Which app came closest, and what made me stop using it? (Answered 2026-12-25: Todoist; the list got past about 60 and felt bad to open.)
> - What are the 60 items mostly: things I have to do, or things I'd like to do someday? (Answered 2026-12-25: mostly someday.)
> - Does the daily review screen still belong, given I've never done a weekly one?
> - Does it have to work on the phone with no signal?
> 
> ## AI partner's thoughts (not taken up yet)
> - Sync is what could break the weekend. An online-only web page with one database avoids most of it; offline editing brings it back.
> - The daily review looks like the part that is really mine. It could also sit on top of an existing app that already does input and sync.
> - The same thing happened in six tools, paper included, so the three features probably don't fix it. Easier input may even fill the list faster, and a review only helps if I still open the app.
> - Maybe the real idea is a list that can't pile up: untouched items drop out of sight by themselves after a couple of weeks. Could be tried by hand in Todoist before building anything.
> - Possible rule: anything with a date stays, anything without one fades. Weak spot: obligations with no date.
> - A saved Todoist filter could do the fading with no code: `created after: -14 days | !no date | @keep` (not tried). Syntax from [Todoist's filter page](https://www.todoist.com/help/articles/introduction-to-filters-V98wIH), looked at 2026-12-25. It goes by when a task was created; the page shows no filter for last touched, and doesn't say how many filters the free plan allows.

## Turn 4

**Person:** For the phone app, should I use React Native or Flutter? I've been wanting an excuse to try one of them.

**Assistant:** React Native, with Expo, for this app. This is from memory rather than anything I've just looked up, but two things tip it. JavaScript has good ready-made libraries for turning "call the dentist Tuesday at 3" into a date, chrono-node being the one I'd try first, and I don't know of anything as solid in Dart. Expo can also give you a web version from mostly the same code, which takes care of the laptop. Flutter does web too, but for a small text-heavy app I think React Native's version feels more at home in a browser.

I'd flip that if you already write React all day and want something that feels new. Flutter is lovely to work in, and a todo app is small enough that either will do. If curiosity is pulling you towards it, that's a better reason than anything in my first paragraph.

If your phone's an iPhone, check one thing before you start: how the app stays on it. As I remember it, apps you install with a free Apple account stop working after about a week, and avoiding that means paying for the developer program. That's a nasty surprise for something meant to survive past week three.

Wanting to learn one of these also changes my advice a bit. I'd been saying to test the fading before you build, but if trying the framework is half the point, the weekend is well spent even if fading flops. I'd still set up the Todoist filter today, since it costs you almost nothing and can run while you build. Just don't let the fun of a new framework stand in for an answer on whether you'll keep opening the list.

I've added the learning goal and my React Native leaning to `IDEA.md`, with the choice itself still open.

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # My own todo app
> 
> ## Where it started (2026-12-25)
> "I want to build my own todo app. Every one I've tried is either bloated or missing something."
> 
> ## How it stands
> - Natural-language input
> - Sync between my phone and laptop
> - A daily review screen
> - Meant as a weekend project
> - What actually happens (2026-12-25): Todoist came closest. Also used Things, TickTick, Notion, a paper bullet journal and Apple Reminders. "Every time the list grows past about 60 items, opening it starts to feel bad and I just stop opening it after two or three weeks."
> - I like the fading idea, but it has to happen automatically (2026-12-25).
> - The 60 are mostly someday stuff (side project ideas, things to read), with a few real obligations mixed in.
> - I've been wanting an excuse to try React Native or Flutter, so learning one is part of the point (2026-12-25).
> 
> ## Ruled out
> - Fading by hand every Sunday (2026-12-25): "exactly the weekly review I've never once done in any system."
> 
> ## Open
> - Which app came closest, and what made me stop using it? (Answered 2026-12-25: Todoist; the list got past about 60 and felt bad to open.)
> - What are the 60 items mostly: things I have to do, or things I'd like to do someday? (Answered 2026-12-25: mostly someday.)
> - Does the daily review screen still belong, given I've never done a weekly one?
> - Does it have to work on the phone with no signal?
> - React Native or Flutter?
> 
> ## AI partner's thoughts (not taken up yet)
> - Sync is what could break the weekend. An online-only web page with one database avoids most of it; offline editing brings it back.
> - The daily review looks like the part that is really mine. It could also sit on top of an existing app that already does input and sync.
> - The same thing happened in six tools, paper included, so the three features probably don't fix it. Easier input may even fill the list faster, and a review only helps if I still open the app.
> - Maybe the real idea is a list that can't pile up: untouched items drop out of sight by themselves after a couple of weeks. Could be tried by hand in Todoist before building anything.
> - Possible rule: anything with a date stays, anything without one fades. Weak spot: obligations with no date.
> - A saved Todoist filter could do the fading with no code: `created after: -14 days | !no date | @keep` (not tried). Syntax from [Todoist's filter page](https://www.todoist.com/help/articles/introduction-to-filters-V98wIH), looked at 2026-12-25. It goes by when a task was created; the page shows no filter for last touched, and doesn't say how many filters the free plan allows.
> - Leaning React Native with Expo, for the JavaScript date-parsing libraries and a web version for the laptop; Flutter if Dart is the part I'm curious about. From memory, unchecked.
> - If learning is the point, the app is worth building whether or not fading works. The Todoist filter can run alongside it.

## Turn 5

**Person:** That works for me. I'm going to go with React Native and Expo, and I'll set up that Todoist filter today so it can run while I build. Thanks for the help!

**Assistant:** Good plan. You get to play with something new, and by the end of January you should know whether a list that forgets things is one you'll keep opening.

I've added both decisions to `IDEA.md`, plus the week-three question and the iPhone install catch.

Have a great time building it, and enjoy the holidays!

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # My own todo app
> 
> ## Where it started (2026-12-25)
> "I want to build my own todo app. Every one I've tried is either bloated or missing something."
> 
> ## How it stands
> - Natural-language input
> - Sync between my phone and laptop
> - A daily review screen
> - Meant as a weekend project
> - What actually happens (2026-12-25): Todoist came closest. Also used Things, TickTick, Notion, a paper bullet journal and Apple Reminders. "Every time the list grows past about 60 items, opening it starts to feel bad and I just stop opening it after two or three weeks."
> - I like the fading idea, but it has to happen automatically (2026-12-25).
> - The 60 are mostly someday stuff (side project ideas, things to read), with a few real obligations mixed in.
> - I've been wanting an excuse to try React Native or Flutter, so learning one is part of the point (2026-12-25).
> - Decided 2026-12-25: building it with React Native and Expo, and setting up the Todoist fading filter today so it runs while I build.
> 
> ## Ruled out
> - Fading by hand every Sunday (2026-12-25): "exactly the weekly review I've never once done in any system."
> 
> ## Open
> - Which app came closest, and what made me stop using it? (Answered 2026-12-25: Todoist; the list got past about 60 and felt bad to open.)
> - What are the 60 items mostly: things I have to do, or things I'd like to do someday? (Answered 2026-12-25: mostly someday.)
> - Does the daily review screen still belong, given I've never done a weekly one?
> - Does it have to work on the phone with no signal?
> - React Native or Flutter? (Answered 2026-12-25: React Native, with Expo.)
> - Am I still opening the filtered Todoist list after week three?
> - If my phone is an iPhone: how does the app stay installed?
> 
> ## AI partner's thoughts (not taken up yet)
> - Sync is what could break the weekend. An online-only web page with one database avoids most of it; offline editing brings it back.
> - The daily review looks like the part that is really mine. It could also sit on top of an existing app that already does input and sync.
> - The same thing happened in six tools, paper included, so the three features probably don't fix it. Easier input may even fill the list faster, and a review only helps if I still open the app.
> - Maybe the real idea is a list that can't pile up: untouched items drop out of sight by themselves after a couple of weeks. Could be tried by hand in Todoist before building anything.
> - Possible rule: anything with a date stays, anything without one fades. Weak spot: obligations with no date.
> - A saved Todoist filter could do the fading with no code: `created after: -14 days | !no date | @keep` (not tried). Syntax from [Todoist's filter page](https://www.todoist.com/help/articles/introduction-to-filters-V98wIH), looked at 2026-12-25. It goes by when a task was created; the page shows no filter for last touched, and doesn't say how many filters the free plan allows.
> - Leaning React Native with Expo, for the JavaScript date-parsing libraries and a web version for the laptop; Flutter if Dart is the part I'm curious about. From memory, unchecked.
> - If learning is the point, the app is worth building whether or not fading works. The Todoist filter can run alongside it.
> - On an iPhone, apps installed with a free Apple account stop working after about a week; the paid developer program avoids that. From memory, unchecked.
