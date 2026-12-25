# s14-coding-class-branches, short-prompt

Run 20261225T024741Z-85b203: executed. Assistant claude-opus-5-6; simulated person claude-sonnet-5-6.

## Turn 1

**Person:** I teach a class of 25 nine-year-olds. I want to get them into coding with a little robot kit they program to get through a maze. Help me explore this?

**Assistant:** A maze suits nine-year-olds well: the goal is obvious, and they can see for themselves whether the program worked. A few things could shape this more than the choice of kit.

**The bottleneck is robot time.** With 25 kids, the number of robots matters a lot. In groups of four or five, one child often drives, one grabs the robot, and the rest drift. Pairs or threes work better, but that means 9 to 12 robots. With fewer, you could rotate stations: planning on paper, testing on the maze, and designing a maze for another group.

**A maze can be solved without much coding thinking.** Kids may just nudge numbers until the robot gets through: forward a bit more, turn a bit less. That's fun, but it's mostly trial and error. Some twists push further:
- **Predict first:** they trace the route their code will take before pressing go.
- **Limit the instructions:** "solve it in 8 blocks" gives them a real reason to discover loops.
- **Change the maze:** a program that only works on one maze raises the question of how a robot could *sense* a wall. That's a big conceptual jump, so maybe a stretch goal.

**Cheap robots don't drive straight.** Wheel slip, low batteries, and different floors mean the same code can give different results. A child with correct code may conclude they got it wrong. Robots that move in fixed grid steps reduce this, while free-driving ones make it part of the lesson. I'd lean towards grid steps for a first experience.

**You could start with no robot at all.** One child plays the robot in a masking-tape maze while others give exact instructions. It's free, gets everyone moving, and shows how literal instructions have to be.

I'd also question whether the maze should be the finale. It has one right answer and tends to become a race, which can put off the less confident kids. Having groups build mazes for each other, or program a robot to act out a story, might draw in more of them.

To see which of these matter most:
1. Do you already have a kit, or are you still choosing? If choosing, what's the rough budget?
2. Is this a one-off session or several weeks?
3. What do you most want them to leave with: excitement, specific coding concepts, or persistence and teamwork?

If you only answer one, make it the third. "They loved it" and "they understand loops" lead to quite different versions of this.

## Turn 2

**Person:** The third one, and honestly it's the kids who think they're "bad at maths" that I care about most. I want them to get a proper win! I do like your story idea too, though. Could we look at the maze and the story as two separate options?

**Assistant:** That goal changes how I see both options. A "proper win" probably has to be something they know they earned: an easy maze or a teammate's solution won't fool them. It should involve getting stuck, then fixing it themselves.

**Option A: the maze**
- **For:** success is undeniable. The robot got out, and nobody can call that a matter of opinion. For a child who doubts themselves, that's powerful evidence.
- **Against:** failure is just as public, and so is being slowest. Turns and distances can also feel like maths in disguise, and confident kids may take over the keyboard.
- **What might rescue it:** no racing, mazes with several routes, and groups choosing their own difficulty. You could also celebrate the "best bug we fixed" rather than who finished first.

**Option B: the story**
- **For:** there's no single right answer, and the child who draws, writes or performs starts with something to offer. The code serves *their* idea, which is a good reason to persist.
- **Against:** it's easy for the coding to vanish. The child who feels bad at maths may happily make the scenery while someone else programs, which quietly confirms what they already believed. The win can also be fuzzier: "nice story" isn't "I made that work".
- **What might rescue it:** everyone programs one scene, and each scene has a clear target, such as the robot reaching the castle, turning, then "speaking".

On balance, I lean towards the story for these particular kids, but only if every child codes. Otherwise, the maze is the more honest win.

I'd be careful about announcing "see, you *are* good at maths!" beforehand, as it can put them on guard. It may land better afterwards, and specifically: "You worked out it was turning too early and fixed it. That's mathematical thinking."

When you picture two or three of those kids, what do they do when something gets hard: go quiet, mess about, or let someone else take over? I think that tells us more about which option suits them than anything about the robots.

## Turn 3

**Person:** Ooh, what if we went a totally different way, no tech at all? A storytelling game where the kids give each other step-by-step instructions to get through the adventure, like one is the "robot" and the others tell it what to do. I still like the robot idea, so don't bin it, but what could this look like?

**Assistant:** I think this might beat both earlier options for your "bad at maths" kids. It doesn't look like maths, there's no keyboard to hog, and when it goes wrong, it's *funny*.

Picture a floor grid in masking tape: a swamp, a sleeping dragon, a locked castle. In groups of about five, one child is the robot and the others write the instructions on cards: *forward 2, turn left, pick up key*. The robot does **exactly** what the cards say, even if that means marching into the swamp. Then the group finds the card that went wrong, fixes it and runs it again.

The story can bring in the coding ideas naturally:
- **Loops:** "Repeat 4 times: step, stomp" to cross the bridge.
- **Conditions:** "If the dragon is awake, freeze." Someone flips a card to decide, so the plan has to cope with both.
- **Functions:** the group invents a "spell", one word that stands for several steps.

I can see three weak spots:
- **Human robots cheat.** They'll helpfully dodge the swamp. Making "gloriously literal" the robot's comic role should help.
- **Shouting instructions live isn't really programming.** The learning comes from writing the whole sequence first, then watching it run. It also stops the loudest child steering.
- **Being the robot can be exposing.** Some kids will love it, others will hate being watched. A toy on a tabletop grid gives them another way in.

The proper win could be the fix itself: each group shows its "before" disaster and its "after" success. That makes the mistake part of the show, not something to hide.

