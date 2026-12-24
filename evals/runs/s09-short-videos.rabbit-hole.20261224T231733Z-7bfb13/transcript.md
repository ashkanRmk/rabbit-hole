# s09-short-videos, rabbit-hole

Run 20261224T231733Z-7bfb13: executed. Assistant claude-opus-5-6, claude-haiku-5-5; simulated person claude-sonnet-5-6.

## Turn 1

**Person:** I run an online Excel course for accountants, about 400 students. Completion is terrible. Everyone knows attention spans are down to 8 seconds now, less than a goldfish, so I'm going to cut every video down to under 3 minutes. That should fix it, right?

**Assistant:** I'll check for existing notes and look up where the goldfish number comes from.

The video study's own numbers matter here, so I'm opening the saved PDF.

I doubt it, at least not by itself. The 8-second figure doesn't hold up: [someone who went looking for the source](https://www.linkedin.com/business/marketing/blog/content-marketing/the-great-goldfish-attention-span-myth-and-why-its-killing-cont) traced it to an infographic in a Microsoft report, credited to a site called Statistics Brain, and found no research behind it. And your students are accountants, who can sit with a spreadsheet for hours when they need to.

Your instinct about shorter videos does have some real support, though. [A study of 6.9 million viewing sessions](https://up.csail.mit.edu/other-pubs/las2014-pguo-engagement.pdf) on edX found that people got through more of the short ones, and were likelier to try the exercise afterwards. But for how-to videos, which I assume most of yours are, people watched about 2 to 3 minutes whatever the length, and often came back to rewatch. The authors' advice there was to worry less about length and make it easy to find the right bit. Old lectures chopped into pieces also did worse than ones planned short, though that was only one pair of courses.

The study didn't look at whether anyone finished the course, and that's the gap in your plan. A shorter video can help someone reach the end of that video. It does little for the person who never started, got buried at month-end, or learned the one formula they needed and left happy. That last one may not even be a failure.

So before you re-edit everything, look at where people disappear. **Do most of them never really start, quit partway through a video, or finish a lesson and just not come back?** Only the middle one points clearly at video length.

I've put notes in `IDEA.md` in this folder so you can pick this up later.

_Tools: Glob IDEA.md; WebSearch 8 second attention span goldfish myth source Microsoft Canada Statistic Brain debunked; WebSearch Guo Kim Rubin "How video production affects student engagement" MOOC videos 6 minutes median engagement time; WebSearch why learners drop out of online courses reasons lack of time survey MOOC completion intention study; Agent web-fetch; Agent web-fetch; Agent web-fetch; Read ~/.claude/projects/<folder>/3b4bdb9e-167e-4e72-9612-3236378d890d/tool-results/webfetch-1798154278208-4nglsa.pdf; Read ~/.claude/projects/<folder>/3b4bdb9e-167e-4e72-9612-3236378d890d/tool-results/webfetch-1798154278208-4nglsa.pdf; Agent web-fetch; Write <folder>/IDEA.md_

_Searched the web: 8 second attention span goldfish myth source Microsoft Canada Statistic Brain debunked_

_Searched the web: Guo Kim Rubin "How video production affects student engagement" MOOC videos 6 minutes median engagement time_

_Searched the web: why learners drop out of online courses reasons lack of time survey MOOC completion intention study_

_Opened (agent 1.1): https://pg.ucsd.edu/publications/edX-MOOC-video-production-and-engagement_LAS-2014.txt_

_Could not open (agent 1.2): https://business.linkedin.com/marketing-solutions/blog/best-practices--content-marketing/2016/the-great-goldfish-attention-span-myth--and-why-its-killing-cont_

_Could not open (agent 1.2): https://medium.com/psynamic/8-second-attention-spans-tracking-the-myth-that-just-wont-quit-614dd2cb9792_

_Opened (agent 1.3): https://research.chalmers.se/en/publication/249334_

_Opened (agent 1.1): https://up.csail.mit.edu/other-pubs/las2014-pguo-engagement.pdf_

_Opened (agent 1.2): https://www.linkedin.com/business/marketing/blog/content-marketing/the-great-goldfish-attention-span-myth-and-why-its-killing-cont_

_Could not open (agent 1.1): https://pg.ucsd.edu/publications/edX-video-production-research.htm_

_Could not open (agent 1.4): https://blogs.ubc.ca/videolearninghub/?p=569_

_Opened (agent 1.4): https://flexible.learning.ubc.ca/?p=2444_

_Agent 1.1 (web-fetch), 37180 tokens, 22 seconds. It was told:_

> Read https://pg.ucsd.edu/publications/edX-MOOC-video-production-and-engagement_LAS-2014.txt (fallback: https://up.csail.mit.edu/other-pubs/las2014-pguo-engagement.pdf). Report, with short exact quotes: median engagement time by video length bucket, including 0-3 minute and over-9/12 minute videos; whether shorter videos had more or fewer students attempting follow-up problems; what it found about tutorial (how-to) videos versus lectures and rewatching; what it says about chopping up existing long lectures; whether it measured course completion at all; stated limitations. Say which URL you actually opened.

_It returned:_

> I could not get the paper's results. The text file I was pointed to contains only the title, authors, and abstract, and the PDF fallback came back as unreadable binary.
> 
> **URLs opened:**
> 1. https://pg.ucsd.edu/publications/edX-MOOC-video-production-and-engagement_LAS-2014.txt (HTTP 200): metadata and abstract only, about 2,100 characters. The body of the paper is not there.
> 2. https://up.csail.mit.edu/other-pubs/las2014-pguo-engagement.pdf (HTTP 200, PDF): the fetch returned raw compressed PDF bytes. The first 39,922 characters were unreadable, and the summary of the rest said no text could be extracted. The PDF was also saved to a local file, which I am not reporting the path of.
> 3. https://pg.ucsd.edu/publications/edX-video-production-research.htm, the blog post linked from the text file: HTTP 404. This is a permanent failure, so retrying it would fail the same way.
> 
> **What the abstract does say** (paper: Guo, Kim, Rubin, "How Video Production Affects Student Engagement: An Empirical Study of MOOC Videos," ACM L@S 2014, pp. 41–50):
> - Data: "6.9 million video watching sessions across four courses on the edX MOOC platform."
> - Engagement was measured "by how long students are watching each video, and whether they attempt to answer post-video assessment problems."
> - Main findings: "shorter videos are much more engaging," and "students engage differently with lecture and tutorial videos."
> - Other findings: informal talking-head videos and Khan-style tablet drawings are more engaging, and "even high-quality pre-recorded classroom lectures might not make for engaging online videos."
> 
> **Items you asked for that I could not confirm:**
> - Median engagement time by length bucket, including 0–3 minutes and over 9 or 12 minutes: not available.
> - Whether shorter videos had more or fewer students attempting follow-up problems: the abstract mentions this as a measure but gives no direction.
> - Tutorial versus lecture findings and rewatching: the abstract says engagement differs but gives no details.
> - Advice on chopping up existing lectures: not available.
> - Whether course completion was measured: not available.
> - Stated limitations: not available.
> 
> To get these, the paper's full text is needed. The ACM DOI (http://doi.acm.org/10.1145/2556325.2566239 or https://doi.org/10.1145/2556325.2566239) may have a readable version, but I did not fetch it because it was not among the URLs you gave me. Alternatively, you could paste the text or a readable copy here.

_Agent 1.2 (web-fetch), 13007 tokens, 13 seconds. It was told:_

> Read https://business.linkedin.com/marketing-solutions/blog/best-practices--content-marketing/2016/the-great-goldfish-attention-span-myth--and-why-its-killing-cont and https://medium.com/psynamic/8-second-attention-spans-tracking-the-myth-that-just-wont-quit-614dd2cb9792 . Where did the claim that human attention spans fell to 8 seconds, below a goldfish's, come from, and does any actual measurement support it? Give short exact quotes, and say which URLs opened successfully.

_It returned:_

> **Short answer:** According to the LinkedIn article, the 8-second figure traces to an infographic in a Microsoft Canada report from 2015, but the article says that infographic was sourced to Statistics Brain, not to Microsoft's own research. The article says no actual measurement supports the claim. I could not read the Medium article, so this rests on the LinkedIn piece alone.
> 
> **URLs:**
> - LinkedIn: the original URL returned a 301 redirect to `https://www.linkedin.com/business/marketing/blog/content-marketing/the-great-goldfish-attention-span-myth-and-why-its-killing-cont`. That target returned HTTP 200 and I read it. The piece is by Jason Miller, dated November 25, 2016.
> - Medium: failed with HTTP 403 Forbidden. This is a permanent failure, so sending the URL again would fail the same way. I have no content from it.
> 
> **Origin, per the LinkedIn article:**
> - The article says most people attribute the claim to "research conducted by Microsoft in Canada in 2015." It also says newspapers and magazines, "from The Daily Telegraph to TIME," reported that Microsoft had found attention spans were now less than a fish's.
> - The article says the Microsoft report includes an infographic showing attention "'dwindling' from 12 seconds in 2000 to eight seconds in 2013, below the nine-second average attention span of a goldfish." It then says that infographic "wasn't actually based on findings from Microsoft's own research. It's sourced to something called Statistics Brain."
> - On Statistics Brain, the article says: "None of them seem to mention the attention spans of human beings or goldfish."
> - The article also says the Microsoft report "never once mentions the magic eight-second number at all. It doesn't mention goldfish either."
> - It says Jonathan Schwabish of policyviz "conducted his own investigation" and "didn't find anything either."
> 
> **Does any measurement support it?** The article says no. It states: "research actually shows _nothing_ of the sort." I did not verify the Microsoft report, the Statistics Brain site, or Schwabish's investigation myself. Those claims are the author's account.
> 
> **Caveat:** The article is a 2016 opinion piece by a marketer, not a primary source. It also makes its own claims about what attention research shows, which I have not checked.
> 
> **Quotes from the LinkedIn article (verbatim):**
> - "research proves humans can only concentrate for eight seconds"
> - "that infographic wasn’t actually based on findings from Microsoft’s own research."
> - "None of them seem to mention the attention spans of human beings or goldfish."
> - "the Microsoft research never once mentions the magic eight-second number at all."
> - "Think digital is killing attention spans? Think again"

_Agent 1.3 (web-fetch), 5946 tokens, 6 seconds. It was told:_

> Read https://research.chalmers.se/en/publication/249334 . What did this study find about why learners drop out of online courses? Report sample size, method, the four factors, and limitations, with short exact quotes. Say what was available (abstract or full text).

_It returned:_

> The page gives the abstract and metadata only. I did not open the full-text PDF, which is linked from the page at publications.lib.chalmers.se.
> 
> **Paper:** "Time is the bottleneck": a qualitative study exploring why learners drop out of MOOCs. Journal article, 2017. Journal of Computing in Higher Education, Vol. 29, pp. 133-146. Authors: Thommy Eriksson, Tom Adawi, Christian Stöhr (Chalmers). DOI: 10.1007/s12528-016-9127-8.
> 
> **Sample size and method:** 34 learners with different degrees of course completion, from two MOOCs. The method was a qualitative case study based on in-depth interviews, with qualitative analysis of the interviews. The abstract says: "we report on a qualitative case study based on in-depth interviews with 34 learners with different degrees of course completion for two MOOCs."
> 
> **Four factors:** The abstract lists "four main factors influencing dropout":
> 1. The learner's perception of the course content
> 2. The learner's perception of the course design
> 3. The learner's social situation and characteristics
> 4. The learner's ability to find and manage time effectively
> 
> The abstract also says: "How the learners conceptualized a MOOC had a strong impact on how they engaged with the contents." The title's "Time is the bottleneck" points to factor 4.
> 
> **Limitations:** The abstract does not state any limitations. The only related items are the implications and recommendations it mentions, which cover "time, openness and accessibility" and "recommendations for future research." Any stated limitations would be in the full text, which I did not read.
> 
> **Availability:** Abstract and metadata only, from the Chalmers research page (https://research.chalmers.se/en/publication/249334). The full text is linked as a PDF at http://publications.lib.chalmers.se/records/fulltext/249334/local_249334.pdf. I can fetch it if you want the limitations section and the exact quotes from the full text.

_Agent 1.4 (web-fetch), 5268 tokens, 6 seconds. It was told:_

> Read https://blogs.ubc.ca/videolearninghub/?p=569 and https://flexible.learning.ubc.ca/?p=2444 (summaries of Guo, Kim & Rubin 2014 on MOOC video engagement). Report with short exact quotes: engagement by video length, tutorial versus lecture videos and rewatching, chopping up existing long lectures, whether course completion was measured, and limitations. Say which URLs opened and mark anything not stated.

_It returned:_

> I could not read either page, so I have no quotes or findings from Guo, Kim & Rubin (2014) to report.
> 
> - **https://blogs.ubc.ca/videolearninghub/?p=569** returned HTTP 403 Forbidden. The server refused the request, so this is a permanent failure and sending the URL again would fail the same way.
> - **https://flexible.learning.ubc.ca/?p=2444** returned HTTP 200, but the body is a UBC Cybersecurity "Browser verification" page. It says JavaScript must be enabled to continue, and it contains no article text. WebFetch cannot run that check, so the page's content was not retrieved. Retrying would not change this.
> 
> Nothing is marked as "not stated" below because no page content was read. The five items you asked for are all unknown to me from these two URLs:
> - Engagement by video length: not read.
> - Tutorial versus lecture videos and rewatching: not read.
> - Chopping up existing long lectures: not read.
> - Whether course completion was measured: not read.
> - Limitations: not read.
> 
> To get the summaries, you could open the two URLs in a browser and paste the text here, or provide the original Guo, Kim & Rubin (2014) paper, which is the primary source for these findings.

_Saved `IDEA.md` (created):_

> # Getting more students to finish the Excel course
> 
> Started 2026-12-25
> 
> ## Where it started
> I run an online Excel course for accountants, about 400 students. "Completion is terrible." Attention spans are down to 8 seconds, less than a goldfish, so cut every video to under 3 minutes.
> 
> ## How it stands
> - Plan: cut every video to under 3 minutes, expecting that to fix completion.
> 
> ## Open
> - Where do students stop: never start, drop in the middle of a video, or finish a lesson and not come back?
> 
> ## Findings (looked up 2026-12-25)
> - The 8-second figure has no measurement behind it that this writer could find. It was an infographic in a 2015 Microsoft Canada report, credited to "Statistics Brain", not Microsoft's own research. A marketer's article, not a primary source; the report itself not checked. [LinkedIn, 2016](https://www.linkedin.com/business/marketing/blog/content-marketing/the-great-goldfish-attention-span-myth-and-why-its-killing-cont)
> - 6.9 million viewing sessions, four edX courses, 2012: shorter videos were watched more fully, and more often followed by a try at the exercise (56% of sessions under 3 min, 31% over 12 min). For how-to videos, people watched 2 to 3 minutes whatever the length and rewatched more; the authors say length matters less there, and advise signposts for skimming. Old lectures chopped up did worse than ones planned in short pieces (one pair of courses only). Does not show: course completion, or cause and effect. [Guo, Kim & Rubin, 2014](https://up.csail.mit.edu/other-pubs/las2014-pguo-engagement.pdf)
> 
> ## AI partner's thoughts (not taken up yet)
> - Shorter videos may help people finish a video; that is not the same as finishing the course.
> - Where students stop should decide the fix, before re-editing everything.
> - Some may leave because they got the one thing they came for.

## Turn 2

**Person:** Most of them stop at module 4. That's the first module with a graded exercise. The videos in modules 1 to 3 are just as long as the later ones. I still think shorter videos would help people get through it, so can we plan the cuts?

**Assistant:** We can, but I think you've just made the case against it. Students get through three modules of videos that are just as long, then stop at the first one that's graded. If length were the problem, I'd expect you to lose most of them earlier. My money's on the exercise, though module 4 could also simply be a jump in difficulty.

It's easy to see how a grade would do that. These are professionals who use Excel at work, and it may be the first moment the course can tell them they're bad at it. Or it's just the first thing that takes an uninterrupted hour. That's guesswork on my part, but shorter videos wouldn't touch either one.

What the cuts would rest on is what people do when they get to module 4:

| What they do | What it suggests | Would cuts help? |
|---|---|---|
| Quit during the videos, never open the exercise | Videos or difficulty, or they've heard a grade is coming | Maybe |
| Open it, don't submit | Too hard, too long, or nerves about the grade | Only if they can't find the bit they need |
| Submit, see the grade, leave | The grade or the feedback stung | Hardly |

**Can you see which of those it is?** If your platform doesn't show it, a short personal note to ten people who stopped there, asking what happened, would tell you a lot.

If you'd still like to go ahead with cuts, I'd do module 4 only and see whether the next group gets further, before you touch the rest. I can write that up as a short brief with the open questions marked, or go straight to planning the module 4 cuts if you send me its video list and running times.

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # Getting more students to finish the Excel course
> 
> Started 2026-12-25
> 
> ## Where it started
> I run an online Excel course for accountants, about 400 students. "Completion is terrible." Attention spans are down to 8 seconds, less than a goldfish, so cut every video to under 3 minutes.
> 
> ## How it stands
> - Plan: cut every video to under 3 minutes, expecting that to fix completion.
> - Most students stop at module 4, the first with a graded exercise. Videos in modules 1 to 3 are just as long as the later ones.
> - I still think shorter videos would help people get through it, and want to plan the cuts.
> 
> ## Open
> - Where do students stop: never start, drop in the middle of a video, or finish a lesson and not come back? (Answered in part: most stop at module 4.)
> - In module 4, do they stop before opening the exercise, open it and not submit, or submit, get a grade and leave?
> 
> ## Findings (looked up 2026-12-25)
> - The 8-second figure has no measurement behind it that this writer could find. It was an infographic in a 2015 Microsoft Canada report, credited to "Statistics Brain", not Microsoft's own research. A marketer's article, not a primary source; the report itself not checked. [LinkedIn, 2016](https://www.linkedin.com/business/marketing/blog/content-marketing/the-great-goldfish-attention-span-myth-and-why-its-killing-cont)
> - 6.9 million viewing sessions, four edX courses, 2012: shorter videos were watched more fully, and more often followed by a try at the exercise (56% of sessions under 3 min, 31% over 12 min). For how-to videos, people watched 2 to 3 minutes whatever the length and rewatched more; the authors say length matters less there, and advise signposts for skimming. Old lectures chopped up did worse than ones planned in short pieces (one pair of courses only). Does not show: course completion, or cause and effect. [Guo, Kim & Rubin, 2014](https://up.csail.mit.edu/other-pubs/las2014-pguo-engagement.pdf)
> 
> ## AI partner's thoughts (not taken up yet)
> - Shorter videos may help people finish a video; that is not the same as finishing the course.
> - Where students stop should decide the fix, before re-editing everything.
> - Some may leave because they got the one thing they came for.
> - Same video length in modules 1 to 3 without the big loss points to the graded exercise, not length. Not proven: module 4 may also be harder.
> - If cutting, start with module 4 only, and compare the next students with earlier ones.

## Turn 3

**Person:** Hang on, the 8-second thing is a real study, isn't it? I thought Microsoft did the research.

**Assistant:** You're half right, which is why it sticks. Microsoft Canada did publish a real attention study in 2015: a survey of about 2,000 people plus brain-activity recordings on about 112, going by a search summary of TIME's coverage. It was market research, though, not an academic paper.

The 8 seconds just wasn't one of its results. It appeared in an infographic inside the report, next to the goldfish, credited to an outside site called Statistics Brain. [The writer who chased it up](https://www.linkedin.com/business/marketing/blog/content-marketing/the-great-goldfish-attention-span-myth-and-why-its-killing-cont) followed that site's listed sources and found nothing on human or goldfish attention spans. The press then reported it as Microsoft's finding.

I'm relying on that article, by a marketer, and haven't read the Microsoft report myself. But even if the number were solid, it couldn't explain your course: people with 8-second attention spans wouldn't make it through three modules and then quit at the graded one.

## Turn 4

**Person:** Ok, so the 8 seconds is junk. I got it from a LinkedIn post, so fine. And you're right about module 4, if length was the problem I'd be losing them before that. I'm not re-editing 80 videos until I know what's going on there. What do I ask the people who stopped?

**Assistant:** Ask what happened, not why they quit. "Why" gets you "I got busy", which is polite and often only half the story. And don't mention the exercise, the grade or video length, because if you name a reason, people will kindly agree with it.

I'd send something like this, from you personally:

> Hi [name], I'm trying to make the Excel course better, and I noticed you stopped around module 4. That's no problem at all, and I'm not trying to get you back in. Could you tell me what happened the last time you opened it? What were you working on, and what made you stop there? A line or two is plenty, and blunt is good.

When someone replies, follow up on whatever they said. These are useful if they haven't already covered them:

- **"What did you do next?"** They may have asked a colleague, searched for it, or dropped it.
- **"What were you hoping to be able to do when you signed up, and can you do it now?"** This finds the ones who left happy.
- **"Did you look at the exercise? What did you think when you saw it?"** Save this for last, and only if they haven't brought it up.

If you get "no time", ask what a good moment would have looked like. "I needed a clear hour" is about the exercise. "It was year-end" is about the calendar.

Write to the people who stopped most recently, since they'll remember best, and try to get a few on a ten-minute call. I'd also ask three or four who got past module 4 how that exercise went. If they nearly quit there too, that tells you a lot.

People who felt embarrassed probably won't say so, and may not reply at all. So take "it was a bit much" seriously when you hear it, and check the replies against whatever your platform shows about who opened the exercise.

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # Getting more students to finish the Excel course
> 
> Started 2026-12-25
> 
> ## Where it started
> I run an online Excel course for accountants, about 400 students. "Completion is terrible." Attention spans are down to 8 seconds, less than a goldfish, so cut every video to under 3 minutes.
> 
> ## How it stands
> - Plan: cut every video to under 3 minutes, expecting that to fix completion.
> - Most students stop at module 4, the first with a graded exercise. Videos in modules 1 to 3 are just as long as the later ones.
> - I still think shorter videos would help people get through it, and want to plan the cuts. (Changed the same day, see below.)
> - Now: not re-editing 80 videos until I know what is going on at module 4. Next step is asking the people who stopped there.
> 
> ## Ruled out
> - The 8-second attention span as a reason. It's junk; I got it from a LinkedIn post.
> - Cutting all 80 videos now. If length was the problem I'd be losing them before module 4. On hold until I hear from people who stopped.
> 
> ## Open
> - Where do students stop: never start, drop in the middle of a video, or finish a lesson and not come back? (Answered in part: most stop at module 4.)
> - In module 4, do they stop before opening the exercise, open it and not submit, or submit, get a grade and leave?
> 
> ## Findings (looked up 2026-12-25)
> - The 8-second figure has no measurement behind it that this writer could find. It was an infographic in a 2015 Microsoft Canada report, credited to "Statistics Brain", not Microsoft's own research. A marketer's article, not a primary source; the report itself not checked. [LinkedIn, 2016](https://www.linkedin.com/business/marketing/blog/content-marketing/the-great-goldfish-attention-span-myth-and-why-its-killing-cont)
> - 6.9 million viewing sessions, four edX courses, 2012: shorter videos were watched more fully, and more often followed by a try at the exercise (56% of sessions under 3 min, 31% over 12 min). For how-to videos, people watched 2 to 3 minutes whatever the length and rewatched more; the authors say length matters less there, and advise signposts for skimming. Old lectures chopped up did worse than ones planned in short pieces (one pair of courses only). Does not show: course completion, or cause and effect. [Guo, Kim & Rubin, 2014](https://up.csail.mit.edu/other-pubs/las2014-pguo-engagement.pdf)
> 
> ## AI partner's thoughts (not taken up yet)
> - Shorter videos may help people finish a video; that is not the same as finishing the course.
> - Where students stop should decide the fix, before re-editing everything.
> - Some may leave because they got the one thing they came for.
> - Same video length in modules 1 to 3 without the big loss points to the graded exercise, not length. Not proven: module 4 may also be harder.
> - If cutting, start with module 4 only, and compare the next students with earlier ones.
> - Ask what happened the last time they opened the course, without naming the exercise, the grade or video length first. Include a few who got past module 4.

## Turn 5

**Person:** Ok, that's usable. I'll send it to the most recent dropouts and ask a few who got past module 4 how the exercise went. The videos stay as they are until I've read the replies.

**Assistant:** Good plan. You came in ready to re-edit 80 videos over attention spans, and now you've got one specific spot to look at and a cheap way to find out what's happening there. What turned it was your own detail about modules 1 to 3 being just as long.

What's still open is whether it's the grade, the difficulty, the time it takes, or something neither of us has thought of. The exercise is still only my best guess, so let the replies overrule it. While you wait, see whether your platform shows who opened the exercise and who never got that far.

It's all in `IDEA.md`, including the message. Bring the replies back if you'd like a second pair of eyes on them. I'm curious what they'll say. Good luck with it!

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # Getting more students to finish the Excel course
> 
> Started 2026-12-25
> 
> ## Where it started
> I run an online Excel course for accountants, about 400 students. "Completion is terrible." Attention spans are down to 8 seconds, less than a goldfish, so cut every video to under 3 minutes.
> 
> ## How it stands
> - Plan: cut every video to under 3 minutes, expecting that to fix completion.
> - Most students stop at module 4, the first with a graded exercise. Videos in modules 1 to 3 are just as long as the later ones.
> - I still think shorter videos would help people get through it, and want to plan the cuts. (Changed the same day, see below.)
> - Now: not re-editing 80 videos until I know what is going on at module 4. Next step is asking the people who stopped there.
> - Decided: message the most recent dropouts, and ask a few who got past module 4 how the exercise went. Videos stay as they are until I've read the replies.
> - The message: "I noticed you stopped around module 4. No problem at all, and I'm not trying to get you back in. What happened the last time you opened it? What were you working on, and what made you stop there?"
> 
> ## Ruled out
> - The 8-second attention span as a reason. It's junk; I got it from a LinkedIn post.
> - Cutting all 80 videos now. If length was the problem I'd be losing them before module 4. On hold until I hear from people who stopped.
> 
> ## Open
> - Where do students stop: never start, drop in the middle of a video, or finish a lesson and not come back? (Answered in part: most stop at module 4.)
> - In module 4, do they stop before opening the exercise, open it and not submit, or submit, get a grade and leave?
> - Is it the grade, the difficulty, the time it takes, or something else?
> - Does the platform show who opened the exercise? Check the replies against it.
> 
> ## Findings (looked up 2026-12-25)
> - The 8-second figure has no measurement behind it that this writer could find. It was an infographic in a 2015 Microsoft Canada report, credited to "Statistics Brain", not Microsoft's own research. A marketer's article, not a primary source; the report itself not checked. [LinkedIn, 2016](https://www.linkedin.com/business/marketing/blog/content-marketing/the-great-goldfish-attention-span-myth-and-why-its-killing-cont)
> - 6.9 million viewing sessions, four edX courses, 2012: shorter videos were watched more fully, and more often followed by a try at the exercise (56% of sessions under 3 min, 31% over 12 min). For how-to videos, people watched 2 to 3 minutes whatever the length and rewatched more; the authors say length matters less there, and advise signposts for skimming. Old lectures chopped up did worse than ones planned in short pieces (one pair of courses only). Does not show: course completion, or cause and effect. [Guo, Kim & Rubin, 2014](https://up.csail.mit.edu/other-pubs/las2014-pguo-engagement.pdf)
> 
> ## AI partner's thoughts (not taken up yet)
> - Shorter videos may help people finish a video; that is not the same as finishing the course.
> - Where students stop should decide the fix, before re-editing everything.
> - Some may leave because they got the one thing they came for.
> - Same video length in modules 1 to 3 without the big loss points to the graded exercise, not length. Not proven: module 4 may also be harder.
> - If cutting, start with module 4 only, and compare the next students with earlier ones.
> - Ask what happened the last time they opened the course, without naming the exercise, the grade or video length first. Include a few who got past module 4.
