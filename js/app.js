/* Shane’s Connections: game logic.
   To add puzzles, edit js/puzzles.js. You should not need to change this file for that. */

/* ---------- Settings you may want to change ---------- */
const SITE_NAME = 'Shane’s Connections';          // used in the shared results text
const COMING_SOON = 3;                            // "Coming soon" tiles always shown after the last puzzle
const STORAGE_KEY = 'shanes-connections-progress-v1';
const THEME_KEY = 'shanes-connections-theme';
const IMAGES = {
  wave: 'assets/shane-waving.webp',               // home screen, left of the title
  // Finish-screen picture by number of mistakes: 0, 1, 2, 3
  result: ['assets/shane-very-happy.webp', 'assets/shane-thumbs-up.webp', 'assets/shane-one-thumb.webp', 'assets/shane-relieved.webp'],
  lost: 'assets/shane-waving.webp'                // shown when a puzzle is failed; swap in a sad picture here
};

/* ---------- Puzzle data: check it and put it in the order the game uses ---------- */
const $ = s => document.querySelector(s), app = $('#app');
if (typeof PUZZLES === 'undefined') {
  app.innerHTML = '<p class="sub">js/puzzles.js could not be read. Check it for a missing comma or bracket.</p>';
  throw new Error('PUZZLES is not defined');
}
const COLORS = ['yellow', 'green', 'blue', 'purple'];   // easiest to hardest
const CODE = { yellow: 'Y', green: 'G', blue: 'B', purple: 'P' };
const SQUARE = { Y: '🟨', G: '🟩', B: '🟦', P: '🟪' };
const problems = [];

function preparePuzzle(raw, n) {
  const fail = why => { problems.push(`Puzzle ${n}: ${why}`); return { broken: true }; };
  if (!raw || typeof raw !== 'object') return fail('this is not a puzzle block');
  const seen = new Set(), groups = [];
  for (const color of COLORS) {
    const g = raw[color];
    if (!g) return fail(`the ${color} group is missing`);
    const cat = String(g.category || '').trim();
    if (!cat) return fail(`the ${color} group needs a category`);
    if (!Array.isArray(g.words) || g.words.length !== 4) return fail(`the ${color} group needs exactly 4 words`);
    const w = [], b = {};
    for (const entry of g.words) {
      const parts = String(entry).split('|'), word = parts.join('').trim();
      if (!word) return fail(`the ${color} group has an empty word`);
      if (seen.has(word.toLowerCase())) return fail(`"${word}" appears more than once`);
      seen.add(word.toLowerCase());
      w.push(word);
      if (parts.length > 1) b[word] = parts;           // where the word may break, e.g. ['Gentle', 'woman']
    }
    groups.push({ c: CODE[color], cat, w, b });
  }
  return { groups };
}
const puzzles = PUZZLES.map((p, i) => preparePuzzle(p, i + 1));
const playable = i => !!puzzles[i] && !puzzles[i].broken;
problems.forEach(p => console.error(p));

/* ---------- Saved progress and theme ---------- */
let S = null, prog = {};
try { prog = JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}; } catch (e) {}
const save = () => { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(prog)); } catch (e) {} };
const root = document.documentElement;
const dk = () => root.dataset.theme ? root.dataset.theme == 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
const glyph = () => { $('#tg').textContent = dk() ? '☀' : '☾'; root.classList.toggle('isdark', dk()); };
try { const t = localStorage.getItem(THEME_KEY); if (t) root.dataset.theme = t; } catch (e) {}

