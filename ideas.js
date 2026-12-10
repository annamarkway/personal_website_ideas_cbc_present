/* =========================================================
   The Idea Library: data + filtering + shortlist + try-its
   e = effort (1 afternoon · 2 weekend · 3 project)
   needs = '' | 'api' | 'server'
   demo = anchor on index.html where it's already built
   try = id of a live mini-demo in TRY below
   ex = [label, url] a real-world example
   ========================================================= */

const CATS = {
  first: { name: 'First impressions', c: '#ff4a1c' },
  work:  { name: 'Showing your work', c: '#2e6a4e' },
  eggs:  { name: 'Easter eggs & personality', c: '#d2281a' },
  motion:{ name: 'Motion & interaction', c: '#3b82f6' },
  alive: { name: 'Signs of life', c: '#2bb36b' },
  people:{ name: 'Visitors & community', c: '#a855f7' },
  story: { name: 'Your story & experience', c: '#0f766e' },
  words: { name: 'Writing & knowledge', c: '#c89b6d' },
  nav:   { name: 'Navigation & structure', c: '#2b3a67' },
  look:  { name: 'Type, color & texture', c: '#f2b300' },
};

const IDEAS = [
  // ---------- FIRST IMPRESSIONS ----------
  { id: 'reactive-name', cat: 'first', t: 'Cursor-reactive name', e: 1, demo: '#top',
    p: 'Your name gets heavier, wider or more slanted as the cursor gets close. It makes a big first impression.',
    h: '<b>variable font</b> + font-variation-settings, updated per letter on pointermove' },
  { id: 'rotating-roles', cat: 'first', t: 'The line that keeps rewriting itself', e: 1, try: 'scramble',
    p: '“I’m a designer / a beetle counter / a bad baker.” One sentence that cycles through who you are.',
    h: 'setInterval + a text-scramble or typewriter effect' },
  { id: 'time-greeting', cat: 'first', t: 'Time-aware greeting', e: 1, try: 'greeting',
    p: 'Good morning in the morning. “Up late too?” at 2am. A tiny touch that feels personal.',
    h: '<b>new Date().getHours()</b> runs in the visitor’s own timezone' },
  { id: 'desk-hotspots', cat: 'first', t: 'Your actual desk as the homepage', e: 2,
    p: 'A photo of your real workspace with clickable hotspots: the mug is About, the sketchbook is Work.',
    h: 'absolutely positioned buttons over an image, placed in % so it scales' },
  { id: 'svg-portrait', cat: 'first', t: 'Animated self-portrait', e: 2, ex: ['Cassie Evans (CodePen)', 'https://codepen.io/cassie-codes'],
    p: 'An SVG drawing of you that blinks, waves, or follows the cursor with its eyes.',
    h: 'inline <b>SVG</b> + CSS keyframes; rotate the pupils toward the pointer' },
  { id: '3d-world', cat: 'first', t: 'A tiny explorable 3D world', e: 3, ex: ['Bruno Simon', 'https://bruno-simon.com/'],
    p: 'Your portfolio as a place you move around in. The famous version has you driving a little car into your projects.',
    h: '<b>Three.js</b> + a physics library; budget weeks, not days' },
  { id: 'one-sentence', cat: 'first', t: 'The one-sentence homepage', e: 1,
    p: 'Radical minimalism: one great sentence and one link. It reads as confident.',
    h: 'it’s all writing. Draft 30 versions of the sentence' },
  { id: 'stickers', cat: 'first', t: 'Draggable sticker pile', e: 1, demo: '#top',
    p: 'Stamps, stickers and polaroids scattered on the hero that visitors can rearrange.',
    h: 'pointer events + <b>setPointerCapture</b>; touch-action: none' },
  { id: 'seasonal-avatar', cat: 'first', t: 'Seasonal avatar', e: 1,
    p: 'Your avatar changes outfit for the season, your birthday, or when you’re on holiday.',
    h: 'pick the image by <b>getMonth()</b>; draw 4–6 variants' },
  { id: 'intro-mixtape', cat: 'first', t: 'Choose-your-own intro', e: 1,
    p: '“Tell me about you in: 5 words / 1 paragraph / the long version.” Let visitors pick the length.',
    h: 'three blocks of text + a toggle (or a slider between them)' },

  // ---------- SHOWING YOUR WORK ----------
  { id: 'tag-filter', cat: 'work', t: 'Tagged portfolio that glides', e: 2, demo: '#work',
    p: 'Filter projects by tag. The cards slide smoothly into their new spots instead of jumping.',
    h: 'the <b>FLIP</b> technique with element.animate(); no library' },
  { id: 'reels', cat: 'work', t: 'Reel-style vertical portfolio', e: 2, demo: '#reels',
    p: 'Short vertical clips of process with progress bars, tap-to-pause and double-tap to like.',
    h: 'CSS <b>scroll-snap</b> + IntersectionObserver + &lt;video muted autoplay loop playsinline&gt;' },
  { id: 'recorded-demos', cat: 'work', t: 'Recorded browser demos', e: 2, demo: '#runs',
    p: 'Show your app working instead of describing it: an automated run with a cursor clicking through.',
    h: '<b>Playwright</b> with <b>video: "on"</b> records a .webm of every test; embed it' },
  { id: 'before-after', cat: 'work', t: 'Before / after slider', e: 1, demo: '#thennow',
    p: 'Drag a divider to compare the old design with your redesign.',
    h: 'two stacked images; the top one uses <b>clip-path: inset()</b> driven by a range input' },
  { id: 'commentary', cat: 'work', t: 'Director’s commentary mode', e: 1, demo: '#work',
    p: 'A toggle that adds margin notes to a case study: what went wrong, what you’d change.',
    h: 'hidden asides shown by one body class (like the demo’s “Workshop notes” button)' },
  { id: 'ugly-drafts', cat: 'work', t: 'The ugly first drafts page', e: 1,
    p: 'The messy sketches and abandoned versions behind finished work. People love seeing process.',
    h: 'a simple image grid. The hard part is being brave' },
  { id: 'nutrition-label', cat: 'work', t: 'Project nutrition label', e: 1,
    p: 'A facts panel for each project: hours, tools, coffees, % fun, % panic.',
    h: 'a &lt;dl&gt; styled like a food label: heavy rules, bold sans' },
  { id: 'receipt', cat: 'work', t: 'Results as a receipt', e: 1,
    p: 'Outcomes printed as a shop receipt: “-40% load time … TOTAL: one happy client.”',
    h: 'monospace, dashed rules, a zig-zag bottom edge with <b>mask</b>' },
  { id: 'infinite-canvas', cat: 'work', t: 'Infinite canvas portfolio', e: 3,
    p: 'Pan and zoom around all your work at once, like a giant pinboard.',
    h: 'CSS transform on a big container + wheel/drag handlers, or <b>tldraw</b>' },
  { id: 'desktop-os', cat: 'work', t: 'Desktop OS portfolio', e: 2, demo: '#desk',
    p: 'Windows, folders and a trash can. Projects open as draggable windows; the trash has your rejected logos.',
    h: 'absolutely positioned windows, z-index on focus, drag by the title bar' },
  { id: 'card-swipe', cat: 'work', t: 'Swipe-through project deck', e: 2,
    p: 'Projects as a stack of cards you fling left and right.',
    h: 'pointer drag + rotate proportional to x; throw on release velocity' },
  { id: 'live-playground', cat: 'work', t: 'Embed the real thing', e: 2,
    p: 'Not a screenshot: a working mini-version of your project that people can poke.',
    h: '&lt;iframe&gt; to a deployed build, or an isolated component on the page' },
  { id: 'subway-cv', cat: 'work', t: 'Career as a subway map', e: 2,
    p: 'School, jobs and side projects as coloured transit lines that cross at stations.',
    h: 'hand-drawn SVG; each station is a link with a hover card' },
  { id: 'project-changelog', cat: 'work', t: 'Changelogs for projects', e: 1,
    p: 'Show v1 → v2 → v3 with dates and what changed. It proves you iterate.',
    h: 'a vertical timeline per project; screenshots optional' },
  { id: 'process-video', cat: 'work', t: 'Timelapse of making it', e: 1,
    p: 'A 20-second screen recording of a design going from blank canvas to done.',
    h: 'record, speed up 30×, export as a small muted looping .mp4' },

  // ---------- EASTER EGGS ----------
  { id: 'critter', cat: 'eggs', t: 'A walking critter', e: 2, demo: '#top',
    p: 'Something that wanders across the screen. Click it and it tells people the thing you love.',
    h: 'an SVG in a fixed layer; requestAnimationFrame steering toward random targets' },
  { id: 'konami', cat: 'eggs', t: 'The Konami code', e: 1, demo: '#top',
    p: '↑↑↓↓←→←→BA unlocks something silly. A classic for a reason.',
    h: 'a keydown listener that tracks progress through the sequence' },
  { id: 'terminal', cat: 'eggs', t: 'Terminal mode', e: 2, demo: '#top',
    p: 'Press a key and a terminal appears with commands like about, ls, and sudo hire-me.',
    h: 'a form with an input + a map of command names to functions' },
  { id: 'console-hello', cat: 'eggs', t: 'Hello in the console', e: 1, demo: '#top',
    p: 'A styled message for anyone who opens devtools. Some people put job ads or ASCII art there.',
    h: '<b>console.log("%c…", "css here")</b>' },
  { id: '404-game', cat: 'eggs', t: 'A 404 page worth getting lost on', e: 2,
    p: 'Lost visitors get a mini game, a joke, or a hand-drawn map back home.',
    h: 'most hosts let you set a custom 404.html' },
  { id: 'fun-mode', cat: 'eggs', t: 'Fun mode switch', e: 1, ex: ['Rose’s fun mode write-up', 'https://dev.to/rose/playing-with-easter-eggs-ideas-for-making-your-website-more-fun-1p0p'],
    p: 'One switch that turns on all the chaos: sounds, wobbling text, confetti. Off by default.',
    h: 'gate every effect behind one <b>body.fun</b> class' },
  { id: 'tab-title', cat: 'eggs', t: 'Come-back tab title', e: 1, try: 'tabtitle', demo: '#top',
    p: 'Switch away and the tab changes to “👀 come back…”',
    h: 'the <b>visibilitychange</b> event + document.title' },
  { id: 'live-favicon', cat: 'eggs', t: 'A living favicon', e: 1, try: 'favicon',
    p: 'A favicon that shows the time or your status, or changes when something’s new.',
    h: 'draw on a &lt;canvas&gt;, then set link[rel=icon].href to <b>toDataURL()</b>' },
  { id: 'custom-cursor', cat: 'eggs', t: 'Cursors with character', e: 1, try: 'cursor',
    p: 'A magnifier over your work, a pencil over the guestbook, a bug everywhere else.',
    h: '<b>cursor: url(icon.svg) x y, auto</b> per section' },
  { id: 'sound', cat: 'eggs', t: 'Tiny sound design (mutable!)', e: 1, try: 'sound', ex: ['Josh W. Comeau', 'https://www.joshwcomeau.com/'],
    p: 'Soft clicks and pops on interactions. Off by default, with an obvious mute button.',
    h: 'the <b>Web Audio API</b> can make blips with no sound files at all' },
  { id: 'tape-deck', cat: 'eggs', t: 'A cassette deck of background music', e: 2, demo: '#top',
    p: 'A tiny tape player in the corner with a few “tapes” to choose from: lo-fi, chiptune, rain. The reels spin while it plays. Never autoplays.',
    h: 'generate the music with the Web Audio API (oscillators + a scheduler), or loop your own royalty-free MP3s with &lt;audio&gt;' },
  { id: 'achievements', cat: 'eggs', t: 'Achievements for exploring', e: 2, demo: '#colophon',
    p: '“You found 3 of 7 secrets.” Reward curious visitors with badges.',
    h: 'a Set of found IDs saved in <b>localStorage</b> + a small trophy shelf' },
  { id: 'print-surprise', cat: 'eggs', t: 'A print-only surprise', e: 1, try: 'print',
    p: 'Print the page and get something different: a clean résumé, a colouring page, a thank-you note.',
    h: '<b>@media print</b> hides the site and shows a hidden section' },
  { id: 'gravity', cat: 'eggs', t: 'Break-the-site button', e: 2, try: 'gravity',
    p: 'Everything falls under gravity, then politely puts itself back together.',
    h: 'real physics with <b>Matter.js</b>, or fake it with CSS transforms' },
  { id: 'screensaver', cat: 'eggs', t: 'Idle screensaver', e: 1,
    p: 'Leave the page alone for a minute and a screensaver starts.',
    h: 'reset a timer on any input event; show a full-screen layer on timeout' },
  { id: 'secret-urls', cat: 'eggs', t: 'Secret URLs', e: 1,
    p: '?mode=1999 or #cake unlocks a different version of the site. Share it with friends.',
    h: 'read <b>URLSearchParams</b> or location.hash at load' },
  { id: 'text-only', cat: 'eggs', t: 'Text-only mode', e: 1, try: 'textonly',
    p: 'One button strips every style and shows off your clean, semantic HTML.',
    h: 'loop over <b>document.styleSheets</b> and set disabled = true' },
  { id: 'copy-toast', cat: 'eggs', t: 'Delight on copy', e: 1,
    p: 'Copy your email address and get a little “copied! ✉ talk soon” instead of nothing.',
    h: '<b>navigator.clipboard.writeText()</b> + a toast' },

  // ---------- MOTION ----------
  { id: 'scroll-css', cat: 'motion', t: 'Scroll-driven animation, pure CSS', e: 1,
    p: 'Things fade, grow or rotate as they scroll into view, with no JavaScript.',
    h: '<b>animation-timeline: view()</b> / scroll(); wrap it in @supports' },
  { id: 'view-transitions', cat: 'motion', t: 'Page transitions that morph', e: 1,
    p: 'Going from your work grid to a project, the thumbnail grows into the header.',
    h: '<b>@view-transition { navigation: auto }</b> + view-transition-name' },
  { id: 'magnetic', cat: 'motion', t: 'Magnetic buttons', e: 1,
    p: 'Buttons lean toward the cursor when it gets close. Subtle, and it feels great.',
    h: 'translate by a fraction of (pointer − button centre)' },
  { id: 'flashlight', cat: 'motion', t: 'Flashlight mode', e: 1, try: 'spotlight', demo: '#night',
    p: 'The page goes dark and your cursor becomes a torch. Perfect for a night or “explore” theme.',
    h: 'a fixed overlay with a <b>radial-gradient</b> centred on CSS vars set from pointermove' },
  { id: 'scrollytelling', cat: 'motion', t: 'Scrollytelling', e: 2,
    p: 'A sticky graphic that changes step by step as the story scrolls past it.',
    h: '<b>position: sticky</b> + IntersectionObserver on each text step' },
  { id: 'hover-preview', cat: 'motion', t: 'Hover image previews', e: 1,
    p: 'A plain list of project names, and hovering one shows its image following the cursor.',
    h: 'one fixed &lt;img&gt;, swap src on hover, lerp its position' },
  { id: 'velocity-skew', cat: 'motion', t: 'Type that leans with scroll speed', e: 1,
    p: 'Scroll fast and big headings skew like they’re being dragged along.',
    h: 'track scroll delta per frame, apply <b>skewY()</b>, ease back to 0' },
  { id: 'rearrange', cat: 'motion', t: 'A homepage visitors can rearrange', e: 2,
    p: 'Drag sections into your own order. It’s remembered next time you visit.',
    h: 'drag handles + an order array in <b>localStorage</b>' },
  { id: 'parallax', cat: 'motion', t: 'Hand-drawn parallax', e: 1,
    p: 'Draw a scene in layers (sky, hills, you) that move at different speeds as you scroll.',
    h: 'translateY(scrollY × depth) per layer, or CSS scroll timelines' },
  { id: 'cursor-trail', cat: 'motion', t: 'Cursor trail', e: 1,
    p: 'Sparkles, footprints, tiny bugs or letters of your name trailing the cursor.',
    h: 'spawn short-lived elements on pointermove; cap how many exist' },
  { id: 'daily-art', cat: 'motion', t: 'Generative art of the day', e: 1,
    p: 'A background seeded by today’s date: new every day, but the same for everyone that day.',
    h: 'a seeded random function fed with “2026-12-08”' },
  { id: 'marquee', cat: 'motion', t: 'The slow marquee', e: 1, demo: '#top',
    p: 'A scrolling strip of clients, current obsessions, or nonsense.',
    h: 'duplicate the content and translateX(-50%) on loop' },
  { id: 'tilt', cat: 'motion', t: '3D tilt cards', e: 1, demo: '#cabinet',
    p: 'Cards tilt toward the cursor like you’re holding them.',
    h: 'rotateX/rotateY from the pointer position + perspective on the parent' },
  { id: 'type-on-path', cat: 'motion', t: 'Text on a path', e: 1,
    p: 'Your tagline orbits your photo, or follows a wobbly line across the page.',
    h: 'SVG <b>&lt;textPath&gt;</b>, animate startOffset' },

  // ---------- SIGNS OF LIFE ----------
  { id: 'local-time', cat: 'alive', t: 'Local time + honest status', e: 1, demo: '#colophon',
    p: '“It’s 2:14am for me. Should be asleep, probably isn’t.” It tells visitors a real person lives here.',
    h: '<b>Intl.DateTimeFormat</b> with your timeZone + an hour → message table' },
  { id: 'now-playing', cat: 'alive', t: 'Now playing', e: 2, needs: 'api',
    p: 'The song you’re listening to right now, or the last one you played.',
    h: '<b>Last.fm</b> or Spotify API through a tiny serverless function (keep keys secret)' },
  { id: 'field-log', cat: 'alive', t: 'The “currently” box', e: 1, demo: '#top',
    p: 'Reading, building, listening, growing. A mini status panel you update by hand.',
    h: 'a &lt;dl&gt;. Edit it whenever. Charm comes from specifics' },
  { id: 'presence', cat: 'alive', t: 'Live presence & cursors', e: 2, needs: 'server',
    p: '“3 people are here right now.” Or show other visitors’ cursors drifting around.',
    h: 'WebSockets via <b>PartyKit</b>, Liveblocks or Supabase Realtime' },
  { id: 'contrib-art', cat: 'alive', t: 'Your activity, as art', e: 2, needs: 'api',
    p: 'Your GitHub contributions (or runs, or books) redrawn to match your site’s style.',
    h: 'the GitHub GraphQL API → your own SVG' },
  { id: 'sky-theme', cat: 'alive', t: 'A theme that follows the sky', e: 2, try: 'sky',
    p: 'The colours shift with the actual time of day: dawn, noon, dusk, night.',
    h: 'sunrise/sunset maths (e.g. <b>SunCalc</b>) → swap CSS variables' },
  { id: 'weather', cat: 'alive', t: 'Weather where you are', e: 2, needs: 'api',
    p: '“It’s raining in Lisbon.” Add a subtle rain animation to match.',
    h: 'a free weather API (e.g. Open-Meteo) fetched at build or load time' },
  { id: 'last-updated', cat: 'alive', t: '“Last changed 3 hours ago”', e: 1, needs: 'api',
    p: 'Show when the site last changed and why (“fixed a typo”). Proof that someone tends it.',
    h: 'read the last git commit at build time, or call the GitHub API' },
  { id: 'sensor', cat: 'alive', t: 'A feed from something physical', e: 3, needs: 'server',
    p: 'Live data from your plants, a bird feeder, the studio temperature, your sourdough starter.',
    h: 'a microcontroller (ESP32/Pi) posting JSON to a tiny API' },
  { id: 'phone-status', cat: 'alive', t: 'Status set from your phone', e: 2, needs: 'server',
    p: 'Update a one-line status or emoji from a phone shortcut. “🏃 out for a run.”',
    h: 'iOS Shortcut / Android Tasker → serverless function → JSON your site reads' },
  { id: 'carbon', cat: 'alive', t: 'A carbon badge', e: 1, needs: 'api', ex: ['Website Carbon', 'https://www.websitecarbon.com/'],
    p: 'Show how light your page is, and be proud of it.',
    h: 'their embeddable badge, or measure page weight yourself' },
  { id: 'year-in-numbers', cat: 'alive', t: 'Year in numbers', e: 1,
    p: '“2026: 31 books, 12 projects, 4,000 km cycled, 1 beetle named Doris.”',
    h: 'big-number typography; update every January' },

  // ---------- VISITORS & COMMUNITY ----------
  { id: 'guestbook', cat: 'people', t: 'Doodle guestbook', e: 2, needs: 'server', demo: '#guestbook',
    p: 'Visitors draw something and pin it to your wall. Very 2003, in a good way.',
    h: '&lt;canvas&gt; → toDataURL → a database (the demo uses localStorage only)' },
  { id: 'webring', cat: 'people', t: 'Join a webring', e: 1, demo: '#colophon', ex: ['XXIIVV webring', 'https://webring.xxiivv.com/'],
    p: '← prev · random · next →. A circle of personal sites linking to each other, the old-web way.',
    h: 'find a ring for your niche, or start one with friends from this workshop' },
  { id: '88x31', cat: 'people', t: '88×31 button wall', e: 1,
    p: 'Tiny pixel badges linking to friends’ sites. Make one for yours and trade.',
    h: '88×31px images with image-rendering: pixelated' },
  { id: 'hit-counter', cat: 'people', t: 'A retro hit counter', e: 1, demo: '#colophon',
    p: '“You are visitor no. 0004219.” Nostalgic, silly, and oddly motivating.',
    h: 'a counter in a KV store/database, or just be playful and fake it' },
  { id: 'postcard', cat: 'people', t: 'Postcard contact form', e: 2, demo: '#contact',
    p: 'The contact form is a postcard that flips over. You write on the back, and a stamp lands when you send.',
    h: '3D flip with <b>backface-visibility</b>; post to a form service' },
  { id: 'visitor-map', cat: 'people', t: 'Visitor pin map', e: 2, needs: 'server',
    p: 'Visitors drop a pin on where they’re from (opt-in, city-level only).',
    h: 'Leaflet map + a table of rounded coordinates' },
  { id: 'pixel-canvas', cat: 'people', t: 'Collaborative pixel canvas', e: 3, needs: 'server',
    p: 'One pixel per visitor per day. Watch a picture appear over months.',
    h: 'a 64×64 grid in a database + rate limiting' },
  { id: 'multi-like', cat: 'people', t: 'A like button you can mash', e: 1,
    p: 'Let people click a heart up to 10 times. “I really, really liked this post.”',
    h: 'a per-visitor count in localStorage + a total in a tiny API' },
  { id: 'blogroll', cat: 'people', t: 'Blogroll', e: 1,
    p: 'A page of the sites and people you read and love. Send your traffic to friends.',
    h: 'a list of links with one line about why you like each' },
  { id: 'ama', cat: 'people', t: 'Ask me anything', e: 2, needs: 'server',
    p: 'An anonymous question box. You publish the answers you want to.',
    h: 'form → your inbox; answers are just a page you update' },
  { id: 'send-song', cat: 'people', t: 'Send me a song', e: 1, needs: 'server',
    p: 'Visitors recommend a track and you post the ones you loved, with credit.',
    h: 'a form service + a playlist embed' },
  { id: 'coffee', cat: 'people', t: 'Book a (virtual) coffee', e: 1, needs: 'api',
    p: 'A real 20-minute slot to chat, instead of an email address that feels like a cold call.',
    h: 'a Cal.com or Calendly embed' },
  { id: 'page-notes', cat: 'people', t: 'Notes stuck to the page', e: 3, needs: 'server',
    p: 'Visitors leave sticky notes anywhere on a page, like comments in a design tool.',
    h: 'store (x%, y%, text) per page; moderate them!' },
  { id: 'thank-you-wall', cat: 'people', t: 'A wall of thank-yous', e: 1,
    p: 'People who helped you learn, with links. It’s generous and it’s good networking.',
    h: 'a list or a grid of small portraits' },

  // ---------- WRITING & KNOWLEDGE ----------
  { id: 'now-page', cat: 'words', t: 'A /now page', e: 1, ex: ['nownownow.com', 'https://nownownow.com/'],
    p: 'What you’re focused on at the moment. It sits between an About page and a social media update.',
    h: 'one page at /now with a “last updated” date. Idea popularised by Derek Sivers' },
  { id: 'uses-page', cat: 'words', t: 'A /uses page', e: 1, ex: ['uses.tech', 'https://uses.tech/'],
    p: 'Your tools, setup, editor theme, favourite pen. People love these.',
    h: 'a page at /uses, then add yourself to the directory' },
  { id: 'garden', cat: 'words', t: 'A digital garden', e: 2, ex: ['Maggie Appleton', 'https://maggieappleton.com/garden'],
    p: 'Notes that grow over time, from seedling to evergreen, linked to each other instead of in date order.',
    h: 'markdown files + a static site generator; show each note’s growth stage' },
  { id: 'bookshelf', cat: 'words', t: 'A bookshelf, not a list', e: 1, demo: '#shelf',
    p: 'Spines you can pull out, each with a one-line review. Works for records, games and tools too.',
    h: 'writing-mode: vertical-rl on buttons; varied widths and heights' },
  { id: 'til', cat: 'words', t: 'TIL: today I learned', e: 1,
    p: 'Tiny notes on things you learned. Low pressure, high charm, great for job hunting.',
    h: 'a folder of markdown files, newest first' },
  { id: 'explainers', cat: 'words', t: 'Interactive explainers', e: 3, ex: ['Bartosz Ciechanowski', 'https://ciechanow.ski/'],
    p: 'Posts with sliders and live diagrams that readers can play with.',
    h: '&lt;canvas&gt;/SVG + range inputs; one concept per figure' },
  { id: 'sidenotes', cat: 'words', t: 'Sidenotes', e: 1,
    p: 'Footnotes sit in the margin next to the line they explain, not at the bottom.',
    h: 'floated asides on wide screens that collapse inline on mobile' },
  { id: 'backlinks', cat: 'words', t: 'Backlinks', e: 2,
    p: 'Every page lists the pages that link to it. A tiny wiki of your brain.',
    h: 'a build step that scans your markdown for links' },
  { id: 'manual-of-me', cat: 'words', t: 'A manual of me', e: 1,
    p: 'How to work with you: hours, pet peeves, how you like feedback, what you’re bad at.',
    h: 'honest headings + short answers' },
  { id: 'museum', cat: 'words', t: 'Museum of small things', e: 1,
    p: 'A collection you actually keep: rocks, tickets, mugs, blurry photos of the moon.',
    h: 'photograph on one background colour so the grid looks curated' },
  { id: 'bucket-list', cat: 'words', t: 'Public bucket list', e: 1,
    p: 'Life goals with checkboxes and the date each one was done.',
    h: 'a list with &lt;s&gt; and dates; update it for years' },
  { id: 'interactive-cv', cat: 'words', t: 'An interactive CV', e: 2,
    p: 'A résumé you can explore: filter by skill, expand stories, download a plain PDF.',
    h: 'structured data (JSON) → rendered twice: interactive + print' },
  { id: 'site-changelog', cat: 'words', t: 'A changelog for the site itself', e: 1,
    p: '“v4.2: added a beetle. v4.1: fixed dark mode.” It shows the site is looked after.',
    h: 'a dated list; link it from the footer' },
  { id: 'faq', cat: 'words', t: 'Questions I get asked', e: 1,
    p: 'An FAQ about you: how you got into this, what camera you use, whether you’re hiring.',
    h: '&lt;details&gt;/&lt;summary&gt; and you’re done' },
  { id: 'obsession', cat: 'words', t: 'A page for your weird obsession', e: 1,
    p: 'Bread, beetles, bus routes. The non-work thing you could talk about for an hour gets its own corner.',
    h: 'this is the thing people will remember you for' },

  // ---------- NAVIGATION ----------
  { id: 'cmdk', cat: 'nav', t: 'Command palette', e: 2, try: 'cmdk',
    p: '⌘K to jump anywhere or run commands (“theme: dark”, “email me”). Power users love it.',
    h: 'a modal input + fuzzy filter over a list of actions' },
  { id: 'metaphor-nav', cat: 'nav', t: 'Navigation as a personal metaphor', e: 2, demo: '#cabinet',
    p: 'Projects as pinned specimens, recipes, records in a crate, stations on a map. Pick yours.',
    h: 'it should come from your real life, not from a trend' },
  { id: 'map-nav', cat: 'nav', t: 'The site as a map', e: 2,
    p: 'A hand-drawn town where each building is a section. The library is your blog.',
    h: 'one big SVG with linked groups; add hover labels' },
  { id: 'breakpoint-designs', cat: 'nav', t: 'A different design at every width', e: 2, ex: ['Lynn Fisher', 'https://lynnandtonic.com/'],
    p: 'Each screen width gets its own design, a treat for people who resize the window.',
    h: 'media queries that change the whole concept, not just the columns' },
  { id: 'yearly-redesign', cat: 'nav', t: 'Redesign every year, keep the archive', e: 3, ex: ['Lynn Fisher’s archive', 'https://lynnandtonic.com/archive/'],
    p: 'Rebuild your site each year to learn something new, and keep every old version online.',
    h: 'deploy each year’s version to /2025, /2026…' },
  { id: 'scroll-creature', cat: 'nav', t: 'Scroll progress as a creature', e: 1, demo: '#top',
    p: 'A caterpillar, train or snail inches along the top bar as you read.',
    h: 'scrollY / (scrollHeight − innerHeight) → left position' },
  { id: 'keyboard', cat: 'nav', t: 'Keyboard shortcuts', e: 1,
    p: 'j/k to move between posts, ? to show help, g then h to go home.',
    h: 'one keydown handler; ignore it while the visitor is typing in an input' },
  { id: 'random-page', cat: 'nav', t: '“Take me somewhere” button', e: 1, try: 'random',
    p: 'A random-page button. Great for sites with lots of notes, photos or posts.',
    h: 'pick from a list of URLs generated at build time' },
  { id: 'idea-index', cat: 'nav', t: 'A floating index', e: 1, demo: '#top',
    p: 'A small drawer listing everything on the page, with jump links and actions.',
    h: 'a fixed button + a list generated from your sections' },
  { id: 'reading-toc', cat: 'nav', t: 'A table of contents that follows you', e: 1,
    p: 'A sticky contents list that highlights the section you’re reading.',
    h: 'IntersectionObserver on headings → toggle an active class' },

  // ---------- LOOK ----------
  { id: 'themes', cat: 'look', t: 'Themes with personality', e: 1, demo: '#top',
    p: 'Not just light/dark. Paper, Night and Risograph, or your favourite album covers.',
    h: 'every colour is a <b>CSS variable</b>; a theme is one attribute on &lt;html&gt;' },
  { id: 'print-texture', cat: 'look', t: 'Print textures & misregistration', e: 1, demo: '#top',
    p: 'Paper grain, riso ink overlap and slightly offset colour layers. It makes the screen feel like a thing you could touch.',
    h: 'an SVG feTurbulence noise overlay + an offset text-shadow' },
  { id: 'visitor-color', cat: 'look', t: 'Visitors pick the accent colour', e: 1, try: 'accent',
    p: 'A tiny colour picker that recolours your site for that visitor and remembers it.',
    h: '&lt;input type="color"&gt; → document.documentElement.style.setProperty' },
  { id: 'handwriting-font', cat: 'look', t: 'Your handwriting as a font', e: 1, ex: ['Calligraphr', 'https://www.calligraphr.com/'],
    p: 'Turn your actual handwriting into a web font for notes and annotations.',
    h: 'fill in a template, scan it, export a font file' },
  { id: 'seasonal', cat: 'look', t: 'Seasonal weather', e: 1, try: 'snow',
    p: 'Snow in December, leaves in October, the occasional cherry blossom.',
    h: 'pick an effect by month; keep it subtle and respect reduced-motion' },
  { id: 'font-playground', cat: 'look', t: 'Variable-font playground', e: 1,
    p: 'Sliders that let visitors play with the weight, width and wonk of your display font.',
    h: 'range inputs bound to font-variation-settings' },
  { id: 'hand-drawn', cat: 'look', t: 'Hand-drawn annotations', e: 1,
    p: 'Scribbled underlines, circles and arrows instead of perfect CSS borders.',
    h: 'SVG paths you drew, or the <b>Rough Notation</b> library' },
  { id: 'ascii', cat: 'look', t: 'ASCII art', e: 1,
    p: 'Your logo, portrait or a little scene made entirely of characters.',
    h: 'a &lt;pre&gt; block; there are image-to-ASCII converters online' },
  { id: 'collage', cat: 'look', t: 'Collage layout', e: 2,
    p: 'Scanned paper, tape, cut-out photos and overlapping layers. Personal and hard to copy.',
    h: 'CSS grid with overlapping areas + transparent PNGs + rotate()' },
  { id: 'material', cat: 'look', t: 'Make the page a material', e: 1, demo: '#top',
    p: 'Graph paper, a notebook, a cutting mat, a receipt roll. Pick a surface and commit.',
    h: 'background gradients for grids and lines; one texture is plenty' },
  { id: 'one-color', cat: 'look', t: 'One colour, used bravely', e: 1,
    p: 'Pick one loud colour and use it everywhere. It’s instantly memorable.',
    h: 'a single --accent variable; everything else is ink and paper' },

  // ---------- YOUR STORY & EXPERIENCE ----------
  { id: 'trail', cat: 'story', t: 'A trail that draws itself', e: 2, demo: '#trail',
    p: 'Your timeline as a winding path that draws itself as you scroll. A little character walks the tip and each stop lights up.',
    h: 'SVG path + <b>getTotalLength()</b>; set stroke-dashoffset from scroll progress' },
  { id: 'character-sheet', cat: 'story', t: 'About me as a character sheet', e: 2, demo: '#skills',
    p: 'You as a game character: class, level, stats (Curiosity 10, Stealth 2), an XP bar, and an inventory of your tools.',
    h: 'CSS grid + block bars; the XP bar can fill as visitors scroll' },
  { id: 'skill-tree', cat: 'story', t: 'A skill tree', e: 2, demo: '#skills',
    p: 'Skills as an unlockable tree that shows what you know AND what you’re learning next. Honest and fun.',
    h: 'absolutely positioned nodes + SVG lines; a Set of “owned” skills' },
  { id: 'quest-log', cat: 'story', t: 'Experience as a quest log', e: 1,
    p: 'Jobs and clubs as completed quests, with rewards (skills earned) and side quests (hobbies).',
    h: 'same data as a CV. Change the words: Quest, Reward, Party members' },
  { id: 'level-select', cat: 'story', t: 'Level-select timeline', e: 2,
    p: '“World 1-1: primary school. World 3-2: first job.” Each chapter of your life is a level on a map. Future levels are locked “???”.',
    h: 'a horizontal map with nodes on a dotted path; overflow-x: auto + scroll-snap' },
  { id: 'life-weeks', cat: 'story', t: 'Your life in weeks', e: 1, demo: '#weeks', ex: ['Cory Zue', 'https://www.coryzue.com/writing/life-in-weeks/'],
    p: 'Every week of your life as a tiny dot, with the weeks where something happened highlighted. Hover one to see what it was.',
    h: '52 dots per row; for speed, draw all the dots as one SVG &lt;path&gt;' },
  { id: 'git-log', cat: 'story', t: 'Your life as a git log', e: 1,
    p: '<code>feat: moved to Lisbon</code> · <code>fix: learned to cook</code> · <code>merge: joined the robotics team</code>',
    h: 'monospace list, fake 7-character hashes, branch lines in CSS' },
  { id: 'clothesline', cat: 'story', t: 'Polaroids on a string', e: 1,
    p: 'Milestones as photos pegged on a washing line that sways when you hover.',
    h: 'a curved SVG string + rotated cards with a gentle swing keyframe' },
  { id: 'chapters', cat: 'story', t: 'Contents page of your life', e: 1,
    p: '“Chapter 1: The Shoebox Beetle … 3”. Your story as a book’s table of contents, with dotted leaders.',
    h: 'flex rows with a dotted border spacer between title and page number' },
  { id: 'scrub-timeline', cat: 'story', t: 'A timeline you scrub like a video', e: 2,
    p: 'Drag a playhead across the years and the page changes: photo, colours, even the music.',
    h: '&lt;input type="range"&gt; → swap content and CSS variables per year' },
  { id: 'places-map', cat: 'story', t: 'Map of places you’ve lived', e: 2,
    p: 'Pins and a dotted line connecting every place you’ve lived, studied or loved.',
    h: 'a hand-drawn SVG map (no API!) or Leaflet + OpenStreetMap' },
  { id: 'wrapped', cat: 'story', t: 'Your year, “Wrapped”', e: 2, demo: '#wrapped',
    p: 'Tap-through story slides: one huge number per slide (books read, games finished, bugs counted), loud colours, and a summary card at the end.',
    h: 'an array of slide objects; count-up numbers with requestAnimationFrame; tap left/right halves' },
  { id: 'then-now', cat: 'story', t: 'Then vs. now', e: 1, demo: '#thennow',
    p: 'Your first drawing next to your latest one. First website vs. this one. Growth is a great story.',
    h: 'side-by-side cards or a before/after slider' },
  { id: 'firsts', cat: 'story', t: 'A list of firsts', e: 1,
    p: 'First website, first paycheck, first time on stage. Tiny, specific and memorable.',
    h: 'a simple dated list. Specific details are what make it charming' },
  { id: 'learning-now', cat: 'story', t: 'What I’m learning (in public)', e: 1,
    p: 'Things you’re learning right now, with honest progress and links to whatever helped.',
    h: '&lt;progress&gt; elements + one sentence each. Update it monthly' },
  { id: 'small-wins', cat: 'story', t: 'Small wins wall', e: 1,
    p: 'Things you’re proud of that will never go on a CV: fixed a bike, finished a 1000-piece puzzle, made someone laugh.',
    h: 'sticky-note grid with slight random rotation' },

  // ---------- EVEN MORE (round 4) ----------
  { id: 'mood-board', cat: 'first', t: 'A mood-board homepage', e: 1, ex: ['Code Club', 'https://codeclub.org/2024/05/02/express-yourself-make-a-mood-board-webpage-in-your-code-club'],
    p: 'Your homepage is a collage of the things you love: photos, colours, quotes, song titles. It looks like your bedroom wall.',
    h: 'CSS grid with grid-row/column spans, a few rotated items, object-fit: cover' },
  { id: 'trading-card', cat: 'first', t: 'You, as a trading card', e: 1,
    p: 'A holographic card with your stats, a special move, and a rarity. It tilts and shimmers under the cursor.',
    h: 'rotateX/Y from pointer position; a moving conic-gradient overlay with mix-blend-mode for the foil' },
  { id: 'fridge-poetry', cat: 'people', t: 'Fridge-magnet poetry', e: 1,
    p: 'A pile of word magnets that visitors drag around to write tiny poems. Your about section, but remixable.',
    h: 'draggable spans (pointer events); save positions to localStorage' },
  { id: 'blinkies', cat: 'look', t: 'Blinkies & badge shuffle', e: 1, ex: ['32-Bit Cafe', 'https://32bit.cafe/websiteideas/'],
    p: 'A strip of tiny 150×20 animated badges saying what you’re into. They shuffle into a new order on every visit.',
    h: 'make them with a blinkie generator; shuffle the &lt;img&gt;s with a 5-line Fisher–Yates' },
  { id: 'status-widget', cat: 'alive', t: 'A one-line status', e: 1,
    p: '“currently: revising for chem, listening to the same song 40 times.” A tiny status box you update from your phone.',
    h: 'a hosted status service in an iframe, or a status.json you edit on GitHub' },
  { id: 'long-scroll', cat: 'motion', t: 'The never-ending scroll joke', e: 1,
    p: 'Something that keeps getting longer as you scroll: a giraffe neck, a noodle, your list of unfinished projects.',
    h: 'a scroll listener that stretches one element’s height; a punchline at the very bottom' },
  { id: 'recipe-me', cat: 'story', t: 'About me as a recipe', e: 1,
    p: '“Ingredients: 2 cups of curiosity, 1 skateboard, a pinch of chaos. Method: leave in a garage for 15 years.”',
    h: 'a recipe card layout; a servings slider that scales the silly quantities' },
  { id: 'room-tour', cat: 'nav', t: 'Explore my room', e: 2,
    p: 'An illustrated room where each object is a link: the guitar opens music, the desk opens projects, the bed is “about”.',
    h: 'one image + absolutely positioned hotspots; or an SVG with clickable groups' },

  // ---------- MORE GAMES & OLD-WEB ----------
  { id: 'xp-bar', cat: 'eggs', t: 'An XP bar for visitors', e: 1, demo: '#skills',
    p: 'Visitors earn XP as they scroll and “level up” your site. Silly and satisfying.',
    h: 'add scroll distance to a counter; toast at each threshold' },
  { id: 'dialogue-box', cat: 'eggs', t: 'RPG dialogue boxes', e: 1,
    p: 'Your intro appears letter by letter in a chunky box with a blinking ▼. Click to continue.',
    h: 'a typewriter effect + click/space to advance through lines' },
  { id: 'virtual-pet', cat: 'eggs', t: 'A virtual pet', e: 2, demo: '#pet',
    p: 'A tiny pet that lives on your site. Visitors can feed it, and it gets sad if nobody comes by.',
    h: 'hunger/happiness numbers that drop over time; localStorage (or a server so it’s shared)' },
  { id: 'loading-tips', cat: 'eggs', t: 'Loading-screen tips', e: 1,
    p: '“TIP: Wren replies faster to emails that mention beetles.” A fake loading bar with helpful nonsense.',
    h: 'show it for one second only, or on purpose as a joke' },
  { id: 'speedrun', cat: 'eggs', t: 'Speedrun timer', e: 1, demo: '#colophon',
    p: 'A timer in the corner: “any% to contact page: 00:43”, or race to unlock every achievement. Splits and a saved personal best.',
    h: 'performance.now() + IntersectionObserver on the contact section' },
  { id: 'boss-fight', cat: 'people', t: 'Contact form boss fight', e: 2,
    p: 'A “Contact” boss appears with an HP bar. Every field you fill deals damage, and sending defeats it.',
    h: 'HP = number of empty required fields; shake animation on each hit' },
  { id: 'platformer', cat: 'first', t: 'Platformer walk-through', e: 3,
    p: 'A little character walks, jumps and sits between sections as you scroll, like a side-scrolling game.',
    h: 'scroll-linked sprite position + CSS <b>steps()</b> for walk-cycle frames' },
  { id: 'pixel-avatar', cat: 'first', t: 'Pixel-art self-portrait', e: 1, demo: '#skills',
    p: 'Draw yourself on a 12×12 grid. Charming, easy, and you can make seasonal versions.',
    h: 'a string map (“..hhhh..”) → SVG rects with shape-rendering: crispEdges' },
  { id: 'cartridges', cat: 'work', t: 'Projects as game cartridges', e: 2,
    p: 'Each project is a cartridge or game box on a shelf. Pick one and it “boots up” into the case study.',
    h: '3D-ish boxes with CSS transforms + a short boot animation' },
  { id: 'shrine', cat: 'words', t: 'A shrine to something you love', e: 1, ex: ['owl’s guide to webshrines', 'https://melonland.net/zine/issue-1/articles/shrineguide/'],
    p: 'A whole page devoted to one thing: a band, a game, a species of moth. Facts, fan art and links.',
    h: 'give it its own layout and colours, totally different from the rest of your site' },
  { id: 'stamps', cat: 'look', t: 'Stamps & blinkies collection', e: 1, ex: ['32-Bit Cafe ideas list', 'https://32bit.cafe/websiteideas/'],
    p: 'Tiny graphics that say things about you, collected like stickers on a laptop.',
    h: 'image-rendering: pixelated; always credit the original artists' },
  { id: 'colophon', cat: 'words', t: 'A colophon', e: 1, demo: '#colophon',
    p: 'How the site was made: fonts, tools, hosting, and what inspired it. Other makers love reading these.',
    h: 'a short page or footer section. Link the fonts and tools you used' },
  { id: 'school-work', cat: 'work', t: 'Best things I made at school', e: 1,
    p: 'Projects, essays, science-fair boards, art class pieces. It all counts as a portfolio!',
    h: 'photograph physical work on a plain background; add one line of context each' },
];

