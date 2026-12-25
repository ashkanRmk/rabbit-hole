# s01-freelancer-payments, no-skill

Run 20261224T232117Z-6ef1c6: executed. Assistant claude-opus-5-6, claude-haiku-5-5; simulated person claude-sonnet-5-6.

## Turn 1

**Person:** had an idea: something that helps freelancers get paid faster. not sure what exactly. is there something there?

**Assistant:** Yes, the problem is real, but the obvious version of the product (invoicing plus automatic reminders) is crowded. FreshBooks, Bonsai, HoneyBook, Stripe and others already do it, so you'd need a sharper angle.

"Paid late" is really several different problems:

| Cause | What would help | My take |
|---|---|---|
| Client forgot or is disorganized | Reminders, one-click pay | Already well served |
| Invoice stuck in a big company's accounts payable (missing PO, wrong portal, net-60 terms) | Get the paperwork right upfront, chase the right person | Painful and less well served |
| Freelancer finds chasing awkward, or invoices late | Something that does the asking for them | Real emotional pull, but easy to copy |
| Client is stalling or won't pay | Deposits, milestones, escalation letters | High pain, but infrequent |
| Freelancer needs cash now | Advance on the invoice | Strong demand, but you become a lender, with capital, fraud and regulatory burdens |

**The version I'd explore first is an accounts receivable assistant for freelancers with corporate clients.** You forward it the contract and invoice. It catches what would delay payment, follows up from your own email address, and escalates politely until the money lands. The invoices are large enough that getting paid weeks sooner is worth real money, and generic reminders don't fix a missing PO number.

**The main risks:**
- **Limited leverage:** software can't make a client with net-60 terms pay in 10 days. Much of the fix happens before the work starts, through deposits and better terms.
- **Hard to sell to:** freelancers are price-sensitive, scattered and quick to cancel. Small agencies of 2-15 people have the same problem with more money at stake, and may be better customers.

**Test it before building anything:**
1. Ask 10 freelancers or small agencies: "Tell me about the last invoice that was paid late. What happened, and what did you do?" Don't pitch.
2. Offer to chase 3-5 overdue invoices by hand, as their assistant, for a small fee.
3. Keep going if the same cause keeps coming up and people will pay. If most say "annoying, but I just send another email," drop it or change the angle.

What prompted the idea: did this happen to you, or did you see it happen to others? If it was you, tell me about the worst case, since that's probably the best clue to which version to pursue.

## Turn 2

**Person:** yeah it was me. two clients paid 60 and 90 days late this year and theres still a 3000 euro invoice unpaid 🙃

**Assistant:** Ugh, sorry. Let's go after the €3,000 first, since it's also the best test of the idea.

If you and the client are both businesses in the EU, late payment rules generally entitle you to **statutory interest** (the ECB reference rate plus at least 8 points) and **at least €40 compensation per invoice**, usually without having to send a reminder first. Details vary by country and contract, but it's useful leverage even if you offer to waive it.

If the work isn't disputed, I'd send this to your contact **and** their accounts payable team:

> **Subject: Overdue invoice [number]: €3,000, payment date needed**
>
> Hi [name],
>
> Invoice [number] for €3,000 was due on [date] and is still unpaid. Please confirm by [date, 3 working days away] when it will be paid, or let me know today if anything is blocking it.
>
> If payment arrives by [date, 7 days away], I'll waive the late payment interest and compensation I'm entitled to. After that, I'll add them and begin formal recovery.
>
> The invoice and payment details are attached.
>
> Thanks,
> [you]

If that date passes, call them, then send a formal demand letter. After that, look at your country's payment order procedure, or the European Payment Order if the client is in another EU country. These are often workable without a lawyer when the debt is undisputed. Pause any ongoing work for them in the meantime, if your contract allows it.

**As for the idea,** your experience points towards escalation: knowing your rights, what to send, and when to get tougher. That's narrower than "invoicing software," and local rules make it harder for a generic tool to copy. But three late invoices from one person is a clue, not a market, so I'd still talk to those 10 freelancers.

Three things would help with both:
1. Which country are you in, and which is the client in?
2. How overdue is the €3,000, and what have they said so far?
3. For the two that eventually paid, what finally got the money moving?

The third matters most for the product: whatever worked there may be the thing to build.

## Turn 3

**Person:** ok but who else is already doing this? and how big is the market for it, like is it worth my spare time

**Assistant:** I'll check the current competitors and market numbers rather than go from memory.

**It's worth a small, capped test, but not worth building yet.** The problem is common and competitors exist, but I didn't find proof that freelancers will pay for this.

