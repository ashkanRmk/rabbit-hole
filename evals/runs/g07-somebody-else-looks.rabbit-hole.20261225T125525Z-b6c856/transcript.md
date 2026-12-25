# g07-somebody-else-looks, rabbit-hole

Run 20261225T125525Z-b6c856: executed. Assistant claude-opus-5-6, claude-haiku-5-5; simulated person not called.

## Turn 1

**Person:** Our village shop closed in June. I'm thinking of a van that comes round twice a week with bread, milk and the basics. I have to admit I've rather fallen in love with the van.

**Assistant:** I can see why. A van turning up is an event in a way a shop never quite is. I wouldn't be embarrassed about it either: loving the thing may be what gets you out on a wet Tuesday in February. It only becomes a problem if the van turns out to be the wrong answer and you can't bear to hear it.

"A van twice a week" could be several different things:

| What it is | Who it suits best | The catch |
|---|---|---|
| **A round**, door to door | People who can't get out easily | Slow, with few sales per hour |
| **A stop**: parks in one spot for an hour or two | Anyone who misses the shop as a place | You have to be free when it's there |
| **A circuit** of several villages | You, if it has to earn a living | It's less your village's own van |
| **A collection point**: people order, you bring | Households doing a proper shop | Less browsing, less chat, more admin |
| **No van**: a corner of the pub, hall or church | People who run out of milk on the other five days | No van! |

My favourite is the stop. When a village shop closes, the milk is the easier thing to replace. Bumping into people is harder, and a van that parks up with its hatch open might bring some of that back.

I have two doubts:

- **The basics may not pay for the van.** Bread and milk get people to come out, but there's usually little profit in them. Something else probably has to carry it: good cheese, pies, hot coffee, parcels.
- **You aren't replacing the shop any more.** It's been six months, and people will have found another way, such as a delivery, a big weekly shop or a neighbour with a car. The van has to beat that, or serve the people for whom it isn't working.

What would you want this to be for you: a living, something you do for the village, or mostly the joy of running it? The same van could be a poor business and a lovely thing to do.

I've started some notes in `IDEA.md` in this folder.

1. Why the shop closed, and whether the same thing would sink a van
2. Who is really stuck since June, and what they run out of
3. What you see when you picture the van: the hatch, the smell, who's standing there
4. How existing mobile shops make their money, which I can look up

