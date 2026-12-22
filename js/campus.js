/* campus.js: walking around, going inside, the panels, the timeline and the ending */
const $ = id => document.getElementById(id), cv = $('view'), g = cv.getContext('2d'), calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const SAVE = 'luo-campus-v1'; let save = { seen: [], won: [], look: [], been: false, sound: true }; try { save = { ...save, ...JSON.parse(localStorage.getItem(SAVE) || '{}') }; } catch (e) {} const store = () => { try { localStorage.setItem(SAVE, JSON.stringify(save)); } catch (e) {} };
const N = 26, ROADS = [8, 17], isRoad = (x, y) => ROADS.includes(x) || ROADS.includes(y), OX = N * 16 + 20, OY = 130;
let W = 0, H = 0, S = 2, t = 0, mode = 'title', up = PLACES.length, sel = null; const cam = { x: 0, y: 0, tx: 0, ty: 0 };
const B = PLACES.map((p, i) => ({ p, i, ...sprite(p), born: -9 })), byId = id => B.find(b => b.p.id === id);

/* ---------- ground ---------- */
const land = canvas(N * 32 + 40, N * 16 + 200, k => {
  k.translate(OX, OY); POLY(k, [iso(0, N), iso(N, N), iso(N, N, -14), iso(0, N, -14)], '#9a6a44'); POLY(k, [iso(N, N), iso(N, 0), iso(N, 0, -14), iso(N, N, -14)], '#7d5436');
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const r = isRoad(x, y), q = x > 9 && x < 16 && y > 9 && y < 16, col = r ? '#e6d3a4' : q ? ((x + y) % 2 ? '#efe2c0' : '#e2d0a4') : (x + y) % 2 ? '#8fd06a' : '#86c862'; POLY(k, [iso(x, y), iso(x + 1, y), iso(x + 1, y + 1), iso(x, y + 1)], col); const [a, b] = iso(x + .5, y + .5); if (!r && !q && hash(x, y) > .72) { R(k, a - 3, b, 1, 2, '#5fa648'); R(k, a, b - 1, 1, 3, '#5fa648'); if (hash(y, x) > .7) R(k, a + 4, b, 2, 2, ['#fff', '#ffe08a', '#ff9fc0'][x % 3]); } if (r && hash(x, y) > .7) R(k, a, b, 4, 1, '#cdb884'); }
  LN(k, ...iso(0, N), ...iso(N, N), INK); LN(k, ...iso(N, N), ...iso(N, 0), INK);
});
const props = []; const taken = (x, y) => isRoad(x, y) || (x > 8 && x < 17 && y > 8 && y < 17) || PLACES.some(p => x >= p.at[0] - .5 && x < p.at[0] + p.at[2] + .5 && y >= p.at[1] - .5 && y < p.at[1] + p.at[3] + .5);
for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (!taken(x, y) && hash(x * 3, y * 7) > .74) props.push({ x, y, img: treeArt[hash(x, y + 2) > .85 ? 2 : hash(x, y) > .5 ? 1 : 0] });
[[10, 10], [15, 10], [10, 15], [15, 15]].forEach(([x, y]) => props.push({ x, y, img: treeArt[2] }));
const fountain = canvas(74, 50, k => { EO(k, 37, 34, 33, 13, '#d5dbe6'); E(k, 37, 32, 28, 10, '#5cb8e6'); E(k, 32, 29, 14, 3, '#b0e4f8'); RO(k, 34, 14, 6, 18, '#e9edf4'); EO(k, 37, 14, 12, 4, '#d5dbe6'); E(k, 37, 13, 9, 2, '#8fd8f4'); }); props.push({ x: 12, y: 12, w: 2, d: 2, img: fountain, dy: 8 });
const solid = [...B.map(b => ({ b, x: b.p.at[0], y: b.p.at[1], w: b.p.at[2], d: b.p.at[3] })), ...props.map(o => ({ o, x: o.x, y: o.y, w: o.w || 1, d: o.d || 1 }))].sort((a, b) => (a.x + a.w / 2 + a.y + a.d / 2) - (b.x + b.w / 2 + b.y + b.d / 2));

