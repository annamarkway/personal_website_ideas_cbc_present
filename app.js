/* =========================================================
   Wren Okafor demo site. Every feature is a small, independent
   init function. Delete the ones you don't want.
   ========================================================= */

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const rand = (a, b) => a + Math.random() * (b - a);
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
const TZ = 'Europe/Lisbon';

function toast(msg, ms = 2600) {
  const t = $('.toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toast._t);
  toast._t = setTimeout(() => t.classList.remove('show'), ms);
}

/* ---------------------------------------------------------
   DATA (boilerplate; replace with your own)
   --------------------------------------------------------- */
const PROJECTS = [
  { title: 'Moth Atlas', year: 2026, glyph: 'M', pattern: 'dots', c1: '#1f3b2d', c2: '#ffe46b', tags: ['data', 'design', 'code', 'bugs'], desc: 'An interactive map of 2,000 moth sightings for a natural history museum.' },
  { title: 'Quiet Mode', year: 2025, glyph: 'Q', pattern: 'stripes', c1: '#ece4d2', c2: '#d9cfb8', tags: ['code', 'product'], desc: 'A browser extension that hides every like, view and follower count.' },
  { title: 'Specimen Sans', year: 2025, glyph: 'Aa', pattern: 'grid', c1: '#ff4a1c', c2: '#ff7a55', tags: ['type', 'design'], desc: 'A typeface drawn from 100 years of handwritten museum labels.' },
  { title: 'Pollinator Pulse', year: 2024, glyph: 'P', pattern: 'rings', c1: '#ffe46b', c2: '#f0c93a', tags: ['data', 'code', 'hardware', 'bugs'], desc: 'Solar sensors + dashboard counting bee visits in a community garden.' },
  { title: 'The Long Bus', year: 2024, glyph: 'L', pattern: 'waves', c1: '#2b3a67', c2: '#3c4f88', tags: ['writing', 'motion', 'design'], desc: 'A scrollytelling essay about a four-hour commute, told in stops.' },
  { title: 'Hive', year: 2023, glyph: 'H', pattern: 'checks', c1: '#f3d9b1', c2: '#ebc995', tags: ['design', 'product'], desc: 'Design system for a cooperative bank, with 140 components and one very good grid.' },
  { title: 'Field Notes', year: 2026, glyph: 'F', pattern: 'grid', c1: '#2e6a4e', c2: '#3d7d5f', tags: ['product', 'code', 'bugs'], desc: 'An offline-first notebook for ecologists working where there’s no signal.' },
  { title: 'Unbound', year: 2023, glyph: 'U', pattern: 'rings', c1: '#1b1a16', c2: '#34322b', tags: ['motion', 'type', 'code'], desc: 'Generative book covers for a small press, one seed per ISBN.' },
  { title: 'Census of Small Things', year: 2022, glyph: 'C', pattern: 'dots', c1: '#f2eee4', c2: '#d8d1bf', tags: ['writing', 'bugs', 'print'], desc: 'A risograph zine counting every insect on one city block for a year.' },
  { title: 'Latency', year: 2022, glyph: 'ms', pattern: 'stripes', c1: '#6d2e46', c2: '#7f3a55', tags: ['sound', 'code', 'data'], desc: 'A sound piece composed from server ping times across six continents.' },
  { title: 'Lab Booking', year: 2024, glyph: 'B', pattern: 'checks', c1: '#cfe3ef', c2: '#b9d4e4', tags: ['product', 'research'], desc: 'Scheduling for shared microscopes. It cut double-bookings to zero.' },
  { title: 'Span Ruler', year: 2025, glyph: 'S', pattern: 'waves', c1: '#ff9b6b', c2: '#ff8650', tags: ['print', 'code', 'bugs'], desc: 'A printable wingspan ruler with a tiny AR companion app.' },
];

const REELS = [
  { title: 'Sketch → ship in 60s', scene: 'grid', caption: 'every project starts as dots on graph paper #process', audio: 'original audio · pencil on paper', likes: 1204, dur: 7 },
  { title: 'Stag beetle timelapse', scene: 'bug', caption: '3 hours of Doris exploring a leaf, sped up. she is thriving', audio: 'Erik Satie · Gymnopédie No.1', likes: 8812, dur: 8 },
  { title: 'Specimen Sans, every glyph', scene: 'type', caption: 'drew these from museum labels written 1890–1990', audio: 'original audio · studio hum', likes: 2390, dur: 6 },
  { title: 'Pollinator Pulse, live', scene: 'bars', caption: 'real bee traffic (well, a replay) from the garden sensors', audio: 'field recording · lavender bed', likes: 642, dur: 7 },
  { title: 'Studio tour (a balcony)', scene: 'blobs', caption: 'the studio is 2m² and the light is perfect at 9am', audio: 'kitchen radio · morning show', likes: 3071, dur: 6 },
];

const SPECIMENS = [
  { no: '001', latin: 'Formica tabularis', common: 'Antsheet', year: 2024, desc: 'Spreadsheet add-on that tallies field counts.', bug: { shell: '#5b2a12', long: 1.05, spots: false } },
  { no: '002', latin: 'Coccinella notifica', common: 'Ladybug', year: 2023, desc: 'Batches all your notifications into one daily digest.', bug: { shell: '#d2281a', spots: true } },
  { no: '003', latin: 'Lucanus latencis', common: 'Pinger', year: 2022, desc: 'A CLI that pings servers and plots the result as a beetle.', bug: { shell: '#3a2116', mandibles: true, long: 1.15 } },
  { no: '004', latin: 'Chrysina pixelata', common: 'Jewel', year: 2025, desc: 'Pulls a color palette from photos of iridescent shells.', bug: { shell: '#1fa36b', metallic: true } },
  { no: '005', latin: 'Bombus asyncus', common: 'Buzz', year: 2026, desc: 'A very small job queue that fits in one file.', bug: { shell: '#f2b300', stripes: true, long: .9 } },
  { no: '006', latin: 'Carabus nocturnus', common: 'Nightshift', year: 2021, desc: 'Dark-mode bookmarklet for websites that refuse to have one.', bug: { shell: '#3b2a6b', metallic: true, long: 1.1 } },
];

const BOOKS = [
  { t: 'The Insect Societies', a: 'E. O. Wilson', c: '#2e6a4e', w: 46, h: 250, note: 'The book that made me take ants seriously, and then teams, and then systems.' },
  { t: 'Thinking with Type', a: 'Ellen Lupton', c: '#ff4a1c', w: 34, h: 210, note: 'My most-lent book. I have bought it four times.' },
  { t: 'Buzz, Sting, Bite', a: 'Anne Sverdrup-Thygeson', c: '#ffe46b', tc: '#1b1a16', w: 38, h: 220, note: 'I hand this to friends who say they hate bugs. It works about half the time.' },
  { t: 'The Design of Everyday Things', a: 'Don Norman', c: '#1b1a16', w: 44, h: 236, note: 'Every door I push the wrong way, I think of this book.' },
  { t: 'Braiding Sweetgrass', a: 'Robin Wall Kimmerer', c: '#6b8f4e', w: 40, h: 228, lean: true, note: 'Changed how I think about what we owe the things we study.' },
  { t: 'A Pattern Language', a: 'Christopher Alexander', c: '#7b3b2a', w: 58, h: 262, note: 'Way too heavy to carry and I do it anyway. I read a pattern at random most mornings.' },
  { t: 'Microinteractions', a: 'Dan Saffer', c: '#cfe3ef', tc: '#1b1a16', w: 30, h: 196, note: 'For when the small stuff matters, which is always.' },
  { t: 'The Mushroom at the End of the World', a: 'Anna Tsing', c: '#c89b6d', tc: '#1b1a16', w: 42, h: 232, note: 'A whole book about one mushroom. I loved it.' },
  { t: 'Pilgrim at Tinker Creek', a: 'Annie Dillard', c: '#2b3a67', w: 36, h: 214, note: 'The best paying-attention book there is. The praying mantis scene is something else.' },
  { t: 'Grid Systems', a: 'Josef Müller-Brockmann', c: '#f2eee4', tc: '#1b1a16', w: 48, h: 244, note: 'Strict, Swiss, and unbeatable. This page sits on a 28px grid because of it.' },
];

const FACTS = [
  'About 400,000 beetle species have been described. Roughly one in four known animal species is a beetle.',
  'Dung beetles can navigate using the Milky Way.',
  'Bombardier beetles defend themselves with a near-boiling chemical spray.',
  'Monarch butterflies migrate up to about 4,800 km (3,000 mi).',
  'Honeybees share the location of flowers with a “waggle dance.”',
  'Firefly light is almost all light and very little heat.',
  'Some dragonflies catch more than 90% of the prey they chase.',
  'Stag beetle larvae can spend up to 6 years underground eating dead wood.',
];

const IDEAS = [
  ['01', 'Cursor-reactive variable type + draggable stickers', () => go('#top')],
  ['02', 'A walking bug easter egg (click it!)', () => Bugs.summon()],
  ['03', 'Tagged portfolio with FLIP filtering', () => go('#work')],
  ['04', 'Reel-style vertical portfolio', () => go('#reels')],
  ['05', 'Recorded browser demos (Playwright-style)', () => go('#runs')],
  ['06', 'Personal-metaphor navigation (specimen cabinet)', () => go('#cabinet')],
  ['07', 'Bookshelf instead of a list', () => go('#shelf')],
  ['08', 'Doodle guestbook', () => go('#guestbook')],
  ['09', 'Postcard contact form', () => go('#contact')],
  ['10', 'Footer with a live clock, webring + hit counter', () => go('.footer')],
  ['11', 'A terminal mode (press `)', () => Terminal.open()],
  ['12', 'Theme switcher: paper / night / risograph', () => Theme.cycle()],
  ['13', 'Scroll progress as a caterpillar', () => { scrollTo({ top: document.body.scrollHeight * 0.5 }); toast('watch the top bar ↑'); }],
  ['14', 'Konami code → bug swarm (↑↑↓↓←→←→BA)', () => Bugs.swarm()],
  ['15', 'Flashlight night survey: find the hidden beetles', () => go('#night')],
  ['16', 'Experience trail that draws itself as you scroll', () => go('#trail')],
  ['17', 'RPG character sheet + skill tree', () => go('#skills')],
  ['18', 'Achievements across the whole site', () => go('.trophy-shelf')],
  ['19', 'Come-back tab title (switch tabs, then look)', () => toast('switch to another tab, then look at this one’s title')],
  ['20', 'Life in weeks: your whole story as dots', () => go('#weeks')],
  ['21', 'Then / now slider (first website vs. today)', () => go('#thennow')],
  ['22', 'A marquee of current obsessions', () => go('.marquee')],
  ['23', 'A virtual pet that gets hungry while you’re away', () => go('#pet')],
  ['24', 'Your site as a tiny OS with draggable windows', () => go('#desk')],
  ['25', 'Year in review, “Wrapped” style', () => go('#wrapped')],
  ['26', 'Speedrun the achievements (splits + PB)', () => go('.trophy-shelf')],
  ['27', 'Cassette deck of generated background music (top bar)', () => { scrollTo({ top: 0 }); setTimeout(() => Tape.open(), 300); }],
];
function go(sel) { $(sel)?.scrollIntoView({ behavior: 'smooth' }); }

/* ---------------------------------------------------------
   BUG SVG: one drawing, many species
   --------------------------------------------------------- */
let svgId = 0;
function bugSVG({ shell = '#c8361d', dark = '#1b1a16', spots = false, stripes = false, mandibles = false, metallic = false, long = 1 } = {}) {
  const id = 'b' + (svgId++);
  const ry = 23 * long, cy = 31 + ry;              // elytra
  const legs = (side) => {
    const m = side === 'L' ? (x) => x : (x) => 64 - x;
    return [
      `M${m(23)} 30 L${m(12)} 23 L${m(7)} 12`,
      `M${m(18)} 44 L${m(7)} 45 L${m(1)} 52`,
      `M${m(20)} 58 L${m(10)} 67 L${m(6)} 80`,
    ];
  };
  const [lf, lm, lb] = legs('L'), [rf, rm, rb] = legs('R');
  const leg = (d) => `<path d="${d}" />`;
  const fill = metallic ? `url(#${id}g)` : shell;
  return `<svg class="bug-svg" viewBox="0 -8 64 98" aria-hidden="true">
    <defs><linearGradient id="${id}g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset=".25" stop-color="${shell}"/><stop offset=".7" stop-color="${shell}"/><stop offset="1" stop-color="#000" stop-opacity=".8"/></linearGradient>
      <clipPath id="${id}c"><ellipse cx="32" cy="${cy}" rx="17" ry="${ry}"/></clipPath></defs>
    <g fill="none" stroke="${dark}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
      <g class="legs-a">${leg(lf)}${leg(rm)}${leg(lb)}</g>
      <g class="legs-b">${leg(rf)}${leg(lm)}${leg(rb)}</g>
      <g class="antennae" stroke-width="1.6">
        <path d="M29 9 Q24 0 17 -4"/><path d="M35 9 Q40 0 47 -4"/>
      </g>
      ${mandibles ? `<path d="M28 8 Q20 0 26 -6 M36 8 Q44 0 38 -6" stroke="${shell}" stroke-width="3.4"/>` : ''}
    </g>
    <circle cx="32" cy="14" r="7" fill="${dark}"/>
    <ellipse cx="32" cy="25" rx="12" ry="7.5" fill="${metallic ? fill : dark}"/>
    <ellipse cx="32" cy="${cy}" rx="17" ry="${ry}" fill="${fill}" stroke="${dark}" stroke-width="2"/>
    <g clip-path="url(#${id}c)">
      ${stripes ? [0, 1, 2].map((i) => `<rect x="10" y="${cy - ry * 0.45 + i * ry * 0.55}" width="44" height="${ry * 0.22}" fill="${dark}"/>`).join('') : ''}
      ${spots ? `<circle cx="24" cy="${cy - 9}" r="4" fill="${dark}"/><circle cx="40" cy="${cy - 9}" r="4" fill="${dark}"/><circle cx="23" cy="${cy + 8}" r="3.6" fill="${dark}"/><circle cx="41" cy="${cy + 8}" r="3.6" fill="${dark}"/><circle cx="32" cy="${cy - ry + 4}" r="4.5" fill="${dark}"/>` : ''}
    </g>
    <path d="M32 ${cy - ry + 2} L32 ${cy + ry - 1}" stroke="${dark}" stroke-width="1.6"/>
    <ellipse cx="25" cy="${cy - ry * 0.35}" rx="3.5" ry="${ry * 0.33}" fill="#fff" opacity=".28"/>
  </svg>`;
}

/* ---------------------------------------------------------
   THEME
   --------------------------------------------------------- */
const Theme = {
  list: ['paper', 'night', 'riso'],
  set(t) {
    if (!this.list.includes(t)) return false;
    document.documentElement.dataset.theme = t;
    localStorage.setItem('wren-theme', t);
    $$('[data-set-theme]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.setTheme === t));
    return true;
  },
  cycle() {
    const cur = document.documentElement.dataset.theme;
    this.set(this.list[(this.list.indexOf(cur) + 1) % this.list.length]);
  },
  init() {
    this.set(localStorage.getItem('wren-theme') || 'paper');
    $$('[data-set-theme]').forEach((b) => (b.onclick = () => { this.set(b.dataset.setTheme); Ach.unlock('theme'); }));
  },
};

/* ---------------------------------------------------------
   WORKSHOP NOTES + IDEAS DRAWER
   --------------------------------------------------------- */
function initNotes() {
  $$('[data-idea]').forEach((sec) => {
    const tag = document.createElement('aside');
    tag.className = 'idea-tag';
    tag.innerHTML = `<b>Idea ${sec.dataset.idea}</b>${sec.dataset.note}`;
    sec.prepend(tag);
  });
  const btn = $('.annot-toggle');
  const set = (on) => {
    document.body.classList.toggle('annotate', on);
    btn.setAttribute('aria-pressed', on);
    localStorage.setItem('wren-notes', on ? '1' : '0');
  };
  set(localStorage.getItem('wren-notes') !== '0');
  btn.onclick = () => set(!document.body.classList.contains('annotate'));
  Notes.set = set;

  // ideas drawer
  const panel = $('.ideas-panel'), open = $('.ideas-btn');
  $('.ideas-count').textContent = IDEAS.length;
  $('.ideas-list').innerHTML = IDEAS.map(([n, t], i) =>
    `<li><button data-i="${i}"><span class="n">${n}</span><span>${t}</span><span class="go">→</span></button></li>`).join('');
  $$('.ideas-list button').forEach((b) => (b.onclick = () => { IDEAS[b.dataset.i][2](); toggle(false); }));
  const toggle = (on) => { panel.hidden = !on; open.setAttribute('aria-expanded', on); };
  open.onclick = () => toggle(panel.hidden);
  document.addEventListener('click', (e) => { if (!panel.hidden && !panel.contains(e.target) && e.target !== open && !open.contains(e.target)) toggle(false); });
}
const Notes = { set: () => {} };

/* ---------------------------------------------------------
   CATERPILLAR SCROLL PROGRESS
   --------------------------------------------------------- */
function initCaterpillar() {
  const cat = $('.caterpillar');
  let t, last = 0;
  const update = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    const p = max > 0 ? scrollY / max : 0;
    cat.style.setProperty('--p', p.toFixed(4));
    cat.classList.toggle('flip', scrollY < last);
    last = scrollY;
    cat.classList.add('moving');
    clearTimeout(t);
    t = setTimeout(() => cat.classList.remove('moving'), 200);
  };
  addEventListener('scroll', update, { passive: true });
  update();
}

/* ---------------------------------------------------------
   HERO: cursor-reactive variable font + draggable stickers
   --------------------------------------------------------- */
function initHero() {
  const h = $('.hero-name');
  $$('.word', h).forEach((w) => {
    const txt = w.textContent;
    w.textContent = '';
    for (const ch of txt) {
      const s = document.createElement('span');
      s.className = 'ch';
      s.setAttribute('aria-hidden', 'true');
      s.textContent = ch;
      w.append(s);
    }
  });
  const chars = $$('.ch', h).map((el) => ({ el, w: 400 }));
  let mx = null, my = null, visible = true;
  addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') { mx = e.clientX; my = e.clientY; } });
  document.addEventListener('mouseleave', () => { mx = null; });
  new IntersectionObserver(([e]) => (visible = e.isIntersecting)).observe(h);

  const t0 = performance.now();
  (function tick(now) {
    if (visible) {
      const rects = chars.map((c) => c.el.getBoundingClientRect());   // read all…
      const t = (now - t0) / 1000;
      chars.forEach((c, i) => {                                       // …then write all
        let target;
        if (mx === null) target = 450 + 330 * Math.sin(t * 1.6 - i * 0.55);   // idle wave (touch devices)
        else {
          const r = rects[i];
          const d = Math.hypot(mx - (r.left + r.width / 2), my - (r.top + r.height / 2));
          target = 900 - (Math.min(d, 460) / 460) * 770;
        }
        c.w += (target - c.w) * (REDUCED ? 1 : 0.12);
        const soft = Math.round(100 - ((c.w - 130) / 770) * 100);
        c.el.style.fontVariationSettings = `"wght" ${c.w.toFixed(0)}, "opsz" 144, "SOFT" ${soft}, "WONK" 1`;
      });
    }
    requestAnimationFrame(tick);
  })(t0);

  // draggable stickers
  $$('.sticker').forEach((s) => {
    s.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      s.setPointerCapture(e.pointerId);
      const host = s.offsetParent.getBoundingClientRect();
      const ox = e.clientX - (s.offsetLeft + host.left);
      const oy = e.clientY - (s.offsetTop + host.top);
      s.classList.add('dragging');
      const move = (ev) => {
        s.style.left = ev.clientX - host.left - ox + 'px';
        s.style.top = ev.clientY - host.top - oy + 'px';
        s.style.right = 'auto';
        s.style.bottom = 'auto';
      };
      const up = () => {
        s.classList.remove('dragging');
        s.removeEventListener('pointermove', move);
        s.removeEventListener('pointerup', up);
        s.removeEventListener('pointercancel', up);
      };
      s.addEventListener('pointermove', move);
      s.addEventListener('pointerup', up);
      s.addEventListener('pointercancel', up);
    });
  });

  $('.js-updated').textContent = 'updated ' + new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}

