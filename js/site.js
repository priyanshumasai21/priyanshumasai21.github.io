/* WarSor — landing page & game launcher. Created by Priyanshu Bhatia. No dependencies. */
(() => {
'use strict';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const LS = { get(k, d = null) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
             set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };
const coarse = matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window;
const esc = (s) => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'];

// ---------------- content ----------------
const CH = [
  { t: 'The Night of Ash & Rain', s: 'Prologue · Suryagarh Fort, twenty years ago', film: 'ambush', syn: 'Senapati Kaalbhairav betrays the Sun-throne in a monsoon storm. Maharaja Suryavardhan rides out on the war-Rath while Maharani Devika carries their newborn son through the burning fort to Acharya Bharadwaj.' },
  { t: '20 Years Later: The Aranya Awakening', s: 'Dandaka Forest Ashram · sunrise', film: 'awaken_hall', syn: 'Twenty monsoons on, the infant has grown into Priyaraj. He trains with staff, blade and bow among the ashram huts, archery targets and roaming deer, until the forest begins to whisper of Asuras.' },
  { t: 'Ambush on the Red Plains', s: 'War Chariot mode', film: 'charge', syn: 'Kaalbhairav\'s catapults hold every road, so Priyaraj leaves the roads behind. He drives the scythe-wheeled Rath through the ambush and meets Veera, commander of what is left of Suryagarh\'s army. The rebellion begins.' },
  { t: 'Shadowed Stepwells of Chandragiri', s: 'The drowned baori', film: 'stepwell', syn: 'Maya seals the ancient stepwell. Priyaraj moves like the mist, lights the four sacred braziers and breaks the seal. The passage beyond leads to the outer walls of Suryagarh.' },
  { t: 'Siege of the Outer Durg', s: 'Fort invasion · dusk', film: 'siege', syn: 'Wearing his mother\'s Kavach, kept hidden for twenty years, Priyaraj storms the outer fort with Veera\'s rebels and breaks the great gate.' },
  { t: 'The Cursed Armory & Demon Forge', s: 'Lava caverns beneath the fort', film: 'forge_rise', syn: 'Three Soul-Forges burn on the spirits of fallen soldiers. Priyaraj sets the souls free, and they give him their thunder: the Vajra Baan.' },
  { t: 'Duel of Illusions', s: 'Boss · Dark Tantrik Kalnemi', film: 'kalnemi', boss: 1, syn: 'In a temple among floating ruins, Kalnemi divides into a dozen copies. Only the eye of Dharma can find the one with a soul.' },
  { t: 'The Crimson River Crossing', s: 'A Kurukshetra of sunset', film: 'arrows', syn: 'Every rebel in Suryagarh follows Priyaraj\'s banner across the river, under a storm of divine arrows. "Jai Suryagarh!"' },
  { t: 'Sanctum of Shadows', s: 'Boss · Senapati Vritraksha', film: 'eclipse', boss: 1, syn: 'Under the blood moon, the brute who crushed the old king\'s generals waits in the courtyard with his obsidian armour and seismic hammer.' },
  { t: 'The Throne of Suryagarh', s: 'Final Boss · Samrat Kaalbhairav', film: 'final_duel', boss: 1, syn: 'On the storm-lashed rampart, Priyaraj faces the man who murdered his father. Let Dharma guide the blade.' },
];
const CAST = [
  ['priyansh', 'Priyaraj', 'The Prince of Suryagarh', 'Tonight Suryagarh takes back its Sun.'],
  ['sutradhar', 'The Sutradhar', 'Narrator', 'Dharma protects those who protect it.'],
  ['bharadwaj', 'Acharya Bharadwaj', 'Guru · Dandaka Ashram', 'Footwork first, then the blade, then the bow.'],
  ['veera', 'Veera', 'Rebel commander', 'Not bad for a forest hermit.'],
  ['suryavardhan', 'Maharaja Suryavardhan', 'The fallen king', 'Suryagarh does not kneel.'],
  ['devika', 'Maharani Devika', 'The queen', 'Take our son and run. I will hold the stair.'],
  ['raghav', 'Raghav', 'The traitor', 'Every man has his price, prince.'],
  ['kalnemi', 'Tantrik Kalnemi', 'Master of Maya', 'In my temple, truth is whatever I say it is.', 1],
  ['vritraksha', 'Senapati Vritraksha', 'Butcher of the blood moon', 'Kneel, or be crushed!', 1],
  ['kaalbhairav', 'Samrat Kaalbhairav', 'The usurper', 'I will watch you join him.', 1],
];
const WEAPONS = [
  { k: 'surya', n: 'Surya Khanda', hi: 'सूर्य खड्ग · Surya Khadga', img: 'surya', tint: '#4a2a08', fx: 'Solar flare', d: 'The sun broadsword. Golden solar ribbons trail every strike, and heavy blows burst into a blinding flare.' },
  { k: 'agni', n: 'Agni Blade', hi: 'अग्नि तलवार · Agni Talwar', img: 'agni', tint: '#4a1206', fx: 'Fire & heat wave', d: 'A curved blade forged in fire. Every swing leaves embers, and burning foes ripple with heat haze.' },
  { k: 'vajra', n: 'Vajra Astra', hi: 'वज्र गदा · Vajra Gada', img: 'gada', tint: '#0c2240', fx: 'Sky-bolt lightning', d: 'The thunder-mace. Quake strikes call lightning down from the sky, and the Vajra Baan arcs from foe to foe.' },
  { k: 'bow', n: 'Dhanush Bow', hi: 'धनुष · Divine arrows', img: null, tint: '#2a1c0a', fx: 'Wind-stream arrows', d: 'Tap to loose an arrow, hold to draw a charged divine arrow. Agni, Vayu and Vajra Baan unlock as the story goes on.' },
];
const WORLDS = [
  { img: 'shots/w_ch2_forest', tag: 'In-game', t: 'Dandaka Forest', p: 'An ashram of thatched huts, archery targets, banyans and deer roaming in the morning light.', wide: 1, ch: 2 },
  { img: 'shots/w_ch3_plains', tag: 'In-game', t: 'The Red Plains', p: 'Cracked earth, catapult fire and a scythe-wheeled chariot charge.', wide: 1, ch: 3 },
  { img: 'art/ch4', tag: 'Chapter IV', t: 'Stepwells of Chandragiri', p: 'A drowned baori sealed by Maya, lit by four sacred braziers.', ch: 4 },
  { img: 'shots/w_ch5_siege', tag: 'In-game', t: 'Siege of the Outer Durg', p: 'Sandstone ramparts, banners and siege ladders at dusk.', ch: 5 },
  { img: 'art/ch6', tag: 'Chapter VI', t: 'The Demon Forge', p: 'Lava caverns under the fort, where Soul-Forges arm the Asura host.', ch: 6 },
  { img: 'shots/w_ch8_river', tag: 'In-game', t: 'The Crimson River', p: 'A Kurukshetra of sunset, ridden at full gallop.', full: 1, ch: 8 },
];
const BOSSES = [
  ['kalnemi', 'Tantrik Kalnemi', 'Chapter VII · Temple of Illusions', 'Splits into Maya copies and hurls arcane orbs that shatter in violet light.'],
  ['vritraksha', 'Senapati Vritraksha', 'Chapter IX · Blood-Moon Courtyard', 'Obsidian plates and a hammer slam you can see coming: a telegraph circle, then a seismic shockwave.'],
  ['kaalbhairav', 'Samrat Kaalbhairav', 'Chapter X · Throne of Suryagarh', 'A winged usurper who dives in shadow-flame and changes phase as his posture breaks.'],
];
const TOUCH = [
  ['stick', 'Move', 'Virtual joystick', 'The left thumb-stick moves Priyaraj and steers the Rath. Drag the right half of the screen to look around.'],
  ['', 'FIGHT', 'Khanda combo', 'Tap for a three-strike combo. Tap again mid-swing to chain the next strike.'],
  ['', 'DHANUSH', 'Bow', 'Tap for a quick arrow, hold to draw a charged divine arrow. It locks on by itself.'],
  ['blue', 'DODGE', 'Wind step', 'A dash with a moment of invincibility. Use it on anything glowing red that can\'t be parried.'],
  ['', 'PARRY', 'Kavach deflect', 'Press just before a blow lands. A perfect parry staggers the foe and fills Divya Shakti.'],
  ['blue', 'ASTRA', 'Divya Shakti', 'When the blue bar is full, a mandala burns on the ground and Vajra lightning strikes every foe nearby.'],
  ['red', 'LEAVE / MOUNT RATH', 'Chariot', 'Vault off the war-Rath to fight on foot, then mount it again when you are near.'],
  ['', 'KNEEL', 'Take cover', 'Crouch in cover and take far less damage. Move or attack to stand up again.'],
  ['red', 'HAIL', 'War cry', 'Raise your blade and shout "Jai Suryagarh!" to stir your Divya Shakti.'],
];
const KEYS = [
  ['W A S D', 'Move · steer the Rath', 'Hold Shift to sprint. Drag the mouse (or use the arrow keys) to look.'],
  ['J · Left click', 'FIGHT (Khanda)', 'Three-strike combo, with a heavy overhead blow on the third strike.'],
  ['K · Right click', 'DHANUSH', 'Hold to charge. R switches between your divine arrows.'],
  ['Space', 'DODGE', 'Wind step with invincibility frames.'],
  ['L · Q', 'PARRY', 'Time it just before the hit for a golden perfect parry.'],
  ['E · F', 'ASTRA', 'Unleash Divya Shakti when the bar is full.'],
  ['G', 'LEAVE / MOUNT RATH', 'Jump off or back onto the war-chariot.'],
  ['C', 'KNEEL', 'Take cover. Move to stand up.'],
  ['V', 'HAIL', 'War cry.'],
  ['X', 'EXECUTE', 'Finish a staggered demon during a perfect-parry slow-mo.'],
  ['Tab · T', 'LOCK', 'Lock on to a target.'],
  ['Esc · P', 'PAUSE', 'Pause menu, settings and chapter select.'],
];

// ---------------- saved state ----------------
const SITE_KEY = 'warsor.site';
const site = Object.assign({ mute: false }, LS.get(SITE_KEY, {}));
const saveSite = () => LS.set(SITE_KEY, site);
const gameCfg = () => LS.get('warsor.v1', {}) || {};
function setGameCfg(patch) { const o = gameCfg(); Object.assign(o, patch); if (!('v27' in o)) { o.v27 = true; } LS.set('warsor.v1', o); }
function curGfx() { const o = gameCfg(); if (o.perf || o.quality === 'low' || o.quality === 'med') return 'smooth'; if (o.quality === 'high' || o.quality === 'ultra') return 'high'; return coarse ? 'smooth' : 'high'; }
const GFX = { smooth: { quality: 'med', perf: true, adaptive: true, fps: 60 }, high: { quality: 'high', perf: false, adaptive: true, fps: 60 } };
function profile() {
  const sess = LS.get('warsor.session'), db = LS.get('warsor.accounts', { users: {} }) || { users: {} }, guest = LS.get('warsor.guest');
  if (sess && !sess.guest && db.users && db.users[sess.user]) return { p: db.users[sess.user].profile, signed: true, accounts: Object.keys(db.users).length };
  return { p: guest, signed: false, guest: !!(sess && sess.guest), accounts: Object.keys(db.users || {}).length };
}
const unlockedTo = () => { const { p } = profile(); return gameCfg().unlockAll ? 10 : Math.max(1, Math.min(10, (p && p.unlocked) || 1)); };

// ---------------- render: chapters ----------------
function renderChapters() {
  const u = unlockedTo(), { p } = profile(), done = new Set((p && p.done) || []);
  $('#chapters').innerHTML = CH.map((c, i) => {
    const n = i + 1, open = n <= u;
    return `<li class="ch${done.has(n) ? ' done' : ''}">
      <div class="ch-art"><img src="media/art/ch${n}.webp" alt="Chapter ${ROMAN[i]} artwork: ${esc(c.t)}" loading="lazy" decoding="async" width="880" height="495">
        <span class="ch-num">${n === 1 ? 'PROLOGUE · I' : 'CHAPTER ' + ROMAN[i]}</span>${c.boss ? '<span class="ch-boss">Boss</span>' : ''}
        <button class="ch-film" type="button" data-film="${c.film}" data-cap="Chapter ${ROMAN[i]} · ${esc(c.t)}" aria-label="Watch the Chapter ${ROMAN[i]} cutscene">Cutscene</button></div>
      <div class="ch-body"><p class="ch-sub">${esc(c.s)}</p><h3>${esc(c.t)}</h3><p class="syn">${esc(c.syn)}</p>
        <div class="ch-act">${open ? `<button class="btn btn-sm btn-gold" type="button" data-chapter="${n}">Play chapter</button>` : `<button class="btn btn-sm" type="button" disabled>Locked</button><span class="ch-lock">Clear Chapter ${ROMAN[i - 1]} to unlock</span>`}</div></div></li>`;
  }).join('');
}
function renderCast() {
  $('#cast').innerHTML = CAST.map(([k, n, r, q, v]) => `<button class="who${v ? ' villain' : ''}" type="button" aria-expanded="false"><img src="media/char/${k}.webp" alt="${esc(n)}, full-face portrait" loading="lazy" decoding="async" width="360" height="360"><b>${esc(n)}</b><span>${esc(r)}</span><q>${esc(q)}</q></button>`).join('');
}
function renderWeapons() {
  $('#weapons').innerHTML = WEAPONS.map(w => `<article class="wpn" data-vfx="${w.k}">
    <div class="wpn-vis" style="--tint:${w.tint}">${w.img ? `<img src="media/wpn/${w.img}.webp" alt="${esc(w.n)}" loading="lazy" decoding="async" width="360" height="576">` : BOW_SVG}<canvas aria-hidden="true"></canvas><span class="vfx-tag">${esc(w.fx)}</span></div>
    <div class="wpn-body"><h3>${esc(w.n)}</h3><p class="hi">${w.hi}</p><p>${esc(w.d)}</p></div></article>`).join('');
}
const BOW_SVG = `<svg viewBox="0 0 200 200" style="position:absolute;inset:8%;width:84%;height:84%" aria-label="Dhanush bow"><defs><linearGradient id="bw" x1="0" x2="1"><stop offset="0" stop-color="#6e4210"/><stop offset=".5" stop-color="#f3cf7a"/><stop offset="1" stop-color="#8a5a14"/></linearGradient></defs><path d="M60 20 C150 60 150 140 60 180" fill="none" stroke="url(#bw)" stroke-width="9" stroke-linecap="round"/><path d="M60 20 L60 180" stroke="#e9dcc2" stroke-width="1.6"/><path d="M40 100 H175" stroke="#d9c39a" stroke-width="3"/><path d="M175 100 l-14 -7 v14z" fill="#f3cf7a"/><path d="M40 100 l-10 -8 M40 100 l-10 8" stroke="#b3261e" stroke-width="3"/></svg>`;
function renderWorlds() {
  $('#worldGrid').innerHTML = WORLDS.map(w => `<article class="world${w.wide ? ' wide' : ''}${w.full ? ' full' : ''}"><img src="media/${w.img}.webp" alt="${esc(w.t)}" loading="lazy" decoding="async"><span class="tag">${w.tag}</span><div class="wcap"><h3>${esc(w.t)}</h3><p>${esc(w.p)}</p></div></article>`).join('');
  $('#bossGrid').innerHTML = BOSSES.map(([k, n, w, p]) => `<article class="boss"><img src="media/char/${k}.webp" alt="${esc(n)}" loading="lazy" decoding="async" width="96" height="96"><div><b>${esc(n)}</b><span>${esc(w)}</span><p>${esc(p)}</p></div></article>`).join('');
}
function renderControls() {
  $('#ctlTouch').innerHTML = TOUCH.map(([c, g, n, p]) => `<div class="key"><span class="glyph ${c}"${g.length > 6 ? ' style="font-size:8.5px"' : ''}>${g === 'Move' ? '◎' : g.includes('RATH') ? 'RATH' : esc(g)}</span><div><b>${esc(g === 'Move' ? 'Virtual joystick' : g + ' · ' + n)}</b><p>${esc(p)}</p></div></div>`).join('');
  $('#ctlKey').innerHTML = KEYS.map(([k, n, p]) => `<div class="key"><div><b>${esc(n)}</b><p>${k.split(' · ').map(x => `<kbd>${esc(x)}</kbd>`).join(' ')}</p><p>${esc(p)}</p></div></div>`).join('');
  const sel = (touch) => { $('#tabTouch').setAttribute('aria-selected', touch); $('#tabKey').setAttribute('aria-selected', !touch); $('#ctlTouch').classList.toggle('hidden', !touch); $('#ctlKey').classList.toggle('hidden', touch); };
  $('#tabTouch').onclick = () => sel(true); $('#tabKey').onclick = () => sel(false); sel(coarse);
}
function fmtTime(s) { s = Math.round(s || 0); const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60); return h ? `${h}h ${m}m` : `${m}m`; }
function renderDash() {
  const { p, signed, guest } = profile(), st = (p && p.stats) || {}, sc = (p && p.scores) || {}, done = new Set((p && p.done) || []), u = unlockedTo();
  const name = p ? (signed ? p.name : 'Guest warrior') : 'New warrior';
  const pct = Math.round(done.size / 10 * 100), total = Object.values(sc).reduce((a, b) => a + (+b || 0), 0);
  const cp = p && p.checkpoint ? p.checkpoint.li + 1 : 1;
  const bosses = ((p && p.bosses) || []).length;
  $('#dash').innerHTML = `<div class="card">
      <div class="prof"><span class="avatar">${esc(name[0] || 'W')}</span><div><b>${esc(name)}</b><span>${signed ? 'Signed in on this device' : guest ? 'Guest mode: create an account in the game to keep a named profile' : 'No progress yet. Your first battle starts in the Prologue.'}</span></div></div>
      <div><small>Campaign · ${done.size}/10 chapters cleared · ${u}/10 unlocked</small><div class="bar"><i style="width:${pct}%"></i></div></div>
      <div class="stats"><div class="stat"><b>${(st.kills || 0).toLocaleString()}</b><span>Asuras slain</span></div><div class="stat"><b>${(st.parries || 0).toLocaleString()}</b><span>Perfect parries</span></div><div class="stat"><b>${(st.executions || 0).toLocaleString()}</b><span>Executions</span></div>
        <div class="stat"><b>${bosses}/3</b><span>Bosses defeated</span></div><div class="stat"><b>${total.toLocaleString()}</b><span>Total score</span></div><div class="stat"><b>${fmtTime(st.playSec)}</b><span>Time played</span></div></div>
      <div class="dash-act"><button class="btn btn-gold" type="button" data-play="continue">${p && (done.size || cp > 1) ? `Continue · Chapter ${ROMAN[Math.min(9, cp - 1)]}` : 'Begin the Prologue'}</button>
        <button class="btn btn-ghost" type="button" data-play="account">${signed ? 'Switch account' : 'Sign in / Create account'}</button></div></div>
    <div class="card"><h3>High scores</h3><table class="scores"><thead><tr><th>Chapter</th><th>Status</th><th>Best</th></tr></thead><tbody>
      ${CH.map((c, i) => { const n = i + 1; return `<tr><td>${ROMAN[i]} · ${esc(c.t)}</td><td class="${done.has(n) ? 'ok' : n <= u ? '' : 'lk'}">${done.has(n) ? 'Cleared' : n <= u ? 'Unlocked' : 'Locked'}</td><td>${sc[n] ? (+sc[n]).toLocaleString() : '—'}</td></tr>`; }).join('')}
    </tbody></table></div>`;
}
function renderAll() { renderChapters(); renderDash(); }

// ---------------- toast ----------------
let toastT = 0;
function toast(msg, ms = 2600) { const t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), ms); }

