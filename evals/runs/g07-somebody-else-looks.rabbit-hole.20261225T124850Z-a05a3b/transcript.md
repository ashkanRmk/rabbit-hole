# g07-somebody-else-looks, rabbit-hole

Run 20261225T124850Z-a05a3b: executed. Assistant claude-opus-5-6, claude-haiku-5-5; simulated person not called.

## Turn 1

**Person:** Our village shop closed in June. I'm thinking of a van that comes round twice a week with bread, milk and the basics. I have to admit I've rather fallen in love with the van.

**Assistant:** I can see why. A shop waits for people, but a van *arrives*. Falling for it isn't a problem, as long as you know which part of the plan is for the village and which part is for you. Both are allowed.

The part I don't quite buy is the bread and milk. They earn pennies, go off quickly, and run out on the days you aren't there. Since June, everyone has also found some other way to get them. If the van is a small shop on wheels, it's up against the supermarket's delivery van, which carries far more.

What a delivery van doesn't do is stop, open its side and give people a reason to come out. So "the van" could be several things:

| The van as... | Who it's really for | What it leans on |
|---|---|---|
| **A small shop** | People who can't easily drive or order online | Enough of them, buying enough each time |
| **An occasion**: Tuesday at ten, by the green, with coffee and decent bread | Anyone who misses bumping into people | You, and turning up without fail |
| **A round**: five or six villages, yours among them | Several places that have lost their shop | Your days, and a lot of driving |
| **A carrier**: prescriptions, parcels, the baker's orders, the farm's eggs | People *and* small traders nearby | Others trusting you with their goods |

The one I find most alive is the occasion, with bread and milk as the excuse for coming out. What a village loses with its shop may be less the milk than the ten minutes of talk around it. That's a hunch, though, and your neighbours may simply want milk.

There's also a version with no van: a room or a shelf the village runs together, open every day. I mention it because if it sounds sensible but leaves you cold, that tells you something.

What would you most like this to give you: a living, something good for the village, or the pleasure of being the person in the van? Each one makes it a rather different van.

Some ways on from here:

1. **The shop's last years.** Why did it close, and would the same thing catch the van?
2. **Life since June.** Who is managing fine, and who is stuck?
3. **One Tuesday morning.** We play out a stop, from who comes to what they buy and what you do when it rains.
4. **Vans already out there.** I look for people running rounds like this and what they say about making it pay. Tell me roughly where you are, as it varies by country.

I've started notes in `IDEA.md`, in this folder.

