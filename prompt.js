/* =========================================================
   Prompt builder: shortlist + taste → a prompt for Claude.
   Uses globals from ideas.js: $, $$, plan, byId, CATS, strip, toast, PLAN_KEY
   ========================================================= */

const VIBES = [
  { id: 'notebook', name: 'Field notebook', d: 'graph-paper background, specimen-label details, typewriter-style notes, bits of tape and stickers', pal: ['#f2eee4', '#1b1a16', '#ff4a1c', '#2e6a4e'], fonts: ['serif', 'mono', 'sans'] },
  { id: 'riso', name: 'Risograph zine', d: 'grainy paper texture, two loud spot colours, slightly misregistered ink layers, collage energy', pal: ['#fbf2e1', '#2433a3', '#ff4f9a', '#ffd400'], fonts: ['chunky', 'mono'] },
  { id: 'oldweb', name: 'Old web / Y2K', d: 'early-2000s personal homepage done tastefully: tiled backgrounds, pixel buttons, a marquee, a visitor counter, a webring', pal: ['#fdf6ff', '#1a1a40', '#ff00aa', '#00b7ff'], fonts: ['pixel', 'sans'] },
  { id: 'swiss', name: 'Swiss minimal', d: 'strict grid, huge sans-serif type, lots of white space, one strong accent colour', pal: ['#ffffff', '#111111', '#e30613', '#8a8a8a'], fonts: ['sans', 'mono'] },
  { id: 'cozy', name: 'Cozy cottage', d: 'warm, soft and hand-drawn, with rounded shapes, plants and tea-stained paper', pal: ['#f6efe3', '#4a3b2c', '#d9825b', '#7a9a5b'], fonts: ['serif', 'hand', 'sans'] },
  { id: 'brutal', name: 'Brutalist', d: 'raw HTML energy: thick black borders, system fonts, visible structure, unapologetic', pal: ['#ffffff', '#000000', '#0000ff', '#ffff00'], fonts: ['mono', 'sans'] },
  { id: 'os', name: 'Retro desktop OS', d: 'the site as an old operating system: draggable windows, title bars, desktop icons, bevelled buttons', pal: ['#008080', '#000000', '#c0c0c0', '#000080'], fonts: ['pixel', 'sans'] },
  { id: 'glow', name: 'Night garden', d: 'deep dark background with soft glowing accents, blur and gentle light, like bioluminescence', pal: ['#0b0f14', '#e6f1ff', '#7cffb2', '#b388ff'], fonts: ['sans', 'serif'] },
  { id: 'editorial', name: 'Magazine editorial', d: 'big serif headlines, columns, pull quotes, image-led layouts like a print magazine', pal: ['#faf8f5', '#1a1a1a', '#b3261e', '#c9a227'], fonts: ['serif', 'sans'] },
  { id: 'toybox', name: 'Playful toybox', d: 'rounded chunky shapes, bouncy motion, primary colours, stickers everywhere', pal: ['#fff7e0', '#222222', '#ff5a5f', '#3db7e4'], fonts: ['chunky', 'hand', 'sans'] },
  { id: 'terminal', name: 'Terminal', d: 'monospace everything, a command line feel, blinking cursor, text-first', pal: ['#0d0f0c', '#c9f7b0', '#ff7a45', '#ffe46b'], fonts: ['mono'] },
  { id: 'space', name: 'Space & stars', d: 'deep navy night sky, tiny constellations, orbiting details, a sense of wonder', pal: ['#0b1026', '#f3f0ff', '#ffd166', '#6c8cff'], fonts: ['chunky', 'sans'] },
];
const VIBE = Object.fromEntries(VIBES.map((v) => [v.id, v]));

