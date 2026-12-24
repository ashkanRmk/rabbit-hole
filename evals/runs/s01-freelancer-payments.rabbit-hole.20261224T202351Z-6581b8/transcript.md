# s01-freelancer-payments, rabbit-hole

Run 20261224T202351Z-6581b8: executed. Assistant claude-opus-5-6, claude-haiku-5-5; simulated person claude-sonnet-5-6.

## Turn 1

**Person:** had an idea: something that helps freelancers get paid faster. not sure what exactly. is there something there?

**Assistant:** There's something there, but the problem is more crowded and slipperier than it looks. The pain is real: people do the work, then wait weeks for the money and feel awkward chasing it. But "paid late" is really several different problems:

- **The client forgot, or the invoice got lost.** This is easy to fix, which is why most invoicing tools already send reminders.
- **The client's process is slow.** Think purchase orders, approvals and 60-day terms. Nothing on the freelancer's side speeds that up much.
- **The client is short of cash or stalling.** That's about leverage, and a freelancer has very little once the work is delivered.
- **The freelancer is the delay.** They invoice late, keep the terms vague, or don't chase because it feels rude. I suspect this one is bigger than people admit.

My main doubt is that the person who feels the pain isn't the person who controls the payment. Anything you give the freelancer only works if it changes what the client does, or what the freelancer agreed to before starting. So I find the time before the work begins more interesting than the chasing afterwards, though that's instinct and not something I've researched.

"Freelancers" is also too broad. A designer with five small clients and a contractor waiting on one big corporate barely share a problem.

So as a general "get paid faster" tool, I'd pass. Aimed at one kind of freelancer and one cause of delay, it could be good.

Where did this come from: did it happen to you, or to someone you know? If so, tell me about the last late payment and what was actually holding it up.

## Turn 2

**Person:** yeah me. two clients this year paid like 60 and 90 days late and theres still a 3000 euro one i havent been paid for

**Assistant:** Ugh, that's a rotten year, and €3,000 is real money to have floating around. I'd treat that one as separate from the idea, and more urgent. If the client is a business in the EU, you're probably entitled to statutory interest plus a small fixed fee for late payment. That's from memory, so check your country's rules. A short, dry email with the invoice attached, a specific date and a mention of that interest often lands differently from another friendly nudge.

As for the idea, this helps: you know the problem from the inside. But 60 and 90 days late doesn't sound like forgetting to me. A forgotten invoice usually gets paid after a nudge or two. If you were chasing all that time, better reminders wouldn't have saved you, and that rules out the most obvious version of this.

It also makes me wonder whether you need a product at all, or just different terms: a deposit upfront, or the final files handed over once the last payment lands. If that would have fixed all three, the interesting question is why you didn't have those terms. Not a criticism, hardly anyone enjoys asking, and that reluctance might be the real problem worth working on.

So what happened with these three? Did you chase, and what did they say when you did?

## Turn 3

**Person:** who else is already doing this though? like is it a big market or is everyone already on it

**Assistant:** I'll take a quick look rather than go from memory.