const SOURCES = [
  ['The Whimsical Web', 'https://mxb.dev/blog/the-whimsical-web/', 'a curated list of sites with an extra bit of fun'],
  ['nownownow.com', 'https://nownownow.com/', 'directory of /now pages'],
  ['uses.tech', 'https://uses.tech/', 'directory of /uses pages'],
  ['Lynn Fisher', 'https://lynnandtonic.com/', 'yearly redesigns, a different design at every breakpoint'],
  ['Bruno Simon', 'https://bruno-simon.com/', '3D drive-around portfolio'],
  ['Maggie Appleton', 'https://maggieappleton.com/garden', 'the classic digital garden'],
  ['Bartosz Ciechanowski', 'https://ciechanow.ski/', 'interactive explainers'],
  ['Cassie Evans on CodePen', 'https://codepen.io/cassie-codes', 'animated SVG + playful motion'],
  ['Josh W. Comeau', 'https://www.joshwcomeau.com/', 'whimsy, sound and interactive blog posts'],
  ['neal.fun', 'https://neal.fun/', 'a whole site of little web toys'],
  ['XXIIVV webring', 'https://webring.xxiivv.com/', 'an active webring of personal sites'],
  ['Easter-egg ideas (DEV)', 'https://dev.to/rose/playing-with-easter-eggs-ideas-for-making-your-website-more-fun-1p0p', 'a developer’s “fun mode”, plus readers’ ideas'],
  ['Little things on my personal site', 'https://css-tricks.com/little-things-on-my-personal-site/', 'small personal touches (CSS-Tricks)'],
  ['Ways to hide easter eggs', 'https://bryanbraun.com/2018/04/01/several-ways-to-hide-easter-eggs-on-your-website', 'URL, keyboard and console tricks'],
  ['32-Bit Cafe: website ideas', 'https://32bit.cafe/websiteideas/', 'a long list of small-web page ideas'],
  ['Guide to webshrines', 'https://melonland.net/zine/issue-1/articles/shrineguide/', 'how to make a shrine page'],
  ['Life in weeks (Cory Zue)', 'https://www.coryzue.com/writing/life-in-weeks/', 'a whole life as a dot grid'],
  ['RPG portfolio write-up', 'https://javascript.plainenglish.io/i-got-tired-of-boring-portfolio-websites-so-i-built-mine-as-an-rpg-game-using-only-html-css-7a903ad20c4f', 'a portfolio as an RPG world: zones, battle log, artifact hall'],
];