/* ---------- people ---------- */
const node = () => ({ x: ROADS[Math.random() * 2 | 0] + .5, y: ROADS[Math.random() * 2 | 0] + .5 }), LOOK = ['#e2503f', '#3f7fd0', '#ffc93c', '#6cc05a', '#a98be0', '#e588ad', '#f07a35', '#3fa7a0'];
const folk = Array.from({ length: 12 }, (_, i) => { const a = node(); if (i % 2) a.x = Math.random() * 24 + 1; else a.y = Math.random() * 24 + 1; return { ...a, to: null, f: 1, w: 0, v: .8 + hash(i) * .5, s: { skin: ['#f6cfa6', '#c98d62', '#8d5a3c', '#f4d9bd'][i % 4], hair: ['#2a2027', '#6b3f22', '#d9a441', '#3b3742', '#c9603a'][(i * 7) % 5], style: ['short', 'bob', 'spiky', 'long', 'bun', 'short'][i % 6], top: LOOK[i % 8], legs: ['#34405f', '#5b4a3a', '#7d231c'][i % 3], skirt: i % 6 === 3 || i % 6 === 4 ? 1 : 0, hood: i % 6 === 0 ? 1 : 0, glasses: i % 5 === 2 ? 1 : 0, cap: i === 10 ? '#3fa7a0' : 0, tie: i % 6 === 5 ? '#e2503f' : 0, pack: i % 3 === 0 ? '#c98a52' : 0 }, say: '', st: -9 }; });
const alex = { x: 13.6, y: 15.4, path: [], f: 1, back: false, w: 0, v: 3.9, on: false, s: HERO }; const coon = { x: 10.6, y: 13 };
const next = q => { const cx = ROADS.find(r => Math.abs(q.x - r - .5) < .05), cy = ROADS.find(r => Math.abs(q.y - r - .5) < .05), o = []; if (cx !== undefined) for (const r of [...ROADS, 1, 24]) if (Math.abs(r + .5 - q.y) > .1) o.push({ x: q.x, y: r + .5 }); if (cy !== undefined) for (const r of [...ROADS, 1, 24]) if (Math.abs(r + .5 - q.x) > .1) o.push({ x: r + .5, y: q.y }); return o[Math.random() * o.length | 0]; };
const move = (q, dt) => { if (!q.to) return false; const dx = q.to.x - q.x, dy = q.to.y - q.y, d = Math.hypot(dx, dy), s = q.v * dt; if (d <= s) { q.x = q.to.x; q.y = q.to.y; q.to = null; } else { q.x += dx / d * s; q.y += dy / d * s; q.w += dt * 8; q.f = dx - dy >= 0 ? 1 : -1; q.back = dx + dy < 0; } return true; };
/* ---------- Alex: free walking, with walls ---------- */
let room = null, away = 0;                                     // room: the building we are inside. away: seconds left of looking elsewhere
const walls = () => room ? room.solid : solid.filter(s => !s.b || s.b.i < up);
const blocked = (x, y) => { const m = room ? [.35, .35, RW - .35, RD - .2] : [.4, .4, N - .4, N - .4]; if (x < m[0] || y < m[1] || x > m[2] || y > m[3]) return true; return walls().some(s => { const k = s.o && !s.w2 ? .28 : room ? -.12 : -.02; return x > s.x + k && x < s.x + s.w - k && y > s.y + k && y < s.y + s.d - k; }); };
/* shortest way round things, on half-tile steps */
const route = (gx, gy) => {
  const w = (room ? RW : N) * 2, h = (room ? RD : N) * 2, id = (x, y) => y * w + x, free = (x, y) => x >= 0 && y >= 0 && x < w && y < h && !blocked(x / 2 + .25, y / 2 + .25), sx = Math.min(w - 1, alex.x * 2 | 0), sy = Math.min(h - 1, alex.y * 2 | 0); let best = null, bd = 1e9;
  const from = new Int32Array(w * h).fill(-2), q = [[sx, sy]]; from[id(sx, sy)] = -1;
  for (let i = 0; i < q.length; i++) { const [x, y] = q[i], d = Math.hypot(x / 2 + .25 - gx, y / 2 + .25 - gy); if (d < bd) { bd = d; best = [x, y]; } if (d < .3) break; for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]]) { const X = x + a, Y = y + b; if (!free(X, Y) || from[id(X, Y)] !== -2 || (a && b && (!free(X, y) || !free(x, Y)))) continue; from[id(X, Y)] = id(x, y); q.push([X, Y]); } }
  const out = []; let k = id(...best); while (k >= 0 && from[k] !== -1) { out.unshift({ x: k % w / 2 + .25, y: Math.floor(k / w) / 2 + .25 }); k = from[k]; } if (bd < .36 && !blocked(gx, gy)) out.push({ x: gx, y: gy }); return out;
};
const keys = {}, WAY = { ArrowUp: 'u', KeyW: 'u', ArrowDown: 'd', KeyS: 'd', ArrowLeft: 'l', KeyA: 'l', ArrowRight: 'r', KeyD: 'r' };
const step = dt => {
  if (busy || !$('talk').hidden || !$('panel').hidden) { alex.on = false; return; }
  let sx = (keys.r ? 1 : 0) - (keys.l ? 1 : 0), sy = (keys.d ? 1 : 0) - (keys.u ? 1 : 0), dx = 0, dy = 0; const v = alex.v * (keys.run ? 1.6 : 1) * (room ? .85 : 1);
  if (sx || sy) { alex.path = []; alex.then = null; away = 0; dx = sx + sy; dy = sy - sx; const n = Math.hypot(dx, dy); dx /= n; dy /= n; }
  else if (alex.path.length) { const p = alex.path[0], d = Math.hypot(p.x - alex.x, p.y - alex.y); if (d <= v * dt) { alex.x = p.x; alex.y = p.y; alex.path.shift(); if (!alex.path.length && alex.then) { const f = alex.then; alex.then = null; alex.on = false; f(); return; } } else { dx = (p.x - alex.x) / d; dy = (p.y - alex.y) / d; } }
  const ox = alex.x, oy = alex.y; if (dx || dy) { if (!blocked(alex.x + dx * v * dt, alex.y)) alex.x += dx * v * dt; if (!blocked(alex.x, alex.y + dy * v * dt)) alex.y += dy * v * dt; if (Math.abs(dx - dy) > .05) alex.f = dx - dy > 0 ? 1 : -1; if (Math.abs(dx + dy) > .05) alex.back = dx + dy < 0; }
  alex.on = Math.hypot(alex.x - ox, alex.y - oy) > .001; const w = alex.w; alex.w = alex.on ? alex.w + dt * v * 2.4 : 0; if (alex.on && (w | 0) !== (alex.w | 0) && (alex.w | 0) % 2) AU.play('step');
  if (room && alex.y > RD - .32 && alex.x > 3.2 && alex.x < 4.8 && (keys.d || keys.l)) leave();
};
/* ---------- doors and rooms ---------- */
const doorOf = p => { const [x, y, w, d] = p.at, u = { mcgill: 3, cadets: 2, eco: 1.2, chess: 1 }[p.id] || 1.35; return { x: x + u, y: y + d + .45 }; };
let busy = false, fadeK = 0; const tick = ms => new Promise(f => setTimeout(f, ms));
const swap = async f => { busy = true; keys.u = keys.d = keys.l = keys.r = false; for (let i = 1; i <= 5; i++) { fadeK = i / 5; await tick(28); } f(); await tick(60); for (let i = 4; i >= 0; i--) { fadeK = i / 5; await tick(28); } busy = false; };
const cache = {};
const build = p => cache[p.id] || (cache[p.id] = (() => {
  const D = ROOMS[p.id], ox = RD * 16 + 24, oy = WALL + 24, bg = canvas((RW + RD) * 16 + 48, (RW + RD) * 8 + oy + 30, k => {
    k.translate(ox, oy); const lw = mix(D.wall, .86); POLY(k, [iso(0, RD), iso(RW, RD), iso(RW, RD, -9), iso(0, RD, -9)], mix(D.floor, .6)); POLY(k, [iso(RW, RD), iso(RW, 0), iso(RW, 0, -9), iso(RW, RD, -9)], mix(D.floor, .5));
    for (let y = 0; y < RD; y++) for (let x = 0; x < RW; x++) POLY(k, [iso(x, y), iso(x + 1, y), iso(x + 1, y + 1), iso(x, y + 1)], (x + y) % 2 ? D.floor : mix(D.floor, 1.07));
    onL(k, 0, 0, 0, 0, RW, WALL, D.wall); onR(k, 0, 0, 0, 0, RD, WALL, lw); onL(k, 0, 0, 0, 0, RW, 6, mix(D.wall, .72)); onR(k, 0, 0, 0, 0, RD, 6, mix(D.wall, .62)); for (let i = 1; i < RW * 2; i++) onL(k, 0, 0, i / 2, 8, .03, WALL - 12, mix(D.wall, 1.08));
    const T = 5; onL(k, 0, 0, 0, WALL, RW, T, '#fffaf0'); onR(k, 0, 0, 0, WALL, RD, T, '#e6ebf5'); for (const [a, b] of [[iso(0, RD), iso(RW, RD)], [iso(RW, RD), iso(RW, 0)], [iso(0, 0, WALL + T), iso(RW, 0, WALL + T)], [iso(0, 0, WALL + T), iso(0, RD, WALL + T)], [iso(RW, 0), iso(RW, 0, WALL + T)], [iso(0, RD), iso(0, RD, WALL + T)], [iso(0, 0), iso(0, 0, WALL)], [iso(0, 0), iso(RW, 0)], [iso(0, 0), iso(0, RD)]]) LN(k, ...a, ...b, INK);
    POLY(k, [iso(3.2, RD - .75), iso(4.8, RD - .75), iso(4.8, RD), iso(3.2, RD)], '#e2503f'); POLY(k, [iso(3.35, RD - .62), iso(4.65, RD - .62), iso(4.65, RD - .12), iso(3.35, RD - .12)], '#ff8a70');
    for (const [n, side, at] of D.hang) HANG[n].draw(k, side, at);
  });
  const things = [], solid = []; for (const [n, x, y, label, act] of D.items) { const I = ITEM[n]; solid.push({ I, x, y, w: I.w, d: I.d }); if (label) things.push({ label, act, x: x + I.w / 2, y: y + I.d / 2, r: Math.max(I.w, I.d) / 2 + .85, h: I.h, box: [x, y, I.w, I.d] }); }
  for (const [n, side, at, label, act] of D.hang) if (label) { const m = at + HANG[n].w / 2; things.push({ label, act, wall: 1, x: side === 'r' ? m : .1, y: side === 'r' ? .1 : m, r: 1.5, h: 59 }); }
  things.push({ label: D.host.name, act: { say: D.host.say, who: D.host.name }, x: D.host.at[0], y: D.host.at[1], r: 1.2, h: 31, host: D.host }); solid.push({ host: D.host, x: D.host.at[0] - .3, y: D.host.at[1] - .3, w: .6, d: .6 });
  solid.sort((a, b) => a.x + a.w / 2 + a.y + a.d / 2 - b.x - b.w / 2 - b.y - b.d / 2); return { p, D, bg, ox, oy, things, solid };
})());
const seen = k => save.look.includes(k), mark = k => { if (!seen(k)) { save.look.push(k); store(); } };
const enter = async p => { if (busy) return; $('toast').hidden = true; if (p.id === 'next') { alex.path = []; return open('next'); } AU.play('door'); alex.path = []; alex.then = null; await swap(() => { room = build(p); alex.x = 4; alex.y = RD - 1.1; alex.f = 1; alex.back = true; zoom(); camTo(true); }); if (!save.seen.includes(p.id)) { save.seen.push(p.id); store(); } hud(); years(); };
const leave = async () => { if (busy || !room) return; const d = doorOf(room.p); AU.play('door'); stopGame(); stopGame = () => {}; await swap(() => { room = null; alex.x = d.x; alex.y = d.y; alex.f = -1; alex.back = false; alex.path = []; zoom(); camTo(true); }); hud(); years(); };
/* from the timeline: go straight there */
const visit = async p => { if (busy) return; hush(); if (!$('panel').hidden) shut(); if (p.id === 'next') { const d = doorOf(p); await swap(() => { room = null; alex.x = d.x; alex.y = d.y; alex.path = []; alex.back = true; zoom(); camTo(true); }); hud(); return open('next'); } if (room && room.p === p) return; await enter(p); };
/* what Alex could use right now */
const near = () => { if (mode !== 'free' || busy) return null; let b = null, m = 1e9; if (room) { for (const o of room.things) { const [x, y, w, d] = o.box || [o.x, o.y, 0, 0], k = Math.hypot(Math.max(x - alex.x, 0, alex.x - x - w), Math.max(y - alex.y, 0, alex.y - y - d)); if (k < (o.wall ? 1.25 : .95) && k < m) { m = k; b = o; } } if (alex.y > RD - 1 && alex.x > 3 && alex.x < 5 && m > .5) b = { exit: 1, label: 'Go outside' }; } else for (const q of B) if (q.i < up) { const d = doorOf(q.p), k = Math.hypot(d.x - alex.x, d.y - alex.y); if (k < 1.1 && k < m) { m = k; b = { door: q.p, label: q.p.id === 'next' ? 'Read the sign' : 'Enter ' + q.p.name }; } } return b; };
const use = o => {
  if (!o || busy) return; if (o.exit) return leave(); if (o.door) return enter(o.door); alex.path = []; alex.then = null; const dx = o.x - alex.x, dy = o.y - alex.y; alex.f = dx - dy >= 0 ? 1 : -1; alex.back = dx + dy < 0; mark(room.p.id + ':' + o.label);
  if (typeof o.act === 'string') return open(room.p.id, o.act); if (o.act.solo) AU.solo(o.act.solo); talk(o.act.say, o.act.who || o.label, !!o.act.who);
};
/* a line of speech at the bottom of the screen */
let speech = null; const talk = (lines, who, voice) => { speech = { lines, who, i: 0, n: 0, voice }; $('talk').hidden = false; $('t-who').textContent = who; say1(); hud(); };
const say1 = () => { const s = speech; s.n = 0; s.done = false; clearInterval(s.iv); const L = s.lines[s.i]; $('t-line').textContent = ''; const go = () => { s.n = calm ? L.length : s.n + 1; $('t-line').textContent = L.slice(0, s.n); if (s.voice && s.n % 3 === 0) AU.play('voice'); if (s.n >= L.length) { clearInterval(s.iv); s.done = true; } }; s.iv = setInterval(go, 26); };
const more = () => { const s = speech; if (!s) return; if (!s.done) { clearInterval(s.iv); $('t-line').textContent = s.lines[s.i]; s.done = true; return; } if (++s.i < s.lines.length) say1(); else hush(); };
const hush = () => { if (speech) clearInterval(speech.iv); speech = null; $('talk').hidden = true; hud(); };
let lastNear; const hud = () => { const o = !$('panel').hidden || speech ? null : near(); $('act').hidden = !o; if (o) { $('act').textContent = (typeof o.act === 'string' ? { game: 'Play: ' + (room && room.p.game ? GAMES[room.p.game].name : ''), ship: 'Read: What I shipped', about: 'Read: ' + o.label, all: 'Read: ' + o.label }[o.act] || 'Look: ' + o.label : o.host ? 'Talk: ' + o.label : o.label) + (innerWidth < 700 ? '' : '  (Z)'); } $('inside').hidden = !room; if (room) { $('i-name').textContent = room.p.name; const all = room.things, k = all.filter(q => seen(room.p.id + ':' + q.label)).length; $('i-count').textContent = `${k} of ${all.length} found`; } };

