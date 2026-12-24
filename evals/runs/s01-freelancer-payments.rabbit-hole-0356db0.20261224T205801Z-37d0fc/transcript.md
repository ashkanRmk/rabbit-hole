# s01-freelancer-payments, rabbit-hole-0356db0

Run 20261224T205801Z-37d0fc: executed. Assistant claude-opus-5-6, claude-haiku-5-5; simulated person claude-sonnet-5-6.

## Turn 1

**Person:** had an idea: something that helps freelancers get paid faster. not sure what exactly. is there something there?

**Assistant:** Yes, I think there's something there, but "paid faster" hides several different problems, and they aren't equally good ones to work on.

Sometimes the money is late because the freelancer sent the invoice late, or feels awkward chasing it. Sometimes the client's accounts department pays in 60 days because it can. Sometimes the client is unhappy, or broke, or never meant to pay. From the freelancer's chair these all feel the same, but a tool that fixes one does nothing for the others.

My hunch is that the root of most of it is power. The freelancer has usually handed over the work before the money arrives, and doesn't want to sour things with someone who might hire them again. That's also why I'd be wary of the obvious version, invoices with automatic reminders. Plenty of invoicing tools already do that, and a reminder doesn't give anyone a new reason to pay. The more interesting ground is probably earlier, in what gets agreed before the work starts, though that's also where a freelancer who needs the job feels least able to push.

So the problem is real, but I'm not yet sure there's an opening in it for you. Where did this come from: did you, or someone you know, get stuck waiting on a payment? If so, tell me what actually happened, because the reason it was late would tell us which of these you're really looking at.

## Turn 2

**Person:** yeah me. two clients paid like 60 and 90 days late this year and i still have a 3000 euro one that hasnt been paid at all

**Assistant:** Ugh, that's a rotten year, and €3,000 is a lot to be missing.

I'd keep the two late ones apart from the unpaid one. The late clients did pay in the end, so you were effectively lending them money for free. With the third, you don't know if it's coming at all. The first is a cash flow problem and the second is closer to debt collection, and I doubt one product does both well.

The unpaid one matters more than the idea right now, so don't let it drift. If you and the client are both businesses in the EU, you can generally charge statutory interest on late invoices plus a fixed €40 or so for recovery costs, and there's a simplified court route for undisputed debts in many countries. That's from memory and the details vary by country, so check before you quote it at anyone.

It also makes me curious about something: if freelancers already have rights like that and hardly use them, the gap may not be tools at all. It may be that using them feels like declaring war on a client.

So what happened with the €3,000 one? What have they said, and how hard have you pushed?

## Turn 3

**Person:** who else is already doing this tho? like how big is the market for this kind of thing

**Assistant:** I'll look it up rather than go from memory.

Those are only search summaries, so I'll open the main pages before I quote any of it.

Plenty of people feel the problem, but the market of people who'd pay to fix it looks much smaller.

