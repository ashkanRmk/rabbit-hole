# s14-coding-class-branches, no-skill

Run 20261225T024730Z-0152a0: executed. Assistant claude-opus-5-6, claude-haiku-5-5; simulated person claude-sonnet-5-6.

## Turn 1

**Person:** I teach a class of 25 nine-year-olds. I want to get them into coding with a little robot kit they program to get through a maze. Help me explore this?

**Assistant:** A maze suits this age well: the goal is obvious, and when the code is wrong, the robot visibly goes the wrong way. For 25 children, I'd plan on **8 robots, in seven groups of 3 and one of 4**, plus a spare if you can afford it. Rotate the roles: driver (builds the code), navigator (plans the route), and tester (runs the robot and spots bugs).

## Robots to consider

| Robot | How it's programmed | Good for | Watch out for |
|---|---|---|---|
| **Edison** | Blocks, moving up to Python; also barcodes | Tight budgets, class sets, growing into | Less cute, and turns may need calibrating |
| **Ozobot Evo** | Colour codes drawn with markers, or blocks | Beginners, few devices, small tables | Mostly follows lines, so it's a different kind of maze |
| **micro:bit + robot car** | MakeCode blocks | Reusing the micro:bit for other projects | More parts and setup |
| **Sphero BOLT** | Draw, blocks or JavaScript | Durability and excitement | Expensive, and rolls rather than making neat turns |
| **mBot** | Scratch-like blocks | Building the robot as well as coding it | Assembly takes lesson time |

**My starting pick is Edison** for a true "program it through the maze" activity, or **Ozobot** if devices are scarce. This is from general knowledge, so check current prices and device compatibility before buying.

## A possible five-lesson arc
1. **Human robots:** children guide a blindfold-free "robot" classmate through a floor maze using only instruction cards.
2. **First moves:** drive forward, turn, and stop on a mark.
3. **Simple maze:** plan on paper, code one step at a time, test, and fix.
4. **Loops and sensors:** shorten the code with repeats, or detect walls.
5. **Maze challenge:** groups design mazes and swap them.

## Tips
- **Use tape mazes first.** They're cheap, quick to change, and forgiving. Add walls later.
- **Make corridors about twice the robot's width.** Small robots drift, and a "90°" turn often isn't exact.
- **Set up several identical mazes.** One maze means a long queue.
- **Celebrate debugging.** Try awarding "best bug found" as well as fastest finish.
- **Try one robot before buying eight.** Test it on your school's actual devices and network.

## To narrow it down
1. What's your rough total budget, and which country are you in?
2. What devices can the children use, and how many?
3. Is this a few lessons, a full term, or a club?
4. Have they used Scratch or anything similar, and how comfortable are you with coding?

Once I have your answers, I can compare current prices and write up a lesson plan, including the unplugged first lesson, which you can run before buying anything.

## Turn 2

**Person:** We've got 300 euros for the whole class, so 8 robots is a bit much! The kits I looked at were 80 to 150 euros each. What could we do with that?

**Assistant:** I'll check current prices, since they decide what €300 can stretch to.

**€300 can work: buy 5 cheaper robots and have half the class use them at a time.** That means 12 or 13 children sharing 5 robots, so groups of 2 or 3.

| Option | Robots | Approx. cost | With half the class on robots |
|---|---|---|---|
| **Edison V3** (my pick) | 5 | €247-250 | 2-3 per robot |
| micro:bit car | 4-5 | €35-43 each, *plus* a micro:bit and batteries | 3-4 per robot |
| Your €80 kits | 3 | €240 | 4-5 per robot |
| Your €150 kits | 2 | €300 | 6-7 per robot |

