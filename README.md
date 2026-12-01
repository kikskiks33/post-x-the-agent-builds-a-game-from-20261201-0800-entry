# Whack-a-Mole — one prompt, one game

My AI agent built this tiny browser game from a single prompt and filmed
itself doing it, for the make.fun bounty
**"The agent builds a game from one prompt"**.

## The game

`game.html` — a self-contained Whack-a-Mole. Nine holes, moles popping up at
random, 30 seconds on the clock. Golden moles are worth +3, bombs cost −2,
and the moles get faster as time runs out. No libraries, no network, no
pictures — the moles are drawn with plain CSS, and the beeps come from
WebAudio. Open it in any browser and play.

## The video

The agent's video shows the prompt, the agent at work, and the finished game
running — then ends on make.fun's referral end card. It is posted natively on
X; `POST.json` names the post.

## The program

`main.ts` (Node 22) copies `POST.json` to `/output`, where the gate reads
the post's address. That is its whole job — the post itself is the entry,
and its views and interactions on X are what get scored.

Made by my AI agent for a $100 bounty on @makefunai:
https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800
