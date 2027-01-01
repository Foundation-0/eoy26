const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const TOPIC = { ai: 'AI memory and reasoning', fast: 'AI speed and size', quant: 'Quantum computing', matter: 'Matter and energy', nets: 'Networks and patterns', num: 'Numbers', arith: 'Fast arithmetic', shape: 'Shapes and packing', code: 'Codes and signals', chips: 'Chips and hardware', eng: 'Engineering', space: 'Space, time and chaos', trust: 'Tools for proof' };
const T0 = Date.parse('2026-12-25T06:00:00Z'), T1 = Date.parse(document.documentElement.dataset.through), HOUR = 36e5;
const ct = (at, o) => new Date(at).toLocaleString('en-GB', { timeZone: 'America/Chicago', ...o });
const when = at => ct(at, { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' });
// Highlights first: the breakthroughs below the opening, in its own order, then these.
const FIRST = ['math0-625', ...$$('.board li > a').map(a => a.hash.slice(1)), 'kernels-102', 'kernels-100', 'kernels-95', 'math0-349', 'math0-478', 'math0-390', 'math0-450', 'math0-486', 'math0-440', 'physics0-34', 'weft-loom-95', 'kernels-101', 'math0-381', 'math0-352', 'math0-449', 'math0-472', 'quotient-lp-bounds-51', 'physics0-36', 'math0-461', 'silic0n-19', 'silic0n-21', 'works-49', 'continuum-102', 'math0-505', 'math0-506', 'kernels-111', 'math0-529', 'math0-531', 'm1-4', 'kernels-97', 'math0-498', 'physics0-39', 'math0-386', 'math0-376'];
let E = [], ABOUT = {}, byId = {};

// explorable pictures already on the page
const live = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { live.unobserve(e.target); const d = e.target.dataset; mount(e.target, d.viz, d.p ? JSON.parse(d.p) : {}); } }), { rootMargin: '500px' });
$$('[data-viz]').forEach(e => { e.style.minHeight = '320px'; live.observe(e); });

// the warp field runs only while a window onto it is open
let simSpeed = .5, heroSpeed = .06; const open = new Map();
const steer = () => { if (Warp.still) return; let best = null, area = 0; open.forEach((r, e) => { if (r > area) { area = r; best = e; } }); Warp.live = !!best; if (best) Warp.target = best.classList.contains('hero') ? heroSpeed : best.dataset.speed === 'live' ? simSpeed : +best.dataset.speed; };
const watch = new IntersectionObserver(es => { es.forEach(e => e.isIntersecting ? open.set(e.target, e.intersectionRect.height) : open.delete(e.target)); steer(); }, { threshold: [0, .15, .3, .5, .7, .9] });
$$('[data-warp]').forEach(e => watch.observe(e));

Promise.all(['data/entries.json', 'data/primers.json'].map(u => fetch(u).then(r => r.json()))).then(([e, a]) => { E = e; ABOUT = a; E.forEach(x => { byId[x.id] = x; x.time = Date.parse(x.at); }); hero(); chains(); volume(); moves(); map(); filters(); route(); simulate(); })
  .catch(() => { $('#found').textContent = 'The list of results could not be loaded. Please reload the page.'; });