/* ---------------------------------------------------------
   LOCAL TIME + STATUS (hero field log + footer)
   --------------------------------------------------------- */
function initClock() {
  const fmt = new Intl.DateTimeFormat('en-GB', { timeZone: TZ, hour: '2-digit', minute: '2-digit' });
  const hourFmt = new Intl.DateTimeFormat('en-GB', { timeZone: TZ, hour: 'numeric', hourCycle: 'h23' });
  const status = (h) =>
    h < 7 ? 'in Lisbon. Probably asleep. Definitely not answering email.' :
    h < 9 ? 'in Lisbon. Coffee, then checking on the beetles.' :
    h < 13 ? 'in Lisbon. Deep-work hours, headphones on.' :
    h < 15 ? 'in Lisbon. Long lunch. It’s a Portuguese thing.' :
    h < 19 ? 'in Lisbon. Meetings, reviews and sending things.' :
    h < 23 ? 'in Lisbon. Off the clock, probably outside with a flashlight.' :
             'in Lisbon. Should be asleep. Probably isn’t.';
  const tick = () => {
    const now = new Date();
    const t = fmt.format(now);
    $('.js-lisbon-time').textContent = 'Lisboa ' + t;
    $('.js-foot-time').textContent = t;
    $('.js-foot-status').textContent = status(+hourFmt.format(now));
  };
  tick();
  setInterval(tick, 15000);

  // retro hit counter (fake but sincere)
  const visits = +(localStorage.getItem('wren-visits') || 0) + 1;
  localStorage.setItem('wren-visits', visits);
  $('.js-counter').innerHTML = String(4218 + visits).padStart(7, '0').split('').map((d) => `<span>${d}</span>`).join('');
}

/* ---------------------------------------------------------
   TAGGED PORTFOLIO with FLIP animation
   --------------------------------------------------------- */
function initWork() {
  const grid = $('.work-grid'), bar = $('.tag-bar');
  const active = new Set();
  grid.innerHTML = PROJECTS.map((p) => `
    <article class="card" data-tags="${p.tags.join(' ')}">
      <div class="thumb" data-pattern="${p.pattern}" style="--c1:${p.c1};--c2:${p.c2}">
        <span class="glyph" style="color:${pickInk(p.c1)}">${p.glyph}</span><span class="year mono">${p.year}</span>
      </div>
      <div class="card-body">
        <h3>${p.title}</h3>
        <p>${p.desc}</p>
        <ul class="tags mono">${p.tags.map((t) => `<li>#${t}</li>`).join('')}</ul>
      </div>
    </article>`).join('');
  const cards = $$('.card', grid);

  const counts = {};
  PROJECTS.forEach((p) => p.tags.forEach((t) => (counts[t] = (counts[t] || 0) + 1)));
  const tags = Object.keys(counts).sort((a, b) => counts[b] - counts[a]);
  bar.innerHTML = tags.map((t) => `<button class="tag-chip" data-tag="${t}" aria-pressed="false">#${t}<sup>${counts[t]}</sup></button>`).join('')
    + `<button class="tag-chip clear" data-clear>clear ×</button>`;

  const matches = (card) => [...active].every((t) => card.dataset.tags.split(' ').includes(t));

  function apply() {
    const first = new Map(cards.map((c) => [c, c.getBoundingClientRect()]));
    let shown = 0;
    cards.forEach((c) => { c.hidden = !matches(c); if (!c.hidden) shown++; });
    cards.forEach((c) => {
      if (c.hidden) return;
      const f = first.get(c), l = c.getBoundingClientRect();
      if (f.width === 0) {
        c.animate([{ opacity: 0, transform: 'scale(.92)' }, { opacity: 1, transform: 'none' }], { duration: 380, easing: 'cubic-bezier(.2,.8,.2,1)' });
      } else {
        const dx = f.left - l.left, dy = f.top - l.top;
        if (dx || dy) c.animate([{ transform: `translate(${dx}px,${dy}px)` }, { transform: 'none' }], { duration: 520, easing: 'cubic-bezier(.2,.8,.2,1)' });
      }
    });
    $('.js-work-count').textContent = shown;
    $('.work-empty').hidden = shown > 0;
    // disable chips that would lead to zero results
    $$('.tag-chip[data-tag]', bar).forEach((b) => {
      const t = b.dataset.tag;
      b.setAttribute('aria-pressed', active.has(t));
      b.disabled = !active.has(t) && !cards.some((c) => matches(c) && c.dataset.tags.split(' ').includes(t));
    });
  }
  bar.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.hasAttribute('data-clear')) active.clear();
    else active.has(b.dataset.tag) ? active.delete(b.dataset.tag) : active.add(b.dataset.tag);
    apply();
  });
  $('.js-clear-tags').onclick = () => { active.clear(); apply(); };
  apply();
}
function pickInk(hex) {
  const n = parseInt(hex.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255;
  return (r * 299 + g * 587 + b * 114) / 1000 > 140 ? '#1b1a16' : '#f2eee4';
}

/* ---------------------------------------------------------
   REELS
   --------------------------------------------------------- */
const ICON = {
  heart: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2"><path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 4.5 6.7 4.5c2.2 0 3.6 1.3 5.3 3.3 1.7-2 3.1-3.3 5.3-3.3 3.7 0 5.8 3.9 4.3 7.3C19.5 16.4 12 21 12 21z"/></svg>',
  chat: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2"><path d="M4 5h16v11H9l-5 4z"/></svg>',
  share: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2"><path d="M4 12l16-8-6 17-3-7z"/></svg>',
};
function sceneHTML(r) {
  switch (r.scene) {
    case 'grid': return `<div class="scene scene-grid">${Array.from({ length: 48 }, (_, i) => `<i style="--i:${(i % 6) + Math.floor(i / 6)}"></i>`).join('')}</div>`;
    case 'bug': return `<div class="scene scene-bug"><div class="leaf"></div>
        <div class="orbit">${bugSVG({ shell: '#3a2116', mandibles: true, long: 1.15 }).replace('class="bug-svg"', 'class="bug-svg walking"')}</div>
        <div class="orbit o2">${bugSVG({ shell: '#d2281a', spots: true }).replace('class="bug-svg"', 'class="bug-svg walking"')}</div>
        <div class="clock">⏱ 3h → 8s</div></div>`;
    case 'type': return `<div class="scene scene-type"><div class="spec"><span>Specimen Sans</span><span>Black / Thin</span></div>${['A', 'g', '&', 'Q', 'ß', '?'].map((c, i) => `<span style="--i:${i}">${c}</span>`).join('')}</div>`;
    case 'bars': return `<div class="scene scene-bars"><div class="label">visits / min<b>bees: 42</b></div>${Array.from({ length: 16 }, () => `<i style="--d:${rand(0.4, 1.3).toFixed(2)}s"></i>`).join('')}</div>`;
    case 'blobs': return `<div class="scene scene-blobs"><i></i><i></i><i></i><div class="big">good light, <i>bad</i> chair, <i>great</i> view.</div></div>`;
  }
}
function initReels() {
  const screen = $('.reel-screen'), index = $('.reel-index');
  const fmtK = (n) => (n >= 1000 ? (n / 1000).toFixed(1) + 'k' : n);
  screen.innerHTML = REELS.map((r, i) => `
    <div class="reel" data-i="${i}" style="--dur:${r.dur}s">
      ${sceneHTML(r)}
      <div class="reel-progress"><i></i></div>
      <div class="reel-meta"><div class="handle">wren.okafor</div>${r.caption}<div class="audio"><span>♪ ${r.audio}</span></div></div>
      <div class="reel-actions">
        <button class="js-like" data-n="${r.likes}" aria-label="like">${ICON.heart}<span>${fmtK(r.likes)}</span></button>
        <button aria-label="comments">${ICON.chat}<span>${Math.round(r.likes / 23)}</span></button>
        <button aria-label="share">${ICON.share}<span>share</span></button>
      </div>
    </div>`).join('');
  index.innerHTML = REELS.map((r, i) => `<li data-i="${i}"><button>${r.title}</button></li>`).join('');
  const reels = $$('.reel', screen);

  const goTo = (i) => screen.scrollTo({ top: reels[(i + reels.length) % reels.length].offsetTop, behavior: 'smooth' });
  let current = 0;
  const setActive = (i) => {
    current = i;
    reels.forEach((r, j) => {
      r.classList.remove('active');
      if (j === i) { void r.offsetWidth; r.classList.add('active'); }
    });
    $$('li', index).forEach((li, j) => li.classList.toggle('active', j === i));
  };
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) setActive(+e.target.dataset.i); });
  }, { root: screen, threshold: 0.6 });
  reels.forEach((r) => io.observe(r));
  // only play while the phone is on screen
  new IntersectionObserver(([e]) => screen.classList.toggle('offscreen', !e.isIntersecting), { threshold: 0.3 }).observe(screen);

  screen.addEventListener('animationend', (e) => {
    if (e.animationName === 'reelprog') goTo(current + 1);
  });
  $$('button', index).forEach((b, i) => (b.onclick = () => goTo(i)));

  // like button
  const like = (reel, on) => {
    const btn = $('.js-like', reel);
    if (btn.classList.contains('liked') === on) return;
    btn.classList.toggle('liked', on);
    if (on) Ach.unlock('reel');
    const n = +btn.dataset.n + (on ? 1 : 0);
    btn.querySelector('span').textContent = fmtK(n);
  };
  screen.addEventListener('click', (e) => {
    const reel = e.target.closest('.reel');
    if (!reel) return;
    const likeBtn = e.target.closest('.js-like');
    if (likeBtn) { like(reel, !likeBtn.classList.contains('liked')); return; }
    if (e.target.closest('.reel-actions')) return;
    // tap = pause (wait a beat to see if it's a double tap)
    clearTimeout(screen._tap);
    if (e.detail === 1) screen._tap = setTimeout(() => screen.classList.toggle('paused'), 230);
  });
  screen.addEventListener('dblclick', (e) => {
    const reel = e.target.closest('.reel');
    if (!reel || e.target.closest('.reel-actions')) return;
    clearTimeout(screen._tap);
    like(reel, true);
    const box = reel.getBoundingClientRect();
    const h = document.createElement('div');
    h.className = 'heart-burst';
    h.style.left = e.clientX - box.left + 'px';
    h.style.top = e.clientY - box.top + 'px';
    h.innerHTML = ICON.heart.replace('fill="none" stroke="#fff"', 'fill="#ff3b5c" stroke="#fff"');
    reel.append(h);
    setTimeout(() => h.remove(), 900);
  });
  screen.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); goTo(current + 1); }
    if (e.key === 'ArrowUp') { e.preventDefault(); goTo(current - 1); }
    if (e.key === ' ') { e.preventDefault(); screen.classList.toggle('paused'); }
  });
  screen.addEventListener('mouseenter', () => screen.focus({ preventScroll: true }));
}

/* ---------------------------------------------------------
   PLAYWRIGHT-STYLE RECORDED DEMO
   --------------------------------------------------------- */