const FONTS = {
  serif:  { name: 'Expressive serif', ex: 'Fraunces', css: '"Fraunces", Georgia, serif' },
  sans:   { name: 'Clean sans', ex: 'Instrument Sans', css: '"Instrument Sans", system-ui, sans-serif' },
  mono:   { name: 'Monospace', ex: 'IBM Plex Mono', css: '"IBM Plex Mono", ui-monospace, monospace' },
  chunky: { name: 'Chunky display', ex: 'Bricolage Grotesque', css: '"Bricolage Grotesque", sans-serif' },
  hand:   { name: 'Handwritten', ex: 'Caveat', css: '"Caveat", cursive' },
  pixel:  { name: 'Pixel / retro', ex: 'VT323', css: '"VT323", monospace' },
};
const GOALS = ['Get hired / portfolio', 'Show my art & projects', 'A home for my writing', 'A fun corner of the internet', 'Freelancing / small business'];
const MOTION = {
  calm: ['Calm', 'Calm: almost no animation, just gentle hover and focus states.'],
  balanced: ['Balanced', 'Balanced: a few purposeful animations and transitions that add character without getting in the way.'],
  wild: ['Wild', 'Wild: playful motion and surprises everywhere, but always respect prefers-reduced-motion.'],
};
const TECH = {
  single: ['One HTML file (easiest)', 'Put everything (HTML, CSS and JavaScript) in ONE index.html file with no build step, so it works as a Claude artifact and also when I double-click the file.'],
  files: ['HTML + CSS + JS files', 'Use plain index.html, styles.css and script.js files. No framework and no build step.'],
  react: ['React', 'Build it as a single React component styled with Tailwind, so it previews as a Claude artifact.'],
};
const COLOR_LABELS = ['Background', 'Text', 'Accent', 'Second accent'];

/* ---------- state ---------- */
const PB_KEY = 'idea-library-prompt';
const S = Object.assign({
  name: '', oneliner: '', goal: GOALS[0], obsessions: '', projects: '', links: '', notes: '', skills: '', timeline: '', resume: '', redact: true,
  vibes: ['notebook'], colors: [...VIBE.notebook.pal], fonts: ['serif', 'mono', 'sans'], motion: 'balanced', tech: 'single',
}, JSON.parse(localStorage.getItem(PB_KEY) || '{}'));
S.vibes = S.vibes.filter((v) => VIBE[v]);
const form = $('.pb-form');
const save = () => localStorage.setItem(PB_KEY, JSON.stringify(S));

/* ---------- text fields (about is shared with the shortlist drawer) ---------- */
['name', 'oneliner', 'obsessions', 'projects', 'links', 'notes', 'skills', 'timeline', 'resume'].forEach((k) => {
  const el = form.elements.namedItem(k);
  el.value = S[k];
  el.addEventListener('input', () => { S[k] = el.value; save(); updatePrompt(); });
});
const aboutEl = form.elements.namedItem('about');
aboutEl.value = localStorage.getItem(PLAN_KEY + '-about') || '';
aboutEl.addEventListener('input', () => {
  localStorage.setItem(PLAN_KEY + '-about', aboutEl.value);
  $('.js-plan-about').value = aboutEl.value;
  updatePrompt();
});
window.syncAbout = (v) => { aboutEl.value = v; updatePrompt(); };

/* ---------- chip groups ---------- */
function chips(el, items, key, { multi = false, max = 9, min = 0 } = {}) {
  el.innerHTML = items.map(([v, label]) => `<button type="button" class="chip" data-v="${v}">${label}</button>`).join('');
  const sync = () => $$('button', el).forEach((b) => b.setAttribute('aria-pressed', multi ? S[key].includes(b.dataset.v) : S[key] === b.dataset.v));
  el.addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    const v = b.dataset.v;
    if (!multi) S[key] = v;
    else if (S[key].includes(v)) { if (S[key].length > min) S[key].splice(S[key].indexOf(v), 1); }
    else { S[key].push(v); if (S[key].length > max) S[key].shift(); }
    sync(); save(); updatePrompt();
  });
  sync();
  return sync;
}
chips($('.js-goal'), GOALS.map((g) => [g, g]), 'goal');
const syncFonts = chips($('.js-fonts'), Object.entries(FONTS).map(([k, f]) => [k, `<span style="font-family:${f.css.replace(/"/g, "'")}">${f.name}</span>`]), 'fonts', { multi: true, max: 3, min: 1 });
chips($('.js-motion'), Object.entries(MOTION).map(([k, m]) => [k, m[0]]), 'motion');
chips($('.js-tech'), Object.entries(TECH).map(([k, t]) => [k, t[0]]), 'tech');