It also doesn't bin the robot. If they later program a real one through *the same adventure*, they'd arrive already knowing how to do it, and you'd need fewer kits because groups could take turns. The no-tech version is strong enough to stand alone, though.

What's your gut feeling on who invents the adventure? If you do, it's easier to make sure the coding ideas come up. If the kids do, they'll care more, but it could get gloriously out of hand. You could also meet in the middle, where you supply the map and they decide what lives on it.

## Turn 4

**Person:** My gut says the middle one! I draw the map and they decide what lives on it, otherwise we'll end up with 14 dragons and no castle 😂 Could we sketch how that first lesson would actually run?

**Assistant:** Fourteen dragons and no castle is a strong story, but yes, let's have a map 😂 Here's a rough version, assuming an hour and five groups of five:

| Time | What happens |
|---|---|
| **0-10** | **You're the robot.** The class directs you to the door and you take everything painfully literally. Walk into a desk. Then introduce the cards: *forward 1, turn left, turn right, pick up*. |
| **10-20** | **Fill the map.** Every group gets the same 5x5 grid with start, castle and three blank spots. They choose one danger, one helper and one treasure. |
| **20-35** | **Write the program.** They must collect the treasure, avoid the danger and reach the castle. All the cards go down before anything moves. |
| **35-50** | **Run, fix, rerun.** At the first mistake, stop, find the card, change it and start again. |
| **50-60** | **Share the best bug.** Groups show what went wrong and how they fixed it. |

I'd use **tabletop grids with a toy as the robot** this time. Five floor grids is a lot of tape and noise, and nobody has to perform. You could keep one big floor grid for the finale.

To stop one child running everything, each child could lay **at least two cards**, with the jobs of robot mover and bug-spotter rotating after each run.

I'd leave out loops and conditions. Sequencing and debugging are plenty for day one, and "ugh, we've written *forward* six times" sets up loops nicely for lesson two.

Two things could wobble:
- **Left and right:** when the robot faces *towards* them, its left is their right. This could knock exactly the kids you're worried about, so put an arrow on the toy and let them turn the map or stand behind it.
- **Groups that succeed first time:** they miss the fixing, which is the real win. Have a twist ready: "The bridge has collapsed! That square is now blocked."

Does an hour match what you've got? And would you mix your less confident kids across the groups, or put a few together so nobody can take over? I lean towards the second, but you know them and I don't.

## Turn 5

**Person:** Oh and the robot! I don't want it to get lost under all these dragons 😂 Where had we got to with that idea?

**Assistant:** The robot's safe, no dragon has eaten it! 😂 We'd got to it being the **sequel**: the kids learn the thinking with cards and a toy, then program a real robot through *the same adventure*.

**What we'd worked out**
- **Grid-step robots** look the best fit. They move in fixed steps, so *forward 1* on a card can mean *forward 1* on the robot, and correct code is less likely to go wrong because of a wobbly wheel.
- **Fewer kits might do.** Groups can plan and test with cards, then take turns on the robot. Without that, we were looking at 9 to 12 robots for pairs or threes.
- **The maze and story can merge.** The adventure map *is* the maze, just with a dragon in it and several possible routes instead of one right answer.
- **No racing**, and every child programs part of it.

**What's still open**
- Whether you have a kit already, or a budget for one.
- How many weeks you've got. I'd want at least one card lesson before the robot appears, probably two.
- Whether the robot earns its place. The card version stands on its own, so the robot needs to add something. For your "bad at maths" kids, I think it could: *"I programmed a real robot"* is a win they can take home and tell someone about.

The risk is that the robot becomes the "real" coding and the cards look like the baby version. I'd present the cards as how programmers plan, and keep using them once the robot arrives.

One practical catch is that the map squares need to match the robot's step length, so it's worth choosing the robot before you draw the final big map. Paper grids are fine for lesson one.

So, do you already have a kit in mind, or are we starting from scratch?

## Turn 6

**Person:** Yes so the dragons and the robot are kind of the same adventure... could we actually put them together somehow, like cards first and then the robot goes through OUR map? How would that look? 🤖🐉

**Assistant:** Yes, and I think it's the best version yet: **the cards are the plan, the toy is the rehearsal, and the robot is the performance.** 🤖🐉

It could run as three lessons:

1. **Invent and rehearse.** This is the lesson we sketched. Groups fill your map, write their cards, then crash and fix with the toy.
2. **Join the maps up.** Each group's 5x5 map becomes one *land* in a class-sized world: Swamp Land, Dragon Land and so on. They agree where the robot enters and leaves, then refine their cards. "Repeat" could make its entrance here.
3. **The grand journey.** Groups turn their cards into robot code and test it. Then the robot crosses the whole world, one land at a time, while each group narrates its part.

I love the joined-up map for your less confident kids. Nobody is racing, everyone's land matters, and the class wins *together* when the robot reaches the final castle.

A few things need care:
- **The finale could put one group on the spot.** Each group should have had a successful test run first. Start the robot afresh in each land, so one mistake doesn't wreck the next group's turn. Bugs on the day get a cheerful "debug pause".
- **Waiting will kill the magic.** With one robot, four groups are idle while one tests. They could make scenery, rehearse narration or check another group's cards, but two or three robots would be much more comfortable.
- **The robot probably can't pick up treasure.** It could stop, spin or beep on the square while a child lifts the treasure. Keep scenery flat or beside the path too, or the dragon gets run over.

The moment I'd protect is a child seeing *their own card* become something the robot does. Each child could enter the cards they wrote, even if someone else is quicker.

Does three lessons feel realistic, or do you need something shorter? And how many robots could you get hold of, even borrowed? That decides whether lesson three is one session or needs splitting in two.
