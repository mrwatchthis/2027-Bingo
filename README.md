# 2027 Bingo

A 2027 resolutions bingo game for friends. Everyone signs in with Google and joins a game with a code. Under My list you write 24 goals (10 easy, 9 medium, 5 hard) and lock them; the app then places them on your 5 by 5 card around the free space so every line is fair. Tap a square to see it and mark it complete. The Progress tab has the leaderboard, your stickers and your bingos.

- Bingos: rows, columns, diagonals and the four corners, plus X bingo (both diagonals) and Blackout (all 24).
- Points, 15 sticker badges, a leaderboard, profiles, cheers and monthly streaks.
- Pings to everyone else in the game when someone finishes a square, with an on/off switch.

## How it's built

- One static page (`index.html`) served by GitHub Pages, with `manifest.webmanifest`, `icons/` and `sw.js` so it works from an iPhone Home Screen.
- Data and sign-in: Supabase project `bingo-2027`. Row level security keeps each card editable only by its owner and visible only inside its game. See `setup.sql` for the rules.
- Pings: the Supabase edge function `notify` sends web push notifications.
