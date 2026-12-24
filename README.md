# PROVIQ Technologies — Christmas wish 🎄

An animated, shareable Christmas greeting from [PROVIQ Technologies](https://proviqtech.com).

Open the page, press **Open the wish** (sound on), and watch the carolers arrive.
Anyone can make their own personal link with **Make your own wish**.

## Personal links

```
https://<your-site>/?from=Sarah%20%26%20family&song=jingle
```

- `from` — the sender's name (up to 40 characters). Without it the page says "PROVIQ Technologies".
- `song` — `jingle` (Jingle Bells), `wish` (We Wish You a Merry Christmas) or `deck` (Deck the Halls).

## How it's built

- A single static `index.html`: no build step, no dependencies.
- The scene is drawn live on a `<canvas>`; the carols are traditional melodies synthesised in the browser with the Web Audio API, so there are no audio files.
- `assets/` holds the logo emblem and favicon.

## Hosting

Works on any static host. On GitHub Pages: **Settings → Pages → Deploy from a branch → `main` / root**.