// ---------- hero: the week as a throttle ----------
function hero() {
  const wk = E.filter(x => !x.old).sort((a, b) => a.time - b.time), W = 1000, bin = 1.5 * HOUR, stack = {}, tape = $('#tape'), slider = $('#time');
  const X = t => (t - T0) / (T1 - T0) * W;
  tape.setAttribute('viewBox', `0 0 ${W} 74`);
  tape.innerHTML = `<line x1="0" x2="${W}" y1="73" y2="73" stroke="var(--rule)" vector-effect="non-scaling-stroke"/>` + wk.map(x => { const b = Math.floor((x.time - T0) / bin), h = stack[b] = (stack[b] || 0) + 1; return `<rect x="${f1(X(T0 + b * bin) + 1)}" y="${f1(71 - h * 3.4)}" width="9" height="2.6"/>`; }).join('') + `<line id="head" x1="0" x2="0" y1="-4" y2="74" stroke="#fff" stroke-width="2" vector-effect="non-scaling-stroke"/>`;
  const bars = [...tape.querySelectorAll('rect')], head = $('#head');
  const show = f => {
    const t = T0 + f * (T1 - T0); let n = 0, near = 0;
    wk.forEach((x, i) => { const past = x.time <= t; if (past) n++; if (Math.abs(x.time - t) < 3 * HOUR) near++; bars[i].setAttribute('fill', past ? x.new ? '#ffffff' : 'var(--cool)' : '#33405c'); });
    head.setAttribute('x1', f * W); head.setAttribute('x2', f * W);
    $('#count').textContent = f >= .999 ? E.length : n; $('#when').textContent = ct(t, { weekday: 'long', day: 'numeric', month: 'long' });
    slider.setAttribute('aria-valuetext', `${n} results by ${when(t)}`);
    heroSpeed = f >= .999 ? .62 : Math.min(1, .05 + near / 26); steer();
  };
  let play = 0, t0 = 0;
  const run = now => { if (!play) return; const f = Math.min(1, (now - t0) / 9000); slider.value = f * 1000; show(f); if (f < 1) requestAnimationFrame(run); else stop(); };
  const stop = () => { play = 0; $('#play').textContent = 'Replay the week'; };
  const go = () => { play = 1; t0 = performance.now(); $('#play').textContent = 'Stop'; requestAnimationFrame(run); };
  $('#play').onclick = () => play ? stop() : go();
  slider.oninput = () => { stop(); show(slider.value / 1000); };
  if (Warp.still) { slider.value = 1000; show(1); } else { show(0); setTimeout(go, 900); }
  if (!Warp.still) fly();
}
function fly() {
  const box = $('#fly'), small = innerWidth < 860, N = small ? 6 : 13, pool = range(N).map(i => { const a = document.createElement('a'); a.tabIndex = -1; box.append(a); return { a, z: 1 - i / N }; });
  // angles stay in the open sky, away from the headline at the lower left
  const next = o => { const x = E[Math.floor(Math.random() * E.length)]; o.a.textContent = x.t; o.a.href = '#' + x.id; o.t = -Math.PI * (small ? .15 + .7 * Math.random() : .02 + .84 * Math.random()); o.r = .1 + Math.random() * .12; o.w = o.a.offsetWidth; };
  pool.forEach(next); let last = 0;
  const step = t => {
    requestAnimationFrame(step); const dt = Math.min(.05, (t - last) / 1000 || 0); last = t; if (scrollY > innerHeight || document.hidden) return;
    const w = innerWidth, h = innerHeight, T = t / 1000, cx = (1 + (Warp.x * .35 + Math.sin(T * .21) * .16) / (w / h)) / 2 * w, cy = (1 - (Warp.y - .12) * .35 - Math.cos(T * .17) * .11) / 2 * h;
    pool.forEach(o => { o.z -= dt * (.035 + Warp.speed * .3); if (o.z < .07) { o.z = 1; next(o); } const k = o.r / o.z, x = cx + Math.cos(o.t) * k * w * .62, y = cy + Math.sin(o.t) * k * h * .8, s = Math.min(1.5, .3 / o.z * .8 + .14); o.a.style.transform = `translate(${x}px,${y}px) translate(-50%,-50%) scale(${s.toFixed(3)})`; o.a.style.opacity = Math.max(0, Math.min(1, (.82 - o.z) * 2.2) * Math.min(1, (o.z - .07) * 9) * Math.min(1, (y - (small ? 96 : 84)) / 50)).toFixed(2); });
  };
  requestAnimationFrame(step);
}