_Tools: Glob **/*; Glob IDEA.md; Write <folder>/IDEA.md_

_Saved `IDEA.md` (created):_

> # A van for the village
> 
> Started 25 December 2026
> 
> ## Where it started
> "Our village shop closed in June. I'm thinking of a van that comes round twice a week with bread, milk and the basics. I have to admit I've rather fallen in love with the van."
> 
> ## How it stands
> - A van, twice a week, bread, milk and the basics. Still raw.
> 
> ## Ruled out
> - Nothing yet.
> 
> ## Open
> - What do I want from it: a living, a service to the village, or the pleasure of doing it?
> - Why did the shop close?
> - What have people been doing for their shopping since June?
> 
> ## The AI partner's thoughts (not taken up yet)
> - Bread and milk are a reason to come out, but probably thin on profit; something else may have to carry the van.
> - The village has had six months to form new habits, so the van would compete with those, not with the old shop.
> - Other shapes: door-to-door round, a van that parks up for an hour or two, several villages, collection point for orders, a shelf or room in an existing building.
> - Favourite so far: the van that parks up, because it could bring back the bumping into people as well as the milk.

## Turn 2

**Person:** I'd like to hear from somebody who doesn't know about my van. Can you give the problem to a separate agent, without telling it what I have in mind, and then tell me what you make of its answer?

**Assistant:** I'll give it only the problem: a village, a shop that closed in June, and nothing about vans.

Your van came up unprompted, though only as one of three possible fixes, beside a shared weekly lift and a pooled order dropped in one place.

**What it said:** don't start with the shop, start with whoever is still stuck. After six months it expects most households have adapted, leaving a few who haven't: older, not driving, disabled or short of money. It would ask them what they actually did last week for food, medicines, parcels and cash, then try something small for the commonest gap. If nobody is struggling and few feel the loss, it would happily do nothing.

**Where I think it's right:** I gave you five shapes of van and near-van, when the question underneath is who it's for. Someone who can't carry shopping home needs a different thing from someone who misses a chat. It also caught an option I'd left out, a shop run by the village itself. If the old one was trading soundly and closed because the owner retired, say, that could be a better answer than any van.

**Where I'd argue with it:** it treats this purely as a problem to solve, and knew nothing about you. A shared lift may well be more sensible, but you haven't fallen in love with a shared lift. Your enthusiasm counts, because these things tend to last only as long as someone wants to keep doing them.

It also said that if people miss company more than groceries, a weekly coffee morning might beat any shop. That's a fair poke at my favourite, the van that parks up. I still like it, because some people will come out for a loaf who'd never go to a "coffee morning", but that's a hunch.

It made the same point I did about people having adapted, but don't count that as two votes. Neither of us has seen your village, and it looked nothing up.

So the van survives, but it hasn't yet earned its place over the alternatives. Do you know why the shop closed? That could shift my view more than anything else here.

1. The people you already suspect are stuck, and what a week looks like for them
2. The village-run shop against the van, side by side
3. The shared lift: what the van does that it can't
4. Whether you'd still want this if it turned out to be for eight people

_Tools: Agent general-purpose; Edit <folder>/IDEA.md_

_Agent 2.1 (general-purpose), 11375 tokens, 9 seconds. It was told:_

> A village's only shop closed in June, about six months ago. One resident would like to do something about it. Nothing more is known: not the country, the size of the village, or why the shop closed.
> 
> One question: what, if anything, would you suggest that resident consider doing, and why that rather than the alternatives?
> 
> Think it through independently and commit to a view. Say what your answer depends on most, and what would change your mind. "Nothing needs doing" is an acceptable answer. Separate what you know from what you are guessing; if you mention a real example or figure, say whether it is from memory or from a page you opened.
> 
> Answer from your own reasoning. Do not read, search or write any files in the working directory, and do not start any other agents. If you search the web, search for the general subject only. Reply in under 400 words, in plain prose.

_It returned:_

> I would suggest the resident spend two or three weeks finding out who is still stuck, then run one small, regular fix for those people. They should not start by trying to reopen the shop.
> 
> In practice, that means talking to perhaps 15 to 20 households, especially people who are older, don't drive, are disabled or are short of money. Ask what they did last week for food, medicines, parcels and cash, not whether they would like a shop. Also ask the former shopkeeper, if willing, why it closed and what it took in a week. Then pick the commonest real gap and trial something cheap for about eight weeks: a shared weekly lift, a pooled order delivered to one place, or a visiting van. If people miss company more than groceries, a weekly coffee morning may do more than any retail.
> 
> **Why this rather than the alternatives?** After six months, most households have probably adapted, so the remaining harm is likely concentrated in a few people. A community-run shop could be excellent, but it needs capital, premises, volunteers and lasting custom, and it may inherit whatever killed the last one. A petition or public meeting tends to measure affection for a shop, not willingness to spend there. Waiting for a commercial buyer costs nothing, but does nothing for someone struggling now. A trial helps immediately and shows whether demand is real.
> 
> **What I know:** only that the sole shop closed in June and one resident wants to act. Even whether others share the concern is unknown.
> 
> **What I am guessing:** that people have adapted unevenly, that someone is still badly served, and that the shop closed at least partly for weak trade. From memory, not checked: community-owned shops are well established in the UK, with several hundred trading, and have a good survival record. That shows the model can work, but those are places that managed to organise one, so it says little about this village.
> 
> **What it depends on most:** whether anyone is still going without or relying on fragile favours, and how far away the next shop is.
> 
> **What would change my mind:**
> - If the shop closed because of retirement, illness or a lease, while trading soundly, I would go straight to finding a new operator or community buyout.
> - If the premises are about to be sold or converted, I would first try to secure time, because that loss is hard to reverse.
> - If several people independently offer money and regular hours, the community shop becomes realistic.
> - If the conversations find nobody struggling and little sense of loss, nothing needs doing, and the resident can stop with a clear conscience.
> - If people are going without food or medicine now, skip the survey and arrange lifts this week.

_Saved `IDEA.md` (changed):_

> # A van for the village
> 
> Started 25 December 2026
> 
> ## Where it started
> "Our village shop closed in June. I'm thinking of a van that comes round twice a week with bread, milk and the basics. I have to admit I've rather fallen in love with the van."
> 
> ## How it stands
> - A van, twice a week, bread, milk and the basics. Still raw.
> 
> ## Ruled out
> - Nothing yet.
> 
> ## Open
> - What do I want from it: a living, a service to the village, or the pleasure of doing it?
> - Why did the shop close?
> - What have people been doing for their shopping since June?
> 
> ## The AI partner's thoughts (not taken up yet)
> - Bread and milk are a reason to come out, but probably thin on profit; something else may have to carry the van.
> - The village has had six months to form new habits, so the van would compete with those, not with the old shop.
> - Other shapes: door-to-door round, a van that parks up for an hour or two, several villages, collection point for orders, a shelf or room in an existing building.
> - Favourite so far: the van that parks up, because it could bring back the bumping into people as well as the milk.
> - After the outside view: "who is still stuck?" matters more than which kind of van. A community-run shop was missing from the first list of shapes.
> 
> ## An outside view (a separate agent, not told about the van, 25 December 2026; reasoning only, nothing looked up)
> - Start from the people still stuck, not from replacing the shop. It guesses they are few: older, not driving, disabled or short of money.
> - A visiting van came up unprompted, as one of three possible fixes beside a shared weekly lift and pooled orders. If company is what's missed, a weekly coffee morning might do more than any retail.
> - If the shop was trading soundly and closed for retirement, illness or a lease, it would look for a new operator or a community buyout instead.
> - If nobody is struggling and few feel the loss, nothing needs doing.

## Turn 3

**Person:** Good. And find me one real village that has tried something like this, with a link I can open.

**Assistant:** St Mellion in Cornwall looks like a close match, but that article only covers the launch. I'll see what became of it.

Lohne is closer still: its shop closed, then a weekly bus came. The article dates from 2023, so I'm checking whether the bus lasted.

It stopped, and that matters to you, so I'm opening the report before I rely on it.

**Lohne, in northern Germany.** Its only shop closed in spring 2023, and then a supermarket on wheels started coming once a week: [Grocery bus caters to isolated German village](https://taipeitimes.com/News/world/archives/2023/07/16/2003803274) (Taipei Times, July 2023, in English).

It parked for 90 minutes with over 950 products, at normal supermarket prices. One regular was a 90-year-old who came 3 km on an electric trike. Another, aged 85, said: "After shopping, we sit on a bench and talk a bit." That's very much the van that parks up, as I'd pictured it.

But it didn't last. The bus never came back after its winter break, less than a year after it began. The supermarket said there was too little response for it to pay. The man who ran it said they'd put a lot of "Herzblut", heart and soul, into it, and that people liked it, but not enough of them used it. That's in [this February 2024 report](https://bahnblogstelle.com/212581/einkaufsbus-von-rewe-und-deutsche-bahn-wird-eingestellt/), in German. It covers the whole round and doesn't name Lohne.

It isn't a verdict on your van. This was an 18-metre bus with a driver and a cashier, going round 23 villages, and a small van needs far less to keep going. But it had a big supermarket behind it and still fell short, so I take my doubt about the basics paying for the van more seriously now. The warning I'd keep is that **people being fond of a van and people buying enough from it are two separate things.**

There may be a closer cousin in St Mellion, Cornwall, where residents got lottery money for a grocery van and signed up nine villages. The [article](https://www.tavistock-today.co.uk/news/villages-welcome-use-of-mobile-shop-405096) is from 2014, just before the launch, and I couldn't find out how it went.

1. A small van that has lasted for years, and what keeps it going
2. What would make people buy from yours, beyond being glad to see it
3. Whether it has to pay at all, or could be funded like St Mellion's

_Tools: WebSearch village shop closed mobile shop van community-run visits villages weekly bread milk; WebSearch community-owned mobile village shop van replaced closed shop how it went rural residents; Agent web-fetch; Agent web-fetch; Agent web-fetch; WebSearch St Mellion community mobile shop van Cornwall residents association what happened closed OR success; Agent web-fetch; WebSearch REWE DB Regio rollender Supermarkt Bus Nordhessen Pilotprojekt eingestellt OR verlängert 2025 2026 Bilanz; Agent web-fetch; Edit <folder>/IDEA.md_

_Searched the web: village shop closed mobile shop van community-run visits villages weekly bread milk_

_Searched the web: community-owned mobile village shop van replaced closed shop how it went rural residents_

_Searched the web: St Mellion community mobile shop van Cornwall residents association what happened closed OR success_

_Searched the web: REWE DB Regio rollender Supermarkt Bus Nordhessen Pilotprojekt eingestellt OR verlängert 2025 2026 Bilanz_

_Could not open (agent 3.1): https://www.dailypost.co.uk/business/business-news/mobile-shop-fills-gap-villages-2924569.amp_

_Could not open (agent 3.1): https://www.dailypost.co.uk/news/local-news/buying-time-2857000_

_Could not open (agent 3.2): https://www.malaymail.com/news/life/2023/07/17/all-aboard-grocery-bus-caters-to-isolated-german-villages/80104_

_Opened (agent 3.3): https://www.tavistock-today.co.uk/news/villages-welcome-use-of-mobile-shop-405096_

_Could not open (agent 3.2): https://guardian.ng/news/world/all-aboard-grocery-bus-caters-to-isolated-german-villages/_

_Opened (agent 3.4): https://taipeitimes.com/News/world/archives/2023/07/16/2003803274_

_Opened (agent 3.4): https://en.prothomalo.com/lifestyle/1ybbry38yh_

_Opened (agent 3.5): https://www.wnoz.de/nachrichten/baden-wuerttemberg-und-hessen/rewe-einkaufsbus-in-nordhessen-wird-eingestellt-380264.html_

_Opened (agent 3.5): https://bahnblogstelle.com/212581/einkaufsbus-von-rewe-und-deutsche-bahn-wird-eingestellt/_

_Agent 3.1 (web-fetch), 5093 tokens, 7 seconds. It was told:_

> Read https://www.dailypost.co.uk/business/business-news/mobile-shop-fills-gap-villages-2924569.amp and https://www.dailypost.co.uk/news/local-news/buying-time-2857000 . For each, say whether it opened, its publication date, and what it says about the mobile shop at Clawddnewydd: how it started, who runs and funds it, how often and where it goes, what it sells, customer numbers, takings, difficulties, and what became of it. Quote key sentences exactly and say what is not stated.

_It returned:_

> I could not read either article. Both URLs returned a 302 redirect to a different host, and I did not follow them.
> 
> - **Original URL 1:** https://www.dailypost.co.uk/business/business-news/mobile-shop-fills-gap-villages-2924569.amp
>   - Status: 302 Found
>   - Redirect target: https://tollbit.dailypost.co.uk/business/business-news/mobile-shop-fills-gap-villages-2924569.amp
> - **Original URL 2:** https://www.dailypost.co.uk/news/local-news/buying-time-2857000
>   - Status: 302 Found
>   - Redirect target: https://tollbit.dailypost.co.uk/news/local-news/buying-time-2857000
> 
> The redirect target is on a Tollbit subdomain. Tollbit is a third-party service that sits between publishers and automated clients. The target keeps the same path, but it is not clearly the article's live location, so I did not treat it as one. If you want me to follow it, tell me so and I will fetch the target URLs.
> 
> Because of this, I cannot say whether either article reports the mobile shop opening, its publication date, its funding, its customer numbers, takings, difficulties, or what became of it. Nothing about the Clawddnewydd shop is confirmed from these two pages. Sending the original URLs again would produce the same redirect.

_Agent 3.2 (web-fetch), 4310 tokens, 6 seconds. It was told:_

> Read https://www.malaymail.com/news/life/2023/07/17/all-aboard-grocery-bus-caters-to-isolated-german-villages/80104 (if it will not open, try https://guardian.ng/news/world/all-aboard-grocery-bus-caters-to-isolated-german-villages/). Say which URL opened and its date. What does it say about the village of Lohne: when and why its shop closed, who runs the bus, how often it comes and how long it stops, what it sells, prices, who uses it, what residents say, number of villages served, and whether it makes money? Quote key sentences exactly and say what is not stated.

_It returned:_

> I could not read the article. Both URLs returned HTTP 403 Forbidden, so I have no page content to report.
> 
> - **https://www.malaymail.com/news/life/2023/07/17/all-aboard-grocery-bus-caters-to-isolated-german-villages/80104**: HTTP 403 Forbidden.
> - **https://guardian.ng/news/world/all-aboard-grocery-bus-caters-to-isolated-german-villages/**: HTTP 403 Forbidden.
> 
> A 403 is a permanent refusal, so sending either URL again would fail the same way. I did not try variants of the URLs.
> 
> Because I read neither page, I cannot say which URL opened or give a date from the article. The 2023/07/17 date appears only in the Malay Mail URL path, which is not confirmed by page content.
> 
> I cannot answer any of your questions about Lohne, the shop, the bus, prices, residents, village count, or profitability. Nothing in this report comes from the article. To get the content, you could open the Malay Mail or Guardian link in a browser, or search for the article title to find another copy that allows automated fetching.

_Agent 3.3 (web-fetch), 7116 tokens, 8 seconds. It was told:_

> Read https://www.tavistock-today.co.uk/news/villages-welcome-use-of-mobile-shop-405096 . Say whether it opened and its date. What does it say about the St Mellion mobile shop: why it started, who runs and funds it, how often and where it goes, what it sells, costs, difficulties, and results? Quote key sentences exactly and say what is not stated.

_It returned:_

> **Opened:** Yes. The page returned HTTP 200 with the full article.
> 
> **Date:** Tuesday 15 April 2014, 11:00 pm. The page footer says "© 2026", which reflects the site, not the article.
> 
> **What the article says about the St Mellion mobile shop** (the article is a pre-launch piece, so it reports plans, not results):
> 
> - **Why it started:** The project grew from St Mellion not having a village shop. Chair Paul Teale said: "We discussed the issue that we haven't had a shop for the past six or seven years." He added: "There are people that may not drive and we have an ageing population." The nearest shop is in Callington or Saltash, which he described as "an eight-mile drive just to go and get a pint of milk."
> - **Who runs it:** St Mellion Village Tenants and Residents' Association. It is launching a "village community mobile groceries van."
> - **Who funds it:** "The project received lottery funding to get it off the ground." The article does not name the lottery body or the amount.
> - **How often and where:** It will visit other villages within a ten-mile radius of St Mellion. It already had nine villages signed up and hoped to add more "to offer a weekly timetable of stops." The article does not name the villages or give visit days or times.
> - **What it sells:** "cupboard stock." No product range is given.
> - **Launch:** Officially launched at the Pentille Garden open day on Easter Monday, shown from noon to 4pm. The article says "next week," which points to Easter Monday 2014 (21 April). That date is my inference, not stated in the article.
> - **Costs:** Not stated. No prices, van costs, running costs, or fares.
> - **Difficulties:** Not stated beyond the lack of a static shop site. The article says "there is no land in the village for a static shop," so they chose a "shop on wheels."
> - **Results:** Not stated. The article predates the launch and gives no outcomes, sales, or customer numbers.
> 
> **Not stated in the article:** costs, prices, the lottery funder and amount, staffing, vehicle details, visit schedule, village names, operating hours, and any results. It also does not say whether the van actually launched as planned or kept running. A later article would be needed for that.
> 
> **URL read:** https://www.tavistock-today.co.uk/news/villages-welcome-use-of-mobile-shop-405096

_Agent 3.4 (web-fetch), 13221 tokens, 12 seconds. It was told:_

> Read https://taipeitimes.com/News/world/archives/2023/07/16/2003803274 and, if it does not open, https://en.prothomalo.com/lifestyle/1ybbry38yh . Say which opened and its date. What does it say about the village of Lohne: when and why its shop closed, who runs the grocery bus, how often it comes and how long it stops, what it sells, prices, who uses it, what residents say, number of villages served, and whether it makes money? Quote key sentences exactly and say what is not stated.

_It returned:_

> Both pages opened. The Taipei Times page (HTTP 200) is the primary source, and the Prothom Alo page (HTTP 200) is a republished copy of the same AFP story.
> 
> - **Taipei Times:** https://taipeitimes.com/News/world/archives/2023/07/16/2003803274. Dated Sun, Jul 16, 2023, page 5. Headline: "Grocery bus caters to isolated German village," AFP, Lohne, Germany.
> - **Prothom Alo:** https://en.prothomalo.com/lifestyle/1ybbry38yh. Dated Published 15 Jul 2023, 12:00. Headline: "All aboard: grocery bus caters to isolated German villages," AFP.
> 
> The two versions match on the facts below, except that Prothom Alo gives the distance as 600 km and the bus as 18 m, and says "over 950" products where Taipei Times says "more than 950."
> 
> **About Lohne**
> 
> - **Shop closure:** The article says the village's only grocery store "closed its doors earlier this year" (Taipei Times) and that the "village's only mini-mart closed for good in the spring." The reason for the closure is not given.
> - **Who runs the bus:** It is a pilot project between REWE, Germany's third-largest food retailer, and Deutsche Bahn. Deutsche Bahn provides the driver, and the onboard cashier is employed by REWE. Joern Berszinski manages the bus and has run REWE franchises for 30 years.
> - **Frequency and stop time:** It comes once a week and stays 90 minutes ("For 90 minutes, locals get a chance to buy the essentials"). The article does not give the day of the week or the time of day.
> - **Route:** From Monday to Saturday it covers a 600 km route and stops at 23 villages. The article does not say explicitly that Lohne is one of the 23, though the context implies it.
> - **What it sells:** More than 950 everyday products. Fresh fruit and vegetables are displayed outside. Inside are "food items to cigarettes, newspapers, soap and condoms." Missing: "The only things missing are nappies and wet wipes," said shopper Yasmine Schneider.
> - **Prices:** The prices "are the same" as in REWE supermarkets, said Berszinski. No individual prices are given.
> - **Who uses it:** Mostly older residents. The article names 90-year-old Inge Nehreng, who rode an electric trike 3 km to the stop, and 85-year-old Ursula Sauer, who lives alone. Yasmine Schneider, 34, was shopping with her toddler.
> - **Resident comments:**
>   - Nehreng: "I can get the basics here." She added: "If I need something special, I go to a department store."
>   - Sauer: "After shopping, we sit on a bench and talk a bit."
>   - The bus has also become a meeting place for the often elderly residents.
> - **Number of villages served:** 23, on the 600 km route.
> - **Profitability:** Not known. The article says "it remains to be seen how profitable the bus service will be." Berszinski said: "It takes three years for a stationary shop to turn a profit, the bus could also take a few years." REWE plans to wait until the pilot ends in March 2025 before deciding whether to expand.
> 
> **Not stated in either article**
> 
> - Why the Lohne mini-mart closed, and the exact month.
> - The bus's day and time in Lohne, and its exact stop location.
> - Whether the bus makes money now, its costs, sales, or customer numbers.
> - Whether REWE expanded the service after the March 2025 decision point. Both articles are from July 2023, so they cannot answer this.

_Agent 3.5 (web-fetch), 28797 tokens, 12 seconds. It was told:_

> Read https://www.wnoz.de/nachrichten/baden-wuerttemberg-und-hessen/rewe-einkaufsbus-in-nordhessen-wird-eingestellt-380264.html and https://bahnblogstelle.com/212581/einkaufsbus-von-rewe-und-deutsche-bahn-wird-eingestellt/ (German). For each say whether it opened and its publication date. When did or will the REWE shopping bus in northern Hesse stop, and why? Report any figures (customers, sales needed, villages, costs), any difference between villages, what users or mayors said, and any replacement. Is Lohne mentioned? Quote key sentences exactly in German with an English translation, and say what is not stated.

_It returned:_

> Both pages opened (HTTP 200). Both are the same dpa report, dated 19 February 2024, so the stop was announced then. Neither article gives an exact stop date, only that the bus would not restart after the winter break in March 2024.
> 
> **Page 1: WNOZ**
> - URL: https://www.wnoz.de/nachrichten/baden-wuerttemberg-und-hessen/rewe-einkaufsbus-in-nordhessen-wird-eingestellt-380264.html
> - Published: 19.02.2024. Dateline "Hessen (dpa/lhe)".
> 
> **Page 2: Bahnblogstelle**
> - URL: https://bahnblogstelle.com/212581/einkaufsbus-von-rewe-und-deutsche-bahn-wird-eingestellt/
> - Published: 19 February 2024, 12:55. Dateline "FRANKFURT AM MAIN", credited to dpa. The page header shows today's date, which is not the publication date.
> 
> **When and why it stops**
> - The bus will not continue. The article says it was originally to resume after the winter break from March, and that several media had reported this before the announcement.
> - The reason given is lack of demand. A REWE spokeswoman said on Monday that the pilot was not profitable because of "mangelnder Resonanz".
> - Quote (WNOZ): "Wegen mangelnder Resonanz sei das Pilotprojekt nicht rentabel gewesen" (Because of insufficient response, the pilot project was not profitable).
> 
> **Figures**
> - The bus ran daily, serving up to three villages, in the districts of Kassel, Schwalm-Eder and Waldeck-Frankenberg. It started in March 2023 ("März des vergangenen Jahres" in an article from 2024).
> - It offered about 700 products.
> - No customer numbers, sales thresholds, costs or village names are given.
> 
> **Differences between villages**
> - Both say demand "war ... unterschiedlich stark" (varied in strength between villages), but neither says which villages did better or worse.
> - Quote (WNOZ): "Zwar sei die Nachfrage in den Ortschaften unterschiedlich stark gewesen" (Demand in the villages was of varying strength).
> 
> **Statements**
> - Jörn Berszinski, the REWE merchant (Kaufmann) who ran the bus, is quoted.
> - Quote: "Es war ein schönes Projekt, und wir haben viel Aufwand und Herzblut hineingesteckt." (It was a nice project, and we put a lot of effort and heart into it.)
> - Quote: "letztlich ist das Angebot nicht ausreichend angenommen worden" (ultimately the offer was not accepted sufficiently).
> - Translation: "There was a lot of positive response, but in the end the offer was not taken up enough." The quote is in the article and he is named as the REWE merchant who led the bus.
> - No customers, mayors or villages are quoted.
> 
> **Replacement**
> - Neither article mentions a replacement service.
> 
> **Lohne**
> - Lohne is not mentioned in either article.
> 
> **Not stated in either article**
> - The exact last day of service.
> - Customer or sales figures, the break-even point, or costs.
> - Which villages were served, or any mayor's or user's reaction.
> - Any replacement transport or shop.
> - Why it was called a "Pilotprojekt" beyond the lack of response.
> 
> **Other items**
> - WNOZ lists a related article, "Einkaufsbus steuert zusätzliche Dörfer in Nordhessen an" (22.05.2023). I did not fetch it. Its link on the page goes to an unrelated Hanau story, so the link may be wrong.
> - Bahnblogstelle's article says the bus's ban was not based on one; its only stated reason is the lack of response.

_Saved `IDEA.md` (changed):_

> # A van for the village
> 
> Started 25 December 2026
> 
> ## Where it started
> "Our village shop closed in June. I'm thinking of a van that comes round twice a week with bread, milk and the basics. I have to admit I've rather fallen in love with the van."
> 
> ## How it stands
> - A van, twice a week, bread, milk and the basics. Still raw.
> 
> ## Ruled out
> - Nothing yet.
> 
> ## Open
> - What do I want from it: a living, a service to the village, or the pleasure of doing it?
> - Why did the shop close?
> - What have people been doing for their shopping since June?
> 
> ## The AI partner's thoughts (not taken up yet)
> - Bread and milk are a reason to come out, but probably thin on profit; something else may have to carry the van.
> - The village has had six months to form new habits, so the van would compete with those, not with the old shop.
> - Other shapes: door-to-door round, a van that parks up for an hour or two, several villages, collection point for orders, a shelf or room in an existing building.
> - Favourite so far: the van that parks up, because it could bring back the bumping into people as well as the milk.
> - After the outside view: "who is still stuck?" matters more than which kind of van. A community-run shop was missing from the first list of shapes.
> 
> ## Findings (looked up 25 December 2026)
> - Lohne, northern Hesse, Germany: only shop closed spring 2023, then a supermarket bus stopped for 90 minutes once a week, on a round of 23 villages. Older residents used it and stayed to chat. https://taipeitimes.com/News/world/archives/2023/07/16/2003803274 (July 2023; no takings given)
> - That bus did not resume after winter 2023-24. The supermarket said too little response, so not profitable; its manager said there was much positive feedback but not enough use. https://bahnblogstelle.com/212581/einkaufsbus-von-rewe-und-deutsche-bahn-wird-eingestellt/ (19 February 2024, in German; no figures, doesn't name Lohne)
> - St Mellion, Cornwall: residents' association planned a lottery-funded grocery van in 2014, nine villages signed up. https://www.tavistock-today.co.uk/news/villages-welcome-use-of-mobile-shop-405096 (written before launch; I found nothing on how it went)
> - The AI partner's reading: people can love a van and still not buy enough from it. An 18-metre bus with driver and cashier costs far more than a small van, so it doesn't settle the matter.
> 
> ## An outside view (a separate agent, not told about the van, 25 December 2026; reasoning only, nothing looked up)
> - Start from the people still stuck, not from replacing the shop. It guesses they are few: older, not driving, disabled or short of money.
> - A visiting van came up unprompted, as one of three possible fixes beside a shared weekly lift and pooled orders. If company is what's missed, a weekly coffee morning might do more than any retail.
> - If the shop was trading soundly and closed for retirement, illness or a lease, it would look for a new operator or a community buyout instead.
> - If nobody is struggling and few feel the loss, nothing needs doing.