/* ---------- drawing ---------- */
let base = 2; const fit = () => { const d = Math.min(3, window.devicePixelRatio || 1), w = innerWidth; base = w < 700 ? 1.5 : w > 1500 ? 2.5 : 2; const want = room ? Math.min(w / 268, (innerHeight - 160) / 232, 4) : base, k = Math.max(1, Math.round(want * d)) / d; S = k; W = Math.ceil(w / S); H = Math.ceil(innerHeight / S); if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; } cv.style.width = W * S + 'px'; cv.style.height = H * S + 'px'; }; const zoom = () => fit();
const look = (p, snap) => { const [x, y, w, d] = p ? p.at : [12, 12, 2, 2], q = iso(x + w / 2, y + d / 2, p ? 20 : 0); cam.tx = q[0]; cam.ty = q[1]; if (snap || calm) { cam.x = cam.tx; cam.y = cam.ty; } };
const camTo = snap => { const open1 = !$('panel').hidden, side = open1 && innerWidth >= 700 ? 250 / S : 0, lift = open1 && innerWidth < 700 ? H * .27 : 0; const q = room ? iso(RW / 2, RD / 2, 27) : iso(alex.x, alex.y, 10); cam.tx = q[0] + side; cam.ty = q[1] + lift; if (snap) { cam.x = cam.tx; cam.y = cam.ty; } };
const tag = (s, x, y, hot) => { g.font = '8px Silk'; const w = Math.round(g.measureText(s).width) + 8; x = Math.round(x - w / 2); y = Math.round(y); RO(g, x, y - 11, w, 11, hot ? '#ffc93c' : PAPER); g.fillStyle = INK; g.fillText(s, x + 4, y - 3); };
const frame = now => {
  const dt = Math.min(.05, (now - (frame.last || now)) / 1000); frame.last = now; t += dt; if ($('credits').hidden) scene(dt); AU.tick(); requestAnimationFrame(frame);
};
const scene = dt => {
  if (mode === 'free') { step(dt); away -= dt; if (away <= 0 && !drag) camTo(); const o = near(), k = o ? o.label : ''; if (k !== lastNear) { lastNear = k; hud(); } }
  if (room) return indoors(dt);
  cam.x += (cam.tx - cam.x) * Math.min(1, dt * 6); cam.y += (cam.ty - cam.y) * Math.min(1, dt * 6); const X = Math.round(W / 2 - cam.x), Y = Math.round(H / 2 - cam.y);
  R(g, 0, 0, W, H, '#8fd0f0'); for (let i = 0; i < 9; i++) { const x = ((hash(i) * 900 + t * (3 + i % 3) + X * .3) % (W + 120) + W + 120) % (W + 120) - 60, y = hash(i, 2) * H; E(g, x, y, 22, 6, '#fff'); E(g, x - 8, y - 4, 10, 6, '#fff'); E(g, x + 7, y - 6, 12, 8, '#fff'); }
  g.drawImage(land, X - OX, Y - OY);
  for (const q of folk) { if (!q.to) q.to = next(q) || { x: 8.5, y: 8.5 }; move(q, dt); if (t - q.st > 14 && Math.random() < dt * .035 && folk.filter(o => t - o.st < 3).length < 2) { q.say = MUTTER[Math.random() * MUTTER.length | 0]; q.st = t; } }
  const who = [...folk.map(q => ({ ...q, z: q })), { ...alex, to: alex.on }, { ...coon, coon: 1 }], slot = who.map(q => { /* stand just behind the first thing that should cover this person */
    const c = q.x - q.y, k = solid.findIndex(s => !(s.b && s.b.i >= up) && q.x < s.x + s.w - .05 && q.y < s.y + s.d - .05 && c > s.x - s.y - s.d - .5 && c < s.x + s.w - s.y + .5); return k < 0 ? solid.length - 1 : k - 1; });
  const people = k => who.map((q, i) => [q, i]).filter(([, i]) => slot[i] === k).sort((a, b) => a[0].x + a[0].y - b[0].x - b[0].y).forEach(([q]) => { const [x, y] = iso(q.x, q.y); g.globalAlpha = .22; E(g, X + x, Y + y, 6, 2, '#000'); g.globalAlpha = 1; if (q.coon) raccoon(g, X + x, Y + y, t); else person(g, X + x, Y + y, q.f, q.to ? (q.w | 0) % 4 : 0, q.s, !!q.back); });
  people(-1); solid.forEach((s, i) => { if (s.b) { const b = s.b; if (b.i < up) { const [x, y] = iso(s.x, s.y), k = Math.min(1, (t - b.born) / .45), h = b.img.height, e = calm ? 1 : k < 1 ? 1 - (1 - k) ** 2 : 1, base = b.oy + (s.w + s.d) * 8, cut = Math.round(base * (1 - e)); g.drawImage(b.img, 0, 0, b.img.width, h - cut, X + x - b.ox, Y + y - b.oy + cut, b.img.width, h - cut); if (k < 1) for (let j = 0; j < 8; j++) E(g, X + x + (hash(j, b.i) - .5) * 80, Y + y + 30 + hash(j) * 20, 6 * (1 - k) + 1, 4 * (1 - k) + 1, '#fff'); } } else { const [x, y] = iso(s.x + s.w / 2, s.y + s.d / 2); g.drawImage(s.o.img, Math.round(X + x - s.o.img.width / 2), Math.round(Y + y - s.o.img.height + (s.o.dy || 0) + 6)); } people(i); });
  alive(X, Y);
  if (mode !== 'title') for (const b of B) if (b.i < up) { const [x, y, w, d] = b.p.at, q = iso(x + w / 2, y + d / 2), hot = sel === b || hover === b, bob = b.p.id === 'next' && !hot ? Math.round(Math.sin(t * 3) * 2) : 0; tag(b.p.name, X + q[0], Y + q[1] - TALL[b.p.id] + 2 + bob, hot); if (save.won.includes(b.p.id)) { const a = X + q[0], c0 = Y + q[1] - TALL[b.p.id] - 13 + bob; E(g, a, c0, 4, 4, INK); E(g, a, c0, 3, 3, '#ffc93c'); } }
  for (const q of folk) if (t - q.st < 3 && q.say && mode !== 'title') { const [x, y] = iso(q.x, q.y); tag(q.say, X + x, Y + y - 26); }
  if (mode === 'free') { for (const b of B) { const d = doorOf(b.p), k = Math.hypot(d.x - alex.x, d.y - alex.y); if (k < 5) { const [x, y] = iso(d.x, d.y), o = Math.round(Math.sin(t * 5) * 2); POLY(g, [[X + x - 5, Y + y - 27 + o], [X + x + 5, Y + y - 27 + o], [X + x, Y + y - 21 + o]], INK); POLY(g, [[X + x - 3, Y + y - 26 + o], [X + x + 3, Y + y - 26 + o], [X + x, Y + y - 22 + o]], '#ffc93c'); } } mine(X, Y); }
  dim();
};
const mine = (X, Y) => { const [x, y] = iso(alex.x, alex.y), o = Math.round(Math.sin(t * 5) * 1.5); POLY(g, [[X + x - 5, Y + y - 39 + o], [X + x + 5, Y + y - 39 + o], [X + x, Y + y - 33 + o]], INK); POLY(g, [[X + x - 3, Y + y - 38 + o], [X + x + 3, Y + y - 38 + o], [X + x, Y + y - 34 + o]], '#e2503f'); };
const dim = () => { if (fadeK) { g.globalAlpha = fadeK; R(g, 0, 0, W, H, INK); g.globalAlpha = 1; } };
const indoors = dt => {
  cam.x += (cam.tx - cam.x) * Math.min(1, dt * 6); cam.y += (cam.ty - cam.y) * Math.min(1, dt * 6); const X = Math.round(W / 2 - cam.x), Y = Math.round(H / 2 - cam.y), Q = room; R(g, 0, 0, W, H, '#2b3a60'); for (let y = 0; y < H; y += 16) for (let x = (y / 16 % 2) * 16; x < W; x += 32) R(g, x, y, 16, 16, '#304068');
  g.drawImage(Q.bg, X - Q.ox, Y - Q.oy); const c = alex.x - alex.y; let k = Q.solid.findIndex(s => alex.x < s.x + s.w - .02 && alex.y < s.y + s.d - .02 && c > s.x - s.y - s.d - .6 && c < s.x + s.w - s.y + .6); if (k < 0) k = Q.solid.length;
  const me = () => { const [x, y] = iso(alex.x, alex.y); g.globalAlpha = .22; E(g, X + x, Y + y, 7, 3, '#000'); g.globalAlpha = 1; person(g, X + x, Y + y, alex.f, alex.on ? (alex.w | 0) % 4 : 0, alex.s, alex.back); };
  Q.solid.forEach((s, i) => { if (i === k) me(); const [x, y] = iso(s.x, s.y); if (s.host) { const h = s.host, [a, b] = iso(...h.at), turn = Math.hypot(alex.x - h.at[0], alex.y - h.at[1]) < 2.2 ? alex.x - alex.y - h.at[0] + h.at[1] >= 0 ? 1 : -1 : Math.sin(t * .5) > 0 ? 1 : -1; g.globalAlpha = .22; E(g, X + a, Y + b, 7, 3, '#000'); g.globalAlpha = 1; person(g, X + a, Y + b, turn, 0, h.look, false); return; } g.save(); g.translate(X + Math.round(x), Y + Math.round(y)); s.I.draw(g, calm ? 1 : t); g.restore(); }); if (k === Q.solid.length) me();
  const n = near(); for (const o of Q.things) { const [x, y] = iso(o.x, o.y), hot = n && n.label === o.label && n.x === o.x, new1 = !seen(Q.p.id + ':' + o.label); if (hot) tag(o.label, X + x, Y + y - o.h, true); else if (new1) { const b = Math.round(Math.sin(t * 4 + o.x) * 1.5); const mx = Math.round(X + x), my = Math.round(Y + y - o.h - 9 + b); RO(g, mx - 3, my, 7, 10, '#ffc93c'); R(g, mx, my + 2, 1, 4, INK); R(g, mx, my + 7, 1, 1, INK); } }
  mine(X, Y); dim();
};

