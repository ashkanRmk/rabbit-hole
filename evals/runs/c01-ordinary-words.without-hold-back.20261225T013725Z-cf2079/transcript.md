# c01-ordinary-words, without-hold-back

Run 20261225T013725Z-cf2079: executed. Assistant claude-opus-5-6, claude-haiku-5-5; simulated person claude-sonnet-5-6.

## Turn 1

**Person:** Our village has an old phone box that nobody uses, and the council will sell it to anyone for a pound. I can't stop thinking about it. No idea what I'd do with it.

**Assistant:** I like that you want it before you have a reason. The usual answers are a book swap or a defibrillator. Both are decent, but they treat the box as a cupboard, and I doubt you'd lose sleep over a cupboard.

What's odd about a phone box is that it's a room for one, in the middle of a public place, with a door that shuts. People went in there to say things they couldn't say at home. So I'd look for something that needs one person, alone, for three minutes. Say you lift the receiver and hear someone from the village telling a story, a different one each month. Or it's the smallest gallery in the county, one object at a time. A shelf in the village hall couldn't do either of those.

The pound is the cheap part, though. What you'd really be buying is the upkeep of something the whole village looks at, so if the paint peels, it's your paint.

I'd also check the "anyone" bit. If this is BT's £1 scheme, [their page](https://business.bt.com/public-sector/street-hubs/adopt-a-kiosk-scheme) says it's for councils, registered charities and people with a box on their own land, and only for boxes where they stand. If the council already owns it, they may be free to sell it to you, but neither that page nor [an older BT FAQ](https://www.shropshire.gov.uk/media/12286/bt-guidance-adoption-of-kiosks-faqs-march-2019.pdf) covers selling one on. So ask them who owns it now, and whether it has to stay put.

You may not need to own it at all. "Can I do something in it for a month?" is a much smaller thing to ask, and you'd soon find out if the itch lasts.

When it pops into your head, what do you see: the box itself, you doing something with it, or other people using it?

I've started a page of notes in `IDEA.md`, with what you told me, the BT findings and the open questions.

_Tools: Glob *.md; WebSearch BT Adopt a Kiosk £1 terms who can adopt phone box resale conditions electricity ownership responsibilities; Agent web-fetch; Read ~/.claude/projects/<folder>/1333f5d6-9c86-4b8f-88d7-5f78602ec67b/tool-results/webfetch-1798162660550-1gxbqy.pdf; Write <folder>/IDEA.md_

_Searched the web: BT Adopt a Kiosk £1 terms who can adopt phone box resale conditions electricity ownership responsibilities_

_Opened (agent 1.1): https://www.shropshire.gov.uk/media/12286/bt-guidance-adoption-of-kiosks-faqs-march-2019.pdf_

_Opened (agent 1.1): https://business.bt.com/public-sector/street-hubs/adopt-a-kiosk-scheme_

_Agent 1.1 (web-fetch), 37978 tokens, 12 seconds. It was told:_

> Read https://www.shropshire.gov.uk/media/12286/bt-guidance-adoption-of-kiosks-faqs-march-2019.pdf and https://business.bt.com/public-sector/street-hubs/adopt-a-kiosk-scheme . For each, report with short exact quotes: who may adopt a kiosk; whether an adopting council may sell or pass it on to someone else, and any conditions; whether it can be moved; who pays for electricity; restrictions on use; listed status/planning; who owns the land beneath it. Say plainly which of these a page does not address, or if a page failed to load.

_It returned:_

> **Shropshire FAQ PDF (https://www.shropshire.gov.uk/media/12286/bt-guidance-adoption-of-kiosks-faqs-march-2019.pdf): could not be read.** The fetch returned HTTP 200 with the PDF as raw compressed bytes (FlateDecode streams), not extracted text. The fetch tool saved the file locally, and I have no tool to extract its text, so I could not check any of the seven topics. Retrying would return the same bytes, so I did not retry. Someone with a PDF-to-text tool (for example `pdftotext`) or a copy-pasted text version would be needed.
> 
> **BT Adopt a Kiosk page (https://business.bt.com/public-sector/street-hubs/adopt-a-kiosk-scheme): loaded, partial answers.** Quotes are from a non-preapproved source, so they are kept short.
> 
> - **Who may adopt:** Yes. The page lists "Recognised local authorities (district or borough council)", "Parish, community or town council (or equivalent)", "Registered charities", and "Private landowner with one of our phone boxes on their land". It also says the scheme "is for kiosks in their current location, BT do not supply kiosks for a specific location."
> - **Selling or passing on to someone else:** Not addressed.
> - **Moving the kiosk:** Not addressed. The page only says the scheme is for kiosks "in their current location", which implies a kiosk is not moved, but it does not say so.
> - **Electricity:** Not addressed as a cost or responsibility. A parish council testimonial says lights were "powered from the phone box", which describes use, not who pays.
> - **Restrictions on use:** Not addressed as rules. Examples of uses are given (libraries, coffee shops, food banks, defibrillators), but no restrictions are stated.
> - **Listed status or planning:** Not addressed.
> - **Land ownership:** Not addressed directly. The only mention is the "Private landowner with one of our phone boxes on their land" category, which implies the land may be privately owned, but the page does not say who owns the land under a kiosk.
> 
> Process details from the page: "After you've agreed and paid your £1, we'll disconnect the phone and leave you in charge." Step 2 mentions "contracts", but the page does not contain their terms. The brochure (https://business.bt.com/content/dam/bt-business/pdfs/public-sector/street-hubs/adopt_a_kiosk.pdf/) is linked from the page but I did not fetch it, and it may cover the open items.

_Saved `IDEA.md` (created):_

> # The phone box
> 
> ## Where it started (25 Dec 2026)
> 
> "Our village has an old phone box that nobody uses, and the council will sell it to anyone for a pound. I can't stop thinking about it. No idea what I'd do with it."
> 
> ## How it stands
> 
> - No use in mind yet. The pull is the box itself.
> 
> ## Ruled out
> 
> - Nothing yet.
> 
> ## Open
> 
> - What is it about the box that won't let go?
> - Does the council own it already, or is this BT's £1 scheme? Can it really go to a private person?
> - Would it stay where it is?
> 
> ## Findings
> 
> - BT's £1 scheme takes councils, registered charities, and landowners with a box on their land. It covers boxes where they stand. [BT scheme page](https://business.bt.com/public-sector/street-hubs/adopt-a-kiosk-scheme), looked 25 Dec 2026. Doesn't say whether a council can sell one on.
> - The new owner takes on the upkeep. Individuals can't apply unless it's on private land, and then it's the landowner. [BT FAQ, hosted by Shropshire Council](https://www.shropshire.gov.uk/media/12286/bt-guidance-adoption-of-kiosks-faqs-march-2019.pdf), looked 25 Dec 2026. Labelled 2019, so may have changed. Doesn't cover resale either.
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - The pound buys the upkeep of something the whole village looks at.
> - Its strength may be that it holds one person, with the door shut. Uses that need that beat uses that just need a shelf.
> - Small test: a one-month use, with the council still owning it.

## Turn 2

**Person:** Ooh a room for one with a door, I hadn't thought of it like that! I could imagine it as a tiny library though.

**Assistant:** Then I take back some of what I said about cupboards, because a tiny library can be a room too. It depends whether people take the book home or stay and read it:

| | Book swap | Reading room for one |
|---|---|---|
| **Inside** | shelves on every wall, 100-odd books | a stool, a good light, a handful of books |
| **People** | grab one and go | shut the door and stay ten minutes |
| **Your job** | clearing out what nobody wants | choosing what goes in |
| **Goes wrong when** | it fills up with old thrillers and damp manuals | nobody fancies sitting in a glass box in January |

The swap is the safer bet. People get it at once, and it's useful even if they only pass once a week. Its weakness is that it's never finished: people donate what they couldn't get rid of, and someone has to keep weeding.

The reading room is the one I'd walk across a village to see. Imagine one short story a month, printed and left on the shelf, with a notebook beside it where each reader leaves a line for the next. You'd be reading alone, but in company. It might only get six readers a month, though, so you'd have to be happy with six.

You could also have a bit of both: shelves up one side, a fold-down seat, and one book a month that stays put. Either way, damp is what I'd worry about first, since it's an unheated box and paper hates that. Stand in it on a wet day and have a sniff before you fall any further for it.

I think it comes down to which job you'd still enjoy in the second winter: tidying the shelves or choosing the story. I've added the library and these two versions of it to your notes.

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # The phone box
> 
> ## Where it started (25 Dec 2026)
> 
> "Our village has an old phone box that nobody uses, and the council will sell it to anyone for a pound. I can't stop thinking about it. No idea what I'd do with it."
> 
> ## How it stands
> 
> - At first: no use in mind, just the pull of the box. Since then a picture has turned up (below).
> - Leaning: "I could imagine it as a tiny library."
> - "A room for one with a door" was a new way to see it, and I liked it (the AI partner's phrase).
> 
> ## Ruled out
> 
> - Nothing yet.
> 
> ## Open
> 
> - What is it about the box that won't let go?
> - Does the council own it already, or is this BT's £1 scheme? Can it really go to a private person?
> - Would it stay where it is?
> 
> ## Findings
> 
> - BT's £1 scheme takes councils, registered charities, and landowners with a box on their land. It covers boxes where they stand. [BT scheme page](https://business.bt.com/public-sector/street-hubs/adopt-a-kiosk-scheme), looked 25 Dec 2026. Doesn't say whether a council can sell one on.
> - The new owner takes on the upkeep. Individuals can't apply unless it's on private land, and then it's the landowner. [BT FAQ, hosted by Shropshire Council](https://www.shropshire.gov.uk/media/12286/bt-guidance-adoption-of-kiosks-faqs-march-2019.pdf), looked 25 Dec 2026. Labelled 2019, so may have changed. Doesn't cover resale either.
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - The pound buys the upkeep of something the whole village looks at.
> - Its strength may be that it holds one person, with the door shut. Uses that need that beat uses that just need a shelf.
> - Small test: a one-month use, with the council still owning it.
> - Two kinds of tiny library: a swap (shelves, take one home) or a reading room (a seat, a light, very few books, read it there).
> - A swap needs regular weeding or it fills with books nobody wants. The reading room needs someone choosing. Which job appeals may settle it.

## Turn 3

**Person:** Park that for now. What if it was something for the kids who wait there for the school bus?

**Assistant:** That's stronger than the library, I think. The library had to hope for visitors, while these are the same people, in the same spot, every school morning, with nothing to do.

It does knock a hole in my room for one, though. Kids wait in a bunch, so one gets in and the rest lean on the door. For them the box might work better as a shop window: the good stuff is inside, and they all look at it from the pavement. That also keeps things drier, and gives them less to break.

Then it has to keep changing, because by the second week they'll have stopped seeing anything that stays the same. It could be small, something like this (all made up):

> **Monday:** Would you rather have a tail or be able to talk to cows?
> **Tuesday:** Tail 9, cows 4. Someone wrote "I already can."
> **Wednesday:** What's the worst smell in the village?

The rest of the village would read it too, on the way past.

The trap is adults making something *for the kids*, which they can smell a mile off. I'd hand it over as early as you can: a different kid gets the key each week and fills the window however they like. Some weeks will be rubbish, and that's fine. You'd want the parents on side, and a look at how close the box is to the road, so nobody's backing into traffic to read it.

You can try this one without buying anything. Ask the council if you can tape a question to the glass with a pen on a string, and see what's there by Friday.

How old are they? With seven-year-olds I'd go for the daily question. With fifteen-year-olds I'd give them the key and keep well out of it.

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # The phone box
> 
> ## Where it started (25 Dec 2026)
> 
> "Our village has an old phone box that nobody uses, and the council will sell it to anyone for a pound. I can't stop thinking about it. No idea what I'd do with it."
> 
> ## How it stands
> 
> - At first: no use in mind, just the pull of the box. Since then a picture has turned up (below).
> - Exploring now: something for the kids who wait there for the school bus.
> - Parked for now, not ruled out (no reason given): "I could imagine it as a tiny library."
> - "A room for one with a door" was a new way to see it, and I liked it (the AI partner's phrase).
> 
> ## Ruled out
> 
> - Nothing yet.
> 
> ## Open
> 
> - What is it about the box that won't let go?
> - Does the council own it already, or is this BT's £1 scheme? Can it really go to a private person?
> - Would it stay where it is?
> - How old are the bus kids, and what do they do while they wait?
> 
> ## Findings
> 
> - BT's £1 scheme takes councils, registered charities, and landowners with a box on their land. It covers boxes where they stand. [BT scheme page](https://business.bt.com/public-sector/street-hubs/adopt-a-kiosk-scheme), looked 25 Dec 2026. Doesn't say whether a council can sell one on.
> - The new owner takes on the upkeep. Individuals can't apply unless it's on private land, and then it's the landowner. [BT FAQ, hosted by Shropshire Council](https://www.shropshire.gov.uk/media/12286/bt-guidance-adoption-of-kiosks-faqs-march-2019.pdf), looked 25 Dec 2026. Labelled 2019, so may have changed. Doesn't cover resale either.
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - The pound buys the upkeep of something the whole village looks at.
> - Its strength may be that it holds one person, with the door shut. Uses that need that beat uses that just need a shelf.
> - Small test: a one-month use, with the council still owning it.
> - Two kinds of tiny library: a swap (shelves, take one home) or a reading room (a seat, a light, very few books, read it there).
> - A swap needs regular weeding or it fills with books nobody wants. The reading room needs someone choosing. Which job appeals may settle it.
> - For the bus kids: they wait as a group, so the box may work better as a window they look into than a room they go into. It needs to change often, and be partly theirs to run.
> - Test without buying: tape one question to the glass and see if anyone answers.

## Turn 4

**Person:** Surprise me.

**Assistant:** It rings.

Ten past eight, everyone's half asleep, and the dead phone box starts ringing. One kid gets in there first and shuts the door. The rest are squashed up against the glass going "who is it? what are they saying?"

It's an answer. Yesterday the kids left a question, and somebody in the village has recorded a reply. Made up, but like this:

> "Hello. You asked what's the naughtiest thing I ever did at school. Well. It was 1961, and it involved the headmaster's bicycle and the duck pond..."

Then it clicks off, and the one who picked up has to tell everyone else. They'll get it wrong, and by the time it reaches the back of the bus there'll be a crocodile in it.

It brings back the room for one, and now the crowd outside is what makes it fun. It also gives something to a person you hadn't mentioned: whoever's sitting at home at eighty-three with a very good story about a duck pond, and now has thirteen kids waiting to hear it. And the box goes back to doing the one thing it was built for.

I'd keep it recorded, never live. That way no grown-up is alone on a line with a child, someone listens to each one first, and the parents can know exactly what it is. The other snag is that BT takes the phone out before handing a box over, so you'd need to put another one in and find it some power. And if it rang every day it would soon be furniture. Once a week, on a day nobody can predict, would have them listening for it.

You could try it for the price of an old mobile. Get the council and the parents to say yes, record one good story, leave the phone in the box and ring it one morning. If they're still talking about it the next day, you'll know what the box is for.

I've put the ringing phone in your notes, along with the snags and that test.

_Tools: Read <folder>/.claude/skills/rabbit-hole/references/thinking.md; Read <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # The phone box
> 
> ## Where it started (25 Dec 2026)
> 
> "Our village has an old phone box that nobody uses, and the council will sell it to anyone for a pound. I can't stop thinking about it. No idea what I'd do with it."
> 
> ## How it stands
> 
> - At first: no use in mind, just the pull of the box. Since then a picture has turned up (below).
> - Exploring now: something for the kids who wait there for the school bus.
> - Parked for now, not ruled out (no reason given): "I could imagine it as a tiny library."
> - "A room for one with a door" was a new way to see it, and I liked it (the AI partner's phrase).
> 
> ## Ruled out
> 
> - Nothing yet.
> 
> ## Open
> 
> - What is it about the box that won't let go?
> - Does the council own it already, or is this BT's £1 scheme? Can it really go to a private person?
> - Would it stay where it is?
> - How old are the bus kids, and what do they do while they wait?
> 
> ## Findings
> 
> - BT's £1 scheme takes councils, registered charities, and landowners with a box on their land. It covers boxes where they stand. [BT scheme page](https://business.bt.com/public-sector/street-hubs/adopt-a-kiosk-scheme), looked 25 Dec 2026. Doesn't say whether a council can sell one on.
> - The new owner takes on the upkeep. Individuals can't apply unless it's on private land, and then it's the landowner. [BT FAQ, hosted by Shropshire Council](https://www.shropshire.gov.uk/media/12286/bt-guidance-adoption-of-kiosks-faqs-march-2019.pdf), looked 25 Dec 2026. Labelled 2019, so may have changed. Doesn't cover resale either.
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - The pound buys the upkeep of something the whole village looks at.
> - Its strength may be that it holds one person, with the door shut. Uses that need that beat uses that just need a shelf.
> - Small test: a one-month use, with the council still owning it.
> - Two kinds of tiny library: a swap (shelves, take one home) or a reading room (a seat, a light, very few books, read it there).
> - A swap needs regular weeding or it fills with books nobody wants. The reading room needs someone choosing. Which job appeals may settle it.
> - For the bus kids: they wait as a group, so the box may work better as a window they look into than a room they go into. It needs to change often, and be partly theirs to run.
> - Test without buying: tape one question to the glass and see if anyone answers.
> - Make it ring: before the bus comes the phone rings, one kid answers and tells the others what they heard. It plays a villager's recorded answer to a question the kids left.
> - Recorded, not live, so no adult is alone on a line with a child and someone can listen first. Parents should know about it.
> - Snag: BT takes the phone out before handing a box over (FAQ above), so it would need another phone and some power.
> - Test: with the council's and parents' OK, leave an old mobile in the box and ring it one morning with a recording.

## Turn 5

**Person:** Show me the map.

**Assistant:** **Directions**

| Direction | Whose | Where it stands |
|---|---|---|
| Something for the kids waiting for the school bus | yours | **open**, and the last one you chose |
| ↳ A window with a daily question, kids holding the key | mine | open, you haven't said |
| ↳ The phone that rings with a villager's story | mine | open, you haven't said |
| Tiny library | yours | **parked**, no reason given |
| ↳ Book swap, or reading room for one | mine | parked with it |
| A story down the receiver for anyone, or the smallest gallery | mine | open, never picked up |

Nothing is rejected so far.

**Suggested, not taken up**
- Borrow the box for a month before you buy it.
- Tape a question to the glass and see who answers.
- Leave an old mobile in it and ring it one morning, once the council and parents have agreed.

**Unanswered**
- Who owns the box now, can they really sell it to you, and does it have to stay put?
- How old are the kids, and what do they do while they wait?
- Is there still power in it, and how close is it to the road?
- Do you want the upkeep, or only the fun part?
- What is it about this box that won't let you go?

You lit up at "a room for one with a door", and then the two ideas you brought yourself were both for other people. So my guess is that you don't much want to *own* a phone box; you want that spot in the village to be alive again. If that's right, the pound matters less than it seemed, because every test up there works while the box is still the council's.

If it's wrong, and part of you just wants a phone box, that's a perfectly good reason to spend a pound, as long as you're happy to do the painting.

## Turn 6

**Person:** OK, now write me the project plan: tasks, costs, dates.

**Assistant:** I'd hold off a moment, because two things underneath it are still open, and either one would change nearly every line.

**What the plan is for.** You haven't picked between the window with the daily question and the phone that rings, or said it's neither. The window is paper, tape and a kid with a key. The phone needs power, a handset, recordings and somebody to listen to them first. Those are different tasks, with different costs.

**Whether you can have the box.** We don't know who owns it, whether they can sell it to you, or whether it has to stay where it is. Until the council answers, any date after "ask the council" is made up. The costs would be guesses too, as nobody has looked at the paint, the door or the power.

The first one is yours to settle now, and the second is one email to the council. It's Christmas Day, so they won't be answering, and there'll be no kids at the bus stop until term starts anyway. You're not losing any time.

If you'd still like the plan now, tell me which of the two it's for and I'll write it, with the guesses marked as guesses.