function initRuns() {
  const vp = $('.viewport'), app = $('.mini-app'), cursor = $('.pw-cursor'), hl = $('.pw-highlight'), ripple = $('.pw-click');
  const input = $('.ma-search input'), searchBtn = $('.ma-search button'), results = $('.ma-results'), detail = $('.ma-detail');
  const stepsEl = $('.steps'), status = $('.trace-status'), summary = $('.js-summary'), scrub = $('.scrub i');
  let speed = 1, runId = 0, recStart = 0, recTimer;

  const kw = (s) => s
    .replace(/(await|expect)/g, '<span class="k">$1</span>')
    .replace(/'([^']*)'/g, "<span class=\"s\">'$1'</span>")
    .replace(/\.(goto|getByPlaceholder|getByRole|getByText|getByTestId|click|fill|toHaveCount|toHaveText|toBeVisible)/g, '.<span class="f">$1</span>');

  const STEPS = [
    { code: "await page.goto('https://bugfinder.dev')", run: async () => {
      $('.js-url').textContent = 'https://bugfinder.dev';
      $('.loadbar').classList.remove('go'); void vp.offsetWidth; $('.loadbar').classList.add('go');
      await wait(600); app.hidden = false; await wait(300);
    } },
    { code: "await page.getByPlaceholder('Search species…').click()", run: async () => {
      await clickOn(input, "getByPlaceholder('Search species…')"); input.classList.add('focus');
    } },
    { code: "await page.getByPlaceholder('Search species…').fill('stag beetle')", run: async () => {
      for (const ch of 'stag beetle') { input.value += ch; await wait(rand(50, 110)); }
    } },
    { code: "await page.getByRole('button', { name: 'Search' }).click()", run: async () => {
      await clickOn(searchBtn, "getByRole('button', { name: 'Search' })");
      input.classList.remove('focus');
      await wait(250);
      results.innerHTML = [
        ['Lucanus cervus', 'European stag beetle'],
        ['Dorcus parallelipipedus', 'Lesser stag beetle'],
        ['Platycerus caraboides', 'Blue stag beetle'],
      ].map(([l, c]) => `<li><span><em>${l}</em></span><i>${c}</i></li>`).join('');
      await wait(400);
    } },
    { code: "await expect(page.getByRole('listitem')).toHaveCount(3)", run: async () => {
      await highlight(results, "getByRole('listitem') × 3"); await wait(700);
    } },
    { code: "await page.getByText('Lucanus cervus').click()", run: async () => {
      const li = results.firstElementChild;
      await clickOn(li, "getByText('Lucanus cervus')");
      li.classList.add('sel');
      results.innerHTML = li.outerHTML;
      detail.innerHTML = `${bugSVG({ shell: '#3a2116', mandibles: true, long: 1.15 })}
        <div><h5>Lucanus cervus</h5><p>35–75 mm · oak woodland · near threatened in Europe</p></div>
        <button tabindex="-1">Add to collection</button>`;
      detail.hidden = false;
      await wait(500);
    } },
    { code: "await page.getByRole('button', { name: 'Add to collection' }).click()", run: async () => {
      const b = $('button', detail);
      await clickOn(b, "getByRole('button', { name: 'Add to collection' })");
      b.textContent = '✓ Collected';
      const n = $('[data-testid="collection-count"]');
      n.textContent = '1'; n.classList.remove('bump'); void n.offsetWidth; n.classList.add('bump');
      await wait(300);
    } },
    { code: "await expect(page.getByTestId('collection-count')).toHaveText('1')", run: async () => {
      await highlight($('.ma-coll'), "getByTestId('collection-count')"); await wait(800);
    } },
  ];
  stepsEl.innerHTML = STEPS.map((s) => `<li><span class="st"></span><code>${kw(s.code)}</code><span class="ms"></span></li>`).join('');
  const lis = $$('li', stepsEl);

  function wait(ms) {
    const id = runId;
    return sleep(ms / speed).then(() => { if (id !== runId) throw new Error('cancelled'); });
  }
  function rel(el) {
    const a = vp.getBoundingClientRect(), b = el.getBoundingClientRect();
    return { x: b.left - a.left, y: b.top - a.top, w: b.width, h: b.height };
  }
  async function highlight(el, label) {
    const r = rel(el);
    Object.assign(hl.style, { left: r.x - 4 + 'px', top: r.y - 4 + 'px', width: r.w + 8 + 'px', height: r.h + 8 + 'px' });
    hl.querySelector('span').textContent = label;
    hl.classList.toggle('flip', r.x + r.w / 2 > vp.clientWidth / 2);   // keep the label inside the frame
    hl.classList.add('on');
    await wait(350);
  }
  async function clickOn(el, label) {
    await highlight(el, label);
    const r = rel(el);
    const x = r.x + r.w * 0.6, y = r.y + r.h * 0.55;
    cursor.style.transitionDuration = 600 / speed + 'ms';
    cursor.style.left = x + 'px';
    cursor.style.top = y + 'px';
    await wait(650);
    Object.assign(ripple.style, { left: x + 'px', top: y + 'px' });
    ripple.classList.remove('go'); void ripple.offsetWidth; ripple.classList.add('go');
    el.classList.add('pressed');
    await wait(160);
    el.classList.remove('pressed');
  }
  function reset() {
    app.hidden = true;
    input.value = ''; input.classList.remove('focus');
    results.innerHTML = ''; detail.hidden = true; detail.innerHTML = '';
    $('[data-testid="collection-count"]').textContent = '0';
    $('.js-url').textContent = 'about:blank';
    hl.classList.remove('on');
    cursor.style.transitionDuration = '0ms';
    cursor.style.left = '50%'; cursor.style.top = '110%';
    lis.forEach((li) => { li.className = ''; li.querySelector('.ms').textContent = ''; });
    scrub.style.width = '0';
  }
  async function run() {
    const id = ++runId;
    reset();
    status.dataset.state = 'running'; status.textContent = 'running';
    summary.textContent = 'chromium · 1 worker'; summary.className = 'js-summary muted';
    $('.rec').classList.remove('off');
    recStart = performance.now();
    clearInterval(recTimer);
    recTimer = setInterval(() => {
      const s = (performance.now() - recStart) / 1000;
      $('.js-rec').textContent = `${String(Math.floor(s / 60)).padStart(2, '0')}:${(s % 60).toFixed(1).padStart(4, '0')}`;
    }, 100);
    try {
      for (let i = 0; i < STEPS.length; i++) {
        lis[i].className = 'running';
        const t = performance.now();
        await STEPS[i].run();
        lis[i].className = 'done';
        lis[i].querySelector('.ms').textContent = Math.round((performance.now() - t) * speed) + 'ms';
        scrub.style.width = ((i + 1) / STEPS.length) * 100 + '%';
      }
      hl.classList.remove('on');
      status.dataset.state = 'passed'; status.textContent = 'passed';
      const total = ((performance.now() - recStart) * speed / 1000).toFixed(1);
      summary.innerHTML = `<span class="ok">✓ ${STEPS.length} steps passed (${total}s)</span> · video.webm saved`;
    } catch (e) {
      if (id !== runId) return;   // cancelled by replay
      throw e;
    } finally {
      if (id === runId) { clearInterval(recTimer); $('.rec').classList.add('off'); }
    }
  }
  $('.js-replay').onclick = () => run().catch(() => {});
  $('.js-speed').onclick = (e) => { speed = speed === 1 ? 2 : speed === 2 ? 0.5 : 1; e.target.textContent = speed + '×'; };
  let started = false;
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting && !started) { started = true; run().catch(() => {}); }
  }, { threshold: 0.45 }).observe($('.browser'));
}

/* ---------------------------------------------------------
   SPECIMEN CABINET
   --------------------------------------------------------- */
function initCabinet() {
  $('.cabinet-grid').innerHTML = SPECIMENS.map((s) => `
    <figure class="specimen">
      <span class="pin"></span>
      ${bugSVG(s.bug)}
      <figcaption class="spec-label"><span class="no">No. ${s.no}</span><span class="latin">${s.latin}</span>“${s.common}”, ${s.year}<span class="desc">${s.desc}</span></figcaption>
    </figure>`).join('');
  $$('.specimen').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      el.style.transform = `rotateY(${x * 14}deg) rotateX(${-y * 14}deg)`;
    });
    el.addEventListener('pointerleave', () => (el.style.transform = ''));
  });
}

/* ---------------------------------------------------------
   BOOKSHELF
   --------------------------------------------------------- */
function initShelf() {
  const books = $('.books'), note = $('.book-note');
  books.innerHTML = BOOKS.map((b, i) =>
    `<button class="book${b.lean ? ' lean' : ''}" data-i="${i}" style="--w:${b.w}px;--h:${b.h}px;--c:${b.c};${b.tc ? `--t:${b.tc}` : ''}">${b.t}<small>${b.a.split(' ').pop()}</small></button>`).join('');
  books.addEventListener('click', (e) => {
    const el = e.target.closest('.book');
    if (!el) return;
    const wasOut = el.classList.contains('out');
    $$('.book', books).forEach((b) => b.classList.remove('out'));
    if (wasOut) return;
    el.classList.add('out');
    (initShelf.pulled ||= new Set()).add(el.dataset.i);
    if (initShelf.pulled.size >= 3) Ach.unlock('shelf');
    const b = BOOKS[el.dataset.i];
    $('.js-book-title', note).textContent = b.t;
    $('.js-book-author', note).textContent = 'by ' + b.a;
    $('.js-book-text', note).textContent = b.note;
    note.classList.remove('swap'); void note.offsetWidth; note.classList.add('swap');
  });
}

/* ---------------------------------------------------------
   DOODLE GUESTBOOK
   --------------------------------------------------------- */
function initGuestbook() {
  const canvas = $('.doodle'), ctx = canvas.getContext('2d'), wall = $('.wall'), form = $('.doodle-card');
  const KEY = 'wren-guestbook';
  const colors = { ink: '#1b1a16', accent: '#ff4a1c', accent2: '#2e6a4e' };
  let color = colors.ink, drawing = false, dirty = false, last;

  const dpr = Math.max(1, devicePixelRatio || 1);
  canvas.width = 320 * dpr; canvas.height = 220 * dpr;
  ctx.scale(dpr, dpr);
  ctx.lineCap = ctx.lineJoin = 'round';
  const pos = (e) => { const r = canvas.getBoundingClientRect(); return [(e.clientX - r.left) * 320 / r.width, (e.clientY - r.top) * 220 / r.height]; };
  canvas.addEventListener('pointerdown', (e) => { drawing = true; last = pos(e); canvas.setPointerCapture(e.pointerId); });
  canvas.addEventListener('pointermove', (e) => {
    if (!drawing) return;
    const p = pos(e);
    ctx.strokeStyle = color;
    ctx.lineWidth = 3.2;
    ctx.beginPath(); ctx.moveTo(...last); ctx.lineTo(...p); ctx.stroke();
    last = p; dirty = true;
  });
  ['pointerup', 'pointercancel'].forEach((ev) => canvas.addEventListener(ev, () => (drawing = false)));
  $$('.sw').forEach((b) => (b.onclick = () => {
    color = colors[b.dataset.c];
    $$('.sw').forEach((x) => x.setAttribute('aria-pressed', x === b));
  }));
  const clear = () => { ctx.clearRect(0, 0, 320, 220); dirty = false; };
  $('.js-doodle-clear').onclick = clear;

  const scribble = (seed) => {
    // tiny deterministic squiggle for the seeded entries
    let s = seed, r = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
    let d = `M${40 + r() * 60} ${60 + r() * 100}`;
    for (let i = 0; i < 7; i++) d += ` Q${r() * 320} ${r() * 220} ${30 + r() * 260} ${30 + r() * 160}`;
    const c = ['#1b1a16', '#ff4a1c', '#2e6a4e'][seed % 3];
    return `<svg viewBox="0 0 320 220"><path d="${d}" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round"/></svg>`;
  };
  const SEED = [
    { name: 'Priya', msg: 'the beetle found me before I found the work section', seed: 7 },
    { name: 'Tomás', msg: 'pulled out every book. A Pattern Language is a great pick', seed: 12 },
    { name: 'Mei', msg: 'I drew a moth (it is a moth)', seed: 31 },
    { name: 'anon', msg: 'sudo hire-me works lol', seed: 44 },
  ];
  const saved = () => JSON.parse(localStorage.getItem(KEY) || '[]');
  const card = (e, isNew) => `<figure class="polaroid${isNew ? ' new' : ''}" style="--r:${rand(-5, 5).toFixed(1)}deg">
      ${e.img ? `<img src="${e.img}" alt="doodle by ${escapeHTML(e.name)}">` : scribble(e.seed)}
      <p><b>${escapeHTML(e.name)}</b>${escapeHTML(e.msg || '')}</p></figure>`;
  wall.innerHTML = [...saved().slice().reverse(), ...SEED].map((e) => card(e)).join('');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!dirty) { toast('draw something first, even a dot counts'); return; }
    const f = form.elements;
    const entry = { name: f.namedItem('name').value.trim() || 'anon', msg: f.namedItem('msg').value.trim(), img: canvas.toDataURL('image/png') };
    const list = saved();
    list.push(entry);
    try { localStorage.setItem(KEY, JSON.stringify(list.slice(-12))); } catch { /* storage full; fine for a demo */ }
    wall.insertAdjacentHTML('afterbegin', card(entry, true));
    form.reset(); clear();
    toast('pinned! (saved in your browser only)');
    Ach.unlock('guest');
  });
}
function escapeHTML(s) { return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }

/* ---------------------------------------------------------
   POSTCARD CONTACT
   --------------------------------------------------------- */
function initPostcard() {
  const pc = $('.postcard'), back = $('.pc-back');
  $$('.js-stamp').forEach((s) => (s.innerHTML = `<div class="stamp-in">${bugSVG({ shell: '#ffe46b', spots: true })}<span>€0,91</span></div>`));
  $('.js-flip').onclick = () => { pc.classList.add('flipped'); setTimeout(() => $('textarea', back).focus({ preventScroll: true }), 700); };
  $('.js-unflip').onclick = () => pc.classList.remove('flipped');
  back.addEventListener('submit', async (e) => {
    e.preventDefault();
    back.classList.add('sent');
    Ach.unlock('postcard');
    await sleep(1800);
    pc.classList.remove('flipped');
    await sleep(900);
    back.classList.remove('sent');
    back.reset();
    toast('postcard “sent”. In a real site this would go to a form service.');
  });
}

/* ---------------------------------------------------------
   WALKING BUGS (the easter egg)
   --------------------------------------------------------- */
const Bugs = {
  list: [],
  doris: null,
  running: false,
  spawn({ x, y, heading, speed = 55, exitAfter = 4, small = false, opts, onExit, doris = false }) {
    const el = document.createElement('button');
    el.className = 'walker' + (small ? ' small' : '');
    el.setAttribute('aria-label', doris ? 'A beetle named Doris. Click to say hi.' : 'a beetle');
    el.innerHTML = bugSVG(opts).replace('class="bug-svg"', 'class="bug-svg walking"');
    $('.bug-layer').append(el);
    const b = { el, x, y, heading, speed, exitAfter, stops: 0, paused: false, onExit, doris, size: small ? 26 : 44 };
    this.newTarget(b);
    this.list.push(b);
    this.loop();
    return b;
  },
  edgePoint() {
    const side = Math.floor(Math.random() * 4), W = innerWidth, H = innerHeight, m = 60;
    return [[-m, rand(0, H)], [W + m, rand(0, H)], [rand(0, W), -m], [rand(0, W), H + m]][side];
  },
  newTarget(b) {
    if (b.stops >= b.exitAfter) { [b.tx, b.ty] = this.edgePoint(); b.exiting = true; return; }
    b.tx = rand(60, innerWidth - 60);
    b.ty = rand(innerHeight * 0.35, innerHeight - 60);
  },
  loop() {
    if (this.running) return;
    this.running = true;
    let last = performance.now();
    const step = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      for (const b of [...this.list]) {
        if (b.paused) continue;
        const want = Math.atan2(b.ty - b.y, b.tx - b.x);
        const diff = Math.atan2(Math.sin(want - b.heading), Math.cos(want - b.heading));
        const turn = Math.max(3, b.speed / 14) * dt;   // faster bugs turn tighter so they never orbit a target
        b.heading += Math.max(-turn, Math.min(turn, diff)) + rand(-0.6, 0.6) * dt;
        b.x += Math.cos(b.heading) * b.speed * dt;
        b.y += Math.sin(b.heading) * b.speed * dt;
        b.el.style.transform = `translate(${b.x - b.size / 2}px, ${b.y - b.size * 0.7}px) rotate(${b.heading + Math.PI / 2}rad)`;
        if (Math.hypot(b.tx - b.x, b.ty - b.y) < 24) {
          if (b.exiting) { this.remove(b); continue; }
          b.stops++;
          this.newTarget(b);
        }
        if (b.exiting && (b.x < -90 || b.y < -90 || b.x > innerWidth + 90 || b.y > innerHeight + 90)) this.remove(b);
      }
      if (this.list.length) requestAnimationFrame(step);
      else this.running = false;
    };
    requestAnimationFrame(step);
  },
  remove(b) {
    b.el.remove();
    this.list = this.list.filter((x) => x !== b);
    b.onExit?.();
  },
  summon() {
    if (this.doris) { toast('Doris is already out here somewhere. Look around'); return; }
    const [x, y] = this.edgePoint();
    const d = this.spawn({
      x, y, heading: Math.atan2(innerHeight / 2 - y, innerWidth / 2 - x), speed: 52, exitAfter: 5, doris: true,
      opts: { shell: '#d2281a', spots: true },
      onExit: () => { this.doris = null; if (!REDUCED) setTimeout(() => this.summon(), rand(18000, 35000)); },
    });
    this.doris = d;
    d.el.addEventListener('click', () => this.talk(d));
  },
  talk(d) {
    Ach.unlock('doris');
    $('.bubble')?.remove();
    d.paused = true;
    d.el.querySelector('.bug-svg').classList.remove('walking');
    const bub = document.createElement('div');
    bub.className = 'bubble';
    const fact = () => pick(FACTS);
    bub.innerHTML = `<b>Oh! Hi. I’m Doris.</b>
      I live on this website because Wren <em>loves</em> entomology. Like, a lot. Insects are the whole reason this page has a cabinet.
      <div class="fact">Fun fact: <span class="js-fact">${fact()}</span></div>
      <div class="row"><button class="link js-more">another fact</button><button class="link js-bye">ok bye, Doris</button></div>`;
    document.body.append(bub);
    const bx = Math.min(Math.max(12, d.x - 135), innerWidth - 282);
    const by = d.y > 260 ? d.y - bub.offsetHeight - 40 : d.y + 40;
    Object.assign(bub.style, { left: bx + 'px', top: Math.max(12, by) + 'px' });
    const release = () => {
      bub.remove();
      d.paused = false;
      d.el.querySelector('.bug-svg').classList.add('walking');
      d.speed = 150; d.stops = d.exitAfter; this.newTarget(d);   // scurry off
    };
    $('.js-more', bub).onclick = () => ($('.js-fact', bub).textContent = fact());
    $('.js-bye', bub).onclick = release;
    clearTimeout(this._t);
    this._t = setTimeout(() => bub.isConnected && release(), 14000);
  },
  swarm() {
    toast('↑↑↓↓←→←→BA: release the beetles');
    const palettes = [{ shell: '#d2281a', spots: true }, { shell: '#1fa36b', metallic: true }, { shell: '#f2b300', stripes: true }, { shell: '#3a2116', mandibles: true }, { shell: '#3b2a6b', metallic: true }];
    for (let i = 0; i < 28; i++) {
      setTimeout(() => {
        const [x, y] = this.edgePoint();
        this.spawn({ x, y, heading: Math.atan2(innerHeight / 2 - y, innerWidth / 2 - x), speed: rand(90, 170), exitAfter: Math.floor(rand(1, 3)), small: Math.random() < 0.5, opts: pick(palettes) });
      }, i * 70);
    }
  },
};