/* ---------- vibes (also set palette + fonts) ---------- */
const vibesEl = $('.js-vibes');
vibesEl.innerHTML = VIBES.map((v) => `<button type="button" class="vibe" data-v="${v.id}">
  <span class="vibe-pal">${v.pal.map((c) => `<i style="background:${c}"></i>`).join('')}</span>
  <b>${v.name}</b><small>${v.d}</small></button>`).join('');
const syncVibes = () => $$('.vibe', vibesEl).forEach((b) => b.setAttribute('aria-pressed', S.vibes.includes(b.dataset.v)));
vibesEl.addEventListener('click', (e) => {
  const b = e.target.closest('.vibe'); if (!b) return;
  const v = b.dataset.v;
  if (S.vibes.includes(v)) { if (S.vibes.length > 1) S.vibes.splice(S.vibes.indexOf(v), 1); }
  else {
    S.vibes.push(v); if (S.vibes.length > 2) S.vibes.shift();
    S.colors = [...VIBE[v].pal];
    S.fonts = [...VIBE[v].fonts];
    renderColors(); syncFonts();
    toast(`colours & fonts matched to “${VIBE[v].name}”. Tweak them below`);
  }
  syncVibes(); save(); updatePrompt();
});
syncVibes();

/* ---------- colours + contrast check ---------- */
const colorsEl = $('.js-colors');
function renderColors() {
  colorsEl.innerHTML = S.colors.map((c, i) => `<label class="color"><input type="color" value="${c}" data-i="${i}"><span>${COLOR_LABELS[i]}<code>${c}</code></span></label>`).join('');
}
colorsEl.addEventListener('input', (e) => {
  const i = e.target.dataset.i; if (i == null) return;
  S.colors[i] = e.target.value;
  e.target.nextElementSibling.querySelector('code').textContent = e.target.value;
  save(); updatePrompt();
});
renderColors();
function lum(hex) {
  const n = parseInt(hex.slice(1), 16);
  return [n >> 16, (n >> 8) & 255, n & 255].map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; })
    .reduce((a, v, i) => a + v * [0.2126, 0.7152, 0.0722][i], 0);
}
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
function contrastLine() {
  const [bg, ink, acc] = S.colors;
  const r1 = ratio(ink, bg), r2 = ratio(acc, bg);
  const tag = (r, need) => (r >= need ? `<span class="ok">✓ ${r.toFixed(1)}:1</span>` : `<span class="bad">✗ ${r.toFixed(1)}:1</span>`);
  return `text on background ${tag(r1, 4.5)} · accent on background ${tag(r2, 3)} <span class="muted">(aim for 4.5+ for text, 3+ for big things)</span>`;
}

/* ---------- live preview ---------- */
function initials(n) { return (n.trim() || 'Your Name').split(/\s+/).map((w) => w[0]).slice(0, 2).join('').toUpperCase(); }
function updatePreview() {
  const m = $('.mood');
  const [bg, ink, acc, acc2] = S.colors;
  const display = FONTS[S.fonts[0]].css;
  const body = FONTS[S.fonts.includes('sans') ? 'sans' : S.fonts.includes('mono') ? 'mono' : S.fonts[S.fonts.length - 1]].css;
  Object.entries({ '--m-bg': bg, '--m-ink': ink, '--m-acc': acc, '--m-acc2': acc2, '--m-display': display, '--m-body': body })
    .forEach(([k, v]) => m.style.setProperty(k, v));
  m.dataset.vibe = S.vibes[S.vibes.length - 1];   // newest vibe = the one whose colours are applied
  m.dataset.motion = S.motion;
  $('.js-m-name').textContent = S.name.trim() || 'Your Name';
  $('.js-m-logo').textContent = initials(S.name);
  $('.js-m-line').textContent = S.oneliner.trim() || aboutEl.value.trim() || 'your one-liner goes here';
  const picked = [...plan].slice(0, 3).map((id) => byId[id].t);
  $('.js-m-chips').innerHTML = (picked.length ? picked : ['star some ideas', 'to see them here']).map((t) => `<span>${t}</span>`).join('');
  $('.js-m-vibe').textContent = S.vibes.map((v) => VIBE[v].name).join(' × ') + ' · ' + MOTION[S.motion][0].toLowerCase() + ' motion';
  $('.js-contrast').innerHTML = contrastLine();
  const tl = S.timeline.split('\n').map((l) => l.trim()).filter(Boolean).slice(0, 4);
  $('.js-m-tl').innerHTML = tl.map((l) => { const [when, ...what] = l.split(/\s+[—–-]\s+/); return `<li><b>${esc(when)}</b>${esc(what.join(' — ') || '')}</li>`; }).join('');
  $('.js-m-tl').hidden = !tl.length;
}

