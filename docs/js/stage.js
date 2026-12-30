// A tiny kit for the explorable pictures. Each picture is V.name = { about, hint, init, ctl, draw, tap, say, tick }.
const V = {};
const I = 'var(--ink)', H = 'var(--hot)', C = 'var(--cool)', M = 'var(--mute)', G = 'var(--rule)', Z = 'var(--zone)', D = 'var(--deep)';
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const f1 = x => (Math.round(x * 10) / 10);
const num = x => Number(x).toLocaleString('en-US');
const range = n => Array.from({ length: n }, (_, i) => i);
const ci = (x, y, r, f, e = '') => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" fill="${f}" ${e}/>`;
const li = (a, b, c, d, s = G, w = 1, e = '') => `<line x1="${f1(a)}" y1="${f1(b)}" x2="${f1(c)}" y2="${f1(d)}" stroke="${s}" stroke-width="${w}" ${e}/>`;
const re = (x, y, w, h, f, e = '') => `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(Math.max(0, w))}" height="${f1(Math.max(0, h))}" fill="${f}" ${e}/>`;
let zoom = 1; // lettering grows in wide pictures on narrow screens
const HALO = 'paint-order="stroke" stroke="var(--zone)" stroke-width="6" stroke-linejoin="round"';
const tx = (x, y, s, a = 'start', f = I, z = 13, e = '') => `<text x="${f1(x)}" y="${f1(y)}" text-anchor="${a}" fill="${f}" font-size="${f1(z * zoom)}" ${e}>${esc(s)}</text>`;
const pl = (p, s, w = 2, f = 'none', e = '') => `<polyline points="${p.map(q => f1(q[0]) + ',' + f1(q[1])).join(' ')}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linejoin="round" ${e}/>`;
const glow = (x, y, r, f, e = '') => ci(x, y, r * 2.4, f, 'opacity=".16"') + ci(x, y, r * 1.6, f, 'opacity=".25"') + ci(x, y, r, f, e);
const arrow = (a, b, c, d, s = I, w = 2) => { const t = Math.atan2(d - b, c - a), k = 5 + w; return li(a, b, c, d, s, w) + `<path d="M${f1(c)} ${f1(d)}L${f1(c - k * Math.cos(t - .5))} ${f1(d - k * Math.sin(t - .5))}L${f1(c - k * Math.cos(t + .5))} ${f1(d - k * Math.sin(t + .5))}Z" fill="${s}"/>`; };
const key = k => `data-k="${k}"`;
const rng = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
// controls: slider, choice, button
const R = (k, label, min, max, step = 1, fmt = x => x) => ({ t: 'r', k, label, min, max, step, fmt });
const P = (k, label, opts) => ({ t: 'p', k, label, opts });
const B = (label, go) => ({ t: 'b', label, go });
const Play = (a = 'Play', b = 'Pause') => ({ t: 'b', label: s => s.play ? b : a, go: s => { s.play = !s.play; } });

let uid = 0;
const start = (m, p) => m.init ? m.init(p) : {};
const BOX = m => m.box || [360, 200];
const svgOpen = (m, label, live) => `<svg class="st" viewBox="0 0 ${BOX(m)}" ${live ? 'role="group"' : 'role="img"'} aria-label="${esc(label)}">`;
const thumb = (name, p = {}) => { const m = V[name]; return svgOpen(m, 'Picture for this result', false) + m.draw(start(m, p), p, false) + '</svg>'; };

function mount(host, name, p = {}) {
  const m = V[name], s = start(m, p), id = 'v' + (++uid), ctl = m.ctl ? m.ctl(s, p) : [];
  const btn = c => typeof c.label === 'function' ? c.label(s) : c.label;
  host.innerHTML = `<div class="stage${m.scroll ? ' roll' : ''}">${svgOpen(m, m.hint || 'Interactive picture', true)}</svg></div>
    <div class="ctl">${ctl.map((c, i) => c.t === 'r'
      ? `<label for="${id}-${c.k}"><span>${esc(c.label)} <output id="${id}-${c.k}-o"></output></span><input type="range" id="${id}-${c.k}" data-c="${i}" min="${c.min}" max="${c.max}" step="${c.step}" value="${s[c.k]}"></label>`
      : c.t === 'p' ? `<div class="pick" role="group" aria-label="${esc(c.label)}"><span>${esc(c.label)}</span>${c.opts.map((o, j) => `<button type="button" data-p="${i},${j}">${esc(o[1])}</button>`).join('')}</div>`
      : `<button type="button" data-b="${i}">${esc(btn(c))}</button>`).join('')}</div>
    <p class="say" role="status"></p>${m.hint ? `<p class="hint">${esc(m.hint)}</p>` : ''}`;
  const svg = host.querySelector('svg'), say = host.querySelector('.say');
  const paint = () => {
    const had = document.activeElement?.closest?.('svg') === svg ? document.activeElement.dataset.k : null;
    zoom = !m.scroll && innerWidth < 600 && BOX(m)[0] > 400 ? 1.55 : 1; svg.innerHTML = m.draw(s, p, true); zoom = 1;
    if (m.tap) { const t = svg.querySelectorAll('[data-k]'); if (t.length < 90) t.forEach(e => { e.setAttribute('tabindex', 0); e.setAttribute('role', 'button'); e.setAttribute('aria-label', e.dataset.n || 'Cell ' + e.dataset.k); }); }
    if (had != null) svg.querySelector(`[data-k="${had}"]`)?.focus();
    const line = m.say ? m.say(s, p) : ''; if (say.textContent !== line) say.textContent = line;
    ctl.forEach((c, i) => {
      if (c.t === 'r') { host.querySelector(`#${id}-${c.k}-o`).textContent = c.fmt(s[c.k], s); const e = host.querySelector(`#${id}-${c.k}`); if (+e.value !== s[c.k]) e.value = s[c.k]; }
      else if (c.t === 'p') host.querySelectorAll(`[data-p^="${i},"]`).forEach((b, j) => b.setAttribute('aria-pressed', c.opts[j][0] === s[c.k]));
      else host.querySelector(`[data-b="${i}"]`).textContent = btn(c);
    });
  };
  host.oninput = e => { const c = ctl[e.target.dataset.c]; if (c) { s[c.k] = +e.target.value; s.play = false; m.on?.(s, c.k, p); paint(); } };
  const hit = e => {
    const b = e.target.closest('[data-b]'), q = e.target.closest('[data-p]'), k = e.target.closest('[data-k]');
    if (b) { ctl[b.dataset.b].go(s, p); run(); } else if (q) { const [i, j] = q.dataset.p.split(','); s[ctl[i].k] = ctl[i].opts[j][0]; m.on?.(s, ctl[i].k, p); }
    else if (k && m.tap) m.tap(s, k.dataset.k, p); else return;
    paint();
  };
  host.onclick = hit;
  host.onkeydown = e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.closest('svg [data-k]')) { e.preventDefault(); hit(e); } };
  let on = false, prev = 0;
  const loop = t => { if (!s.play || !host.isConnected) { on = false; return; } const dt = Math.min(.05, (t - prev) / 1000 || 0); prev = t; m.tick(s, dt, p); paint(); requestAnimationFrame(loop); };
  const run = () => { if (s.play && m.tick && !on) { on = true; prev = performance.now(); requestAnimationFrame(loop); } };
  paint(); run();
  return { s, paint };
}