/* ---------------------------------------------------------
   TERMINAL MODE
   --------------------------------------------------------- */
const Terminal = {
  el: null, out: null, input: null, history: [], hIdx: 0,
  print(html, cls = '') { const d = document.createElement('div'); if (cls) d.className = cls; d.innerHTML = html; this.out.append(d); this.out.scrollTop = this.out.scrollHeight; },
  open() { this.el.hidden = false; this.input.focus(); Ach.unlock('terminal'); },
  close() { this.el.hidden = true; },
  toggle() { this.el.hidden ? this.open() : this.close(); },
  cmds: {
    help: () => `<span class="hl">available commands</span>
  about        who is this
  ls           list sections
  open &lt;name&gt;  jump to a section (e.g. open shelf)
  projects     list selected work
  theme &lt;t&gt;    paper | night | riso
  bug          summon Doris
  swarm        you've been warned
  fact         one insect fact
  notes        toggle workshop notes
  feed         feed Bert the beetle
  music        play / pause the tape deck (music next = next tape)
  speedrun     start an achievement speedrun
  date · whoami · echo · clear · exit`,
    about: () => 'Wren Okafor (fictional). Designer-developer in Lisbon. Builds small software for museums & labs. Counts beetles on weekends.',
    whoami: () => 'a guest. a welcome one.',
    ls: () => ['work/', 'trail/', 'reels/', 'runs/', 'skills/', 'pet/', 'cabinet/', 'night/', 'desk/', 'wrapped/', 'shelf/', 'guestbook/', 'contact/'].join('   '),
    projects: () => PROJECTS.map((p) => `${p.year}  ${p.title.padEnd(24)} <span class="dim">#${p.tags.join(' #')}</span>`).join('\n'),
    open: (a) => {
      const raw = (a[0] || '').replace('/', '').toLowerCase();
      const id = { demos: 'runs', reel: 'reels', books: 'shelf', contact: 'contact' }[raw] || raw;
      if (!id || !document.getElementById(id)) return `<span class="err">no section "${escapeHTML(raw)}". try ls</span>`;
      go('#' + id);
      return `opening ${id}/ …`;
    },
    theme: (a) => (Theme.set(a[0]) ? (Ach.unlock('theme'), `theme → ${a[0]}`) : '<span class="err">usage: theme paper|night|riso</span>'),
    bug: () => { Bugs.summon(); return 'Doris has been summoned. check the screen.'; },
    swarm: () => { Bugs.swarm(); return '🪲'.repeat(12); },
    fact: () => pick(FACTS),
    music: (a) => { if (a[0] === 'next') { Tape.change(1); return `⏩ ${TAPES[(Tape.i + 1) % TAPES.length].title}`; } Tape.playing ? Tape.stop() : Tape.play(); return Tape.playing ? `▶ now playing: ${TAPES[Tape.i].title}` : '■ tape stopped'; },
    feed: () => { go('#pet'); setTimeout(() => Pet.act?.feed(), 700); return 'a leaf is falling into Bert’s tank 🍃'; },
    speedrun: () => { Terminal.close(); Speedrun.start(); return null; },
    notes: () => { const on = !document.body.classList.contains('annotate'); Notes.set(on); return `workshop notes ${on ? 'on' : 'off'}`; },
    date: () => new Date().toLocaleString('en-GB', { timeZone: TZ }) + ' (Lisbon)',
    echo: (a) => escapeHTML(a.join(' ')),
    sudo: (a) => {
      if (!['hire-me', 'hire me'].includes(a.join(' '))) return '<span class="err">nice try.</span> (psst: sudo hire-me)';
      setTimeout(() => { go('#contact'); setTimeout(() => $('.js-flip').click(), 800); }, 400);
      return '<span class="hl">permission granted.</span> opening the postcard…';
    },
    clear: () => { Terminal.out.innerHTML = ''; return null; },
    exit: () => { Terminal.close(); return null; },
    rm: () => '<span class="err">absolutely not. the beetles live here.</span>',
  },
  init() {
    this.el = $('.terminal'); this.out = $('.term-out'); this.input = $('.term-line input');
    this.print(`<span class="hl">wrenOS 7.0</span> <span class="dim">· type 'help' · esc to close</span>`);
    $('.term-line').addEventListener('submit', (e) => {
      e.preventDefault();
      const raw = this.input.value.trim();
      this.input.value = '';
      if (!raw) return;
      this.history.push(raw); this.hIdx = this.history.length;
      this.print(`<span class="prompt" style="color:#ff7a45">❯</span> ${escapeHTML(raw)}`, 'cmd');
      const [c, ...args] = raw.split(/\s+/);
      const fn = this.cmds[c.toLowerCase()];
      const res = fn ? fn(args) : `<span class="err">command not found: ${escapeHTML(c)}</span> <span class="dim">· try help</span>`;
      if (res != null) this.print(res);
    });
    this.input.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowUp' && this.hIdx > 0) { this.input.value = this.history[--this.hIdx]; e.preventDefault(); }
      if (e.key === 'ArrowDown') { this.hIdx = Math.min(this.history.length, this.hIdx + 1); this.input.value = this.history[this.hIdx] || ''; }
      if (e.key === 'Escape') this.close();
    });
    $('.js-term-close').onclick = () => this.close();
    $('.term-open').onclick = () => this.toggle();
  },
};

/* ---------------------------------------------------------
   GLOBAL KEYS: ` for terminal, Konami for swarm
   --------------------------------------------------------- */
function initKeys() {
  const KONAMI = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
  let k = 0;
  addEventListener('keydown', (e) => {
    const typing = e.target.matches('input, textarea');
    if (e.key === '`' && !typing) { e.preventDefault(); Terminal.toggle(); return; }
    if (e.key === 'Escape') { Terminal.close(); $('.bubble')?.remove(); }
    if (typing) return;
    const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    k = key === KONAMI[k] ? k + 1 : key === KONAMI[0] ? 1 : 0;
    if (k === KONAMI.length) { k = 0; Bugs.swarm(); Ach.unlock('konami'); }
  });
}

/* ---------------------------------------------------------
   ACHIEVEMENTS (site-wide)
   --------------------------------------------------------- */
const ACHIEVEMENTS = [
  ['doris', '🪲', 'Met Doris', 'Clicked the beetle that wanders the page'],
  ['terminal', '⌨️', 'Hacker voice', 'Opened the terminal (press `)'],
  ['konami', '🕹️', 'Old school', 'Entered the Konami code'],
  ['theme', '🎨', 'Interior designer', 'Changed the theme'],
  ['trail', '🥾', 'Trailblazer', 'Walked the whole trail'],
  ['reel', '❤️', 'Double tap', 'Liked a reel'],
  ['skill', '🌳', 'Build crafted', 'Spent every skill point'],
  ['night', '🔦', 'Night survey', 'Found all six hidden beetles'],
  ['shelf', '📚', 'Bookworm', 'Pulled out three books'],
  ['guest', '✍️', 'Left a mark', 'Signed the guestbook'],
  ['postcard', '✉️', 'Pen pal', 'Sent a postcard'],
  ['pet', '🐞', 'Good keeper', 'Got all of Bert’s bars above 90'],
  ['desk', '🖥️', 'Power user', 'Opened every app on wren.os'],
  ['wrapped', '🎁', 'That’s a wrap', 'Watched the whole year in review'],
  ['bottom', '🏁', 'The end?', 'Scrolled all the way down'],
];
const Ach = {
  got: new Set(JSON.parse(localStorage.getItem('wren-ach') || '[]')),
  queue: [], busy: false,
  render() {
    $('.trophies').innerHTML = ACHIEVEMENTS.map(([id, ic, name, desc]) => {
      const got = this.got.has(id);
      return `<li class="trophy${got ? ' got' : ''}"><span class="ic">${ic}</span><span><b>${got ? name : '???'}</b>${desc}</span></li>`;
    }).join('');
    $('.js-ach-count').textContent = this.got.size;
    $('.js-ach-total').textContent = ACHIEVEMENTS.length;
  },
  unlock(id) {
    if (this.got.has(id)) return;
    this.got.add(id);
    localStorage.setItem('wren-ach', JSON.stringify([...this.got]));
    this.render();
    Speedrun.split(id);
    this.queue.push(ACHIEVEMENTS.find((a) => a[0] === id));
    if (this.got.size === ACHIEVEMENTS.length) this.queue.push(['all', '🏆', '100% completion', 'You found everything. Doris is proud.']);
    this.next();
  },
  async next() {
    if (this.busy || !this.queue.length) return;
    this.busy = true;
    const [, ic, name, desc] = this.queue.shift();
    const el = $('.achv');
    el.innerHTML = `<span class="ic">${ic}</span><span><small>ACHIEVEMENT UNLOCKED</small><b>${name}</b><br><span style="opacity:.7">${desc}</span></span>`;
    el.classList.add('show');
    await sleep(3000);
    el.classList.remove('show');
    await sleep(600);
    this.busy = false;
    this.next();
  },
  init() {
    this.render();
    $('.js-ach-reset').onclick = () => { this.got.clear(); localStorage.removeItem('wren-ach'); this.render(); toast('achievements reset. Go again!'); };
    new IntersectionObserver(([e]) => { if (e.isIntersecting) this.unlock('bottom'); }, { threshold: 0.6 }).observe($('.footer-big'));
  },
};

/* ---------------------------------------------------------
   EXPERIENCE TRAIL (scroll-drawn path)
   --------------------------------------------------------- */
const TRAIL = [
  { year: '2006', kind: 'life', title: 'Found a stag beetle in the garden', text: 'Kept it in a shoebox for one afternoon, then let it go. Changed everything.' },
  { year: '2009', kind: 'side quest', title: 'Made my first website', text: 'An insect fan page on a free host: 14 animated GIFs and a guestbook nobody signed.' },
  { year: '2013', kind: 'school', title: 'BA, Communication Design', text: 'Lisbon. Fell for typography, then for code, then couldn’t choose. (Still haven’t.)' },
  { year: '2016', kind: 'work', title: 'Junior designer, natural history museum', text: 'Labels, wayfinding, and my first interactive kiosk. It crashed on opening night.' },
  { year: '2019', kind: 'work', title: 'Went freelance', text: 'Opened the 2m² balcony studio. Clients: museums, labs, and one very particular bakery.' },
  { year: '2022', kind: 'side quest', title: 'Census of Small Things', text: 'A risograph zine counting every insect on one city block for a whole year.' },
  { year: '2024', kind: 'milestone', title: 'First conference talk', text: 'Spoke about making software that feels hand-made. Shook the entire time. Would do again.' },
  { year: 'now', kind: 'now', title: 'You are here', text: 'Building Field Notes, rearing mealworms, and booking projects for Feb ’27.' },
];
function initTrail() {
  const wrap = $('.trail'), line = $('.trail-line'), ghost = $('.trail-ghost'), walker = $('.trail-walker'), list = $('.trail-stops');
  walker.innerHTML = bugSVG({ shell: '#2e6a4e', long: 1.05 });
  const wsvg = walker.querySelector('svg');
  list.innerHTML = TRAIL.map((t) => `<li class="stop${t.kind === 'now' ? ' now' : ''}"><span class="dot"></span>
    <div class="stop-card"><div class="yr"><span>${t.year}</span><span class="kind">${t.kind}</span></div><h3>${t.title}</h3><p>${t.text}</p></div></li>`).join('');
  const stops = $$('.stop', list);
  let total = 0, lens = [], last = -1, t;

  function layout() {
    const W = wrap.clientWidth, narrow = W < 760;
    let y = 20;
    const pts = [];
    stops.forEach((st, i) => {
      const left = i % 2 === 0;
      const nx = narrow ? 16 + (i % 2) * 14 : W * (left ? 0.43 : 0.57);
      Object.assign(st.style, narrow
        ? { left: '58px', right: '0', width: 'auto' }
        : left ? { left: 'auto', right: W - nx + 36 + 'px', width: `min(390px, ${nx - 36}px)` }
               : { left: nx + 36 + 'px', right: 'auto', width: `min(390px, ${W - nx - 36}px)` });
      st.style.top = y + 'px';
      st.querySelector('.dot').style.left = nx - st.offsetLeft + 'px';
      pts.push([nx, y + 15]);
      y += narrow ? st.offsetHeight + 34 : Math.max(130, st.offsetHeight * 0.62) + 44;
    });
    const H = y + (narrow ? 20 : stops.at(-1).offsetHeight * 0.5 + 20);
    wrap.style.height = H + 'px';
    let d = `M${pts[0][0]} 0 L${pts[0][0]} ${pts[0][1]}`;
    for (let i = 1; i < pts.length; i++) {
      const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], m = (y1 - y0) / 2;
      d += ` C${x0} ${y0 + m} ${x1} ${y1 - m} ${x1} ${y1}`;
    }
    line.setAttribute('d', d); ghost.setAttribute('d', d);
    total = line.getTotalLength();
    line.style.strokeDasharray = total;
    // find how far along the path each stop sits (path only ever goes down, so binary search on y)
    lens = pts.map(([, py]) => {
      let lo = 0, hi = total;
      for (let k = 0; k < 28; k++) { const mid = (lo + hi) / 2; line.getPointAtLength(mid).y < py ? (lo = mid) : (hi = mid); }
      return hi;
    });
    last = -1;
    update();
  }
  function update() {
    if (!total) return;
    const r = wrap.getBoundingClientRect();
    const prog = Math.min(1, Math.max(0, (innerHeight * 0.62 - r.top) / r.height));
    if (prog === last) return;
    last = prog;
    const drawn = total * prog;
    line.style.strokeDashoffset = total - drawn;
    const p = line.getPointAtLength(Math.max(0.5, drawn)), q = line.getPointAtLength(Math.max(0, drawn - 3));
    const ang = drawn < 3 ? Math.PI / 2 : Math.atan2(p.y - q.y, p.x - q.x);
    walker.style.transform = `translate(${p.x - 18}px, ${p.y - 28}px) rotate(${ang + Math.PI / 2}rad)`;
    stops.forEach((st, i) => st.classList.toggle('reached', drawn >= lens[i] - 2));
    $('.js-trail-pct').textContent = Math.round(prog * 100);
    if (prog > 0.995) Ach.unlock('trail');
    wsvg.classList.add('walking');
    clearTimeout(t); t = setTimeout(() => wsvg.classList.remove('walking'), 220);
  }
  let raf;
  addEventListener('scroll', () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(update); }, { passive: true });
  addEventListener('resize', layout);
  document.fonts?.ready.then(layout);
  layout();
}

