### Turn 1

PERSON: I want to build my own todo app. Every one I've tried is either bloated or missing something. Mine would have natural-language input, sync between my phone and laptop, and a daily review screen. Weekend project. Help me think it through?

ASSISTANT: I think it's a good weekend project, partly because it only has to please one person. Most of the bloat in todo apps is other people's needs, and you get to skip all of those.

Your three features aren't equal, though. Natural-language input and sync are both common in existing apps, as far as I know. The daily review is where yours could be different, because it's an opinion about how your day should go: what happens to the things you didn't do, whether they roll over quietly, or whether you have to face each one and decide. I'd start there and let the rest stay plain.

Sync is what could eat the weekend. If both devices edit offline and reconcile later, you've taken on a hard problem. If it's one small server and a web page you open on both, there's almost nothing to sync, but you lose offline use. I'd take that trade for a first version. The catch is capture: if adding a task on your phone means opening a browser and waiting for a page, you may stop doing it, however good the review is.

Which app came closest, and what made you stop using it? If one thing was missing, you might only need to build that piece on top of an existing app. If they all just felt wrong, that's a better reason to build your own.

I've started notes in `<folder>/IDEA.md`, with what you want, that open question, and my thoughts kept separate from yours. That's a temporary folder, so move the file somewhere permanent if you want to keep it.

### Turn 2

PERSON: The closest was probably Todoist or Things, but I've also tried TickTick, Notion, a paper bullet journal and Apple Reminders, and I dropped every one of them after two or three weeks. It always goes the same way: the list grows past about 60 items, opening it starts to feel bad, and I stop opening it.

ASSISTANT: That changes how I see it. Six tools, one of them paper, all ending the same way: I don't think a missing feature is the problem. Things go onto the list faster than they come off, and after a couple of weeks it's mostly a record of what you haven't done. I'd stop opening it too.

As they stand, your three features don't fix that. Natural-language input makes adding easier, so you might reach 60 sooner. And I take back some of my enthusiasm for the daily review: going through 60 stale items every morning could be the bad feeling, on a schedule.

What might be worth building is a list that shrinks by itself. Anything you haven't touched in, say, ten days drops out of sight unless you choose to keep it. It isn't deleted, just no longer staring at you. Then the review is a handful of things about to fade, and doing nothing is a perfectly good answer. The weak spot is anything with real consequences, like taxes or a renewal, which would have to be exempt.

You could also fake that by hand in Todoist or Things before writing any code, by clearing out the old stuff every few days. If you're still opening it after week three, you've found your app. If you'd enjoy building it anyway, that's reason enough, but I'd build it around the fading.

When you stopped opening those lists, what happened to the 60 things? If most of them never mattered, letting them fade is safe. If dropping them hurt you, the trouble is more that you've taken on too much, and no list will fix that.

### Turn 3

PERSON: The stuff on those lists was mostly small things that didn't really matter, with a few that did mixed in, and I couldn't face sorting out which was which. I do like the fading idea, but I still want to build it rather than spend three weeks tidying Todoist by hand.

ASSISTANT: Fair enough, build it. Three weeks of tidying by hand is the very chore you keep quitting, so it wouldn't have been much of a test anyway.

What you couldn't face was the sorting, so the app should never ask you to sort a pile. The easiest moment to judge a task is when you type it, because there's only one and you know why you're adding it. "Renew passport by March 3" has a real deadline, so it stays. "Look into better desk lamp" doesn't, so it fades. You could also type "keep" for something that matters but has no date. That gives natural-language input a real job, and it can be small: spot a date, spot one word.

You'll sometimes forget to mark something that matters, and that's what the daily review is for: only the few things about to fade today, with one tap to keep any of them. If you skip a week, they fade without you and you come back to a short list instead of a guilty one. Faded things should stay searchable, so a mistake is recoverable.

The part I'm least sure of is the kept pile. On a nervous day everything feels important, and "keep" could quietly become your next 60. I'd put a hard limit on undated keeps, maybe seven, so adding an eighth means letting one go. It might annoy you, but this is the one place I think the app should push back.

For the weekend, I'd protect the fading and quick capture on your phone, and keep everything else crude: one small server, a plain page, no offline. You'll only know whether it works around week three, when you'd normally stop opening it, so I'd leave any polish until after that.

### Turn 4

PERSON: Okay, building it around the fading sounds right to me. For the phone app, should I use React Native or Flutter?

ASSISTANT: Neither, for the first version. Make one web page that works on both devices and add it to your phone's home screen. Everything that makes this app yours, the fading, the keeps and the review, is just rules about dates and a short list on a screen, so native code wouldn't improve any of it. With either framework, a good part of the weekend could go on setup, signing and getting the thing onto your phone.

What a web page does badly is quick capture, and you can get around that. On an iPhone, the Shortcuts app can ask for a line of text and send it to your server, and you can put that on the home screen. Android has automation apps that do much the same. So you'd add tasks through the shortcut and use the page for looking and reviewing. Since the server will be reachable from the internet, put a login on the page and a secret token in the shortcut.

Native starts to make sense if you're still using it after week three and you're missing something specific, like a widget, offline use or dependable notifications. Then I'd pick React Native with Expo, mostly because you could carry over the JavaScript that handles dates and fading. If you already know Dart, Flutter is just as good a choice. For an app this plain, what you already know matters more than any difference between the two.

If you were hoping to learn mobile development along the way, that changes my answer: go native now, and accept that it'll probably take more than a weekend.

### Turn 5

PERSON: Okay, a web page with a Shortcut for adding tasks makes sense, so I'll start there and leave the native app until I actually miss something. I'm going to get the fading and quick capture working this weekend. Thanks for the help!

ASSISTANT: You're welcome! That's a good weekend's worth, and those are the right two pieces to start with. You came in with three features and you're leaving with a reason for the app to exist, and that came from you being honest about the 60 items.

I've added your decisions to `IDEA.md`, along with what's still open: how many days before something fades, how the few that matter stay put, and how to stop the kept ones piling up. You can guess at all three for now and adjust once you're using it. The file is still in that temporary folder, so move it in with your project before it gets cleaned up.

Have fun with it. I hope you're still opening it in week four.

[The person ended the conversation.]