/* ---------- the prompt ---------- */
function buildPrompt() {
  const P = (v) => v.trim() || '[PLACEHOLDER]';
  const ideas = [...plan].map((id) => byId[id]);
  const projects = S.projects.split('\n').map((l) => l.trim()).filter(Boolean);
  const [bg, ink, acc, acc2] = S.colors;
  const fontLine = S.fonts.map((f, i) => `${FONTS[f].name} (e.g. ${FONTS[f].ex} from Google Fonts)${i === 0 ? ' for headings' : ''}`).join('; ');
  const L = [];

  L.push(`I'm building a prototype of my personal website. Please make it feel hand-made, specific and personal, NOT like a generic portfolio template (no stock hero with a gradient blob, no "Hi, I'm X 👋 I'm passionate about…").`);
  L.push('');
  L.push('## About me');
  L.push(`- Name: ${P(S.name)}`);
  L.push(`- One-liner: ${P(S.oneliner)}`);
  L.push(`- The site is about: ${P(aboutEl.value)}`);
  L.push(`- What the site is for: ${S.goal}`);
  L.push(`- Things I'm obsessed with: ${P(S.obsessions)} (let these leak into the design: copy, icons, small details)`);
  if (projects.length) { L.push('- Projects to feature:'); projects.forEach((p) => L.push(`  - ${p}`)); }
  else L.push('- Projects to feature: [PLACEHOLDER] (invent 3–4 believable placeholder projects)');
  if (S.skills.trim()) L.push(`- Skills: ${S.skills.trim()}`);
  L.push(`- Links: ${P(S.links)}`);
  L.push('Wherever I left [PLACEHOLDER], write realistic placeholder content and keep the word "PLACEHOLDER" visible in a comment so I can find and replace it.');
  L.push('');
  const story = S.timeline.split('\n').map((l) => l.trim()).filter(Boolean);
  if (story.length) {
    L.push('## My story so far');
    L.push('Use this for a timeline / experience section. Design it to match my vibe, not a boring list.');
    story.forEach((l) => L.push(`- ${l}`));
    L.push('');
  }
  const resume = resumeForPrompt();
  if (resume) {
    L.push('## My résumé (source material)');
    L.push('Use this for real content: experience, education, skills and projects. Rewrite it in a friendly, personal voice. Don’t paste it in as a wall of text.');
    L.push('<resume>');
    L.push(resume);
    L.push('</resume>');
    L.push('');
  }
  L.push('## Look & feel');
  L.push(`- Vibe: ${S.vibes.map((v) => `${VIBE[v].name}: ${VIBE[v].d}`).join('. Mixed with: ')}.`);
  L.push(`- Colour palette (define these as CSS custom properties and use them everywhere): --bg: ${bg}; --ink: ${ink}; --accent: ${acc}; --accent-2: ${acc2}.`);
  const r = ratio(ink, bg);
  if (r < 4.5) L.push(`  Note: my text/background contrast is only ${r.toFixed(1)}:1. Adjust shades slightly so body text meets WCAG AA (4.5:1) while keeping the feel.`);
  L.push(`- Typography: ${fontLine}.`);
  L.push(`- Motion: ${MOTION[S.motion][1]}`);
  L.push('');
  L.push('## Features I chose (in priority order)');
  if (!ideas.length) L.push('I haven\'t picked features yet. Choose 2–3 small, delightful touches that fit my vibe and interests, and tell me why you chose them.');
  ideas.forEach((x, i) => {
    let line = `${i + 1}. **${x.t}**: ${x.p} Suggested approach: ${strip(x.h)}.`;
    if (x.needs === 'server') line += ' This normally needs a server/database. For the prototype, fake it with localStorage or sample data, and add a comment explaining what I’d need to make it real.';
    if (x.needs === 'api') line += ' This normally needs a third-party API. For the prototype, use realistic sample data and add a comment explaining how to connect the real API.';
    L.push(line);
  });
  if (ideas.length > 4) L.push(`That's ${ideas.length} features, which is a lot. Build the first 3 really well. For the rest, either build simple versions or list them as next steps.`);
  L.push('');
  L.push('## Technical requirements');
  L.push(`- ${TECH[S.tech][1]}`);
  L.push('- Responsive from phone to wide desktop.');
  L.push('- Accessible: semantic HTML, keyboard-navigable with visible focus styles, alt text, good contrast, and every animation disabled under prefers-reduced-motion.');
  L.push('- Keep all my content (name, projects, links) in one clearly-marked data section near the top of the code so I can edit it easily.');
  L.push('- Comment the code in plain language so I can learn from it.');
  if (S.notes.trim()) { L.push(''); L.push('## Also'); L.push(S.notes.trim()); }
  L.push('');
  L.push('## How to work');
  const hasStoryIdea = ideas.some((x) => x.cat === 'story');
  L.push(`1. Build the core page first: a distinctive hero, about, my work${(story.length || resume) && !hasStoryIdea ? ', an experience/timeline section' : ''} and contact.`);
  L.push('2. Then add my chosen features in priority order.');
  L.push('3. When you finish, give me: a short summary of what you built, how to open or run it, and 3 specific ideas for what I could change or add next.');
  return L.join('\n');
}