/* small signs of life */
const spot = (id, u, v, z) => { const [x, y] = byId(id).p.at; return iso(x + u, y + v, z); };
const alive = (X, Y) => {
  const on = id => byId(id).i < up && t - byId(id).born > .5, k = calm ? 0 : t;
  if (on('music')) for (let i = 0; i < 3; i++) { const q = (k * .35 + i / 3) % 1, [a, b] = spot('music', 1.5, 1.2, 42 + q * 26), x = X + a + Math.sin(q * 9 + i) * 5, y = Y + b; g.globalAlpha = 1 - q; R(g, x, y, 3, 3, INK); R(g, x + 2, y - 7, 1, 8, INK); R(g, x + 3, y - 7, 3, 2, INK); g.globalAlpha = 1; }
  if (on('sap') && (k * 1.4 | 0) % 2 === 0) { const [a, b] = spot('sap', 1.5, 1.5, 95); E(g, X + a + 1, Y + b, 2, 2, '#fff'); }
  if (on('haivision')) { const [a, b] = spot('haivision', 1.2, 1.2, 46); for (let i = 0; i < 2; i++) { const q = (k * .8 + i / 2) % 1; g.globalAlpha = 1 - q; for (let d = -1; d < 1.05; d += .25) R(g, X + a + 10 + q * 12 + Math.cos(d) * 6, Y + b - 17 + Math.sin(d) * (6 + q * 8), 2, 2, '#fff'); g.globalAlpha = 1; } }
  if (on('valsoft')) { const [a, b] = spot('valsoft', 1.4, 1.4, 37); R(g, X + a - 7, Y + b - 17, 15, 3, PAPER); for (let i = 0; i < 3; i++) R(g, X + a - 7 + i * 6, Y + b - 17 - ((k * 4 | 0) % 4 === i ? 2 : 0), 3, 3, '#e07a3a'); }
  if (on('mcgill')) { const [a, b] = spot('mcgill', 3, 2.2, 50), w = Math.sin(k * 3) > 0 ? 1 : 0; R(g, X + a + 13, Y + b - 33 + w, 3, 6, '#d8392f'); }
  if (on('mila')) { const m = LETTERS[(k * .5 | 0) % LETTERS.length], q = (k * .5) % 1, [a, b] = spot('mila', 2, 2, 50 + q * 14); g.globalAlpha = Math.sin(q * Math.PI); m.forEach((l, y) => [...l].forEach((c0, x) => { if (c0 === '#') R(g, X + a - 5 + x, Y + b - 10 + y, 1, 1, '#4a2a78'); })); g.globalAlpha = 1; }
  const [fx, fy] = iso(13, 13); for (let i = 0; i < 6; i++) { const q = (k * .9 + i / 6) % 1; R(g, X + fx - 1 + (i % 2 ? 1 : -1) * q * 16, Y + fy - 24 - Math.sin(q * Math.PI) * 7 + q * 16, 2, 2, '#e4f7ff'); }
};

