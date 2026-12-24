/* audio.js: original music and sounds, made live. Instruments use FM synthesis, the soft
   toy-keyboard sound of old phone games: electric piano, marimba, flute, round bass, light drums. */
const AU = { ctx: null, want: null, track: null, step: 0, next: 0, on: true };
const hz = n => 440 * Math.pow(2, (n - 69) / 12);
/* one token per eighth note. Numbers are steps of the F major scale from F4. '-' holds, '.' rests. */
const TUNE_A = '4 . 6 7 . 9 . 8 7 . 5 4 . 2 - . 3 . 5 7 . 8 . 7 8 . 6 4 - - . 5 6 . 4 6 . 8 . 9 7 - . 5 . 4 5 . 3 5 7 . 8 . 10 . 8 - - . 6 . 4 .';
const TUNE_B = '9 - 7 5 . 7 9 . 8 - 6 4 . 6 8 . 7 - 5 3 . 5 7 8 9 . 8 7 . 4 - . 9 9 . 7 9 . 10 . 8 8 . 6 8 . 9 . 10 . 9 7 8 . 6 4 7 - - - . . 4 .';
/* chords: bass note, then the notes above it */
const chord = (root, ...n) => ({ root, n });
const F7 = chord(41, 57, 60, 64, 69), D7 = chord(38, 57, 60, 65, 69), G7 = chord(43, 58, 62, 65, 69), C9 = chord(36, 58, 62, 64, 69), A7 = chord(45, 55, 60, 64, 67), Bb = chord(46, 57, 62, 65, 69), F6 = chord(41, 57, 62, 65, 69);
const CH_A = [F7, D7, G7, C9, A7, D7, G7, C9], CH_B = [Bb, A7, G7, F7, Bb, A7, [G7, C9], F6];
const SONGS = {
  game:   { bpm: 156, mel: [TUNE_B, TUNE_A], ch: [CH_B, CH_A], lead: ['both', 'marimba'], groove: 'fast' },
};
for (const s of Object.values(SONGS)) { s.m = s.mel.join(' ').split(' '); s.c = s.ch.flat(); }
const MAJ = [0, 2, 4, 5, 7, 9, 11], deg = n => 65 + 12 * Math.floor(n / 7) + MAJ[((n % 7) + 7) % 7];