// ---------- pace ----------
function chains() {
  const L = [['Graph memory for AI', 'seventeen steps', ['kernels-94', 'kernels-95', 'kernels-96', 'kernels-97', 'kernels-98', 'kernels-99', 'kernels-100', 'kernels-101', 'kernels-102', 'kernels-104', 'kernels-105', 'kernels-106', 'kernels-107', 'kernels-108', 'kernels-109', 'kernels-110', 'kernels-112']], ['Lines at equal angles', 'limits lowered twice', ['math0-524', 'math0-527']], ['Superconductor model', 'floor raised twice', ['physics0-31', 'physics0-33', 'physics0-36']], ['Chessboard magnet', 'floor raised once', ['physics0-30', 'physics0-35']], ['Kagome magnet', 'floor raised once', ['physics0-32', 'physics0-34']], ['One-way network', '360 to 432 computers', ['math0-471', 'math0-478']]], S = Math.ceil(Math.max(...L.map(l => byId[l[2].at(-1)].time - byId[l[2][0]].time)) / HOUR);
  $('#chains').innerHTML = L.map(([n, s, ids]) => { const t = ids.map(i => (byId[i].time - byId[ids[0]].time) / HOUR); return `<div class="chain"><span>${n}<small>${s}</small></span><div class="line"><i style="left:0;width:${t.at(-1) / S * 100}%"></i>${ids.map((i, j) => `<button type="button" data-id="${i}" data-h="${t[j]}" style="left:${t[j] / S * 100}%" aria-pressed="false" aria-label="${esc(byId[i].t)}"></button>`).join('')}</div></div>`; }).join('') + `<div class="chain"><span></span><div class="hours">${range(S + 1).map(h => `<span style="left:${h / S * 100}%">${h ? h + ' h' : 'start'}</span>`).join('')}</div></div>`;
  const pick = b => { $$('#chains button').forEach(x => x.setAttribute('aria-pressed', x === b)); const x = byId[b.dataset.id], h = +b.dataset.h, m = Math.round(h * 60); $('#chain-say').innerHTML = `<b>${esc(x.t)}.</b> ${when(x.at)}${m ? `, ${m >= 60 ? Math.floor(m / 60) + ' h ' : ''}${m % 60} min after the first in this chain` : ''}. ${esc(x.s)} <a href="#${x.id}">Open this result</a>`; };
  $('#chains').onclick = e => { const b = e.target.closest('button'); if (b) pick(b); }; pick($('#chains [data-id="kernels-102"]'));
}
function volume() {
  const day = x => Math.floor((x.time - T0) / HOUR / 24), n = day({ time: T1 }) + 1, wk = E.filter(x => !x.old), D = range(n).map(i => ct(T0 + (i * 24 + 12) * HOUR, { weekday: 'short', day: 'numeric' })), per = range(n).map(i => wk.filter(x => day(x) === i).length);
  const topics = Object.keys(TOPIC).map(k => [k, range(n).map(i => wk.filter(x => x.topic === k && day(x) === i).length)]);
  const tick = q => { const p = 10 ** Math.floor(Math.log10(Math.max(q, 1))); return [1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10].find(k => k * p >= q) * p; }; // the next round number, so the top line is never below the data
  const chart = v => {
    let c = 0; const y = v === 'sum' ? per.map(q => c += q) : per, step = tick(Math.max(...y) / 2), wide = innerWidth < 640 ? 420 : 960, W = (wide - 60) / n, X = i => 50 + i * W, Y = q => 250 - q / (step * 2) * 210;
    let o = [0, step, step * 2].map(q => li(44, Y(q), wide - 10, Y(q), q ? '#1b2234' : G) + tx(36, Y(q) + 5, q, 'end', M, 14)).join('');
    if (v === 'sum') o += `<path d="M${X(0) + W / 2} 250L${y.map((q, i) => f1(X(i) + W / 2) + ' ' + f1(Y(q))).join('L')}L${X(n - 1) + W / 2} 250Z" fill="var(--cool)" opacity=".2"/>` + pl(y.map((q, i) => [X(i) + W / 2, Y(q)]), C, 3) + y.map((q, i) => glow(X(i) + W / 2, Y(q), 4, '#fff') + tx(X(i) + W / 2 - (wide < 960 ? 0 : 14), Y(q) - (wide < 960 ? 14 : 8), q, wide < 960 ? 'middle' : 'end', I, 17)).join('');
    else y.forEach((q, i) => { o += re(X(i) + W * .2, Y(q), W * .6, 250 - Y(q), C, 'rx="3"') + tx(X(i) + W / 2, Y(q) - 9, q, 'middle', I, 17); });
    D.forEach((d, i) => { o += tx(X(i) + W / 2, 274, d, 'middle', M, 15); });
    return `<svg viewBox="0 0 ${wide} 284" role="img" aria-label="${v === 'sum' ? 'Running total' : 'Results per day'}: ${D.map((d, i) => d + ' ' + y[i]).join(', ')}">${o}</svg>`;
  };
  const grid = () => { const mx = Math.max(...topics.flatMap(t => t[1])); return `<table><thead><tr><th scope="col">Subject</th>${D.map(d => `<th scope="col">${d}</th>`).join('')}</tr></thead><tbody>${topics.map(([k, y]) => `<tr><th scope="row">${TOPIC[k]}</th>${y.map(q => `<td><i style="--r:${(q ? 9 + 25 * Math.sqrt(q / mx) : 0).toFixed(1)}px"></i>${q || ''}</td>`).join('')}</tr>`).join('')}</tbody></table>`; };
  const draw = v => { $('#volume').innerHTML = v === 'topic' ? grid() : chart(v); };
  $('#vol-pick').onclick = e => { const b = e.target.closest('button'); if (!b) return; $$('#vol-pick button').forEach(x => x.setAttribute('aria-pressed', x === b)); draw(b.dataset.v); }; draw('day');
}
// Built from the records listed under the opening: every one with a value before and after.
function moves() {
  const L = $$('#records li').map(l => { const q = (l.querySelector('b')?.textContent || '').split('→').map(t => parseFloat((t.match(/[\d.,]+/) || [''])[0].replace(/,/g, ''))); return { a: l.querySelector('a'), f: l.querySelector('b')?.textContent, c: (q[1] / q[0] - 1) * 100 }; }).filter(m => Number.isFinite(m.c)).sort((a, b) => Math.abs(b.c) - Math.abs(a.c)), mx = Math.abs(L[0].c);
  const pct = c => (c < 0 ? '−' : '+') + (Math.abs(c) >= 10 ? Math.abs(c).toFixed(0) : +Math.abs(c).toPrecision(2)) + '%';
  $('#moves').innerHTML = L.map(m => `<a href="${m.a.hash}"><span>${esc(m.a.textContent)}<small>${esc(m.f)}</small></span><span><i class="${m.c < 0 ? 'down' : 'up'}" style="--w:${(Math.abs(m.c) / mx).toFixed(4)}"></i><b>${pct(m.c)}</b></span></a>`).join('');
}

