/* mywork.js: the front page choices, and "My work": the short way through this site for a recruiter.
   One list, one page per job, a Back button that is always in the same place. */
const yearsOf = s => s.replace(/\b(January|February|August|September|October|November|December)\b/g, m => m.slice(0, m[0] === 'S' ? 4 : 3));
/* everything on the list, in groups. what: the one line shown in the list. */
const WORK = (() => {
  const job = (id, what) => { const p = byId(id); return { id, name: p.title, role: p.role, dates: p.dates, what, big: p.big, did: p.ship, tags: p.tags || p.projects[0].tags, more: p.projects, color: BC[id], place: p }; };
  const made = (at, i, what) => { const p = byId(at).projects[i]; return { id: p.name, name: p.name, role: p.line, dates: '', what, big: p.big, did: p.facts, tags: p.tags, url: p.url, color: BC[at] || '#4a9a88', project: 1 }; };
  return [['Internships', [job('mila', 'Testing how well language models work in languages with little data.'), job('sap', 'Python APIs behind SAP Joule, an AI assistant, and automated tests.'), job('broccolini', 'The backend of an AI search assistant for employees.'), job('intact', 'APIs and features for insurance teams, over three terms.'), job('valsoft', 'A reporting platform used by more than 100 people.'), job('haivision', 'Automated tests for video streaming apps.')]],
    ['Leadership', [job('robotics', 'Led four developers on the software for a Mars rover.')]],
    ['Projects', [made('lab', 0, 'Fraud detection that explains every alert. First of 60 teams at MPC Hacks.'), made('lab', 1, 'An AI agent that turns a request into steps, then does them.'), made('mila', 0, 'Tests language models on 17 to 26 languages per task.')]]];
})();
const WORKS = WORK.flatMap(w => w[1]);
/* atWork: null when closed, -1 on the list, or the number of the job being read. listAt: how far down the list was. */
let atWork = null, listAt = 0;
const workView = (n, ...kids) => { menu(false); stopGame(); stopGame = () => {}; sel = null; atWork = n; $('panel').className = 'wide'; $('body').className = 'work'; $('body').replaceChildren(...kids); $('b-back').hidden = n < 0; try { if (!(history.state && history.state.work)) history.pushState({ work: 1 }, ''); } catch (e) { /* fine without it */ } show(); };
const workPage = (from = -1) => {
  if (atWork === null) listAt = 0; AU.play(from < 0 ? 'open' : 'tap');
  workView(-1, el('h2', { textContent: 'My work' }), el('p', { className: 'intro', textContent: 'Six internships and three projects, newest first. Click any of them to read more.' }),
    ...WORK.flatMap(([title, list]) => [el('h3', { textContent: title }), el('div', { className: 'works' }, ...list.map(w => { const b = el('button', { onclick: () => workItem(WORKS.indexOf(w)) }, el('b', { textContent: w.name }), el('small', { textContent: w.project ? '' : yearsOf(w.dates) }), ...(w.project ? [] : [el('em', { textContent: w.role })]), el('span', { textContent: w.what }), el('i', { textContent: 'Read more', ariaHidden: 'true' })); b.style.borderLeftColor = w.color; b.dataset.n = WORKS.indexOf(w); return b; }))]),
    el('h3', { textContent: 'Get in touch' }), el('p', { textContent: 'I graduate in December 2027. Open to internships before then, and full-time work after.' }), ...hello());
  $('body').scrollTop = listAt; const b = from >= 0 && document.querySelector(`.works [data-n="${from}"]`); if (b) b.focus({ preventScroll: true });
};
const workItem = n => {
  if (atWork === -1) listAt = $('body').scrollTop; AU.play('tap'); const w = WORKS[n], to = (i, word) => { const o = WORKS[i]; return o ? el('button', { className: word === 'Next' ? 'fwd' : '', onclick: () => workItem(i) }, el('small', { textContent: word }), el('b', { textContent: o.name })) : el('span'); };
  const head = el('div', { className: 'head' }, el('h2', { textContent: w.name }), el('p', { className: 'role', textContent: w.role }), ...(w.dates ? [el('p', { className: 'dates', textContent: w.dates })] : [])); head.style.borderLeftColor = w.color;
  workView(n, head, ...(w.place && w.place.facts ? [el('p', { textContent: w.place.facts[0] })] : []), ...(w.big ? bigs(w.big) : []), el('h3', { textContent: w.project ? 'What it does' : 'What I did' }), ul(w.did), el('h3', { textContent: 'Tools' }), tags(w.tags),
    ...(w.more || []).flatMap(p => { const i = WORKS.findIndex(o => o.id === p.name); return [el('h3', { textContent: 'Related project' }), el('p', { textContent: p.line }), el('div', { className: 'row' }, el('button', { textContent: 'Read about ' + p.name, onclick: () => workItem(i) }))]; }),
    ...(w.url ? [el('div', { className: 'row' }, el('a', { className: 'btn', href: w.url, target: '_blank', rel: 'noopener', textContent: 'See the code on GitHub' }))] : []),
    ...(w.place ? [el('p', { className: 'walkin' }, 'Curious? This place is also a building in the game. ', el('button', { className: 'link', textContent: 'Walk in', onclick: () => walkIn(w.place.id) }))] : []),
    el('nav', { className: 'turn', ariaLabel: 'Other work' }, to(n - 1, 'Previous'), to(n + 1, 'Next')));
};
/* one step back: from a job to the list, from the list to where you were */
const workBack = () => { if (atWork >= 0) workPage(atWork); else shut(); };
const walkIn = id => { atWork = null; $('panel').hidden = true; if (mode !== 'free') { save.ch = 3; mark('s:0'); mark('s:w'); begin(); } visit(id); };
$('b-back').onclick = workBack;
/* the browser's own Back button does the same thing */
addEventListener('popstate', () => { if (atWork === null || $('panel').hidden) return; workBack(); });
/* the three ways in */
$('p-work').onclick = () => { AU.wake(); $('power').hidden = true; workPage(); };
const pictures = () => { const put = (id, f) => { const c = canvas(30, 30, f); c.className = 'way'; $(id).prepend(c); }; put('p-start', g => { g.drawImage(human(AGE.kid, 'r', 1), 5, 0); }); put('p-work', g => { BX(g, 10, 4, 10, 6, '#8a5a3c'); R(g, 12, 6, 6, 4, '#fff8e3'); BX(g, 2, 9, 26, 18, '#c8794a'); R(g, 3, 10, 24, 2, '#e8a070'); R(g, 3, 17, 24, 1, LINE); BX(g, 12, 15, 6, 6, '#ffc93c'); }); put('p-cv', g => { BX(g, 5, 1, 20, 27, '#ffffff'); R(g, 8, 4, 6, 6, '#3f86d0'); R(g, 16, 5, 6, 1, LINE); R(g, 16, 8, 5, 1, '#8890a8'); for (let i = 0; i < 5; i++) R(g, 8, 13 + i * 3, i % 2 ? 10 : 14, 1, '#8890a8'); }); };
pictures();