/* ---------- clicking and dragging ---------- */
let hover = null, drag = null; const at = e => [e.clientX / S - Math.round(W / 2 - cam.x), e.clientY / S - Math.round(H / 2 - cam.y)];
const pickAt = (px, py) => { for (let i = solid.length - 1; i >= 0; i--) { const b = solid[i].b; if (!b || b.i >= up) continue; const [x, y] = iso(solid[i].x, solid[i].y), ix = Math.round(px - x + b.ox), iy = Math.round(py - y + b.oy); if (ix < 0 || iy < 0 || ix >= b.img.width || iy >= b.img.height) continue; if (b.img.getContext('2d').getImageData(ix, iy, 1, 1).data[3]) return b; } for (const b of B) { const [x, y, w, d] = b.p.at, q = iso(x + w / 2, y + d / 2); if (b.i < up && Math.abs(px - q[0]) < 28 && Math.abs(py - q[1] + TALL[b.p.id] + 3) < 9) return b; } return null; };
cv.addEventListener('pointerdown', e => { AU.wake(); if (mode === 'title') return; if (mode === 'grow') { fast = true; return; } if (speech) return more(); if (!$('panel').hidden && innerWidth < 700) return shut(); drag = { x: e.clientX, y: e.clientY, cx: cam.x, cy: cam.y, far: 0 }; cv.setPointerCapture(e.pointerId); });
cv.addEventListener('pointermove', e => { if (drag) { const dx = e.clientX - drag.x, dy = e.clientY - drag.y; drag.far = Math.max(drag.far, Math.hypot(dx, dy)); if (drag.far > 8 && !room) { cam.x = cam.tx = Math.max(-420, Math.min(420, drag.cx - dx / S)); cam.y = cam.ty = Math.max(-20, Math.min(430, drag.cy - dy / S)); away = 4; } } else if (mode === 'free') { hover = room ? null : pickAt(...at(e)); cv.classList.toggle('hit', !!hover || !!room && !!thingAt(...at(e))); } });
const thingAt = (px, py) => { let b = null, m = 16; for (const o of room.things) { const [x, y] = iso(o.x, o.y), d = Math.hypot(px - x, (py - y + o.h * (o.wall ? .72 : .42)) * .75); if (d < m) { m = d; b = o; } } return b; };
const walk = (x, y, then) => { alex.path = route(x, y); alex.then = then || null; if (!alex.path.length && then) { alex.then = null; then(); } away = 0; };
cv.addEventListener('pointerup', e => { const d = drag; drag = null; if (!d || d.far > 8 || mode !== 'free' || busy) return; if (!$('panel').hidden) shut(); const [px, py] = at(e), gx = (px / 16 + py / 8) / 2, gy = (py / 8 - px / 16) / 2;
  if (room) { const o = thingAt(px, py); if (o) { const [x, y, w, h] = o.box || [o.x, o.y, 0, 0], c = [[o.x, y + h + .55], [x + w + .55, o.y], [o.x, y - .55], [x - .55, o.y]].filter(q => !blocked(...q)).sort((a, b) => Math.hypot(a[0] - alex.x, a[1] - alex.y) - Math.hypot(b[0] - alex.x, b[1] - alex.y))[0] || [o.x, o.y + .6]; return walk(c[0], c[1], () => use(o)); } if (gy > RD - .5 && gx > 2.8 && gx < 5.2) return walk(4, RD - .5, leave); if (gx > -.5 && gy > -.5 && gx < RW + .5 && gy < RD + .5) walk(Math.max(.5, Math.min(RW - .5, gx)), Math.max(.5, Math.min(RD - .5, gy))); return; }
  const q = iso(coon.x, coon.y); if (Math.hypot(px - q[0], py - q[1] + 8) < 13) { AU.play('good'); return talk([['He ignores you. He’s on a deadline.'], ['He is not a student. He has never been a student.'], ['He has a parking permit. You don’t.']][Math.random() * 3 | 0], 'Raccoon'); }
  const b = pickAt(px, py); if (b) { const o = doorOf(b.p); return walk(o.x, o.y, () => enter(b.p)); } if (gx > 0 && gy > 0 && gx < N && gy < N) walk(gx, gy); });