Edison is listed at [€49.38 at RobotShop EU](https://eu.robotshop.com/products/edison-robot-v3-edpack1) and [€49.90 at Robot-Advance](https://www.robot-advance.com/EN/art-edison-v3-microbric-educational-robot-5023.htm). Six would cost about €296 before shipping, so five is safer. There's also a [5-pack with a charger](https://www.robot-advance.com/EN/art-pack-5-edison-v3-robots-and-edcharger-5051.htm), but I don't have its price.

The micro:bit cars look cheaper, but listings such as [this Maqueen](https://headstart.technology/index.php/product/maqueen-microbit-robot/) exclude the board and batteries.

## Running a 50-minute lesson
- **5 min:** introduce the challenge together.
- **20 min:** half the class codes robots while the other half plans routes on squared paper and tests them with instruction cards.
- **20 min:** swap.
- **5 min:** share the best bugs found.

The planning half is doing real coding work, and they'll arrive at the robots with a route ready to try. Spend the leftover €50 or so on shipping first, then tape and card for the mazes.

## Before you spend anything
- **Try to borrow.** Some places lend class sets: Dutch-speaking libraries in Brussels, for example, [lend a robotics box for free](https://www.vub.be/en/news/vub-brings-robotics-into-classroom). Ask your library, teacher centre or a nearby university.
- **Buy or borrow one first.** Check that it connects to your school's devices, and that its turns are accurate enough for your maze.

**Which country are you in, and what computers or tablets can the children use?** With that, I can look for local lending schemes and check whether Edison will work for you. I can also write up the no-robot first lesson now, if you'd like to start straight away.

_Tools: WebSearch Edison robot V3 price euro buy EdPack single pack Europe; WebSearch micro:bit robot car classroom price € Cutebot OR "MOVE mini" OR Maqueen kaufen buy EU; WebSearch borrow classroom robots school loan Europe micro:bit Ozobot Edison lending kit teachers free_

_Searched the web: Edison robot V3 price euro buy EdPack single pack Europe_

_Searched the web: micro:bit robot car classroom price € Cutebot OR "MOVE mini" OR Maqueen kaufen buy EU_

_Searched the web: borrow classroom robots school loan Europe micro:bit Ozobot Edison lending kit teachers free_

## Turn 3

**Person:** Ooh, or here's a completely different idea (but I'm not giving up on the robots!). What if it was a storytelling game where the kids give each other step by step instructions, no technology at all? How would that work?

**Assistant:** It would work very well, it's free, and it leads straight into the robots. The key rule is that **the "robot" does exactly what the instructions say, not what the writer meant.** That's where both the laughs and the coding come from.

## The game: Story Quest
Play in six groups, five of 4 and one of 5. Each group needs a floor grid of about 5×5 squares (tape or chalk), some cards, and a few props.

**Roles, rotating each round:**
- **Storyteller:** sets the scene and reads the story aloud
- **Programmer:** lays out the instruction cards (two children in the group of 5)
- **Hero:** acts out the cards literally, with no guessing
- **Bug catcher:** spots where the story goes wrong

**How a round goes:**
1. **Set the scene.** "The dragon has lost her egg. It's in the cave, past the swamp."
2. **Place the props.** Mark the start, the egg, the cave, and the swamp squares to avoid.
3. **Write the program.** Lay out the whole card sequence before anyone moves.
4. **Run it.** The Storyteller narrates while the Hero follows each card.
5. **Debug.** If the Hero lands in the swamp, that becomes a plot twist! Fix the cards and run it again.
6. **Pass it on.** Another group runs your program. Does it still work?

**Starter cards:** `forward 1`, `turn left`, `turn right`, `pick up`, `put down`, `say "..."`

## Add one new idea at a time

| Story version | Coding idea |
|---|---|
| "Knock 3 times" | Loop |
| "If you meet a troll, bow. Otherwise, walk on." | If/else |
| "Do the *dragon dance*" (a set of moves they invent) | Function |
| "Collect gems. With 3, the door opens." | Variable |

## A 45-minute first lesson
- **10 min:** you play the Hero while the class directs you. Be hilariously literal: for "go to the door", ask "how many steps?"
- **10 min:** groups invent a scene and set up their grid.
- **15 min:** program, run, debug.
- **10 min:** swap programs, then share the funniest bug.

**Watch for** Heroes who helpfully fix mistakes, turns muddled between the Hero's left and the Programmer's left, and overlong stories. Limiting the first program to 10 cards helps.

**Your robots still fit in.** Later, the robot becomes the Hero, the grid becomes the maze, and the same movement cards become code. The game can also be the "other half" activity while five groups use the robots.

Want me to make a printable set of instruction cards and story starters? If so, which language should they be in?

## Turn 4

**Person:** Ooh yes to the printable cards, in English please! But now I'm torn, I love both... can we put them together somehow, so the story game and the robots are one thing?

**Assistant:** Yes, and it makes both ideas stronger: **the robot becomes the Hero of the children's story.** I'll make the cards work for both a child and a robot.

Your printable cards are ready, and they work for both versions of the game. I haven't seen them printed, so check the print preview and try one set first.

## The combined game: Story Quest, starring a robot
The children write a story, act it out, then send a robot through the same adventure.

1. **Invent:** choose a story and draw the map on the mission sheet.
2. **Act:** a child plays the Hero and follows the cards exactly.
3. **Debug:** fix the cards until the story works.
4. **Code:** rebuild the same sequence as blocks on the computer.
5. **Perform:** the robot travels the maze, in costume, while the Storyteller narrates.

The maze is now the story's world: walls are castle corridors and wrong turns are swamps. The robot can't do everything a child can, so:

| Card | What happens with the robot |
|---|---|
| Move and turn | The robot does it |
| Pick up / put down | The robot pauses while a child moves the prop |
| Say | The robot pauses while a child does the voice |
| Make a sound | The robot beeps |

## A four-lesson version
1. **Story game:** no technology.
2. **Story maps:** plan and test a route with the cards.
3. **Robot rehearsal:** half the class codes while the other half rehearses, then swap.
4. **Show day:** each group performs its story.

With 5 robots and 6 groups, three groups code at a time, leaving two spares. **You could even manage with 3 robots**, so this suits your €300 well.

## Printing
Open the file in a browser and print **6 sets on A4**, one per group. Each set has 6 pages: two of instruction cards, one of challenge cards, story starters, role cards, and a mission sheet. Keep the challenge cards (loops, if/otherwise) for later.

For the robot's map, start with squares of about 15 cm, and adjust them to fit your robot. Keep costumes light and clear of wheels and sensors.

You can run lesson 1 before buying anything. When you're ready to choose robots, tell me your country and which computers or tablets the class uses.

The cards are in `<folder>/story-quest-cards.html`. That's a temporary folder, so save a copy somewhere permanent.

_Tools: Write <folder>/story-quest-cards.html_

_Saved `story-quest-cards.html` (created):_

> <!DOCTYPE html>
> <html lang="en">
> <head>
> <meta charset="utf-8">
> <title>Story Quest printable cards</title>
> <style>
>   @page { size: A4 portrait; margin: 10mm; }
>   * { box-sizing: border-box; }
>   body { margin: 0; font-family: "Trebuchet MS", Verdana, sans-serif; color: #222; }
>   .page { width: 190mm; height: 270mm; margin: 0 auto; overflow: hidden; break-after: page; }
>   .page:last-of-type { break-after: auto; }
>   .title { height: 8mm; font-size: 10pt; color: #555; }
>   .grid { display: grid; }
>   .small { grid-template-columns: repeat(3, 1fr); grid-auto-rows: 64mm; }
>   .big { grid-template-columns: repeat(2, 1fr); grid-auto-rows: 85mm; }
>   .card { border: 1px dashed #888; padding: 5mm; }
>   .small .card { display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; }
>   .icon { font-size: 44pt; line-height: 1.15; font-weight: bold; }
>   .name { font-size: 17pt; font-weight: bold; }
>   .note { font-size: 10pt; margin-top: 2mm; }
>   h2 { font-size: 17pt; margin: 0 0 3mm; }
>   .big p { font-size: 11.5pt; line-height: 1.35; margin: 0 0 2.5mm; }
>   .sheet h2 { margin-top: 2mm; }
>   .sheet p { font-size: 12pt; margin: 4mm 0; }
>   .line { border-bottom: 1px solid #777; height: 9mm; }
>   table { border-collapse: collapse; margin: 4mm auto; }
>   td { width: 23mm; height: 23mm; border: 1.5px solid #333; }
>   .help { max-width: 190mm; margin: 8mm auto; padding: 5mm; background: #eef4ff; }
>   @media print { .help { display: none; } }
> </style>
> </head>
> <body>
> <div class="help"><strong>To print:</strong> use A4 portrait at 100% scale. Print one full set per group (6 sets for 25 children). Thick paper works best. Cut along the dashed lines. This box will not print.</div>
> 
> <main id="cards"></main>
> 
> <section class="page sheet">
>   <h2>Our Story Quest</h2>
>   <p>Our Hero is: ______________________________________________</p>
>   <p>Our Hero needs to: _______________________________________</p>
>   <p>Draw the start, the goal and the dangers. Add an arrow to show which way the Hero faces.</p>
>   <table>
>     <tr><td></td><td></td><td></td><td></td><td></td></tr>
>     <tr><td></td><td></td><td></td><td></td><td></td></tr>
>     <tr><td></td><td></td><td></td><td></td><td></td></tr>
>     <tr><td></td><td></td><td></td><td></td><td></td></tr>
>     <tr><td></td><td></td><td></td><td></td><td></td></tr>
>   </table>
>   <p><strong>What went wrong?</strong> (our best bug)</p>
>   <div class="line"></div><div class="line"></div>
>   <p><strong>How did we fix it?</strong></p>
>   <div class="line"></div><div class="line"></div>
> </section>
> 
> <script>
> const C = {
>   start: ["★", "START", "Hero stands here, facing forward"],
>   end: ["■", "THE END", "Stop and take a bow"],
>   fwd: ["↑", "forward 1", "Move one square"],
>   left: ["↺", "turn left", "Quarter turn on the spot. Hero's left!"],
>   right: ["↻", "turn right", "Quarter turn on the spot. Hero's right!"],
>   pick: ["⇧", "pick up", "Take the object on this square"],
>   put: ["⇩", "put down", "Leave the object on this square"],
>   say: ["“ ”", "say", "__________________"],
>   rep: ["×", "repeat ___ times", "Do the cards from here to END REPEAT"],
>   endrep: ["⤶", "END REPEAT", "Go back until all repeats are done"],
>   iff: ["?", "if", "__________________ then do these cards"],
>   other: ["/", "otherwise", "If not, do these cards"],
>   endif: ["✓", "END IF", "Everyone carries on from here"],
>   move: ["✦", "our special move", "Name: ______________"],
>   sound: ["♪", "make a sound", "Beep, roar or ring!"],
>   blank: ["", "______________", "Invent your own"]
> };
> const many = (k, n) => Array(n).fill(k);
> const pages = [
>   ["Instruction cards 1", [...many("fwd", 8), ...many("left", 2), ...many("right", 2)]],
>   ["Instruction cards 2", ["start", "end", ...many("left", 2), ...many("right", 2), ...many("pick", 2), ...many("put", 2), ...many("say", 2)]],
>   ["Challenge cards: save these for later lessons", [...many("rep", 2), ...many("endrep", 2), "iff", "other", "endif", ...many("move", 2), ...many("sound", 2), "blank"]]
> ];
> const stories = [
>   ["The Dragon's Lost Egg", "A dragon has lost her egg, and it is getting cold!", "Pick up the egg and take it to the nest.", "Swamp squares", "The egg starts to hatch!"],
>   ["Midnight at the Museum", "A sleepy dinosaur skeleton has lost a bone.", "Pick up the bone and return it to the dinosaur.", "Squeaky floor squares", "The dinosaur wakes up!"],
>   ["Stranded on Planet Zog", "Your spaceship has run out of fuel.", "Pick up the fuel crystal and take it to the ship.", "Crater squares", "A friendly alien wants to come too!"],
>   ["The Pirate's Birthday", "The captain's birthday cake is on the wrong island.", "Pick up the cake and deliver it to the captain.", "Shark squares", "A parrot has eaten the candles!"],
>   ["The Robot Who Was Lost", "A little robot can hear music, but cannot find the party.", "Get to the party and make a sound.", "Puddle squares", "The music stops!"],
>   ["Your Own Story", "Who is your Hero? ______________", "What must they do? ______________", "______________ squares", "______________"]
> ];
> const roles = [
>   ["Storyteller", "You bring the story to life.", "Set the scene. Tell the story while the Hero moves. Turn mistakes into plot twists!"],
>   ["Programmer", "You write the instructions.", "Lay out all the cards before the Hero moves. Your first program can use up to 10 cards, not counting START and THE END."],
>   ["Hero", "You do exactly what the cards say.", "Don't guess. Don't fix mistakes. On robot day, the robot is the Hero, and you build its code and press start."],
>   ["Bug Catcher", "You find out what went wrong.", "Point to each card as it happens. Say \"Bug!\" when the story goes wrong. Help the team fix it, then run it again."]
> ];
> const page = (t, cls, html) => `<section class="page"><div class="title">${t}</div><div class="grid ${cls}">${html}</div></section>`;
> document.getElementById("cards").innerHTML =
>   pages.map(([t, ks]) => page(t, "small", ks.map(k => {
>     const [i, n, d] = C[k];
>     return `<div class="card"><div class="icon">${i}</div><div class="name">${n}</div><div class="note">${d}</div></div>`;
>   }).join(""))).join("") +
>   page("Story starters", "big", stories.map(([t, s, g, d, w]) =>
>     `<div class="card"><h2>${t}</h2><p>${s}</p><p><strong>Mission:</strong> ${g}</p><p><strong>Avoid:</strong> ${d}</p><p><strong>Plot twist:</strong> ${w}</p></div>`).join("")) +
>   page("Role cards: swap after every round", "big", roles.map(([t, s, d]) =>
>     `<div class="card"><h2>${t}</h2><p><strong>${s}</strong></p><p>${d}</p></div>`).join(""));
> </script>
> </body>
> </html>

## Turn 5

**Person:** Okay back to the robots! Remind me where we'd got to with them?

**Assistant:** **Where we'd got to:** buy 5 Edison V3 robots, and have half the class use them at a time in groups of 2 or 3. Nothing is final yet.

- **Cost:** about €247-250 for five at the prices I found, before shipping. That leaves roughly €50 for shipping, tape and card.
- **Why not the kits you'd looked at:** at €80-150 each, €300 buys only 2 or 3.
- **How they'd be used:** each robot is the Hero of a group's story, travelling a maze that is the story's world. The other half of the class plans or rehearses, then you swap.
- **Fallback:** the story version could work with just 3 robots, since three groups code at a time. That would cost about €150, but leaves no spares and means about 4 children per robot.

**Still to do, in this order:**
1. **Check your devices.** Edison has to work with your school's computers or tablets, and I haven't confirmed that yet.
2. **Try to borrow a set.** A library, teacher centre or university might lend you one for free.
3. **Test one robot.** Check that it connects at school and turns accurately enough for your maze.
4. **Buy the rest.**

**So I need two things from you: which country are you in, and what devices can the children use** (for example Chromebooks, iPads or Windows laptops, and roughly how many)? Then I can check Edison's compatibility and look for lending schemes near you.

## Turn 6

**Person:** Hmm, so can the story game and the robots be combined somehow? Like the kids' stories actually happen with the robot, not as two separate things?

**Assistant:** Yes: **make the robot the main character from the first minute, and let its code be the plot.** The four-lesson version I gave you still treated the robot as a final step. Here, everything happens on one story map with the robot on it.

## How it works
Each group gets a robot, a costume, and a big paper map with squares. They build the story **one scene at a time**:

1. **Decide what happens next:** "Dot the dragon hears a noise and creeps into the cave."
2. **Turn it into cards:** `forward 1`, `forward 1`, `turn left`, `make a sound`.
3. **Code it and run it** on the map, with the Storyteller narrating.
4. **Whatever the robot does is what happened.** If it ends up in the swamp, they can fix the code or write the swamp into the story.
5. **Add the next scene**, starting from where the robot stopped.

After three or four scenes, they have a whole story and a working program.

## The robot's abilities become story events
Edison has sensors, lights and sounds, so it can react as well as move:

| In the story | What the robot does |
|---|---|
| A troll blocks the path | Detects an obstacle and turns away |
| "Wake up, dragon!" | Waits for a clap, then moves |
| The dragon is frightened | Flashes its lights and beeps |
| It reaches the edge of the world | Detects a dark line and stops |

Start with movement and sounds, then add one sensor per lesson.

## With 25 children and 5 robots
Pair up the groups so that each robot has **one team of 5, split in two**: 2 or 3 children code the current scene while the others write the next one and make props. They swap after every scene. Everyone is working on the same story, so there's no separate "other half" activity.

**The finale:** join the five maps into one long world. Each robot performs its chapter, then "hands over" to the next robot at the edge of its map.

The cards you have still work: use them to plan each scene before coding it. I can also make a **scene-by-scene storyboard sheet** with space for what happens, the cards, and what the robot really did. Would you like that?