/* ---------------------------------------------------------
   CHARACTER SHEET + SKILL TREE
   --------------------------------------------------------- */
const FACE = ['...hhhhhh...', '..hhhhhhhh..', '.hhhhhhhhhh.', '.hhsssssshh.', '.hssssssssh.', '.hsessssesh.', '.hssssssssh.', '..ssmmmmss..', '...ssssss...', '..gggggggg..', '.gggggggggg.', '.gggggggggg.'];
const FACE_COLORS = { h: '#3a2116', s: '#c98a5e', e: '#1b1a16', m: '#8a3b2a', g: '#2e6a4e' };
const STATS = [['CRAFT', 8], ['CURIOSITY', 10], ['PATIENCE', 6], ['FOCUS', 7], ['COFFEE', 9], ['STEALTH', 2]];
const INVENTORY = [
  ['🔍', 'Hand lens', '+3 to noticing small things.'],
  ['✏️', '2B pencil', 'Every project starts here.'],
  ['⌨️', 'Split keyboard', 'Clacky. The neighbours disagree.'],
  ['☕', 'Bica', 'Portuguese espresso. Restores 20 focus.'],
  ['📓', 'Field notebook', 'Vol. 7 of 7. Water damage on p.40.'],
  ['🔦', 'Red torch', 'Doesn’t scare the beetles. Try it in §07.'],
  ['🧪', 'Specimen jar', 'Empty. Catch and release only.'],
  ['🪲', 'Doris', 'Companion. Will not stay in the jar.'],
];
const SKILLS = [
  { id: 'type', b: 0, t: 0, n: 'Typography', ic: 'Aa', own: true, d: '13 years of kerning. Can identify Helvetica from across a room.' },
  { id: 'layout', b: 0, t: 1, n: 'Layout & grids', ic: '▦', req: 'type', own: true, d: 'Everything on this page sits on a 28px grid. Mostly.' },
  { id: 'systems', b: 0, t: 2, n: 'Design systems', ic: '❖', req: 'layout', own: true, d: 'Built one with 140 components for a co-op bank.' },
  { id: 'motion', b: 0, t: 3, n: 'Motion design', ic: '〰', req: 'systems', d: 'Learning now: easing curves, choreography, restraint.' },
  { id: 'html', b: 1, t: 0, n: 'HTML & CSS', ic: '</>', own: true, d: 'Semantic, accessible, no div soup.' },
  { id: 'js', b: 1, t: 1, n: 'JavaScript', ic: '{ }', req: 'html', own: true, d: 'Vanilla first. Frameworks when the project earns it.' },
  { id: 'a11y', b: 1, t: 2, n: 'Accessibility', ic: '♿', req: 'js', d: 'Next on the list: a proper WCAG audit course.' },
  { id: 'webgl', b: 1, t: 3, n: 'Shaders', ic: '◬', req: 'a11y', d: 'The dream: a 3D beetle you can rotate. Someday.' },
  { id: 'id', b: 2, t: 0, n: 'Beetle ID', ic: '🪲', own: true, d: 'Can name ~200 species on sight. Doris is #1.' },
  { id: 'journal', b: 2, t: 1, n: 'Field journaling', ic: '📓', req: 'id', own: true, d: 'Seven volumes and counting.' },
  { id: 'macro', b: 2, t: 2, n: 'Macro photos', ic: '📷', req: 'journal', d: 'Saving up for a proper 100mm macro lens.' },
  { id: 'nightsurvey', b: 2, t: 3, n: 'Night surveys', ic: '🔦', req: 'macro', d: 'Beetles are most active after dark. So am I.' },
];
function initSkills() {
  // pixel portrait from the FACE map
  $('.js-portrait').innerHTML = `<svg viewBox="0 0 12 12" width="84" height="84" shape-rendering="crispEdges">${FACE.flatMap((row, y) =>
    [...row].map((c, x) => (FACE_COLORS[c] ? `<rect x="${x}" y="${y}" width="1.02" height="1.02" fill="${FACE_COLORS[c]}"/>` : ''))).join('')}</svg>`;
  $('.stats').innerHTML = STATS.map(([n, v]) => `<li><span>${n}</span><span class="bar">${Array.from({ length: 10 }, (_, i) => `<i class="${i < v ? 'on' : ''}"></i>`).join('')}</span><b>${v}</b></li>`).join('');
  $('.inventory').innerHTML = INVENTORY.map(([ic, n, d], i) => `<li><button data-i="${i}" aria-label="${n}">${ic}</button></li>`).join('');
  const desc = $('.js-inv-desc');
  const show = (e) => { const b = e.target.closest('[data-i]'); if (b) { const [, n, d] = INVENTORY[b.dataset.i]; desc.innerHTML = `<b>${n}</b>: ${d}`; } };
  $('.inventory').addEventListener('pointerover', show);
  $('.inventory').addEventListener('focusin', show);
  $('.inventory').addEventListener('click', show);

  // XP bar that fills as you scroll
  let lvl = 32, xp = 7420, max = 8000, lastY = scrollY;
  const bar = $('.js-xp');
  const drawXP = () => { bar.style.width = (xp / max) * 100 + '%'; $('.js-xp-text').textContent = `XP ${Math.floor(xp).toLocaleString('en')} / ${max.toLocaleString('en')}`; $('.js-level').textContent = lvl; };
  addEventListener('scroll', () => {
    xp += Math.abs(scrollY - lastY) * 0.35; lastY = scrollY;
    if (xp >= max) { xp -= max; lvl++; max = Math.round(max * 1.1 / 10) * 10; $('.xp').classList.remove('levelup'); void bar.offsetWidth; $('.xp').classList.add('levelup'); toast(`LEVEL UP! Wren is now Lv. ${lvl}`); }
    drawXP();
  }, { passive: true });
  drawXP();

  // skill tree
  const owned = new Set(SKILLS.filter((s) => s.own).map((s) => s.id));
  const START_POINTS = 3;
  let points = START_POINTS;
  const byId = Object.fromEntries(SKILLS.map((s) => [s.id, s]));
  const X = [17, 50, 83], Y = (t) => 80 - t * 21.5;
  $('.tree-nodes').innerHTML = SKILLS.map((s) => `<button class="node" data-id="${s.id}" style="left:${X[s.b]}%;top:${Y(s.t)}%"><span class="ic">${s.ic}</span>${s.n}</button>`).join('');
  const lines = $('.tree-lines');
  function render() {
    lines.innerHTML = SKILLS.filter((s) => s.req).map((s) => {
      const r = byId[s.req];
      return `<line x1="${X[r.b]}%" y1="${Y(r.t)}%" x2="${X[s.b]}%" y2="${Y(s.t)}%" class="${owned.has(s.id) ? 'on' : ''}"/>`;
    }).join('');
    $$('.node').forEach((n) => {
      const s = byId[n.dataset.id];
      n.classList.toggle('owned', owned.has(s.id));
      n.classList.toggle('avail', !owned.has(s.id) && (!s.req || owned.has(s.req)) && points > 0);
    });
    $('.js-sp').textContent = points;
  }
  const info = (name, text) => { $('.js-tree-name').textContent = name; $('.js-tree-text').textContent = text; };
  $('.tree-nodes').addEventListener('click', (e) => {
    const n = e.target.closest('.node'); if (!n) return;
    const s = byId[n.dataset.id];
    $$('.node').forEach((x) => x.classList.toggle('sel', x === n));
    const bump = (cls) => { n.classList.remove(cls); void n.offsetWidth; n.classList.add(cls); };
    if (owned.has(s.id)) return info(s.n + ' ✓', s.d);
    if (s.req && !owned.has(s.req)) { bump('nope'); return info(s.n + ' (locked)', `Requires ${byId[s.req].n} first.`); }
    if (!points) { bump('nope'); return info(s.n, 'No skill points left. Respec to try a different build.'); }
    owned.add(s.id); points--; bump('unlocking'); render();
    info(s.n + ' unlocked!', s.d);
    if (!points) Ach.unlock('skill');
  });
  $('.js-respec').onclick = () => {
    owned.clear(); SKILLS.filter((s) => s.own).forEach((s) => owned.add(s.id)); points = START_POINTS; render();
    info('Respec complete', 'Points refunded. Choose wisely (or don’t, it’s a website).');
  };
  render();
}

/* ---------------------------------------------------------
   NIGHT SURVEY: flashlight mini-game
   --------------------------------------------------------- */
const NIGHT_BUGS = [
  { x: 14, y: 28, rot: 30, name: 'Violet ground beetle', o: { shell: '#3b2a6b', metallic: true, long: 1.1 } },
  { x: 79, y: 20, rot: -60, name: 'Rose chafer', o: { shell: '#1fa36b', metallic: true } },
  { x: 46, y: 66, rot: 110, name: 'Seven-spot ladybird', o: { shell: '#d2281a', spots: true } },
  { x: 88, y: 62, rot: 200, name: 'Stag beetle', o: { shell: '#3a2116', mandibles: true, long: 1.15 } },
  { x: 60, y: 34, rot: -150, name: 'Wasp beetle', o: { shell: '#f2b300', stripes: true, long: .95 } },
  { x: 26, y: 70, rot: 75, name: 'Bloody-nosed beetle', o: { shell: '#1b1a16', long: 1.05 } },
];
function initNight() {
  const box = $('.night'), scene = $('.night-scene'), dark = $('.night-dark'), log = $('.js-night-log');
  let seed = 7;
  const r = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
  const greens = ['#24401f', '#2f5228', '#3a6330', '#1d3319', '#46703a', '#2a4a2a'];
  let html = '';
  for (let i = 0; i < 90; i++) {
    const w = 30 + r() * 80;
    html += `<span class="leaf" style="left:${(r() * 104 - 4).toFixed(1)}%;top:${(r() * 104 - 4).toFixed(1)}%;width:${w.toFixed(0)}px;height:${(w * 0.55).toFixed(0)}px;--lc:${greens[i % greens.length]};transform:rotate(${(r() * 360).toFixed(0)}deg)"></span>`;
  }
  for (let i = 0; i < 9; i++) html += `<span class="firefly" style="left:${(r() * 95).toFixed(1)}%;top:${(r() * 80).toFixed(1)}%;animation-delay:${(r() * 3).toFixed(2)}s;animation-duration:${(2.5 + r() * 2).toFixed(2)}s"></span>`;
  html += NIGHT_BUGS.map((b, i) => `<button class="hidden-bug" data-i="${i}" style="left:${b.x}%;top:${b.y}%;--rot:${b.rot}deg" aria-label="something in the leaves">${bugSVG(b.o)}<span class="tag">${b.name}</span></button>`).join('');
  scene.innerHTML = html;

  const found = new Set();
  let tx = 0, ty = 0, hovering = false, visible = false;
  const R = () => (innerWidth < 600 ? 85 : 115);
  const setTorch = (x, y) => { tx = x; ty = y; dark.style.setProperty('--x', x + 'px'); dark.style.setProperty('--y', y + 'px'); dark.style.setProperty('--r', R() + 'px'); };
  const local = (e) => { const b = box.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; };
  box.addEventListener('pointermove', (e) => { hovering = true; setTorch(...local(e)); });
  box.addEventListener('pointerdown', (e) => { hovering = true; setTorch(...local(e)); });
  box.addEventListener('pointerleave', () => (hovering = false));
  new IntersectionObserver(([e]) => (visible = e.isIntersecting)).observe(box);
  // idle sweep so the torch is "alive" before you touch it
  (function sweep(now) {
    if (visible && !hovering && !box.classList.contains('lit')) {
      const t = now / 1000;
      setTorch(box.clientWidth * (0.5 + 0.35 * Math.sin(t * 0.7)), box.clientHeight * (0.45 + 0.25 * Math.sin(t * 1.3)));
    }
    requestAnimationFrame(sweep);
  })(0);

  scene.addEventListener('click', (e) => {
    const btn = e.target.closest('.hidden-bug'); if (!btn) return;
    const i = +btn.dataset.i;
    const b = btn.getBoundingClientRect(), box0 = box.getBoundingClientRect();
    const d = Math.hypot(b.left + b.width / 2 - box0.left - tx, b.top + b.height / 2 - box0.top - ty);
    if (!box.classList.contains('lit') && d > R() * 0.9) { log.textContent = 'something rustled… too dark to see it'; return; }
    if (found.has(i)) { log.textContent = `already logged: ${NIGHT_BUGS[i].name}`; return; }
    found.add(i);
    btn.classList.add('found');
    btn.setAttribute('aria-label', NIGHT_BUGS[i].name + ' (logged)');
    $('.js-found').textContent = found.size;
    log.textContent = `logged: ${NIGHT_BUGS[i].name} ✓`;
    if (found.size === NIGHT_BUGS.length) {
      box.classList.add('done');
      log.textContent = 'survey complete! all six beetles logged 🎉';
      Ach.unlock('night');
    }
  });
  // keyboard players: focusing a beetle points the torch at it
  scene.addEventListener('focusin', (e) => {
    const btn = e.target.closest('.hidden-bug'); if (!btn) return;
    hovering = true;
    setTorch(btn.offsetLeft, btn.offsetTop);
  });
  $('.js-lights').onclick = (e) => {
    const on = box.classList.toggle('lit');
    e.target.textContent = on ? 'lights off' : 'lights on';
    log.textContent = on ? 'lights on (cheater 😄 but very accessible)' : 'back to the dark…';
  };
  $('.js-night-reset').onclick = () => {
    found.clear(); $$('.hidden-bug').forEach((b) => b.classList.remove('found'));
    box.classList.remove('done'); $('.js-found').textContent = 0; log.textContent = 'reset. The beetles are hiding again';
  };
}

/* ---------------------------------------------------------
   COME-BACK TAB TITLE
   --------------------------------------------------------- */
function initTabTitle() {
  const orig = document.title;
  document.addEventListener('visibilitychange', () => { document.title = document.hidden ? '🪲 psst… Doris misses you' : orig; });
}

/* ---------------------------------------------------------
   MARQUEE of current obsessions
   --------------------------------------------------------- */
const OBSESSIONS = ['currently obsessed with', 'stag beetles', 'risograph printing', 'night buses', 'variable fonts', 'bica at 9am', 'museum labels', 'Alice Coltrane', 'moss', 'tiny web toys', 'field recordings'];
function initMarquee() {
  const items = OBSESSIONS.map((o, i) => `<span${i === 0 ? ' style="opacity:.6"' : ''}>${o}</span>`).join('');
  $('.marquee-track').innerHTML = items + items;   // two copies → seamless loop at -50%
}

/* ---------------------------------------------------------
   LIFE IN WEEKS
   --------------------------------------------------------- */
