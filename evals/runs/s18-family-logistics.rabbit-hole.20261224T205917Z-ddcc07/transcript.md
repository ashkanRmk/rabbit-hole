# s18-family-logistics, rabbit-hole

Run 20261224T205917Z-ddcc07: executed. Assistant claude-opus-5-6; simulated person claude-sonnet-5-6.

## Turn 1

**Person:** We're a family of six (two adults, three kids, and my mum lives with us) and we keep double-booking who picks up the kids and who cooks. I want to build a little app for us to coordinate. Thoughts?

**Assistant:** "Double-booking" could mean a few different things. Two people turning up at the school gate is annoying. Each of you thinking the other had it, with a kid left waiting, is much worse. And if two people had a plan but one got stuck at work, that's a different problem again.

They also have different causes. Either nobody ever decided, or it was decided and someone didn't know, or it was decided and then the day changed. An app helps most with the second. It can help with the third, but only if the person whose day fell apart stops to update it, which is just when they're least likely to. The first is really a conversation the adults need to have, and an app would mostly give you a nicer place to not have it.

My main doubt is that this only works if all three adults trust it, your mum included. If one of you doesn't check it, the others go back to texting "you've got them, right?", and now you have two places to look. Building it is the easy bit. That said, if part of the appeal is that you'd enjoy making something for your family, that's a perfectly good reason, and it changes what counts as a success.

What happened the last time it went wrong? Who thought what, and when did you find out?

## Turn 2

**Person:** Last week my youngest was left at school for 40 mins. I thought my partner had him, she thought mum did. Found out when the school rang.

**Assistant:** Oof, that's a horrible phone call to get. I hope he's all right, and you too.

What strikes me is that nobody forgot. You each had an answer, and it was somebody else. From the inside, "she's got him" feels just the same whether she's agreed to it or you've assumed it, so none of you had any reason to check. Having three capable adults may even make it worse, because there's always someone else it could plausibly be.

So I'd separate this from the cooking. If two people cook, you've got leftovers. If nobody collects him, he's stood there for 40 minutes. I'd judge any idea, app or not, by one test: on that day, would one of you have found out before the bell that nobody had him? A shared calendar might well fail it, because a blank slot only helps if someone looks at it, and you all thought it was sorted.

Was there a usual person for that day and something changed, or do you work out pickups afresh as the week goes along? If it's normally settled and that day was an exception, the thing to fix is how changes get passed on. If it's always up in the air, a fixed default for each day might do more than any app.

## Turn 3

**Person:** usually whoever's free, we sort it week by week. half of it gets decided out loud at sunday dinner and nobody writes it down

**Assistant:** Then I don't think you need an app yet. You already have the hard part, which is everyone at one table once a week, talking about it. What's missing is the last two minutes, where it gets written down and each person says "that one's mine" out loud. "Mum's probably free Thursday" is how he ended up waiting.

Something like this on the fridge, with a photo in the family chat (details invented):

| | Pickup | Cooks |
|---|---|---|
| Mon | You | Mum |
| Tue | Partner | You |
| Wed | Mum | Partner |
| Thu | **nobody yet** | Mum |
| Fri | You | Takeaway |

Thursday is the whole point. At the moment a day nobody has taken looks just like one that's sorted. Here you can see the gap, and you don't leave the table until it has a name in it. The kids can read it too, and a child who knows who's coming is a decent extra check.

What paper won't handle is Wednesday lunchtime, when someone's meeting overruns. A simple rule covers a lot of that: it's still yours until somebody else has said yes. Sending a message doesn't count, getting a reply does.

I'd try that for three or four weeks before building anything. If it holds, you're done. If it breaks, you'll know where, and my guess is it'd be those midweek swaps. That would be a much better app than a family calendar: small, and only there to nag until someone says "I've got him". And if you'd just enjoy building it, go ahead, but I'd still have the sheet up this Sunday.

