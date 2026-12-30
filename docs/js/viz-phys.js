// Explorable pictures: quantum machines, matter, chips, engineering, space and time.
{
  // ---------- rounds ----------
  V.rounds = {
    hint: 'Change how many bits of each kind a helper must visit. Watch what happens when both numbers are odd.',
    box: [560, 270], scroll: true,
    init: () => ({ m: 3, n: 3 }), ctl: () => [R('m', 'First kind', 1, 7), R('n', 'Second kind', 1, 7)],
    draw: s => { const w = s.m + s.n, d = w + s.m * s.n % 2, N = Math.max(d, 4), z = Math.min(38, 215 / N), x0 = 96, W = Math.min(66, 456 / d); let o = tx(x0, 18, 'beats →', 'start', M, 14); range(N).forEach(i => { o += tx(86, 30 + i * z + z / 2 + 4, 'helper ' + (i + 1), 'end', M, Math.min(14, z * .55)); range(d).forEach(t => { const k = (t + i) % d, idle = k >= w, c = idle ? H : k < s.m ? C : '#fff'; o += re(x0 + t * W, 30 + i * z, W - 3, z - 3, c, `rx="2" opacity="${idle ? .9 : k < s.m ? .85 : .9}"`); if (!idle && W > 18 && z > 16) o += tx(x0 + t * W + W / 2 - 1.5, 30 + i * z + z / 2 + 4, 'q' + (k + 1), 'middle', D, 12); }); }); return o; },
    say: s => { const w = s.m + s.n, o = s.m * s.n % 2; return `${s.m} + ${s.n}${o ? ' + 1' : ''} = ${w + o} beats. ` + (o ? 'Two odd numbers: one unavoidable wasted beat, shown in red.' : 'No waste. Each beat every helper is busy and no two meet.'); }
  };

  // ---------- memory ----------
  const L0 = 4;
  const read = f => { const bad = []; range(L0).forEach(i => range(L0).forEach(j => { const n = ['h' + i + j, 'h' + (i + 1) % L0 + j, 'v' + i + j, 'v' + i + (j + 1) % L0].filter(k => f[k]).length; if (n % 2) bad.push([i, j]); })); const a = range(L0).filter(j => f['h0' + j]).length % 2, b = range(L0).filter(i => f['v' + i + '0']).length % 2; return { bad, wrap: a || b }; };
  V.memory = {
    hint: 'Tap the dots to damage bits. Red squares are alarms. The edges wrap round.',
    init: () => ({ f: { h11: 1, v12: 1 } }), ctl: () => [B('Clear', s => { s.f = {}; }), B('Random damage', s => { s.f = {}; range(3).forEach(() => { s.f[(Math.random() < .5 ? 'h' : 'v') + Math.floor(Math.random() * 4) + Math.floor(Math.random() * 4)] = 1; }); }), B('An error nobody notices', s => { s.f = { h02: 1, h12: 1, h22: 1, h32: 1 }; })],
    draw: s => { const z = 44, x0 = 92, y0 = 12, r = read(s.f); let o = ''; range(L0).forEach(i => range(L0).forEach(j => { const b = r.bad.some(q => q[0] === i && q[1] === j); o += re(x0 + j * z, y0 + i * z, z, z, b ? H : Z, `stroke="${G}" ${b ? 'opacity=".85"' : ''}`); })); const dot = (k, x, y) => { o += `<g ${key(k)} data-n="Bit ${k}">${ci(x, y, 13, 'transparent')}${s.f[k] ? glow(x, y, 5.5, '#fff') : ci(x, y, 4, C)}</g>`; }; range(L0).forEach(i => range(L0).forEach(j => { dot('h' + i + j, x0 + j * z + z / 2, y0 + i * z); dot('v' + i + j, x0 + j * z, y0 + i * z + z / 2); })); return o; },
    tap: (s, k) => { s.f[k] = !s.f[k]; },
    say: (s, p) => { const r = read(s.f), n = Object.values(s.f).filter(Boolean).length; return (r.bad.length ? `${n} damaged, ${r.bad.length} alarms. The machine knows something is wrong and roughly where.` : !n ? 'All quiet, nothing damaged.' : r.wrap ? `${n} damaged and no alarm at all. The chain runs right across, and the stored information is silently wrong.` : 'No alarm, and no harm: the damage closes on itself.') + (p.note ? ' ' + p.note : ''); }
  };

  // ---------- circuit ----------
  const gates = (() => { const r = rng(21); return range(17).map(i => { const a = Math.floor(r() * 5); let b = Math.floor(r() * 5); if (r() < .45 || a === b) return { l: [a], t: r() < .7 }; return { l: [a, b] }; }); })();
  V.circuit = {
    hint: 'Pack the operations together, then compare the real numbers underneath.',
    init: () => ({ m: 'pack' }), ctl: () => [P('m', 'Play', [['one', 'One at a time'], ['pack', 'Side by side']])],
    draw: (s, p) => { const free = [0, 0, 0, 0, 0]; let o = '', mx = 0; range(5).forEach(i => { o += li(12, 14 + i * 19, 348, 14 + i * 19, G); }); gates.forEach((g, i) => { const lo = Math.min(...g.l), hi = Math.max(...g.l), c = s.m === 'one' ? i : Math.max(...free.slice(lo, hi + 1)); for (let k = lo; k <= hi; k++) free[k] = c + 1; mx = Math.max(mx, c + 1); const x = 26 + c * 19.5; if (g.l.length > 1) { o += li(x, 14 + g.l[0] * 19, x, 14 + g.l[1] * 19, C, 2) + ci(x, 14 + g.l[0] * 19, 3.5, C) + ci(x, 14 + g.l[1] * 19, 6, 'none', `stroke="${C}" stroke-width="2"`); } else o += re(x - 7, 7 + g.l[0] * 19, 14, 14, g.t ? H : '#fff', 'rx="2"'); }); s.mx = mx;
      (p.rows || []).forEach(([l, a, b], i) => { const y = 118 + i * 28, m = Math.max(a, b); o += tx(12, y + 11, l, 'start', M, 12) + re(118, y, 170 * a / m, 8, H, 'opacity=".8"') + re(118, y + 10, 170 * b / m, 8, C) + tx(348, y + 14, `${num(a)} → ${num(b)}`, 'end', I, 12.5); }); return o; },
    say: (s, p) => `Same 17 operations: ${s.mx} columns.` + (p.note ? ' ' + p.note : '')
  };

  // ---------- pauli ----------
  const PM = { I: [[1, 0], [0, 1]], X: [[0, 1], [1, 0]], Z: [[1, 0], [0, -1]], Y: [[0, -1], [1, 0]] };
  V.pauli = {
    hint: 'Do two errors in a row. The result is always on the list again.',
    init: () => ({ a: 'X', b: 'Z' }), ctl: () => ['a', 'b'].map((k, i) => P(k, i ? 'Then' : 'First', [['I', 'nothing'], ['X', 'flip'], ['Z', 'twist'], ['Y', 'both']])),
    mul: (A, Q) => A.map(r => [0, 1].map(j => r[0] * Q[0][j] + r[1] * Q[1][j])),
    draw: s => { const R0 = V.pauli.mul(PM[s.b], PM[s.a]), g = (A, x) => A.flatMap((r, i) => r.map((v, j) => re(x + j * 42, 56 + i * 42, 38, 38, v ? v > 0 ? C : H : Z, `rx="3" stroke="${G}"`) + (v ? tx(x + 19 + j * 42, 81 + i * 42, v > 0 ? '+1' : '−1', 'middle', D, 14) : ''))).join(''); return g(PM[s.a], 14) + g(PM[s.b], 136) + g(R0, 262) + tx(118, 104, 'then', 'middle', M, 12) + tx(240, 104, '=', 'middle', M, 20); },
    say: (s, p) => { const R0 = JSON.stringify(V.pauli.mul(PM[s.b], PM[s.a])), n = Object.keys(PM).find(k => JSON.stringify(PM[k]) === R0 || JSON.stringify(PM[k].map(r => r.map(v => -v || 0))) === R0.replace(/-0/g, '0')); const nm = { I: 'nothing', X: 'a flip', Z: 'a twist', Y: 'both' }; return `The result is ${nm[n]}${n && R0 !== JSON.stringify(PM[n]) ? ', up to a sign that nothing can detect' : ''}.` + (p.note ? ' ' + p.note : ''); }
  };

  // ---------- bell ----------
  V.bell = {
    hint: 'Add noise and watch the advantage disappear.',
    init: () => ({ v: 100 }), ctl: () => [R('v', 'Purity of the shared pair', 40, 100, 1, x => x + '%')],
    draw: (s, p) => { const w = .5 + s.v / 100 * Math.SQRT2 / 4, X = v => 12 + (v - .5) / .4 * 336; let o = tx(12, 28, 'chance of winning', 'start', M) + re(12, 40, 336, 24, Z) + re(12, 40, X(w) - 12, 24, w > .75 ? C : M) + li(X(.75), 32, X(.75), 72, H, 3) + tx(X(.75), 90, 'best plan: 75%', 'middle', H) + tx(Math.min(330, X(w) + 6), 57, (w * 100).toFixed(1) + '%', X(w) > 290 ? 'end' : 'start', X(w) > 290 ? D : I, 14); const Y = v => 12 + (v - 40) / 60 * 336; o += tx(12, 122, 'purity', 'start', M) + re(12, 132, 336, 18, Z) + re(12, 132, Y(69.1986) - 12, 18, H, 'opacity=".5"') + re(Y(70.7107), 132, 348 - Y(70.7107), 18, C, 'opacity=".6"') + li(Y(s.v), 126, Y(s.v), 156, '#fff', 3) + tx(Y(55), 172, 'provably ordinary', 'middle', H, 12) + tx(Y(86), 172, 'this game proves it is quantum', 'middle', C, 12); return o; },
    say: (s, p) => (s.v > 70.7107 ? 'Better than any plan could be. This cannot be explained by agreement in advance.' : s.v < 69.19 ? 'So noisy that an ordinary plan can imitate it perfectly, in every two-answer game of this kind.' : 'The narrow zone in between, where this simple game is not enough to decide.') + (p.note ? ' ' + p.note : '')
  };

  // ---------- pulse ----------
  const rot = ([x, y, z], ax, a) => { const c = Math.cos(a), s = Math.sin(a); return ax === 'x' ? [x, y * c - z * s, y * s + z * c] : [x * c + z * s, y, -x * s + z * c]; };
  V.pulse = {
    hint: 'Make the pulse too strong or too weak and compare the two methods.',
    init: () => ({ e: 15 }), ctl: () => [R('e', 'Pulse strength error', -35, 35, 1, x => (x > 0 ? '+' : '') + x + '%')],
    go: e => { const k = Math.PI * (1 + e / 100), a = rot([0, 0, 1], 'x', k); let b = rot([0, 0, 1], 'x', k / 2); b = rot(b, 'y', k); b = rot(b, 'x', k / 2); return [a, b]; },
    draw: s => V.pulse.go(s.e).map((v, i) => { const cx = 95 + i * 170, t = Math.acos(Math.max(-1, Math.min(1, v[2]))); return ci(cx, 92, 70, Z, `stroke="${G}"`) + `<ellipse cx="${cx}" cy="92" rx="70" ry="18" fill="none" stroke="${G}"/>` + arrow(cx, 92, cx + 70 * Math.sin(t), 92 - 70 * Math.cos(t), i ? C : H, 4) + tx(cx, 186, (i ? 'three nudges: ' : 'one nudge: ') + ((1 - v[2]) / 2 * 100).toFixed(1) + '%', 'middle', i ? C : H); }).join(''),
    say: (s, p) => `How completely the magnet has flipped, with a ${Math.abs(s.e)}% error in strength.` + (p.note ? ' ' + p.note : '')
  };

  // ---------- spins ----------
  const lat = {
    triangle: () => { const P0 = [], E = []; range(5).forEach(r => range(7).forEach(c => P0.push([40 + c * 40 + (r % 2) * 20, 22 + r * 38]))); return [P0, 42, E]; },
    square: () => [range(5).flatMap(r => range(8).map(c => [40 + c * 40, 20 + r * 40])), 41, []],
    honeycomb: () => { const P0 = []; range(4).forEach(r => range(5).forEach(c => { const x = 40 + c * 62 + (r % 2) * 31, y = 24 + r * 52; P0.push([x, y], [x + 31, y - 18 + 36 * 0]); })); return [P0.map(([x, y]) => [x, y]), 37, []]; },
    kagome: () => { const P0 = []; range(3).forEach(r => range(5).forEach(c => { const x = 30 + c * 64 + (r % 2) * 32, y = 40 + r * 56; P0.push([x, y], [x + 32, y], [x + 16, y - 28]); })); return [P0, 33.5, []]; },
    pyro: () => { const P0 = [], E = []; range(4).forEach(k => { const x = 50 + k * 88, y = k % 2 ? 118 : 88; const q = [[x, y - 58], [x - 38, y + 18], [x + 38, y + 18], [x + 8, y + 44]], b = P0.length; P0.push(...q); range(4).forEach(i => range(i).forEach(j => E.push([b + i, b + j]))); }); range(3).forEach(k => E.push([k * 4 + 2, k * 4 + 5])); return [P0, 0, E]; }
  };
  const lt = {}; const lattice = k => lt[k] ||= (() => { const [P0, d, E] = lat[k](), B1 = [...E], B2 = []; if (d) P0.forEach((a, i) => P0.slice(0, i).forEach((b, j) => { const q = Math.hypot(a[0] - b[0], a[1] - b[1]); if (q < d + 2.5) B1.push([j, i]); else if (k === 'square' && q < d * 1.5) B2.push([j, i]); })); return { P0, B1, B2 }; })();
  const unh = (s, l) => l.B1.filter(([a, b]) => s.u[a] === s.u[b]).length + (s.j / 100) * l.B2.filter(([a, b]) => s.u[a] === s.u[b]).length;
  V.spins = {
    hint: 'Tap a magnet to turn it. Red links are unhappy pairs. Try to beat the computer.',
    init: p => { const l = lattice(p.lat || 'triangle'), r = rng(p.seed || 4); return { u: l.P0.map(() => r() < .5 ? 1 : 0), j: p.j2 ?? 0 }; },
    ctl: (s, p) => [...(p.lat === 'square' ? [R('j', 'Pull across the diagonal', 0, 100, 5, x => x + '%')] : []), B('Let it settle', (s, p) => { const l = lattice(p.lat || 'triangle'); let bu = s.u, be = unh(s, l); for (let t = 0; t < 14; t++) { const q = { u: t ? l.P0.map(() => Math.random() < .5 ? 1 : 0) : [...s.u], j: s.j }; for (let g = 0; g < 14; g++) q.u.forEach((_, i) => { const a = unh(q, l); q.u[i] ^= 1; if (unh(q, l) > a || (unh(q, l) === a && Math.random() < .5)) q.u[i] ^= 1; }); const e = unh(q, l); if (e < be) { be = e; bu = q.u; } } s.u = bu; }), B('Shake', s => { s.u = s.u.map(() => Math.random() < .5 ? 1 : 0); })],
    draw: (s, p) => { const l = lattice(p.lat || 'triangle'); let o = ''; if (s.j) l.B2.forEach(([a, b]) => { const x = s.u[a] === s.u[b]; o += li(...l.P0[a], ...l.P0[b], x ? H : C, 1 + s.j / 60, 'opacity=".4"'); }); l.B1.forEach(([a, b]) => { const x = s.u[a] === s.u[b]; o += li(...l.P0[a], ...l.P0[b], x ? H : C, x ? 3 : 1.6, x ? '' : 'opacity=".6"'); }); l.P0.forEach(([x, y], i) => { o += `<g ${key(i)} data-n="Magnet ${i + 1}">${ci(x, y, 14, 'transparent')}${arrow(x, y + (s.u[i] ? 11 : -11), x, y + (s.u[i] ? -11 : 11), s.u[i] ? '#fff' : I, 2.6)}</g>`; }); return o; },
    tap: (s, k) => { s.u[k] ^= 1; },
    say: (s, p) => { const l = lattice(p.lat || 'triangle'), n = l.B1.filter(([a, b]) => s.u[a] === s.u[b]).length; return `${n} of ${l.B1.length} neighbouring pairs are unhappy.` + (p.note ? ' ' + p.note : ' Real quantum magnets can blend both directions at once, which makes the true lowest energy far harder to find.'); }
  };

  // ---------- hubbard ----------
  const hub = [[0, -1.6211], [2, -1.204774], [4, -.899638], [6, -.692576], [8, -.553795], [12, -.386474]];
  V.hubbard = {
    hint: 'Turn up the repulsion. The curve is a proven floor: the true energy can never be below it.',
    init: p => ({ U: p.U ?? 8 }), ctl: () => [R('U', 'Repulsion U', 0, 12, .5)],
    draw: (s, p) => { const r = rng(6), pairs = Math.round(4 * Math.exp(-s.U / 4.5)); let o = ''; range(16).forEach(i => { o += re(12 + (i % 4) * 40, 14 + Math.floor(i / 4) * 40, 36, 36, Z, `stroke="${G}" rx="3"`); }); const hole = p.doped ? [5, 14] : []; const empt = range(pairs).map(i => (i * 5 + 3) % 16), dbl = range(pairs).map(i => (i * 5 + 8) % 16); range(16).forEach(i => { const x = 30 + (i % 4) * 40, y = 32 + Math.floor(i / 4) * 40; if (hole.includes(i) || empt.includes(i)) return; const up = (i + Math.floor(i / 4)) % 2; if (dbl.includes(i)) o += arrow(x - 7, y + 9, x - 7, y - 10, H, 2.4) + arrow(x + 7, y - 9, x + 7, y + 10, H, 2.4); else o += arrow(x, y + (up ? 10 : -10), x, y + (up ? -10 : 10), C, 2.6); });
      const X = u => 196 + u * 12.6, Y = e => 24 + (-e) / 1.7 * 0 + (e + 1.7) / 1.5 * -120 + 160; o += li(196, 164, 350, 164, M) + li(196, 24, 196, 164, M) + tx(350, 182, 'repulsion →', 'end', M, 12) + tx(200, 18, 'energy per site', 'start', M, 12); o += `<path d="M${hub.map(q => f1(X(q[0])) + ' ' + f1(Y(q[1]))).join('L')}L${X(12)} 164L${X(0)} 164Z" fill="${H}" opacity=".16"/>` + pl(hub.map(q => [X(q[0]), Y(q[1])]), C, 2.4) + hub.slice(1).map(q => ci(X(q[0]), Y(q[1]), 3, C)).join(''); let e = 0; for (let i = 1; i < hub.length; i++) if (s.U <= hub[i][0]) { const [a, b] = [hub[i - 1], hub[i]]; e = a[1] + (b[1] - a[1]) * (s.U - a[0]) / (b[0] - a[0]); break; } s.e = e; return o + glow(X(s.U), Y(e), 4.5, '#fff'); },
    say: (s, p) => `At U = ${s.U}, energy per site is at least ${s.e.toFixed(3)} (one electron per site). Red pairs share a site; the electron picture is a sketch.` + (p.note ? ' ' + p.note : '')
  };

  // ---------- rounding ----------
  V.rounding = {
    hint: 'Slide across the half-way marks and watch the two habits disagree.',
    init: () => ({ x: 2.5 }), ctl: () => [R('x', 'Value', 0, 6, .25)],
    draw: s => { const X = v => 24 + v * 52, ev = x => { const f = Math.floor(x); return x - f === .5 ? f % 2 ? f + 1 : f : Math.round(x); }, aw = x => Math.floor(x + .5); let o = ''; [[62, 'halves to even (most chips)', ev, H], [150, 'halves outward (this Neural Engine)', aw, C]].forEach(([y, l, f, c]) => { o += tx(24, y - 34, l, 'start', c) + li(24, y, 336, y, M, 1.5); range(7).forEach(i => { o += li(X(i), y - 6, X(i), y + 6, M, 1.5) + tx(X(i), y + 24, i, 'middle', M); }); range(6).forEach(i => { o += ci(X(i + .5), y, 3.5, 'none', `stroke="${c}"`); }); const t = f(s.x); o += `<path d="M${X(s.x)} ${y - 6}Q${(X(s.x) + X(t)) / 2} ${y - 30} ${X(t)} ${y - 8}" fill="none" stroke="${c}" stroke-width="2.5"/>` + glow(X(s.x), y, 4, '#fff') + ci(X(t), y, 6, c); }); s.r = [ev(s.x), aw(s.x)]; return o; },
    say: (s, p) => `${s.x} becomes ${s.r[0]} on one, ${s.r[1]} on the other.` + (s.r[0] !== s.r[1] ? ' They disagree.' : '') + (p.note ? ' ' + p.note : '')
  };

  // ---------- wires ----------
  V.wires = {
    hint: 'Turn up how strongly neighbouring wires disturb each other.',
    init: () => ({ l: 20 }), ctl: () => [R('l', 'Disturbance between neighbours', 0, 100, 1, x => (10 ** (x / 40)).toFixed(1))],
    draw: s => { const v = 10 ** (s.l / 40), X = q => 12 + Math.log10(q) / 2.5 * 336; let o = ''; range(12).forEach(i => { const c = i * 5 % 3, col = c === 0 ? H : c === 1 ? C : M; o += li(12, 16 + i * 8, 348, 16 + i * 8, col, 2, c === 2 ? 'opacity=".4"' : '') + (c === 2 ? '' : ci(12 + 336 * ((i * .37) % 1), 16 + i * 8, 3, '#fff')); }); o += re(12, 134, X(8.3247) - 12, 20, C, 'opacity=".8"') + re(X(8.3247), 134, X(114.6885) - X(8.3247), 20, Z, `stroke="${G}"`) + re(X(114.6885), 134, 348 - X(114.6885), 20, H, 'opacity=".8"') + li(X(v), 126, X(v), 162, '#fff', 3) + tx(12, 180, 'self-announcing wins', 'start', C, 12) + tx(348, 180, 'start-signal wins', 'end', H, 12); return o; },
    say: s => { const v = 10 ** (s.l / 40); return `Disturbance ${v.toFixed(1)}. ` + (v < 8.324713 ? 'Below 8.32 the self-announcing code beats every rival, provably.' : v > 114.6885 ? 'Above 114.69 the order flips: the start-signal method beats every self-announcing code.' : 'Between 8.32 and 114.69 neither is proven to win everywhere.'); }
  };

  // ---------- traffic ----------
  const trips = s => { const jobs = []; if (s.o === 'layer') range(s.L).forEach(l => range(6).forEach(r => jobs.push([l, r]))); else range(6).forEach(r => range(s.L).forEach(l => jobs.push([l, r]))); let bench = [], n = 0, log = []; for (const [l, r] of jobs) for (const it of ['w' + l, 'a' + r]) { const at = bench.indexOf(it); if (at >= 0) bench.splice(at, 1); else { n++; if (bench.length >= s.K) bench.shift(); } bench.push(it); log.push(at < 0); } return { n, log }; };
  V.traffic = {
    hint: 'Change the order of work and the size of the bench.',
    init: () => ({ L: 5, K: 3, o: 'layer' }), ctl: () => [P('o', 'Order', [['layer', 'Finish each stage first'], ['fuse', 'Weave through stages']]), R('K', 'Bench holds', 2, 8), R('L', 'Stages', 2, 7)],
    draw: s => { const t = trips(s); s.t = t; let o = ''; t.log.forEach((m, i) => { o += re(12 + (i % 21) * 16, 14 + Math.floor(i / 21) * 22, 13, 18, m ? H : C, `rx="2" ${m ? '' : 'opacity=".45"'}`); }); return o + tx(12, 134, 'trips to the shed', 'start', M) + tx(12, 172, t.n, 'start', I, 32) + re(80, 152, 268 * t.n / t.log.length, 16, H); },
    say: (s, p) => `${s.t.n} of ${s.t.log.length} things had to be fetched (red). The rest were already on the bench.` + (p.note ? ' ' + p.note : '')
  };

  // ---------- banks ----------
  const bank = { plain: x => x % 32, mixed: x => (x + 23 * (x >> 5) + 31 * (x >> 10)) & 31 };
  V.banks = {
    hint: 'Change the spacing of the customers and try both rules. 32 is the disaster case.',
    init: () => ({ d: 32, r: 'plain' }), ctl: () => [R('d', 'Spacing', 1, 64), P('r', 'Rule', [['plain', 'Simple'], ['mixed', 'Scrambled']])],
    draw: s => { const n = Array(32).fill(0); range(32).forEach(i => n[bank[s.r](i * s.d)]++); s.m = Math.max(...n); return n.map((v, i) => re(12 + i * 10.5, 172 - 150 * v / 32, 8.5, 150 * v / 32, v > 8 ? H : C) + re(12 + i * 10.5, 174, 8.5, 4, M)).join('') + tx(180, 194, '32 memory banks', 'middle', M, 12); },
    say: (s, p) => `Longest queue: ${s.m} of 32.` + (p.note ? ' ' + p.note : '')
  };

  // ---------- lanes ----------
  V.lanes = {
    hint: 'Make the work more uneven.',
    init: () => ({ v: 60 }), ctl: () => [R('v', 'Unevenness of the work', 0, 100, 1, x => x + '%')],
    draw: s => { const r = rng(17), T = range(3).map(() => range(8).map(() => 10 + r() * 30 * s.v / 100)), mx = Math.max(...T.flat()), k = 330 / (8 * 40); let o = tx(12, 18, 'with a clock', 'start', H) + tx(12, 110, 'without', 'start', C), e = 0; T.forEach((L, i) => { let x = 12; L.forEach((t, j) => { o += re(12 + j * mx * k, 26 + i * 20, t * k - 1, 15, H, 'opacity=".85"') + re(12 + j * mx * k + t * k, 26 + i * 20, (mx - t) * k - 1.5, 15, Z); o += re(x, 118 + i * 20, t * k - 1, 15, C); x += t * k; }); e = Math.max(e, x); }); s.s = 1 - (e - 12) / (8 * mx * k); return o + li(12 + 8 * mx * k, 22, 12 + 8 * mx * k, 88, '#fff', 2) + li(e, 114, e, 180, '#fff', 2); },
    say: (s, p) => `Dropping the clock finishes ${Math.round(s.s * 100)}% sooner in this toy.` + (p.note ? ' ' + p.note : '')
  };

  // ---------- nap ----------
  const naps = [['back to back', 1.29, 'Kept busy, a request takes 1.29 ms.'], ['one every 20 ms', 6.29, 'Same work, but now 6.29 ms. The chip slows down between requests and takes time to speed up.'], ['after 6 s of rest', 39, 'The engine has switched itself off. Waking up takes about 39 ms.']];
  V.nap = {
    hint: 'Choose how often to send work.',
    init: () => ({ i: 1 }), ctl: () => [P('i', 'Send work', naps.map((n, i) => [i, n[0]]))],
    draw: s => naps.map(([l, v], i) => { const y = 26 + i * 58; return tx(12, y, l, 'start', i === s.i ? I : M) + tx(348, y, v + ' ms', 'end', i === s.i ? '#fff' : M, 15) + re(12, y + 9, 336, 14, Z) + re(12, y + 9, 336 * v / 39, 14, i === s.i ? C : M); }).join(''),
    say: s => naps[s.i][2]
  };

  // ---------- grid ----------
  const bus = [[40, 40], [40, 150], [130, 30], [130, 100], [130, 175], [225, 45], [225, 140], [320, 40], [320, 155]], inj = [3.2, 2.6, -.7, -.9, -.6, -.8, -1, -.9, -.9];
  const wire = [[0, 2], [0, 3], [1, 3], [1, 4], [2, 5], [3, 5], [3, 6], [4, 6], [5, 7], [6, 8], [7, 8], [5, 6], [2, 3]];
  const flow = out => { const on = wire.filter((_, i) => !out.includes(i)), n = 9, seen = new Set([0]); for (let ch = 1; ch;) { ch = 0; on.forEach(([a, b]) => { if (seen.has(a) !== seen.has(b)) { seen.add(a); seen.add(b); ch = 1; } }); } if (seen.size < n) return { island: n - seen.size }; const A = range(n - 1).map(i => [...Array(n - 1).fill(0), inj[i + 1]]); on.forEach(([a, b]) => { for (const [x, y] of [[a, b], [b, a]]) if (x) { A[x - 1][x - 1]++; if (y) A[x - 1][y - 1]--; } }); range(n - 1).forEach(i => { let p = i; for (let r = i; r < n - 1; r++) if (Math.abs(A[r][i]) > Math.abs(A[p][i])) p = r; [A[i], A[p]] = [A[p], A[i]]; range(n - 1).forEach(r => { if (r !== i) { const f = A[r][i] / A[i][i]; for (let c = i; c < n; c++) A[r][c] -= f * A[i][c]; } }); }); const th = [0, ...range(n - 1).map(i => A[i][n - 1] / A[i][i])]; return { f: wire.map(([a, b], i) => out.includes(i) ? 0 : th[a] - th[b]) }; };
  V.grid = {
    hint: 'Tap lines to cut them. Red lines are overloaded.',
    init: () => ({ x: [2] }), ctl: () => [B('Repair everything', s => { s.x = []; })],
    draw: s => { const r = flow(s.x); s.r = r; let o = ''; wire.forEach(([a, b], i) => { const cut = s.x.includes(i), f = r.f ? Math.abs(r.f[i]) : 0, hot = f > 2; o += `<g ${key(i)} data-n="Line ${i + 1}">${li(...bus[a], ...bus[b], 'transparent', 16)}${li(...bus[a], ...bus[b], cut ? G : hot ? H : C, cut ? 1.5 : 1 + f * 2.2, cut ? 'stroke-dasharray="3 6"' : 'opacity=".85"')}</g>`; }); bus.forEach(([x, y], i) => { o += i < 2 ? glow(x, y, 8, '#fff') + tx(x, y - 22, 'plant', 'middle', M, 12) : glow(x, y, 5, r.island ? H : I); }); return o; },
    tap: (s, k) => { k = +k; s.x = s.x.includes(k) ? s.x.filter(i => i !== k) : [...s.x, k]; },
    say: (s, p) => { const r = s.r, n = r.f ? r.f.filter(f => Math.abs(f) > 2).length : 0; return `${s.x.length} line${s.x.length === 1 ? '' : 's'} cut. ` + (r.island ? `The grid has split; ${r.island} places are cut off.` : n ? `${n} overloaded and may fail next.` : 'The rest can carry the load.') + (p.note ? ' ' + p.note : ''); }
  };

  // ---------- bend ----------
  V.bend = {
    hint: 'Increase the locked-in tension and compare a naive cut with a corrected one.',
    init: () => ({ s: 40, m: 'no' }), ctl: () => [R('s', 'Locked-in tension', 0, 120, 1, x => x + '%'), P('m', 'Cut', [['no', 'At the target'], ['yes', 'Corrected']])],
    draw: s => { const q = s.s / 100, ok = q < 1, cut = s.m === 'yes' && ok ? 1 / (1 - q) : 1, fin = cut * (1 - q), y = v => 60 + v * 45; const c = k => `M20 ${y(k)}Q180 ${y(k) - (cut - k) * 40} 340 ${y(k)}`; return `<path d="M20 170L340 170L340 ${y(fin)}Q180 ${y(fin) - q * cut * 26} 20 ${y(fin)}Z" fill="${Z}" stroke="${C}" stroke-width="2"/>` + li(20, y(1), 340, y(1), '#fff', 1.6, 'stroke-dasharray="5 5"') + li(20, Math.min(168, y(cut)), 340, Math.min(168, y(cut)), H, 1.6) + tx(24, 24, 'red: where the tool cut', 'start', H) + tx(24, 44, 'dashed: target', 'start', I) + tx(24, 192, 'blue: where the part ends up', 'start', C); },
    say: s => s.s >= 100 ? 'Past this tension the part springs back as fast as you cut. No cut reaches the target.' : s.m === 'yes' ? `Cut ${((1 / (1 - s.s / 100) - 1) * 100).toFixed(0)}% deeper and it springs back onto the target.` : `Cut at the target, and it ends up ${s.s}% short. (A simple proportional sketch.)`
  };

  // ---------- wave ----------
  const speed = (sym, N) => range(73).map(i => { const a = i * Math.PI / 36, w = (2 * Math.PI / N) ** 2; let lo = .01, hi = 2.6; for (let k = 0; k < 40; k++) { const m = (lo + hi) / 2; sym(m * Math.cos(a), m * Math.sin(a)) < w ? lo = m : hi = m; } return 2 * Math.PI / N / lo; });
  const five = (a, b) => 4 - 2 * Math.cos(a) - 2 * Math.cos(b), nine = (a, b) => (20 - 8 * (Math.cos(a) + Math.cos(b)) - 4 * Math.cos(a) * Math.cos(b)) / 6;
  V.wave = {
    hint: 'Make the grid coarser and compare the two shapes. A perfect circle means no grain.',
    init: () => ({ N: 6 }), ctl: () => [R('N', 'Grid points per wavelength', 4, 20)],
    draw: s => { let o = ''; [[95, five, H, 'usual grid'], [265, nine, C, 'with diagonals, 4 : 1']].forEach(([cx, f, c, l]) => { const v = speed(f, s.N), mn = Math.min(...v), sp = Math.max(...v) - mn; o += ci(cx, 92, 74, 'none', `stroke="${G}" stroke-dasharray="3 4"`) + pl(v.map((q, i) => { const r = 74 - (Math.max(...v) - q) * 900; return [cx + r * Math.cos(i * Math.PI / 36), 92 - r * Math.sin(i * Math.PI / 36)]; }), c, 3) + tx(cx, 88, (sp * 100).toFixed(sp > .001 ? 2 : 4), 'middle', I, 17) + tx(cx, 106, 'points spread', 'middle', M, 11.5) + tx(cx, 188, l, 'middle', c); }); return o; },
    say: s => { const g = f => { const v = speed(f, s.N); return (Math.max(...v) - Math.min(...v)) * 100; }; return `Speed difference between directions: ${g(five).toFixed(4)} against ${g(nine).toFixed(4)} percentage points (exaggerated in the drawing). Computed live; at 10 points per wavelength this matches the published 0.8592 and 0.0119.`; }
  };

  // ---------- probe ----------
  V.probe = {
    hint: 'Choose a fault and make it worse.',
    init: () => ({ m: 'a', e: 40 }), ctl: () => [P('m', 'Fault', [['a', 'Stray coupling'], ['b', 'Bad contact']]), R('e', 'How bad', 0, 100)],
    draw: s => { const Zp = w => { const d = 1 + w * w; return [90 + 170 / d, 170 * w / d]; }, bad = w => { const [x, y] = Zp(w); if (s.m === 'b') return [x + s.e * .7, y]; const k = s.e / 100 * w * .22; const X = x / 170, Yy = -y / 170, dr = 1 - k * -Yy * -1, di = k * X, q = dr * dr + di * di; return [(X * dr + Yy * di) / q * 170, -(Yy * dr - X * di) / q * 170]; }; const arc = range(80).map(i => Zp(10 ** (-2 + i / 20))), T = q => [q[0], 150 - q[1]]; let o = li(12, 150, 350, 150, M) + pl(arc.map(T), G, 6) + pl(range(80).map(i => T(bad(10 ** (-2 + i / 20)))), C, 1.6); [.15, .5, 1, 2, 5].forEach(w => { const q = T(bad(w)); o += glow(q[0], q[1], 4.5, s.m === 'a' && s.e > 12 ? H : '#fff'); }); return o + tx(12, 182, 'grey: the true arc. Dots: what the instrument reads.', 'start', M, 12); },
    say: s => s.e < 1 ? 'No fault: readings sit on the true arc.' : s.m === 'a' ? 'The readings no longer form a perfect arc. This fault can be caught.' : 'The readings still form a perfect arc, just in the wrong place. From these numbers alone nobody could know.'
  };

  // ---------- bounce ----------
  const fall = w => { let r = 1, v = 0, T = [], h = .002; for (let i = 0; i < 9000; i++) { const f = q => -1 / (q * q + .0004) + w * .022 / (q * q * q + .00002); v += f(r) * h / 2; r += v * h; if (r <= .012) { T.push([i, 0]); break; } v += f(r) * h / 2; if (i % 12 === 0) T.push([i, r]); } return T; };
  V.bounce = {
    hint: 'Turn on the resistance and watch the fall become a bounce.',
    init: () => ({ w: 40 }), ctl: () => [R('w', 'Resistance to squeezing', 0, 100)],
    draw: s => { const T = fall(s.w / 10), k = 336 / 9000; s.hit = T.at(-1)[1] === 0; let o = ''; range(9).forEach(i => { o += `<ellipse cx="180" cy="${178 - i * 3}" rx="${168 - i * 17}" ry="${16 - i * 1.6}" fill="none" stroke="${G}"/>`; }); return o + pl(T.map(([t, r]) => [12 + t * k, 168 - r * 145]), C, 2.6) + (s.hit ? glow(12 + T.at(-1)[0] * k, 168, 6, H) : '') + tx(348, 20, 'time →', 'end', M, 12) + tx(12, 14, 'size', 'start', M, 12); },
    say: (s, p) => (s.hit ? 'Falls all the way to zero size: a singularity.' : 'It stops short, bounces, and falls again.') + ' This is a toy falling ball, not the real equations.' + (p.note ? ' ' + p.note : '')
  };

  // ---------- blur ----------
  const mu = (() => { const r = rng(31), a = range(64).map(i => { const x = i % 8 - 3.5, y = Math.floor(i / 8) - 3.5; return (r() ** 3 + .02) * Math.exp(-(x * x + y * y) / 14); }), t = a.reduce((x, y) => x + y); return a.map(v => v / t); })();
  V.blur = {
    hint: 'Blur the picture and check that the two numbers always agree.',
    init: () => ({ k: 1 }), ctl: () => [R('k', 'Blur', 0, 3, 1, x => 2 ** x + ' × ' + 2 ** x)],
    draw: s => { const b = 2 ** s.k, m = mu.map((_, i) => { const x = i % 8, y = Math.floor(i / 8), X = x - x % b, Y = y - y % b; let t = 0; range(b).forEach(u => range(b).forEach(v => { t += mu[(Y + v) * 8 + X + u]; })); return t / b / b; }), H0 = a => -a.reduce((t, v) => t + v * Math.log2(v), 0); s.g = H0(m) - H0(mu); s.d = mu.reduce((t, v, i) => t + v * Math.log2(v / m[i]), 0); const mx = Math.max(...mu); return m.map((v, i) => re(12 + (i % 8) * 22, 12 + Math.floor(i / 8) * 22, 21, 21, C, `opacity="${(.06 + .94 * Math.sqrt(v / mx)).toFixed(2)}"`)).join('') + tx(214, 56, 'entropy gained', 'start', M) + tx(214, 84, s.g.toFixed(6), 'start', I, 20) + tx(214, 126, 'information lost', 'start', M) + tx(214, 154, s.d.toFixed(6), 'start', I, 20); },
    say: (s, p) => `${s.g.toFixed(6)} bits both ways.` + (p.note ? ' ' + p.note : '')
  };

  // ---------- orbit ----------
  const kep = (m, n) => { const e = .6; let q = [1 - e, 0], v = [0, Math.sqrt((1 + e) / (1 - e))]; const h = 2 * Math.PI / n, ac = q => { const r = Math.hypot(...q) ** 3; return [-q[0] / r, -q[1] / r]; }, kd = (c, d) => { const a = ac(q); v = [v[0] + a[0] * c * h, v[1] + a[1] * c * h]; q = [q[0] + v[0] * d * h, q[1] + v[1] * d * h]; }; const c1 = 1 / (2 - 2 ** (1 / 3)), c0 = 1 - 2 * c1, T = [q], E = () => (v[0] ** 2 + v[1] ** 2) / 2 - 1 / Math.hypot(...q); let w = 0; for (let i = 0; i < n * 10; i++) { if (m === 'plain') { const a = ac(q); q = [q[0] + v[0] * h, q[1] + v[1] * h]; v = [v[0] + a[0] * h, v[1] + a[1] * h]; } else { const S = m === 'leap' ? [1] : [c1, c0, c1]; for (const z of S) { kd(z / 2, z); const a = ac(q); v = [v[0] + a[0] * z * h / 2, v[1] + a[1] * z * h / 2]; } } w = Math.max(w, Math.abs((E() + .5) / .5)); T.push(q); if (Math.hypot(...q) > 6) break; } return { T, w }; };
  V.orbit = {
    hint: 'Compare methods over ten orbits.',
    init: () => ({ n: 90, m: 'leap' }), ctl: () => [P('m', 'Method', [['plain', 'Obvious'], ['leap', 'Leapfrog'], ['four', 'Fourth order']]), R('n', 'Steps per orbit', 40, 300, 10)],
    draw: s => { const { T, w } = kep(s.m, s.n); s.w = w; return `<ellipse cx="184" cy="100" rx="96" ry="76.8" fill="none" stroke="${G}" stroke-width="4"/>` + pl(T.map(q => [241.6 + q[0] * 96, 100 - q[1] * 96]), s.m === 'plain' ? H : C, 1.3, 'none', 'opacity=".85"') + glow(241.6, 100, 6, '#fff'); },
    say: (s, p) => `Worst energy error over ten orbits: ${s.w > 1 ? 'more than 100%' : (s.w * 100).toPrecision(2) + '%'}.` + (p.note ? ' ' + p.note : '')
  };

  // ---------- stripes ----------
  const W = 96, HH = 54, film = [];
  const cook = k => { if (!film.length) { const r = rng(8); film.push(Float32Array.from(range(W * HH), () => (r() - .5) * .3)); } while (film.length <= k) { let u = film.at(-1).slice(); const lap = a => { const o = new Float32Array(W * HH); for (let y = 0; y < HH; y++) for (let x = 0; x < W; x++) o[y * W + x] = a[y * W + (x + 1) % W] + a[y * W + (x + W - 1) % W] + a[(y + 1) % HH * W + x] + a[(y + HH - 1) % HH * W + x] - 4 * a[y * W + x]; return o; }; for (let s = 0; s < 36; s++) { const a = lap(u), b = lap(a); for (let i = 0; i < u.length; i++) u[i] += .025 * (.35 * u[i] - (u[i] + 2 * a[i] + b[i]) - u[i] ** 3); } film.push(u); } return film[k]; };
  const shots = {};
  V.stripes = {
    hint: 'Let the pattern grow from noise. This is a real simulation of the equation in question.',
    init: () => ({ k: 9 }), ctl: () => [R('k', 'Time', 0, 24)],
    draw: s => { const url = shots[s.k] ||= (() => { const u = cook(s.k), c = document.createElement('canvas'); c.width = W; c.height = HH; const g = c.getContext('2d'), d = g.createImageData(W, HH); for (let i = 0; i < u.length; i++) { const v = Math.max(-1, Math.min(1, u[i] / .75)); const p = v > 0 ? [98 + 157 * v * .5, 176 + 60 * v, 255] : [98 + 160 * -v, 176 - 100 * -v, 255 - 210 * -v], b = .12 + .88 * Math.abs(v); d.data.set([p[0] * b, p[1] * b, p[2] * b, 255], i * 4); } g.putImageData(d, 0, 0); return c.toDataURL(); })(); return `<image href="${url}" x="4" y="2" width="352" height="196" preserveAspectRatio="none"/>`; },
    say: (s, p) => (s.k < 3 ? 'Mostly noise.' : s.k < 10 ? 'Stripes are choosing a direction.' : 'The pattern has settled.') + (p.note ? ' ' + p.note : '')
  };
}