function updatePrompt() {
  const text = buildPrompt();
  $('.prompt-text').value = text;
  $('.js-p-open').href = 'https://claude.ai/new?q=' + encodeURIComponent(text);
  $('.js-p-count').textContent = text.split(/\s+/).filter(Boolean).length;
  $('.js-p-ideas').textContent = plan.size;
  updatePreview();
}
window.updatePrompt = updatePrompt;

/* ---------- actions ---------- */
async function copyPrompt() {
  try { await navigator.clipboard.writeText($('.prompt-text').value); return true; }
  catch { $('.prompt-text').select(); return document.execCommand?.('copy'); }
}
$('.js-p-copy').onclick = async () => toast((await copyPrompt()) ? 'prompt copied! paste it into Claude' : 'select the text and copy it manually');
// claude.ai can prefill a new chat from ?q=. The href is kept up to date in updatePrompt();
// we also copy the prompt in case the prefill doesn't take.
$('.js-p-open').addEventListener('click', () => {
  copyPrompt();
  toast('opening Claude… (prompt also copied, so paste it if the box is empty)', 4000);
});
$('.js-p-download').onclick = () => {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([$('.prompt-text').value], { type: 'text/plain' }));
  a.download = 'my-website-prompt.txt';
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
};
$('.js-to-prompt').onclick = () => { $('.plan').hidden = true; $('#prompt').scrollIntoView({ behavior: 'smooth' }); };

/* =========================================================
   RÉSUMÉ UPLOAD: read in the browser, guess fields, prefill
   PDF → pdf.js, DOCX → mammoth, TXT/MD → plain text. Loaded from a CDN only when needed.
   ========================================================= */
const PDFJS = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/build/';
const MAMMOTH = 'https://cdn.jsdelivr.net/npm/mammoth@1.8.0/mammoth.browser.min.js';

