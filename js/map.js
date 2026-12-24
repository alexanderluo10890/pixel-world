/* map.js: the world, one letter per tile. T tree, . grass, , flowers, " tall grass, # path, = pavement, _ sand, ~ water, ? not drawn yet, L ledge */
const MW = 166, MH = 36, M = Array.from({ length: MH }, () => Array(MW).fill('T'));
const area = (x, y, w, h, c) => { for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) if (M[j] && M[j][i]) M[j][i] = c; };
/* one main road, west to east, in the order it happened. The bridge is the ocean, simplified. */
const D = 40, REG = [['wuhan', 'Wuhan', '', 32, 8, 53, 29], ['sea2', 'Ocean', '', 54, 8, 57, 29], ['home', 'Montréal', '', 58, 8, 71, 29], ['r1', 'Montréal', '', 72, 10, 73, 19], ['mcgill', 'McGill', '', 74, 8, 93, 29], ['r2', 'The job hunt', '', 94, 10, 99, 19], ['work', 'Downtown', '', 100, 8, 131, 19], ['work', 'Downtown', '', 100, 20, 121, 29], ['port', 'Old Port', '', 122, 12, 138, 24], ['r4', 'What’s next', '', 139, 10, 143, 24]];
/* the timeline that slides in when you cross into a town */
const LIFE = [['wuhan', '2009', 'Wuhan', 'Wuhan', 'Growing up with my grandparents'], ['home', '2012', 'Home', 'Montréal', 'Back home, new languages'], ['mcgill', '2023', 'McGill', 'McGill', 'University starts'], ['work', '2024', 'Work', 'Downtown', 'Six internships, all around here'], ['port', '2026', 'Now', 'Old Port', 'Everything so far, in one sunset'], ['r4', '2027', 'Next', 'What’s next', 'An exchange at Zhejiang University, then graduation']];
const region = (x, y) => { const r = REG.find(r => x >= r[3] && x <= r[5] && y >= r[4] && y <= r[6]); return r ? r[0] : ''; };
for (const [id, , , a, b, c, d] of REG) area(a, b, c - a + 1, d - b + 1, '.');
/* everything from Montréal, 2012 onward sits D tiles further east */
const later = (x, y, w, h, c) => area(x + D, y, w, h, c);
/* Wuhan and the ocean sit WEST tiles from the edge of the map */
const WEST = 12, early = (x, y, w, h, c) => area(x + WEST, y, w, h, c);
/* paths, water and bridges */
early(42, 8, 4, 22, '~'); early(20, 14, 106, 2, '#'); early(42, 14, 4, 2, '|'); early(20, 14, 22, 2, ':'); early(30, 16, 2, 11, ':'); early(22, 26, 18, 1, ':');
/* the yard between the buildings in Wuhan: paving, a soft playground, and trees to hide behind */
early(21, 16, 20, 1, ':'); early(24, 18, 5, 4, '%'); early(33, 18, 7, 3, ':'); early(22, 24, 6, 2, ':');
early(14, 11, 6, 12, '.'); early(33, 21, 3, 1, ','); early(28, 23, 2, 1, ','); for (const [x, y] of [[40, 22], [28, 28], [34, 28]]) early(x, y, 2, 2, 'T'); for (const [x, y] of [[20, 8], [40, 8], [20, 28], [40, 28], [30, 8]]) early(x, y, 2, 2, 'T');
area(64, 16, 2, 10, '#'); area(59, 26, 12, 1, '#'); later(43, 16, 2, 11, '#'); later(36, 26, 16, 1, '#'); later(60, 14, 32, 4, '='); later(67, 18, 2, 8, '='); later(60, 26, 22, 2, '=');
/* a few trees inside the towns, two by two */
for (const [x, y] of [[18, 28], [22, 28], [26, 28], [30, 28], [34, 8], [36, 8], [52, 8], [50, 10], [34, 18], [34, 28], [42, 28], [52, 28], [80, 8], [80, 18], [60, 28], [80, 28], [80, 8]]) later(x, y, 2, 2, 'T');
/* tall grass, flowers, ledges */
later(54, 11, 5, 3, '"'); later(55, 16, 5, 3, '"'); 
later(37, 18, 3, 1, ','); later(46, 20, 3, 1, ','); later(36, 11, 2, 2, ','); later(51, 12, 2, 1, ','); later(61, 19, 4, 1, ','); later(76, 19, 4, 1, ','); later(83, 11, 1, 2, ','); later(93, 12, 2, 1, ',');
/* the Old Port: a stone quay south of Mila, with the river going past. And the part of the map that isn't finished */
later(92, 14, 4, 6, ':'); later(82, 20, 17, 5, ':'); later(82, 25, 17, 11, '~'); later(92, 8, 4, 6, '.'); later(94, 8, 2, 6, 'T'); later(96, 8, 2, 12, 'T'); later(98, 8, 6, 12, '?'); later(99, 20, 5, 16, '?');
later(66, 30, 8, 6, '.');
/* what stands on it */
const OBJS = [], SOLID = new Set(), DOORS = new Map(), LOOKS = new Map(), key = (x, y) => x + ',' + y;
const POS = { music: [18, 13, 6], eco: [26, 13, 6], chess: [18, 25, 5], cadets: [26, 25, 6], mcgill: [38, 13, 12], lab: [35, 25, 6], robotics: [47, 25, 6], haivision: [60, 13, 6], valsoft: [67, 13, 6], intact: [74, 13, 6], broccolini: [61, 25, 6], sap: [69, 25, 6], mila: [82, 13, 9], flatA: [33, 13, 5], gran: [40, 13, 5], flatB: [47, 13, 5], wschool: [44, 25, 9] };
for (const id in POS) if (!['flatA', 'gran', 'flatB', 'wschool'].includes(id)) POS[id][0] += D;
const doorTile = id => { const [x, y, w] = POS[id]; return [x + Math.floor((w - 1) / 2), y + 1]; };
const NOTES = { flatA: ['Apartment', ['Somebody is practising piano. Somebody else is asking them to stop.']], flatB: ['Apartment', ['Smells like dinner. Every floor smells like a different one.']], wschool: ['Triangle Lake', ['My elementary school in Wuhan.', 'You line up, you sing, you line up again.']] };
const place = (img, tx, ty, w, look, o = {}) => { OBJS.push({ img, x: tx * 16 + w * 8 - img.width / 2, y: (ty + 1) * 16, ...o }); for (let i = 0; i < w; i++) { SOLID.add(key(tx + i, ty)); if (look) LOOKS.set(key(tx + i, ty), look); } };
const raise = () => {
  for (const [id, [x, y, w]] of Object.entries(POS)) { const img = noted(BLD[id]), h = Math.round((img.height - 28) / 16); OBJS.push({ img, x: x * 16 - 4, y: (y + 1) * 16 + 1 }); for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if (j < h - 1) SOLID.add(key(x + i, y - j)); const [a] = doorTile(id); for (const i of w % 2 ? [a] : [a, a + 1]) { if (NOTES[id]) LOOKS.set(key(i, y), { label: NOTES[id][0], say: NOTES[id][1] }); else DOORS.set(key(i, y), id); } }
  const put = (img, x, ...a) => place(img, x + D, ...a);
  const S = (x, y, t, say) => put(OBJ.sign, x, y, 1, { label: t, say });
  S(26, 16, 'Sign', ['Montréal. Home.', 'East: everything else.']); S(35, 16, 'Sign', ['McGill campus.', 'Through the gates: Project lab and Robotics.']); S(54, 13, 'Sign', ['Next stop: downtown.', 'Five doors, five internships.']); S(92, 13, 'Sign', ['Follow the road down to the Old Port.', 'Big wheel, river, best sunset in the city.']); S(97, 20, 'Sign', ['Under construction.', 'Expected completion: December 2027.']);
  put(OBJ.bench, 21, 19, 2, { label: 'Bench', say: ['I sat here a lot in 2012, listening to people.', 'I understood the dogs. That was it.'] }); put(OBJ.swing, 18, 19, 2, { label: 'Swings', say: ['Parc de la Confédération. The left swing is the good one.'] }); put(OBJ.stone, 27, 19, 2, { label: 'Chess table', play: 'chess' }); put(OBJ.bench, 30, 19, 2, { label: 'Bench', say: ['A bench. My parents’ favourite part of the park.'] });
  /* the McGill campus */
  OBJS.push({ img: OBJ.gates, x: 81 * 16 - 1, y: 19 * 16 }); for (const x of [81, 82, 85, 86]) { SOLID.add(key(x, 18)); LOOKS.set(key(x, 18), { label: 'Roddick Gates', say: ['The Roddick Gates. The front door of McGill, since 1925.', 'There’s a clock, so you know exactly how late you are.'] }); }
  put(OBJ.tails(), 36, 17, 3, { label: 'Beaver tail hut', say: ['A beaver tail. No beavers were involved.', 'Fried dough, cinnamon and sugar. Best eaten outside at minus fifteen.'] });
  put(OBJ.hotdog(), 45, 20, 3, { label: 'Hot dog stand', say: ['The McGill hot dog stand. There’s always a line, and nobody minds.', 'When it comes back in spring, winter is officially over. Forget the groundhog.'] }); for (const x of [39, 47]) put(OBJ.banner, x, 17, 1);
  /* somewhere to get a bike in every town. The first one was just left on the street. */
  for (const [x, y] of [[37, 17], [70, 17], [88, 17], [102, 17], [125, 17]]) place(x < 54 ? OBJ.freebike() : OBJ.dock, x, y, 2, { label: x < 54 ? 'Old bike' : 'Bikes', bike: 1 });
  put(OBJ.fountain, 38, 20, 3, { label: 'Fountain', say: ['Students throw in coins before finals.', 'The fountain accepts no responsibility.'] }); put(OBJ.bench, 45, 24, 2, { label: 'Bench', say: ['Somebody left their notes. Every page says “why”.'] }); put(OBJ.cart, 73, 16, 2, { label: 'Bagel cart', say: ['A bagel cart. In Montréal, this is a balanced breakfast.'] });
  place(BLD.noodles(), 35, 25, 4, { label: 'Noodle stall', say: ['Hot dry noodles, with sesame paste, for breakfast.', 'I still think about them. It’s a problem.'] }); place(OBJ.slide, 36, 20, 2, { label: 'Slide', say: ['My territory, 2009 to 2012.'] }); place(OBJ.swing, 39, 20, 2, { label: 'Swings', say: ['We counted out loud. One hundred each, then you had to get off.', 'Everybody counted very slowly for themselves.'] });
  place(OBJ.pingpong, 46, 19, 2, { label: 'Ping-pong table', say: ['A concrete ping-pong table. The net is a row of bricks.', 'The grandpas here are undefeated. All of them. Somehow.'] }); place(OBJ.bench, 49, 19, 2, { label: 'Bench', say: ['The grandmas’ bench. They see everything.', 'They already told your grandma.'] }); place(OBJ.lamp, 44, 17, 1); place(OBJ.lamp, 35, 17, 1);
  place(OBJ.sign, 53, 13, 1, { label: 'Sign', say: ['Pacific Ocean. (Simplified.)', 'Actual crossing time: 14 hours, one stopover, two movies.'] });
  for (const [x, y] of [[66, 17], [80, 16], [68, 28], [92, 16]]) put(OBJ.lamp, x, y, 1); for (const [x, y] of [[62, 28], [63, 28], [78, 16]]) put(OBJ.cone, x, y, 1, { label: 'Traffic cone', say: ['A cone. It was here before the road.'] });
  for (const [x, y] of [[76, 25], [77, 25], [79, 25], [80, 25], [76, 24], [80, 24], [76, 23], [80, 23], [77, 22], [78, 22], [79, 22]]) put(OBJ.fence, x, y, 1); later(77, 23, 3, 2, '.'); put(OBJ.sign, 78, 24, 1, { label: 'This lot is free', panel: 'next' }); DOORS.set(key(78 + D, 25), 'next');
  put(tripod(), 52, 19, 1, { label: 'Get in the photo', photo: 1 }); put(snowman(), 54, 17, 1, { label: 'Snowman', say: ['He’s in every photo, and he hasn’t blinked once.', 'He got in with a better GPA than most of us.'] }); homeTown();
  /* the Old Port */
  const see = img => { img.fade = 1; return img; }; put(see(bigwheel()), 88, 22, 4, { label: 'Watch the sunset at the Old Port', end: 1 }); for (let y = 20; y < 22; y++) for (let x = 88; x < 92; x++) SOLID.add(key(x + D, y));
  put(see(portclock()), 83, 22, 2, { label: 'Clock tower', say: ['The clock tower at the Old Port.', 'It has watched every ship come in since 1922.'] }); put(OBJ.sign, 86, 21, 1, { label: 'Sign', say: ['Old Port of Montréal.', 'Best sunset in the city. Bring everybody.'] });
  put(OBJ.bench, 93, 22, 2, { label: 'Bench', say: ['The best seat in Montréal.', 'You can see the river, the city, and somebody’s poutine.'] }); OBJS.push({ img: riverboat(), x: (88 + D) * 16, y: 29 * 16 + 4 }); for (const x of [84, 87, 90, 93]) OBJS.push({ img: bollard(), x: (x + D) * 16 + 4, y: 25 * 16 + 2 });
  for (let y = 0; y < MH; y += 2) for (let x = 0; x < MW; x += 2) if ([[0, 0], [1, 0], [0, 1], [1, 1]].every(([a, b]) => M[y + b][x + a] === 'T')) { const n = hash(x, y), k = x > 15 && x < 58 ? (n > .5 ? 2 : n > .24 ? 1 : 0) : x > 29 + D && x < 58 + D ? (n > .75 ? 3 : n > .5 ? 4 : 0) : x > 97 + D ? -1 : n > .6 ? 1 : 0; if (k >= 0) OBJS.push({ img: treePic[k], x: x * 16 - 1, y: y * 16 + 32, tree: 1 }); else area(x, y, 2, 2, '?'); }
  for (let y = 0; y < MH; y++) for (let x = 96 + D; x < MW; x++) if (M[y][x] === '?' && !region(x, y)) SOLID.add(key(x, y));
  /* the next chapter: Zhejiang University, still only a pencil sketch. The road stops at the fence. */
  OBJS.push({ img: zju(), x: 145 * 16, y: 24 * 16, flat: 1 }); for (let y = 10; y < 25; y++) { SOLID.add(key(143, y)); LOOKS.set(key(143, y), { label: 'Next chapter', say: ['Zhejiang University, Hangzhou. My exchange.', 'This part of the map isn’t coloured in yet.', 'Locked. Come back next chapter.', 'For now, the sunset is better back at the wheel.'] }); } for (let y = 11; y < 25; y += 2) OBJS.push({ img: OBJ.barrier2, x: 143 * 16 - 1, y: (y + 1) * 16 });
  OBJS.push({ img: noted(rbc), x: 106 * 16 - 4, y: 36 * 16 + 1 }); for (let x = 106; x < 114; x++) { SOLID.add(key(x, 30)); LOOKS.set(key(x, 30), { label: 'The tower across the street', say: ['Place Ville Marie, right in front of our office. The RBC tower.', 'At night, a light goes around on top. You can see it from everywhere.'] }); }
  OBJS.sort((a, b) => a.y - b.y);
};
const ground = () => canvas(MW * 16, MH * 16, g => {
  for (let y = 0; y < MH; y++) for (let x = 0; x < MW; x++) { const c = M[y][x], r = region(x, y); (TILE[c === 'T' ? '.' : c === 'L' ? '.' : c])(g, x * 16, y * 16, x, y); if (c === 'L') { const X = x * 16, Y = y * 16; R(g, X, Y + 6, 16, 3, '#c8ec9c'); R(g, X, Y + 9, 16, 5, '#b98a5c'); R(g, X, Y + 13, 16, 1, INK); for (let i = 0; i < 4; i++) R(g, X + i * 4 + 1, Y + 9, 1, 4, '#8a5a34'); } }
  /* soft edges where two kinds of ground meet */
  const kind = (x, y) => { const c = (M[y] || [])[x]; return 'T.,"L'.includes(c || 'T') ? 'g' : c; };
  for (let y = 1; y < MH - 1; y++) for (let x = 1; x < MW - 1; x++) { const c = kind(x, y); if (c === 'g' || c === '?') continue; const X = x * 16, Y = y * 16, edge = c === '~' ? '#f8fbff' : c === '=' ? '#a8a8bc' : c === '#' ? '#c8a868' : c === ':' ? '#a89c94' : c === '%' ? '#a84838' : '#d8c486'; for (const [a, b, p, q, w, h] of [[0, -1, 0, 0, 16, 2], [0, 1, 0, 14, 16, 2], [-1, 0, 0, 0, 2, 16], [1, 0, 14, 0, 2, 16]]) if (kind(x + a, y + b) !== c && kind(x + a, y + b) !== '=') R(g, X + p, Y + q, w, h, edge); if ('#_:%'.includes(c)) for (const [a, b, p, q] of [[-1, -1, 0, 0], [1, -1, 13, 0], [-1, 1, 0, 13], [1, 1, 13, 13]]) if (kind(x + a, y) === 'g' && kind(x, y + b) === 'g') R(g, X + p, Y + q, 3, 3, C0.g1); }
  for (let x = 60 + D; x < 82 + D; x += 1) for (const y of [15]) { R(g, x * 16, y * 16 + 14, 9, 2, '#fff3c0'); }
  petals(g); snowGround(g);
});