const RECIPES = [
  { name: 'The Minimalist', c: '#1b1a16', blurb: 'Quiet, confident, all about the words.', ids: ['one-sentence', 'view-transitions', 'now-page', 'local-time', 'sidenotes'] },
  { name: 'The Collector', c: '#c89b6d', blurb: 'Your site as a cabinet of things you love.', ids: ['metaphor-nav', 'bookshelf', 'museum', 'garden', 'tilt'] },
  { name: 'The Show-off', c: '#3b82f6', blurb: 'For people who want their work to move.', ids: ['reactive-name', 'recorded-demos', 'scrollytelling', 'cmdk', 'before-after'] },
  { name: 'The Neighbour', c: '#a855f7', blurb: 'Old-web friendly. Links out, invites in.', ids: ['guestbook', 'webring', '88x31', 'blogroll', 'hit-counter'] },
  { name: 'The Weirdo', c: '#d2281a', blurb: 'Rewards the curious. Best with a strong core site.', ids: ['critter', 'terminal', 'text-only', '404-game', 'tab-title'] },
  { name: 'The Builder', c: '#2e6a4e', blurb: 'For people who make tools and apps.', ids: ['live-playground', 'til', 'last-updated', 'project-changelog', 'uses-page'] },
  { name: 'The Gamer', c: '#7c3aed', blurb: 'Your site is a game and every visitor is player 2.', ids: ['character-sheet', 'skill-tree', 'achievements', 'dialogue-box', 'level-select', '404-game'] },
  { name: 'The Storyteller', c: '#0f766e', blurb: 'Your journey is the main character.', ids: ['trail', 'chapters', 'then-now', 'firsts', 'scrollytelling'] },
  { name: 'The Student', c: '#ff9b6b', blurb: 'Perfect first site: small, honest, growing.', ids: ['school-work', 'learning-now', 'now-page', 'small-wins', 'guestbook'] },
];

