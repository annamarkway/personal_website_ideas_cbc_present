# Wren Okafor — a personal-site idea buffet

A demo personal website for a workshop. "Wren Okafor" is fictional and all the content is placeholder.
It packs **27 ideas** into one page on purpose. A real site should pick **2–3** that feel like *you*.

## The Idea Library

[`ideas.html`](ideas.html) is a searchable catalogue of 156 ideas, grouped into 10 categories (including *Your story & experience*: timelines, quest logs, life in weeks). Each idea has an effort rating, a note on what it needs (no server / API / server), a how-to hint and, where there is one, a real-world example. Students can star ideas into a shortlist, use one of 9 starter recipes (including The Gamer, The Storyteller and The Student), try 15 of them live on the page, and **print or copy their shortlist as a site plan**. To add or edit ideas, change the `IDEAS` array at the top of `ideas.js`.

## Prompt builder

At the bottom of the Idea Library, students fill in a few things about themselves. They can also **upload a résumé** (PDF, .docx or .txt), paste one, or load a sample. It's read in the browser (pdf.js / mammoth from a CDN) and used to pre-fill empty fields: name, one-liner, skills, projects, a timeline. An optional switch hides phone numbers and street addresses before anything goes into the prompt. Nothing is uploaded anywhere. Then they pick:
- a vibe (12 options, each of which sets matching colours and fonts)
- their own colours, with a live WCAG contrast check
- fonts, how much motion, and how the site should be built (one HTML file, separate HTML/CSS/JS files, or React)

A live mini-homepage previews their choices. The builder combines all of this with their shortlist into a structured prompt for Claude, with buttons to **copy** it, **open it in Claude** (prefilled through `claude.ai/new?q=`, and also copied in case the prefill doesn't work) or **download** it as a .txt file. The prompt template is `buildPrompt()` in [`prompt.js`](prompt.js).

## Run it

No build step. Open `index.html` in a browser, or serve the folder:

```sh
python3 -m http.server 8000   # then visit http://localhost:8000
```

Files: `index.html` (structure), `styles.css` (themes are CSS variables at the top), `app.js` (each feature is its own `init…()` function, with all content in the DATA block near the top).

## The ideas

Turn on **Workshop notes** (top right) to see a sticky note on each one, or open the **ideas** button (bottom left).

| # | Idea | Where in `app.js` |
|---|------|-------------------|
| 01 | Variable-font name that reacts to the cursor + draggable stickers | `initHero` |
| 02 | Walking beetle easter egg: click Doris for an entomology fact | `Bugs` |
| 03 | Tagged portfolio with stacking filters + FLIP animation | `initWork` |
| 04 | Reel-style vertical portfolio (snap, auto-advance, double-tap ♥) | `initReels` |
| 05 | Recorded browser demo, Playwright-style, with a live trace | `initRuns` |
| 06 | Personal metaphor as navigation: projects as pinned specimens | `initCabinet` |
| 07 | Bookshelf instead of a list | `initShelf` |
| 08 | Doodle guestbook (localStorage) | `initGuestbook` |
| 09 | Postcard that flips into a contact form | `initPostcard` |
| 10 | Footer with live local time + honest status, hit counter, webring | `initClock` |
| 11 | Terminal mode: press <kbd>`</kbd> (try `help`, `sudo hire-me`) | `Terminal` |
| 12 | Themes: Paper / Night / Risograph | `Theme` + `:root` in CSS |
| 13 | Scroll progress as a caterpillar | `initCaterpillar` |
| 14 | Konami code (↑↑↓↓←→←→BA) → beetle swarm | `initKeys` |
| 15 | Flashlight "night survey": find six hidden beetles with your torch | `initNight` |
| 16 | Experience trail that draws itself as you scroll | `initTrail` |
| 17 | About me as an RPG character sheet + skill tree | `initSkills` |
| 18 | Achievements across the whole site | `Ach` |
| 19 | Come-back tab title | `initTabTitle` |
| 20 | Life in weeks | `initWeeks` |
| 21 | Then / now slider (first website vs. today) | `initThenNow` |
| 22 | Marquee of current obsessions | `initMarquee` |
| 23 | Virtual pet (Bert) that gets hungry while you're away | `initPet` |
| 24 | wren.os: a desktop with draggable windows, pixel paint, a Web Audio radio | `initDesktop` |
| 25 | Year in review, "Wrapped"-style story slides | `initWrapped` |
| 26 | Speedrun the achievements (live splits + saved PB) | `Speedrun` |
| 27 | Cassette deck in the top bar: 4 tapes of music generated live by Web Audio (no files, never autoplays) | `Tape` + `TAPES` |

## Making it real

- **Reels:** replace each `.scene` with `<video autoplay muted loop playsinline src="…">`.
- **Recorded demos:** in Playwright, set `use: { video: 'on' }` (or `recordVideo` on a context). Then embed the resulting `.webm` with `<video>`. The animated version here is a stand-in.
- **Guestbook / contact:** point the forms at a form service or a tiny backend. Right now nothing leaves the browser.
- **Virtual pet:** it lives in localStorage, so every visitor has their own Bert. For a pet everyone shares, store the stats on a tiny server.
- **Thumbnails:** the CSS-pattern thumbnails are placeholders. Use real images.
