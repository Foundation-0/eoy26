// Explorable pictures: teams that must meet, discs, spacing, rulers, tickets, loops, webs of bars, level tables, runners, equal angles, octonions, rounding and friends.
{
  const comb = (n, k) => { const out = [], go = (a, i) => { if (a.length === k) out.push(a); else for (let j = i; j < n; j++) go([...a, j], j + 1); }; go([], 0); return out; };
  const seat = (i, n, r = 82, x = 100, y = 100) => [x + r * Math.sin(i / n * 6.2832), y - r * Math.cos(i / n * 6.2832)];

  // ---------- meet: every two teams share somebody (teams of three) ----------
  const FAM = { star: t => t[0] === 0, two: t => t.filter(i => i < 3).length > 1, five: t => t[2] < 5 };
  V.meet = {
    hint: 'Change the rule for picking teams, then make the crowd larger.',
    init: () => ({ n: 7, f: 'five' }),
    ctl: () => [P('f', 'Which teams of three', [['star', 'All with one captain'], ['two', 'Two of three leaders'], ['five', 'Only the first five people']]), R('n', 'People', 7, 14)],
    draw: s => { const T = comb(s.n, 3).filter(FAM[s.f]), deg = range(s.n).map(i => T.filter(t => t.includes(i)).length).sort((a, b) => b - a), cap = s.n - 2, mx = Math.max(...deg, cap + 1), Y = v => 168 - Math.sqrt(v / mx) * 138, w = 336 / s.n; s.T = T.length; s.d = deg[4]; s.cap = cap;
      return deg.map((d, i) => re(12 + i * w, Y(d), w - 5, 168 - Y(d), i === 4 ? d > cap ? H : '#fff' : C, i === 4 ? '' : 'opacity=".55"') + tx(12 + i * w + (w - 5) / 2, Y(d) - 5, d, 'middle', I, 12)).join('') + li(8, Y(cap), 352, Y(cap), H, 1.5, 'stroke-dasharray="4 4"') + tx(350, Y(cap) - 6, 'limit ' + cap, 'end', H, 12) + tx(12, 190, 'people, busiest first', 'start', M, 12) + tx(12 + 4.4 * w, 190, s.n > 9 ? '5th' : 'fifth', 'middle', '#fff', 12); },
    say: s => `${s.T} teams, and every two of them share somebody. The fifth busiest person is in ${s.d}; the limit is ${s.cap}. ` + (s.d > s.cap ? 'With only seven people the limit can be broken. The theorem covers nine or more.' : s.n < 9 ? 'For teams of three the theorem covers nine people or more.' : 'From nine people on, no choice of teams breaks it.')
  };

  // ---------- discs: pushing discs apart ----------
  const DISC = [[-34, -12, 26], [-6, 18, 30], [20, -16, 24], [44, 12, 28], [-62, 20, 20], [4, -44, 18]];
  const spreadDiscs = q => DISC.map(([x, y, r]) => [180 + x * q, 100 + y * q * .8, r]);
  V.discs = {
    hint: 'Push the discs apart and watch the area they cover together.',
    init: () => ({ q: 40 }), ctl: () => [R('q', 'Distance apart', 20, 200, 1, x => x + '%')],
    draw: s => { const D0 = spreadDiscs(s.q / 100); let n = 0; for (let x = 0; x < 360; x += .5) { let top = -1e9; D0.map(([a, b, r]) => [b, r * r - (x - a) ** 2]).filter(q => q[1] > 0).map(([b, h]) => [b - Math.sqrt(h), b + Math.sqrt(h)]).sort((u, v) => u[0] - v[0]).forEach(([u, v]) => { n += Math.max(0, v - Math.max(u, top)) / 2; top = Math.max(top, v); }); } s.a = n; return D0.map(([x, y, r]) => ci(x, y, r, C, `opacity=".28"`) + ci(x, y, r, 'none', `stroke="${C}" stroke-width="1.5"`)).join('') + D0.map(d => ci(d[0], d[1], 2.5, '#fff')).join(''); },
    say: (s, p) => `Together the discs cover about ${num(Math.round(s.a / 50) * 50)} square units. Moving every pair further apart never makes that smaller.` + (p.note ? ' ' + p.note : '')
  };

  // ---------- spacing: van der Waerden for three in a row ----------
  const evenly = c => { const n = c.length; for (let d = 1; 2 * d < n; d++) for (let a = 0; a + 2 * d < n; a++) if (c[a] === c[a + d] && c[a] === c[a + 2 * d]) return [a, a + d, a + 2 * d]; };
  V.spacing = {
    hint: 'Tap numbers to change colour. Avoid three of one colour at equal spacing.',
    init: () => ({ n: 9, c: [1, 1, 0, 1, 0, 0, 1, 0, 1] }),
    ctl: () => [R('n', 'Numbers', 5, 9), B('Show a row of eight that works', s => { s.n = 8; s.c = [1, 1, 0, 0, 1, 1, 0, 0, 1]; })],
    draw: s => { const c = s.c.slice(0, s.n), bad = evenly(c) || [], w = 336 / s.n; return c.map((v, i) => `<g ${key(i)} data-n="Number ${i + 1}">${bad.includes(i) ? ci(12 + (i + .5) * w, 104, 21, 'none', 'stroke="#fff" stroke-width="3"') : ''}${ci(12 + (i + .5) * w, 104, 16, v ? C : H)}${tx(12 + (i + .5) * w, 109, i + 1, 'middle', D, 14)}</g>`).join('') + (bad.length ? `<path d="M${bad.map(i => f1(12 + (i + .5) * w) + ' 78').join('L')}" stroke="#fff" fill="none" stroke-width="1.5"/>` : ''); },
    tap: (s, k) => { s.c[k] ^= 1; },
    say: (s, p) => { const b = evenly(s.c.slice(0, s.n)); return (b ? `${b.map(i => i + 1).join(', ')} share a colour and are equally spaced.` : `No equally spaced trio among ${s.n}.`) + (s.n === 9 ? ' With nine numbers a trio is unavoidable, so the critical length here is 9.' : '') + (p.note ? ' ' + p.note : ''); }
  };

  // ---------- ruler: how often may a distance occur ----------
  V.ruler = {
    hint: 'Pick a distance to see every pair of marks that has it.',
    init: p => ({ d: Math.round(p.marks.at(-1) / 6) }), ctl: (s, p) => [R('d', 'Distance', 1, p.marks.at(-1))],
    draw: (s, p) => { const L = p.marks.at(-1), X = v => 14 + v / L * 332, hit = p.marks.filter(a => p.marks.includes(a + s.d)); s.h = hit.length; return li(14, 150, 346, 150, M, 2) + p.marks.map(m => li(X(m), 128, X(m), 150, I, 2)).join('') + [0, L].map(m => tx(X(m), 172, m, 'middle', M, 13)).join('') + hit.map((a, i) => `<path d="M${f1(X(a))} 126Q${f1(X(a + s.d / 2))} ${f1(110 - i * 12 - s.d / L * 80)} ${f1(X(a + s.d))} 126" fill="none" stroke="${C}" stroke-width="2.5"/>` + glow(X(a), 126, 3, '#fff') + glow(X(a + s.d), 126, 3, '#fff')).join(''); },
    say: (s, p) => `Distance ${s.d} occurs ${['nowhere', 'once', 'twice', 'three times'][s.h]}. No distance occurs more than ${p.max === 1 ? 'once' : 'three times'} on this ruler.` + (p.note ? ' ' + p.note : '')
  };

  // ---------- tickets: a small covering design ----------
  const TIX = comb(7, 3), PAIRS = comb(7, 2), FANO = ['012', '034', '056', '135', '146', '236', '245'];
  V.tickets = {
    hint: 'Tap tickets until every pair of numbers is on one of them. Seven are enough.',
    init: () => ({ t: [0, 9, 20] }),
    ctl: () => [B('Clear', s => { s.t = []; }), B('Show seven that work', s => { s.t = FANO.map(f => TIX.findIndex(t => t.join('') === f)); })],
    draw: s => TIX.map((t, i) => { const x = 10 + (i % 7) * 49, y = 8 + Math.floor(i / 7) * 37, on = s.t.includes(i); return `<g ${key(i)} data-n="Ticket ${t.map(v => v + 1).join(' ')}">${re(x, y, 44, 31, on ? C : Z, `rx="4" stroke="${on ? C : G}"`)}${tx(x + 22, y + 20.5, t.map(v => v + 1).join(' '), 'middle', on ? D : M, 13)}</g>`; }).join(''),
    tap: (s, k) => { k = +k; s.t = s.t.includes(k) ? s.t.filter(x => x !== k) : [...s.t, k]; },
    say: (s, p) => { const n = PAIRS.filter(q => s.t.some(i => q.every(v => TIX[i].includes(v)))).length; return `${s.t.length} ticket${s.t.length === 1 ? '' : 's'} cover ${n} of the 21 pairs.` + (n === 21 ? ' Every pair is covered.' : '') + (p.note ? ' ' + p.note : ''); }
  };

  // ---------- girth: one more link closes a short loop ----------
  const PET = [...range(5).map(i => [i, (i + 1) % 5]), ...range(5).map(i => [i, i + 5]), ...range(5).map(i => [i + 5, (i + 2) % 5 + 5])], linked = (a, b) => PET.some(e => e.includes(a) && e.includes(b)), nbr = a => range(10).filter(b => b !== a && linked(a, b));
  V.girth = {
    hint: 'Tap two dots that are not linked, and see what an extra link would do.',
    init: () => ({ a: 0, b: 2 }), ctl: () => [],
    draw: s => { const pt = i => i < 5 ? seat(i, 5, 88, 180, 106) : seat(i - 5, 5, 44, 180, 106), mid = s.b < 0 ? [] : nbr(s.a).filter(x => nbr(s.b).includes(x)), hot = mid.flatMap(m => [[s.a, m], [m, s.b]]), is = e => hot.some(h => h.includes(e[0]) && h.includes(e[1])); s.mid = mid.length;
      return PET.map(e => li(...pt(e[0]), ...pt(e[1]), is(e) ? '#fff' : C, is(e) ? 4 : 2)).join('') + (s.b >= 0 && !linked(s.a, s.b) ? li(...pt(s.a), ...pt(s.b), H, 3, 'stroke-dasharray="5 5"') : '') + range(10).map(i => `<g ${key(i)} data-n="Dot ${i + 1}">${ci(...pt(i), 15, 'transparent')}${i === s.a || i === s.b ? glow(...pt(i), 7, '#fff') : ci(...pt(i), 7, C)}</g>`).join(''); },
    tap: (s, k) => { k = +k; if (s.b >= 0) { s.a = k; s.b = -1; } else if (k !== s.a) s.b = k; },
    say: (s, p) => (s.b < 0 ? 'Now tap a second dot.' : linked(s.a, s.b) ? 'Those two are linked already.' : 'That extra link would close a loop of three.') + ' These ten dots hold 15 links, the most possible without a loop of three or four.' + (p.note ? ' ' + p.note : '')
  };

  // ---------- prism: any two sets of separate links fit the seven-sided prism ----------
  const FRAME = range(7).flatMap(i => [[i, (i + 1) % 7], [i + 7, (i + 1) % 7 + 7], [i, i + 7]]);
  const pairUp = k => { const o = range(14); for (let i = 13; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [o[i], o[j]] = [o[j], o[i]]; } return range(k).map(i => [o[2 * i], o[2 * i + 1]]); };
  const layOut = E => {
    const nb = range(14).map(i => [...new Set(E.flatMap(([a, b]) => a === i ? [b] : b === i ? [a] : []))]), seen = new Set(), rings = [], paths = [];
    range(14).sort((a, b) => (nb[a].length > 1) - (nb[b].length > 1)).forEach(i => { if (seen.has(i)) return; const o = [i]; seen.add(i); for (let x; (x = nb[o.at(-1)].find(j => !seen.has(j))) !== undefined;) { o.push(x); seen.add(x); } (nb[i].length > 1 ? rings : paths).push(o); });
    const at = {}; let c = 0; const lap = (a, b) => [...range(b - a).map(i => a + i), ...range(b - a).map(i => b - 1 - i + 7)];
    rings.forEach(o => { lap(c, c + o.length / 2).forEach((q, i) => { at[o[i]] = q; }); c += o.length / 2; });
    const rest = lap(c, 7); paths.flat().forEach((x, i) => { at[x] = rest[i]; }); return { at, rings: rings.length, paths: paths.filter(o => o.length > 1).length };
  };
  V.prism = {
    hint: 'Draw new links and see them move onto the prism.',
    init: () => ({ k: 5, a: [[0, 1], [2, 3], [4, 5], [6, 7], [8, 9]], b: [[1, 2], [3, 0], [5, 6], [7, 8], [10, 11]] }),
    ctl: () => [R('k', 'Links of each colour', 1, 7), B('Draw new links', s => { s.a = pairUp(s.k); s.b = pairUp(s.k); })],
    draw: s => { if (s.a.length !== s.k) { s.a = pairUp(s.k); s.b = pairUp(s.k); } const m = s.m = layOut([...s.a, ...s.b]), L = i => seat(i, 14, 74, 88, 100), Q = i => seat(i % 7, 7, i < 7 ? 84 : 46, 268, 104), both = (f, g) => s.a.map(e => li(...f(g(e[0])), ...f(g(e[1])), C, 5)).join('') + s.b.map(e => li(...f(g(e[0])), ...f(g(e[1])), H, 2.5)).join('');
      return FRAME.map(e => li(...Q(e[0]), ...Q(e[1]), '#3a4663', 1.5)).join('') + both(L, i => i) + both(Q, i => m.at[i]) + range(14).map(i => ci(...L(i), 5, I) + ci(...Q(m.at[i]), 5, I)).join(''); },
    say: s => `The links form ${s.m.rings || 'no'} ring${s.m.rings === 1 ? '' : 's'} and ${s.m.paths || 'no'} path${s.m.paths === 1 ? '' : 's'}, and every one of them lies on an edge of the prism. This works for any two sets, and there are 2,390,480 sets to choose from.`
  };

  // ---------- rigid: joints in up to four groups, a bar between every two joints from different groups ----------
  const two = n => n * (n - 1) / 2, tri = x => x > 0 ? x * (x + 1) / 2 : 0;
  const webCheck = (t, d) => { // generic rank for every dimension (math0 #625, Theorem A and Corollary B)
    const p = t.filter(x => x).sort((a, b) => b - a), n = p.reduce((a, b) => a + b, 0), bars = two(n) - p.reduce((a, b) => a + two(b), 0), m = n - d - 1;
    if (m < 1) return { bars, need: two(n), rank: bars };
    const need = d * n - two(d + 1); if (p[0] > m) return { bars, need, rank: bars };
    const [a, b = 0, c = 0] = p, star = p.slice(1).reduce((u, x) => u + Math.max(0, tri(a + x - m) - x), -a), three = tri(a + b - m) + tri(a + c - m) + tri(b + c - m) - tri(a + b + c - 2 * m) - a - b - c;
    return { bars, need, rank: need - Math.max(0, need - bars, star, three) };
  };
  V.rigid = {
    hint: 'Change the groups or the dimension, or swap between two webs with the same number of bars.', check: webCheck,
    init: p => ({ a: 10, b: 6, c: 4, e: 0, d: 8, ...p }),
    ctl: () => [R('a', 'First group', 1, 14), R('b', 'Second group', 1, 14), R('c', 'Third group', 0, 14), R('e', 'Fourth group', 0, 14), R('d', 'Dimensions', 2, 20), B('Groups of 12, 12, 9 and 3', s => Object.assign(s, { a: 12, b: 12, c: 9, e: 3, d: 17 })), B('Groups of 13, 12, 7 and 4', s => Object.assign(s, { a: 13, b: 12, c: 7, e: 4, d: 17 }))],
    draw: s => { const t = [s.a, s.b, s.c, s.e].filter(x => x), k = t.length, w = s.w = webCheck(t, s.d), stiff = w.rank === w.need, at = t.map((n, g) => range(n).map(i => { const q = (g + (k > 3 ? .5 : 0)) / k * 6.28319 + (i - (n - 1) / 2) * Math.min(.17, 4.4 / k / n); return [180 + 150 * Math.sin(q), 100 - 86 * Math.cos(q)]; })), fade = w.bars > 200 ? .28 : .5;
      return at.flatMap((A, g) => at.slice(g + 1).flatMap(O => A.flatMap(p => O.map(q => li(...p, ...q, stiff ? C : H, .7, `opacity="${fade}"`))))).join('') + at.flatMap((g, i) => g.map(p => ci(...p, 4.5, [C, I, H, M][i]))).join(''); },
    say: s => { const { bars, need, rank } = s.w, lost = bars - rank, x = `${bars} bars, and ${need} are needed in ${s.d} dimensions. `; return x + (rank === need ? 'Every test passes, so the web is stiff.' : !lost ? 'There are too few, so the web bends.' : `${lost === 1 ? 'One bar only repeats' : lost + ' bars only repeat'} what the others already fix, so the web bends.`); }
  };

  // ---------- evenlines: the 34-point set ----------
  const LAY = [['.#.....#.', '.........', '...#.#...', '.........', '.#.#.#.#.'], ['###...###', '#.#...#.#', '.........', '#.......#', '##.#.#.##']], P34 = [-1, 0, 1].flatMap(z => LAY[z ? 0 : 1].flatMap((r, j) => [...r].flatMap((c, i) => c === '#' ? [[i - 1, 4 - j, z]] : [])));
  const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a), unit = v => { const g = v.reduce(gcd, 0), s = v.find(x => x) < 0 ? -1 : 1; return v.map(x => x / g * s + 0); };
  const linesFor = d => { const seen = new Map(); return P34.map(p => { const i = d.findIndex(x => x), t = p.map((x, k) => x * d[i] - d[k] * p[i]).join(); if (!seen.has(t)) seen.set(t, seen.size); return seen.get(t); }); };
  const DIRS = (() => { const m = new Map(); P34.forEach((p, i) => P34.slice(0, i).forEach(q => { const u = unit(p.map((x, k) => x - q[k])); m.set(u.join(), u); })); return [...m.values()].map(u => [u, new Set(linesFor(u)).size]).sort((a, b) => a[1] - b[1]); })();
  V.evenlines = {
    hint: 'Choose a direction. Dots on the same line in that direction share a number.',
    box: [560, 220], scroll: true,
    init: () => ({ i: 0 }), ctl: () => [R('i', 'Direction', 0, DIRS.length - 1, 1, i => `${i + 1} of ${DIRS.length}`)],
    draw: s => { const id = linesFor(DIRS[s.i][0]), n = id.map(v => id.filter(w => w === v).length); return ['lower layer', 'middle layer', 'upper layer'].map((l, z) => tx(96 + z * 184, 24, l, 'middle', M, 13)).join('') + P34.map(([x, y, z], i) => { const X = 28 + (z + 1) * 184 + (x + 1) * 17.5, Y = 188 - y * 34; return ci(X, Y, 8.4, n[i] > 1 ? C : '#33405c') + tx(X, Y + 4, id[i] + 1, 'middle', n[i] > 1 ? D : I, 10.5); }).join(''); },
    say: s => { const [d, n] = DIRS[s.i]; return `Direction (${d.join(', ')}): the 34 dots fall on ${n} parallel lines, an even number. The same is true of all ${DIRS.length} directions that join two dots.`; }
  };

  // ---------- coins: with and without repeats ----------
  const COIN = [1, 2, 5, 11, 24], fewest = once => { const N = 60, f = Array(N + 1).fill(99); f[0] = 0; COIN.forEach(c => { if (once) for (let v = N; v >= c; v--) f[v] = Math.min(f[v], f[v - c] + 1); else for (let v = c; v <= N; v++) f[v] = Math.min(f[v], f[v - c] + 1); }); return f; };
  V.coins = {
    hint: 'Switch the rule and pick an amount.',
    init: () => ({ m: 'many', v: 33 }), ctl: () => [P('m', 'Each coin may be used', [['many', 'As often as you like'], ['once', 'Only once']]), R('v', 'Amount', 1, 60)],
    draw: s => { const f = fewest(s.m === 'once'); return tx(12, 24, 'coins: ' + COIN.join('  '), 'start', M, 14) + range(60).map(i => { const v = i + 1, n = f[v], x = 12 + i * 5.6; return n > 90 ? re(x, 166, 4.4, 6, H) : re(x, 172 - n * 20, 4.4, n * 20, v === s.v ? '#fff' : C); }).join('') + tx(12, 192, 'amounts 1 to 60, height = coins needed', 'start', M, 12); },
    say: (s, p) => { const n = fewest(s.m === 'once')[s.v]; return (n > 90 ? `${s.v} cannot be paid with each coin used at most once.` : `${s.v} needs ${n} coin${n === 1 ? '' : 's'}.`) + (p.note ? ' ' + p.note : ''); }
  };

  // ---------- league: everybody level ----------
  const GAME = [[0, 1], [1, 0], [0, 2], [2, 0], [1, 2], [2, 1]];
  V.league = {
    hint: 'Tap a match to change its result: home win, draw or away win.',
    init: () => ({ r: [0, 0, 1, 1, 0, 0] }), ctl: () => [B('Draw them all', s => { s.r = [1, 1, 1, 1, 1, 1]; }), B('Shuffle', s => { s.r = s.r.map(() => Math.floor(Math.random() * 3)); })],
    draw: s => { const pts = [0, 0, 0]; GAME.forEach(([a, b], i) => { pts[a] += [3, 1, 0][s.r[i]]; pts[b] += [0, 1, 3][s.r[i]]; }); s.p = pts; return GAME.map(([a, b], i) => { const x = 10 + (i % 2) * 116, y = 12 + Math.floor(i / 2) * 60; return `<g ${key(i)} data-n="${'ABC'[a]} at home to ${'ABC'[b]}">${re(x, y, 108, 50, Z, `rx="5" stroke="${G}"`)}${tx(x + 54, y + 20, 'ABC'[a] + ' v ' + 'ABC'[b], 'middle', I, 14)}${tx(x + 54, y + 39, [`${'ABC'[a]} wins`, 'draw', `${'ABC'[b]} wins`][s.r[i]], 'middle', s.r[i] === 1 ? M : C, 13)}</g>`; }).join('') + pts.map((v, i) => tx(256, 47 + i * 60, 'ABC'[i], 'middle', M, 14) + re(272, 34 + i * 60, v * 5.4, 16, new Set(pts).size === 1 ? '#fff' : C) + tx(278 + v * 5.4, 47 + i * 60, v, 'start', I, 14)).join(''); },
    tap: (s, k) => { s.r[k] = (s.r[k] + 1) % 3; },
    say: s => (new Set(s.p).size === 1 ? 'All three teams finish level.' : 'Not level yet.') + ' Of the 729 possible seasons for three teams, 27 end level.'
  };

  // ---------- runner: one stands still, the others lap a round track ----------
  const PACE = [['1, 2, 3, 4', [1, 2, 3, 4], '1/5'], ['1, 3, 4, 5', [1, 3, 4, 5], '2/9'], ['1, 4, 5, 9', [1, 4, 5, 9], '3/13'], ['1, 7, 8, 9', [1, 7, 8, 9], '4/17']];
  const gapAt = (v, t) => Math.min(...v.map(q => Math.abs(q * t - Math.round(q * t))));
  const alone = v => v.flatMap((a, i) => v.slice(i).flatMap(b => [a + b, Math.abs(a - b)])).filter(m => m).flatMap(m => range(m).map(k => k / m)).reduce((a, t) => gapAt(v, t) > a[1] + 1e-9 ? [t, gapAt(v, t)] : a, [0, 0]);
  V.runner = {
    hint: 'Start the race, or go straight to the loneliest moment.', best: v => alone(v)[1], sets: PACE,
    init: () => ({ v: 0, t: 90, play: false }),
    ctl: () => [P('v', 'Speeds', PACE.map((q, i) => [i, q[0]])), R('t', 'Time', 0, 1000, 1, x => (x / 1000).toFixed(2)), Play('Run', 'Pause'), B('Loneliest moment', s => { s.play = false; s.t = alone(PACE[s.v][1])[0] * 1000; })],
    tick: (s, dt) => { s.t = (s.t + dt * 45) % 1000; },
    draw: s => { const v = PACE[s.v][1], t = s.t / 1000, g = s.g = gapAt(v, t), at = (f, r = 78) => [180 + r * Math.sin(f * 6.2832), 100 - r * Math.cos(f * 6.2832)], [a, b] = [at(-g), at(g)];
      return ci(180, 100, 78, 'none', `stroke="${G}" stroke-width="14"`) + (g > .001 ? `<path d="M${f1(a[0])} ${f1(a[1])}A78 78 0 ${g > .25 ? 1 : 0} 1 ${f1(b[0])} ${f1(b[1])}" fill="none" stroke="${H}" stroke-width="14" opacity=".45"/>` : '') + v.map(q => { const [x, y] = at(q * t); return glow(x, y, 6, C) + tx(...at(q * t, 54), q, 'middle', M, 13); }).join('') + glow(...at(0), 7, '#fff'); },
    say: s => `The nearest runner is ${s.g.toFixed(3)} of a lap from the one standing still. The best these speeds ever allow is ${PACE[s.v][2]}. The four sets give 1/5, 2/9, 3/13 and 4/17, a ladder that climbs towards 1/4.`
  };

  // ---------- equi: six lines in space, every two at the same angle ----------
  const PHI = (1 + Math.sqrt(5)) / 2, SIX = [[0, 1, PHI], [0, -1, PHI], [1, PHI, 0], [-1, PHI, 0], [PHI, 0, 1], [PHI, 0, -1]].map(q => q.map(x => x / Math.hypot(1, PHI)));
  V.equi = {
    hint: 'Add lines one at a time and turn them round.', lines: SIX,
    init: () => ({ n: 6, r: 24, play: false }),
    ctl: () => [R('n', 'Lines', 2, 6), R('r', 'Turn', 0, 360, 1, x => Math.round(x) + '°'), Play('Spin', 'Pause')],
    tick: (s, dt) => { s.r = (s.r + dt * 40) % 360; },
    draw: s => { const a = s.r * Math.PI / 180, c = Math.cos(a), n = Math.sin(a), q = SIX.slice(0, s.n).map(([x, y, z]) => { const X = x * c + z * n, Z = z * c - x * n; return [X, y * .94 - Z * .34, Z * .94 + y * .34]; });
      return ci(180, 100, 88, 'none', `stroke="${G}"`) + q.flatMap(([x, y, z]) => [[x, y, z], [-x, -y, -z]]).sort((a, b) => a[2] - b[2]).map(([x, y, z]) => li(180, 100, 180 + 88 * x, 100 - 88 * y, z > 0 ? C : M, z > 0 ? 3 : 1.6, `opacity="${f1(.65 + z * .35)}"`) + (z > 0 ? glow(180 + 88 * x, 100 - 88 * y, 4, '#fff') : ci(180 + 88 * x, 100 - 88 * y, 3, M))).join(''); },
    say: s => (s.n > 2 ? `Every two of these ${s.n} lines cross at the same angle, 63.4°.` : 'These two lines cross at 63.4°.') + (s.n === 6 ? ' Six is the most that ordinary space allows.' : ' There is room for more.')
  };

  // ---------- fano: multiplying octonions, where brackets matter ----------
  const UNIT = [[70, 178], [290, 178], [180, 18], [180, 178], [235, 96], [180, 124], [125, 96]], TRIO = [[1, 2, 4], [2, 3, 5], [3, 4, 6], [4, 5, 7], [5, 6, 1], [6, 7, 2], [7, 1, 3]];
  const times = (a, b) => { const g = a[0] * b[0]; if (!a[1]) return [g, b[1]]; if (!b[1]) return [g, a[1]]; if (a[1] === b[1]) return [-g, 0]; const t = TRIO.find(q => q.includes(a[1]) && q.includes(b[1])), i = t.indexOf(a[1]); return t[(i + 1) % 3] === b[1] ? [g, t[(i + 2) % 3]] : [-g, t[(i + 1) % 3]]; };
  const name = q => (q[0] < 0 ? '−' : '') + (q[1] ? 'e' + '₁₂₃₄₅₆₇'[q[1] - 1] : '1');
  V.fano = {
    hint: 'Tap three points to choose what is multiplied.', times,
    init: () => ({ q: [1, 2, 3] }), ctl: () => [B('Swap the first two', s => { s.q = [s.q[1], s.q[0], s.q[2]]; })],
    draw: s => TRIO.map(t => { const on = t.filter(i => s.q.includes(i)).length > 1, w = `stroke="${on ? C : '#3a4663'}" stroke-width="${on ? 3 : 1.6}"`, p = t.map(i => UNIT[i - 1]); if (t.join() === '4,5,7') return `<ellipse cx="180" cy="124" rx="63" ry="55" fill="none" ${w}/>`; const [a, b] = [[0, 1], [0, 2], [1, 2]].map(([i, j]) => [p[i], p[j]]).sort((x, y) => Math.hypot(y[0][0] - y[1][0], y[0][1] - y[1][1]) - Math.hypot(x[0][0] - x[1][0], x[0][1] - x[1][1]))[0]; return li(...a, ...b, on ? C : '#3a4663', on ? 3 : 1.6); }).join('')
      + UNIT.map(([x, y], i) => { const k = s.q.indexOf(i + 1); return `<g ${key(i + 1)} data-n="${name([1, i + 1])}">${ci(x, y, 14, Z, `stroke="${k < 0 ? M : H}" stroke-width="${k < 0 ? 1.2 : 2.6}"`)}${tx(x, y + 5, name([1, i + 1]), 'middle', I, 13)}</g>`; }).join(''),
    tap: (s, k) => { s.q = [...s.q.slice(1), +k]; },
    say: s => { const [a, b, c] = s.q.map(i => [1, i]), l = times(times(a, b), c), r = times(a, times(b, c)), n = [a, b, c].map(name); return `(${n[0]}${n[1]})${n[2]} = ${name(l)}, and ${n[0]}(${n[1]}${n[2]}) = ${name(r)}. ` + (name(l) === name(r) ? 'Here the brackets make no difference.' : 'Moving the brackets flips the sign.'); }
  };

  // ---------- order: sums that forget the order of their terms ----------
  const LISTS = [['5, 6, 7, 18', [[18, 5], [6, 5, 7, 5]], 1], ['1, 3', [[1, 1, 1, 3, 3], [1, 1, 3, 1, 3]], 1], ['3, 5', [[3, 5], [5, 3]], 0]];
  const plus = (x, a) => { const y = x + a; return y <= 0 || y % 2 === 0 ? y : (y - 1) % 4 === 0 ? y - 1 : y + 1; }; // even steps above the line, ties to the multiple of four
  const from = n => n > 0 ? 2 * n : n; // slider position to a start that can be stored: …, −1, 0, 2, 4
  V.order = {
    hint: 'Move the starting point and compare where the two lists end.', plus, from, lists: LISTS,
    init: () => ({ i: 0, n: -9 }), ctl: () => [P('i', 'Numbers', LISTS.map((q, i) => [i, q[0]])), R('n', 'Start', -26, 2, 1, n => String(from(n)).replace('-', '−'))],
    draw: s => { const X = v => 24 + (v + 28) * 5.2, L = LISTS[s.i][1], x = from(s.n); s.e = []; return range(65).map(i => i - 28).filter(v => v <= 0 || v % 2 === 0).map(v => li(X(v), 96, X(v), 104, v ? '#3a4663' : I, v ? 1 : 2)).join('') + li(X(0), 24, X(0), 180, G, 1, 'stroke-dasharray="3 3"') + tx(X(0) - 6, 194, 'every whole number', 'end', M, 12) + tx(X(0) + 6, 194, 'even numbers only', 'start', M, 12)
      + L.map((q, j) => { let v = x, o = ''; const y = j ? 150 : 50; q.forEach(a => { const w = plus(v, a); o += `<path d="M${f1(X(v))} ${y}Q${f1((X(v) + X(w)) / 2)} ${y + (j ? 30 : -30)} ${f1(X(w))} ${y}" fill="none" stroke="${j ? H : C}" stroke-width="2.4"/>` + ci(X(w), y, 3.4, j ? H : C); v = w; }); s.e.push(v); return o + glow(X(x), y, 4, '#fff') + tx(24, j ? 128 : 16, q.join(' + '), 'start', j ? H : C, 13); }).join(''); },
    say: s => { const q = LISTS[s.i], x = from(s.n); return `Starting at ${x < 0 ? '−' + -x : x}, one list ends at ${s.e[0]} and the other at ${s.e[1]}. `.replace(/ -/g, ' −') + (q[2] ? 'They agree from every start, so nobody can tell afterwards which list was added.' : 'For these two numbers, no two lists agree from every start.'); }
  };

  // ---------- views: how many different sets of friends ----------
  const TIES = [[0, 1], [0, 2], [1, 3], [2, 3, 4], [4], [0, 5], [3, 5], [1, 2, 5], [0, 1], [2, 4], [], [4], [1, 3, 5], [2, 3, 4], [0, 2]];
  V.views = {
    hint: 'Choose more dots in the upper row and count the kinds below.', kinds: n => new Set(TIES.map(t => t.filter(i => i < n).join())).size,
    init: () => ({ n: 4 }), ctl: () => [R('n', 'Chosen dots', 1, 6)],
    draw: s => { const A = i => 60 + i * 48, X = i => 26 + i * 22, sees = TIES.map(t => t.filter(i => i < s.n)), kinds = [...new Set(sees.map(t => t.join()))]; s.k = kinds.length;
      return sees.map((t, j) => t.map(i => li(A(i), 44, X(j), 138, '#4a5878', 1.3)).join('')).join('') + range(6).map(i => i < s.n ? glow(A(i), 44, 7, C) : ci(A(i), 44, 5, G)).join('') + sees.map((t, j) => ci(X(j), 138, 7, t.length ? I : '#3a4663') + tx(X(j), 168, String.fromCharCode(65 + kinds.indexOf(t.join())), 'middle', H, 13)).join(''); },
    say: s => `Seen from ${s.n} chosen dot${s.n > 1 ? 's' : ''}, the 15 dots below fall into ${s.k} kinds, marked by letter. With no rule on the friendships there could be ${2 ** s.n}.`
  };
}