/* ========================================================= */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const byId = Object.fromEntries(IDEAS.map((x) => [x.id, x]));
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const strip = (h) => h.replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');

function toast(msg, ms = 2800) {
  const t = $('.toast');
  t.textContent = msg; t.classList.add('show');
  clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove('show'), ms);
}

/* ---------- theme (shared with the demo site) ---------- */
function setTheme(t) {
  document.documentElement.dataset.theme = t;
  localStorage.setItem('wren-theme', t);
  $$('[data-set-theme]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.setTheme === t));
}
setTheme(localStorage.getItem('wren-theme') || 'paper');
$$('[data-set-theme]').forEach((b) => (b.onclick = () => setTheme(b.dataset.setTheme)));

/* ---------- shortlist ---------- */
const PLAN_KEY = 'idea-library-plan';
const plan = new Set(JSON.parse(localStorage.getItem(PLAN_KEY) || '[]').filter((id) => byId[id]));
function savePlan() { localStorage.setItem(PLAN_KEY, JSON.stringify([...plan])); renderPlan(); }
function toggleStar(id, force) {
  const on = force ?? !plan.has(id);
  on ? plan.add(id) : plan.delete(id);
  const card = $(`.idea[data-id="${id}"]`);
  card?.classList.toggle('starred', on);
  const s = card && $('.star', card);
  if (s) { s.setAttribute('aria-pressed', on); s.textContent = on ? '★' : '☆'; }
  const btn = $('.shortlist-btn');
  btn.classList.remove('bump'); void btn.offsetWidth; btn.classList.add('bump');
  savePlan();
  if (filters.flags.has('starred')) apply();
}
function renderPlan() {
  $('.js-plan-count').textContent = plan.size;
  const list = $('.plan-list');
  list.innerHTML = [...plan].map((id) => {
    const x = byId[id];
    return `<li data-id="${id}"><button aria-label="remove" data-rm="${id}">×</button>${esc(x.t)}<small>${CATS[x.cat].name} · ${'●'.repeat(x.e)}${x.needs ? ' · ' + x.needs : ''}</small></li>`;
  }).join('');
  if (plan.size > 7) list.insertAdjacentHTML('beforeend', `<li class="warn mono small">That’s ${plan.size} ideas. Remember the rule: pick 2–3 to build first.</li>`);
  $('.plan-empty').hidden = plan.size > 0;
  window.updatePrompt?.();
}
$('.plan-list').addEventListener('click', (e) => { const id = e.target.dataset.rm; if (id) toggleStar(id, false); });
$('.js-open-plan').onclick = () => ($('.plan').hidden = !$('.plan').hidden);
$('.js-close-plan').onclick = () => ($('.plan').hidden = true);
$('.js-clear-plan').onclick = () => { [...plan].forEach((id) => toggleStar(id, false)); };
const about = $('.js-plan-about');
about.value = localStorage.getItem(PLAN_KEY + '-about') || '';
about.oninput = () => { localStorage.setItem(PLAN_KEY + '-about', about.value); window.syncAbout?.(about.value); };
function planText() {
  return `MY SITE PLAN${about.value ? ' — about ' + about.value : ''}\n\n` + [...plan].map((id, i) => {
    const x = byId[id];
    return `${i + 1}. ${x.t} [${CATS[x.cat].name}, effort ${'●'.repeat(x.e)}${x.needs ? ', needs ' + x.needs : ''}]\n   ${x.p}\n   How: ${strip(x.h)}`;
  }).join('\n\n');
}
$('.js-copy').onclick = async () => {
  if (!plan.size) return toast('star a few ideas first');
  try { await navigator.clipboard.writeText(planText()); toast('copied! paste it into your notes'); }
  catch { toast('clipboard blocked; try “Print plan” instead'); }
};
function printPlan() {
  $('.print-plan').innerHTML = `<h1>My site plan</h1><p class="about">${about.value ? 'A site about ' + esc(about.value) : 'A site about ______________________'}</p>
    <ol>${[...plan].map((id) => { const x = byId[id]; return `<li><b>${esc(x.t)}</b> <small>${CATS[x.cat].name} · effort ${'●'.repeat(x.e)}${x.needs ? ' · needs ' + x.needs : ''}</small>${x.p}<small>How: ${esc(strip(x.h))}</small></li>`; }).join('') || '<li>(no ideas starred yet; this is the print-only surprise!)</li>'}</ol>
    <div class="boxes"><div>Build first:</div><div>Maybe later:</div><div>My one weird obsession:</div><div>Sketch the homepage:</div></div>`;
  window.print();
}
$('.js-print').onclick = printPlan;

/* ---------- render cards ---------- */
const grid = $('.idea-grid');
grid.innerHTML = IDEAS.map((x, i) => {
  const c = CATS[x.cat];
  return `<article class="idea${plan.has(x.id) ? ' starred' : ''}" data-id="${x.id}" style="--c:${c.c}">
    <div class="idea-top"><span class="cat">${c.name}</span><span>#${String(i + 1).padStart(3, '0')}</span></div>
    <h3>${x.t}</h3>
    <p class="pitch">${x.p}</p>
    <p class="how">${x.h}</p>
    ${x.ex ? `<p class="ex">seen at: <a href="${x.ex[1]}" target="_blank" rel="noopener">${x.ex[0]} ↗</a></p>` : ''}
    <div class="idea-foot">
      <span class="effort" title="effort">${'●'.repeat(x.e)}<i>${'●'.repeat(3 - x.e)}</i></span>
      ${x.needs ? `<span class="badge ${x.needs}">${x.needs}</span>` : ''}
      <span class="idea-actions">
        ${x.try ? `<button class="try" data-try="${x.try}">▶ try</button>` : ''}
        ${x.demo ? `<a class="see" href="index.html${x.demo}">see it →</a>` : ''}
        <button class="star" aria-pressed="${plan.has(x.id)}" aria-label="shortlist ${esc(x.t)}">${plan.has(x.id) ? '★' : '☆'}</button>
      </span>
    </div>
  </article>`;
}).join('');
$$('.js-total').forEach((el) => (el.textContent = IDEAS.length));
grid.addEventListener('click', (e) => {
  const card = e.target.closest('.idea'); if (!card) return;
  if (e.target.closest('.star')) toggleStar(card.dataset.id);
  const t = e.target.closest('[data-try]');
  if (t) TRY[t.dataset.try]?.(t);
});

/* ---------- filters ---------- */
const filters = { cat: null, effort: new Set(), flags: new Set(), q: '' };
const counts = {};
IDEAS.forEach((x) => (counts[x.cat] = (counts[x.cat] || 0) + 1));
$('.js-cats').innerHTML = `<button class="chip" data-cat="" aria-pressed="true">all<sup>${IDEAS.length}</sup></button>` +
  Object.entries(CATS).map(([k, v]) => `<button class="chip" data-cat="${k}" aria-pressed="false" style="--c:${v.c}"><span class="dot"></span>${v.name}<sup>${counts[k]}</sup></button>`).join('');

function matches(x) {
  if (filters.cat && x.cat !== filters.cat) return false;
  if (filters.effort.size && !filters.effort.has(x.e)) return false;
  if (filters.flags.has('static') && x.needs === 'server') return false;
  if (filters.flags.has('demo') && !x.demo) return false;
  if (filters.flags.has('try') && !x.try) return false;
  if (filters.flags.has('starred') && !plan.has(x.id)) return false;
  if (filters.q) {
    const hay = (x.t + ' ' + x.p + ' ' + strip(x.h) + ' ' + CATS[x.cat].name + ' ' + (x.ex?.[0] || '')).toLowerCase();
    return filters.q.split(/\s+/).every((w) => hay.includes(w));
  }
  return true;
}
function apply() {
  const cards = $$('.idea', grid);
  const first = new Map(cards.map((c) => [c, c.getBoundingClientRect()]));
  let n = 0;
  cards.forEach((c) => { const ok = matches(byId[c.dataset.id]); c.hidden = !ok; if (ok) n++; });
  if (n < 60) cards.forEach((c) => {           // FLIP (skip when lots move, to stay smooth)
    if (c.hidden) return;
    const f = first.get(c), l = c.getBoundingClientRect();
    if (!f.width) c.animate([{ opacity: 0, transform: 'scale(.95)' }, { opacity: 1, transform: 'none' }], { duration: 300, easing: 'ease-out' });
    else if (f.left !== l.left || f.top !== l.top) c.animate([{ transform: `translate(${f.left - l.left}px,${f.top - l.top}px)` }, { transform: 'none' }], { duration: 420, easing: 'cubic-bezier(.2,.8,.2,1)' });
  });
  $('.js-shown').textContent = n;
  $('.empty').hidden = n > 0;
}
$('.js-cats').addEventListener('click', (e) => {
  const b = e.target.closest('[data-cat]'); if (!b) return;
  filters.cat = b.dataset.cat || null;
  $$('[data-cat]').forEach((x) => x.setAttribute('aria-pressed', x === b));
  apply();
});
$$('[data-effort], [data-flag]').forEach((b) => (b.onclick = () => {
  const set = b.dataset.effort ? filters.effort : filters.flags;
  const v = b.dataset.effort ? +b.dataset.effort : b.dataset.flag;
  set.has(v) ? set.delete(v) : set.add(v);
  b.setAttribute('aria-pressed', set.has(v));
  apply();
}));
let qt;
$('.js-search').addEventListener('input', (e) => { clearTimeout(qt); qt = setTimeout(() => { filters.q = e.target.value.trim().toLowerCase(); apply(); }, 120); });

/* ---------- recipes ---------- */
$('.recipes').innerHTML = RECIPES.map((r, i) => `<button class="recipe" data-r="${i}">
  <span class="swatch" style="background:${r.c}"></span>
  <h3>${r.name}</h3><p>${r.blurb}</p>
  <ul>${r.ids.map((id) => `<li>${byId[id].t}</li>`).join('')}</ul>
  <span class="go">★ shortlist these →</span></button>`).join('');
$('.recipes').addEventListener('click', (e) => {
  const b = e.target.closest('.recipe'); if (!b) return;
  const r = RECIPES[b.dataset.r];
  r.ids.forEach((id) => toggleStar(id, true));
  $('.plan').hidden = false;
  toast(`${r.name}: ${r.ids.length} ideas added to your shortlist`);
});

/* ---------- sources ---------- */
$('.source-grid').innerHTML = SOURCES.map(([n, u, d]) => `<a href="${u}" target="_blank" rel="noopener"><b>${n} ↗</b><span>${d}</span></a>`).join('');

/* ---------- jump / surprise ---------- */
function jumpTo(id) {
  const card = $(`.idea[data-id="${id}"]`);
  if (card.hidden) { // reset filters so it's visible
    filters.cat = null; filters.effort.clear(); filters.flags.clear(); filters.q = ''; $('.js-search').value = '';
    $$('[data-cat]').forEach((x) => x.setAttribute('aria-pressed', x.dataset.cat === ''));
    $$('[data-effort], [data-flag]').forEach((x) => x.setAttribute('aria-pressed', 'false'));
    apply();
  }
  card.scrollIntoView({ behavior: 'smooth', block: 'center' });
  card.classList.remove('flash'); void card.offsetWidth; card.classList.add('flash');
}
function surprise() {
  const pool = IDEAS.filter((x) => !$(`.idea[data-id="${x.id}"]`).hidden);
  const x = (pool.length ? pool : IDEAS)[Math.floor(Math.random() * (pool.length || IDEAS.length))];
  jumpTo(x.id);
}
$('.js-surprise').onclick = surprise;

/* ---------- command palette ---------- */
const pal = $('.palette'), pin = $('.palette-input'), plist = $('.palette-list');
let psel = 0, presults = [];
function openPalette() { pal.hidden = false; pin.value = ''; renderPalette(); pin.focus(); }
function closePalette() { pal.hidden = true; }
function renderPalette() {
  const q = pin.value.trim().toLowerCase();
  presults = IDEAS.filter((x) => !q || (x.t + ' ' + x.p + ' ' + CATS[x.cat].name).toLowerCase().includes(q)).slice(0, 40);
  psel = Math.min(psel, Math.max(0, presults.length - 1));
  plist.innerHTML = presults.map((x, i) => `<li data-i="${i}" class="${i === psel ? 'sel' : ''}">${esc(x.t)}<span>${CATS[x.cat].name}</span></li>`).join('') || '<li>nothing. try another word</li>';
  plist.querySelector('.sel')?.scrollIntoView({ block: 'nearest' });
}
pin.addEventListener('input', () => { psel = 0; renderPalette(); });
pin.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowDown') { psel = Math.min(presults.length - 1, psel + 1); renderPalette(); e.preventDefault(); }
  if (e.key === 'ArrowUp') { psel = Math.max(0, psel - 1); renderPalette(); e.preventDefault(); }
  if (e.key === 'Enter' && presults[psel]) { closePalette(); jumpTo(presults[psel].id); }
  if (e.key === 'Escape') closePalette();
});
plist.addEventListener('click', (e) => { const li = e.target.closest('[data-i]'); if (li) { closePalette(); jumpTo(presults[li.dataset.i].id); } });
pal.addEventListener('click', (e) => { if (e.target === pal) closePalette(); });
$('.js-palette').onclick = openPalette;
addEventListener('keydown', (e) => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); pal.hidden ? openPalette() : closePalette(); return; }
  if (e.target.matches('input, textarea')) return;
  if (e.key === 'r' && !e.metaKey && !e.ctrlKey) surprise();
  if (e.key === 'Escape') { $('.plan').hidden = true; }
});