const BIRTH = new Date('1994-03-14');
const LIFE_EVENTS = [
  ['1994-03-14', 'Born in Porto, 3.2 kg, already curious'],
  ['2000-09-12', 'First day of school. Brought a snail.'],
  ['2006-07-02', 'Found a stag beetle in the garden'],
  ['2009-10-10', 'Made my first website'],
  ['2011-08-20', 'Moved to Lisbon'],
  ['2013-09-20', 'Started a BA in Communication Design'],
  ['2016-02-01', 'Junior designer at the natural history museum'],
  ['2019-05-06', 'Went freelance'],
  ['2020-03-16', 'The world stopped. Started rearing beetles on the balcony.'],
  ['2022-04-22', 'Published Census of Small Things'],
  ['2024-10-15', 'First conference talk'],
];
function initWeeks() {
  const WEEK = 7 * 24 * 3600 * 1000;
  const wk = (d) => Math.floor((d - BIRTH) / WEEK);
  const now = wk(new Date());
  const rows = Math.floor(now / 52) + 1;
  const ev = new Map(LIFE_EVENTS.map(([d, t]) => [wk(new Date(d)), [d, t]]));
  let html = '';
  for (let i = 0; i < rows * 52; i++) {
    const cls = i === now ? 'today' : ev.has(i) ? 'ev' : i > now ? 'future' : '';
    html += `<i${cls ? ` class="${cls}"` : ''}${ev.has(i) ? ` data-w="${i}"` : ''}></i>`;
  }
  const grid = $('.weeks-grid');
  grid.innerHTML = html;
  $('.weeks-ages').style.gridTemplateRows = `repeat(${rows}, 1fr)`;
  $('.weeks-ages').innerHTML = Array.from({ length: rows }, (_, r) => `<span>${r % 5 === 0 ? r : ''}</span>`).join('');
  const tip = $('.js-weeks-tip');
  const show = (i) => {
    const [d, t] = ev.get(i);
    tip.innerHTML = `<b>week ${i.toLocaleString('en')}</b> · age ${Math.floor(i / 52)} · ${new Date(d).toLocaleDateString('en-GB', { month: 'short', year: 'numeric' })} · ${t}`;
    $$('.ev', grid).forEach((x) => x.classList.toggle('on', +x.dataset.w === i));
  };
  let hovering = false, k = 0;
  grid.addEventListener('pointerover', (e) => { const d = e.target.closest('.ev'); if (d) { hovering = true; show(+d.dataset.w); } });
  grid.addEventListener('pointerleave', () => (hovering = false));
  // auto-tour the milestones for touch screens and passers-by
  const keys = [...ev.keys()];
  setInterval(() => { if (!hovering && !REDUCED) show(keys[k++ % keys.length]); }, 2600);
  show(keys[2]);
  tip.insertAdjacentHTML('afterend', '');
  grid.title = `${now.toLocaleString('en')} weeks so far`;
}

/* ---------------------------------------------------------
   THEN / NOW slider
   --------------------------------------------------------- */
function initThenNow() {
  const ba = $('.ba'), range = $('.ba-range');
  const set = (v) => ba.style.setProperty('--pos', v + '%');
  range.addEventListener('input', () => set(range.value));
  // a little "peek" the first time it scrolls into view, to show it's draggable
  let peeked = false;
  new IntersectionObserver(async ([e]) => {
    if (!e.isIntersecting || peeked || REDUCED) return;
    peeked = true;
    for (const v of [50, 32, 68, 50]) {
      ba.style.transition = 'none';
      const from = +range.value, steps = 20;
      for (let s = 1; s <= steps; s++) { const x = from + (v - from) * (s / steps); set(x); range.value = x; await sleep(16); }
    }
  }, { threshold: 0.6 }).observe(ba);
}

/* ---------------------------------------------------------
   VIRTUAL PET: Bert the stag beetle
   --------------------------------------------------------- */
const Pet = {};
function initPet() {
  const KEY = 'wren-pet';
  const tank = $('.pet-tank'), bert = $('.pet-bert'), fx = $('.pet-fx'), say = $('.pet-say'), log = $('.js-pet-log');
  bert.innerHTML = bugSVG({ shell: '#5b2a12', mandibles: true, long: 1.1 });
  $('.pet-plants').innerHTML = [6, 19, 74, 90].map((l, i) => `<i style="left:${l}%;--h:${70 + ((i * 37) % 60)}px;--d:${i * .7}s"></i>`).join('');

  const ON_PAGE = { food: 1 / 6, fun: 1 / 5, energy: 1 / 9 };   // points per second while you watch
  const AWAY = { food: 1 / 180, fun: 1 / 150, energy: 1 / 300 }; // gentler while you're gone
  const nowS = () => Date.now() / 1000;
  const fresh = { food: 72, fun: 55, energy: 80, t: nowS(), born: Date.now() };
  const st = Object.assign({}, fresh, JSON.parse(localStorage.getItem(KEY) || 'null') || {});
  const away = Math.min(nowS() - st.t, 3 * 86400);
  for (const k in AWAY) st[k] = Math.max(0, st[k] - AWAY[k] * away);
  const save = () => { st.t = nowS(); localStorage.setItem(KEY, JSON.stringify(st)); };

  let x = 120, target = 120, mode = 'wander', idleUntil = 0, item = null, lastT = performance.now(), lastPet = 0, pets = 0, shown = '';
  const W = () => tank.clientWidth;
  const clamp = (v) => Math.max(10, Math.min(W() - 80, v));

  const speak = (msg, ms = 2200) => {
    say.textContent = msg; say.classList.add('on');
    say.style.left = Math.max(8, Math.min(W() - 200, x - 40)) + 'px';
    clearTimeout(speak._t); speak._t = setTimeout(() => say.classList.remove('on'), ms);
  };
  const float = (ch, n = 3) => {
    for (let i = 0; i < n; i++) {
      const s = document.createElement('span');
      s.className = 'pet-float'; s.textContent = ch;
      s.style.left = x + 30 + rand(-20, 20) + 'px'; s.style.animationDelay = i * 0.15 + 's';
      fx.append(s); setTimeout(() => s.remove(), 1800);
    }
  };
  const mood = () => {
    const low = Object.entries({ food: st.food, fun: st.fun, energy: st.energy }).sort((a, b) => a[1] - b[1])[0];
    if (mode === 'sleep') return 'asleep';
    if (low[1] >= 75) return 'thriving';
    if (low[1] >= 45) return 'doing fine';
    const word = { food: ['peckish', 'starving'], fun: ['bored', 'sulking'], energy: ['sleepy', 'exhausted'] }[low[0]];
    return low[1] >= 18 ? word[0] : word[1];
  };
  const render = () => {
    for (const k of ['food', 'fun', 'energy']) {
      const v = Math.round(st[k]);
      $(`.js-pb-${k}`).style.width = v + '%';
      $(`.js-pb-${k}`).classList.toggle('low', v < 25);
      $(`.js-pn-${k}`).textContent = v;
    }
    const m = mood();
    if (m !== shown) {
      shown = m;
      $('.js-pet-mood').textContent = m;
      if (['starving', 'sulking', 'exhausted'].includes(m)) speak({ starving: 'is there… a leaf… anywhere', sulking: 'nobody plays with me', exhausted: 'need… nap…' }[m], 3200);
    }
    $('.js-pet-age').textContent = 'day ' + (Math.floor((Date.now() - st.born) / 864e5) + 1);
    if (st.food >= 90 && st.fun >= 90 && st.energy >= 90) Ach.unlock('pet');
  };
  const bump = (k, d) => { st[k] = Math.max(0, Math.min(100, st[k] + d)); render(); save(); };

  const drop = (emoji, cls) => {
    item?.el.remove();
    const el = document.createElement('span');
    el.className = 'pet-item ' + cls; el.textContent = emoji;
    const ix = clamp(rand(40, W() - 120));
    el.style.left = ix + 'px';
    fx.append(el);
    item = { el, x: ix, kind: cls };
    target = ix - 20; mode = 'fetch';
  };

  const act = {
    feed() {
      if (mode === 'sleep') return speak('shh. he’s asleep.');
      if (st.food > 92) return speak('Bert is full. He looks offended.');
      drop('🍃', 'leaf'); log.textContent = 'a leaf! Bert is on his way.';
    },
    play() {
      if (mode === 'sleep') return speak('shh. he’s asleep.');
      if (st.energy < 12) return speak('too sleepy to play…');
      if (st.food < 12) return speak('food first. then fun.');
      drop('🎾', 'ball'); log.textContent = 'fetch! (beetles are bad at fetch)';
    },
    sleep() {
      if (mode === 'sleep') return;
      mode = 'sleep'; item?.el.remove(); item = null;
      tank.classList.add('asleep'); bert.classList.remove('walking');
      log.textContent = 'lights out. zzz…'; render();
      const zz = setInterval(() => float('z', 1), 700);
      const fill = setInterval(() => bump('energy', 6), 400);
      setTimeout(() => { clearInterval(zz); clearInterval(fill); tank.classList.remove('asleep'); mode = 'wander'; speak('*big beetle yawn*'); log.textContent = 'Bert is up!'; render(); }, REDUCED ? 1500 : 6500);
    },
    pet() {
      if (mode === 'sleep') return speak('…zzz…');
      const t = Date.now();
      pets = t - lastPet < 1200 ? pets + 1 : 0; lastPet = t;
      if (pets > 6) { speak('ok. that’s plenty.'); return; }
      float('♥', 3); bump('fun', 5);
      speak(pick(['*happy clicking noises*', 'more scratches pls', '♥', 'best day ever', 'my mandibles are majestic']));
    },
  };
  Pet.act = act;
  $$('.pet-actions button').forEach((b) => (b.onclick = () => act[b.dataset.act]()));
  bert.onclick = () => act.pet();

  const loop = (t) => {
    const dt = Math.min(0.1, (t - lastT) / 1000); lastT = t;
    if (mode !== 'sleep') for (const k in ON_PAGE) st[k] = Math.max(0, st[k] - ON_PAGE[k] * dt * (mode === 'fetch' ? 0.3 : 1));
    const happy = Math.min(st.fun, st.energy);
    const speed = (mode === 'fetch' ? 110 : 40) * (happy < 20 ? 0.5 : 1);
    if (mode !== 'sleep') {
      if (mode === 'wander' && Math.abs(target - x) < 2 && t > idleUntil) { target = clamp(rand(20, W())); idleUntil = t + rand(1500, 4500); }
      const d = target - x;
      if (Math.abs(d) > 2) {
        x += Math.sign(d) * Math.min(Math.abs(d), speed * dt);
        bert.classList.add('walking');
        bert.style.setProperty('--r', d > 0 ? '90deg' : '-90deg');
      } else {
        bert.classList.remove('walking');
        if (mode === 'fetch' && item) {
          const it = item; item = null; mode = 'wander'; idleUntil = t + 1800;
          it.el.classList.add('gone'); setTimeout(() => it.el.remove(), 500);
          if (it.kind === 'leaf') { bump('food', 28); float('✦', 2); speak(pick(['nom nom nom', 'crunchy!', 'leaf of the day ✦'])); }
          else { bump('fun', 24); bump('energy', -8); float('♥', 2); speak(pick(['again! again!', 'I am the fastest beetle', 'got it (sort of)'])); }
        }
      }
    }
    bert.style.setProperty('--x', x + 'px');
    if (Math.round(t / 250) !== Math.round((t - dt * 1000) / 250)) render();
    requestAnimationFrame(loop);
  };
  render();
  requestAnimationFrame(loop);
  setInterval(save, 3000);
  addEventListener('pagehide', save);
  if (away > 600) setTimeout(() => speak(`you were gone ${away > 7200 ? Math.round(away / 3600) + ' hours' : Math.round(away / 60) + ' minutes'}! I missed you`, 3500), 1200);
}

/* ---------------------------------------------------------
   wren.os: a desktop with draggable windows
   --------------------------------------------------------- */
const PIXEL_COLORS = ['transparent', '#1b1a16', '#ff4a1c', '#2e6a4e', '#ffe46b', '#2b3a67', '#c89b6d', '#f2eee4'];
const PIXEL_SEED =
  '0000000000000000' + '0001000000001000' + '0000100000010000' + '0000011111100000' +
  '0000111111110000' + '0001112222111000' + '0001222222221000' + '0012222122222100' +
  '0012222122222100' + '0012222122222100' + '0001222122221000' + '0001222122221000' +
  '0000122122210000' + '0001001111001000' + '0010000000000100' + '0000000000000000';