const SAMPLE_RESUME = `Maya Chen
maya.chen@example.com · (555) 014-2398 · github.com/mayamakes · mayamakes.itch.io
12 Maple Street, Riverside

SUMMARY
High school junior who makes small games and pixel art, and runs the robotics team's website.

EXPERIENCE
Web Volunteer, Riverside Public Library
2025 – Present
Built a summer reading tracker page used by 200+ kids.
Counter Staff, Bao Down Dumpling House
2024 – 2025
Folded 300 dumplings an hour and stayed calm during the Friday rush.

EDUCATION
Riverside High School, Class of 2027
2023 – 2027
AP Computer Science Principles, Art Club

PROJECTS
Slime Garden — a cozy browser game about growing slimes (made in Godot for a game jam)
Robotics Team Website — rebuilt our team site in HTML/CSS with a live match countdown
Pixel Portraits — 40 pixel-art portraits of friends on a 32×32 grid

SKILLS
HTML, CSS, JavaScript, Godot, Aseprite, Figma, Public speaking

INTERESTS
Pixel art, cozy games, bubble tea reviews, my cat Mochi`;

async function pdfToText(buf) {
  const pdfjs = await import(PDFJS + 'pdf.min.mjs');
  pdfjs.GlobalWorkerOptions.workerSrc = PDFJS + 'pdf.worker.min.mjs';
  const doc = await pdfjs.getDocument({ data: buf }).promise;
  let out = '';
  for (let n = 1; n <= doc.numPages; n++) {
    const { items } = await (await doc.getPage(n)).getTextContent();
    let line = '', lastY = null;
    for (const it of items) {
      const y = it.transform[5];
      if (lastY !== null && Math.abs(y - lastY) > 2 && line.trim()) { out += line.trim() + '\n'; line = ''; }
      line += it.str;
      if (it.hasEOL && line.trim()) { out += line.trim() + '\n'; line = ''; }
      lastY = y;
    }
    out += line.trim() + '\n\n';
  }
  return out.replace(/\n{3,}/g, '\n\n').trim();
}
function loadScript(src) {
  return new Promise((ok, fail) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = fail; document.head.append(s); });
}
async function docxToText(buf) {
  if (!window.mammoth) await loadScript(MAMMOTH);
  return (await window.mammoth.extractRawText({ arrayBuffer: buf })).value.replace(/\n{3,}/g, '\n\n').trim();
}
async function fileToText(file) {
  const ext = file.name.split('.').pop().toLowerCase();
  if (ext === 'pdf') return pdfToText(await file.arrayBuffer());
  if (ext === 'docx') return docxToText(await file.arrayBuffer());
  if (ext === 'doc') throw new Error('Old .doc files can’t be read. Save it as .docx or PDF first.');
  return (await file.text()).replace(/\{\\[^}]*\}|\\[a-z]+\d* ?/g, ''); // txt / md (and a rough RTF strip)
}

/* --- guess fields from plain text --- */
const HEADINGS = {
  experience: /^(work |professional |relevant )?(experience|employment|work history|jobs)$/i,
  education: /^(education|school|academics?)$/i,
  projects: /^(personal |selected |side )?projects?$/i,
  skills: /^(technical |key )?(skills|tools|technologies|skills (&|and) tools)$/i,
  summary: /^(summary|profile|about( me)?|objective)$/i,
  interests: /^(interests|hobbies|interests (&|and) hobbies)$/i,
  other: /^(awards|honou?rs|activities|volunteer(ing)?|leadership|clubs|achievements|certifications|languages|extracurriculars?)$/i,
};
const YEAR = /\b((?:19|20)\d{2})\b(?:\s*[–—-]\s*((?:19|20)\d{2}|present|now|current|today))?/i;
const clean = (l) => l.replace(/^[\s•·\-*–—▪●◦►>]+/, '').trim();