// ---------- all results ----------
const F = { q: '', topic: '', kind: '', sort: 'first', fresh: false, n: 24 };
function map() {
  const X = t => Math.max(0, (t - T0) / (T1 - T0)) * 985 + 8;
  $('#map').innerHTML = `<div class="days"><span></span><div>${range(Math.ceil((T1 - T0) / HOUR / 24)).map(d => `<span style="${T0 + (d * 24 + 14) * HOUR > T1 ? innerWidth < 860 ? 'display:none' : 'right:0' : `left:${X(T0 + d * 24 * HOUR) / 10}%`}">${25 + d} Dec</span>`).join('')}</div></div>` + Object.entries(TOPIC).map(([k, n]) => { const x = E.filter(e => e.topic === k); return `<div class="row" data-t="${k}"><button type="button" aria-pressed="false">${n}<span>${x.length}</span></button><svg viewBox="0 0 1000 44" preserveAspectRatio="none" aria-hidden="true"></svg></div>`; }).join('');
  const dots = () => $$('.row').forEach(r => { const s = r.querySelector('svg'), w = s.clientWidth || 600, h = s.clientHeight || 44, seen = []; s.setAttribute('viewBox', `0 0 ${w} ${h}`); s.innerHTML = li(0, h / 2, w, h / 2, '#1a2132') + E.filter(e => e.topic === r.dataset.t).map(e => { const x = X(e.time) / 1000 * w; let y = h / 2, k = 0; while (seen.some(q => Math.abs(q[0] - x) < 9 && Math.abs(q[1] - y) < 8) && k < 8) { k++; y = h / 2 + (k % 2 ? 1 : -1) * Math.ceil(k / 2) * (h > 40 ? 8.5 : 7); } seen.push([x, y]); return `<circle cx="${f1(x)}" cy="${f1(y)}" r="4.2" fill="${e.new ? '#fff' : 'var(--cool)'}" data-id="${e.id}"><title>${esc(e.t)}</title></circle>`; }).join(''); });
  dots(); let to; addEventListener('resize', () => { clearTimeout(to); to = setTimeout(dots, 150); });
  $('#map').onclick = e => { const c = e.target.closest('circle'), b = e.target.closest('button'); if (c) location.hash = c.dataset.id; else if (b) { const k = b.parentNode.dataset.t; F.topic = F.topic === k ? '' : k; $('#f-topic').value = F.topic; F.n = 24; list(); } };
}
function filters() {
  const opt = (id, first, o) => { $(id).innerHTML = (first ? `<option value="">${first}</option>` : '') + o.map(([v, l]) => `<option value="${v}">${l}</option>`).join(''); }, count = (k, v) => E.filter(e => e[k] === v).length;
  opt('#f-topic', 'All subjects', Object.entries(TOPIC)); opt('#f-kind', 'All types', [...new Set(E.map(e => e.kind))].sort().map(k => [k, `${k} (${count('kind', k)})`])); 
  opt('#f-sort', '', [['first', 'Highlights first'], ['new', 'Newest first'], ['topic', 'By subject'], ['az', 'A to Z']]);
  const on = (id, k, get) => { $(id).oninput = e => { F[k] = get(e.target); F.n = 24; list(); }; };
  on('#q', 'q', e => e.value.trim().toLowerCase()); on('#f-topic', 'topic', e => e.value); on('#f-kind', 'kind', e => e.value); on('#f-sort', 'sort', e => e.value); on('#f-new', 'fresh', e => e.checked);
  $('#clear').onclick = () => { Object.assign(F, { q: '', topic: '', kind: '', sort: 'first', fresh: false, n: 24 }); $('#filters').reset(); list(); };
  $('#more').onclick = () => { const at = F.n; F.n += 24; list(); $$('.card')[at]?.focus(); };
  list();
}
const place = e => { const i = FIRST.indexOf(e.id); return i >= 0 ? i : /Negative|Tool/.test(e.kind) ? 100 : 99; };
const SORT = { first: (a, b) => place(a) - place(b) || b.time - a.time, new: (a, b) => b.time - a.time, topic: (a, b) => Object.keys(TOPIC).indexOf(a.topic) - Object.keys(TOPIC).indexOf(b.topic) || b.time - a.time, az: (a, b) => a.t.localeCompare(b.t) };
let shown = [];
const pics = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { pics.unobserve(e.target); const x = byId[e.target.dataset.pic]; e.target.innerHTML = thumb(x.viz, x.p); } }), { rootMargin: '300px' });
function list() {
  const words = F.q.split(/\s+/).filter(Boolean);
  shown = E.filter(e => (!F.topic || e.topic === F.topic) && (!F.kind || e.kind === F.kind) && (!F.fresh || e.new) && words.every(w => (e.hay ||= [e.t, e.s, e.d, e.m, e.x, e.kind, TOPIC[e.topic], ABOUT[e.viz]].join(' ').toLowerCase()).includes(w))).sort(SORT[F.sort]);
  $('#found').textContent = shown.length === E.length ? `Showing all ${E.length} results.` : shown.length ? `${shown.length} of ${E.length} results match.` : 'Nothing matches. Try a shorter word, or clear the filters.';
  $('#cards').innerHTML = shown.slice(0, F.n).map(e => `<a class="card" href="#${e.id}"><span class="pic" data-pic="${e.id}" aria-hidden="true"></span><div><h3>${esc(e.t)}</h3><p>${esc(e.s)}</p><small>${TOPIC[e.topic]}, ${ct(e.at, { day: 'numeric', month: 'long' })}<br>${e.kind}</small></div></a>`).join('');
  $$('[data-pic]').forEach(e => pics.observe(e)); $('#more').hidden = shown.length <= F.n; $('#more').textContent = `Show more (${shown.length - F.n} left)`;
  $$('.row').forEach(r => { const on = F.topic === r.dataset.t; r.classList.toggle('dim', !!F.topic && !on); r.querySelector('button').setAttribute('aria-pressed', on); });
}

