# 2027 Bingo

A 2027 resolutions bingo game for friends. Everyone signs in with Google, joins a game with a code, writes their own 5 by 5 card (10 easy, 9 medium, 5 hard, free space in the middle), locks it, and stamps squares as they finish them.

- Bingos: rows, columns, diagonals and the four corners, plus X bingo (both diagonals) and Blackout (all 24).
- Points, 15 sticker badges, a leaderboard, profiles, cheers and monthly streaks.
- Pings to everyone else in the game when someone finishes a square, with an on/off switch.

## How it's built

- One static page (`index.html`) served by GitHub Pages, with `manifest.webmanifest`, `icons/` and `sw.js` so it works from an iPhone Home Screen.
- Data and sign-in: Supabase project `bingo-2027`. Row level security keeps each card editable only by its owner and visible only inside its game. See `setup.sql` for the rules.
- Pings: the Supabase edge function `notify` sends web push notifications.
