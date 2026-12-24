/* arcade.js: the bigger games (chess, violin, drill, languages) and the page that lists every game. */
/* ---------- chess pieces, one letter per pixel ---------- */
const MEN = ['', `......aa......
.....haab.....
....haaaab....
....haaaab....
.....aaab.....
....haaaab....
......ab......
.....haab.....
.....haab.....
....haaaab....
...haaaaaab...
...bbbbbbbb...`, `......a.a.....
.....haaab....
....haaaaab...
...haakaaaab..
..haaaaaaaab..
.haaaaaaaaab..
.hkaabbaaaab..
..bb..haaaab..
.....haaaab...
....haaaaab...
..haaaaaaaab..
..bbbbbbbbbb..`, `......aa......
......ab......
.....haab.....
....haakab....
....hakaab....
....haaaab....
.....haab.....
....bbbbbb....
.....haab.....
....haaaab....
..haaaaaaaab..
..bbbbbbbbbb..`, `..aa..aa..aa..
..ha..aa..ab..
..haaaaaaaab..
..bbbbbbbbbb..
....haaaab....
....haaaab....
....haaaab....
....haaaab....
....haaaab....
...haaaaaab...
..haaaaaaaab..
..bbbbbbbbbb..`, `.g....gg....g.
.a..a.aa.a..a.
.ha.a.aa.a.ab.
.haaaaaaaaaab.
..haaaaaaaab..
...haaaaaab...
...bbbbbbbb...
....haaaab....
....haaaab....
...haaaaaab...
..haaaaaaaab..
..bbbbbbbbbb..`, `......gg......
....gggggg....
......gg......
..aaa.aa.aaa..
.haaaaaaaaaab.
.haaaaaaaaaab.
..haaaaaaaab..
...haaaaaab...
...bbbbbbbb...
....haaaab....
..haaaaaaaab..
..bbbbbbbbbb..`].map(a => a.split('\n'));
const manPic = {}, man = p => manPic[p] || (manPic[p] = `url(${canvas(16, 16, g => { const r = MEN[Math.abs(p)], P = p > 0 ? { a: '#fff6e0', b: '#c8a878', h: '#ffffff', g: '#ffc830' } : { a: '#5870c8', b: '#2c3878', h: '#90a8f0', g: '#ffc830' }, at = (x, y) => (r[y] || '')[x] || '.', y0 = 15 - r.length; for (let y = -1; y <= r.length; y++) for (let x = -1; x < 15; x++) { const q = at(x, y); if (q !== '.') R(g, x + 1, y + y0, 1, 1, q === 'k' ? EDGE : P[q]); else if ([at(x + 1, y), at(x - 1, y), at(x, y + 1), at(x, y - 1)].some(k => k !== '.')) R(g, x + 1, y + y0, 1, 1, EDGE); } }).toDataURL()})`);
const mug = (id, n = 2) => { const c = canvas(27 * n, 24 * n, g => { g.imageSmoothingEnabled = false; g.drawImage(icon(id), 0, 0, 27 * n, 24 * n); }); c.className = 'face'; return c; };
/* me, at three ages. peek: how many positions it may look at. fuzz: how blurry its judgement is. slip: how often it just plays something. */
const AGES_ME = [
  { look: { ...AGE.kid }, name: 'Alex, age 5', tag: 'Easy', line: 'Just won the pre-provincial selection. Loves the horses.', set: { depth: 2, peek: 900, fuzz: 150, slip: .16 }, wait: [350, 800], hi: 'Hi! My feet don’t reach the floor. Don’t look.', chat: ['I like the horses.', 'Your turn! Your turn!', 'Is it snack time?', 'I know where that goes.', 'Hehe.'], take: ['', 'Got your pawn!', 'Got your horsey!', 'Got the pointy one!', 'Got your castle!', 'I got your QUEEN!'], win: 'Again! Again!' },
  { look: { ...ME, top: '#68c848', hood: 1, legs: '#4a5a90', shoe: '#ffffff' }, name: 'Alex, age 10', tag: 'Medium', line: 'Champion again, then 10th at the provincials. Knows the openings.', set: { peek: 1500, fuzz: 45, slip: .01 }, book: 6, wait: [500, 1300], hi: 'Touch a piece, move a piece. That’s the rule.', chat: ['I’ve seen this one in a book.', 'Are you sure?', 'I’m writing that down.', 'Hmm, hmm, hmm.', 'My coach would like that.'], take: ['', 'A pawn is a pawn.', 'Knights belong in the middle.', 'Bishop. Thanks.', 'A whole rook!', 'You left your queen there.'], win: 'Rematch. Right now.' },
  { look: { ...AGE.now }, name: 'Alex, now', tag: 'Hard', line: '1700 to 1800 on chess.com, five-minute games. Bring coffee.', set: { peek: 4500 }, book: 14, wait: [600, 2200], hi: 'Five minutes each. No takebacks. Okay, some takebacks.', chat: ['Still in theory.', 'That’s a blitz move.', 'The clock is ticking.', 'I’ve lost to that before. Once.', 'Interesting. Annoying, but interesting.'], take: ['', 'One pawn up.', 'I needed that square.', 'There goes your bishop pair.', 'I’ll take the exchange. And the rook.', 'Tough one. We’ve all been there.'], win: 'Good game. I’m going to need the analysis board.' },
];
const mugshot = (look, dir = 'd') => { const c = canvas(88, 88, g => { g.imageSmoothingEnabled = false; const h = human(look, dir, 0); g.drawImage(h, 0, look.kid ? 7 : 5, 20, 22, 4, 0, 80, 88); }); c.className = 'pic'; return c; };
/* well-known openings, so the start of a game looks like chess. Black and white both use these. */
const BOOK = ['e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 d6 c3 O-O', 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 O-O O-O', 'e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 d4 d5', 'e4 e5 Nc3 Nf6 Nf3 Nc6', 'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be2 e5 Nb3 Be7', 'e4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7 d3 d6', 'e4 c5 c3 d5 exd5 Qxd5 d4 Nf6 Nf3 Bg4', 'e4 e6 d4 d5 Nc3 Nf6 Bg5 Be7 e5 Nfd7', 'e4 c6 d4 d5 Nc3 dxe4 Nxe4 Bf5 Ng3 Bg6 h4 h6', 'e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Nf3 Bf5', 'd4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3 h6 Bh4 b6', 'd4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 a4 Bf5 e3 e6 Bxc4 Bb4', 'd4 d5 Nf3 Nf6 Bf4 e6 e3 c5 c3 Nc6 Nbd2 Bd6', 'd4 d5 Bf4 Nf6 e3 c5 c3 Nc6 Nd2 e6', 'd4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 O-O Nc6', 'd4 Nf6 Nf3 d5 Bf4 e6 e3 Bd6 Bg3 O-O', 'c4 e5 Nc3 Nf6 Nf3 Nc6 g3 d5 cxd5 Nxd5', 'Nf3 d5 d4 Nf6 c4 e6 Nc3 Be7', 'Nf3 d5 g3 Nf6 Bg2 e6 O-O Be7'].map(l => l.split(' '));
Object.assign(GAMES, {
  mate: { ...GAMES.chess, name: 'Mate in one', from: 'Chess, the 20-second version' },
  chess: { name: 'Chess', from: 'Champion at five, champion again at ten, still playing', wide: 1, how: 'Play against me, at three different ages.', levels: AGES_ME, run(box, done, V) {
    const C = CH8, S = C.start(), seen = {}, log = [], P1 = save.side === 'b' ? -1 : 1, timed = save.clock !== false, left = [300, 300]; let pick = -1, last = 0, off = false, wait4 = false, over = false, tip = 0, cur = P1 > 0 ? 100 : 20, tm, beat, was = 0, bored = 0;
    const brd = el('div', { className: 'chess', role: 'group', ariaLabel: 'Chess board. Arrow keys move between squares, Enter picks.' }), say = el('p', { role: 'status', textContent: V.hi }), moves = el('p', { className: 'moves' }), lost = [el('div', { className: 'lost' }), el('div', { className: 'lost' })], clocks = [el('b', { className: 'clock' }), el('b', { className: 'clock' })], bHint = el('button', { textContent: 'Hint', onclick: () => hint() }), bBack = el('button', { textContent: 'Undo', onclick: () => back() }), bNew = el('button', { textContent: 'Resign', onclick: () => { if (!over) end(false, `You resigned. ${V.name} shakes your hand.`); } });
    box.append(el('div', { className: 'match' }, brd, el('div', { className: 'side' }, el('div', { className: 'foe' }, mugshot(V.look), el('div', {}, el('b', { textContent: V.name }), say)), el('div', { className: 'seat' }, ...(timed ? [clocks[0]] : []), lost[0]), moves, el('div', { className: 'seat' }, ...(timed ? [clocks[1]] : []), lost[1]), el('div', { className: 'row' }, bHint, bBack, bNew))));
    const cells = {}; for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { const r = P1 > 0 ? i : 7 - i, f = P1 > 0 ? j : 7 - j, s = r * 16 + f, b = el('button', { onclick: () => tap(s) }); b.className = (r + f) % 2 ? 'd' : ''; if (!j) b.dataset.r = 8 - r; if (i === 7) b.dataset.f = 'abcdefgh'[f]; cells[s] = b; brd.append(b); }
    const NAME = ['', 'pawn', 'knight', 'bishop', 'rook', 'queen', 'king'], mmss = n => `${Math.floor(Math.max(0, n) / 60)}:${String(Math.floor(Math.max(0, n) % 60)).padStart(2, '0')}`;
    const faces = () => clocks.forEach((e, i) => { e.textContent = mmss(left[i]); e.classList.toggle('on', !over && log.length > 1 && (S.t === P1) === !!i); e.classList.toggle('low', left[i] < 30); });
    /* the clock starts after both sides have moved once */
    if (timed) beat = setInterval(() => { const n = performance.now(), d = was ? Math.min(2, (n - was) / 1000) : 0; was = n; if (over || off || log.length < 2) return; const i = S.t === P1 ? 1 : 0; left[i] -= d; if (left[i] <= 0) { left[i] = 0; end(i === 0, i ? `Out of time. ${V.name} wins on the clock. That’s blitz.` : `${V.name} ran out of time. A win is a win.`); } faces(); }, 200);
    const draw = () => { const can = pick < 0 ? [] : C.legal(S).filter(m => (m & 127) === pick).map(m => m >> 7 & 127), ck = C.check(S) ? C.king(S, S.t) : -1; for (const [k, b] of Object.entries(cells)) { const s = +k, p = S.b[s]; b.style.backgroundImage = p ? man(p) : ''; b.classList.toggle('pick', s === pick); b.classList.toggle('last', !!last && (s === (last & 127) || s === (last >> 7 & 127))); b.classList.toggle('can', can.includes(s)); b.classList.toggle('check', s === ck); b.classList.toggle('tip', !!tip && (s === (tip & 127) || s === (tip >> 7 & 127))); b.tabIndex = s === cur ? 0 : -1; b.setAttribute('aria-label', C.name(s) + (p ? `, ${p > 0 ? 'white' : 'black'} ${NAME[Math.abs(p)]}` : '') + (can.includes(s) ? ', you can move here' : '')); }
      const n = [0, 8, 2, 2, 2, 1], have = d => k => [...S.b].filter(p => p === d * k).length; [P1, -P1].forEach((d, i) => { lost[i].replaceChildren(...[5, 4, 3, 2, 1].flatMap(k => Array.from({ length: Math.max(0, n[k] - have(d)(k)) }, () => { const e = el('i'); e.style.backgroundImage = man(d * k); return e; }))); });
      moves.textContent = log.map((m, i) => (i % 2 ? '' : `${i / 2 + 1}. `) + m).slice(-(8 + log.length % 2)).join('  '); bBack.disabled = bHint.disabled = wait4 || over; bNew.disabled = over; if (log.length < (P1 > 0 ? 2 : 3)) bBack.disabled = true; if (timed) faces(); };
    const end = (w, m) => { if (over) return; over = true; clearTimeout(tm); clearInterval(beat); draw(); if (w) say.textContent = V.win; done(w, m); };
    const fin = () => { const l = C.legal(S); if (!l.length) { if (!C.check(S)) end(false, 'Stalemate. A draw. Nobody is happy, which is fair.'); else if (S.t !== P1) end(true, `Checkmate! You beat ${V.name} in ${Math.ceil(log.length / 2)} moves.`); else end(false, `Checkmate. ${V.name} wins this one.`); return true; } if (S.h > 99 || C.thin(S) || seen[C.key(S)] > 2) { end(false, 'A draw. Shake hands, then blame the opening.'); return true; } return false; };
    const go = m => { log.push(C.say(S, m)); const got = S.b[m >> 7 & 127]; C.make(S, m); last = m; pick = -1; tip = 0; const k = C.key(S); seen[k] = (seen[k] || 0) + 1; AU.play(C.check(S) ? 'open' : got ? 'hit' : 'tap'); draw(); return got; };
    const known = () => { if (!V.book || log.length >= V.book) return; const l = BOOK.filter(b => b.length > log.length && log.every((m, i) => m === b[i])); if (!l.length) return; const w = l[Math.random() * l.length | 0][log.length]; return C.legal(S).find(m => C.say(S, m) === w); };
    const reply = () => { if (off || over) return; const book = known(), m = book === undefined ? C.think(S, V.set) : book, got = go(m); wait4 = false; if (fin()) return; draw(); bored++; if (C.check(S)) say.textContent = 'Check.'; else if (got) say.textContent = V.take[Math.abs(got)]; else if (bored > 2) { bored = 0; say.textContent = V.chat[Math.random() * V.chat.length | 0]; } else say.textContent = 'Your move.'; };
    const turn1 = () => { wait4 = true; draw(); const [a, b] = V.wait, quick = log.length < 8 || C.legal(S).length < 3 || left[0] < 40; tm = setTimeout(reply, quick ? a : a + Math.random() * (b - a)); };
    const tap = s => { if (over || wait4) return; cur = s; if (pick >= 0) { const m = C.legal(S).find(m => (m & 127) === pick && (m >> 7 & 127) === s); if (m !== undefined) { const got = go(m); if (fin()) return; say.textContent = Math.abs(got) > 2 ? 'Ow. Let me think.' : 'Let me think.'; turn1(); return; } } if (S.b[s] * P1 > 0 && s !== pick) { pick = s; AU.play('tap'); if (!C.legal(S).some(m => (m & 127) === s)) say.textContent = C.check(S) ? 'You’re in check. That piece can’t help.' : 'That piece can’t move right now.'; } else pick = -1; draw(); };
    const hint = () => { if (wait4 || over) return; tip = C.think(S, { ms: 500, peek: 30000 }); pick = tip & 127; cur = tip >> 7 & 127; say.textContent = `If it were me: ${C.say(S, tip)}. But it’s not me.`; draw(); };
    const back = () => { if (wait4 || over || bBack.disabled) return; for (let i = 0; i < 2; i++) { seen[C.key(S)]--; C.undo(S); log.pop(); } last = S.past.length ? S.past[S.past.length - 1][0] : 0; pick = -1; tip = 0; say.textContent = 'I saw nothing.'; draw(); };
    brd.onkeydown = e => { const o = { ArrowUp: -16, ArrowDown: 16, ArrowLeft: -1, ArrowRight: 1 }[e.key] * P1; if (!o) return; e.preventDefault(); e.stopPropagation(); if (!((cur + o) & 136)) { cur += o; draw(); cells[cur].focus(); } };
    draw(); if (P1 < 0) turn1(); return () => { off = true; clearTimeout(tm); clearInterval(beat); };
  } },
  violin: { name: 'Play the violin', from: 'Violin since five', wide: 1, quiet: 1, how: 'The Minuet in G. Each note is on one of three strings: D, A or E. Press the string when the note reaches the line.', run(box, done) {
    const s = SCORE.minuet, back = { ...s, ev: new Map() }, len = 15 / 94, notes = [...s.ev].filter(([i]) => i < 192).map(([i, [n, l]]) => ({ i, n, l, k: n >= 76 ? 2 : n >= 69 ? 1 : 0 })), x = AU.ctx, live = x && x.state === 'running', p0 = performance.now(), now = () => live ? x.currentTime : (performance.now() - p0) / 1000, t0 = now() + 2.6, lead = 1.7, W1 = 240, H1 = 170, Y = 138, X = [62, 120, 178], COL = ['#4c94f0', '#ffb020', '#f04838'], c = canvas(W1, H1, () => {}), g = c.getContext('2d'), say = el('p', { role: 'status', textContent: 'Ready...' });
    let step = 0, good = 0, run1 = 0, top = 0, off = false, glow = [0, 0, 0], word = '', wordT = 0; c.className = 'stage'; c.setAttribute('role', 'img'); c.setAttribute('aria-label', 'Notes falling along three violin strings');
    const press = k => { if (off) return; const t1 = now(); glow[k] = t1; const q = notes.find(n => !n.done && n.k === k && Math.abs(t0 + n.i * len - t1) < .2), any = notes.some(n => !n.done && Math.abs(t0 + n.i * len - t1) < .2); if (q) { q.done = 1; good++; run1++; top = Math.max(top, run1); const d = Math.abs(t0 + q.i * len - t1); word = d < .08 ? 'Perfect' : 'Good'; wordT = t1; if (live) PLAY.violin(q.n, x.currentTime + .005, q.l * len, .2, AU.fx); } else { run1 = 0; word = any ? 'Wrong string' : 'Too early'; wordT = t1; AU.play('step'); } };
    const pads = el('div', { className: 'strings' }, ...['D', 'A', 'E'].map((n, k) => { const b = el('button', { textContent: n + (touch ? '' : ['  (left)', '  (down)', '  (right)'][k]) }); b.style.background = COL[k]; b.onpointerdown = e => { e.preventDefault(); press(k); }; b.onclick = e => { if (!e.detail) press(k); }; return b; }));
    c.onpointerdown = e => { const r = c.getBoundingClientRect(), q = (e.clientX - r.left) / r.width * W1; press(q < 91 ? 0 : q < 149 ? 1 : 2); }; const key = e => { const k = { ArrowLeft: 0, ArrowDown: 1, ArrowRight: 2 }[e.key]; if (k === undefined) return; e.preventDefault(); if (!e.repeat) press(k); }; addEventListener('keydown', key); box.append(c, pads, say);
    const quit = () => { off = true; removeEventListener('keydown', key); };
    const loop = () => { if (off) return; const t1 = now(); if (live) while (t0 + step * len < t1 + .25 && step < 192) { if (t0 + step * len > t1 - .1) AU.sixteenth(back, step, Math.max(x.currentTime, t0 + step * len), len); step++; }
      for (const n of notes) if (!n.done && t1 > t0 + n.i * len + .2) { n.done = 2; run1 = 0; word = 'Missed'; wordT = t1; }
      R(g, 0, 0, W1, H1, '#2c1c38'); POLY(g, [[40, 0], [200, 0], [218, H1], [22, H1]], '#8a4a28'); POLY(g, [[46, 0], [194, 0], [210, H1], [30, H1]], '#b8683a'); for (let i = 0; i < 6; i++) R(g, 36, 10 + i * 30, 168, 1, '#a05a30'); X.forEach((q, k) => { R(g, q - 1, 0, 3, H1, EDGE); R(g, q, 0, 1, H1, t1 - glow[k] < .15 ? '#ffffff' : '#e8dcc8'); });
      R(g, 28, Y - 1, 184, 3, EDGE); R(g, 28, Y, 184, 1, '#fffaf0'); X.forEach((q, k) => { E(g, q + .5, Y + .5, 11, 7, EDGE); E(g, q + .5, Y + .5, 9.5, 5.5, t1 - glow[k] < .15 ? '#ffffff' : mix(COL[k], .6)); });
      for (const n of notes) { if (n.done) continue; const y = Y - (t0 + n.i * len - t1) / lead * Y; if (y < -14) break; const q = X[n.k], h = Math.max(0, n.l - 2) * len / lead * Y; if (h > 6) { R(g, q - 2, y - h, 5, h, EDGE); R(g, q - 1, y - h, 3, h, COL[n.k]); } E(g, q + .5, y, 9, 6, EDGE); E(g, q + .5, y, 7.5, 4.5, COL[n.k]); E(g, q - 2, y - 1.5, 2.5, 1.5, '#ffffff'); }
      person(g, 14, H1 - 3 - (t1 > t0 && Math.floor((t1 - t0) / len / 2) % 2 ? 1 : 0), AGE.kid, 'd', 0); if (t1 < t0) T(g, String(Math.ceil((t0 - t1) / .87)), W1 / 2, 74, '#fffaf0', { align: 'center' }); else if (t1 - wordT < .45) T(g, word, W1 / 2, 74, word[0] === 'P' || word[0] === 'G' ? '#ffe27a' : '#ffffff', { align: 'center' });
      if (t1 > t0) { const past = notes.filter(n => n.done).length; say.textContent = `${good} of ${notes.length} notes. Streak: ${run1}.`; if (past === notes.length && t1 > t0 + 193 * len) { quit(); const q = Math.round(good / notes.length * 100); return done(q > 59, q > 94 ? `${q}%. Grandpa asks for one more song.` : q > 79 ? `${q}%, best streak ${top}. That was lovely, and Grandpa isn’t just saying that.` : q > 59 ? `${q}%. Every tune starts somewhere. The cat stayed.` : `${q}%. My first year sounded like this too.`, q); } } requestAnimationFrame(loop); };
    requestAnimationFrame(loop); return quit;
  } },
  drill: { name: 'Cadet drill', from: 'Sea cadet, then air cadet', wide: 1, how: 'The sergeant calls a turn. Which way does the squad end up facing on your screen? Three mistakes and you’re peeling potatoes.', run(box, done) {
    const D = ['u', 'r', 'd', 'l'], ME2 = { ...AGE.teen, top: '#2b3a60', legs: '#2b3a60', hood: 0, pack: 0, tie: '#ffc93c', shoe: '#101018' }, crew = [['#f6cfa6', '#2a2027', 'short'], ['#8d5a3c', '#2a2027', 'bun'], ['#f4d9bd', '#c9603a', 'bob'], ['#c98d62', '#3b3742', 'short']].map(([skin, hair, style]) => ({ skin, hair, style, top: '#2b3a60', legs: '#2b3a60', tie: '#ffc93c', shoe: '#101018' })), W1 = 240, H1 = 96, c = canvas(W1, H1, () => {}), g = c.getContext('2d'), call = el('p', { className: 'call', role: 'status', textContent: 'Squad... attention!' }), say = el('p', { textContent: 'Watch the red cap.' }), CALLS = [['Right turn!', 1], ['Left turn!', 3], ['About turn!', 2]];
    let at = 2, want = 2, mine = 2, n = 0, miss = 0, ok = 0, from = 0, span = 0, open = false, off = false, tm; c.className = 'stage'; c.setAttribute('role', 'img'); c.setAttribute('aria-label', 'Five cadets standing in a row');
    const next = () => { if (off) return; if (n === 14 || miss > 2) { quit(); return done(miss < 3, miss > 2 ? `${ok} right. The potatoes are in the kitchen.` : miss ? `${ok} of 14. Boots: shiny. Turns: mostly correct.` : '14 of 14. The sergeant almost smiled. Almost.', ok); } n++; const a = CALLS[Math.random() * 3 | 0], b = n > 8 ? CALLS[Math.random() * 3 | 0] : null; want = (at + a[1] + (b ? b[1] : 0)) % 4; call.textContent = a[0] + (b ? ' ' + b[0] : ''); AU.play('open'); from = performance.now(); span = b ? 5200 - (n - 9) * 260 : 4200 - n * 230; open = true; clearTimeout(tm); tm = setTimeout(() => answer(-1), span); };
    const answer = k => { if (!open || off) return; open = false; clearTimeout(tm); if (k >= 0) mine = k; const good = k === want; at = want; if (good) { ok++; AU.play('good'); say.textContent = `Yes. ${ok} right, ${miss} wrong.`; } else { miss++; AU.play('bad'); say.textContent = (k < 0 ? 'Too slow. ' : 'Other way. ') + `${ok} right, ${miss} wrong.`; } tm = setTimeout(() => { mine = at; tm = setTimeout(next, 420); }, good ? 350 : 1000); };
    const quit = () => { off = true; clearTimeout(tm); removeEventListener('keydown', key); }, WAY4 = { ArrowUp: 0, ArrowRight: 1, ArrowDown: 2, ArrowLeft: 3 }, key = e => { if (e.key in WAY4) { e.preventDefault(); if (!e.repeat) answer(WAY4[e.key]); } }; addEventListener('keydown', key);
    box.append(call, c, el('div', { className: 'pads' }, ...[['Left', 3], ['Up', 0], ['Down', 2], ['Right', 1]].map(([t, k]) => el('button', { textContent: t, onclick: () => answer(k) }))), say);
    const loop = () => { if (off) return; R(g, 0, 0, W1, H1, '#9bdc7c'); R(g, 0, 0, W1, 26, '#8cc8f4'); R(g, 0, 24, W1, 2, '#6fb858'); BX(g, 14, 6, 2, 34, '#fffaf0'); BX(g, 17, 7, 16, 9, '#f04838'); R(g, 0, 52, W1, 34, '#d8d8e4'); for (let i = 0; i < 9; i++) R(g, i * 30 - 6, 52, 1, 34, '#c4c4d6'); [0, 1, null, 2, 3].forEach((q, i) => { const X = 60 + i * 30; g.globalAlpha = .25; E(g, X, 78, 7, 2, '#1c3040'); g.globalAlpha = 1; person(g, X, 78, q === null ? ME2 : crew[q], D[q === null ? mine : at], 0); }); person(g, 214, 62, ROOMS.cadets.hosts[0].look, 'l', 0); if (open) { const k = Math.max(0, 1 - (performance.now() - from) / span); BX(g, 60, 88, 120, 4, '#38405c'); R(g, 60, 88, 120 * k, 4, k > .35 ? '#48c060' : '#f04838'); } requestAnimationFrame(loop); };
    requestAnimationFrame(loop); tm = setTimeout(next, 1500); return quit;
  } },
  lang: { name: 'Which language?', from: 'Multilingual research at Mila', wide: 1, how: 'Somebody says good morning. Which language is it? Eight greetings.', run(box, done) {
    const L = [['Habari za asubuhi', 'Swahili', 'Spoken across East Africa.'], ['Ẹ káàárọ̀', 'Yoruba', 'Spoken in Nigeria and Benin. Those marks carry the tone.'], ['Ina kwana', 'Hausa', 'Spoken in Nigeria and Niger. It asks how you slept.'], ['Ụtụtụ ọma', 'Igbo', 'Spoken in southeastern Nigeria.'], ['Goeie môre', 'Afrikaans', 'It grew out of Dutch, in southern Africa.'], ['Hyvää huomenta', 'Finnish', 'Not related to Swedish at all, even next door.'], ['God morgon', 'Swedish', 'Say it to a Dane and it still works.'], ['Bom dia', 'Portuguese', 'Lisbon, São Paulo, Luanda, Maputo.'], ['Selamat pagi', 'Indonesian', 'Malay says it the same way.'], ['Bore da', 'Welsh', 'One of the oldest living languages in Britain.'], ['Bonjou', 'Haitian Creole', 'One letter short of French, and its own language.'], ['Dzień dobry', 'Polish', 'Literally, “good day”.']].sort(() => Math.random() - .5), Q = L.slice(0, 8); let i = 0, ok = 0, hold = false, off = false; const card = el('div', { className: 'card greet' }), row = el('div', { className: 'four' }), say = el('p', { role: 'status' }), who = el('div', { className: 'who' });
    box.append(el('div', { className: 'speak' }, who, card), row, say);
    const show = () => { hold = false; const q = Q[i], opts = [q[1], ...L.map(a => a[1]).filter(a => a !== q[1]).sort(() => Math.random() - .5).slice(0, 3)].sort(() => Math.random() - .5); who.replaceChildren(canvas(80, 96, g => { g.imageSmoothingEnabled = false; g.drawImage(human(ROOMS.mila.hosts[i % ROOMS.mila.hosts.length].look, 'd', 0), 0, 6, 20, 24, 0, 0, 80, 96); })); card.replaceChildren(el('b', { textContent: q[0] }), el('span', { textContent: `${i + 1} of 8` })); say.textContent = ''; row.replaceChildren(...opts.map(o => el('button', { textContent: o, onclick: e => { if (hold) return; hold = true; const good = o === q[1]; ok += good; AU.play(good ? 'good' : 'bad'); for (const b of row.children) { b.classList.toggle('yes', b.textContent === q[1]); b.classList.toggle('no', b === e.target && !good); } say.textContent = `${good ? 'Yes, ' : 'It’s '}${q[1]}. ${q[2]}`; const nx = el('button', { className: 'hot', textContent: i < 7 ? 'Next' : 'Finish', onclick: () => { if (off) return; if (++i < 8) show(); else done(ok > 4, `${ok} of 8. ${ok === 8 ? 'You might be a language model.' : ok > 4 ? 'Better than some language models.' : 'Now you know how the models feel.'}`, ok); } }); say.append(' ', nx); nx.focus({ preventScroll: true }); } }))); };
    show(); return () => { off = true; };
  } },
});
for (const [k, f] of Object.entries({ cook: 'My grandma’s kitchen, Wuhan', tune: 'Piano and clarinet, self-taught', sort: 'Summers at Éco-quartier', green: 'Test automation at Haivision', rover: 'McGill Robotics, Mars Rover', fraud: 'FraudFrog, first of 60 teams' })) GAMES[k].from = f;
const HOST = { chess: 'chess', violin: 'violin', drill: 'cadet', lang: 'words', rover: 'rover', fraud: 'fraudfrog', green: 'tests', cook: 'eggs', sort: 'bins', tune: 'piano', mate: 'queen' };
const poster = (id, n = 2) => HOST[id] === 'cadet' || HOST[id] === 'pong' ? (c => { c.className = 'face'; return c; })(canvas(27 * n, 24 * n, g => { g.imageSmoothingEnabled = false; g.drawImage(human(HOST[id] === 'pong' ? ROOMS.sap.hosts.find(h => h.name === 'Grace').look : ROOMS.cadets.hosts[0].look, 'd', 0), 0, 6, 20, 24, 4 * n, 0, 20 * n, 24 * n); })) : mug(HOST[id], n);
const flip = (text, f) => el('button', { textContent: text(), onclick: e => { f(); store(); AU.play('tap'); e.target.textContent = text(); } });
/* the cabinet: one big window for any game */
const arcade = id => {
  stopGame(); stopGame = () => {}; menu(false); const G = GAMES[id], body = $('body'), box = el('div', { className: 'play' }), mine = sel = { p: byId('gran'), earn: false, game: id }; body.className = 'solo'; atWork = null; $('b-back').hidden = true; $('panel').className = 'cab';
  const start = lv => { AU.wake(); AU.song(id === 'tune' || G.quiet ? 'none' : 'game'); box.inert = false; box.replaceChildren(...(id === 'chess' ? [] : [el('p', { textContent: G.how })])); $('body').scrollTop = 0;
    stopGame = G.run(box, (won, msg, score) => { stopGame = () => {}; if (sel !== mine) return; const old = save.best[id] || {}; save.best[id] = { won: old.won || won, score: Math.max(old.score || 0, score || 0), lv: Math.max(old.lv || 0, won && lv !== undefined ? lv + 1 : 0) }; store(); if (won) AU.play('win'); setTimeout(() => { if (sel !== mine) return; const r = el('div', { className: 'result' + (won ? ' won' : '') }, el('b', { textContent: won ? 'You did it!' : 'Good try' }), el('p', { textContent: msg, role: 'status' }), el('div', { className: 'row' }, el('button', { className: 'hot', textContent: 'Play again', onclick: () => G.levels ? intro() : start() }), el('button', { textContent: 'All games', onclick: allGames }))); box.inert = true; box.before(r); r.scrollIntoView({ block: 'nearest' }); r.querySelector('button').focus({ preventScroll: true }); }, 450); }, G.levels && G.levels[lv]); };
  const wipe = () => body.querySelectorAll('.result').forEach(e => e.remove()), begin = lv => { wipe(); start(lv); };
  const intro = () => { wipe(); box.inert = false; box.replaceChildren(el('div', { className: 'lead' }, poster(id, 4), el('div', {}, el('small', { textContent: G.from }), el('p', { textContent: G.how }))), G.levels ? el('div', { className: 'trio' }, ...G.levels.map((v, i) => el('button', { onclick: () => begin(i) }, mugshot(v.look), el('b', { textContent: v.name }), el('small', { textContent: v.tag + ((save.best[id] || {}).lv > i ? ', beaten' : '') }), el('span', { textContent: v.line })))) : el('button', { className: 'hot', textContent: 'Play', onclick: () => begin() }), ...(id === 'chess' ? [el('div', { className: 'row opts' }, flip(() => 'You play: ' + (save.side === 'b' ? 'Black' : 'White'), () => { save.side = save.side === 'b' ? 'w' : 'b'; }), flip(() => 'Clock: ' + (save.clock === false ? 'off' : '5 minutes'), () => { save.clock = save.clock === false; })), el('p', { className: 'also' }, 'In a hurry? ', el('button', { textContent: 'Mate in one', onclick: () => arcade('mate') }))] : [])); };
  body.replaceChildren(el('h2', { textContent: G.name }), box); intro(); body.onclick = e => { if (e.target.textContent === 'Play again') wipe(); }; AU.play('open'); show();
};
const allGames = () => { stopGame(); stopGame = () => {}; page('Arcade', el('p', { textContent: `${Object.keys(GAMES).length} small games. Each one comes from something I really did.` }), el('div', { className: 'games' }, ...['chess', 'pong', 'sprint', 'cover', 'tower', 'merge', 'flow', 'fish', 'violin', 'drill', 'lang', 'rover', 'fraud', 'green', 'cook', 'sort', 'tune', 'grass', 'mate'].map(id => { const b = save.best[id]; return el('button', { onclick: () => arcade(id) }, poster(id), el('b', { textContent: GAMES[id].name }), el('span', { textContent: GAMES[id].from }), ...(b && b.won ? [el('small', { textContent: id === 'chess' ? `Beat ${AGES_ME[b.lv - 1].name}` : id === 'violin' ? `Best: ${b.score}%` : 'Won' })] : [])); }))); $('panel').classList.add('cab'); sel = { p: byId('gran'), earn: false }; };
$('m-games').onclick = allGames;