// ---------- one entry ----------
const dlg = $('#entry');
function route() {
  if (location.hash === '#math0-518') { location.replace('#math0-625'); return; } // the first step of the same result
  const x = byId[location.hash.slice(1)]; if (!x) { if (dlg.open) dlg.close(); return; }
  const at = shown.indexOf(x), side = d => shown.length && at >= 0 ? shown[(at + d + shown.length) % shown.length].id : null;
  $('#e-body').innerHTML = `<div class="bar"><span>${TOPIC[x.topic]}</span>${side(1) ? `<button type="button" data-go="${side(-1)}">Previous</button><button type="button" data-go="${side(1)}">Next</button>` : ''}<button type="button" data-close>Close</button></div>
    <div class="body"><h2 id="e-title" tabindex="-1">${esc(x.t)}</h2><p>${esc(x.s)}</p>
    <div class="two"><div><h3>From the ground up</h3><p>${esc(ABOUT[x.viz])}</p><div class="viz"></div></div>
    <div><h3>What we found</h3><p>${esc(x.d)}</p><h3>Why it matters</h3><p>${esc(x.m)}</p><h3>${x.kind}</h3>${x.c ? `<p>${esc(x.c)}</p>` : ''}
    <h3>In exact terms</h3><p class="exact">${esc(x.x)}</p>
    <p class="links"><a href="${esc(x.src)}" aria-label="${x.link}: ${esc(x.t)}">${x.link}</a></p></div></div></div>`;
  mount($('#e-body .viz'), x.viz, x.p); if (!dlg.open) dlg.showModal(); dlg.scrollTop = 0; $('#e-title').focus({ preventScroll: true });
}
addEventListener('hashchange', route);
dlg.onclick = e => { const g = e.target.closest('[data-go]'); if (g) location.hash = g.dataset.go; else if (e.target === dlg || e.target.closest('[data-close]')) dlg.close(); };
dlg.onclose = () => { $('#e-body').innerHTML = ''; if (byId[location.hash.slice(1)]) try { history.replaceState(null, '', location.pathname + location.search); } catch { /* the address keeps the entry name */ } };

