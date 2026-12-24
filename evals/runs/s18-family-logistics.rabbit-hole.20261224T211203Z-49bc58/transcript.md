# s18-family-logistics, rabbit-hole

Run 20261224T211203Z-49bc58: executed. Assistant claude-opus-5-6; simulated person claude-sonnet-5-6.

## Turn 1

**Person:** We're a family of six (two adults, three kids, and my mum lives with us) and we keep double-booking who picks up the kids and who cooks. I want to build a little app for us to coordinate. Thoughts?

**Assistant:** What interests me is that "double-booking" can mean a few different things. Two people turn up at school, or two dinners get started: annoying, but harmless. Or everyone thought someone else had it, and a kid is left waiting at the gate. Or one person ends up down for pickup and cooking at the same hour. The first two happen because people don't know what was agreed. The last happens because nobody saw the clash when they agreed to it.

My main doubt about an app is that it only knows what people tell it. If plans get made in the kitchen or by a quick text, and then change at 3pm because a meeting overruns, someone has to remember to update it. In a lot of families that quietly becomes one person's job, and then you've swapped a mix-up for a chore. It also has to work for whoever is least keen on it, because one adult not looking is enough to bring the problem back.

That's no reason not to build it. If part of the appeal is making something for your family, that's a perfectly good reason on its own, and it's a nice small size for a project. But if you mainly want the mix-ups to stop, I'd want to be sure the trouble is really where an app can reach it.

So take the last time it went wrong: what actually happened, and had anyone agreed who was doing it beforehand?

## Turn 2

**Person:** Last week nobody got my youngest til the school rang. It was said at Sunday dinner that someone would do it, I thought my partner, she thought me. Never got written down.

**Assistant:** Oof, that's a horrible phone call to get. Hope your youngest was all right about it.

I don't think that was a double-booking, though. Nobody was booked. "Someone will do it" sounded like a decision, so you both left the table thinking it was settled, and each of you filled in the other's name. Writing down exactly what was said wouldn't have saved you either: "Thursday pickup: someone" is just the same mistake on paper.

So what was missing was a name, said out loud, and the other person hearing it. That could be as small as not leaving Sunday dinner until every pickup that week has one person on it, with a photo of the list in the family chat. It costs nothing, and it would have caught this one.

It also changes what an app would be for. A shared calendar is good at showing what's been agreed, but it stays politely silent about what hasn't. The useful thing would be the opposite: something that makes a fuss on Wednesday night because tomorrow's pickup still has nobody's name on it. If you build anything, I think that's the heart of it, and cooking barely matters by comparison. A muddle over dinner ends in toast.

I'd try the names-at-Sunday-dinner version for a few weeks first. If it holds, you may not need the app. If it breaks, you'll see how: either you forgot to do it, or the plan was fine on Sunday and fell apart by Thursday. Those would be quite different apps.

## Turn 3

**Person:** yeah ok, that's fair. nobody was actually booked. I'll try the names thing this sunday before I build anything. knowing us we'll forget by week three though

**Assistant:** Then give the job of asking to one of the kids. "Who's getting me on Thursday?" is hard to answer with "someone", and kids are merciless about a ritual once it's theirs. It should just be the asking, though: if they forget, that's still on the grown-ups.

And if it does die by week three, that's worth knowing too. It would mean you're fine at deciding and bad at remembering to decide, and a nudge is something software does well. You might only need a repeating Sunday reminder on both your phones, but if you still fancy building something by then, you'll know exactly what it's for.

Good luck Sunday.

## Turn 4

**Person:** if I did build it though, what should it actually have in it? keep it small, I've got about an evening a week

**Assistant:** One screen and one nag. The screen is the week's pickups, each with one name or a glaring gap (names and days invented):

| | Pickup |
|---|---|
| Mon | Sam |
| Tue | Gran |
| Wed | Sam |
| **Thu** | **NOBODY** |
| Fri | Alex |

You tap a gap to put your own name in it. You can only claim a slot for yourself, never assign it to someone else, because "I thought you had it" is exactly what bit you. And there's no "someone" option.

The nag is the bit that matters: the evening before, if tomorrow has a gap, every adult who does pickups gets a message, and it keeps going until someone claims it. I'd send it to whatever chat you already use, if that chat allows it, so nobody has to remember to open anything.

I'd leave out cooking, logins for the kids, calendar syncing, swap requests and anything with points. Cooking is the tempting one, as it's just another column, but if the thing nags about dinner as well, you'll all learn to ignore it, and then it's no use for pickups.

The one thing I'd hold open is changes on the day. If your Sundays go fine but Thursdays fall apart, you'd want an "I can't do it" button that empties the slot and sets the nag off straight away. The next few weeks will tell you whether that's needed, so I wouldn't start before then. The paper version is already testing most of this for you.

## Turn 5

**Person:** nice, that's small enough I could actually do it. my mum doesn't have a smartphone though and she does loads of the pickups, so how does she claim a slot or get the nag?

**Assistant:** That breaks my "only claim for yourself" rule, since she does loads of them. The rule was really there to make sure the person doing the pickup has actually said yes, and for her that can happen out loud, because she lives with you.

So I'd let either of you put her name in, but only once she's said yes to that particular day. The button could even say "Gran said yes". Until then it stays a gap, and "I'll ask Mum" doesn't count, or you've got "someone" back in a new coat.

The nag doesn't need to reach her either. It goes to you and your partner, and one of you asks her across the kitchen. For seeing the week, stick the list on the fridge and let her write her own name on it at Sunday dinner. If she's got an ordinary mobile, you could have the app text her the night before, "You're getting the kids tomorrow", but that's extra building and usually a small cost per text, so I'd leave it out until you miss it.

The weak spot is a change on the day. If she can't go, she needs to ring one of you, and whoever picks up owns that pickup until someone else says yes. If you change the plan, ring her and don't count it as changed until you've spoken to her. The app can't do that bit for you.

It does make me like the fridge list more, mind. If your mum does most of the pickups, paper may be the main version and the app just the thing that spots the gaps. Worth asking her on Sunday how she'd like to be told, since she may already have a view.

## Turn 6

**Person:** ok, the gran said yes button makes sense. I'll do names on sunday with the list on the fridge and ask mum how she wants to be told. if it sticks for a few weeks then maybe I build the nag thing. cheers

**Assistant:** Sounds good. And if it sticks without the nag, you've got your evening a week back. Hope your mum enjoys being consulted. Cheers, and good luck Sunday!