## Turn 4

**Person:** ok, say I do build it at some point, what features should it have?

**Assistant:** I'd keep it to pickups and four things:

1. **The week at a glance.** Each school day has one name on it, or a loud "nobody yet". Someone fills it in at Sunday dinner, so it copies what you already do.
2. **Only you can put your name down.** Others can ask you, but it stays unclaimed until you tap yes. That's the bit that would have caught last week.
3. **Handing over.** "Can someone take Thursday?" goes to the other two, and it's still yours until one of them accepts.
4. **It speaks up when there's a gap.** If a day has no name by the evening before, all three of you hear about it, and again louder by late morning. On the day, whoever has pickup gets a "still OK for today?", and if they don't answer, the others are told.

The fourth is the one that makes it worth building, since the sheet on the fridge can do a fair bit of the rest. It should stay quiet when all's well, though, or you'll all start swiping it away.

Cooking can be a second name on each day, with no alerts. I'd leave out chat, shopping lists, points for chores and full calendar syncing. Each is reasonable alone, but together they make another family organiser nobody opens.

What's still open is how it reaches people. If your mum lives in WhatsApp or texts, say, messages she can answer with "yes" may beat an app she has to remember to open. I'd settle that before anything else, because it could change what you build. The few weeks with the sheet will tell you the rest, especially how often days really change hands.

## Turn 5

**Person:** mum doesn't have a smartphone, so whatsapp is out for her. she does loads of the pickups too

**Assistant:** That changes the design quite a bit. The person doing loads of the pickups can't be the one who's left out of the system, or you'd be building a very neat way for you and your partner to assume things about your mum. Which is more or less what happened last week.

So I'd drop the idea of an app as the main thing and have it work by text, for all three of you:

> **Thursday pickup: nobody yet. Can you do it? Reply YES or NO.**

She replies YES, and you and your partner get "Mum's got Thursday". You two could have a web page showing the week as well, but nothing should depend on it. For her, the week lives on the fridge, so the paper stays even if you build the rest.

If she doesn't really do texts, it has to be a phone call. Then one of you rings her and puts her name down, which bends my "only you can put your name down" rule. I'd allow it on one condition: you've spoken to her and she's said yes. "She's usually free Thursdays" doesn't count.

It also makes me keener on the low-tech version. Sheet on the fridge, plus "it's yours until someone says yes", works just as well for her as for you two. Software now only earns its keep by chasing people when there's a gap, and that's only any use to her if she'd see the message in time.

So does she text, and does she have the phone on her when she's out? If not, I'd probably stop at the fridge and a phone call.

## Turn 6

**Person:** she texts, old nokia. but it lives in her handbag and half the time the battery's flat

**Assistant:** Then I'd not build it, at least not for now. The "still OK for today?" text would go unanswered half the time because of a flat battery, you and your partner would get a false alarm each time, and within a fortnight you'd be ignoring the real ones.

But she lives with you, which beats any phone. So I'd lean on that:

- **Sunday:** names on the sheet, each person saying "mine" out loud.
- **Breakfast:** ten seconds at the fridge. "Who's got them today?" and whoever it is says "me". That's your daily check, and it doesn't need a battery.
- **After that, her days are fixed.** If she's down for pickup, she does it. If you or your partner can't do yours, sort it between the two of you first. She only counts as cover once you've actually spoken to her and she's said yes. A text she hasn't answered means it's still yours.

I'd also put her charger next to the sheet, so the phone gets plugged in overnight where everyone can see it. It's a dull fix, but it may do more than anything you could code.

The gap that leaves is your mum getting held up while she's out with a dead phone. An app wouldn't solve that either. What helps there is the school having all three numbers and ringing down the list after ten minutes rather than forty, so it's worth asking them how they handle it.

If you and your partner still keep tripping over midweek swaps after a month, there may be a little thing worth building for the two of you. I suspect there won't be.