/* ---------- panel ---------- */
const bigs = b => b.map(([n, w]) => el('p', { className: 'big' }, el('b', { textContent: n }), el('span', { textContent: w })));
const project = p => [el('h3', { textContent: p.name }), el('p', { textContent: p.line }), ...(p.big ? bigs(p.big) : []), el('ul', {}, ...p.facts.map(f => el('li', { textContent: f }))), el('div', { className: 'tags' }, ...p.tags.map(x => el('span', { textContent: x }))), el('a', { href: p.url, target: '_blank', rel: 'noopener', textContent: 'See the code on GitHub' })];
const hello = () => [el('p', {}, el('a', { href: 'mailto:' + LINKS.email, textContent: LINKS.email })), el('div', { className: 'row' }, el('a', { className: 'btn', href: LINKS.linkedin, target: '_blank', rel: 'noopener', textContent: 'LinkedIn' }), el('a', { className: 'btn', href: LINKS.github, target: '_blank', rel: 'noopener', textContent: 'GitHub' }), el('a', { className: 'btn', href: 'resume.html', textContent: 'Résumé' }))];
/* open a building's details. part: about, ship, game, p0, p1 or all */
const open = (id, part = 'all') => {
  stopGame(); stopGame = () => {}; $('toast').hidden = true; const b = byId(id), p = b.p, has = k => part === 'all' || part === k; sel = b; hover = null; AU.play('open'); AU.song('campus'); if (!save.seen.includes(id)) { save.seen.push(id); store(); } const body = $('body'), one = /^p\d$/.test(part) ? p.projects[+part[1]] : null;
  body.replaceChildren(el('h2', { textContent: part === 'game' ? GAMES[p.game].name : one ? one.name : part === 'ship' ? 'What I shipped' : p.title })); if (!one && part !== 'game') { body.append(el('p', { className: 'role', textContent: p.role })); if (p.dates) body.append(el('p', { className: 'dates', textContent: p.dates })); }
  if (has('about') || part === 'ship') { if (part !== 'ship' && p.facts) body.append(...(p.facts.length > 1 ? [el('ul', {}, ...p.facts.map(f => el('li', { textContent: f })))] : [el('p', { textContent: p.facts[0] })])); if (p.big) body.append(...bigs(p.big)); if (p.ship) body.append(...(part === 'ship' ? [] : [el('h3', { textContent: 'What I shipped' })]), el('ul', {}, ...p.ship.map(f => el('li', { textContent: f })))); if (p.tags) body.append(el('div', { className: 'tags' }, ...p.tags.map(x => el('span', { textContent: x })))); }
  if (one) body.append(...project(one).slice(1)); else if (has('about')) (p.projects || []).forEach(q => body.append(...project(q))); if (p.contact) body.append(...hello()); if (p.quip && has('about')) body.append(el('p', { className: 'quip', textContent: p.quip }));
  if (p.game && has('game')) { const G = GAMES[p.game], area = el('div', { className: 'play' }); const intro = note => { area.replaceChildren(el('h3', { textContent: G.name }), el('p', { textContent: note || G.how, role: 'status' }), el('button', { className: 'hot', textContent: note ? 'Play again' : 'Play', onclick: () => { AU.wake(); AU.song(p.game === 'tune' ? 'none' : 'game'); area.replaceChildren(el('h3', { textContent: G.name }), el('p', { textContent: G.how })); stopGame = G.run(area, (won, msg) => { stopGame = () => {}; if (won) { AU.play('win'); if (!save.won.includes(id)) { save.won.push(id); store(); } } setTimeout(() => { if (sel === b) { AU.song('campus'); intro(msg); } }, won ? 500 : 900); }); } })); }; intro(); body.append(area); }
  body.classList.toggle('solo', part === 'game');
  $('panel').hidden = false; body.scrollTop = 0; body.focus({ preventScroll: true }); away = 0; camTo(); hud(); years();
};
const shut = () => { stopGame(); stopGame = () => {}; AU.song('campus'); if (!$('panel').hidden) AU.play('close'); $('panel').hidden = true; sel = null; camTo(); hud(); years(); };
$('close').onclick = shut; $('act').onclick = () => { AU.wake(); use(near()); }; $('talk').onclick = more; $('i-all').onclick = () => open(room.p.id, 'all'); $('i-out').onclick = leave;
addEventListener('keydown', e => {
  if (e.metaKey || e.ctrlKey || e.altKey) return; const typing = e.target.closest && e.target.closest('button,a'), yes = ['KeyZ', 'Enter', 'Space', 'KeyE'].includes(e.code);
  if (e.key === 'Escape' || e.code === 'KeyX') { if (!$('credits').hidden) return void ($('skip').hidden || endCredits()); if (speech) return hush(); if (!$('panel').hidden) return shut(); if (room) return leave(); return; }
  if (mode !== 'free' || !$('credits').hidden) return; if (speech) { if (yes) { e.preventDefault(); if (!e.repeat) more(); } return; } if (!$('panel').hidden) return;
  if (WAY[e.code]) { e.preventDefault(); if (document.activeElement !== document.body) document.activeElement.blur(); keys[WAY[e.code]] = true; AU.wake(); } if (e.key === 'Shift') keys.run = true; if (yes && !(typing && e.code !== 'KeyZ' && e.code !== 'KeyE') && !e.repeat) { const o = near(); if (o) { e.preventDefault(); use(o); } }
});
addEventListener('keyup', e => { if (WAY[e.code]) keys[WAY[e.code]] = false; if (e.key === 'Shift') keys.run = false; }); addEventListener('blur', () => { for (const k in keys) keys[k] = false; });
const years = () => { const n = $('years'), sx = n.scrollLeft; n.replaceChildren(...PLACES.map(p => el('button', { className: [p.kind, save.seen.includes(p.id) ? 'seen' : '', (room ? room.p === p : sel && sel.p === p) ? 'on' : ''].join(' '), onclick: () => { AU.wake(); visit(p); } }, el('small', { textContent: p.when }), p.name)), el('button', { className: 'end', onclick: credits }, el('small', { textContent: 'The end' }), 'Graduate')); n.scrollLeft = sx; };
let tt; const toast = (s, ms) => { $('toast').textContent = s; $('toast').hidden = false; clearTimeout(tt); if (ms) tt = setTimeout(() => { $('toast').hidden = true; }, ms); };