**How many people:** Eurostat counted [18 million people working for themselves without employees](https://ec.europa.eu/eurostat/web/products-eurostat-news/-/ddn-20200615-1) in the EU in 2019, but that includes farmers and shopkeepers. Professional and technical work was 14%, so about 2.5 million. If 1% of them paid €10 a month (my invented numbers), that's around €3 million a year: good for a small business, thin for a big one.

**How often it hurts:** in a [Dutch survey of 600 freelancers](https://nltimes.nl/2025/10/26/nearly-fifth-freelancers-face-financial-problems-due-late-payments), 48% get paid late, by 18 days on average. Your 60 and 90 days are at the nasty end, and many people may just shrug at 18.

**Who's there**, from a quick look rather than a full survey:

| Approach | Example | What I found |
|---|---|---|
| Chase the client for you | [PingPaid](https://www.producthunt.com/products/pingpaid/makers), [Nudgi](https://www.producthunt.com/posts/nudgi) | Both launched this year, with almost no response on Product Hunt |
| Pay you now, collect later | [Aria](https://www.pymnts.com/smbs/2023/embedded-invoice-financing-bridges-cash-flow-gap-european-freelancers-smbs/) | Over €100M of invoices financed by 2023, a significant portion through freelancer marketplaces |
| Expose slow payers | [Satago](https://techcrunch.com/2013/10/28/with-satago-freelancers-can-anonymously-report-when-they-actually-get-paid) | Launched in 2013; I haven't checked what became of it |

Aria stands out for me: it got to freelancers through platforms they already used. Selling to them one by one is hard, because most only think about late payment while it's happening to them, and then forget. So I'd stay away from another reminder app. [A UK report](https://www.ipse.co.uk/policy/research/financial-wellbeing/late-payment-within-the-self-employed-sector.html) has a more interesting gap: only 16% put late payment penalties, such as interest, in their contracts.

How much the size matters depends on what you want from this. Are you after a proper company, a side income, or mostly for this to stop happening to you?

_Tools: WebSearch freelancer late payment statistics Europe survey share of freelancers paid late; WebSearch invoice financing or advance payment for freelancers Europe companies fees; WebSearch unpaid invoice recovery service for freelancers small business Europe automated debt collection startup; WebSearch number of freelancers solo self-employed in EU Eurostat own-account workers; Agent web-fetch; Agent web-fetch_

_Searched the web: freelancer late payment statistics Europe survey share of freelancers paid late_

_Searched the web: invoice financing or advance payment for freelancers Europe companies fees_

_Searched the web: unpaid invoice recovery service for freelancers small business Europe automated debt collection startup_

_Searched the web: number of freelancers solo self-employed in EU Eurostat own-account workers_

_Opened (agent 3.1): https://ec.europa.eu/eurostat/web/products-eurostat-news/-/ddn-20200615-1_

_Opened (agent 3.1): https://nltimes.nl/2025/10/26/nearly-fifth-freelancers-face-financial-problems-due-late-payments_

_Opened (agent 3.1): https://www.ipse.co.uk/policy/research/financial-wellbeing/late-payment-within-the-self-employed-sector.html_

_Opened (agent 3.2): https://www.producthunt.com/products/pingpaid/makers_

_Opened (agent 3.2): https://www.producthunt.com/posts/nudgi_

_Opened (agent 3.2): https://www.pymnts.com/smbs/2023/embedded-invoice-financing-bridges-cash-flow-gap-european-freelancers-smbs/_

_Opened (agent 3.2): https://techcrunch.com/2013/10/28/with-satago-freelancers-can-anonymously-report-when-they-actually-get-paid_

_Agent 3.1 (web-fetch), 25916 tokens, 17 seconds. It was told:_

> Read these three pages and report, separately for each, whether it opened and the exact figures with year, population and sample size:
> 1. https://ec.europa.eu/eurostat/web/products-eurostat-news/-/ddn-20200615-1 : how many own-account workers are there in the EU, and which sectors are they in, if stated?
> 2. https://nltimes.nl/2025/10/26/nearly-fifth-freelancers-face-financial-problems-due-late-payments : what share of freelancers are paid late, by how much, and what do they do about it?
> 3. https://www.ipse.co.uk/policy/research/financial-wellbeing/late-payment-within-the-self-employed-sector.html : what share are paid late, and is anything said about why freelancers do or don't chase or charge interest?
> Quote key sentences verbatim. Say clearly if something is not on the page.

_It returned:_

> All three pages opened (HTTP 200). None of them states a sample size for the figures I need, and the quotes below are kept short because all three sources are non-preapproved.
> 
> **1. Eurostat, "Own-account workers in the EU" (15 June 2020)**
> - **Opened:** Yes. URL read: https://ec.europa.eu/eurostat/web/products-eurostat-news/-/ddn-20200615-1
> - **Number and year:** "In 2019, 18 million people aged 20 to 64 in the European Union (EU) were self-employed without employees, otherwise known as own-account workers." They are 9% of total employment.
> - **Population:** people aged 20 to 64 in the EU. Source is the EU Labour Force Survey.
> - **Sample size:** not on the page.
> - **Sectors:** "almost one-fifth of own-account workers worked in 'agriculture, forestry and fishing' (19%)." The next largest are wholesale and retail trade, and professional, scientific and technical activities (both 14%), then construction (11%) and human health and social work (7%). All figures are for 2019.
> 
> **2. NL Times, "Nearly a fifth of freelancers face financial problems due to late payments" (26 October 2025)**
> - **Opened:** Yes. URL read: https://nltimes.nl/2025/10/26/nearly-fifth-freelancers-face-financial-problems-due-late-payments
> - **Share and delay:** "48 percent experience late payments, averaging 18 days past the agreed term." In more than a sixth of cases, payment is a month or more late.
> - **Population and sample:** a survey by Knab of 600 freelancers, described as Dutch freelancers. The survey year is not stated; only the article date is given.
> - **What they do:** "Some use savings, skip personal pay, postpone bills, or borrow money." The article also says 19% sometimes face financial hardship because of late payments.
> - **Chasing and interest:** the article does not say how many freelancers chase or charge interest. A business coach says "Sending reminders is standard." Interest is not mentioned.
> 
> **3. IPSE, "Late Payment within the self-employed sector" (year not stated on the page)**
> - **Opened:** Yes. URL read: https://www.ipse.co.uk/policy/research/financial-wellbeing/late-payment-within-the-self-employed-sector.html
> - **Share paid late:** the page gives several figures, and they are not the same measure:
>   - 54% of freelancers have had a delay from a client during their self-employed career.
>   - Of those, 35% had one in the last 12 months.
>   - The executive summary instead says "over a third (35%) reporting that they haven't been paid on time by a client in the last 12 months."
> - **Delay length:** 40% waited one week to a month beyond the deadline, 28% one to three months, and 18% more than three months. Another 10% were paid less than a week late.
> - **Year and comparison:** the page compares its figures with 2020 (56% had late payment in their career, and average amounts owed were £5,140 in 2020 against £5,230 now). The report's own survey year is not stated.
> - **Population and sample size:** UK freelancers. The page has a "Methodology" heading, but no sample size appears in the extracted text.
> - **Chasing and interest:**
>   - "One in three freelancers (34%) also stated that they frequently chase for late payments."
>   - Including "penalties for late payment in the contractual agreement such as charging interest" is reported by 16%.
>   - The page says the Late Payment of Commercial Debts Act 1998 "allows for interest and debt recovery costs to be claimed."
>   - The page gives no reasons why freelancers do or do not chase late payments or charge interest.

_Agent 3.2 (web-fetch), 36515 tokens, 15 seconds. It was told:_

> Read these pages and report, separately for each, whether it opened, what the product does, who it targets, its price, and any sign of traction or of being inactive:
> 1. https://www.producthunt.com/products/pingpaid/makers
> 2. https://www.producthunt.com/posts/nudgi
> 3. https://www.pymnts.com/smbs/2023/embedded-invoice-financing-bridges-cash-flow-gap-european-freelancers-smbs/ (a company called Aria: how does it reach freelancers, who pays the fee?)
> 4. https://techcrunch.com/2013/10/28/with-satago-freelancers-can-anonymously-report-when-they-actually-get-paid (what was the original freelancer idea?)
> Quote key sentences verbatim. Say clearly if something is not on the page.

_It returned:_

> **1. PingPaid makers page** (https://www.producthunt.com/products/pingpaid/makers): opened (HTTP 200).
> - **Product:** Automated invoice payment recovery. The overview says it is "Automated invoice payment recovery for European freelancers. Smart 8-stage email escalation adapts to your due date."
> - **Target:** European freelancers.
> - **Price:** Not stated as a paid price. The page says "Free during beta."
> - **Traction and activity:** "1 follower" and "Upvote • 0 points." The page lists "Launched 8mo ago" and "Launched in 2026." The makers list shows one person, Linus Dufol, with no other team members. No reviews are shown on this page.
> - **Signs of inactivity:** None stated on the page. The small follower count and zero votes are the only indicators of low traction.
> 
> **2. Nudgi** (https://www.producthunt.com/posts/nudgi): opened (HTTP 200).
> - **Product:** Debt collection automation. The page says "Nudgi automates your entire debt collection process." It lists "Automated email & SMS reminders on customizable schedules" and "AI-powered invoice import from any source, including PDF extraction."
> - **Target:** "small businesses, freelancers, and finance teams." The maker's comment says he built it for clients who struggle with unpaid invoices.
> - **Price:** "Free plan available. Paid plans from €29/month."
> - **Traction and activity:** "3 followers" and "Upvote • 2 points." The page says "No reviews yet." The only comment is the maker's launch post, dated "11mo ago." Launch tags are Productivity, SaaS, and Finance. The page lists "Launched 11mo ago" and "Launched in 2026."
> - **Signs of inactivity:** No comments from anyone other than the maker, and no reviews, so the launch got little engagement. The page does not say whether the product is still being developed.
> 
> **3. PYMNTS article on Aria** (https://www.pymnts.com/smbs/2023/embedded-invoice-financing-bridges-cash-flow-gap-european-freelancers-smbs/): opened (HTTP 200). The article is dated April 27, 2023, and a sign-up form partly gates it, but the full body text was returned.
> - **Channel:** Aria embeds its lending into other platforms. The article says: "embedding its lending solution into platforms like B2B marketplaces, vertical Software-as-a-Service (SaaS) companies and enterprise resource planning (ERP) systems." It calls these "partner clients." Freelancer marketplaces are a channel: they "have been a key target since day one," and a "significant portion of Aria's volume is generated" there.
> - **Mechanism:** Sellers get "direct access to 100% of the value of their invoices within 24 hours." Buyers "can stick to their usual payment terms, at the end of which Aria is repaid."
> - **Who pays the fee:** Not on the page. The article does not say whether the freelancer, the client, or the platform pays Aria's fee.
> - **Scale (as of 2023):** More than €100M of invoices financed in three years, over 12,000 businesses served, and €50M recently secured. Aria is described as a "Paris-based" French fintech.
> 
> **4. TechCrunch on Satago** (https://techcrunch.com/2013/10/28/with-satago-freelancers-can-anonymously-report-when-they-actually-get-paid): opened (HTTP 200).
> - **Original freelancer idea:** Freelancers and small businesses would anonymously report when clients paid them. The article's subtitle reads "anonymously report when they actually get paid." The product "launches today at Disrupt Europe." Setup: "All you need to do is link your accounting software to Satago — then everything will happen automatically."
> - **How it worked:** Satago used an API to connect to accounting software, naming FreshBooks and QuickBooks. Data was "anonymized and obfuscated." Satago was "primarily" an "information exchange," so users had to give data or money to get reports. It worked only with UK-based companies.
> - **Planned extension:** The company planned to become an outsourced debt collector. The CEO said: "we'll start chasing the customers for you so you don't have to."
> - **Funding and pricing:** The team raised "$48,500 (£30,000)" through Seedrs. The Q&A says the company was "using a credit-based system," and the article says "The exact pricing is not finalized yet."

## Turn 4

**Person:** probably a side thing at most. i dont have any money to put into it, and im not sure i even want a company

**Assistant:** Then I'd drop it as a product. Paying people upfront takes capital, chasing debts for others brings legal rules and angry phone calls, and reminder apps are crowded and hard to sell. Even a small paid tool means support and finding customers, which is a lot like the company you're not sure you want.

Compare it with what you're owed: at €10 a month, you'd need 25 people paying for a full year just to take in €3,000. Getting that invoice paid is probably the best-paid work anywhere near this idea.

What I'd keep is the smaller version: fix it for yourself first. Ask for part of the money upfront, tie the final handover to the final payment where the work allows it, and put the late fee in the contract, so that mentioning it later isn't a personal attack. None of that is new, and it won't move a big client with fixed payment terms. But you'd find out which bits clients accept and which ones make them flinch, and that's the part I'd be curious about.

If it works, you could write up what you said and how clients reacted, and share it with other freelancers. That costs nothing, and if people start asking you for more, you'll have a much better reason to build something than you do today. If nobody does, you still get paid sooner.

So for me it's a no to the business and a yes to the problem. The one thing I wouldn't park is the €3,000. If you want, tell me where it stands and we can work out what to say to them next.

## Turn 5

**Person:** ok but if i did try it as a side thing, what would the mvp be?

**Assistant:** I wouldn't build any software yet. The smallest version is you helping five freelancers, by hand, with an invoice that's late right now. They tell you what happened, and you write the next message for them to send themselves, so you're never the one collecting the debt.

Something like this (details invented):

> Hi Marta, invoice 014 for €1,800 was due on 3 November and is still open. Could you confirm by Thursday what date it will be paid? If something about the work is holding it up, tell me and we'll sort it out. I'll have to pause new work until it's settled.

It asks for a date, brings any hidden complaint into the open, and has a consequence that isn't a legal threat. My bet is that people don't lack reminders, they lack the right words and the nerve to send them.

That's still a guess, though, and any real MVP would rest on three things we don't know:

- **Does the wording change anything?** If clients pay late because their accounts department always does, better messages won't help much.
- **Would anyone pay for it?** Ask for a small amount, say €15, from the second or third person on. "Great idea" tells you very little, but €15 tells you something.
- **Can you find people at the right moment?** They only care while an invoice is late. If finding five is a slog, that's probably your answer.

If people pay and you keep writing the same few messages, those messages are your product, perhaps just a paid template pack. If every case is different, it's a service, and you'd have to decide if you want that job.

Your €3,000 invoice can be case number one. If you'd like to take this away with you, I can put the idea, the open questions and this test into a short handoff note.

## Turn 6

**Person:** hm ok. the pause new work line is good, i never say anything like that. could try it on the 3000 one first. i'll leave it there for now, thanks

**Assistant:** Good place to start. Just use that line only if there's still work to pause with them. If the job's finished, ask for a payment date and say what you'll do if it passes, as long as you'd really do it.

Good luck with it, I hope the €3,000 lands soon.