function parseResume(text) {
  const lines = text.split('\n').map((l) => l.trim()).filter(Boolean);
  const sec = {}; let cur = 'top';
  for (const l of lines) {
    const h = l.replace(/[:：]$/, '').trim();
    const key = h.length < 40 && Object.keys(HEADINGS).find((k) => HEADINGS[k].test(h));
    if (key) { cur = key; continue; }
    (sec[cur] ||= []).push(l);
  }
  const out = {};
  const nameLine = (sec.top || lines).slice(0, 4).find((l) => /^[\p{L}'’.-]+(\s+[\p{L}'’.-]+){1,3}$/u.test(l) && l.length < 40 && !/r[ée]sum[ée]|curriculum|\bcv\b/i.test(l));
  if (nameLine) out.name = nameLine.replace(/\b(\p{L})(\p{L}*)/gu, (m, a, b) => (m === m.toUpperCase() && m.length > 1 ? a + b.toLowerCase() : m));

  const links = new Set();
  (text.match(/[\w.+-]+@[\w-]+\.[\w.-]+/g) || []).forEach((e) => links.add(e));
  (text.match(/\b(?:https?:\/\/[^\s,;|)]+|(?:www\.)?(?:github\.com|gitlab\.com|linkedin\.com\/in|behance\.net|dribbble\.com|instagram\.com|artstation\.com|codepen\.io|youtube\.com)\/[^\s,;|)]+|[a-z0-9-]+\.(?:itch\.io|github\.io|neocities\.org|carrd\.co))\b/gi) || [])
    .forEach((u) => { if (![...links].some((e) => e.includes(u))) links.add(u.replace(/[.,]$/, '')); });
  if (links.size) out.links = [...links].slice(0, 6).join(', ');

  // timeline: lines in experience/education with a year; if the year sits on its own line, borrow the line above
  const tl = [];
  for (const k of ['experience', 'education', 'other']) {
    const L = sec[k] || [];
    L.forEach((l, i) => {
      const m = l.match(YEAR); if (!m) return;
      const next = L[i + 1];
      if (next && YEAR.test(next) && clean(next.replace(YEAR, '')).length < 4) return;   // the date line below will borrow this one
      let what = clean(l.replace(YEAR, '').replace(/[|,·(]\s*$/, '').replace(/^\s*[|,·)]/, ''));
      if (what.length < 4 && i > 0) what = clean(L[i - 1]);
      if (what.length < 4) return;
      const when = m[2] ? `${m[1]}–${/^\d/.test(m[2]) ? m[2] : 'now'}` : m[1];
      tl.push(`${when} — ${what}`);
    });
  }
  if (tl.length) out.timeline = [...new Set(tl)].slice(0, 10).join('\n');

  if (sec.skills) out.skills = sec.skills.join(', ').split(/\s*[,•·|;]\s*/).map(clean).filter((x) => x && x.length < 40).slice(0, 16).join(', ');
  if (sec.projects) out.projects = sec.projects.map(clean).filter((l) => l.length > 3 && !YEAR.test(l.slice(0, 6))).slice(0, 5).map((l) => (l.length > 110 ? l.slice(0, 107) + '…' : l)).join('\n');
  if (sec.summary) { const sum = sec.summary.join(' '); out.oneliner = sum.length > 140 ? sum.slice(0, sum.indexOf('.', 60) + 1 || 140) : sum; }
  if (sec.interests) out.obsessions = sec.interests.join(', ').split(/\s*[,•·|;]\s*/).map(clean).filter(Boolean).slice(0, 8).join(', ');
  return out;
}

