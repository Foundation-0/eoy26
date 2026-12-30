// Explorable pictures: networks, patterns, numbers.
{
  // ---------- network: how far news travels in few hops ----------
  const nets = {};
  const net = kind => nets[kind] ||= (() => {
    let nb, count;
    if (kind === 'real') { // rebuilt from three permutations of nine symbols (math0#478)
      const G3 = ['012453867', '630174528', '036471825'].map(s => [...s].map(Number)), id = '012345678', at = new Map([[id, 0]]), list = [id]; nb = [];
      for (let i = 0; i < list.length; i++) nb.push(G3.map(g => { const h = g.map(j => list[i][j]).join(''); if (!at.has(h)) { at.set(h, list.length); list.push(h); } return at.get(h); })); count = list.length;
    } else { const L = []; range(4).forEach(a => range(4).forEach(b => range(4).forEach(c => { if (a !== b && b !== c) L.push([a, b, c].join('')); }))); nb = L.map(w => range(4).filter(c => c !== +w[2]).map(c => L.indexOf(w[1] + w[2] + c))); count = L.length; }
    return { nb, count };
  })();
  const spread = (kind, root) => { const { nb, count } = net(kind), d = Array(count).fill(-1), par = Array(count), ring = [[root]]; d[root] = 0; for (let k = 0; ring[k].length; k++) { ring.push([]); for (const v of ring[k]) for (const u of nb[v]) if (d[u] < 0) { d[u] = k + 1; par[u] = v; ring[k + 1].push(u); } } ring.pop(); return { d, par, ring, count }; };
  V.network = {
    hint: 'Step the message outward, or tap any dot to send from there instead.',
    box: [560, 400],
    init: p => ({ k: p.k ?? 6, root: 0, play: false }),
    ctl: (s, p) => [R('k', 'Hops', 0, p.kind === 'real' ? 6 : 3), Play('Send a message', 'Pause')],
    tick: (s, dt, p) => { s.c = (s.c ?? 1) + dt * 1.4; const max = p.kind === 'real' ? 6 : 3; if (s.k >= max && s.c > 1) { s.k = 0; s.c = 0; } if (s.c > 1) { s.k++; s.c = 0; if (s.k >= max) s.play = false; } },
    draw: (s, p) => { const { par, ring, count } = spread(p.kind, s.root), pos = [], mx = ring.length - 1; let o = '';
      ring.forEach((r, k) => { const rad = k ? 26 + 160 * k / mx : 0; r.map(v => [v, k ? pos[par[v]].a : 0]).sort((a, b) => a[1] - b[1]).forEach(([v], i) => { const a = k ? (i + .5) / r.length * 6.2832 : 0; pos[v] = { a, x: 280 + rad * 1.42 * Math.cos(a), y: 200 + rad * Math.sin(a) }; }); });
      ring.forEach((r, k) => r.forEach(v => { if (k && k <= s.k) { const q = pos[par[v]]; o += li(q.x, q.y, pos[v].x, pos[v].y, C, k === s.k ? 1.2 : .6, `opacity="${k === s.k ? .75 : .3}"`); } }));
      ring.forEach((r, k) => r.forEach(v => { const q = pos[v]; o += ci(q.x, q.y, k === s.k ? 3.6 : 2.6, k > s.k ? G : k === s.k ? '#fff' : C, key(v)); })); return o + glow(pos[s.root].x, pos[s.root].y, 6, H); },
    tap: (s, k) => { s.root = +k; },
    say: (s, p) => { const { ring, count } = spread(p.kind, s.root), n = ring.slice(0, s.k + 1).reduce((t, r) => t + r.length, 0), ideal = range(s.k + 1).reduce((t, i) => t + 3 ** i, 0); return `${s.k} hop${s.k === 1 ? '' : 's'}: ${n} of ${count} reached (a collision-free tree would reach ${ideal}).` + (n === count ? ' Everyone has the message.' : '') + (p.note ? ' ' + p.note : ''); }
  };

  // ---------- rect: fill the grid, avoid the pattern ----------
  const wit = [27, 45, 54, 78, 113, 149, 170, 195, 216, 228, 284, 291, 325, 338, 360, 390, 393, 432, 519, 568, 585, 596, 610, 652, 658];
  const best = { 3: 6, 4: 9, 5: 12, 6: 16, 7: 21 };
  const badRect = (g, n) => { for (let a = 0; a < n; a++) for (let b = a + 1; b < n; b++) { const c = range(n).filter(x => g[a * n + x] && g[b * n + x]); if (c.length > 1) return [a * n + c[0], a * n + c[1], b * n + c[0], b * n + c[1]]; } };
  V.rect = {
    hint: 'Tap cells in the small puzzle. Then look at the real grid and test any two columns.',
    box: [560, 250],
    init: p => ({ mode: p.mode || 'small', n: 4, a: 0, b: 1, g: { 0: 1, 1: 1, 5: 1, 6: 1, 10: 1 } }),
    ctl: () => [P('mode', 'Show', [['small', 'Try it yourself'], ['real', 'The real 10 × 25 grid']]), R('n', 'Puzzle size', 3, 7), R('a', 'Test column', 0, 24, 1, x => x + 1), R('b', 'against column', 0, 24, 1, x => x + 1), B('Clear', s => { s.g = {}; })],
    on: (s, k) => { if (k === 'n') s.g = {}; if (k === 'a' || k === 'b') s.mode = 'real'; if (k === 'n') s.mode = 'small'; },
    draw: (s, p) => { let o = ''; if (s.mode === 'real') { range(25).forEach(c => range(10).forEach(r => { const on = wit[c] >> r & 1, sel = c === s.a || c === s.b, both = s.a !== s.b && (wit[s.a] & wit[s.b]) >> r & 1; o += re(18 + c * 21, 18 + r * 21.5, 17, 17.5, on ? sel ? both ? '#fff' : C : C : Z, `rx="2" opacity="${on && !sel ? .45 : 1}"`); })); return o + [s.a, s.b].map(c => re(15 + c * 21, 14, 23, 220, 'none', `stroke="${C}" rx="3"`)).join(''); }
      const n = s.n, z = 224 / n, bad = badRect(s.g, n) || []; range(n * n).forEach(i => { o += re(14 + (i % n) * z, 13 + Math.floor(i / n) * z, z - 5, z - 5, bad.includes(i) ? H : s.g[i] ? C : Z, `rx="3" stroke="${G}" ${key(i)}`); }); const c = Object.values(s.g).filter(Boolean).length;
      return o + tx(270, 70, 'Marks placed', 'start', M, 15) + tx(270, 116, c, 'start', bad.length ? H : I, 42) + tx(270, 160, 'Best possible', 'start', M, 15) + tx(270, 200, best[n], 'start', C, 36); },
    tap: (s, k) => { s.g[k] = !s.g[k]; },
    say: (s, p) => { if (s.mode === 'real') { const m = s.a === s.b ? 0 : wit[s.a] & wit[s.b]; let c = 0; for (let x = m; x; x &= x - 1) c++; return `100 marks. Columns ${s.a + 1} and ${s.b + 1} share ${c} row${c === 1 ? '' : 's'}; the rule here is that no two columns may share three. The guess said 102 marks would fit. The proof says 100 is the limit.`; } const c = Object.values(s.g).filter(Boolean).length; return badRect(s.g, s.n) ? 'Rectangle. The four red corners break the rule.' : c === best[s.n] ? `${c} marks and no rectangle. That is the proven maximum.` : `${c} marks, no rectangle yet. ${best[s.n]} is possible.`; }
  };

  // ---------- sidon: every sum different ----------
  const cls = `6 10 30 36 44 71 92 107 108 110 117 139 150 162 167|7 34 46 49 53 55 69 93 98 106 123 124 134 156|9 17 18 43 66 70 80 82 85 102 113 120 126 171|12 13 15 21 89 99 112 119 137 148 152 169 174|14 19 23 37 50 88 103 104 114 138 144 146 163 166|16 20 28 29 61 63 81 84 91 130 135 141 157 172|22 39 51 65 72 74 87 90 121 127 131 132 151 159|24 27 35 42 56 78 79 95 105 136 140 145 164 170|25 40 52 59 60 62 83 100 111 116 125 129 155 161|26 31 54 64 67 75 76 94 101 118 133 147 149 153|2 8 32 41 48 68 96 109 154 158 168 176 179|1 4 5 38 45 47 57 73 122 128 143 160 173|3 11 33 58 77 86 97 115 142 165 175 177 178`.split('|').map(l => l.split(' ').map(Number));
  const clash = (A, x) => { const S = new Map(); A.forEach((a, i) => A.slice(i).forEach(b => S.set(a + b, [a, b]))); for (const y of [...A, x]) if (S.has(x + y)) return [x, y, ...S.get(x + y)]; const D2 = A.map(y => x + y); const i = D2.findIndex((v, i) => D2.indexOf(v) !== i); return i < 0 ? null : [x, A[i], x, A[i]]; };
  V.sidon = {
    hint: 'Choose a box, then tap any other number to try to squeeze it in.',
    box: [560, 330], scroll: true,
    init: () => ({ c: 1, x: 14 }),
    ctl: () => [R('c', 'Box', 1, 13), R('x', 'Number to try', 1, 179)],
    draw: s => { const A = cls[s.c - 1], bad = A.includes(s.x) ? [] : clash(A, s.x) || []; return range(179).map(i => { const n = i + 1, x = 8 + (i % 18) * 30.4, y = 8 + Math.floor(i / 18) * 31.6, on = A.includes(n), t = n === s.x; return `<g ${key(n)}>${re(x, y, 27, 28, t && !on ? bad.length ? H : '#fff' : on ? C : Z, `rx="3" ${bad.includes(n) && !t ? `stroke="${H}" stroke-width="3"` : ''}`)}${tx(x + 13.5, y + 19, n, 'middle', on || t ? D : M, 12.5)}</g>`; }).join(''); },
    tap: (s, k) => { s.x = +k; },
    say: s => { const A = cls[s.c - 1]; if (A.includes(s.x)) return `Box ${s.c} holds ${A.length} numbers and all ${A.length * (A.length + 1) / 2} of their pair sums differ. Checked just now, in your browser.`; const b = clash(A, s.x); return b ? `${s.x} does not fit: ${b[0]} + ${b[1]} = ${b[2]} + ${b[3]}.` : `${s.x} fits in box ${s.c}. Of the 2,148 single moves possible, the authors’ checker found this is the only one that works.`; }
  };

  // ---------- rado: two colours cannot escape an equation ----------
  const hitRado = (c, k, N) => { for (let w = 1; w <= N; w++) for (let z = 1; z <= N; z++) if (z !== w && c[z] === c[w]) { const t = z + k * w; for (let x = Math.max(1, t - N); 2 * x < t; x++) { const y = t - x; if (y <= N && c[x] === c[w] && c[y] === c[w] && new Set([x, y, z, w]).size === 4) return [x, y, z, w]; } } };
  V.rado = {
    hint: 'Tap numbers to flip their colour and try to survive. Then see the best possible colouring.',
    init: p => ({ N: p.N, c: range(p.N + 2).map(i => i <= p.cut ? 1 : 0) }),
    ctl: (s, p) => [R('N', 'Count up to', 10, p.N + 1), B('Best colouring', (s, p) => { s.c = range(p.N + 2).map(i => i <= p.cut ? 1 : 0); }), B('Shuffle', s => { s.c = s.c.map(() => Math.random() < .5 ? 1 : 0); })],
    draw: (s, p) => { const b = hitRado(s.c, p.k, s.N) || [], w = 9; return range(s.N).map(i => { const n = i + 1, x = 26 + (i % w) * 38.5, y = 20 + Math.floor(i / w) * 36, bad = b.includes(n); return `<g ${key(n)}>${bad ? ci(x, y, 17, 'none', 'stroke="#fff" stroke-width="2.5"') : ''}${ci(x, y, 13.5, s.c[n] ? H : C)}${tx(x, y + 4.5, n, 'middle', D, 12.5)}</g>`; }).join(''); },
    tap: (s, k) => { s.c[k] = s.c[k] ? 0 : 1; },
    say: (s, p) => { const b = hitRado(s.c, p.k, s.N); return b ? `Caught: ${b[0]} + ${b[1]} = ${b[2]} + ${p.k} × ${b[3]}, all one colour.` : `Safe up to ${s.N}. ${s.N === p.N ? `This is as far as anyone can go: at ${p.N + 1} every colouring fails.` : ''}`; }
  };

  // ---------- dominate: watchers and strangers ----------
  const cube = range(8).map(i => [1, 2, 4].reduce((m, b) => m | 1 << (i ^ b), 0));
  const pop = x => { let c = 0; for (; x; x &= x - 1) c++; return c; };
  const tally = (adj, k, L) => { let d = 0, q = 0; for (let S = 0; S < 256; S++) { let dom = true, ind = true; for (let v = 0; v < 8; v++) { if (S >> v & 1) { if (adj[v] & S) ind = false; } else if (pop(adj[v] & S) < k) dom = false; } const w = L ** pop(S); if (dom) d += w; if (ind) q += w; } return [d, q]; };
  V.dominate = {
    hint: 'Tap one person, then another, to add or cut a friendship. Try to make watchers win.',
    init: p => ({ adj: [...cube], k: 3, sel: null, L: 1 }),
    ctl: (s, p) => [R('k', 'Friends needed inside', 1, 5), ...(p.lam ? [R('L', 'Weight per member', .5, 1.5, .01, x => x.toFixed(2))] : []), B('Everyone has three friends', s => { s.adj = [...cube]; s.k = 3; }), B('The k = 4 rule-breaker', s => { s.adj = range(8).map(i => i < 6 ? 63 & ~(1 << i) : 192 & ~(1 << i)); s.k = 4; })],
    draw: s => { const P0 = range(8).map(i => [110 + 84 * Math.cos(i * Math.PI / 4 - .39), 100 + 84 * Math.sin(i * Math.PI / 4 - .39)]); let o = ''; range(8).forEach(i => range(i).forEach(j => { if (s.adj[i] >> j & 1) o += li(...P0[i], ...P0[j], C, 1.8, 'opacity=".75"'); })); P0.forEach(([x, y], i) => { o += `<g ${key(i)} data-n="Person ${i + 1}">${ci(x, y, 20, 'transparent')}${s.sel === i ? glow(x, y, 9, H) : glow(x, y, 7, '#fff')}</g>`; });
      const [d, q] = tally(s.adj, s.k, s.L), m = Math.max(d, q); return o + tx(226, 50, 'Watchers', 'start', H) + re(226, 58, 124 * d / m, 12, H) + tx(226, 88, f1(d), 'start', I, 17) + tx(226, 124, 'Strangers', 'start', C) + re(226, 132, 124 * q / m, 12, C) + tx(226, 162, f1(q), 'start', I, 17); },
    tap: (s, k) => { k = +k; if (s.sel == null) s.sel = k; else { if (s.sel !== k) { s.adj[s.sel] ^= 1 << k; s.adj[k] ^= 1 << s.sel; } s.sel = null; } },
    say: (s, p) => { const [d, q] = tally(s.adj, s.k, s.L), av = s.adj.reduce((t, a) => t + pop(a), 0) / 8; return `Average friends: ${av.toFixed(2)}. ` + (av > s.k ? `That is above ${s.k}, so the rule makes no promise here.` : d > q + 1e-9 ? `Watchers win ${f1(d)} to ${f1(q)}: with ${s.k} the rule is broken.` : Math.abs(d - q) < 1e-9 ? 'A perfect tie.' : 'Strangers win, as the theorem says they must.') + (p.note ? ' ' + p.note : ''); }
  };

  // ---------- subsets: families that respect a rule ----------
  const SB = range(16).filter(m => m && m < 15), lay = [0, 4, 6, 4];
  const pos4 = m => { const z = pop(m), same = SB.filter(x => pop(x) === z), i = same.indexOf(m); return [180 + (i - (same.length - 1) / 2) * 52, 172 - (z - 1) * 68]; };
  const inc = (a, b) => (a & b) === a || (a & b) === b;
  const illegal = F => { for (const a of F) for (const b of F) if (a !== b && (a & b) === a) { const c = F.find(c => c !== a && c !== b && !inc(a, c) && !inc(b, c)); if (c) return [a, b, c]; } };
  V.subsets = {
    hint: 'Tap teams to choose them. Can you get above 1 without breaking the rule?',
    init: () => ({ f: [3, 5, 6, 9, 10, 12] }),
    ctl: () => [B('Clear', s => { s.f = []; }), B('Show a heaviest family', s => { s.f = [1, 2, 3, 7, 11]; })],
    draw: s => { let o = ''; SB.forEach(a => SB.forEach(b => { if (pop(b) === pop(a) + 1 && (a & b) === a) { const on = s.f.includes(a) && s.f.includes(b); o += li(...pos4(a), ...pos4(b), on ? C : G, on ? 2.5 : 1); } })); const bad = illegal(s.f) || []; SB.forEach(m => { const [x, y] = pos4(m), on = s.f.includes(m); o += `<g ${key(m)} data-n="Team ${[...'ABCD'].filter((c, i) => m >> i & 1).join('')}">${re(x - 21, y - 14, 42, 28, bad.includes(m) ? H : on ? C : Z, `rx="14" stroke="${G}"`)}${tx(x, y + 5, [...'ABCD'].filter((c, i) => m >> i & 1).join(''), 'middle', on ? D : M, 13)}</g>`; }); return o; },
    tap: (s, k) => { k = +k; s.f = s.f.includes(k) ? s.f.filter(x => x !== k) : [...s.f, k]; },
    say: (s, p) => { const w = s.f.reduce((t, m) => t + 1 / [0, 4, 6, 4][pop(m)], 0), b = illegal(s.f), n = m => [...'ABCD'].filter((c, i) => m >> i & 1).join(''); return `Weight ${w.toFixed(3)}. ` + (b ? `Rule broken: ${n(b[0])} sits inside ${n(b[1])}, but ${n(b[2])} is unrelated to both.` : w > 1.16 ? 'Legal, and the heaviest possible for four people: 1 + 1/6.' : 'Legal so far.') + (p.note ? ' ' + p.note : ''); }
  };

  // ---------- oddloop: how much must you cut ----------
  V.oddloop = {
    hint: 'Change the length of the loop and the size of each group. The red bundle is what has to be cut.',
    init: () => ({ g: 5, b: 3 }), ctl: () => [R('g', 'Shortest odd loop', 5, 15, 2), R('b', 'People per group', 1, 4)],
    draw: s => { const P0 = range(s.g).map(i => range(s.b).map(j => { const a = i / s.g * 6.2832 - 1.57, r = 62 + j * 11; return [180 + 1.5 * r * Math.cos(a), 100 + r * Math.sin(a) * .95]; })); let o = ''; P0.forEach((A, i) => A.forEach(a => P0[(i + 1) % s.g].forEach(b => { o += li(...a, ...b, i ? C : H, i ? .9 : 1.8, i ? 'opacity=".6"' : ''); }))); P0.forEach((A, i) => A.forEach(a => { o += ci(...a, 4, i % 2 ? '#fff' : C); })); return o; },
    say: (s, p) => { const N = s.g * s.b; return `${N} people, shortest odd loop ${s.g}. Cut ${s.b * s.b} friendships: that is N²/g² = ${N}²/${s.g}².` + (p.note ? ' ' + p.note : ''); }
  };

  // ---------- brouwer: a network's loudest notes ----------
  const eig = A => { A = A.map(r => [...r]); const n = A.length; for (let it = 0; it < 60; it++) for (let p = 0; p < n; p++) for (let q = p + 1; q < n; q++) { if (Math.abs(A[p][q]) < 1e-13) continue; const t = (A[q][q] - A[p][p]) / (2 * A[p][q]), z = Math.sign(t || 1) / (Math.abs(t) + Math.sqrt(t * t + 1)), c = 1 / Math.sqrt(z * z + 1), s = z * c; for (let k = 0; k < n; k++) { const a = A[k][p], b = A[k][q]; A[k][p] = c * a - s * b; A[k][q] = s * a + c * b; } for (let k = 0; k < n; k++) { const a = A[p][k], b = A[q][k]; A[p][k] = c * a - s * b; A[q][k] = s * a + c * b; } } return A.map((r, i) => r[i]).sort((a, b) => b - a); };
  const gap = p => { const r2 = Math.SQRT2, e = eig([[p + 2, -Math.sqrt(p), -r2, 0], [-Math.sqrt(p), 1, 0, 0], [-r2, 0, 2, -r2], [0, 0, -r2, 2]]).concat(2).sort((a, b) => b - a); return p + 4 + 3 - e[0] - e[1]; };
  V.brouwer = {
    hint: 'Hang more dots off one corner and watch the gap fall towards the line it never reaches.',
    init: () => ({ p: 6 }), ctl: () => [R('p', 'Dots hanging off one corner', 0, 60)],
    draw: s => { let o = ''; const sq = [[70, 60], [110, 100], [70, 140], [30, 100]]; range(4).forEach(i => { o += li(...sq[i], ...sq[(i + 1) % 4], C, 2); }); range(s.p).forEach(i => { const a = -1.45 + 2.9 * (s.p > 1 ? i / (s.p - 1) : .5); o += li(110, 100, 110 + 48 * Math.cos(a), 100 + 74 * Math.sin(a), C, .8) + ci(110 + 48 * Math.cos(a), 100 + 74 * Math.sin(a), 2, I); }); sq.forEach(q => { o += glow(...q, 4, '#fff'); }); const y = v => 190 - v * 95, lim = 2 - Math.SQRT2; o += li(180, y(lim), 350, y(lim), H, 1.5, 'stroke-dasharray="4 4"') + tx(350, y(lim) + 18, '2 − √2', 'end', H) + pl(range(61).map(i => [182 + i * 2.75, y(gap(i))]), C) + glow(182 + s.p * 2.75, y(gap(s.p)), 4, '#fff'); return o + tx(182, 20, 'gap to the limit', 'start', M); },
    say: s => `Gap ${gap(s.p).toFixed(4)}. The limit is 2 − √2 = 0.5858: every such network stays above it, and none reaches it.`
  };

  // ---------- tournament ----------
  const tri = b => { let c = 0; range(7).forEach(i => range(i).forEach(j => range(j).forEach(k => { const x = b(i, j), y = b(j, k), z = b(k, i); if (x === y && y === z) c++; }))); return c; };
  V.tournament = {
    hint: 'Tap a line to flip a result. Try to beat the carousel.',
    init: () => ({ w: Object.fromEntries(range(7).flatMap(i => range(7).filter(j => j > i).map(j => [i + '-' + j, j - i <= 3 ? 1 : 0]))) }),
    ctl: () => [B('Carousel', s => { s.w = V.tournament.init().w; }), B('Shuffle', s => { for (const k in s.w) s.w[k] = Math.random() < .5 ? 1 : 0; })],
    draw: s => { const P0 = range(7).map(i => [120 + 84 * Math.sin(i / 7 * 6.2832), 102 - 84 * Math.cos(i / 7 * 6.2832)]); let o = ''; for (const k in s.w) { let [i, j] = k.split('-').map(Number); if (!s.w[k]) [i, j] = [j, i]; const [a, b] = P0[i], [c, d] = P0[j]; o += `<g ${key(k)} data-n="Player ${i + 1} beats player ${j + 1}">${li(a, b, c, d, 'transparent', 12)}${arrow(a + (c - a) * .1, b + (d - b) * .1, a + (c - a) * .88, b + (d - b) * .88, C, 1.4)}</g>`; } P0.forEach(q => { o += glow(...q, 5, '#fff'); }); const n = tri((i, j) => i > j ? !s.w[j + '-' + i] : !!s.w[i + '-' + j]); s.n = n; return o + tx(240, 70, 'Loops of three', 'start', M) + tx(240, 112, n, 'start', n === 14 ? C : I, 36) + tx(240, 138, 'most possible: 14', 'start', M); },
    tap: (s, k) => { s.w[k] ^= 1; },
    say: (s, p) => (s.n === 14 ? 'Fourteen loops: the maximum for seven players.' : `${s.n} loops of three.`) + (p.note ? ' ' + p.note : '')
  };

  // ---------- ramsey ----------
  const mono = (e, n) => { for (let i = 0; i < n; i++) for (let j = 0; j < i; j++) for (let k = 0; k < j; k++) { const a = e[j + '-' + i], b = e[k + '-' + j], c = e[k + '-' + i]; if (a === b && b === c) return [j + '-' + i, k + '-' + j, k + '-' + i]; } };
  V.ramsey = {
    hint: 'Tap lines to change colour and avoid a one-colour triangle. Five is possible. Six is not.',
    init: () => ({ n: 5, e: Object.fromEntries(range(6).flatMap(i => range(i).map(j => [j + '-' + i, (i - j) % 2]))) }),
    ctl: () => [R('n', 'People', 4, 6), B('Shuffle', s => { for (const k in s.e) s.e[k] = Math.random() < .5 ? 1 : 0; }), B('Show the answer for five', s => { s.n = 5; range(5).forEach(i => range(i).forEach(j => { s.e[j + '-' + i] = [1, 4].includes(i - j) ? 1 : 0; })); })],
    draw: s => { const P0 = range(s.n).map(i => [180 + 120 * Math.sin(i / s.n * 6.2832), 102 - 86 * Math.cos(i / s.n * 6.2832)]), bad = mono(s.e, s.n) || []; let o = ''; range(s.n).forEach(i => range(i).forEach(j => { const k = j + '-' + i, c = s.e[k] ? C : H; o += `<g ${key(k)} data-n="Pair ${j + 1} and ${i + 1}">${li(...P0[i], ...P0[j], 'transparent', 14)}${bad.includes(k) ? li(...P0[i], ...P0[j], c, 10, 'opacity=".35"') : ''}${li(...P0[i], ...P0[j], c, bad.includes(k) ? 4 : 1.8)}</g>`; })); return o + P0.map(q => glow(...q, 6, '#fff')).join(''); },
    tap: (s, k) => { s.e[k] ^= 1; },
    say: (s, p) => { const b = mono(s.e, s.n); return (b ? `One-colour triangle (${s.e[b[0]] ? 'friends' : 'strangers'}).` : 'No one-colour triangle. You escaped.') + (s.n === 6 && b ? ' With six you can never escape.' : '') + (p.note ? ' ' + p.note : ''); }
  };

  // ---------- balance: rows that cancel perfectly ----------
  V.balance = {
    hint: 'Tap an arrow to turn it. Get every pair of rows to cancel.',
    init: p => { const n = p.n || 4; return { a: range(n * n).map(i => (i * 7 + (i >> 1)) % (p.q || 2)), z: {} }; },
    ctl: (s, p) => [B('Show a solution', (s, p) => { const n = p.n || 4, q = p.q || 2; s.a = range(n * n).map(i => { const r = Math.floor(i / n), c = i % n; return q === 2 ? (pop(r & c) & 1) : (r * c) % q; }); })],
    draw: (s, p) => { const n = p.n || 4, q = p.q || 2, z = 176 / n; let o = ''; range(n * n).forEach(i => { const x = 14 + (i % n) * z + z / 2, y = 12 + Math.floor(i / n) * z + z / 2, a = s.a[i] / q * 6.2832 - 1.5708, r = z * .3, c = s.a[i] ? s.a[i] === 1 ? H : I : C; o += `<g ${key(i)} data-n="Row ${Math.floor(i / n) + 1}, column ${i % n + 1}">${re(x - z / 2 + 2, y - z / 2 + 2, z - 4, z - 4, Z, `stroke="${G}" rx="3"`)}${arrow(x - r * Math.cos(a), y - r * Math.sin(a), x + r * Math.cos(a), y + r * Math.sin(a), c, 2.5)}</g>`; }); let k = 0; const D3 = V.balance.dots(s, n, q); D3.forEach(([i, j, v]) => { const y = 22 + k++ * (168 / D3.length); o += tx(208, y + 6, `rows ${i + 1} & ${j + 1}`, 'start', M, 12.5) + re(280, y - 4, 68, 11, Z) + re(280, y - 4, 68 * v / n, 11, H) + (v < 1e-9 ? glow(287, y + 1, 3.5, C) : ''); }); return o; },
    dots: (s, n, q) => range(n).flatMap(i => range(i).map(j => { let x = 0, y = 0; range(n).forEach(c => { const a = (s.a[i * n + c] - s.a[j * n + c]) / q * 6.2832; x += Math.cos(a); y += Math.sin(a); }); const v = Math.hypot(x, y); return [j, i, v < 1e-9 ? 0 : v]; })),
    tap: (s, k, p) => { s.a[k] = (s.a[k] + 1) % (p.q || 2); },
    say: (s, p) => { const n = p.n || 4, d = V.balance.dots(s, n, p.q || 2), k = d.filter(x => !x[2]).length; return `${k} of ${d.length} pairs of rows cancel exactly.` + (k === d.length ? ' Perfectly balanced.' : '') + (p.note ? ' ' + p.note : ''); }
  };

  // ---------- corr: a pattern against its own echo ----------
  const bark = [1, 1, 1, 1, 1, 0, 0, 1, 1, 0, 1, 0, 1];
  V.corr = {
    hint: 'Slide the echo.',
    init: () => ({ s: 0 }), ctl: () => [R('s', 'Shift', 0, 12)],
    draw: s => { let o = tx(12, 18, 'signal', 'start', M) + tx(12, 108, 'echo', 'start', M); bark.forEach((b, i) => { o += re(16 + i * 13.3, 24, 11, 22, b ? C : Z, `stroke="${G}"`) + re(16 + (i + s.s) * 13.3, 72, 11, 22, b ? C : Z, `stroke="${G}"`); if (bark[i + s.s] !== undefined) o += re(16 + (i + s.s) * 13.3, 52, 11, 14, bark[i + s.s] === b ? '#fff' : H, 'opacity=".9"'); }); const v = k => bark.reduce((t, b, i) => bark[i + k] === undefined ? t : t + (bark[i + k] === b ? 1 : -1), 0); range(13).forEach(k => { const h = v(k) * 5.5; o += re(16 + k * 25.5, 184 - Math.max(h, 0), 16, Math.abs(h) || 1.5, k === s.s ? '#fff' : C); }); return o; },
    say: (s, p) => { const v = bark.reduce((t, b, i) => bark[i + s.s] === undefined ? t : t + (bark[i + s.s] === b ? 1 : -1), 0); return `Shift ${s.s}: score ${v}.` + (s.s ? '' : ' A perfect match, only when lined up.') + (p.note ? ' ' + p.note : ''); }
  };

  // ---------- laver: a strange multiplication ----------
  const LT = (() => { const N = 8, T = range(9).map(() => Array(9).fill(0)); range(8).forEach(b => { T[N][b + 1] = b + 1; }); for (let a = 7; a >= 1; a--) { T[a][1] = a + 1; for (let b = 2; b <= 8; b++) T[a][b] = T[T[a][b - 1]][a + 1]; } return T; })();
  V.laver = {
    hint: 'Choose a, b and c. The two sides always agree.',
    init: () => ({ a: 2, b: 3, c: 5 }), ctl: () => [R('a', 'a', 1, 8), R('b', 'b', 1, 8), R('c', 'c', 1, 8)],
    draw: s => { let o = ''; range(8).forEach(i => range(8).forEach(j => { const v = LT[i + 1][j + 1], on = i + 1 === s.a && j + 1 === LT[s.b][s.c]; o += re(12 + j * 23, 10 + i * 23, 21, 21, on ? '#fff' : C, `opacity="${on ? 1 : .1 + v * .085}" rx="2"`) + tx(22.5 + j * 23, 25.5 + i * 23, v, 'middle', on || v > 5 ? D : I, 12.5); })); const bc = LT[s.b][s.c], l = LT[s.a][bc], ab = LT[s.a][s.b], ac = LT[s.a][s.c]; return o + tx(212, 46, `a∘(b∘c) = ${s.a}∘${bc}`, 'start', M) + tx(212, 78, l, 'start', C, 28) + tx(212, 122, `(a∘b)∘(a∘c) = ${ab}∘${ac}`, 'start', M) + tx(212, 154, LT[ab][ac], 'start', C, 28); },
    say: (s, p) => `Both sides give ${LT[s.a][LT[s.b][s.c]]}. All 512 choices agree.` + (p.note ? ' ' + p.note : '')
  };

  // ---------- fill: complete the table ----------
  const rr = [1, 2, 3, 5], cc = [2, 3, 4, 7];
  const known = v => { const K = new Set(v); for (let ch = true; ch;) { ch = false; range(16).forEach(i => { if (K.has(i)) return; const r = i >> 2, c = i & 3; for (const r2 of range(4)) for (const c2 of range(4)) if (r2 !== r && c2 !== c && K.has(r * 4 + c2) && K.has(r2 * 4 + c) && K.has(r2 * 4 + c2)) { K.add(i); ch = true; return; } }); } return K; };
  V.fill = {
    hint: 'Tap cells to hide or reveal them. White numbers are worked out, not given.',
    init: () => ({ v: [0, 1, 5, 6, 10, 11, 15] }), ctl: () => [B('Reveal only a diagonal', s => { s.v = [0, 5, 10, 15]; }), B('Reveal a chain', s => { s.v = [0, 1, 5, 6, 10, 11, 15]; })],
    draw: s => { const K = known(s.v); return range(16).map(i => { const x = 90 + (i & 3) * 46, y = 10 + (i >> 2) * 46, g = s.v.includes(i), k = K.has(i); return `<g ${key(i)}>${re(x, y, 42, 42, g ? C : Z, `rx="3" stroke="${k ? C : G}"`)}${tx(x + 21, y + 27, k ? rr[i >> 2] * cc[i & 3] : '?', 'middle', g ? D : k ? '#fff' : M, 17)}</g>`; }).join(''); },
    tap: (s, k) => { k = +k; s.v = s.v.includes(k) ? s.v.filter(x => x !== k) : [...s.v, k]; },
    say: (s, p) => { const K = known(s.v).size; return `${s.v.length} cells given, ${K - s.v.length} worked out, ${16 - K} still unknowable.` + (p.note ? ' ' + p.note : ''); }
  };

  // ---------- loop: averages that go round ----------
  V.loop = {
    hint: 'Add places to the loop.',
    init: () => ({ k: 5 }), ctl: () => [R('k', 'Places on the loop', 3, 16)],
    draw: s => { const P0 = range(s.k).map(i => [120 + 80 * Math.sin(i / s.k * 6.2832), 100 - 80 * Math.cos(i / s.k * 6.2832)]); let o = ''; P0.forEach((a, i) => { const b = P0[(i + 1) % s.k]; o += arrow(a[0] + (b[0] - a[0]) * .18, a[1] + (b[1] - a[1]) * .18, a[0] + (b[0] - a[0]) * .8, a[1] + (b[1] - a[1]) * .8, C, 3 * (1 - 1 / s.k)); }); P0.forEach(q => { o += glow(...q, 5, '#fff'); }); return o + tx(236, 60, 'most it can lean forward', 'start', M, 11.5) + tx(236, 96, Math.round(1000 * (1 - 1 / s.k)) / 10 + '%', 'start', C, 28) + re(236, 112, 112, 10, Z) + re(236, 112, 112 * (1 - 1 / s.k), 10, C); },
    say: (s, p) => `${s.k} places: up to ${s.k - 1}/${s.k} forward, and it takes exactly ${s.k} reversible processes in the mix to approach it.` + (p.note ? ' ' + p.note : '')
  };
  V.leak = {
    hint: 'Change the two leaks. The red area is the error after two steps.',
    init: () => ({ a: 40, b: 30 }), ctl: () => [R('a', 'Detail leaking out', 0, 100, 1, x => x + '%'), R('b', 'Detail leaking back', 0, 100, 1, x => x + '%')],
    draw: s => re(14, 14, 160, 172, Z, `stroke="${G}"`) + re(14, 186 - 1.72 * s.b, 1.6 * s.a, 1.72 * s.b, H) + tx(210, 80, 'error', 'start', M) + tx(210, 116, (s.a * s.b / 100).toFixed(1) + '%', 'start', I, 30),
    say: s => `${s.a}% × ${s.b}% = ${(s.a * s.b / 100).toFixed(1)}%. Stop either leak and the coarse model is exact.`
  };

  // ---------- lock: what rests on what ----------
  const dep = [[], [], [0], [0, 1], [1], [2, 3], [3, 4]], lp = [[90, 170], [270, 170], [60, 102], [180, 102], [300, 102], [120, 34], [240, 34]];
  V.lock = {
    hint: 'Tap any block to change it and see what has to be checked again.',
    init: () => ({ c: 0 }), ctl: () => [B('Nothing changed', s => { s.c = null; })],
    draw: (s, p) => { const n = p.names || ['Definition A', 'Definition B', 'Lemma 1', 'Lemma 2', 'Lemma 3', 'Theorem 1', 'Theorem 2'], bad = V.lock.hit(s.c); let o = ''; dep.forEach((d, i) => d.forEach(j => { o += li(lp[i][0], lp[i][1] + 14, lp[j][0], lp[j][1] - 14, bad.has(i) && bad.has(j) ? H : G, 2); })); lp.forEach(([x, y], i) => { const me = i === s.c, b = bad.has(i); o += `<g ${key(i)} data-n="${esc(n[i])}">${re(x - 53, y - 16, 106, 32, me ? H : Z, `rx="4" stroke="${b ? H : C}" stroke-width="1.6"`)}${tx(x, y + 5, n[i], 'middle', me ? D : I, 12.5)}</g>`; }); return o; },
    hit: c => { const b = new Set(c == null ? [] : [c]); dep.forEach((d, i) => { if (d.some(j => b.has(j))) b.add(i); }); return b; },
    tap: (s, k) => { s.c = +k; },
    say: (s, p) => { const n = V.lock.hit(s.c).size; return (n ? `One block changed. ${n - 1} more rest${n === 2 ? 's' : ''} on it and must be checked again.` : 'Everything stands as checked.') + (p.note ? ' ' + p.note : ''); }
  };
}