Both, really: lots of people have the problem, and the obvious fix is taken. In [a Dutch survey of 600 freelancers](https://nltimes.nl/2025/10/26/nearly-fifth-freelancers-face-financial-problems-due-late-payments), 48% said they get paid late, by 18 days on average. For more than a sixth, it ran to a month or longer. So your 60 and 90 days are the nasty end of it, not the typical case.

| Approach | How crowded it looks |
|---|---|
| Invoicing with reminders | Packed. FreshBooks, Wave and Zoho all do it, some free, going by search summaries |
| Automated chasing | Busy. [PingPaid](https://www.producthunt.com/products/pingpaid/makers) targets European freelancers and is free in beta, with almost no visible traction on its Product Hunt page |
| Advancing the money | Established for small businesses, but it takes capital and someone carries the risk |
| Deposits, terms and leverage before work starts | I saw the least here, but I didn't search it properly |

The one that caught my eye is Satago. In 2013 it launched with [freelancers and small businesses anonymously reporting how clients pay](https://techcrunch.com/2013/10/28/with-satago-freelancers-can-anonymously-report-when-they-actually-get-paid), which is quite close to your territory. [Its homepage today](https://www.satago.com) sells credit control, credit checks and invoice finance to businesses, and doesn't mention freelancers at all. I don't know why they moved, but my guess is that freelancers have small invoices, hate another subscription, and only care about this when they're already owed money.

That worries me more than the competition does. A big market of people in pain isn't the same as a big market of people who'll pay. I wouldn't build another chaser. If there's an opening, I still think it's before the work starts, and your own case is a decent test: before you took on those three clients, would you have paid for something that made them safer to work with, or would you have shrugged and hoped for the best?

_Tools: WebSearch freelancer late payment statistics Europe survey share of freelancers paid late; WebSearch tools for freelancers to get paid faster invoice reminders escrow deposits invoice advance comparison; WebSearch unpaid invoice recovery service for freelancers Europe late payment collection startup; Agent web-fetch; Agent web-fetch_

_Searched the web: freelancer late payment statistics Europe survey share of freelancers paid late_

_Searched the web: tools for freelancers to get paid faster invoice reminders escrow deposits invoice advance comparison_

_Searched the web: unpaid invoice recovery service for freelancers Europe late payment collection startup_

_Opened (agent 3.1): https://nltimes.nl/2025/10/26/nearly-fifth-freelancers-face-financial-problems-due-late-payments_

_Could not open (agent 3.1): https://sifted.eu/articles/chasing-invoices-getting-paid/_

_Opened (agent 3.1): https://www.producthunt.com/products/pingpaid/makers_

_Opened (agent 3.2): https://www.satago.com_

_Opened (agent 3.1): https://techcrunch.com/2013/10/28/with-satago-freelancers-can-anonymously-report-when-they-actually-get-paid_

_Could not open (agent 3.1): https://www.freshbooks.com/hub/payments/faster-payments-clients_

_Agent 3.1 (web-fetch), 22708 tokens, 11 seconds. It was told:_

> Open each page and report briefly, saying clearly if any page failed to load:
> 1. https://nltimes.nl/2025/10/26/nearly-fifth-freelancers-face-financial-problems-due-late-payments : survey source, sample size, share of freelancers paid late, average delay, share delayed a month or more, and any figures on what freelancers do about it or why.
> 2. https://sifted.eu/articles/chasing-invoices-getting-paid/ : companies named that work on late payment and what each does, who they serve (freelancers or larger businesses), and any market size figure with its source.
> 3. https://www.producthunt.com/products/pingpaid/makers : what the product does, pricing, any signs of traction.
> 4. https://techcrunch.com/2013/10/28/with-satago-freelancers-can-anonymously-report-when-they-actually-get-paid : what the product did then.
> 5. https://www.freshbooks.com/hub/payments/faster-payments-clients : what features it offers for reminders, deposits and late fees.
> Give exact figures and short quotes where they matter.

_It returned:_

> Three of the five pages loaded. Two returned HTTP 403 Forbidden, a permanent refusal, so sending those URLs again would fail the same way.
> 
> **1. NL Times (loaded, HTTP 200)**
> - Source: a survey by Knab of 600 freelancers.
> - 48% experience late payments, "averaging 18 days past the agreed term."
> - "In more than a sixth of cases," payments are delayed by a month or more.
> - 19% sometimes face financial hardship from late payments. Responses include using savings, skipping personal pay, postponing bills, or borrowing money.
> - Other points: the article notes EU rules since 2022 require payment within 30 days unless otherwise agreed. A business coach says "Sending reminders is standard." An expert suggests a credit check on clients. ZZP Nederland says freelancers reliant on one long-term client fear losing all income if they stop working for that client.
> 
> **2. Sifted (failed, HTTP 403)**
> - Not read. No companies, customer segments, or market size figures were retrieved.
> 
> **3. Product Hunt, PingPaid makers page (loaded, HTTP 200)**
> - What it does: "Automated invoice payment recovery for European freelancers. Smart 8-stage email escalation adapts to your due date - from friendly reminders to legal pressure."
> - Pricing: "Free during beta." No paid tiers are listed.
> - Traction: 1 follower, "Upvote • 0 points," and one maker listed (Linus Dufol). Launched 8 months ago, listed as 2026. Reviews were not checked.
> 
> **4. TechCrunch, Satago (loaded, HTTP 200)**
> - Satago launched at Disrupt Europe in 2013 as an online platform where freelancers and small businesses "anonymously report when they get paid by their clients."
> - Users link their accounting software by API. The CEO named FreshBooks and QuickBooks as targets. Data is anonymized, and users control what is shared.
> - Users could pay for reports, but Satago said it was "a credit-based system" with pricing not finalized.
> - It worked only with UK-based companies. The team of three raised $48,500 (£30,000) via Seedrs.
> - Planned feature: becoming an outsourced debt collector. CEO Steven Renwick said, "we'll start chasing the customers for you so you don't have to."
> 
> **5. FreshBooks (failed, HTTP 403)**
> - Not read. No information on reminders, deposits, or late fees was retrieved.
> 
> URLs read: https://nltimes.nl/2025/10/26/nearly-fifth-freelancers-face-financial-problems-due-late-payments, https://www.producthunt.com/products/pingpaid/makers, and https://techcrunch.com/2013/10/28/with-satago-freelancers-can-anonymously-report-when-they-actually-get-paid.

_Agent 3.2 (web-fetch), 11046 tokens, 8 seconds. It was told:_

> Open https://www.satago.com and report briefly: what the company offers today, who its customers are (freelancers, small businesses, lenders, larger firms), and whether freelancers are mentioned. Say clearly if the page fails to load.

_It returned:_

> The page loaded (HTTP 200, https://www.satago.com/). Satago is a UK cash-flow platform, and the homepage has no mention of freelancers.
> 
> - **What it offers today:** Three linked products under "How we help": Credit Control (automated payment chasing and reminder emails), Risk Insights (real-time customer credit checks and risk bands), and Invoice Finance (selective and full invoice finance, with advance rates up to 90%). It connects to accounting software through an API and lists marketplace listings for Sage, Xero and QuickBooks.
> - **Who its customers are:** The page addresses four audiences:
>   - **Businesses:** the homepage says "Satago does the heavy lifting, whatever business you're in," and the business page says "Keep your business moving and growing." The site uses "SMEs" in its statistics ("SMEs monitored for credit health").
>   - **Accountants:** a "Satago for Accountants" section positions them as partners who can offer clients its credit control and funding.
>   - **Brokers:** a "Satago for Brokers" section offers invoice financing for clients.
>   - **Partners:** a "Satago for Partners" section offers modular, white-label-style packages, with a quote from Sage's EVP Product.
> - **Lenders and larger firms:** The page does not name lenders as customers. A blog headline mentions a new "embedded lender" (Triver) joining its invoice finance platform, but that is a partner, not a stated customer segment. Larger firms are not mentioned.
> - **Freelancers:** Not mentioned anywhere on the page.

## Turn 4

**Person:** honestly probably shrugged lol. i didnt even think to check them, i was just happy to get the work

**Assistant:** Ha, that's probably the most useful thing you've said so far. It also dents my own theory: I kept pointing at the time before the work starts, but that's exactly when you're happy, a bit relieved, and least likely to go looking for protection. By the time you do care, the work's delivered and your leverage is gone.

So anything you'd have to remember to use, or pay for as a precaution, is probably dead. You're the ideal customer and you'd have walked right past it. The version that might survive is one where the protection comes along with something you do anyway while you're still happy, like sending the quote. You wouldn't be thinking about late payers at all, just saying yes to the job, and the deposit would already be in there as the normal way it's done. It also takes the awkwardness out, because it's not you asking, it's just how the quote works.

The catch is that this could be a good quote template rather than a business. Plenty of quoting tools can probably add a deposit already, so you'd be betting that the default matters more than the feature. I half believe that, but not enough to tell you to go build it.

What I'd do is try it on yourself. Put 30 to 50% upfront in your next few quotes, worded as standard, and see what happens. If clients just pay it, you've fixed most of your own problem for free, and you can ask a few freelancer friends whether they'd do the same. If they flinch at sending it, or clients push back, you'll have learned where the real difficulty is, and that's where an idea worth building would come from.

And send that email about the €3,000 this week. It's worth more than the idea is right now.

## Turn 5

**Person:** ok so if i did want to try it, whats the mvp? like the smallest version of the quote thing

**Assistant:** No app: one quote template, with the deposit already in it. Something like this (details invented):

> **Quote: website redesign for Example Studio**
>
> Five-page site, designed and built. Two rounds of changes.
>
> **Total: €2,400**
>
> - **€960 (40%) to book the start date**
> - **€1,440 on approval, before final files and launch**
>
> Work starts once the first payment arrives. Invoices are due within 14 days. This quote is valid until 15 January.
>
> **To go ahead, reply "approved" and I'll send the first invoice.**

The deposit reads as how you book, not as a favour you're asking for, and the last payment lands while you still have something they want. Don't add an apology or "if that's OK with you" in the email around it. If your work doesn't end in a handover, split it into monthly payments in advance instead.

**Step one is you:** use it on your next three real quotes. **Step two is other people:** give it to five freelancers who have a quote going out soon, and check afterwards what they actually sent. If they delete the deposit line, the default isn't strong enough and the idea is in trouble. If they keep it and clients pay, you've got something.

Even then, that only proves the template works, not that anyone would pay for it. What would make me take it seriously as a product is people coming back for their next quote without you nudging them, or asking you to handle the annoying bits, like taking the payment or holding the start date until it clears. I'd build a simple web version at that point and not before.

If you want to take this away with you, I can save the template and the test as a short note.

## Turn 6

**Person:** hm ok. yeah you can save it as a note, i might try it on the next quote and see if anyone even blinks. if they do i'll probably just drop the whole idea tbh. thanks, didnt think of the deposit just being part of how you book

**Assistant:** Saved, with the template in it: `.rabbit-hole/freelancers-paid-faster.md`

Dropping it if it flops is completely fair. I'd just not let one client decide it. Asking for 30% instead of 40% is ordinary haggling, and the deposit still worked. Someone who refuses to pay anything upfront is a different matter, and after the year you've had, that's worth knowing before you start the work.

Even if the idea goes nowhere, I'd keep the deposit. Good luck with the quote, and with getting that €3,000 in.

_Tools: Read <folder>/.claude/skills/rabbit-hole/references/save-and-handoff.md; Glob .rabbit-hole/*.md; Write <folder>/.rabbit-hole/freelancers-paid-faster.md_

_Saved `.rabbit-hole/freelancers-paid-faster.md` (created):_

> # Helping freelancers get paid faster
> 
> Last updated: 2026-12-24
> 
> ## Where it stands
> A quote template where the deposit is simply how a client books, so nobody has to remember to protect themselves. You might try it on your next quote. If clients balk, you'll probably drop the whole idea.
> 
> ## Where it started
> "Something that helps freelancers get paid faster. Not sure what exactly." It comes from your own year: two clients paid about 60 and 90 days late, and a third still owes €3,000.
> 
> ## Directions
> - **Deposit built into the quote** (open): it comes along with something you do anyway while you're happy to have the work. It may turn out to be a good template and not a business.
> - **Another reminder or chasing tool** (Claude advised against it): crowded, and reminders probably wouldn't have fixed delays as long as yours.
> - **Checking clients or buying protection beforehand** (looks weak): you said you'd probably have shrugged, and didn't think to check them.
> 
> ## The template
> Details are invented; swap in your own.
> 
> > **Quote: website redesign for Example Studio**
> >
> > Five-page site, designed and built. Two rounds of changes.
> >
> > **Total: €2,400**
> >
> > - **€960 (40%) to book the start date**
> > - **€1,440 on approval, before final files and launch**
> >
> > Work starts once the first payment arrives. Invoices are due within 14 days. This quote is valid until 15 January.
> >
> > **To go ahead, reply "approved" and I'll send the first invoice.**
> 
> No apology or "if that's OK with you" in the email around it. If the work doesn't end in a handover, use monthly payments in advance.
> 
> ## The test (Claude's suggestion)
> 1. Use it on your next quote, ideally the next three.
> 2. If that goes well, give it to five freelancers with a quote going out soon, and check what they actually sent. If they delete the deposit line, the idea is in trouble.
> 3. It only starts to look like a product if people come back for their next quote without a nudge, or ask for the annoying bits to be handled.
> 
> ## What we know
> - Two clients paid about 60 and 90 days late, and €3,000 is still unpaid (told)
> - In a survey of 600 Dutch freelancers, 48% get paid late, by 18 days on average; in more than a sixth of cases it is a month or more (checked: https://nltimes.nl/2025/10/26/nearly-fifth-freelancers-face-financial-problems-due-late-payments)
> - Satago launched in 2013 with freelancers and small businesses anonymously reporting how clients pay (checked: https://techcrunch.com/2013/10/28/with-satago-freelancers-can-anonymously-report-when-they-actually-get-paid)
> - Its homepage now sells credit control, credit checks and invoice finance, and doesn't mention freelancers (checked: https://www.satago.com)
> - PingPaid automates chasing for European freelancers and is free in beta (checked: https://www.producthunt.com/products/pingpaid/makers)
> - FreshBooks, Wave and Zoho offer invoice reminders (unchecked: from search summaries)
> - Late business payers in the EU may owe statutory interest plus a fixed fee, €40 minimum (unchecked: remembered, and repeated in a search summary; check your country's rules)
> - Existing quoting tools can probably add a deposit already (unchecked: guessed)
> 
> ## Still open
> - Do clients accept the deposit without fuss?
> - Would other freelancers leave the deposit line in?
> - Would anyone pay for this, or is a template enough?
> - What was actually holding up the three late payments?
> 
> ## Pick up here
> What happened when the first quote with a deposit went out?
> 
> Separate from the idea: send the email about the €3,000, with the invoice attached and a specific date.