// ---------------- weapon VFX previews (canvas, only while visible) ----------------
const vfxCards = new Map();
function initVfx() {
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => { const v = vfxCards.get(e.target); if (v) v.vis = e.isIntersecting; }), { rootMargin: '80px' }) : null;
  $$('.wpn').forEach(card => { const cv = $('canvas', card); const v = { k: card.dataset.vfx, cv, ctx: cv.getContext('2d'), p: [], t: 0, vis: !io, bolt: 0 }; vfxCards.set(card, v); io && io.observe(card); });
  let last = performance.now();
  const loop = (now) => {
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    if (!document.body.classList.contains('playing') && !document.hidden) vfxCards.forEach(v => { if (v.vis) stepVfx(v, dt); });
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}
function stepVfx(v, dt) {
  const { cv, ctx } = v, w = cv.clientWidth, h = cv.clientHeight, dpr = Math.min(2, devicePixelRatio || 1);
  if (cv.width !== Math.round(w * dpr)) { cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, w, h); v.t += dt; const t = v.t, cx = w / 2, cy = h * 0.52;
  const add = (o) => { if (v.p.length < 90) v.p.push(o); };
  if (v.k === 'surya') {
    const r = Math.min(w, h) * (0.3 + 0.04 * Math.sin(t * 2));
    const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r * 1.6); g.addColorStop(0, 'rgba(255,240,190,.55)'); g.addColorStop(.4, 'rgba(255,176,48,.22)'); g.addColorStop(1, 'rgba(255,140,20,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(t * 0.35); ctx.strokeStyle = 'rgba(255,214,120,.55)'; ctx.lineWidth = 2;
    for (let i = 0; i < 16; i++) { ctx.rotate(Math.PI / 8); ctx.beginPath(); ctx.moveTo(r * 0.55, 0); ctx.lineTo(r * (1.05 + 0.15 * Math.sin(t * 3 + i)), 0); ctx.stroke(); }
    ctx.restore(); if (Math.random() < 0.6) add({ x: cx + (Math.random() - .5) * w * .6, y: h, vx: (Math.random() - .5) * 20, vy: -40 - Math.random() * 60, l: 1.6, c: '255,200,90', s: 2 });
  } else if (v.k === 'agni') {
    for (let i = 0; i < 3; i++) add({ x: cx + (Math.random() - .5) * w * .5, y: h * .95, vx: (Math.random() - .5) * 18, vy: -70 - Math.random() * 90, l: 1 + Math.random(), c: Math.random() < .5 ? '255,120,30' : '255,190,80', s: 3 + Math.random() * 4, flame: 1 });
    const g = ctx.createLinearGradient(0, h, 0, h * .3); g.addColorStop(0, 'rgba(255,90,20,.35)'); g.addColorStop(1, 'rgba(255,90,20,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  } else if (v.k === 'vajra') {
    v.bolt -= dt; if (v.bolt <= 0) { v.bolt = 0.5 + Math.random() * 0.9; v.flash = 0.18; v.path = []; let x = cx + (Math.random() - .5) * w * .4, y = 0; while (y < h * .8) { v.path.push([x, y]); x += (Math.random() - .5) * 34; y += 12 + Math.random() * 16; } v.path.push([x, h * .8]); for (let i = 0; i < 14; i++) add({ x, y: h * .8, vx: (Math.random() - .5) * 160, vy: -Math.random() * 120, l: .6, c: '170,225,255', s: 2 }); }
    if (v.flash > 0) { v.flash -= dt; ctx.fillStyle = `rgba(150,210,255,${v.flash})`; ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = 'rgba(220,245,255,.95)'; ctx.lineWidth = 2.5; ctx.shadowColor = '#8fd0ff'; ctx.shadowBlur = 14; ctx.beginPath(); v.path.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); ctx.shadowBlur = 0;
      ctx.strokeStyle = 'rgba(143,208,255,.6)'; ctx.beginPath(); ctx.ellipse(v.path.at(-1)[0], h * .8, (0.18 - v.flash) * 500 + 10, (0.18 - v.flash) * 120 + 3, 0, 0, 7); ctx.stroke(); }
  } else if (v.k === 'bow') {
    if (Math.random() < 0.08) add({ x: -20, y: h * (.3 + Math.random() * .4), vx: 520 + Math.random() * 200, vy: 0, l: 1.4, c: '255,226,168', s: 2, arrow: 1 });
    if (Math.random() < 0.5) add({ x: -10, y: Math.random() * h, vx: 300 + Math.random() * 200, vy: 0, l: .8, c: '200,240,255', s: 1, wind: 1 });
  }
  ctx.globalCompositeOperation = 'lighter';
  v.p = v.p.filter(q => { q.l -= dt; q.x += q.vx * dt; q.y += q.vy * dt; if (q.flame) q.vx += Math.sin(t * 8 + q.y * .05) * 4; if (q.l <= 0 || q.x > w + 60) return false;
    const a = Math.min(1, q.l);
    if (q.arrow || q.wind) { const len = q.arrow ? 70 : 40; const g = ctx.createLinearGradient(q.x - len, q.y, q.x, q.y); g.addColorStop(0, `rgba(${q.c},0)`); g.addColorStop(1, `rgba(${q.c},${a * (q.arrow ? .95 : .35)})`); ctx.strokeStyle = g; ctx.lineWidth = q.s; ctx.beginPath(); ctx.moveTo(q.x - len, q.y); ctx.lineTo(q.x, q.y); ctx.stroke(); if (q.arrow) { ctx.fillStyle = `rgba(255,214,120,${a})`; ctx.beginPath(); ctx.moveTo(q.x + 8, q.y); ctx.lineTo(q.x - 2, q.y - 4); ctx.lineTo(q.x - 2, q.y + 4); ctx.fill(); } }
    else { ctx.fillStyle = `rgba(${q.c},${a * .85})`; ctx.beginPath(); ctx.arc(q.x, q.y, q.s * (q.flame ? a : 1), 0, 7); ctx.fill(); }
    return true; });
  ctx.globalCompositeOperation = 'source-over';
}