/* =========================================================
   TRY-IT mini demos (each is self-contained, so copy one into your site)
   ========================================================= */
let audioCtx, soundOn = false;
function blip(freq = 660) {
  audioCtx ||= new AudioContext();
  const o = audioCtx.createOscillator(), g = audioCtx.createGain();
  o.type = 'triangle'; o.frequency.value = freq;
  g.gain.setValueAtTime(0.12, audioCtx.currentTime);
  g.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.12);
  o.connect(g).connect(audioCtx.destination); o.start(); o.stop(audioCtx.currentTime + 0.13);
}
document.addEventListener('click', (e) => { if (soundOn && e.target.closest('button, a')) blip(500 + Math.random() * 400); });

const TRY = {
  scramble() {
    const el = $('.js-scramble');
    el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    const nodes = [];
    (function walk(n) { n.childNodes.forEach((c) => (c.nodeType === 3 ? nodes.push(c) : walk(c))); })(el);
    const orig = nodes.map((n) => n.textContent);
    const glyphs = '!<>-_\\/[]{}—=+*^?#abcdefghijklmnopqrstuvwxyz';
    let f = 0;
    const tick = () => {
      nodes.forEach((n, k) => {
        n.textContent = [...orig[k]].map((ch, i) => (ch === ' ' || i < f - k * 4 ? ch : glyphs[Math.floor(Math.random() * glyphs.length)])).join('');
      });
      if (++f < 60) requestAnimationFrame(() => setTimeout(tick, 25)); else nodes.forEach((n, k) => (n.textContent = orig[k]));
    };
    tick();
  },
  greeting() {
    const h = new Date().getHours();
    toast(h < 5 ? 'Up late too? Same.' : h < 12 ? 'Good morning ☀️ Coffee first.' : h < 17 ? 'Good afternoon. Hope lunch was good.' : h < 22 ? 'Good evening ✨' : 'It’s late. This site will still be here tomorrow.', 4000);
  },
  tabtitle(btn) {
    if (TRY._tab) return toast('already on. Switch tabs and look!');
    const orig = document.title;
    TRY._tab = true;
    document.addEventListener('visibilitychange', () => { document.title = document.hidden ? '👀 come back… the beetles miss you' : orig; });
    btn.textContent = '✓ on';
    toast('now switch to another tab and look at this one’s title');
  },
  favicon(btn) {
    const link = $('link[rel=icon]');
    const draw = () => {
      const c = document.createElement('canvas'); c.width = c.height = 64;
      const x = c.getContext('2d'), d = new Date();
      x.fillStyle = '#ff4a1c'; x.beginPath(); x.arc(32, 32, 30, 0, 7); x.fill();
      x.strokeStyle = '#fff'; x.lineCap = 'round';
      const hand = (a, len, w) => { x.lineWidth = w; x.beginPath(); x.moveTo(32, 32); x.lineTo(32 + Math.sin(a) * len, 32 - Math.cos(a) * len); x.stroke(); };
      hand(((d.getHours() % 12) + d.getMinutes() / 60) / 12 * Math.PI * 2, 14, 6);
      hand(d.getMinutes() / 60 * Math.PI * 2, 22, 4);
      link.href = c.toDataURL();
    };
    draw(); clearInterval(TRY._fav); TRY._fav = setInterval(draw, 30000);
    btn.textContent = '✓ on';
    toast('look at the tab icon: it’s a live clock now');
  },
  cursor(btn) {
    const on = document.body.classList.toggle('fx-bugcursor');
    btn.textContent = on ? '✓ on' : '▶ try';
    toast(on ? 'your cursor is a ladybug now' : 'cursor back to normal');
  },
  sound(btn) {
    soundOn = !soundOn;
    btn.textContent = soundOn ? '🔊 on' : '▶ try';
    if (soundOn) blip(880);
    toast(soundOn ? 'click any button or link. Made with the Web Audio API, no files' : 'muted');
  },
  print: () => printPlan(),
  gravity() {
    const cards = $$('.idea:not([hidden])', grid).filter((c) => { const r = c.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight; });
    cards.forEach((c) => {
      c.classList.add('fall');
      c.style.transform = `translateY(${innerHeight + 200}px) rotate(${(Math.random() * 80 - 40).toFixed(0)}deg)`;
    });
    toast('oops');
    setTimeout(() => cards.forEach((c) => { c.style.transition = 'transform .8s cubic-bezier(.2,1.4,.4,1)'; c.style.transform = ''; }), 1600);
    setTimeout(() => cards.forEach((c) => { c.classList.remove('fall'); c.style.transition = ''; }), 2600);
  },
  textonly() {
    const sheets = [...document.styleSheets];
    sheets.forEach((s) => (s.disabled = true));
    const b = document.createElement('button');
    b.textContent = '← restore styles';
    b.style.cssText = 'position:fixed;top:10px;right:10px;z-index:999;font-size:16px';
    b.onclick = () => { sheets.forEach((s) => (s.disabled = false)); b.remove(); };
    document.body.prepend(b);
    scrollTo(0, 0);
  },
  spotlight() {
    if ($('.fx-spotlight')) return;
    const o = document.createElement('div'); o.className = 'fx-spotlight';
    const hint = document.createElement('div'); hint.className = 'fx-spotlight-hint'; hint.textContent = 'move the torch around · click or esc to turn the lights back on';
    document.body.append(o, hint);
    const move = (e) => { o.style.setProperty('--x', e.clientX + 'px'); o.style.setProperty('--y', e.clientY + 'px'); };
    const off = (e) => { if (e.type === 'keydown' && e.key !== 'Escape') return; o.remove(); hint.remove(); removeEventListener('pointermove', move); removeEventListener('click', off, true); removeEventListener('keydown', off); };
    addEventListener('pointermove', move);
    setTimeout(() => { addEventListener('click', off, true); addEventListener('keydown', off); }, 50);
  },
  snow() {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return toast('reduced motion is on, so no snow. That’s the respectful behaviour!');
    for (let i = 0; i < 70; i++) {
      const s = document.createElement('span'); s.className = 'fx-snow'; s.textContent = Math.random() < 0.8 ? '•' : '❄';
      s.style.left = Math.random() * 100 + 'vw';
      s.style.fontSize = 8 + Math.random() * 16 + 'px';
      s.style.setProperty('--dx', (Math.random() * 120 - 60).toFixed(0) + 'px');
      s.style.animationDuration = 4 + Math.random() * 5 + 's';
      s.style.animationDelay = Math.random() * 3 + 's';
      document.body.append(s);
      s.addEventListener('animationend', () => s.remove());
    }
    toast('it’s December, after all');
  },
  sky() {
    const h = new Date().getHours();
    const t = h >= 7 && h < 18 ? 'paper' : h >= 18 && h < 21 ? 'riso' : 'night';
    setTheme(t);
    toast(`it’s ${h}:00 where you are → “${t}” theme. A real version would use sunrise/sunset times`, 4200);
  },
  accent(btn) {
    let input = $('.fx-color');
    if (!input) {
      input = document.createElement('input'); input.type = 'color'; input.className = 'fx-color';
      input.value = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#ff4a1c';
      input.style.cssText = 'width:34px;height:26px;border:0;padding:0;background:none;vertical-align:middle;cursor:pointer';
      input.oninput = () => document.documentElement.style.setProperty('--accent', input.value);
      btn.after(input);
    }
    input.click();
    toast('pick a colour: the whole page follows');
  },
  cmdk: () => openPalette(),
  random: () => surprise(),
};

renderPlan();
apply();
