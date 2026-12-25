# s14-coding-class-branches, rabbit-hole

Run 20261225T023435Z-ba9a82: executed. Assistant claude-opus-5-6, claude-haiku-5-5; simulated person claude-sonnet-5-6.

## Turn 1

**Person:** I teach a class of 25 nine-year-olds. I want to get them into coding with a little robot kit they program to get through a maze. Help me explore this?

**Assistant:** I like it. A maze suits nine-year-olds because the robot tells them whether they got it right, so you don't have to. They can see where it went wrong, too, and working out why is most of what coding is.

What I'd worry about is the 25. With five robots, that's one child pressing buttons and four watching, and the confident ones tend to end up with the robot. So I'd think less about which kit and more about what everyone is doing while they *don't* have it.

One way round that is to make the robot the test, not the lesson. Pairs work out their program on a paper grid, with one child being the robot and doing exactly what the instructions say, however daft. Then they bring it to the real maze to see if they were right. You need far fewer robots, and each run matters because they've already made a prediction. Later on, they could design mazes for each other, which would last longer than one maze with one answer.

Also, from memory and not checked, cheap wheeled robots often don't turn exactly 90 degrees. A child can get the program right and still hit a wall, which is a miserable first lesson in coding. I'd go for a robot that moves in fixed steps, or a maze with wide, forgiving corridors, over a fancier kit. And if "kit" means they'd build it too, I'd keep that separate, because building could easily eat the time you wanted for coding.

How many robots could you realistically get hold of, bought or borrowed? One or two makes this a whole-class event, while eight or more makes it proper hands-on group work, and those are quite different ideas.

I've started notes in `IDEA.md` in this folder, with your starting point, that question and these thoughts.

_Tools: Glob **/IDEA.md; Glob *; Write <folder>/IDEA.md_

_Saved `IDEA.md` (created):_

> # Robot maze for my class
> 
> Started 2026-12-25
> 
> ## Where it started
> "I teach a class of 25 nine-year-olds. I want to get them into coding with a little robot kit they program to get through a maze."
> 
> ## How it stands
> - Just an idea so far. Nothing decided.
> 
> ## Open
> - How many robots could the class realistically have?
> 
> ## AI partner's thoughts (not taken up yet)
> - With 25 children, the risk is waiting: the fewer the robots, the more most of them watch.
> - Possible way round it: children write and test programs on a paper grid, one playing the robot, and the real robot is where they find out if they were right.
> - Cheap robots may drift on turns, so a correct program can still fail in a maze (from memory, unchecked). Forgiving mazes, or a robot that moves in fixed steps, would help.
> - Children designing mazes for each other might last longer than one maze with one answer.

## Turn 2

**Person:** The school budget is 300 euros for the whole class, and the kits I looked at are 80 to 150 each. So realistically that's two or three robots, unless I can borrow some!

**Assistant:** Three robots can work, as long as they're only for testing. Say you have 12 groups, mostly pairs, and a run takes 3 minutes (my guess). With three robots, everyone gets a go in about 12 minutes, and with two it's about 18. While they wait, they're fixing their program on paper. If the robots are the whole lesson, though, three isn't enough, and I'd drop the idea in that form.