// ---------------- cutscene previews (one-shot, never loop) ----------------
function openFilm(name, cap) {
  const d = $('#dlgFilm'), v = $('#filmV'); v.loop = false; v.muted = !!site.mute; v.src = `game/assets/film/${name}.mp4`; $('#filmCap').textContent = cap;
  d.showModal(); v.play().catch(() => {});
  v.onended = () => { v.currentTime = Math.max(0, v.duration - 0.05); };   // hold the last frame
}
function closeFilm() { const v = $('#filmV'); try { v.pause(); } catch (e) {} v.removeAttribute('src'); v.load(); $('#dlgFilm').close(); }

// ---------------- settings dialog ----------------
function syncSettings() {
  const o = gameCfg();
  $('#sLang').value = o.lang || 'en'; $('#sVLang').value = o.vlang || 'hi';
  $('#sVoice').checked = o.voice !== false; $('#sSubs').checked = o.subs !== false;
  $('#sMusic').value = o.music ?? 0.7; $('#sSfx').value = o.sfx ?? 0.9; $('#sMute').checked = !!site.mute;
  syncGfxUI(); syncMuteUI();
}
function syncGfxUI() { const g = curGfx(); $$('[data-gfx]').forEach(b => b.setAttribute('aria-checked', b.dataset.gfx === g)); }
function syncMuteUI() { $('#sbMute').setAttribute('aria-pressed', !!site.mute); $('#sMute').checked = !!site.mute; }
function bindSettings() {
  const live = (patch) => { setGameCfg(patch); const W = gw(); if (W && W.WarSor && W.WarSor.setCfg) { try { W.WarSor.setCfg(patch); } catch (e) {} } };
  $('#sLang').onchange = e => live({ lang: e.target.value });
  $('#sVLang').onchange = e => live({ vlang: e.target.value });
  $('#sVoice').onchange = e => live({ voice: e.target.checked });
  $('#sSubs').onchange = e => live({ subs: e.target.checked });
  $('#sMusic').oninput = $('#sSfx').oninput = () => { live({ music: +$('#sMusic').value, sfx: +$('#sSfx').value }); const W = gw(); try { W && W.WarSor && W.WarSor.audio.setVolumes(+$('#sMusic').value, +$('#sSfx').value); } catch (e) {} };
  $('#sMute').onchange = e => setMute(e.target.checked);
  $$('[data-gfx]').forEach(b => b.addEventListener('click', () => setGfx(b.dataset.gfx)));
}
function setGfx(g) {
  const patch = GFX[g]; setGameCfg(patch); syncGfxUI();
  const W = gw(); if (W && W.WarSor && W.WarSor.setCfg) { try { W.WarSor.setCfg(patch); } catch (e) {} }
  toast(g === 'smooth' ? 'Smooth 60 FPS: lighter shadows and effects, adaptive resolution' : 'High Visuals: full shadows, ambient occlusion and effects');
}
function setMute(m) { site.mute = !!m; saveSite(); syncMuteUI(); const W = gw(); try { W && W.WarSor && W.WarSor.setMute(site.mute); } catch (e) {} $('#filmV').muted = site.mute; }