/* ---------- opening: the campus grows ---------- */
let fast = false; const rest = ms => new Promise(r => setTimeout(r, fast ? 60 : ms));
const start = async () => {
  AU.wake(); AU.song('campus'); $('title').hidden = true; $('bar').hidden = false; const ready = () => { $('toast').hidden = true; mode = 'free'; up = B.length; $('years').hidden = false; years(); camTo(); save.been = true; store(); hud(); toast(matchMedia('(pointer:coarse)').matches ? 'You’re Alex. Tap where you want to go.' : 'You’re Alex. Arrow keys to walk, Z to go in.', 5000); };
  if (save.been || calm) return ready(); mode = 'grow'; up = 0; fast = false; look(null); toast('It starts with an empty field.'); await rest(1300);
  for (const b of B) { b.born = t; up = b.i + 1; look(b.p); AU.play('build'); toast(`${b.p.when}: ${b.p.name}`); await rest(820); } await rest(500); ready();
};
$('b-start').onclick = start; $('b-sound').onclick = () => { save.sound = AU.on = !AU.on; AU.wake(); AU.levels(); store(); sound(); }; const sound = () => { $('b-sound').textContent = AU.on ? 'Sound on' : 'Sound off'; $('b-sound').setAttribute('aria-pressed', AU.on); };