const OS_PHOTOS = [
  ['🪲', 'Doris, day one', '#2e6a4e'], ['🌿', 'the balcony "studio"', '#6b8f4e'], ['🔬', 'microscope selfie', '#2b3a67'],
  ['📚', 'too many books', '#c89b6d'], ['🌙', 'night survey, 23:40', '#1b1a16'], ['🖨️', 'riso misprint (keeper)', '#ff4f9a'],
];
const OS_TRACKS = [
  { name: 'beetle walk', notes: [0, 4, 7, 4, 9, 7, 4, 2], step: 0.22, wave: 'triangle', root: 262 },
  { name: 'rain on leaves', notes: [0, 7, 12, 7, 3, 10, 7, 5], step: 0.32, wave: 'sine', root: 220 },
  { name: 'firefly arcade', notes: [0, 12, 7, 12, 4, 12, 7, 12], step: 0.12, wave: 'square', root: 330 },
];
const OS_APPS = {
  about: { title: 'about.txt', icon: '📄', w: 330, h: 250 },
  photos: { title: 'photos', icon: '🖼️', w: 400, h: 320 },
  music: { title: 'beetle-radio.mp3', icon: '💿', w: 290, h: 260 },
  paint: { title: 'pixel.exe', icon: '🎨', w: 300, h: 380 },
  todo: { title: 'todo.txt', icon: '✅', w: 280, h: 280 },
  trash: { title: 'Trash', icon: '🗑️', w: 290, h: 250 },
};
function initDesktop() {
  const os = $('.os'), layer = $('.os-windows'), tasks = $('.os-tasks'), startBtn = $('.os-start'), menu = $('.os-start-menu');
  const wins = new Map();
  const opened = new Set();
  let Z = 10, cascade = 0;
  const touch = matchMedia('(hover: none)').matches;

  $('.os-icons').innerHTML = Object.entries(OS_APPS).map(([id, a]) =>
    `<button class="os-icon" data-app="${id}"><span class="ic">${a.icon}</span><span class="lbl">${a.title}</span></button>`).join('');
  $$('.os-icon').forEach((b) => {
    b.addEventListener(touch ? 'click' : 'dblclick', () => open(b.dataset.app));
    b.addEventListener('click', () => { $$('.os-icon').forEach((x) => x.classList.toggle('sel', x === b)); });
    b.addEventListener('keydown', (e) => { if (e.key === 'Enter') open(b.dataset.app); });
  });

  const body = {
    about: () => `<div class="app-note" contenteditable spellcheck="false">hi, I'm Wren.

I design and build small, careful software for museums, labs and curious people.

things I'm into right now:
* stag beetles (always)
* risograph printing
* variable fonts
* night buses

(you can type in here. it won't save. it's a demo, relax.)</div>`,
    photos: () => `<div class="app-photos">${OS_PHOTOS.map(([e, c, bg], i) => `<button class="ph" data-i="${i}" style="--tile:${bg}"><span>${e}</span><small>${c}</small></button>`).join('')}</div><div class="ph-big" hidden></div>`,
    music: () => `<div class="app-music"><div class="vinyl"><i></i></div><p class="track mono">${OS_TRACKS[0].name}</p><div class="music-btns"><button data-m="prev">⏮</button><button data-m="play">▶</button><button data-m="next">⏭</button></div><p class="mono small muted">made with the Web Audio API · no files</p></div>`,
    paint: () => `<div class="app-paint"><div class="px-grid"></div><div class="px-pal">${PIXEL_COLORS.map((c, i) => `<button data-c="${i}" style="--c:${c}" aria-label="colour ${i}"${i === 2 ? ' class="on"' : ''}></button>`).join('')}</div><div class="px-row mono small"><button class="link" data-px="clear">clear</button><button class="link" data-px="seed">reset beetle</button></div></div>`,
    todo: () => `<div class="app-todo"><ul></ul><form><input placeholder="add a to-do…" aria-label="New to-do"></form></div>`,
    trash: () => `<div class="app-trash"><ul>${['portfolio-v1-FINAL-final2.psd', 'ideas that were bad.txt', 'logo (comic sans).png', 'a moth I couldn’t identify.jpg', 'node_modules/ (4.2 GB)'].map((f) => `<li>🗎 ${f}</li>`).join('')}</ul><button class="mono">empty trash</button></div>`,
  };

  const setup = {
    photos(w) {
      const big = $('.ph-big', w), grid = $('.app-photos', w);
      $$('.ph', w).forEach((b) => (b.onclick = () => {
        const [e, c, bg] = OS_PHOTOS[b.dataset.i];
        big.innerHTML = `<div style="--tile:${bg}"><span>${e}</span></div><p class="mono small">${c} <button class="link">← back</button></p>`;
        big.hidden = false; grid.hidden = true;
        $('button', big).onclick = () => { big.hidden = true; grid.hidden = false; };
      }));
    },
    music(w) {
      let ctx, timer, ti = 0, step = 0, playing = false;
      const vinyl = $('.vinyl', w), playBtn = $('[data-m=play]', w), label = $('.track', w);
      const tone = (f, len, wave) => {
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.type = wave; o.frequency.value = f;
        g.gain.setValueAtTime(0.0001, ctx.currentTime);
        g.gain.exponentialRampToValueAtTime(wave === 'square' ? 0.025 : 0.06, ctx.currentTime + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + len);
        o.connect(g).connect(ctx.destination); o.start(); o.stop(ctx.currentTime + len + 0.05);
      };
      const stop = () => { playing = false; clearInterval(timer); vinyl.classList.remove('spin'); playBtn.textContent = '▶'; };
      const play = () => {
        ctx ||= new (window.AudioContext || window.webkitAudioContext)();
        dispatchEvent(new CustomEvent('wren:audio', { detail: 'radio' }));
        const tr = OS_TRACKS[ti]; playing = true; vinyl.classList.add('spin'); playBtn.textContent = '⏸';
        clearInterval(timer);
        timer = setInterval(() => { const n = tr.notes[step++ % tr.notes.length]; tone(tr.root * 2 ** (n / 12), tr.step * 1.6, tr.wave); }, tr.step * 1000);
      };
      const go = (d) => { ti = (ti + d + OS_TRACKS.length) % OS_TRACKS.length; label.textContent = OS_TRACKS[ti].name; vinyl.style.setProperty('--hue', ti * 120); if (playing) play(); };
      $$('[data-m]', w).forEach((b) => (b.onclick = () => (b.dataset.m === 'play' ? (playing ? stop() : play()) : go(b.dataset.m === 'next' ? 1 : -1))));
      const onOther = (e) => { if (e.detail !== 'radio') stop(); };
      addEventListener('wren:audio', onOther);
      w._cleanup = () => { stop(); removeEventListener('wren:audio', onOther); };
    },
    paint(w) {
      const KEY = 'wren-pixel', grid = $('.px-grid', w);
      let data = (localStorage.getItem(KEY) || PIXEL_SEED).split(''), cur = 2, down = false;
      const draw = () => { grid.innerHTML = data.map((c, i) => `<i data-i="${i}" style="--c:${PIXEL_COLORS[c]}"></i>`).join(''); };
      const set = (el) => { if (!el?.dataset.i) return; data[el.dataset.i] = String(cur); el.style.setProperty('--c', PIXEL_COLORS[cur]); localStorage.setItem(KEY, data.join('')); };
      grid.addEventListener('pointerdown', (e) => { down = true; grid.releasePointerCapture?.(e.pointerId); set(e.target); e.preventDefault(); });
      grid.addEventListener('pointerover', (e) => { if (down) set(e.target); });
      addEventListener('pointerup', () => (down = false));
      $$('.px-pal button', w).forEach((b) => (b.onclick = () => { cur = +b.dataset.c; $$('.px-pal button', w).forEach((x) => x.classList.toggle('on', x === b)); }));
      $('[data-px=clear]', w).onclick = () => { data = Array(256).fill('0'); localStorage.setItem(KEY, data.join('')); draw(); };
      $('[data-px=seed]', w).onclick = () => { data = PIXEL_SEED.split(''); localStorage.removeItem(KEY); draw(); };
      draw();
    },
    todo(w) {
      const KEY = 'wren-todo', ul = $('ul', w), form = $('form', w), input = $('input', w);
      let items = JSON.parse(localStorage.getItem(KEY) || 'null') || [['finish Moth Atlas legend', 1], ['email the museum back', 0], ['learn one (1) shader', 0], ['feed Bert', 0], ['make my personal site weirder', 1]];
      const save = () => localStorage.setItem(KEY, JSON.stringify(items));
      const draw = () => {
        ul.innerHTML = items.map(([t, d], i) => `<li><label><input type="checkbox" data-i="${i}"${d ? ' checked' : ''}> <span>${escapeHTML(t)}</span></label></li>`).join('');
        $$('input', ul).forEach((c) => (c.onchange = () => { items[c.dataset.i][1] = c.checked ? 1 : 0; save(); }));
      };
      form.onsubmit = (e) => { e.preventDefault(); if (!input.value.trim()) return; items.push([input.value.trim().slice(0, 60), 0]); input.value = ''; save(); draw(); };
      draw();
    },
    trash(w) {
      const btn = $('button', w), ul = $('ul', w);
      btn.onclick = async () => {
        btn.disabled = true;
        for (const li of $$('li', ul)) { li.classList.add('crumple'); await sleep(140); }
        await sleep(400);
        ul.innerHTML = '<li class="muted">Trash is empty. Unlike my downloads folder.</li>'; btn.remove();
      };
    },
  };

  function focus(w) {
    w.style.zIndex = ++Z;
    wins.forEach((x) => x.classList.toggle('active', x === w));
    $$('.os-task', tasks).forEach((t) => t.classList.toggle('active', t.dataset.app === w.dataset.app && !w.hidden));
  }
  function open(id) {
    menu.hidden = true; startBtn.setAttribute('aria-expanded', 'false');
    if (wins.has(id)) { const w = wins.get(id); w.hidden = false; focus(w); return; }
    const a = OS_APPS[id], W = os.clientWidth, H = os.clientHeight - 44;
    const w = document.createElement('div');
    w.className = 'win'; w.dataset.app = id;
    const narrow = W < 600, topMin = narrow ? 186 : 14;   // on phones, keep the icon grid visible
    const ww = Math.min(a.w, W - 16), hh = Math.min(a.h, H - topMin - 8);
    const left = narrow ? (W - ww) / 2 + ((cascade % 3) - 1) * 6 : 120 + ((cascade * 46) % Math.max(1, W - ww - 140));
    const top = topMin + (narrow ? (cascade % 3) * 6 : (cascade * 34) % Math.max(1, H - hh - 20));
    cascade++;
    Object.assign(w.style, { width: ww + 'px', height: hh + 'px', left: left + 'px', top: top + 'px' });
    w.innerHTML = `<div class="win-bar"><span class="win-title">${a.icon} ${a.title}</span><span class="win-btns"><button data-w="min" aria-label="Minimise">_</button><button data-w="close" aria-label="Close">×</button></span></div><div class="win-body">${body[id]()}</div>`;
    layer.append(w); wins.set(id, w);
    setup[id]?.(w);
    w.addEventListener('pointerdown', () => focus(w));
    $('[data-w=close]', w).onclick = () => close(id);
    $('[data-w=min]', w).onclick = () => { w.hidden = true; focus([...wins.values()].filter((x) => !x.hidden).pop() || w); };
    drag(w, $('.win-bar', w));
    const t = document.createElement('button');
    t.className = 'os-task'; t.dataset.app = id; t.textContent = `${a.icon} ${a.title}`;
    t.onclick = () => { if (w.hidden) { w.hidden = false; focus(w); } else if (+w.style.zIndex === Z) { w.hidden = true; t.classList.remove('active'); } else focus(w); };
    tasks.append(t);
    focus(w);
    opened.add(id);
    if (opened.size === Object.keys(OS_APPS).length) Ach.unlock('desk');
  }
  function close(id) {
    const w = wins.get(id); if (!w) return;
    w._cleanup?.(); w.classList.add('closing');
    setTimeout(() => w.remove(), 150);
    wins.delete(id); $(`.os-task[data-app="${id}"]`, tasks)?.remove();
  }
  function drag(w, handle) {
    let sx, sy, ox, oy;
    handle.addEventListener('pointerdown', (e) => {
      if (e.target.closest('button')) return;
      sx = e.clientX; sy = e.clientY; ox = w.offsetLeft; oy = w.offsetTop;
      handle.setPointerCapture(e.pointerId); w.classList.add('dragging');
    });
    handle.addEventListener('pointermove', (e) => {
      if (!w.classList.contains('dragging')) return;
      const maxX = os.clientWidth - 60, maxY = os.clientHeight - 44 - 30;
      w.style.left = Math.max(-w.offsetWidth + 80, Math.min(maxX, ox + e.clientX - sx)) + 'px';
      w.style.top = Math.max(0, Math.min(maxY, oy + e.clientY - sy)) + 'px';
    });
    const end = () => w.classList.remove('dragging');
    handle.addEventListener('pointerup', end); handle.addEventListener('pointercancel', end);
  }

  menu.innerHTML = `<p class="os-menu-head">wren<b>.os</b> 7.0</p>${Object.entries(OS_APPS).map(([id, a]) => `<button data-app="${id}">${a.icon} ${a.title}</button>`).join('')}<hr><button data-sys="tidy">🧹 close everything</button><button data-sys="off">⏻ shut down</button>`;
  $$('[data-app]', menu).forEach((b) => (b.onclick = () => open(b.dataset.app)));
  $('[data-sys=tidy]', menu).onclick = () => { [...wins.keys()].forEach(close); menu.hidden = true; };
  $('[data-sys=off]', menu).onclick = () => { [...wins.keys()].forEach(close); menu.hidden = true; $('.os-off').hidden = false; };
  const boot = async () => {
    const off = $('.os-off');
    off.innerHTML = '<p>booting wren.os…</p>'; await sleep(900);
    off.hidden = true;
    off.innerHTML = '<p>It is now safe to turn off<br>your computer.</p><button class="link js-os-boot">(or click to turn it back on)</button>';
    $('.js-os-boot').onclick = boot; open('about');
  };
  $('.js-os-boot').onclick = boot;
  startBtn.onclick = (e) => { e.stopPropagation(); menu.hidden = !menu.hidden; startBtn.setAttribute('aria-expanded', !menu.hidden); };
  document.addEventListener('click', (e) => { if (!menu.hidden && !menu.contains(e.target)) { menu.hidden = true; startBtn.setAttribute('aria-expanded', 'false'); } });

  const clock = () => ($('.js-os-clock').textContent = new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: TZ }));
  clock(); setInterval(clock, 15000);
  if (os.clientWidth >= 600) open('photos');
  open('about');
}

/* ---------------------------------------------------------
   WRAPPED: year in review stories
   --------------------------------------------------------- */
const WRAPPED = [
  { bg: '#1b1a16', fg: '#ffe46b', kick: 'Wren Okafor presents', big: '2026,<br>wrapped', sub: 'a year of small things, counted', deco: 'rings' },
  { bg: '#ff4a1c', fg: '#1b1a16', kick: 'You counted', num: 1412, big: 'beetles', sub: 'on one hill outside Lisbon. A new personal best, by 300.', deco: 'dots' },
  { bg: '#2e6a4e', fg: '#f2eee4', kick: 'Your top project', big: 'Moth Atlas', sub: '2,000 sightings · 1 very happy museum · 0 moths harmed', deco: 'blob' },
  { bg: '#ffe46b', fg: '#1b1a16', kick: 'Books finished', num: 23, big: 'books', sub: 'top genre: “nature writing, but make it sad”', deco: 'stripes' },
  { bg: '#2b3a67', fg: '#cfe3ef', kick: 'You listened to', num: 611, big: 'hours of rain', sub: 'that puts you in the top 0.5% of rain-sound listeners worldwide', deco: 'rain' },
  { bg: '#ff4f9a', fg: '#fffaf0', kick: 'Your colour of the year', big: '#FF4A1C', sub: 'used in 9 of 12 projects. you have a type.', swatch: '#ff4a1c', deco: 'rings' },
  { bg: '#f2eee4', fg: '#1b1a16', summary: true },
];
function initWrapped() {
  const card = $('.wr-card'), slideEl = $('.wr-slide'), bars = $('.wr-bars');
  const DUR = 5200;
  let i = 0, inView = false, held = false, raf, t0, elapsed = 0;
  bars.innerHTML = WRAPPED.map(() => '<span><i></i></span>').join('');
  const countUp = (el, to) => {
    if (REDUCED) { el.textContent = to.toLocaleString('en'); return; }
    const s = performance.now();
    const f = (t) => { const p = Math.min(1, (t - s) / 1100); el.textContent = Math.round(to * (1 - (1 - p) ** 3)).toLocaleString('en'); if (p < 1) requestAnimationFrame(f); };
    requestAnimationFrame(f);
  };
  const show = (n) => {
    i = Math.max(0, Math.min(WRAPPED.length - 1, n)); elapsed = 0; t0 = performance.now();
    const s = WRAPPED[i];
    card.style.setProperty('--wbg', s.bg); card.style.setProperty('--wfg', s.fg);
    $$('i', bars).forEach((b, k) => (b.style.width = k < i ? '100%' : '0%'));
    if (s.summary) {
      slideEl.innerHTML = `<div class="wr-in wr-sum"><p class="wr-kick mono">WREN’S 2026</p>
        <dl><div><dt>Top bug</dt><dd>stag beetle 🪲</dd></div><div><dt>Top project</dt><dd>Moth Atlas</dd></div><div><dt>Beetles counted</dt><dd>1,412</dd></div><div><dt>Books</dt><dd>23</dd></div><div><dt>Commits</dt><dd>1,804</dd></div><div><dt>New skill</dt><dd>Three.js (sort of)</dd></div><div><dt>Lowlight</dt><dd>lost a Figma file in March</dd></div></dl>
        <p class="wr-foot mono">wren.studio/wrapped</p></div>`;
      Ach.unlock('wrapped');
    } else {
      slideEl.innerHTML = `<div class="wr-deco ${s.deco}" aria-hidden="true"></div><div class="wr-in">
        <p class="wr-kick mono">${s.kick}</p>
        ${s.num != null ? `<p class="wr-num">0</p>` : ''}
        ${s.swatch ? `<span class="wr-swatch" style="background:${s.swatch}"></span>` : ''}
        <p class="wr-big">${s.big}</p><p class="wr-sub">${s.sub}</p></div>`;
      if (s.num != null) countUp($('.wr-num', slideEl), s.num);
    }
  };
  const tick = (t) => {
    if (inView && !held && i < WRAPPED.length - 1 && !REDUCED) {
      elapsed += t - t0;
      const p = Math.min(1, elapsed / DUR);
      $$('i', bars)[i].style.width = p * 100 + '%';
      if (p >= 1) show(i + 1);
    }
    t0 = t;
    raf = requestAnimationFrame(tick);
  };
  $('.wr-next').onclick = () => show(i + 1);
  $('.wr-prev').onclick = () => show(i - 1);
  card.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') show(i + 1); if (e.key === 'ArrowLeft') show(i - 1); });
  card.addEventListener('pointerdown', () => (held = true));
  addEventListener('pointerup', () => (held = false));
  $('.js-wr-replay').onclick = () => show(0);
  new IntersectionObserver(([e]) => (inView = e.isIntersecting), { threshold: 0.5 }).observe(card);
  show(0);
  raf = requestAnimationFrame(tick);
}

/* ---------------------------------------------------------
   SPEEDRUN timer for the achievements
   --------------------------------------------------------- */