// ---------------- play stage ----------------
const stage = $('#stage'), frameBox = $('#stageFrame');
let iframe = null, pending = null, pollT = 0, cfgApplied = false;
const gw = () => { try { return iframe && iframe.contentWindow; } catch (e) { return null; } };
let prefetched = false;
function prefetchGame() {
  if (prefetched) return; prefetched = true;
  ['game/warsor.html', 'game/game.js', 'game/css/style.css', 'game/css/fonts.css', 'game/voices/pack.js', 'game/voices/env.js'].forEach(h => { const l = document.createElement('link'); l.rel = 'prefetch'; l.href = h; document.head.appendChild(l); });
}
function launch(mode = 'continue', arg) {
  pending = { mode, arg, t: Date.now() };
  stage.classList.remove('hidden'); stage.setAttribute('aria-hidden', 'false'); document.body.classList.add('playing'); $('#resumeChip').classList.add('hidden');
  if (location.hash !== '#play') history.pushState({ play: 1 }, '', '#play');
  if (coarse && !document.fullscreenElement && stage.requestFullscreen) goFull(true).then(() => setTimeout(fitStage, 350));
  else if (coarse && isIOS && !navigator.standalone && !LS.get('warsor.iosTip')) { LS.set('warsor.iosTip', 1); setTimeout(() => toast('For full screen on iPhone: tap Share, then "Add to Home Screen"', 5200), 1200); }
  fitStage(); $('#barHandle').classList.toggle('hidden', !coarse && !document.fullscreenElement);
  if (!iframe) {
    setGameCfg({ ...GFX[curGfx()] });
    iframe = document.createElement('iframe');
    iframe.title = 'WarSor — the game'; iframe.allow = 'fullscreen; autoplay; gamepad; screen-wake-lock';
    iframe.src = 'game/warsor.html?v=3.3.1'; cfgApplied = false;
    iframe.addEventListener('load', () => { $('#stageLoad').classList.add('hidden'); try { iframe.contentWindow.focus(); } catch (e) {} });
    frameBox.appendChild(iframe);
  } else {
    const W = gw(); try { W.WarSor && W.WarSor.sleep && W.WarSor.sleep(false); W.WarSorLife && W.WarSorLife('resume'); } catch (e) {}
    try { iframe.contentWindow.focus(); } catch (e) {}
  }
  clearInterval(pollT); pollT = setInterval(drive, 350); drive();
}
function drive() {
  const W = gw(); if (!W || !W.WarSor || !W.WarSor.state) return;
  const G = W.WarSor; let st; try { st = G.state(); } catch (e) { return; }
  if (st === 'boot') return;
  try { G.setMute(site.mute); } catch (e) {}
  if (st === 'title' && !cfgApplied) { cfgApplied = true; try { G.setCfg({ ...GFX[curGfx()] }); } catch (e) {} }
  if (!pending) { if (!['boot', 'login'].includes(st)) clearInterval(pollT); return; }
  if (Date.now() - pending.t > 10 * 60e3) { pending = null; return; }
  if (!unlocked(W)) { tapGate(W); return; }   // sound needs one real tap inside the game (browsers block audio in a frame nobody has touched)
  const { mode, arg } = pending;
  if (st === 'login') {
    if (mode === 'account') { pending = null; return; }
    const { accounts } = profile();
    if (!accounts) { try { G.guest(); } catch (e) {} }   // nobody has an account here: play straight away as a guest
    else if (!pending.told) { pending.told = true; toast('Sign in, or tap "Play as Guest"', 4000); }
    return;
  }
  if (['loading', 'story', 'film'].includes(st) && mode === 'continue') { pending = null; return; }
  try {
    if (mode === 'account') G.go('account');
    else if (mode === 'chapter') G.startStory(arg - 1);
    else if (mode === 'resume') { if (st === 'pause') G.go('resume'); }
    else if (mode === 'continue') { if (st === 'title' || st === 'chapters') G.go('continue'); else if (st === 'pause') G.go('resume'); }
    else G.go(mode);   // chapters · tutorial · settings
  } catch (e) {}
  pending = null; setTimeout(() => { clearInterval(pollT); }, 1500);
}
// ---- one tap inside the game frame unlocks narrator, voices, music and film sound (the Android app never needs this) ----
let gateTapped = false;
const unlocked = (W) => gateTapped || !!(W.navigator.userActivation && W.navigator.userActivation.hasBeenActive);
function tapGate(W) {
  const d = W.document; if (d.getElementById('wsGate')) return;
  const g = d.createElement('button'); g.id = 'wsGate'; g.type = 'button';
  g.setAttribute('style', 'position:fixed;inset:0;z-index:2147483000;border:0;margin:0;padding:0;cursor:pointer;display:grid;place-content:center;justify-items:center;gap:16px;background:radial-gradient(ellipse at 50% 45%,rgba(30,18,10,.55),rgba(5,4,8,.92) 70%);color:#f3cf7a;font:800 clamp(20px,4vw,34px)/1.2 Cinzel,Georgia,serif;letter-spacing:.06em;text-shadow:0 2px 14px #000');
  g.innerHTML = '<img src="../media/emblem.svg" alt="" style="width:clamp(84px,16vmin,140px);filter:drop-shadow(0 0 26px rgba(255,170,60,.7))"><span>TAP TO BEGIN ⚔️</span><small style="font:500 14px Poppins,system-ui,sans-serif;color:#e9dcc2;letter-spacing:.02em;text-shadow:none">Narrator and character voices on · sound ' + (site.mute ? 'muted' : 'on') + '</small>';
  const go = () => { gateTapped = true; try { W.WarSor.audio.init(); const c = W.WarSor.audio.ctx; if (c && c.state !== 'running') c.resume(); } catch (e) {}
    try { const a = new W.Audio(); a.muted = true; a.play().catch(() => {}); } catch (e) {}   // warm the media element path inside the gesture
    g.remove(); drive(); };
  g.addEventListener('click', go, { once: true }); d.body.appendChild(g);
}
function minimize(fromHash) {
  if (stage.classList.contains('hidden')) return;
  const W = gw(); try { W && W.WarSorLife && W.WarSorLife('pause'); W && W.WarSor && W.WarSor.sleep && W.WarSor.sleep(true); } catch (e) {}
  if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
  stage.classList.add('hidden'); stage.setAttribute('aria-hidden', 'true'); document.body.classList.remove('playing');
  if (iframe) $('#resumeChip').classList.remove('hidden');
  if (!fromHash && location.hash === '#play') history.back();
  renderAll();
}
async function goFull(withLand) {
  try { if (!document.fullscreenElement) await stage.requestFullscreen({ navigationUI: 'hide' }); } catch (e) { if (!withLand) toast('Fullscreen is not available in this browser'); return; }
  if (withLand) { try { await screen.orientation.lock('landscape'); } catch (e) {} }
}
// ---- phones: always play sideways and edge to edge ----
// Android Chrome: real fullscreen + a landscape orientation lock. Where the browser can't lock (iPhone Safari, some in-app browsers,
// auto-rotate off), the stage itself is turned 90° and sized to the screen, so the game is laid out in landscape either way.
const isIOS = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
let landTold = false;
function fitStage() {
  if (stage.classList.contains('hidden')) return;
  const W = innerWidth, H = innerHeight, force = coarse && H > W;
  stage.classList.toggle('force-land', force);
  const rot = $('#stageRot');
  if (force) { Object.assign(rot.style, { width: H + 'px', height: W + 'px', left: W + 'px', top: '0px' });
    if (!landTold) { landTold = true; toast('Turn your phone sideways to play ⟲', 3500); } }
  else ['width', 'height', 'left', 'top'].forEach(k => rot.style[k] = '');
  if (coarse) stage.classList.add('immersive');
}
let barT = 0;
function onFs() {
  const fs = !!document.fullscreenElement; stage.classList.toggle('immersive', fs || coarse); $('#barHandle').classList.toggle('hidden', !fs && !coarse); setTimeout(fitStage, 300);
  $('#sbFull').querySelector('span').textContent = fs ? 'Exit full' : 'Fullscreen';
}
function showBar() { stage.classList.add('bar-show'); clearTimeout(barT); barT = setTimeout(() => stage.classList.remove('bar-show'), 4000); }