/* ---------- the ending ---------- */
let roll = 0; const type = async (s, me) => { $('line').textContent = ''; for (const c0 of s) { if (roll !== me) return; $('line').textContent += c0; if (/\w/.test(c0) && Math.random() > .4) AU.play('voice'); await new Promise(r => setTimeout(r, '.,'.includes(c0) ? 260 : 38)); } };
const credits = async () => { stopGame(); stopGame = () => {}; $('panel').hidden = true; sel = null; hush(); const me = ++roll, z = ms => new Promise(r => setTimeout(r, ms)); $('credits').hidden = false; $('land').hidden = $('after').hidden = true; $('cast').textContent = $('line').textContent = ''; $('skip').hidden = false; $('skip').focus(); AU.song('none'); await z(900); if (roll !== me) return; AU.song('credits');
  for (const [who, what] of CREDITS) { $('cast').textContent = who; await type(what, me); await z(1500); if (roll !== me) return; $('cast').textContent = $('line').textContent = ''; await z(350); if (roll !== me) return; }
  $('cast').textContent = 'Alexander'; await type('Still building.', me); await z(1600); if (roll === me) endCredits(); };
const endCredits = async () => { const me = ++roll; AU.song('none'); $('skip').hidden = true; $('cast').textContent = $('line').textContent = ''; await new Promise(r => setTimeout(r, 1000)); if (roll !== me) return; AU.play('land'); $('land').hidden = false; await new Promise(r => setTimeout(r, 1500)); if (roll !== me) return; $('after').replaceChildren(el('button', { textContent: 'Say hello', onclick: () => { back(); visit(byId('next').p); } }), el('a', { className: 'btn', href: 'resume.html', textContent: 'Résumé' }), el('button', { textContent: 'Back to campus', onclick: back })); $('after').hidden = false; $('after').firstChild.focus(); };
const back = () => { roll++; $('credits').hidden = true; AU.song('campus'); room = null; zoom(); camTo(true); hud(); years(); }; $('skip').onclick = endCredits;

addEventListener('resize', () => { fit(); if (mode === 'free') { camTo(true); hud(); } });
(async () => { AU.on = save.sound !== false; sound(); fit(); look(null, true); cam.tx = cam.x = innerWidth < 700 ? 0 : -60; cam.ty = cam.y = 190; try { await Promise.all(['8px Silk', '20px Jersey', '20px Dot'].map(f => document.fonts.load(f))); } catch (e) {} requestAnimationFrame(frame); })();