/* --- privacy: strip phone numbers & street addresses before the text goes in a prompt --- */
function redact(t) {
  return t
    .replace(/(\+?\(?\d[\d\s().-]{6,}\d)/g, (m) => ((m.match(/\d/g) || []).length >= 9 && !/^\s*(19|20)\d{2}\s*[–—-]\s*(19|20)\d{2}\s*$/.test(m) ? '[phone removed]' : m))
    .split('\n').map((l) => (/^\s*\d+\s+[\p{L} .'-]+\b(street|st\.?|road|rd\.?|avenue|ave\.?|lane|ln\.?|drive|dr\.?|boulevard|blvd\.?|way|court|ct\.?|place|pl\.?|rua|calle|strasse|straße)\b/iu.test(l) ? '[address removed]' : l)).join('\n');
}
function resumeForPrompt() {
  const t = (S.resume || '').trim();
  if (!t) return '';
  const r = S.redact ? redact(t) : t;
  return r.length > 6000 ? r.slice(0, 6000) + '\n[…trimmed]' : r;
}

/* --- UI wiring --- */
const drop = $('.js-drop'), fileIn = $('.js-resume-file'), panel = $('.resume-panel');
const resumeEl = form.elements.namedItem('resume');
const redactEl = $('.js-redact');
redactEl.checked = S.redact !== false;
redactEl.onchange = () => { S.redact = redactEl.checked; save(); updatePrompt(); };
panel.hidden = !S.resume;

function applyResume(text, label) {
  S.resume = text; resumeEl.value = text; panel.hidden = false;
  const guess = parseResume(text);
  const LABELS = { name: 'name', oneliner: 'one-liner', links: 'links', skills: 'skills', projects: 'projects', timeline: 'timeline', obsessions: 'interests' };
  const filled = [], kept = [];
  for (const [k, v] of Object.entries(guess)) {
    if (!v) continue;
    const el = form.elements.namedItem(k);
    if (S[k].trim()) { kept.push(LABELS[k]); continue; }   // never overwrite what a student typed
    S[k] = v; el.value = v;
    el.classList.remove('field-flash'); void el.offsetWidth; el.classList.add('field-flash');
    filled.push(LABELS[k]);
  }
  const all = Object.keys(LABELS).filter((k) => !guess[k]).map((k) => LABELS[k]);
  $('.resume-found').innerHTML = `✓ Read ${esc(label)}. Filled in: <b>${filled.join(', ') || 'nothing new'}</b>`
    + (kept.length ? `<span class="miss"> · kept your own: ${kept.join(', ')}</span>` : '')
    + (all.length ? `<span class="miss"> · couldn’t find: ${all.join(', ')} (fill those in by hand)</span>` : '');
  save(); updatePrompt();
}
async function handleFile(file) {
  if (!file) return;
  if (file.size > 8 * 1024 * 1024) return toast('that file is over 8 MB. Try a smaller PDF or a .txt');
  drop.classList.add('busy');
  $('.rd-text b').textContent = 'Reading ' + file.name + '…';
  try {
    const text = await fileToText(file);
    if (text.trim().length < 30) throw new Error('Couldn’t find any text. If it’s a scanned image, try copying the text in instead.');
    applyResume(text, file.name);
    toast('résumé read! Check the yellow fields');
  } catch (err) {
    console.error(err);
    toast(err.message?.startsWith('Couldn') || err.message?.startsWith('Old') ? err.message : 'couldn’t read that file. Try “paste text instead”', 5000);
  } finally {
    drop.classList.remove('busy');
    $('.rd-text b').textContent = 'Start from your résumé';
  }
}
drop.addEventListener('click', (e) => { if (!e.target.closest('button')) fileIn.click(); });
drop.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fileIn.click(); } });
fileIn.addEventListener('change', () => { handleFile(fileIn.files[0]); fileIn.value = ''; });
['dragenter', 'dragover'].forEach((ev) => drop.addEventListener(ev, (e) => { e.preventDefault(); drop.classList.add('over'); }));
['dragleave', 'drop'].forEach((ev) => drop.addEventListener(ev, (e) => { e.preventDefault(); drop.classList.remove('over'); }));
drop.addEventListener('drop', (e) => handleFile(e.dataTransfer.files[0]));
$('.js-resume-sample').onclick = () => applyResume(SAMPLE_RESUME, 'the sample résumé (Maya, a high-school junior)');
$('.js-resume-paste').onclick = () => {
  panel.hidden = false;
  $('.resume-found').innerHTML = 'Paste your résumé, a bio, or a list of things you’ve done, then press <button type="button" class="link js-reparse">fill in the form from this</button>.';
  resumeEl.focus();
};
panel.addEventListener('click', (e) => { if (e.target.closest('.js-reparse')) { if (resumeEl.value.trim()) applyResume(resumeEl.value, 'your pasted text'); else toast('paste something first'); } });
$('.js-resume-clear').onclick = () => { S.resume = ''; resumeEl.value = ''; panel.hidden = true; save(); updatePrompt(); toast('résumé removed from the prompt'); };


updatePrompt();