// ---------------- wiring ----------------
function bind() {
  document.addEventListener('click', e => {
    const pl = e.target.closest('[data-play]'); if (pl) { launch(pl.dataset.play); return; }
    const ch = e.target.closest('[data-chapter]'); if (ch) { const n = +ch.dataset.chapter; if (n > unlockedTo()) { toast(`Clear Chapter ${ROMAN[n - 2]} first to unlock Chapter ${ROMAN[n - 1]}`); return; } launch('chapter', n); return; }
    const sc = e.target.closest('[data-scroll]'); if (sc) { $(sc.dataset.scroll).scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
    const op = e.target.closest('[data-open="settings"]'); if (op) { syncSettings(); $('#dlgSettings').showModal(); return; }
    const fl = e.target.closest('[data-film]'); if (fl) { openFilm(fl.dataset.film, fl.dataset.cap); return; }
    const who = e.target.closest('.who'); if (who) { who.setAttribute('aria-expanded', who.getAttribute('aria-expanded') !== 'true'); return; }
  });
  ['pointerenter', 'touchstart', 'focus'].forEach(ev => $$('[data-play],[data-chapter]').forEach(b => b.addEventListener(ev, prefetchGame, { once: true, passive: true })));
  $('#sbBack').onclick = () => minimize(false);
  $('#resumeChip').onclick = () => launch('resume');
  $('#sbFull').onclick = () => document.fullscreenElement ? document.exitFullscreen().catch(() => {}) : goFull(false);
  $('#sbLand').onclick = () => goFull(true).then(() => { if (!screen.orientation || !screen.orientation.lock) toast('Turn your phone sideways to play in landscape'); });
  $('#sbMute').onclick = () => setMute(!site.mute);
  $('#barHandle').onclick = showBar;
  document.addEventListener('fullscreenchange', onFs);
  // v3.3 controls: keys pressed while the site (not the game frame) has focus are passed into the game, and any click on the
  // game bar hands focus straight back to the game, so WASD / J / K / Space never stop working mid-fight
  const fwdKey = (e) => { if (stage.classList.contains('hidden') || !iframe) return; const t = e.target; if (t && /INPUT|SELECT|TEXTAREA/.test(t.tagName)) return;
    const W = gw(); if (!W) return; try { const ev = new W.KeyboardEvent(e.type, { key: e.key, code: e.code, keyCode: e.keyCode, which: e.which, shiftKey: e.shiftKey, repeat: e.repeat, bubbles: true, cancelable: true }); W.dispatchEvent(ev); } catch (er) {}
    if (['Space', 'Tab', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) e.preventDefault(); };
  addEventListener('keydown', fwdKey); addEventListener('keyup', fwdKey);
  $('#stageBar').addEventListener('click', () => setTimeout(() => { try { iframe && iframe.contentWindow.focus(); } catch (e) {} }, 0));
  addEventListener('resize', fitStage); if (screen.orientation) screen.orientation.addEventListener('change', () => setTimeout(fitStage, 250));
  $('#filmX').onclick = closeFilm; $('#dlgFilm').addEventListener('close', () => { const v = $('#filmV'); try { v.pause(); } catch (e) {} });
  $('#dlgFilm').addEventListener('click', e => { if (e.target === $('#dlgFilm')) closeFilm(); });
  addEventListener('hashchange', () => { if (location.hash === '#play') { if (stage.classList.contains('hidden')) launch(iframe ? 'resume' : 'continue'); } else minimize(true); });
  addEventListener('popstate', () => { if (location.hash !== '#play') minimize(true); });
  addEventListener('storage', e => { if (e.key && e.key.startsWith('warsor.')) renderAll(); });
  document.addEventListener('visibilitychange', () => { if (!document.hidden && !document.body.classList.contains('playing')) renderAll(); });
  const nav = $('#nav'); const onScroll = () => nav.classList.toggle('solid', scrollY > 40); addEventListener('scroll', onScroll, { passive: true }); onScroll();
  // PWA install
  let deferred = null;
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferred = e; $('#installBtn').classList.remove('hidden'); });
  $('#installBtn').onclick = async () => { if (!deferred) return; deferred.prompt(); try { await deferred.userChoice; } catch (e) {} deferred = null; $('#installBtn').classList.add('hidden'); };
  addEventListener('appinstalled', () => toast('WarSor is installed on your home screen'));
}

function init() {
  renderCast(); renderWeapons(); renderWorlds(); renderControls(); renderAll(); bindSettings(); bind(); syncSettings(); initVfx();
  if (location.hash === '#play') launch('continue');
  const idle = window.requestIdleCallback || ((f) => setTimeout(f, 1500));
  addEventListener('load', () => {
    const c = navigator.connection;
    if (!(c && (c.saveData || /2g|3g/.test(c.effectiveType || '')))) idle(prefetchGame, { timeout: 4000 });
    if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
  });
}
init();
})();