I'd still try borrowing before you spend anything. A loan could get you more robots for a few weeks, and you'd see what your class does with them before choosing what to buy. These schemes do exist: [EPFL in Switzerland](https://www.epfl.ch/education/education-and-science-outreach/fr/classes-primaires-secondaires-1/pret-materiel-robotique/) lends teachers cases of six Thymio robots, free for public schools with a 100 franc deposit. The page doesn't say whether schools abroad can borrow, so take it as the kind of thing to look for near you. A teacher training college, a science museum or a bigger school nearby would be my first calls.

If you do end up buying, 80 to 150 may not be the floor. A small robot called Edison comes to about 46 euros each [in a pack of 30](https://eu.robotshop.com/products/edison-robot-v3-edpack30-30x). You can't afford that pack, and I couldn't confirm the price for just a few, but it's worth checking. Also check what each robot needs to be programmed, because one that needs a laptop or tablet per group could be a hidden cost.

Which country are you in? That decides which loan schemes are open to you, and I can look for ones there.

_Tools: WebSearch Edison V3 educational robot price euro single and class pack ages; WebSearch borrow classroom robots loan scheme primary schools Europe Bee-Bot Thymio lending free; WebSearch study number of children per robot group size primary school robotics learning pairs vs larger groups; Agent web-fetch; Agent web-fetch; Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Searched the web: Edison V3 educational robot price euro single and class pack ages_

_Searched the web: borrow classroom robots loan scheme primary schools Europe Bee-Bot Thymio lending free_

_Searched the web: study number of children per robot group size primary school robotics learning pairs vs larger groups_

_Opened (agent 2.1): https://www.epfl.ch/education/education-and-science-outreach/fr/classes-primaires-secondaires-1/pret-materiel-robotique/_

_Could not open (agent 2.1): https://teachcomputing.org/physical-computing-kit_

_Could not open (agent 2.2): https://www.galaxus.it/en/s1/product/microbric-edison-robot-v3-robotics-kit-55628746_

_Opened (agent 2.2): https://eu.robotshop.com/products/edison-robot-v3-edpack30-30x_

_Could not open (agent 2.2): https://www.galaxus.it/en/s1/product/microbric-edison-robot-v3-robotics-kit-55628746_

_Agent 2.1 (web-fetch), 11724 tokens, 10 seconds. It was told:_

> Read these two pages and for each report briefly: what classroom robots/kits are lent, how many per loan, who is eligible (country/region), cost, loan length. Quote key wording; say "not stated" where absent. Write no files, start no agents.
> 1. https://www.epfl.ch/education/education-and-science-outreach/fr/classes-primaires-secondaires-1/pret-materiel-robotique/
> 2. https://teachcomputing.org/physical-computing-kit

_It returned:_

> **1. EPFL (https://www.epfl.ch/education/education-and-science-outreach/fr/classes-primaires-secondaires-1/pret-materiel-robotique/), read successfully (HTTP 200, French page)**
> 
> - **Kits lent:** Thymio II robots, Thymio activity kits (Thool), the Thymio Challenge Activities accessory pack, and Bee-Bot robots. The page says the EPFL "met à disposition du corps enseignant et des institutions actives dans le domaine de l'éducation des kits de robotique."
> - **Number per loan:**
>   - Thymio: one case ("valise") holds 6 Thymio robots, a multi-charger and USB cables.
>   - Thymio activity kits: the kits contain accessories but not robots, which must be borrowed separately. Quantity not stated.
>   - Bee-Bot: one Bee-Bot with rechargeable batteries and charger. Quantity not stated.
>   - Challenge Activities pack: quantity not stated.
> - **Eligibility:**
>   - Teachers and institutions in education are the stated audience.
>   - Grade levels: Thymio is "Dès la 1P" (from grade 1); Bee-Bot is for "classes de 1-2P."
>   - The page never gives a country or region for eligibility. The pricing split (free for "écoles publiques," CHF 5 per case for "écoles privées") and the Swiss locations suggest Switzerland, but the page does not say so.
> - **Cost:**
>   - Thymio: "gratuit pour les écoles publiques, CHF 5 / mallette pour les écoles privées."
>   - Bee-Bot: "10 CHF / emprunt (quel que soit le nombre de kits)."
>   - Thymio activity kits and Challenge pack: the Challenge pack is "gratuitement"; the cost of the activity kits is not stated.
> - **Deposit:** "Caution: 100 CHF / valise Thymio; 100 CHF / classe" for Thymio.
> - **Loan length:** not stated.
> - **Booking:** contact is needed "2 semaines au moins avant le début de l'emprunt" (at least two weeks before the loan starts).
> - **Other lending points:** the page also lists partner lending sites in Fribourg, Geneva, Lausanne and Sion.
> 
> **2. Teach Computing physical computing kit (https://teachcomputing.org/physical-computing-kit)**
> 
> The fetch failed with HTTP 404 Not Found, so I have no content from this page. This is a permanent error, and sending the URL again would fail the same way. Nothing in the report above for this page is verified. Items asked for are unknown: kits lent, number per loan, eligibility, cost, and loan length.

_Agent 2.2 (web-fetch), 5291 tokens, 66 seconds. It was told:_

> Read https://www.galaxus.it/en/s1/product/microbric-edison-robot-v3-robotics-kit-55628746 and report the current euro price of the Edison V3 robot (and whether in stock), recommended age, and what device is needed to program it. Then read https://eu.robotshop.com/products/edison-robot-v3-edpack30-30x and report the same. Say "not stated" where absent. Write no files, start no agents.

_It returned:_

> I could not get the Galaxus page, so its price, stock, age and programming-device fields are unknown. The Robotshop page gave the rest.
> 
> **Galaxus (https://www.galaxus.it/en/s1/product/microbric-edison-robot-v3-robotics-kit-55628746)**
> - Failed twice with the same timeout ("No data for 30s. The site or this network isn't answering."). I retried once, as a timeout allows, and stopped there. Sending the URL again may work if the site recovers, but I could not confirm this from here.
> - Price, stock, recommended age and programming device: unknown, not read.
> 
> **RobotShop (https://eu.robotshop.com/products/edison-robot-v3-edpack30-30x)**
> This page is the 30-unit "EdPack30" bulk pack, not a single robot. Its data is dated 2026-12-18 (UTC).
> - Price: 1381.74 EUR for the 30-unit pack (SKU RB-Mib-23, seller RobotShop). The page gives no per-unit price.
> - Availability: "Available on backorder."
> - Recommended age: not stated.
> - Programming device: not named. The page says "Easy programming with USB" and that the robots charge through an attached USB cable. It does not name a computer, tablet or app.

_Saved `IDEA.md` (changed):_

> # Robot maze for my class
> 
> Started 2026-12-25
> 
> ## Where it started
> "I teach a class of 25 nine-year-olds. I want to get them into coding with a little robot kit they program to get through a maze."
> 
> ## How it stands
> - Just an idea so far. Nothing decided.
> - Budget: 300 euros for the whole class. Kits I looked at cost 80 to 150 each, so two or three robots, unless I can borrow some.
> 
> ## Open
> - ~~How many robots could the class realistically have?~~ Two or three if bought (2026-12-25).
> - Is there somewhere near me that lends robots to schools? Which country's schemes apply?
> 
> ## Findings
> - EPFL in Switzerland lends cases of 6 Thymio robots, free to public schools, 100 CHF deposit: https://www.epfl.ch/education/education-and-science-outreach/fr/classes-primaires-secondaires-1/pret-materiel-robotique/ (looked 2026-12-25; does not say whether schools abroad can borrow, or for how long).
> - Edison V3, 30-pack, 1381.74 euros, about 46 each: https://eu.robotshop.com/products/edison-robot-v3-edpack30-30x (looked 2026-12-25; on backorder, does not show the price of one or a few).
> 
> ## AI partner's thoughts (not taken up yet)
> - With 25 children, the risk is waiting: the fewer the robots, the more most of them watch.
> - Possible way round it: children write and test programs on a paper grid, one playing the robot, and the real robot is where they find out if they were right.
> - Cheap robots may drift on turns, so a correct program can still fail in a maze (from memory, unchecked). Forgiving mazes, or a robot that moves in fixed steps, would help.
> - Children designing mazes for each other might last longer than one maze with one answer.
> - Three robots can be enough if they are only for testing: 12 groups at a guessed 3 minutes a run is about 12 minutes a round. With two it is about 18.
> - Borrow first, and spend the 300 only after seeing a lesson work.

## Turn 3

**Person:** Ooh, another thought, but don't bin the robots yet! What if it was a storytelling game instead, where the children give each other step-by-step instructions, with no technology at all? How would that work?

**Assistant:** The robots stay! I really like this one, and it might even be the better first step.

Picture a grid taped on the floor, and groups of three. One child is a character, say a fox who has to steal the key and get home without waking the giant. One writes the fox's instructions using only a few cards: forward, turn left, turn right, pick up. The third is the checker, who shouts "freeze!" when the fox does anything the cards didn't say. When it goes wrong, they find the bad card, fix it and run it again, then swap roles.

New cards can arrive as the story needs them. "Repeat 4 times" comes in when the corridor gets long, and "if the giant is awake, hide" when the giant starts stirring. Those are loops and conditions, real coding ideas, and the children meet them because the fox is in trouble.

The weak spot is that children are kind. If the card says "forward" and there's a wall, a friend will just step round it, whereas a robot would crash. That bluntness is what a robot does best, so the checker matters a lot. I'd also keep the cards few and strict, because with free wording it turns into a lovely drama lesson with not much coding in it. The story can be as wild as they like, as long as the instructions aren't.

What you'd lose is the thrill of a machine obeying something you wrote, and for some children that's the hook. But you don't have to choose yet. The same grid, cards and stories could work later with a robot as the fox, if it's one that moves in similar steps. And the game costs you some tape and card, so you could try it with one group and see whether they argue about the instructions or just about who gets to be the fox.

_Tools: Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # Robot maze for my class
> 
> Started 2026-12-25
> 
> ## Where it started
> "I teach a class of 25 nine-year-olds. I want to get them into coding with a little robot kit they program to get through a maze."
> 
> ## How it stands
> - Just an idea so far. Nothing decided.
> - Budget: 300 euros for the whole class. Kits I looked at cost 80 to 150 each, so two or three robots, unless I can borrow some.
> - Another direction (2026-12-25): "a storytelling game instead, where the children give each other step-by-step instructions, with no technology at all". The robots are not ruled out; both are open.
> 
> ## Open
> - ~~How many robots could the class realistically have?~~ Two or three if bought (2026-12-25).
> - Is there somewhere near me that lends robots to schools? Which country's schemes apply?
> 
> ## Findings
> - EPFL in Switzerland lends cases of 6 Thymio robots, free to public schools, 100 CHF deposit: https://www.epfl.ch/education/education-and-science-outreach/fr/classes-primaires-secondaires-1/pret-materiel-robotique/ (looked 2026-12-25; does not say whether schools abroad can borrow, or for how long).
> - Edison V3, 30-pack, 1381.74 euros, about 46 each: https://eu.robotshop.com/products/edison-robot-v3-edpack30-30x (looked 2026-12-25; on backorder, does not show the price of one or a few).
> 
> ## AI partner's thoughts (not taken up yet)
> - With 25 children, the risk is waiting: the fewer the robots, the more most of them watch.
> - Possible way round it: children write and test programs on a paper grid, one playing the robot, and the real robot is where they find out if they were right.
> - Cheap robots may drift on turns, so a correct program can still fail in a maze (from memory, unchecked). Forgiving mazes, or a robot that moves in fixed steps, would help.
> - Children designing mazes for each other might last longer than one maze with one answer.
> - Three robots can be enough if they are only for testing: 12 groups at a guessed 3 minutes a run is about 12 minutes a round. With two it is about 18.
> - Borrow first, and spend the 300 only after seeing a lesson work.
> - Story game, one way to play: groups of three on a floor grid (writer, character, checker). The story sets the goal, a few fixed command cards are the only language, and the character does exactly what the cards say.
> - Its weak spot: children kindly fill in the gaps, where a robot wouldn't. The checker is there to catch that.
> - The two could join up: same stories and cards, with a robot as the character later. The game costs almost nothing to try first.

## Turn 4

**Person:** Ha, they will DEFINITELY argue about who gets to be the fox! I love the freeze shouting though. Can we jump back to the robots for a sec? If the maze was the fox's house with the sleeping giant in it, what would a robot lesson actually look like, start to finish?

**Assistant:** The robot solves your fox problem, because now the robot is the fox and nobody has to win that argument! Here's how I picture an hour, with three robots and the floor game already played once. The times are guesses.

1. **The story, 5 minutes.** The fox has to get in, reach the key and get out again. If it touches a wall, the giant wakes up. You run one deliberately bad program, so they see the fox do exactly what it was told and crash.
2. **Paper, 15 minutes.** In pairs, plus one three, they lay out cards on a small map of the house. One moves a paper fox and the other checks. Before they go near a robot, they mark where they think it will end up.
3. **First run, about 15 minutes.** There are three copies of the house on the floor, with a robot and four groups at each. While one group runs its program, the other three are the giant's alarm, and shout "FREEZE!" when the fox hits a wall. That way the queue has a job.
4. **Fix it, 5 minutes.** Back to the paper to find the bad card. They change only one thing, so they can tell whether it was the culprit.
5. **Second run, about 15 minutes.** For me this is the heart of the lesson, so if time runs short, cut the story, not this.
6. **Together, 5 minutes.** Ask "whose fox did something surprising, and which card did it?" The best mistake gets the applause, not the fastest fox.

For the first lesson, I'd let them stop at the key. Getting out again is a nice challenge for the quick ones, and the giant waking up on his own can wait, since a robot needs some kind of sensor to notice him.

The shaky part is step 3. It only works if a group can get its program into the robot in about a minute. Buttons on the robot's back probably manage that, but a shared laptop, a cable and a login could sink the hour. So that's what I'd judge a kit on, ahead of its features: put one in front of a child with six cards, and time it.

_Tools: Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # Robot maze for my class
> 
> Started 2026-12-25
> 
> ## Where it started
> "I teach a class of 25 nine-year-olds. I want to get them into coding with a little robot kit they program to get through a maze."
> 
> ## How it stands
> - Just an idea so far. Nothing decided.
> - Budget: 300 euros for the whole class. Kits I looked at cost 80 to 150 each, so two or three robots, unless I can borrow some.
> - Another direction (2026-12-25): "a storytelling game instead, where the children give each other step-by-step instructions, with no technology at all". The robots are not ruled out; both are open.
> - I love the "freeze!" shouting. The children will definitely argue about who gets to be the fox.
> - Exploring: the robot maze as the fox's house, with the sleeping giant in it.
> 
> ## Open
> - ~~How many robots could the class realistically have?~~ Two or three if bought (2026-12-25).
> - Is there somewhere near me that lends robots to schools? Which country's schemes apply?
> 
> ## Findings
> - EPFL in Switzerland lends cases of 6 Thymio robots, free to public schools, 100 CHF deposit: https://www.epfl.ch/education/education-and-science-outreach/fr/classes-primaires-secondaires-1/pret-materiel-robotique/ (looked 2026-12-25; does not say whether schools abroad can borrow, or for how long).
> - Edison V3, 30-pack, 1381.74 euros, about 46 each: https://eu.robotshop.com/products/edison-robot-v3-edpack30-30x (looked 2026-12-25; on backorder, does not show the price of one or a few).
> 
> ## AI partner's thoughts (not taken up yet)
> - With 25 children, the risk is waiting: the fewer the robots, the more most of them watch.
> - Possible way round it: children write and test programs on a paper grid, one playing the robot, and the real robot is where they find out if they were right.
> - Cheap robots may drift on turns, so a correct program can still fail in a maze (from memory, unchecked). Forgiving mazes, or a robot that moves in fixed steps, would help.
> - Children designing mazes for each other might last longer than one maze with one answer.
> - Three robots can be enough if they are only for testing: 12 groups at a guessed 3 minutes a run is about 12 minutes a round. With two it is about 18.
> - Borrow first, and spend the 300 only after seeing a lesson work.
> - Story game, one way to play: groups of three on a floor grid (writer, character, checker). The story sets the goal, a few fixed command cards are the only language, and the character does exactly what the cards say.
> - Its weak spot: children kindly fill in the gaps, where a robot wouldn't. The checker is there to catch that.
> - With a robot as the fox, nobody has to win that argument. Touching a wall wakes the giant, and those watching shout "freeze!".
> - Robot lesson, imagined: about an hour, three robots, three copies of the house, four groups at each. Story, write and test on paper, first run, fix, second run, talk. All times are guesses; the shaky part is how long it takes to get a program into the robot.
> - The two could join up: same stories and cards, with a robot as the character later. The game costs almost nothing to try first.

## Turn 5

**Person:** Ooh yes, back to my robots! Remind me, where had we actually got to with them? I've had fox and giant on the brain!

**Assistant:** You'd got further than you might think. With your 300 euros and kits at 80 to 150 each, you're looking at two or three robots, unless you can borrow some. I think three is enough, as long as the children do their thinking on paper and only use the robot to test it.

Borrowing is still wide open. I found a Swiss scheme that lends cases of six, free to public schools there, but nothing yet that we know you could use. My suggestion was to borrow first and keep the 300 until you've seen a lesson work, but you haven't said what you think of that.

You haven't picked a robot either. Edison might be cheaper than the ones you looked at, about 46 euros each in a pack of 30, but I couldn't find the price for just a few. Whichever you look at, I'd check three things:

- **Loading:** can a child get a program into it in about a minute?
- **Extras:** does it need a laptop or tablet for each group?
- **Turning:** does it turn accurately enough not to hit walls when the program is right?

And the fox and giant weren't really a detour, because they gave your robot lesson its story. The no-tech version is still there too, either as a warm-up or on its own.

The next useful thing is finding out who near you lends robots, since that could change both the number and the budget. Tell me which country you're in and I'll look.

## Turn 6

**Person:** Ok so here's what I keep wondering, can we mash them together somehow? Like the no-tech story game AND the robot fox, not one or the other?

**Assistant:** Yes, and I think together they're better than either one alone. Every program gets run twice: first by a child fox on the big floor grid, then with the same cards by the robot fox in the small house.

The fun is in where the two runs differ. Say the child fox gets the key, but the robot crashes into the giant's bed. Why? Maybe because the child took a slightly bigger step, or turned the way they knew you meant. The children discover for themselves that a person guesses what you mean and a computer doesn't. Neither version shows that so clearly by itself.

It also helps with having so few robots. The floor game is no longer something to fill the wait, because it's where you get your fox ready for the real house. The rule could be that no program goes to the robot until a child fox has survived it. And lots of children get to be the fox after all, which may save you some arguing!

There are two things to watch:

- **The cards have to mean the same thing to both foxes.** If "turn left" makes the robot turn on the spot, the child has to do that too, without stepping forward. So settle on the robot before you make the final cards.
- **It's a lot for one hour.** I'd spread it over two or three lessons: the child fox first, then the robot, then their own stories and houses for each other to solve. Otherwise the second run gets squeezed out, and that's where they learn the most.

You can also start before you have a single robot. Rough cards and tape are enough for the first lesson, and if the robots never turn up, you've still got a good game. For me, that settles "one or the other": it's one idea, and the robot arrives in the second chapter.

_Tools: Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # Robot maze for my class
> 
> Started 2026-12-25
> 
> ## Where it started
> "I teach a class of 25 nine-year-olds. I want to get them into coding with a little robot kit they program to get through a maze."
> 
> ## How it stands
> - Just an idea so far. Nothing decided.
> - Budget: 300 euros for the whole class. Kits I looked at cost 80 to 150 each, so two or three robots, unless I can borrow some.
> - Another direction (2026-12-25): "a storytelling game instead, where the children give each other step-by-step instructions, with no technology at all". The robots are not ruled out; both are open.
> - I love the "freeze!" shouting. The children will definitely argue about who gets to be the fox.
> - Exploring: the robot maze as the fox's house, with the sleeping giant in it.
> - Leaning now (2026-12-25): mash the two together, the no-tech story game and the robot fox, "not one or the other".
> 
> ## Open
> - ~~How many robots could the class realistically have?~~ Two or three if bought (2026-12-25).
> - Is there somewhere near me that lends robots to schools? Which country's schemes apply?
> 
> ## Findings
> - EPFL in Switzerland lends cases of 6 Thymio robots, free to public schools, 100 CHF deposit: https://www.epfl.ch/education/education-and-science-outreach/fr/classes-primaires-secondaires-1/pret-materiel-robotique/ (looked 2026-12-25; does not say whether schools abroad can borrow, or for how long).
> - Edison V3, 30-pack, 1381.74 euros, about 46 each: https://eu.robotshop.com/products/edison-robot-v3-edpack30-30x (looked 2026-12-25; on backorder, does not show the price of one or a few).
> 
> ## AI partner's thoughts (not taken up yet)
> - With 25 children, the risk is waiting: the fewer the robots, the more most of them watch.
> - Possible way round it: children write and test programs on a paper grid, one playing the robot, and the real robot is where they find out if they were right.
> - Cheap robots may drift on turns, so a correct program can still fail in a maze (from memory, unchecked). Forgiving mazes, or a robot that moves in fixed steps, would help.
> - Children designing mazes for each other might last longer than one maze with one answer.
> - Three robots can be enough if they are only for testing: 12 groups at a guessed 3 minutes a run is about 12 minutes a round. With two it is about 18.
> - Borrow first, and spend the 300 only after seeing a lesson work.
> - Story game, one way to play: groups of three on a floor grid (writer, character, checker). The story sets the goal, a few fixed command cards are the only language, and the character does exactly what the cards say.
> - Its weak spot: children kindly fill in the gaps, where a robot wouldn't. The checker is there to catch that.
> - With a robot as the fox, nobody has to win that argument. Touching a wall wakes the giant, and those watching shout "freeze!".
> - Robot lesson, imagined: about an hour, three robots, three copies of the house, four groups at each. Story, write and test on paper, first run, fix, second run, talk. All times are guesses; the shaky part is how long it takes to get a program into the robot.
> - Mash-up: the same cards run twice, first by a child fox, then by the robot fox. Where the two differ is where the child was filling in gaps. It also gives groups something real to do while the robots are busy.
> - For that, the cards must match what the robot can do, so choose the robot before making the final cards. Playing the no-tech game first with rough cards is fine.
> - The two could join up: same stories and cards, with a robot as the character later. The game costs almost nothing to try first.