AU.build = x => {
  AU.ctx = x; const lim = x.createDynamicsCompressor(); lim.threshold.value = -12; lim.connect(x.destination);
  AU.music = x.createGain(); AU.fx = x.createGain(); AU.music.connect(lim); AU.fx.connect(lim);
  /* a small room */
  const len = x.sampleRate * .9, ir = x.createBuffer(2, len, x.sampleRate); for (let k = 0; k < 2; k++) { const d = ir.getChannelData(k); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3.2); }
  AU.room = x.createConvolver(); AU.room.buffer = ir; const w = x.createGain(); w.gain.value = .1; AU.room.connect(w); w.connect(AU.music);
  AU.noise = x.createBuffer(1, x.sampleRate * .4, x.sampleRate); const q = AU.noise.getChannelData(0); for (let i = 0; i < q.length; i++) q[i] = Math.random() * 2 - 1; AU.levels();
};
AU.levels = () => { if (AU.ctx) { AU.music.gain.value = AU.on ? .8 : 0; AU.fx.gain.value = AU.on ? .7 : 0; } };
AU.wake = () => { if (!AU.ctx) { const X = window.AudioContext || window.webkitAudioContext; if (!X) return; AU.build(new X()); if (AU.want) { const w = AU.want; AU.want = null; AU.song(w); } } if (AU.ctx.state === 'suspended') AU.ctx.resume().catch(() => {}); };
/* the one voice everything is made of: a sine wave bent by another sine wave */
AU.fm = (f, t, len, { ratio = 1, index = 1, fall = .2, vol = .1, up = .004, hold = 0, vib = 0 }, out, wet = 0) => {
  const x = AU.ctx, o = x.createOscillator(), m = x.createOscillator(), mg = x.createGain(), a = x.createGain(); o.frequency.value = f; m.frequency.value = f * ratio;
  mg.gain.setValueAtTime(f * index * ratio, t); mg.gain.exponentialRampToValueAtTime(Math.max(.01, f * index * ratio * .06), t + fall); m.connect(mg); mg.connect(o.frequency);
  if (vib) { const l = x.createOscillator(), lg = x.createGain(); l.frequency.value = 5.2; lg.gain.setValueAtTime(0, t); lg.gain.linearRampToValueAtTime(f * vib, t + Math.min(.35, len)); l.connect(lg); lg.connect(o.frequency); l.start(t); l.stop(t + len + .1); }
  a.gain.setValueAtTime(0, t); a.gain.linearRampToValueAtTime(vol, t + up); if (hold) { a.gain.setValueAtTime(vol, t + Math.max(up, len * .8)); a.gain.linearRampToValueAtTime(0, t + len + .05); } else a.gain.exponentialRampToValueAtTime(.0006, t + len);
  o.connect(a); a.connect(out); if (wet) a.connect(AU.room); o.start(t); m.start(t); o.stop(t + len + .08); m.stop(t + len + .08);
};
AU.hiss = (t, len, vol, freq, out, type = 'highpass') => { const x = AU.ctx, s = x.createBufferSource(), a = x.createGain(), f = x.createBiquadFilter(); s.buffer = AU.noise; f.type = type; f.frequency.value = freq; a.gain.setValueAtTime(vol, t); a.gain.exponentialRampToValueAtTime(.0006, t + len); s.connect(f); f.connect(a); a.connect(out); s.start(t); s.stop(t + len); };
const PLAY = {
  marimba: (n, t, l, v = .24, o = AU.music) => { AU.fm(hz(n), t, .42, { ratio: 4, index: .5, fall: .05, vol: v }, o, 1); AU.fm(hz(n), t, .16, { ratio: 1, index: .3, fall: .05, vol: v * .5 }, o); },
  epiano: (n, t, l, v = .15, o = AU.music) => { AU.fm(hz(n), t, Math.max(.6, l * 1.5), { ratio: 1, index: 1.1, fall: .35, vol: v }, o, 1); AU.fm(hz(n), t, .22, { ratio: 14, index: .06, fall: .07, vol: v * .5 }, o); },
  flute: (n, t, l, v = .15, o = AU.music) => { AU.fm(hz(n), t, Math.max(.12, l), { ratio: 1, index: .28, fall: .5, vol: v, up: .035, hold: 1, vib: .006 }, o, 1); AU.hiss(t, .05, v * .12, 4000, o); },
  violin: (n, t, l, v = .16, o = AU.music) => { AU.fm(hz(n), t, Math.max(.2, l), { ratio: 1, index: 1.9, fall: 3, vol: v, up: .07, hold: 1, vib: .009 }, o, 1); },
  clarinet: (n, t, l, v = .18, o = AU.music) => AU.fm(hz(n), t, Math.max(.15, l), { ratio: 2, index: .55, fall: 2, vol: v, up: .03, hold: 1, vib: .003 }, o, 1),
  bass: (n, t, l, v = .34, o = AU.music) => AU.fm(hz(n), t, Math.max(.2, l), { ratio: 1, index: 1.6, fall: .1, vol: v }, o),
};
AU.eighth = (s, step, t, len) => {
  const i = step % s.m.length, b = i % 8, bar = i >> 3, sec = i >> 6, m = AU.music, g = s.groove; let ch = s.c[bar]; if (Array.isArray(ch)) ch = ch[b < 4 ? 0 : 1];
  const sw = i % 2 ? len * .1 : 0, T = t + sw, k = s.m[i];
  if (k !== '-' && k !== '.') { let h = 1; while (s.m[i + h] === '-') h++; const n = deg(+k) + 12, l = len * h * .92, who = s.lead[sec];
    if (who === 'both') { PLAY.marimba(n, T, l, .18); PLAY.flute(n, T, l, .1); if (sec % 2) PLAY.epiano(deg(+k - 2) + 12, T, l, .05); } else PLAY[who](who === 'flute' ? n : n, T, l); }
  /* chords land just off the beat */
  const stab = g === 'slow' ? [0] : [1, 4, 7].includes(b) ? [b] : []; if (stab.includes(b)) ch.n.forEach((n, j) => PLAY.epiano(n, T + j * (g === 'slow' ? .03 : .004), g === 'slow' ? len * 7 : len * .8, g === 'slow' ? .05 : .042));
  const next = s.c[(bar + 1) % s.c.length], nr = (Array.isArray(next) ? next[0] : next).root;
  if (g === 'slow') { if (b === 0) PLAY.bass(ch.root, T, len * 6, .24); }
  else { if (b === 0) PLAY.bass(ch.root, T, len * 1.6); if (b === 3) PLAY.bass(ch.root + 7, T, len); if (b === 4) PLAY.bass(ch.root + 12, T, len * 1.2, .26); if (b === 6) PLAY.bass(ch.root + 7, T, len * .8, .26); if (b === 7) PLAY.bass(nr + (nr > ch.root ? -1 : 1), T, len * .7, .24); }
  if (g !== 'slow') {
    if ([0, 3, 4].includes(b)) { const o = AU.ctx.createOscillator(), a = AU.ctx.createGain(); o.frequency.setValueAtTime(120, T); o.frequency.exponentialRampToValueAtTime(46, T + .09); a.gain.setValueAtTime(b === 3 ? .2 : .34, T); a.gain.exponentialRampToValueAtTime(.001, T + .13); o.connect(a); a.connect(m); o.start(T); o.stop(T + .15); }
    if (b === 2 || b === 6) { AU.hiss(T, .11, .1, 1800, m); AU.fm(330, T, .05, { ratio: 1.5, index: 2, fall: .03, vol: .07 }, m); }
    AU.hiss(T, .03, i % 2 ? .05 : .028, 8000, m); AU.hiss(t + len / 2, .02, .018, 9000, m); if (i % 64 > 59) AU.fm(hz(74 - (i % 4) * 4), T, .14, { ratio: 1.4, index: 1, fall: .06, vol: .1 }, m);
  }
};
AU.song = n => { if (AU.want === n) return; AU.want = n; if (!AU.ctx) return; AU.track = SCORE[n] || SONGS[n] || null; AU.step = 0; AU.next = AU.ctx.currentTime + .1; };
AU.tick = () => { const s = AU.track; if (!s || !AU.ctx || AU.ctx.state !== 'running') return; const fine = !!s.ev, len = (fine ? 15 : 30) / s.bpm, now = AU.ctx.currentTime; if (AU.next < now - .5) AU.next = now + .05; while (AU.next < now + .3) { if (s.once && AU.step >= s.len) { AU.track = null; if (AU.after) AU.after(); break; } AU[fine ? 'sixteenth' : 'eighth'](s, AU.step++, AU.next, len); AU.next += len; } };
/* a short phrase when you pick up an instrument */
AU.solo = who => { if (!AU.ctx) return; const t = AU.ctx.currentTime + .05; [[72, 0, 1], [76, 1, 1], [77, 2, 1], [81, 3, 2], [79, 5, 1], [77, 6, 3]].forEach(([n, a, l]) => PLAY[who](who === 'clarinet' ? n - 7 : n, t + a * .2, l * .19, .3, AU.fx)); };
AU.play = n => {
  if (!AU.ctx) return; const t = AU.ctx.currentTime + .01, f = AU.fx, seq = (ns, d, v = .2) => ns.forEach((k, i) => PLAY.marimba(k, t + i * d, .2, v, f));
  ({ rustle: () => AU.hiss(t, .09, .06, 3200, f, 'bandpass'), hit: () => { AU.hiss(t, .12, .3, 900, f, 'bandpass'); PLAY.bass(48, t, .1, .3, f); }, step: () => AU.hiss(t, .03, .035, 1500, f, 'bandpass'), door: () => { AU.hiss(t, .06, .2, 500, f, 'bandpass'); seq([65, 72], .09, .14); }, tap: () => seq([84], 0, .14), open: () => seq([72, 79], .06), close: () => seq([79, 72], .05, .12), build: () => { AU.hiss(t, .1, .2, 900, f, 'bandpass'); seq([65, 72, 77], .07, .2); }, good: () => seq([77, 81, 84], .07), bad: () => { PLAY.bass(41, t, .2, .3, f); PLAY.bass(40, t + .1, .3, .3, f); }, win: () => [[67, 0, 1], [72, 1, 1], [76, 2, 1], [79, 3, 2], [77, 5, 1], [79, 6, 1], [84, 7, 5]].forEach(([n, a, l]) => { PLAY.horn(n, t + a * .1, l * .1, .13, f); PLAY.pulse(n + 12, t + a * .1, l * .1, .035, f); }),
     voice: () => AU.fm(330 + Math.random() * 60, t, .05, { ratio: 2, index: .6, fall: .03, vol: .07 }, f),
     /* the name landing at the very end */
     land: () => { AU.fm(55, t, 2.6, { ratio: 1, index: 3, fall: .5, vol: .4 }, f); [53, 60, 65, 69, 72, 79].forEach(k => PLAY.epiano(k, t, 3, .13, f)); AU.hiss(t, .4, .16, 5000, f); } }[n] || (() => {}))();
};