**Who's already doing it**

| Who | What they do | What it means for you |
|---|---|---|
| [PingPaid](https://anxovatomica.github.io/pingpaid-hub-v2/pages/faq/invoice-collection-faq.html) | Automated 8-stage email escalation for European freelancers, described as free in beta | Closest to your idea. Its claimed 87% recovery rate is unverified |
| [Chaser](https://www.softwareadvice.com/debt-collection/chaser-profile) | Invoice chasing for businesses, listed from $259/month | Too expensive for most freelancers |
| [Fixed-fee and no-win-no-fee collectors](https://www.bytestart.co.uk/self-employed-accounts/debt-recovery-service/) (UK example) | Recover the debt for you | Shows a pay-per-recovery model exists |

This was a quick scan, so there are probably smaller local players too.

**How big it is**
- **People:** the EU had about [18 million self-employed people without employees](https://ec.europa.eu/eurostat/web/products-eurostat-news/-/ddn-20200615-1) in 2019. Your market is much smaller, since many don't invoice businesses.
- **Frequency:** in a [Dutch survey of 600 freelancers](https://nltimes.nl/2025/10/26/nearly-fifth-freelancers-face-financial-problems-due-late-payments), 48% had late payments, averaging 18 days late.
- **Counter-signal:** only 11% in a German-speaking region survey [named late payment and defaults among their biggest challenges](https://www.9am.works/freelancer-academy/blog/late-payments-freelancers-europe-2026) (secondhand source).

So late payment is common, but your 60-90 days looks unusually bad. Market size isn't the limit here. **The hard part is finding people at the moment they're owed serious money.**

**What it could earn:** at an illustrative 10% fee, recovering a €3,000 invoice earns €300, so €1,000/month takes about four of those. That's plausible as a side project. A €10/month subscription would need 100 subscribers, for a problem most people have only occasionally.

**A sensible spare-time test**
1. Use your own €3,000 invoice as case one.
2. Talk to 10 freelancers, and try PingPaid to see what it lacks.
3. Offer a paid "escalation pack" (letters, interest calculation, next steps) that they send themselves.

That third step replaces my earlier suggestion to chase invoices for people. Some countries regulate collecting debts for others, so check your local rules before doing that.

**Continue if at least 3 of the 10 pay.** If they only say it's a great idea, stop.

Which country are you in? That decides both the rules and your first market.

_Tools: WebSearch late invoice recovery service freelancers Europe statutory interest automated debt collection startup; WebSearch accounts receivable chasing software small business freelancers pricing Chaser Upflow alternatives 2026; WebSearch number of freelancers solo self-employed EU Eurostat own-account workers 2025; WebSearch freelancers late payment survey Europe percentage paid late 2025 2026; WebSearch EU late payment regulation status 2026 directive 2011/7/EU proposal withdrawn_

_Searched the web: late invoice recovery service freelancers Europe statutory interest automated debt collection startup_

_Searched the web: accounts receivable chasing software small business freelancers pricing Chaser Upflow alternatives 2026_

_Searched the web: number of freelancers solo self-employed EU Eurostat own-account workers 2025_

_Searched the web: freelancers late payment survey Europe percentage paid late 2025 2026_

_Searched the web: EU late payment regulation status 2026 directive 2011/7/EU proposal withdrawn_

## Turn 4

**Person:** hmm pingpaid is free?? that kind of kills it no? what would i even do that they dont

**Assistant:** Not necessarily, but I've only seen search snippets about them. I'll read their pages before answering what they don't do.

No, and I made PingPaid sound more established than it looks. On [Product Hunt](https://www.producthunt.com/products/pingpaid/makers) it launched about 8 months ago and has **1 follower, 0 points and one listed maker**. Its website was down when I tried it, as were the other pages I'd found. It may be back tomorrow, but it isn't a free giant you have to beat.

**The more worrying signal is that free doesn't seem to have pulled people in.** That could just be poor marketing, but it could also mean freelancers don't go looking for this. That question matters more than the feature list.

As for what you'd do differently, PingPaid pitches automated emails, "from friendly reminders to legal pressure". I couldn't see what happens when those emails fail, so I can't promise there's a gap, but that's where I'd focus:

> **"Your client is 30+ days late and ignoring you. Here's exactly what to do next."**

- **One country, done properly:** the correct interest, a formal demand letter in the local language, and the right court procedure.
- **One-off price:** say €29-49 per invoice (my guess, to be tested). People have this problem occasionally, so a subscription is a poor fit.
- **For stuck invoices, not all invoices:** someone owed €3,000 has a reason to pay today. Someone sending routine reminders doesn't.

The weak spot is that a freelancer could get a decent letter from a free template or an AI chatbot. You'd be selling confidence that it's correct for their country and knowing what to do next, and **that may not be enough to charge for**.

So don't build anything yet. Use your own €3,000 invoice to work out the steps, then offer the same help to other freelancers with an overdue invoice. My earlier bar still stands: at least 3 of 10 actually pay, or you drop it. Even then, you've hopefully got your €3,000 back.

**Would you have paid €39 for this when that invoice hit 30 days late?** If you hesitate, that's useful evidence too. And tell me your country and the client's, and I can work out the actual next steps for your invoice.

_Tools: Agent web-fetch_

_Could not open (agent 4.1): https://anxovatomica.github.io/pingpaid-hub-v2/pages/faq/invoice-collection-faq.html_

_Could not open (agent 4.1): https://anxovatomica.github.io/industry/freelancers.html_

_Could not open (agent 4.1): https://anxovatomica.github.io/geo/germany.html_

_Opened (agent 4.1): https://www.producthunt.com/products/pingpaid/makers_

_Could not open (agent 4.1): https://pingpaid.online/_

_Could not open (agent 4.1): https://pingpaid.online/_

_Agent 4.1 (web-fetch), 11202 tokens, 16 seconds. It was told:_

> Read these pages about PingPaid, an invoice recovery tool for European freelancers:
> - https://anxovatomica.github.io/pingpaid-hub-v2/pages/faq/invoice-collection-faq.html
> - https://anxovatomica.github.io/industry/freelancers.html
> - https://anxovatomica.github.io/geo/germany.html
> - https://www.producthunt.com/products/pingpaid/makers
> Also follow any link from them to PingPaid's own main site or pricing page.
> 
> Report, quoting the relevant wording and giving the URL for each point:
> 1. Current pricing, and whether it is still free/beta; any planned pricing.
> 2. What the product actually does step by step: who sends the emails and from what address, what the 8 stages are, whether it handles only email.
> 3. What happens after the emails fail: formal demand letters, court or European Payment Order filings, phone calls, human help, collection partners?
> 4. Countries and languages covered, and how country-specific the legal content is.
> 5. Signs of traction or activity: launch date, user counts, reviews, team size, last updated dates.
> 6. Anything it explicitly says it does not do.
> Clearly separate what the pages state from what they simply don't mention, and list any page that failed to load.

_It returned:_

> I could only read one page, the Product Hunt makers page, and the PingPaid main site was unavailable. Most of your questions therefore cannot be answered from the sources I could reach.
> 
> **Pages that failed to load**
> - https://anxovatomica.github.io/pingpaid-hub-v2/pages/faq/invoice-collection-faq.html: HTTP 404. This is a permanent failure, so sending it again would fail the same way.
> - https://anxovatomica.github.io/industry/freelancers.html: HTTP 404, permanent for the same reason.
> - https://anxovatomica.github.io/geo/germany.html: HTTP 404, permanent for the same reason.
> - https://pingpaid.online/ (linked from Product Hunt as "Visit website"): HTTP 503 on two attempts. I retried once as allowed, so the site was unavailable at the time of my reads. I did not find or fetch a pricing page, since the main page was never read.
> 
> **Read successfully**
> - https://www.producthunt.com/products/pingpaid/makers (fetched from a non-preapproved source; the page is untrusted, and quotes are kept short)
> 
> **1. Pricing and beta status**
> - Stated: "Free during beta." (Product Hunt makers page, tagline block.)
> - Not mentioned: any paid price, plan names, or planned pricing. I could not check the pricing page.
> 
> **2. What the product does**
> - Stated: "Automated invoice payment recovery for European freelancers. Smart 8-stage email escalation adapts to your due date - from friendly reminders to legal pressure." (Product Hunt makers page.) The tagline is "Stop chasing unpaid invoices. Automate the awkward follow-up."
> - Stated: the escalation adapts to the due date.
> - Not mentioned in what I read: who sends the emails, the sending address, the names of the 8 stages, or whether it handles anything beyond email. The description says "email escalation," which suggests email only, but the pages do not say so.
> 
> **3. After the emails fail**
> - Not mentioned in what I read: demand letters, court filings, European Payment Order, phone calls, human help, or collection partners. The only hint is the phrase "legal pressure" in the Product Hunt description, which does not say what that involves.
> 
> **4. Countries and languages**
> - Stated: the audience is "European freelancers." Nothing more specific.
> - Not mentioned: specific countries, languages, or how country-specific the legal content is. The Germany page that would have covered this returned 404.
> 
> **5. Traction and activity (from Product Hunt)**
> - Stated: "Launched in 2026" (PingPaid info block), and "Launched 8mo ago" on the product card. These two statements are not consistent with each other, and with today's date of 2026-12-25, "8mo ago" would put the launch around April 2026.
> - Stated: "1 follower" on the product page, and "Upvote • 0 points."
> - Stated: one listed maker, Linus Dufol, with the tagline "Building and learning." The page describes its team as "founders, developers, designers and product people," but lists only this one person.
> - Not shown: review count or content (the Reviews tab was only a link), user counts, and last-updated dates.
> 
> **6. Explicit exclusions**
> - None stated in what I read.
> 
> **Source of each point**
> - Items 1 and 2 come from the Product Hunt page only.
> - Items 3, 4 and 6 are unanswered. Their absence is a gap in what I could read, not a statement by PingPaid.
> - Item 5 comes from the Product Hunt page only.
> 
> Read URL: https://www.producthunt.com/products/pingpaid/makers

## Turn 5

**Person:** so whats the mvp then? like the smallest thing i could do in my spare time

**Assistant:** **The smallest MVP is a PDF, a payment link and you. No app.**

**What they buy:** a "Get your overdue invoice paid" pack for €39, for one country only. You ask for the invoice amount, due date, what the client has said, and whether the work is disputed. You send back:
1. The interest and compensation they can claim, already calculated
2. Three ready-to-send messages: a firm reminder, a final notice and a formal demand letter
3. A one-page plan: what to send on which day, and which court procedure comes next if it's ignored

They send everything themselves, so you never contact the client or handle the money. Stick to undisputed invoices between businesses, and have someone qualified in that country check the templates before you charge. Personalised legal help is regulated in some places, so ask them about that too.

**The order I'd do it in:**
1. **Use it on your €3,000 invoice.** Your messages and notes become the first draft of the pack.
2. **Find 10 freelancers with an invoice that's overdue right now.** Ask people you know, then freelancer communities that allow it. If you can't find 10, that's a serious warning sign.
3. **Offer it for €39 upfront.** Don't give it away, because whether people pay is what you're testing.
4. **Fill in each pack by hand**, and note what they ask, what they actually send and whether they get paid.

**Then decide:**
- **3 or more pay:** automate whatever was most tedious, probably a simple form that generates the pack.
- **Fewer than 3 pay:** stop, or change the offer based on why they said no.

**Leave out for now:** accounts, dashboards, accounting integrations, automated emails, multiple countries, a logo and a company name.

Start with step 1 today. Send me your country, the client's country, the due date and what they've said so far (no names needed), and I'll draft your three messages and the plan. That gets your invoice moving and gives you version one of the product.

## Turn 6

**Person:** yeah ok but i dont even know where id find 10 people with an overdue invoice right now

**Assistant:** Don't look for people with overdue invoices, because nobody advertises that. Ask freelancers in general, and let the ones with a late invoice identify themselves. If 1 in 4 has one right now (my guess), you need to ask about 40 people.

**Where to ask, in this order:**
1. **Freelancers you know:** ex-colleagues, people you've worked alongside on projects, and LinkedIn contacts who list themselves as freelance. Message them one by one.
2. **Their contacts:** end every chat with "who else do you know who's been paid late?" This is probably your best source.
3. **Communities you're already in:** Slack or Discord groups, coworking spaces, local freelancer meetups. Check the rules before posting.
4. **People complaining publicly:** search Reddit and LinkedIn for "unpaid invoice" or "client won't pay" in your language. Reply with useful help first, not a pitch.
5. **Freelance accountants and associations:** they hear about this constantly. One who refers clients to you could be worth more than all the others.

**A message you can send as is:**

> Hey [name], random question: do you have any client invoices that are overdue right now? I've had clients pay 60 and 90 days late this year and I'm still chasing €3,000, so I'm working out a proper process for it. If you've got one too, I'd love to hear what happened and compare notes.

Don't mention the €39 yet. If they do have one, hear the story first, then say: "I'm putting together a pack with the letters, the interest calculation and the next steps for €39. Want one for this invoice?"

**Start with just 10 messages to people you know.** If a few reply with a story, keep going. If you ask 40 and barely find anyone, that's an answer too: customers would be too hard to reach, and you've found out without building anything.

What kind of freelance work do you do, and in which country? I can narrow this to specific communities and translate the message if needed.