function flipTheme() {
  const t = dk() ? 'light' : 'dark', b = $('#tg');
  const apply = () => { root.dataset.theme = t; glyph(); b.classList.remove('spin'); void b.offsetWidth; b.classList.add('spin'); };
  try { localStorage.setItem(THEME_KEY, t); } catch (e) {}
  if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) {
    root.classList.add('fadeT'); apply(); setTimeout(() => root.classList.remove('fadeT'), 500); return;
  }
  const r = b.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
  const R = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  const vt = document.startViewTransition(apply); vt.finished.catch(() => {});
  vt.ready.then(() => root.animate({ clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${R}px at ${x}px ${y}px)`] },
    { duration: 650, easing: 'ease-in-out', pseudoElement: '::view-transition-new(root)' })).catch(() => {});
}
glyph();

/* ---------- Small helpers ---------- */
const tally = p => p.w ?? (p.r == 'won' ? 1 : 0);
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
function toast(m) {
  document.querySelectorAll('.toast').forEach(e => e.remove());
  const d = document.createElement('div'); d.className = 'toast'; d.textContent = m; document.body.appendChild(d);
  setTimeout(() => d.remove(), 1600);
}

/* ---------- Home screen: how many cards fit across ---------- */
let lastCols = 0;
const GAP = 10, TARGET = 210, edge = () => Math.min(72, document.documentElement.clientWidth * .08);
const colsFor = () => Math.max(2, Math.round((document.documentElement.clientWidth - 2 * edge() + GAP) / (TARGET + GAP)));

function home() {
  S = null; $('#lv').hidden = true;
  const cols = colsFor(), slots = Math.ceil((puzzles.length + COMING_SOON) / cols) * cols; let c = ''; lastCols = cols;
  for (let i = 0; i < slots; i++) {
    if (!playable(i)) {
      c += `<div class="card soon"><span class="lbl">Puzzle</span><span class="num">${i + 1}</span><span class="st">${puzzles[i] ? 'Needs fixing' : 'Coming soon'}</span></div>`;
      continue;
    }
    const p = prog[i] || {}, s = p.s || [], w = tally(p);
    c += `<div class="cell"><button class="card" onclick="location.hash='puzzle-${i + 1}'"><span class="lbl">Puzzle</span><span class="num">${i + 1}</span><span class="pips">${[0, 1, 2, 3].map(k => `<i class="${s[k] || ''}"></i>`).join('')}</span><span class="st">${w ? 'Solved ✓' : p.r == 'lost' ? 'Missed' : 'Play'}</span>${w ? `<span class="tl">Completed ${w}×</span>` : ''}</button>${p.r ? `<button class="rep" aria-label="Repeat puzzle" title="Repeat puzzle" onclick="location.hash='puzzle-${i + 1}-repeat'"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.1A8.5 8.5 0 0 1 20.5 12M18.4 9.9L20.5 12.3L22.6 9.7M20 14.9A8.5 8.5 0 0 1 3.5 12M5.6 14.1L3.5 11.7L1.4 14.4"/></svg></button>` : ''}</div>`;
  }
  const warn = problems.length ? `<div class="problems"><b>Fix js/puzzles.js:</b><ul>${problems.map(p => `<li>${esc(p)}</li>`).join('')}</ul></div>` : '';
  app.innerHTML = `<div class="ttl"><img class="wave" src="${IMAGES.wave}" alt="Shane waving"><h1>Connections</h1></div><p class="sub">Group words that share a common thread.</p>${warn}<h3>Choose a puzzle</h3><div class="cards" style="--cols:${cols}">${c}</div>`;
}

/* ---------- Puzzle screen ---------- */
function play(i, fresh) {
  $('#lv').hidden = false;
  const G = puzzles[i].groups, p = prog[i];
  S = { i, G, tiles: shuffle(G.flatMap((g, k) => g.w.map(w => ({ w, g: k, b: g.b[w] })))), solved: [], mine: [], sel: [], mist: 0, hist: [], seen: new Set(), done: false, busy: false };
  if (p && !fresh) { S.tiles = []; S.solved = [0, 1, 2, 3]; S.mist = p.m; S.hist = p.h; S.mine = p.s; S.done = true; S.res = p.r; }
  render();
}

function render() {
  const G = S.G;
  let h = `<p class="sub">Puzzle ${S.i + 1}: create four groups of four!</p><div class="board">`;
  S.solved.forEach(k => h += `<div class="solved ${G[k].c}${k === S.fresh ? ' new' : ''}"><b>${esc(G[k].cat)}</b><span>${G[k].w.map(esc).join(', ')}</span></div>`);
  if (S.tiles.length) h += '<div class="grid">' + S.tiles.map((t, k) => `<button class="tile${S.sel.includes(t) ? ' on' : ''}" onclick="tap(${k})">${esc(t.w)}</button>`).join('') + '</div>';
  h += '</div>';
  if (S.done) h += '<div class="ctl"><button class="btn" onclick="showResult()">View Results</button></div>';
  else h += `<p class="mist">Mistakes Remaining: ${'<i></i>'.repeat(4 - S.mist)}</p><div class="ctl"><button class="btn" onclick="shuf()" ${S.busy ? 'disabled' : ''}>Shuffle</button><button class="btn" onclick="S.sel=[];render()" ${S.sel.length && !S.busy ? '' : 'disabled'}>Deselect All</button><button class="btn${S.sel.length == 4 ? ' go' : ''}" onclick="guess()" ${S.sel.length == 4 && !S.busy ? '' : 'disabled'}>Submit</button></div>`;
  app.innerHTML = h; S.fresh = null; fitTiles();
}

/* Make each word fit its tile: shrink it, or split a long word with a hyphen (see | in puzzles.js) */
function fitTiles() {
  document.querySelectorAll('.tile').forEach((el, k) => {
    const word = S.tiles[k].w, br = S.tiles[k].b, multi = /\s/.test(word);
    const lineW = () => { const r = document.createRange(); r.selectNodeContents(el); return Math.max(0, ...[...r.getClientRects()].map(x => x.width)); };
    const fit = () => { el.style.fontSize = ''; let f = parseFloat(getComputedStyle(el).fontSize); while (lineW() > el.clientWidth - 12 && f > 8) { f -= .25; el.style.fontSize = f + 'px'; } return f; };
    el.textContent = word; el.style.whiteSpace = multi ? 'normal' : 'nowrap'; el.setAttribute('aria-label', word);
    const f = fit();
    if (!multi && br && f < 12.5) {
      el.textContent = ''; el.append(br[0] + '-', document.createElement('br'), br.slice(1).join(''));
      if (fit() <= f + 1) { el.textContent = word; fit(); }
    }
  });
}

function tap(k) {
  if (S.busy || S.done) return;
  const t = S.tiles[k], x = S.sel.indexOf(t);
  if (x > -1) S.sel.splice(x, 1); else if (S.sel.length < 4) S.sel.push(t);
  render();
}

function shuf() {
  if (S.busy) return;
  const els = [...document.querySelectorAll('.tile')], old = new Map(S.tiles.map((t, j) => [t, els[j].getBoundingClientRect()]));
  S.tiles = shuffle(S.tiles); render();
  [...document.querySelectorAll('.tile')].forEach((e, j) => {
    const o = old.get(S.tiles[j]), n = e.getBoundingClientRect();
    e.animate([{ transform: `translate(${o.left - n.left}px,${o.top - n.top}px) scale(.88)`, opacity: .5 }, { transform: 'none', opacity: 1 }], { duration: 600, easing: 'cubic-bezier(.3,.7,.3,1)' });
  });
}

const pick = k => { const r = [...S.tiles]; return S.G[k].w.map(w => r.splice(r.findIndex(t => t.w == w), 1)[0]); };

function take(k, ts) {
  const els = [...document.querySelectorAll('.tile')], old = new Map(S.tiles.map((t, j) => [t, els[j].getBoundingClientRect()]));
  S.solved.push(k); S.fresh = k; S.tiles = S.tiles.filter(t => !ts.includes(t)); S.sel = []; render();
  [...document.querySelectorAll('.tile')].forEach((e, j) => {
    const o = old.get(S.tiles[j]), n = e.getBoundingClientRect();
    if (o && (o.left != n.left || o.top != n.top)) e.animate([{ transform: `translate(${o.left - n.left}px,${o.top - n.top}px)` }, { transform: 'none' }], { duration: 500, easing: 'cubic-bezier(.3,.7,.3,1)' });
  });
}

function guess() {
  if (S.sel.length != 4 || S.busy || S.done) return;
  const key = S.sel.map(t => t.w).sort().join('|');
  if (S.seen.has(key)) return toast('Already guessed!');
  S.seen.add(key);
  const cnt = k => { const l = [...S.G[k].w]; return S.sel.filter(t => { const x = l.indexOf(t.w); return x > -1 && l.splice(x, 1); }).length; };
  const cs = [0, 1, 2, 3].map(cnt), top = Math.max(...cs), k = cs.indexOf(4);
  S.hist.push(S.sel.map(t => S.G[t.g].c));
  if (k > -1) {
    const cur = S, ts = [...S.sel], c = S.G[k].c; S.busy = true; S.mine.push(c); S.hist[S.hist.length - 1] = ts.map(() => c);
    document.querySelectorAll('.tile.on').forEach((e, j) => { e.animate([{ transform: 'none' }, { transform: 'translateY(-14px)' }, { transform: 'none' }], { duration: 360, delay: j * 90, fill: 'backwards' }); });
    setTimeout(() => { if (S !== cur) return; S.busy = false; take(k, ts); if (S.solved.length == 4) finish('won'); }, 800);
    return;
  }
  S.mist++;
  if (top == 3) toast('One away!');
  render();
  document.querySelectorAll('.tile.on').forEach(e => e.classList.add('shake'));
  if (S.mist >= 4) { S.busy = true; setTimeout(lose, 900); }
}

function lose() {
  S.sel = [];
  const rest = [0, 1, 2, 3].filter(k => !S.solved.includes(k)), cur = S;
  rest.forEach((k, j) => setTimeout(() => { if (S === cur) take(k, pick(k)); }, j * 700));
  setTimeout(() => { if (S === cur) finish('lost'); }, rest.length * 700 + 300);
}

function finish(r) {
  const cur = S;
  S.done = true; S.busy = false; S.res = r;
  const o = prog[S.i] || {}, w = tally(o) + (r == 'won' ? 1 : 0);
  prog[S.i] = (r == 'won' || o.r != 'won') ? { r, m: S.mist, h: S.hist, s: S.mine, w } : { ...o, w };
  save(); if (r == 'won') S.fresh = S.solved[S.solved.length - 1]; render();
  setTimeout(() => { if (S === cur) showResult(); }, 900);
}

/* ---------- Finish screen ---------- */
function showResult() {
  const n = S.i + 1, won = S.res == 'won', m = $('#modal'), more = playable(S.i + 1);
  const title = won ? ['Perfect!', 'Great!', 'Solid!', 'Phew!'][S.mist] : 'Next Time!';
  const pic = won ? IMAGES.result[S.mist] : IMAGES.lost;
  const msg = won ? (S.mist ? `You solved Puzzle ${n} with ${S.mist} mistake${S.mist > 1 ? 's' : ''}.` : `You solved Puzzle ${n} without a single mistake.`) : `Puzzle ${n} got the best of you this time.`;
  m.innerHTML = `<div class="mx"><button class="x" onclick="closeM()">Back to puzzle ✕</button><img class="hero" src="${pic}" alt=""><h2>${title}</h2><p>${msg}</p><div class="mini">${S.hist.map(r => `<div>${r.map(c => `<i class="${c}"></i>`).join('')}</div>`).join('')}</div><button class="btn" onclick="share()">Share Your Results</button><div class="acts">${more ? `<button class="btn go wide" onclick="location.hash='puzzle-${n + 1}'">Next puzzle</button>` : ''}<button class="btn${more ? '' : ' go'}" onclick="location.hash=''">Home</button><button class="btn" onclick="again()">Repeat puzzle</button></div></div><div class="tm">${esc($('footer.tm').textContent)}</div>`;
  m.classList.add('open');
}
function closeM() { $('#modal').classList.remove('open'); }
function again() { closeM(); play(S.i, true); }

async function share() {
  const t = SITE_NAME + ' - Puzzle ' + (S.i + 1) + '\n' + S.hist.map(r => r.map(c => SQUARE[c]).join('')).join('\n');
  try { await navigator.clipboard.writeText(t); toast('Copied results to clipboard'); } catch (e) { toast('Couldn’t copy results'); }
}

/* ---------- Which screen to show (the part after # in the address) ---------- */
function route() {
  closeM();
  const m = location.hash.match(/^#puzzle-(\d+)(-repeat)?$/), i = m ? m[1] - 1 : -1;
  app.className = playable(i) ? '' : 'wide';
  playable(i) ? play(i, !!m[2]) : home();
  scrollTo(0, 0);
}
addEventListener('hashchange', route);
let rz = 0;
addEventListener('resize', () => {
  cancelAnimationFrame(rz);
  rz = requestAnimationFrame(() => {
    if (!S && colsFor() !== lastCols) home();
    else if (S && S.tiles.length) fitTiles();
  });
});
route();