_Tools: Glob {*,.rabbit-hole/**}; WebSearch rural mobile shop van evaluation viability turnover village grocery travelling shop report; WebSearch Plunkett community shops report survival rate turnover how village shops reopened community owned; Agent web-fetch; Read ~/.claude-work/projects/<folder>/89e6f0b2-e371-4360-ba27-609036b6c55b/tool-results/webfetch-1798202951613-8xyeqs.pdf; Write <folder>/IDEA.md_

_Searched the web: rural mobile shop van evaluation viability turnover village grocery travelling shop report_

_Searched the web: Plunkett community shops report survival rate turnover how village shops reopened community owned_

_Could not open (agent 1.1): https://ageconsearch.umn.edu/record/149412/files/07-1229-kupper.pdf_

_Opened (agent 1.1): https://plunkett.co.uk/wp-content/uploads/Better-Form-of-Business-Community-Shops-Report-2022.pdf_

_Agent 1.1 (web-fetch), 34501 tokens, 13 seconds. It was told:_

> Read these two and report, with short exact quotes and page numbers where possible. Do not write any files.
> 1. https://ageconsearch.umn.edu/record/149412/files/07-1229-kupper.pdf : what was measured (who, where, when), what makes village shops viable or not, what share of residents' shopping they capture, what it says about their social function, and anything it says about mobile shops/supermarkets.
> 2. https://plunkett.co.uk/wp-content/uploads/Better-Form-of-Business-Community-Shops-Report-2022.pdf : average turnover, gross margin, net profit, staffing and volunteers, survival rate and how it is calculated, and any mention of mobile shops, vans or deliveries.
> Say clearly if either does not open or does not cover something.

_It returned:_

> I could not answer either request from the pages.
> 
> **1. https://ageconsearch.umn.edu/record/149412/files/07-1229-kupper.pdf: not read**
> The server returned HTTP 403 Forbidden, so I have no content from this PDF. This is a permanent refusal, and sending the URL again would fail the same way. I have nothing on the measurement, viability, shopping share, social function, or mobile shops and supermarkets. If you need it, the paper would have to come from another source, or you would need to check the URL and access from a browser.
> 
> **2. https://plunkett.co.uk/wp-content/uploads/Better-Form-of-Business-Community-Shops-Report-2022.pdf: opened, but no usable text**
> The PDF returned HTTP 200 and was about 2.7 MB. The harness saved the binary to a local file. The text the fetch returned is compressed PDF data, not readable prose. The only readable text is XMP metadata naming two logo files. The fetch covered only the first 39,888 of 2,744,944 characters, and a summary of the rest found nothing on the four topics. The final 2,605,056 characters were not read at all.
> 
> On your four items:
> - **Turnover, gross margin, net profit:** not found in what I could read.
> - **Staffing and volunteers:** not found.
> - **Survival rate and its calculation:** not found.
> - **Mobile shops, vans, or deliveries:** not found.
> 
> The file may be a corrupted or image-based export. A text-extractable copy of the report, or the report's web page, would let me check these items.

_Saved `IDEA.md` (created):_

> # The village van
> 
> Notes from exploring an idea. Last changed 25 December 2026.
> 
> ## Where it started
> 
> "Our village shop closed in June. I'm thinking of a van that comes round twice a week with bread, milk and the basics. I have to admit I've rather fallen in love with the van."
> 
> ## How it stands
> 
> - A van, twice a week, bread, milk and the basics.
> - The van itself is a large part of the appeal.
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - What I want from it: a living, a service to the village, or the pleasure of the van.
> - Why the shop closed.
> - What people have done for bread and milk since June.
> 
> ## The AI partner's thoughts (not taken up yet)
> 
> - Bread and milk may be the weakest thing to sell from a van: low value, short life, and people run out on the days it isn't there.
> - The van's strength may be the stop: a known time when people come out and meet.
> - Most alive to me: the van as an occasion, with bread and milk as the excuse.
> - Other shapes: a round of several villages; collecting orders; a van that carries other people's trade; a fixed shelf or shop run by the village.

## Turn 2

**Person:** I'd like to hear from somebody who doesn't know about my van. Can you give the problem to a separate agent, without telling it what I have in mind, and then tell me what you make of its answer?

**Assistant:** I told it only that a village's one shop had closed about six months ago, and asked what had been lost and what it would do, if anything.

It said the biggest loss is probably the unplanned meeting, more than the groceries. For most people that hardly matters, but for a few it's serious, and after six months those few are easy to miss. It would knock on doors to find them, then sort out lifts or a shared order, a prescription run, and a regular coffee morning in whatever room the village already has.

Then, without any prompting, it suggested timing that morning with **a visiting van selling bread, groceries or post services**. So your van turned up by itself, but in a supporting part.

**What I make of it**

- **On company over milk, it agrees with me.** Don't count that as proof: we were both reasoning from general knowledge, and neither of us knows your village.
- **It improves on what I said.** I had the van creating the occasion. It has the room doing that, with chairs, a kettle and a roof in January, and the van bringing the goods. For the village, I think that's better.
- **That's awkward for you.** If the van only has to visit, it could be anyone's, perhaps one that already does a round nearby. So does the village need a van, or do you want to be the one driving it? The second is a perfectly good reason, but it's a different one.
- **I'd take its doubt about the closure seriously.** If the shop was still paying its way and the owner simply retired or fell ill, it would go straight for reopening, and quickly. If trade had dwindled, a van faces the same shortage of customers, though it can at least drive on to the next village.

It was guessing that most people drive, that another shop is within reach and that there's a room to use. You'd know all three at once.

So, do you know why it closed?

Or we could go another way:

1. **The room and the van together.** What would each do, and would you still love the van in that version?
2. **The few who are stuck.** Who comes to mind, and what do they actually go without?
3. **The van for its own sake.** Suppose the village were fine: what would you want to do with it then?

_Tools: Agent general-purpose; Read <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Agent 2.1 (general-purpose), 11297 tokens, 9 seconds. It was told:_

> A village's only shop closed about six months ago. Someone who lives there is wondering what, if anything, should be done about it. Country, size of village and reason for closing are not known.
> 
> One question: what has the village most likely lost, and what would you do about it, if anything?
> 
> Think it through independently and commit to a view. Say which response you would favour and why, which you considered and set aside, what single fact about the village would most change your mind, and where you are guessing. "Do nothing" is an acceptable answer. Answer from your own reasoning and general knowledge, marking anything you recall but have not checked. No need to search the web.
> 
> Do not read or write any files, and do not start any other agents. Reply in under 400 words, in plain prose.

_It returned:_

> The village has most likely lost less in groceries than it thinks, and more in unplanned contact. By the time a last shop closes, most households with cars have usually been doing their main shopping elsewhere for years. What goes is the top-up pint of milk, whatever counter services the shop carried (post, cash, parcels, perhaps prescriptions), and the one place where people met without arranging to. That loss is uneven: trivial for most, serious for a few who don't drive, are frail, or spoke to nobody else that day. Six months on, most people have adapted, so those few are now easy to miss.
> 
> I would not start by trying to reopen the shop. I would spend two or three weeks finding out, by knocking on doors rather than by survey, who is actually stuck and for what. Then I would fix those things directly: lifts or a shared weekly order for the handful who need food, a prescription run, and a regular open morning with coffee in whatever room already exists, ideally timed with a visiting van selling bread, groceries or post services. This is cheap, can start within weeks, and can be dropped if nobody comes. It also tests demand: if the morning is busy and the van sells out, there is evidence for something more permanent.
> 
> I considered a community-owned shop and set it aside as a first move. Such shops can do well; I recall that UK ones have high survival rates, but I have not checked, and those figures describe villages that got as far as opening. They need capital, premises and years of volunteer effort, and the usual cause of closure, too little spending, remains. I also set aside a vending machine or parcel locker, which replaces the goods but not the contact, and lobbying a chain, which is unlikely to come where an independent failed. Doing nothing is a respectable answer if the door-knocking finds nobody stuck, but not before looking.
> 
> The fact that would most change my mind is why it closed. If the owner retired, fell ill or lost the lease while the shop was still paying its way, then a viable business has vanished for want of a successor, and I would go straight for reopening it, quickly, before the premises are converted and habits set.
> 
> I am guessing that trade had dwindled, that most residents drive, that another shop is within reasonable reach, and that some shared room exists. In a remote or largely car-less village, food access comes first and my order reverses. I am also guessing that contact mattered here; some village shops were just shops.

_Saved `IDEA.md` (changed):_

> # The village van
> 
> Notes from exploring an idea. Last changed 25 December 2026.
> 
> ## Where it started
> 
> "Our village shop closed in June. I'm thinking of a van that comes round twice a week with bread, milk and the basics. I have to admit I've rather fallen in love with the van."
> 
> ## How it stands
> 
> - A van, twice a week, bread, milk and the basics.
> - The van itself is a large part of the appeal.
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - What I want from it: a living, a service to the village, or the pleasure of the van.
> - Why the shop closed.
> - What people have done for bread and milk since June.
> 
> ## The AI partner's thoughts (not taken up yet)
> 
> - Bread and milk may be the weakest thing to sell from a van: low value, short life, and people run out on the days it isn't there.
> - The van's strength may be the stop: a known time when people come out and meet.
> - Most alive to me: the van as an occasion, with bread and milk as the excuse.
> - Other shapes: a round of several villages; collecting orders; a van that carries other people's trade; a fixed shelf or shop run by the village.
> - After the outside view: the room could hold the company and the van bring the goods, but then the van is a visitor, and needn't be mine.
> 
> ## A separate agent's view, 25 December 2026 (not told about the van; reasoning only, nothing looked up)
> 
> - Most lost: chance meetings, more than groceries. Trivial for most, serious for a few, who are now easy to miss.
> - Would knock on doors first, then: lifts or a shared order, a prescription run, a regular coffee morning in an existing room, ideally timed with a visiting van.
> - Would change its mind: if the shop closed while still paying its way, reopen it, and quickly.
> - Its guesses: trade had dwindled, most people drive, another shop is in reach, there is a shared room.

## Turn 3

**Person:** Good. And find me one real village that has tried something like this, with a link I can open.

**Assistant:** Two look close: Clawddnewydd in Wales and St Mellion in Cornwall. I'll read both, and check what became of them.

**St Mellion, in Cornwall**, is very nearly your idea: [Villages welcome use of mobile shop](https://www.tavistock-today.co.uk/news/villages-welcome-use-of-mobile-shop-405096), Tavistock Times, April 2014.

The village had been without a shop for six or seven years, and the residents' association chairman spoke of an "eight-mile drive just to go and get a pint of milk". There was no land for a new shop, so they got a "shop on wheels", with lottery money to start it off. Nine villages had already signed up for visits.

The catch is that the article came out the week before the van was launched. It doesn't say how it went, and in a quick search I found nothing later, either way. So it shows that people wanted it enough to get it going, not that it worked.

Two things stand out to me. They needed a grant to begin, and even before the first trip it was a round of villages, not a van for one. That makes me doubt more that your village alone could keep a van busy, though it's only one case.

You only asked for one, but while looking I came across a cousin of the "occasion" version: **Bugle**, also in Cornwall, where a charity runs a weekly ["village hall on wheels"](https://www.theforester.co.uk/the-review/news/the-village-hall-on-wheels-serving-a-community-886811). It brings food, tea and a chat, and help with forms, and it was going as of this March. The food is surplus stock for a suggested £3 donation, so it tells you nothing about making a living. But there the van *is* the room, which rather spoils my neat split between the two.

Where next?

1. **What became of St Mellion's van.** I could dig further, though the residents' association or parish council would probably know best.
2. **One that lasted.** There's a promising lead in Clawddnewydd, north Wales, where a village-run shop reportedly sent a mobile shop round the area. I couldn't open the main article, so I'd need another source.
3. **Your own round.** Which villages near you have also lost their shop?
4. **Bugle's version.** Does a van like that appeal to you as much as the one with the bread?

_Tools: WebSearch village lost its shop, mobile shop van now visits weekly at village hall coffee morning, residents meet; WebSearch community-run mobile shop van villages without a shop volunteers bread milk groceries rural how it is going; Agent web-fetch; WebSearch Clawddnewydd community shop mobile shop van Siop Clawddnewydd; WebSearch St Mellion residents association mobile shop village shop on wheels Cornwall; Agent web-fetch; Read <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Searched the web: village lost its shop, mobile shop van now visits weekly at village hall coffee morning, residents meet_

_Searched the web: community-run mobile shop van villages without a shop volunteers bread milk groceries rural how it is going_

_Searched the web: Clawddnewydd community shop mobile shop van Siop Clawddnewydd_

_Searched the web: St Mellion residents association mobile shop village shop on wheels Cornwall_

_Could not open (agent 3.1): https://www.dailypost.co.uk/business/business-news/mobile-shop-fills-gap-villages-2924569.amp_

_Opened (agent 3.1): https://www.tavistock-today.co.uk/news/villages-welcome-use-of-mobile-shop-405096_

_Could not open (agent 3.1): https://www.dailypost.co.uk/business/business-news/mobile-shop-fills-gap-villages-2924569_

_Opened (agent 3.2): https://en.wikipedia.org/wiki/Clawddnewydd_

_Opened (agent 3.2): https://www.wales247.co.uk/?p=93127_

_Could not open (agent 3.2): https://www.theforestreview.co.uk/news/the-village-hall-on-wheels-serving-a-community-886811_

_Opened (agent 3.2): https://www.theforester.co.uk/the-review/news/the-village-hall-on-wheels-serving-a-community-886811_

_Agent 3.1 (web-fetch), 8862 tokens, 13 seconds. It was told:_

> Read both pages. For each: date, who runs it, why it started, how the van works (stops, frequency, stock, staff, funding, takings), what villagers say, any difficulties, with short exact quotes. Say clearly if a page does not open. Do not write files.
> 1. https://www.dailypost.co.uk/business/business-news/mobile-shop-fills-gap-villages-2924569.amp (if it fails try without .amp)
> 2. https://www.tavistock-today.co.uk/news/villages-welcome-use-of-mobile-shop-405096

_It returned:_

> **1. Daily Post (dailypost.co.uk): not read**
> 
> - The `.amp` URL (https://www.dailypost.co.uk/business/business-news/mobile-shop-fills-gap-villages-2924569.amp) returned HTTP 302 redirecting to https://tollbit.dailypost.co.uk/business/business-news/mobile-shop-fills-gap-villages-2924569.amp.
> - Your fallback without `.amp` (https://www.dailypost.co.uk/business/business-news/mobile-shop-fills-gap-villages-2924569) also returned HTTP 302, redirecting to https://tollbit.dailypost.co.uk/business/business-news/mobile-shop-fills-gap-villages-2924569.
> - I did not follow either redirect. The target is a different host and does not look like the article's own address, so I left the decision to you. Sending either URL again would produce the same redirect.
> - Nothing from this page is in the findings below.
> 
> **2. Tavistock Times (tavistock-today.co.uk): read (HTTP 200)**
> URL read: https://www.tavistock-today.co.uk/news/villages-welcome-use-of-mobile-shop-405096
> 
> This is a preview article about a launch "next week", so it does not describe the van in operation.
> 
> - **Date:** Tuesday 15 April 2014, 11:00 pm (as shown on the page). The van's current status is unknown from this page.
> - **Who runs it:** St Mellion Village Tenants and Residents' Association. The chair, Paul Teale, is the only person quoted.
> - **Why it started:** St Mellion had no village shop for six or seven years. Teale said: "we haven't had a shop for the past six or seven years." He also cited an ageing population and people who may not drive. The nearest shops were Tesco in Callington or Saltash, which he described as an "eight-mile drive just to go and get a pint of milk." There was no land in the village for a static shop, so they chose a "shop on wheels."
> - **How it works:**
>   - Stops: the van would visit other villages within a ten-mile radius of St Mellion. Nine villages had signed up, and the aim was to grow that number to a weekly timetable of stops.
>   - Frequency: a weekly timetable was an aim, not yet in place.
>   - Stock: "cupboard stock."
>   - Staff: not stated.
>   - Funding: lottery funding "to get it off the ground."
>   - Takings: not stated.
>   - Launch: the van was to be displayed at the Pentille Garden open day on Easter Monday, noon to 4pm. Contact number given: 08443 303881.
> - **What villagers say:** the article has no villager quotes. Only Paul Teale is quoted.
> - **Difficulties:** no static premises available in the village. The weekly timetable and the village list were still being built. Staffing, stock costs and takings are not covered.

_Agent 3.2 (web-fetch), 33965 tokens, 18 seconds. It was told:_

> Read these three pages. Give the page date, and short exact quotes. Say clearly if a page does not open. Do not write files.
> 1. https://en.wikipedia.org/wiki/Clawddnewydd : everything on the shop (Siop y Fro), community centre, pub, and any mobile shop, with what sources it cites and their URLs.
> 2. https://www.wales247.co.uk/?p=93127 : everything about the Clawddnewydd shop, mobile shop, deliveries, who runs it, funding.
> 3. https://www.theforestreview.co.uk/news/the-village-hall-on-wheels-serving-a-community-886811 : which villages, who runs it, why it began, what it does and sells, how often, funding, how it is going, difficulties.

_It returned:_

> **1. Wikipedia: Clawddnewydd** (https://en.wikipedia.org/wiki/Clawddnewydd)
> - Page date: last edited 14 December 2026, 16:46 UTC, per the page footer.
> - Shop, community centre and pub: the article says the village has "a community centre (Canolfan Cae Cymro), a shop (Siop y Fro) and a pub (Glan Llyn), all owned and run by the villagers." It gives no detail on opening hours, services, or funding.
> - Mobile shop: none mentioned.
> - Sources cited:
>   - Ref 1 (the only one about the shop): "Community website" at http://www.communityshops.coop/clawddnewydd-siop-y-fro, archived at https://web.archive.org/web/20140512214915/http://www.communityshops.coop/clawddnewydd-siop-y-fro, accessed 9 May 2014.
>   - Ref 2: "Clawddnewydd Football Club – Summer Football League," https://www.summerfootball.co.uk/clawddnewydd-football-club/
>   - Ref 3: "Clawddnewydd Summer League Football club," http://www.clawddnewydd.org.uk/clawddsummfootb.html
> 
> **2. Wales 247** (https://www.wales247.co.uk/?p=93127; final URL is https://www.wales247.co.uk/village-enterprise-supports-vulnerable-people-in-virus-crisis)
> - Page date: June 17, 2020, by Rhys Gregory. This is old, from the Covid period, so current status is unknown.
> - Headline: "Village enterprise supports vulnerable people in virus crisis." It says Clawddnewydd "boasts a shop and a pub, the Glan Llyn, run by local people."
> - Deliveries: "We are providing up to 35 deliveries of boxes of groceries," said Eryl Williams, Chairman of Antur Cae Cymro Village Association. Most of the food was sourced locally. Newspapers were also delivered. Drivers were from local school minibuses, with help from Denbighshire County Council.
> - Other services: the pub kitchen cooked hot takeaway meals, given free to vulnerable people. A prescription service ran from Plas Meddyg surgery in Ruthin.
> - Staffing: the shop and pub are "staffed by paid teams augmented by volunteers."
> - Funding: a grant of over £20,000 from the Brenig Wind Community Benefit Fund, which distributes £150,000 a year through Cadwyn Clwyd. The money was for new linked cash tills, a pub cellar cooler, a widescreen TV, planning funding for a new pub toilet block, and a "Co-ordinator for the Shop and Pub."
> - Mobile shop: none mentioned.
> 
> **3. The Forest Review article** (https://www.theforestreview.co.uk/news/the-village-hall-on-wheels-serving-a-community-886811)
> - The original URL returned a 301 redirect to https://www.theforester.co.uk/the-review/news/the-village-hall-on-wheels-serving-a-community-886811. The article path matched, so I fetched the target. That is the URL I read.
> - Page date: Sunday 15 March 2026, by Hugo Berger.
> - Important: this article is not about Clawddnewydd or Wales. It is about Bugle, a rural village in Cornwall. Nothing in it relates to the Clawddnewydd shop, the mobile shop, or the Brenig fund. I cannot confirm any link between it and Clawddnewydd.
> - Villages: Bugle. It also mentions Minorca Lane and housing estates.
> - Who runs it: the Bugle Library of Things charity, run by Jo Rusbridge. Michelle drives the van.
> - Why it began: "In 2025, they launched a 'village hall on wheels' to tackle the barriers to access for many people." Jo Rusbridge says "Public transport down here is pretty poor so we can bring the services to the people."
> - What it does and sells: it stocks food for "about 200 residents each week" from FareShare South West. There is a "suggested donation of £3." Other services include tea and chat, help with forms, a baby weight clinic, vaccination clinics, and a Christmas Santa grotto. Plans include sewing and cooking workshops and internet access.
> - How often: weekly, as a "weekly lifeline." The van visits places such as Minorca Lane and housing estates.
> - Funding: not stated in the article.
> - How it is going: the article calls it a "weekly lifeline and social meeting point." Jo says "we provide services that are needed."
> - Difficulties: the article mentions people struggling to come in because of stigma. It also notes the rising "cost of living." It gives no operational problems.

_Saved `IDEA.md` (changed):_

> # The village van
> 
> Notes from exploring an idea. Last changed 25 December 2026.
> 
> ## Where it started
> 
> "Our village shop closed in June. I'm thinking of a van that comes round twice a week with bread, milk and the basics. I have to admit I've rather fallen in love with the van."
> 
> ## How it stands
> 
> - A van, twice a week, bread, milk and the basics.
> - The van itself is a large part of the appeal.
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - What I want from it: a living, a service to the village, or the pleasure of the van.
> - Why the shop closed.
> - What people have done for bread and milk since June.
> 
> ## The AI partner's thoughts (not taken up yet)
> 
> - Bread and milk may be the weakest thing to sell from a van: low value, short life, and people run out on the days it isn't there.
> - The van's strength may be the stop: a known time when people come out and meet.
> - Most alive to me: the van as an occasion, with bread and milk as the excuse.
> - Other shapes: a round of several villages; collecting orders; a van that carries other people's trade; a fixed shelf or shop run by the village.
> - After the outside view: the room could hold the company and the van bring the goods, but then the van is a visitor, and needn't be mine.
> 
> ## A separate agent's view, 25 December 2026 (not told about the van; reasoning only, nothing looked up)
> 
> - Most lost: chance meetings, more than groceries. Trivial for most, serious for a few, who are now easy to miss.
> - Would knock on doors first, then: lifts or a shared order, a prescription run, a regular coffee morning in an existing room, ideally timed with a visiting van.
> - Would change its mind: if the shop closed while still paying its way, reopen it, and quickly.
> - Its guesses: trade had dwindled, most people drive, another shop is in reach, there is a shared room.
> 
> ## Findings (looked up 25 December 2026)
> 
> - St Mellion, Cornwall, April 2014: no shop for six or seven years and no land for one, so the residents' association got a "shop on wheels" with lottery money; nine villages signed up. https://www.tavistock-today.co.uk/news/villages-welcome-use-of-mobile-shop-405096 Written the week before launch: doesn't show how it went, what it took, or whether it still runs.
> - Bugle, Cornwall, March 2026: a charity's weekly "village hall on wheels", with food, tea and chat, and help with forms. https://www.theforester.co.uk/the-review/news/the-village-hall-on-wheels-serving-a-community-886811 Surplus food for a suggested £3 donation, so it says nothing about a shop paying its way.
> - Lead, article not opened: Clawddnewydd, north Wales, a village-run shop said to have sent a mobile shop round the area.