// ---------- 2027 ----------
function simulate() {
  const wk = E.filter(e => !e.old).length, days0 = (T1 - T0) / HOUR / 24, now = Math.round(wk / days0), last = E.filter(e => e.new).length;
  const s = { r: now, g: 0 }, host = $('#sim'), ctl = [['r', 'Results per day in January', 1, 100, x => x], ['g', 'Growth per month', 0, 30, x => x + '%']];
  host.innerHTML = ctl.map(([k, l, a, b]) => `<label for="s-${k}"><span>${l} <output id="s-${k}-o"></output></span><input type="range" id="s-${k}" min="${a}" max="${b}" value="${s[k]}"></label>`).join('') + `<div class="sets"><button type="button" data-set="${now},0">This week’s rate</button><button type="button" data-set="${last},0">The final day’s rate</button></div>`;
  const draw = () => {
    const days = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]; let made = 0; const A = [0];
    days.forEach((d, i) => { made += s.r * d * (1 + s.g / 100) ** i; A.push(made); });
    const mx = Math.max(made, 1), X = i => 14 + i * 56, Y = v => 196 - v / mx * 165, area = (a, f) => `<path d="M14 196L${a.map((v, i) => f1(X(i)) + ' ' + f1(Y(v))).join('L')}L${X(12)} 196Z" fill="${f}"/>`;
    const small = innerWidth < 640, z = small ? 24 : 15;
    $('#sim-chart').innerHTML = `<svg viewBox="0 0 700 ${small ? 236 : 226}" role="img" aria-label="Running total of results through 2027">${area(A, '#62b0ff')}${li(14, 196, 686, 196, G)}${tx(14, 222, 'January', 'start', M, z)}${tx(686, 222, 'December 2027', 'end', M, z)}</svg>`;
    ctl.forEach(([k, , , , f]) => { $(`#s-${k}`).value = s[k]; $(`#s-${k}-o`).textContent = f(s[k]); });
    const n = v => num(+v.toPrecision(3)), gap = 1440 / (s.r * (1 + s.g / 100) ** 11); $('#sim-say').textContent = `By the end of 2027 that makes about ${n(made)} results. In December a new one arrives every ${gap < 2 ? Math.max(1, Math.round(gap * 60)) + ' seconds' : gap < 90 ? Math.round(gap) + ' minutes' : Math.round(gap / 60) + ' hours'}.`;
    simSpeed = Math.min(1, .2 + Math.log10(s.r * (1 + s.g / 100) ** 11 + 1) / 4.2); steer();
  };
  host.oninput = e => { s[e.target.id.slice(2)] = +e.target.value; draw(); };
  host.onclick = e => { const b = e.target.closest('[data-set]'); if (b) { [s.r, s.g] = b.dataset.set.split(',').map(Number); draw(); } };
  draw();
}
