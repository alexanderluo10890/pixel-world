/* songs.js: original songs in the spirit of old handheld adventures. Each bar is 16 sixteenths: "note:length", r rests. */
const SCORE = {
  /* setting off: a climb in D minor that opens into the sun */
  title: { name: 'Title', bpm: 150, lead: ['horn', 'strings'], harm: ['pulse25', 'horn'], arp: 'pluck', bass: 'tri', drive: 1, pad: 1, drums: 'drive', ch: 'Dm Bb F C Dm Bb Gm A | Bb C F Dm Bb C D A',
    mel: `D5:3 A4:1 D5:4 F5:2 E5:2 D5:4 | F5:6 D5:2 Bb4:4 D5:4 | C5:3 F5:3 A5:2 G5:4 F5:4 | G5:10 r:2 E5:2 G5:2 | A5:6 F5:2 D5:4 A5:4 | Bb5:4 A5:2 G5:2 F5:4 D5:4 | G5:4 Bb5:4 A5:2 G5:2 D5:4 | E5:4 C#5:4 A4:4 C#5:2 E5:2
      | F5:4 D5:4 Bb5:8 | G5:4 E5:4 C6:8 | A5:4 C6:4 A5:4 F5:4 | D6:6 C6:2 A5:8 | Bb5:4 A5:2 G5:2 F5:4 Bb5:4 | C6:6 Bb5:2 G5:4 E5:4 | F#5:3 A5:3 D6:10 | C#6:4 B5:2 A5:2 E5:4 A4:4` },
  /* the opening: one bar for each thing that happens on screen. Bar 4 is the bug, bar 5 is the fix. */
  opening: { name: 'Opening', once: 1, bpm: 172, lead: ['horn'], harm: ['pulse25'], arp: 'pulse25', fast: 1, bass: 'tri', drive: 1, pad: 1, drums: 'drive', ch: 'Cm Ab Fm G7 Ab Bb C',
    mel: `C5:2 Eb5:2 G5:4 F5:2 Eb5:2 D5:4 | Eb5:2 Ab5:2 C6:4 Bb5:2 Ab5:2 Eb5:4 | F5:2 Ab5:2 C6:2 Ab5:2 F5:2 G5:2 Ab5:4 | B4:2 r:2 B4:1 r:1 D5:2 F5:4 Ab5:4 | C5:3 Eb5:3 Ab5:2 C6:8 | D6:3 Bb5:3 F5:2 D6:8 | E6:12 r:4` },
  /* the moment your feet touch the ground. It ends on the hometown's first chord, so one flows into the other. */
  arrive: { name: 'Feet on the ground', once: 1, bpm: 144, lead: ['horn', 'horn'], harm: ['strings', 'pulse25'], arp: 'pluck', bass: 'tri', walk: 1, pad: 1, drums: 'march', ch: 'D G A D Bm G A D',
    mel: `A4:1 D5:1 F#5:2 A5:6 F#5:2 A5:4 | B5:6 A5:2 G5:4 D5:4 | E5:2 A5:2 C#6:4 B5:4 A5:4 | F#5:10 r:2 A5:4 | D6:6 C#6:2 B5:4 F#5:4 | G5:4 B5:4 D6:4 B5:4 | C#6:4 E6:4 C#6:2 B5:2 A5:4 | D6:12 r:4` },
  /* McGill, two moods */
  firstday: { name: 'First day of class', bpm: 118, lead: ['clarinet', 'strings'], harm: ['', 'clarinet'], arp: 'epiano', bass: 'tri', walk: 1, drums: 'light', ch: 'F C Dm Bb F C Bb C | Bb C Am Dm Gm C F F',
    mel: `A4:2 C5:2 F5:4 E5:2 F5:2 C5:4 | G5:4 E5:2 C5:2 E5:8 | F5:2 A5:4 F5:2 D5:4 A4:4 | D5:6 F5:2 D5:4 Bb4:4 | A4:2 C5:2 F5:4 G5:2 A5:2 F5:4 | G5:6 E5:2 G5:8 | F5:4 D5:2 F5:2 Bb5:4 A5:2 F5:2 | G5:12 r:4
      | Bb5:6 A5:2 F5:4 D5:4 | C6:6 Bb5:2 G5:4 E5:4 | A5:4 E5:4 C5:4 E5:4 | F5:4 A5:4 D5:8 | G5:2 Bb5:4 G5:2 D5:4 G5:4 | E5:4 G5:4 C6:4 Bb5:4 | A5:6 G5:2 F5:4 C5:4 | F5:10 r:6` },
  library: { name: 'Library, 2 a.m.', bpm: 82, lead: ['epiano', 'flute'], harm: ['', ''], arp: 'epiano', bass: 'soft', pad: 1, drums: 'soft', ch: 'Bbmaj7 Gm7 Ebmaj7 F7 | Dm7 Gm7 Cm7 F7',
    mel: `D5:6 F5:2 A5:4 F5:4 | D5:4 Bb4:4 F5:6 D5:2 | G5:6 F5:2 D5:4 Bb4:4 | C5:4 Eb5:2 C5:2 A4:8 | F5:6 D5:2 A4:4 C5:4 | Bb4:4 D5:4 G5:8 | Eb5:4 G5:2 F5:2 Eb5:4 C5:4 | A4:4 C5:4 F5:4 r:4` },
  /* downtown, two moods */
  rush: { name: 'Rush hour', bpm: 132, lead: ['pulse', 'horn'], harm: ['', 'pulse25'], arp: 'pluck', bass: 'tri', walk: 1, pad: 1, drums: 'light', ch: 'Em A Em A C D Bm Em | C D G Em Am D Em Em',
    mel: `E5:2 r:2 G5:2 E5:2 B4:4 D5:4 | E5:2 C#5:4 E5:2 A5:4 G5:4 | B5:4 A5:2 G5:2 E5:4 G5:4 | A5:6 G5:2 E5:4 C#5:4 | G5:4 E5:2 G5:2 C6:4 B5:2 G5:2 | A5:6 F#5:2 D5:8 | F#5:4 D5:2 F#5:2 B5:4 A5:4 | G5:4 E5:8 r:4
      | E5:4 G5:4 C6:8 | F#5:4 A5:4 D6:8 | B5:4 D6:2 B5:2 G5:4 D5:4 | G5:4 B5:4 E5:8 | C6:4 A5:4 E5:4 A5:4 | F#5:4 A5:2 F#5:2 D5:4 F#5:4 | G5:3 F#5:3 E5:2 B4:4 E5:4 | E5:10 r:6` },
  skyline: { name: 'Skyline at night', bpm: 94, lead: ['horn', 'epiano'], harm: ['', ''], arp: 'epiano', bass: 'soft', pad: 1, drums: 'soft', ch: 'Am7 D7 Gmaj7 Em7 | Cmaj7 D7 Bm7 Em7',
    mel: `E5:6 C5:2 G5:4 E5:4 | F#5:6 E5:2 D5:4 A4:4 | B4:4 D5:4 F#5:4 D5:4 | G5:6 E5:2 B4:8 | E5:4 G5:4 B5:6 A5:2 | A5:4 F#5:4 C5:4 D5:4 | D5:4 F#5:4 A5:4 F#5:4 | G5:4 E5:4 B4:4 r:4` },
  /* the hometown tune: a warm, sleepy ocarina over plucked chords, then strings */
  home: { name: 'Hometown', bpm: 98, lead: ['oca', 'strings'], harm: ['', 'oca'], arp: 'pluck', bass: 'tri', sway: 1, pad: 1, drums: 'lull', ch: 'D Bm G A D F#m G A | G A F#m Bm Em A D D',
    mel: `F#5:2 A5:2 F#5:4 E5:2 D5:2 A4:4 | B4:2 D5:2 F#5:4 D5:8 | G5:2 F#5:2 D5:4 B4:4 D5:4 | E5:12 r:4 | F#5:2 A5:2 F#5:4 E5:2 D5:2 A4:4 | C#5:2 E5:2 A5:4 F#5:8 | G5:4 F#5:2 E5:2 D5:4 B4:4 | C#5:4 E5:4 A4:4 r:4
      | B5:6 A5:2 G5:4 D5:4 | C#6:6 B5:2 A5:4 E5:4 | A5:4 F#5:2 C#5:2 F#5:8 | D5:4 F#5:4 B5:8 | G5:4 F#5:2 E5:2 B4:4 E5:4 | A5:6 G5:2 E5:4 C#5:4 | D5:2 E5:2 F#5:4 A5:4 F#5:4 | D5:12 r:4` },
  /* Minuet in G by Christian Petzold, from the notebook for Anna Magdalena Bach, 1725. Long out of copyright. Three beats a bar. */
  minuet: { name: 'Minuet in G (Petzold, 1725)', bar: 12, bpm: 112, lead: ['violin', 'violin'], harm: ['', ''], arp: 'pluck', bass: 'soft', drums: '', ch: 'G G C G Am G D D G G C G Am G D7 G | G D Em A A Em A7 D G C G D D7 Am G G',
    mel: `D5:4 G4:2 A4:2 B4:2 C5:2 | D5:4 G4:4 G4:4 | E5:4 C5:2 D5:2 E5:2 F#5:2 | G5:4 G4:4 G4:4 | C5:4 D5:2 C5:2 B4:2 A4:2 | B4:4 C5:2 B4:2 A4:2 G4:2 | F#4:4 G4:2 A4:2 B4:2 G4:2 | A4:12
      | D5:4 G4:2 A4:2 B4:2 C5:2 | D5:4 G4:4 G4:4 | E5:4 C5:2 D5:2 E5:2 F#5:2 | G5:4 G4:4 G4:4 | C5:4 D5:2 C5:2 B4:2 A4:2 | B4:4 C5:2 B4:2 A4:2 G4:2 | A4:4 B4:2 A4:2 G4:2 F#4:2 | G4:12
      | B5:4 G5:2 A5:2 B5:2 G5:2 | A5:4 D5:2 E5:2 F#5:2 D5:2 | G5:4 E5:2 F#5:2 G5:2 D5:2 | C#5:4 B4:2 C#5:2 A4:4 | A4:2 B4:2 C#5:2 D5:2 E5:2 F#5:2 | G5:4 F#5:4 E5:4 | F#5:4 A4:4 C#5:4 | D5:12
      | D5:4 G4:2 F#4:2 G4:4 | E5:4 G4:2 F#4:2 G4:4 | D5:4 C5:4 B4:4 | A4:2 G4:2 F#4:2 G4:2 A4:4 | D4:2 E4:2 F#4:2 G4:2 A4:2 B4:2 | C5:4 B4:4 A4:4 | B4:2 D5:2 G4:4 F#4:4 | G4:12` },
  /* the same tune, remembered: for the ending */
  memory: { name: 'Hometown, remembered', like: 'home', bpm: 74, lead: ['epiano', 'flute'], harm: ['', ''], arp: 'epiano', bass: 'soft', pad: 1, drums: '' },
  /* brass and a marching snare */
  route: { name: 'The road east', bpm: 138, lead: ['horn', 'strings'], harm: ['horn', 'pulse25'], arp: 'pluck', bass: 'tri', walk: 1, pad: 1, drums: 'march', ch: 'C C Bb F Ab Bb C G | F G Em Am Dm G C G',
    mel: `G4:3 C5:3 E5:2 G5:6 E5:2 | C5:3 D5:3 E5:2 D5:4 C5:2 G4:2 | F5:3 D5:3 Bb4:2 F5:6 G5:2 | A5:4 G5:2 F5:2 C5:8 | Eb5:3 C5:3 Ab4:2 Eb5:4 F5:2 Eb5:2 | D5:3 F5:3 Bb5:2 A5:2 Bb5:2 F5:4 | G5:12 E5:2 F5:2 | G5:4 D5:4 G4:4 r:4
      | A5:6 G5:2 F5:4 C5:4 | B4:4 D5:4 G5:6 A5:2 | G5:6 F5:2 E5:4 B4:4 | C5:4 E5:4 A5:8 | F5:4 E5:2 D5:2 A5:4 F5:4 | G5:6 F5:2 D5:4 B4:4 | C5:3 E5:3 G5:2 C6:8 | B5:4 A5:2 G5:2 D5:4 r:4` },
  city: { name: 'Downtown', bpm: 124, lead: ['flute', 'horn'], harm: ['', 'flute'], arp: 'epiano', bass: 'tri', walk: 1, drums: 'light', ch: 'Dmaj7 Bm7 Em7 A7 F#m7 Bm7 Em7 A7 | G A F#m Bm Em A7 D A7',
    mel: `F#5:4 r:2 A5:2 F#5:2 E5:2 D5:4 | B4:2 D5:4 F#5:2 B4:8 | G4:2 B4:2 E5:4 D5:2 B4:2 G4:4 | A4:4 C#5:2 E5:6 r:4 | A5:4 F#5:2 C#5:2 E5:4 C#5:4 | D5:6 C#5:2 B4:4 F#5:4 | G5:4 E5:2 B4:2 D5:4 G5:4 | E5:10 r:2 A4:2 C#5:2
      | D5:6 B4:2 G5:8 | E5:6 C#5:2 A5:8 | F#5:4 A5:2 C#6:4 A5:2 F#5:4 | B5:6 A5:2 F#5:4 D5:4 | G5:4 F#5:2 E5:2 B4:4 G5:4 | A5:4 G5:2 E5:2 C#5:4 E5:4 | F#5:6 E5:2 D5:8 | A4:2 D5:2 F#5:2 A5:2 r:8` },
  town: { name: 'Campus', bpm: 104, lead: ['clarinet', 'flute'], harm: ['', 'clarinet'], arp: 'pluck', bass: 'tri', drums: 'soft', ch: 'Bb Gm Eb F Dm Gm Cm F | Eb F Dm Gm Cm F Bb Bb',
    mel: `D5:2 F5:4 D5:2 Bb4:4 F4:4 | G4:2 Bb4:4 D5:2 C5:4 Bb4:4 | G5:6 F5:2 Eb5:4 Bb4:4 | C5:10 r:2 C5:2 D5:2 | F5:6 D5:2 A4:4 D5:4 | Bb4:4 D5:2 G5:2 F5:4 D5:4 | Eb5:4 D5:2 C5:2 G4:4 Eb5:4 | C5:12 r:4
      | Bb5:6 G5:2 Eb5:8 | A5:6 F5:2 C5:8 | F5:4 A5:2 F5:2 D5:8 | G5:4 F5:2 D5:2 Bb4:8 | C5:4 Eb5:4 G5:4 F5:4 | Eb5:4 C5:4 A4:4 C5:4 | Bb4:4 D5:2 F5:2 Bb5:8 | Bb4:8 r:8` },
};
const PC = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }, pitch = s => { const m = /^([A-G])([#b]?)(\d)?$/.exec(s); return PC[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0) + (m[3] ? 12 * (+m[3] + 1) : 0); };
const chordOf = s => { const [a, over] = s.split('/'), m = /^([A-G][#b]?)(maj7|m7|m|7)?$/.exec(a), r = pitch(m[1]), q = { undefined: [0, 4, 7], m: [0, 3, 7], 7: [0, 4, 7, 10], m7: [0, 3, 7, 10], maj7: [0, 4, 7, 11] }[m[2]]; let b = (over ? pitch(over) : r) + 36; while (b > 47) b -= 12; while (b < 36) b += 12; return { root: b, five: b + (over ? 12 : 7), n: q.map(k => { let v = 60 + (r + k) % 12; if (v > 69) v -= 12; return v; }).sort((x, y) => x - y) }; };
for (const [id, s] of Object.entries(SCORE)) { if (s.like) { s.mel = SCORE[s.like].mel; s.ch = SCORE[s.like].ch; }
  s.c = s.ch.split(/[\s|]+/).filter(Boolean).map(chordOf); s.ev = new Map(); const bars = s.mel.split('|').map(b => b.trim()).filter(Boolean);
  bars.forEach((b, i) => { const Z = s.bar || 16; let at = i * Z; for (const n of b.split(/\s+/)) { const [p, l] = n.split(':'); if (p !== 'r') s.ev.set(at, [pitch(p), +l]); at += +l; } if (at !== i * Z + Z) console.error('bar', id, i + 1, at - i * Z); }); if (bars.length !== s.c.length) console.error('bars', id); s.len = bars.length * (s.bar || 16); }

/* ---------- the instruments of an old handheld ---------- */
const waveOf = {}, pulseWave = d => { if (!waveOf[d]) { const n = 24, re = new Float32Array(n), im = new Float32Array(n); for (let k = 1; k < n; k++) { re[k] = 2 / (k * Math.PI) * Math.sin(k * Math.PI * d); } waveOf[d] = AU.ctx.createPeriodicWave(re, im); } return waveOf[d]; };
const tone = (n, t, l, v, out, { wave, duty, cut = 6000, det = [0], up = .005, fade = .6, vib = 0, bright = 1, wet = 0 }) => { const x = AU.ctx, a = x.createGain(), f = x.createBiquadFilter(); f.type = 'lowpass'; f.frequency.setValueAtTime(cut * bright, t); if (bright !== 1) f.frequency.linearRampToValueAtTime(cut, t + .06); f.Q.value = .4;
  a.gain.setValueAtTime(0, t); a.gain.linearRampToValueAtTime(v, t + up); a.gain.setTargetAtTime(v * fade, t + up, .12); a.gain.setTargetAtTime(0, t + l, .025); for (const d of det) { const o = x.createOscillator(); if (duty) o.setPeriodicWave(pulseWave(duty)); else o.type = wave; o.frequency.value = hz(n); o.detune.value = d; if (vib && l > .25) { const q = x.createOscillator(), qg = x.createGain(); q.frequency.value = 5.6; qg.gain.setValueAtTime(0, t); qg.gain.setValueAtTime(0, t + .18); qg.gain.linearRampToValueAtTime(vib, t + .35); q.connect(qg); qg.connect(o.detune); q.start(t); q.stop(t + l + .2); } o.connect(f); o.start(t); o.stop(t + l + .2); } f.connect(a); a.connect(out); if (wet) a.connect(AU.room); };
Object.assign(PLAY, {
  pulse: (n, t, l, v = .11, o = AU.music) => tone(n, t, l * .9, v, o, { duty: .5, cut: 4200, vib: 9, fade: .7, wet: 1 }), pulse25: (n, t, l, v = .05, o = AU.music) => tone(n, t, l * .85, v, o, { duty: .25, cut: 3600, fade: .5, wet: 1 }),
  tri: (n, t, l, v = .16, o = AU.music) => tone(n, t, l * .9, v, o, { wave: 'triangle', cut: 1800, fade: .8 }), soft: (n, t, l, v = .2, o = AU.music) => tone(n, t, l, v, o, { wave: 'sine', cut: 900, fade: .6, up: .02 }),
  horn: (n, t, l, v = .115, o = AU.music) => tone(n, t, l * .9, v, o, { wave: 'sawtooth', cut: 2100, bright: .35, det: [-5, 5], up: .022, fade: .75, vib: 11, wet: 1 }), strings: (n, t, l, v = .085, o = AU.music) => tone(n, t, l, v, o, { wave: 'sawtooth', cut: 2400, det: [-9, 0, 9], up: .05, fade: .9, vib: 8, wet: 1 }), pad: (n, t, l, v = .014, o = AU.music) => tone(n, t, l, v, o, { wave: 'sawtooth', cut: 1300, det: [-8, 8], up: .12, fade: .9, wet: 1 }),
  oca: (n, t, l, v = .17, o = AU.music) => { AU.fm(hz(n), t, Math.max(.16, l * .96), { ratio: 2, index: .12, fall: .6, vol: v, up: .045, hold: 1, vib: .005 }, o, 1); },
  pluck: (n, t, l, v = .1, o = AU.music) => AU.fm(hz(n), t, .24, { ratio: 2, index: .7, fall: .05, vol: v }, o, 1),
});
const DRUM = { k: (t, v = .2) => { const x = AU.ctx, o = x.createOscillator(), a = x.createGain(); o.frequency.setValueAtTime(130, t); o.frequency.exponentialRampToValueAtTime(48, t + .08); a.gain.setValueAtTime(v, t); a.gain.exponentialRampToValueAtTime(.001, t + .13); o.connect(a); a.connect(AU.music); o.start(t); o.stop(t + .15); }, s: (t, v = .13) => { AU.hiss(t, .12, v, 1600, AU.music); AU.fm(190, t, .07, { ratio: 1.5, index: 1, fall: .03, vol: v * .7 }, AU.music); }, g: t => AU.hiss(t, .05, .045, 2400, AU.music), h: t => AU.hiss(t, .03, .03, 8000, AU.music), c: t => AU.hiss(t, .7, .07, 5000, AU.music) };
const BEAT = { lull: ['....h.......h...', '....h.......h.h.'], march: ['k..gs.ggk.k.s.gg', 'k..gs.ggk.gss.ss'], light: ['k.h.s.h.k.hks.h.', 'k.h.s.h.k.hks.hg'], soft: ['k...h...g...h...', 'k...h...g...h.h.'], drive: ['k.h.s.hkk.h.s.h.', 'k.h.s.hkk.s.s.ss'] };
/* one sixteenth of a song */
AU.sixteenth = (s, step, t, len) => { const Z = s.bar || 16, i = step % s.len, b = i % Z, bar = Math.floor(i / Z), half = Math.floor(bar * s.lead.length / s.c.length), ch = s.c[bar], e = s.ev.get(i), nx = s.c[(bar + 1) % s.c.length];
  if (e) { const [n, l] = e; PLAY[s.lead[half]](n, t, l * len); if (s.harm[half]) { let h = n - 3; const set = ch.n.map(q => q % 12); while (!set.includes(h % 12)) h--; PLAY[s.harm[half]](h, t, l * len, { strings: .045, horn: .06, pulse25: .036, flute: .07, clarinet: .08, oca: .075 }[s.harm[half]]); } }
  if (Z === 12) { if (b === 0) PLAY[s.bass](ch.root + 12, t, len * 5); if (b === 4 || b === 8) ch.n.slice(0, 3).forEach(n => PLAY[s.arp](n, t, len * 3, .045)); return; } /* a waltz-like left hand */
  /* the accompaniment: a small broken chord */
  if (s.fast ? b % 2 === 0 : b % 2 === 0) { const k = b / 2, up = [0, 1, 2, 1, 0, 2, 1, 2][k], n = ch.n[Math.min(up, ch.n.length - 1)] - (s.arp === 'pulse25' && !s.fast ? 0 : 0); PLAY[s.arp](n, t, len * (s.arp === 'epiano' ? 3 : 1.7), { pulse25: .026, pluck: .07, epiano: .045 }[s.arp]); }
  if (s.pad && b === 0) ch.n.forEach(n => PLAY.pad(n, t, len * 15.5));
  if (s.drive) { if (b % 2 === 0) PLAY[s.bass](b % 4 === 2 ? ch.root + 12 : ch.root, t, len * 1.8, .13); } else if (s.sway) { if (b % 8 === 0) PLAY[s.bass](b ? ch.five : ch.root + (ch.root < 43 ? 12 : 0), t, len * 4.5); if (b % 8 === 6) PLAY[s.bass](b === 6 ? ch.root + (ch.root < 43 ? 12 : 0) : ch.five, t, len * 1.6, .09); } else if (s.walk) { if (b === 0) PLAY[s.bass](ch.root, t, len * 3); if (b === 3) PLAY[s.bass](ch.root, t, len * 2, .11); if (b === 6) PLAY[s.bass](ch.root + 12, t, len * 2, .13); if (b === 8) PLAY[s.bass](ch.five, t, len * 3); if (b === 12) PLAY[s.bass](ch.root + 12, t, len * 2, .13); if (b === 14) PLAY[s.bass](nx.root + (nx.root > ch.root ? -2 : 2), t, len * 1.8, .11); } else { if (b === 0) PLAY[s.bass](ch.root + 12, t, len * 7); if (b === 8) PLAY[s.bass](ch.five + 12 > 60 ? ch.five : ch.five + 12, t, len * 7, .12); }
  if (s.drums) { const p = BEAT[s.drums][bar % 4 === 3 ? 1 : 0][b]; if (p !== '.') DRUM[p](t); if (s.drums !== 'soft' && s.drums !== 'lull' && i % 128 === 0) DRUM.c(t); } };