const Speedrun = {
  KEY: 'wren-speedrun', PBKEY: 'wren-speedrun-pb',
  run: null,
  fmt(ms) { const m = Math.floor(ms / 60000), s = Math.floor(ms / 1000) % 60, cs = Math.floor(ms / 10) % 100; return `${m}:${String(s).padStart(2, '0')}.${String(cs).padStart(2, '0')}`; },
  pb() { return +localStorage.getItem(this.PBKEY) || 0; },
  save() { this.run ? localStorage.setItem(this.KEY, JSON.stringify(this.run)) : localStorage.removeItem(this.KEY); },
  init() {
    this.el = $('.speedrun');
    this.run = JSON.parse(localStorage.getItem(this.KEY) || 'null');
    $('.js-speedrun').onclick = () => this.start();
    $('.js-sr-quit').onclick = () => { this.run = null; this.save(); this.el.hidden = true; };
    this.renderPB();
    if (this.run) { this.el.hidden = false; this.render(); this.loop(); }
  },
  renderPB() { const pb = this.pb(); $('.js-pb').textContent = pb ? `· PB ${this.fmt(pb)}` : ''; },
  start() {
    Ach.got.clear(); localStorage.removeItem('wren-ach'); Ach.render();
    this.run = { start: Date.now(), splits: [] };
    this.save(); this.el.hidden = false; this.render(); this.loop();
    toast(`GO! Unlock all ${ACHIEVEMENTS.length} achievements. Timer's running.`, 3500);
    scrollTo({ top: 0, behavior: REDUCED ? 'auto' : 'smooth' });
  },
  split(id) {
    if (!this.run || this.run.done) return;
    this.run.splits.push([id, Date.now() - this.run.start]);
    if (Ach.got.size === ACHIEVEMENTS.length) {
      this.run.done = Date.now() - this.run.start;
      const pb = this.pb();
      if (!pb || this.run.done < pb) { localStorage.setItem(this.PBKEY, this.run.done); this.run.newPB = true; }
      this.renderPB();
    }
    this.save(); this.render();
  },
  render() {
    const r = this.run; if (!r) return;
    const ms = r.done ?? Date.now() - r.start;
    $('.sr-time', this.el).textContent = this.fmt(ms);
    this.el.classList.toggle('done', !!r.done);
    $('.sr-splits', this.el).innerHTML = r.splits.slice(-4).map(([id, t]) => {
      const a = ACHIEVEMENTS.find((x) => x[0] === id);
      return `<li><span>${a[1]} ${a[2]}</span><b>${this.fmt(t)}</b></li>`;
    }).join('') || '<li class="muted">no splits yet. go go go</li>';
    const pb = this.pb();
    $('.sr-pb', this.el).textContent = r.done ? (r.newPB ? '★ NEW PERSONAL BEST ★' : `PB ${this.fmt(pb)} · so close`) : `${r.splits.length}/${ACHIEVEMENTS.length}${pb ? ' · PB ' + this.fmt(pb) : ''}`;
  },
  loop() {
    if (!this.run || this.run.done) return;
    $('.sr-time', this.el).textContent = this.fmt(Date.now() - this.run.start);
    requestAnimationFrame(() => this.loop());
  },
};

/* ---------------------------------------------------------
   TAPE DECK: generative background music, no audio files
   Each tape is a little recipe: tempo, chords, drum patterns
   and which instruments play. The engine schedules 16th notes
   slightly ahead of time with the Web Audio clock, then runs
   everything through a "tape" chain: a warm low-pass filter,
   hiss, and a slow pitch wobble (wow & flutter).
   --------------------------------------------------------- */
const TAPES = [
  { side: 'A', title: 'Balcony lo-fi', sub: '78 bpm · dusty keys, soft drums', color: '#ffe46b', bpm: 78, swing: 0.2, cutoff: 2300, hiss: 0.010,
    chords: [[65, 69, 72, 76], [64, 67, 71, 74], [62, 65, 69, 72], [60, 64, 67, 71]],
    keys: { type: 'triangle', gain: 0.045, cutoff: 1500, hits: [0, 10], len: 6 },
    bass: { type: 'sine', gain: 0.2, steps: [0, 7, 10] },
    mel: { type: 'sine', gain: 0.03, density: 0.2, scale: [0, 2, 4, 7, 9], base: 72 },
    drums: { k: 'x......x..x.....', s: '....x.......x...', h: '..x...x...x...x.' } },
  { side: 'B', title: 'Night bus', sub: '92 bpm · synth arps for window-staring', color: '#8ab4ff', bpm: 92, swing: 0, cutoff: 3600, hiss: 0.007,
    chords: [[57, 60, 64, 67], [53, 57, 60, 64], [48, 52, 55, 60], [55, 59, 62, 67]],
    keys: { type: 'sine', gain: 0.03, cutoff: 900, hits: [0], len: 16, attack: 0.4 },
    arp: { type: 'sawtooth', gain: 0.022, cutoff: 1700 },
    bass: { type: 'sawtooth', gain: 0.06, cutoff: 420, steps: [0, 3, 6, 8, 11, 14], oct: true },
    drums: { k: 'x...x...x...x...', s: '....x.......x...', h: '.x.x.x.x.x.x.x.x' } },
  { side: 'A', title: 'Beetle quest (8-bit)', sub: '132 bpm · overworld chiptune', color: '#ff7a55', bpm: 132, swing: 0, cutoff: 7000, hiss: 0.004,
    chords: [[60, 64, 67], [57, 60, 64], [53, 57, 60], [55, 59, 62]],
    bass: { type: 'triangle', gain: 0.16, steps: [0, 4, 8, 12, 14], oct: true },
    mel: { type: 'square', gain: 0.022, density: 0.55, scale: [0, 2, 4, 7, 9, 12], base: 72, len: 1 },
    drums: { k: 'x.......x.......', s: '....x.......x..x', h: '..x...x...x...x.' } },
  { side: 'B', title: 'Rain on the shed roof', sub: 'ambient · slow pads + rain', color: '#8fd4a8', bpm: 60, swing: 0, cutoff: 1800, hiss: 0.012, rain: true,
    chords: [[50, 57, 62, 65], [46, 53, 58, 62], [48, 55, 60, 64], [45, 52, 57, 60]],
    keys: { type: 'sine', gain: 0.035, cutoff: 1000, hits: [0], len: 18, attack: 1.8, release: 2 },
    mel: { type: 'sine', gain: 0.018, density: 0.1, scale: [0, 2, 5, 7, 9], base: 74, len: 4 } },
];
const Tape = {
  i: 0, vol: 0.55, playing: false, step: 0, nextT: 0, timer: null, elapsed: 0, beds: [], melody: [],
  mtof: (m) => 440 * 2 ** ((m - 69) / 12),
  ensure() {
    if (this.ctx) return;
    const ctx = (this.ctx = new (window.AudioContext || window.webkitAudioContext)());
    this.master = ctx.createGain(); this.master.gain.value = 0;
    this.tone = ctx.createBiquadFilter(); this.tone.type = 'lowpass'; this.tone.Q.value = 0.4;
    this.bus = ctx.createGain();
    this.bus.connect(this.tone).connect(this.master).connect(ctx.destination);
    // wow & flutter: a slow wobble on every note's pitch
    const lfo = ctx.createOscillator(); lfo.frequency.value = 0.55;
    this.flutter = ctx.createGain(); this.flutter.gain.value = 7; // cents
    lfo.connect(this.flutter); lfo.start();
    this.noise = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const d = this.noise.getChannelData(0);
    for (let k = 0; k < d.length; k++) d[k] = Math.random() * 2 - 1;
  },
  // a seeded melody so each tape loops the same tune, like a real recording
  compose(t) {
    let seed = t.title.length * 9301 + t.bpm;
    const r = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    this.melody = Array.from({ length: 4 }, () => Array.from({ length: 16 }, (_, s) =>
      t.mel && r() < t.mel.density * (s % 4 === 0 ? 1.6 : s % 2 ? 0.6 : 1) ? t.mel.base + t.mel.scale[Math.floor(r() * t.mel.scale.length)] : 0));
  },
  voice(m, t, dur, o) {
    const ctx = this.ctx, osc = ctx.createOscillator(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    osc.type = o.type; osc.frequency.value = this.mtof(m);
    this.flutter.connect(osc.detune);
    f.type = 'lowpass'; f.frequency.value = o.cutoff || 4000;
    const a = o.attack || 0.01, rel = o.release || 0.25;
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(o.gain, t + a);
    g.gain.setTargetAtTime(0, t + Math.max(a, dur), rel / 3);
    osc.connect(f).connect(g).connect(this.bus);
    osc.start(t); osc.stop(t + a + dur + rel + 0.1);
    osc.onended = () => { try { this.flutter.disconnect(osc.detune); } catch {} };
  },
  hit(kind, t) {
    const ctx = this.ctx, g = ctx.createGain();
    g.connect(this.bus);
    if (kind === 'k') {
      const o = ctx.createOscillator();
      o.frequency.setValueAtTime(120, t); o.frequency.exponentialRampToValueAtTime(42, t + 0.14);
      g.gain.setValueAtTime(0.5, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.3);
      o.connect(g); o.start(t); o.stop(t + 0.32);
      return;
    }
    const n = ctx.createBufferSource(), f = ctx.createBiquadFilter();
    n.buffer = this.noise;
    f.type = kind === 's' ? 'bandpass' : 'highpass';
    f.frequency.value = kind === 's' ? 1800 : 7000;
    const peak = kind === 's' ? 0.22 : 0.05, len = kind === 's' ? 0.16 : 0.04;
    g.gain.setValueAtTime(peak, t); g.gain.exponentialRampToValueAtTime(0.001, t + len);
    n.connect(f).connect(g); n.start(t, Math.random()); n.stop(t + len + 0.02);
  },
  bed(freq, type, gain) {   // looping noise: tape hiss, rain
    const ctx = this.ctx, n = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    n.buffer = this.noise; n.loop = true;
    f.type = type; f.frequency.value = freq; g.gain.value = gain;
    n.connect(f).connect(g).connect(this.master);
    n.start(); this.beds.push(n);
  },
  playStep(n, t) {
    const tp = TAPES[this.i], s = n % 16, bar = Math.floor(n / 16);
    const chord = tp.chords[bar % tp.chords.length], spb = 60 / tp.bpm / 4;
    if (tp.drums) for (const k of 'ksh') if (tp.drums[k][s] === 'x') this.hit(k, t);
    if (tp.bass?.steps.includes(s)) this.voice(chord[0] - 24 + (tp.bass.oct && s % 8 ? 12 : 0), t, spb * 1.8, tp.bass);
    if (tp.keys?.hits.includes(s)) chord.forEach((m, k) => this.voice(m, t + k * 0.012, spb * tp.keys.len, tp.keys));
    if (tp.arp) this.voice(chord[s % chord.length] + 12, t, spb * 0.8, tp.arp);
    const m = this.melody[bar % 4][s];
    if (m) this.voice(m, t, spb * (tp.mel.len || 2), tp.mel);
    if (tp.rain && Math.random() < 0.12) this.voice(84 + Math.floor(Math.random() * 12), t + Math.random() * spb, 0.02, { type: 'sine', gain: 0.012, release: 0.15 });
  },
  tick() {
    const tp = TAPES[this.i], spb = 60 / tp.bpm / 4;
    const ahead = document.hidden ? 1.6 : 0.15;   // background tabs only wake up once a second
    while (this.nextT < this.ctx.currentTime + ahead) {
      this.playStep(this.step, this.nextT + (this.step % 2 ? tp.swing * spb : 0));
      this.nextT += spb; this.step++;
    }
  },
  startBeds() {
    const tp = TAPES[this.i];
    this.bed(5200, 'highpass', tp.hiss);
    if (tp.rain) { this.bed(900, 'lowpass', 0.05); this.bed(2500, 'bandpass', 0.018); }
  },
  stopBeds() { this.beds.forEach((b) => b.stop()); this.beds = []; },
  clunk() {   // the mechanical "ka-chunk" of a tape deck key
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    const n = this.ctx.createBufferSource(), f = this.ctx.createBiquadFilter(), g = this.ctx.createGain();
    n.buffer = this.noise; f.type = 'lowpass'; f.frequency.value = 600;
    g.gain.setValueAtTime(0.35 * this.vol + 0.05, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.07);
    n.connect(f).connect(g).connect(this.ctx.destination); n.start(t); n.stop(t + 0.08);
  },
  play() {
    this.ensure(); this.ctx.resume();
    if (this.playing) return;
    const tp = TAPES[this.i];
    this.clunk();
    this.playing = true; this.step = 0; this.nextT = this.ctx.currentTime + 0.12;
    this.tone.frequency.value = tp.cutoff;
    this.compose(tp); this.startBeds();
    this.master.gain.cancelScheduledValues(this.ctx.currentTime);
    this.master.gain.setTargetAtTime(this.vol * 0.9, this.ctx.currentTime, 0.15);
    clearInterval(this.timer); this.timer = setInterval(() => this.tick(), 25);
    dispatchEvent(new CustomEvent('wren:audio', { detail: 'tape' }));
    this.ui();
  },
  stop(quiet) {
    if (!this.playing) return;
    this.playing = false; clearInterval(this.timer);
    const t = this.ctx.currentTime;
    this.master.gain.cancelScheduledValues(t);
    this.master.gain.setTargetAtTime(0, t, 0.06);
    const beds = this.beds; this.beds = [];
    setTimeout(() => beds.forEach((b) => b.stop()), 300);
    if (!quiet) this.clunk();
    this.ui();
  },
  async change(d) {
    const was = this.playing;
    if (was) this.stop(true);
    this.clunk();
    this.i = (this.i + d + TAPES.length) % TAPES.length;
    this.elapsed = 0; this.save();
    this.el.classList.add('ff'); this.ui();
    await sleep(REDUCED ? 0 : 550);
    this.el.classList.remove('ff');
    if (was) this.play();
  },
  pick(i) { if (i !== this.i) this.change(i - this.i); else if (!this.playing) this.play(); },
  save() { localStorage.setItem('wren-tape', JSON.stringify({ i: this.i, vol: this.vol })); },
  ui() {
    const tp = TAPES[this.i];
    this.el.classList.toggle('playing', this.playing);
    $('.cassette', this.el).style.setProperty('--tc', tp.color);
    $('.js-cass-side').textContent = tp.side;
    $('.js-cass-title').textContent = tp.title;
    $('.js-cass-sub').textContent = tp.sub;
    const pb = $('.js-tape-play');
    pb.textContent = this.playing ? '❚❚' : '▶';
    pb.setAttribute('aria-label', this.playing ? 'Pause' : 'Play');
    $$('.tape-shelf button').forEach((b, k) => b.setAttribute('aria-current', k === this.i));
  },
  init() {
    this.el = $('.tape');
    const saved = JSON.parse(localStorage.getItem('wren-tape') || '{}');
    this.i = saved.i ?? 0; this.vol = saved.vol ?? 0.55;
    const btn = $('.tape-btn'), deck = $('.tape-deck'), vol = $('.js-tape-vol');
    vol.value = Math.round(this.vol * 100);
    $('.tape-shelf').innerHTML = TAPES.map((t, k) =>
      `<li><button data-i="${k}" style="--c:${t.color}"><i></i>${t.title}<small>side ${t.side}</small></button></li>`).join('');
    $$('.tape-shelf button').forEach((b) => (b.onclick = () => this.pick(+b.dataset.i)));
    const toggle = (on) => { deck.hidden = !on; btn.setAttribute('aria-expanded', on); };
    btn.onclick = (e) => { e.stopPropagation(); toggle(deck.hidden); };
    document.addEventListener('click', (e) => { if (!deck.hidden && !this.el.contains(e.target)) toggle(false); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !deck.hidden) { toggle(false); btn.focus(); } });
    $$('.deck-keys button').forEach((b) => (b.onclick = () => {
      ({ play: () => (this.playing ? this.stop() : this.play()), stop: () => this.stop(), prev: () => this.change(-1), next: () => this.change(1) })[b.dataset.k]();
    }));
    vol.oninput = () => {
      this.vol = vol.value / 100; this.save();
      if (this.playing) this.master.gain.setTargetAtTime(this.vol * 0.9, this.ctx.currentTime, 0.05);
    };
    addEventListener('wren:audio', (e) => { if (e.detail !== 'tape') this.stop(true); });
    // tape counter + reels that fill up as a "side" plays (3 minutes per side)
    setInterval(() => {
      if (this.playing) this.elapsed += 0.25;
      $('.js-tape-counter').textContent = String(Math.floor(this.elapsed * 1.7) % 1000).padStart(3, '0');
      $('.cassette', this.el).style.setProperty('--p', ((this.elapsed % 180) / 180).toFixed(3));
    }, 250);
    this.ui();
    this.open = () => toggle(true);
  },
};

/* ---------------------------------------------------------
   BOOT
   --------------------------------------------------------- */
Theme.init();
initNotes();
Ach.init();
initCaterpillar();
initHero();
initClock();
initWork();
initTrail();
initMarquee();
initWeeks();
initThenNow();
initReels();
initRuns();
initSkills();
initPet();
initCabinet();
initNight();
initDesktop();
initShelf();
initWrapped();
initGuestbook();
initPostcard();
Terminal.init();
initKeys();
initTabTitle();
Speedrun.init();
Tape.init();
if (!REDUCED) setTimeout(() => Bugs.summon(), 2500);
console.log('%c🪲 hi, fellow view-source-er. Press ` for the terminal.', 'font: 14px monospace; color: #ff4a1c');
