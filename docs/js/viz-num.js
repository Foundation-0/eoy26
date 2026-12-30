// Explorable pictures: numbers, bounds, shapes, codes, arithmetic.
{
  // ---------- zeta ----------
  const BN = [1 / 6, -1 / 30, 1 / 42, -1 / 30, 5 / 66];
  const Zt = t => { // Hardy's Z function by Euler–Maclaurin summation
    const N = 60, s = [.5, t]; let re_ = 0, im = 0; const pw = (n, a, b) => { const r = n ** -a, th = -b * Math.log(n); return [r * Math.cos(th), r * Math.sin(th)]; };
    for (let n = 1; n < N; n++) { const q = pw(n, ...s); re_ += q[0]; im += q[1]; }
    const q = pw(N, ...s); re_ += q[0] / 2; im += q[1] / 2; const den = .25 + t * t, a = [q[0] * N, q[1] * N]; re_ += (a[0] * -.5 + a[1] * t) / den; im += (a[1] * -.5 - a[0] * t) / den;
    let T = [q[0] / N, q[1] / N], P0 = [.5, t], fact = 2; for (let k = 0; k < 5; k++) { const c = BN[k] / fact; re_ += c * (T[0] * P0[0] - T[1] * P0[1]); im += c * (T[0] * P0[1] + T[1] * P0[0]); for (const j of [2 * k + 1, 2 * k + 2]) P0 = [P0[0] * (.5 + j) - P0[1] * t, P0[0] * t + P0[1] * (.5 + j)]; T = [T[0] / N / N, T[1] / N / N]; fact *= (2 * k + 3) * (2 * k + 4); }
    const th = t / 2 * Math.log(t / 6.283185307) - t / 2 - Math.PI / 8 + 1 / (48 * t) + 7 / (5760 * t ** 3); return re_ * Math.cos(th) - im * Math.sin(th);
  };
  V.zetaValue = { f: Zt };
  V.zeta = {
    hint: 'Slide along the real curve and count the crossings. Then see what a double would look like.',
    box: [560, 230],
    init: () => ({ t: 10, m: 'real' }), ctl: () => [R('t', 'Position along the curve', 9, 74), P('m', 'Curve', [['real', 'The real one'], ['touch', 'An imagined double']])],
    draw: s => { const W = 26, f = s.m === 'real' ? Zt : t => { const u = (t - s.t - 13) / 2.2; return u * u * .55 * Math.exp(-u * u / 30) + 0; }, pts = range(281).map(i => { const t = s.t + W * i / 280; return [i * 2, f(t)]; }), mx = 5, y = v => 115 - Math.max(-1.05, Math.min(1.05, v / mx)) * 100; let o = li(0, 115, 560, 115, M, 1); o += pl(pts.map(q => [q[0], y(q[1])]), C, 8, 'none', 'opacity=".2"') + pl(pts.map(q => [q[0], y(q[1])]), C, 2.4); let n = 0; for (let i = 1; i < pts.length; i++) if (pts[i - 1][1] * pts[i][1] < 0) { n++; const k = i - 1 + pts[i - 1][1] / (pts[i - 1][1] - pts[i][1]); o += glow(k * 2, 115, 5, '#fff') + tx(k * 2, 142, (s.t + W * k / 280).toFixed(1), 'middle', M, 13); } if (s.m === 'touch') o += glow(280, 115, 6, H); s.n = n; return o; },
    say: s => s.m === 'real' ? `${s.n} zeros in view between ${s.t} and ${s.t + 26}, every one a clean crossing. The curve is being computed live.` : 'Made up for illustration: the curve touches zero and turns back. That would count as a double.'
  };

  // ---------- cosine ----------
  V.cosine = {
    hint: 'Push the first wave as high as you can without the curve going under.',
    init: () => ({ a: 1.33, b: .33 }), ctl: () => [R('a', 'First wave', 0, 1.7, .01, x => x.toFixed(2)), R('b', 'Second wave', 0, 1, .01, x => x.toFixed(2))],
    draw: s => { const f = q => 1 + s.a * Math.cos(q) + s.b * Math.cos(2 * q), y = v => 150 - v * 42, P0 = range(181).map(i => [i * 2, f(i / 180 * 12.566)]); let o = li(0, 150, 360, 150, M); P0.forEach(([x, v]) => { if (v < -1e-9) o += re(x - 1, 150, 2.2, -v * 42, H); }); return o + pl(P0.map(q => [q[0], y(q[1])]), C, 2.4); },
    say: (s, p) => { const m = Math.min(...range(721).map(i => 1 + s.a * Math.cos(i * Math.PI / 360) + s.b * Math.cos(i * Math.PI / 180))); return (m < -1e-3 ? `Dips below zero by ${(-m).toFixed(3)}. Not allowed.` : `Never below zero. First wave ${s.a.toFixed(2)}; with only two waves the best possible is 1.41.`) + (p.note ? ' ' + p.note : ''); }
  };

  // ---------- alias ----------
  V.alias = {
    hint: 'Add checkpoints until one lands in the danger zone.',
    init: () => ({ P: 5 }), ctl: () => [R('P', 'Checkpoints', 1, 12)],
    draw: s => { const f = q => (Math.cos(q) - .6) ** 2 - .02, y = v => 160 - v * 58, P0 = range(181).map(i => [i * 2, f(i / 180 * 6.2832)]); let o = li(0, 160, 360, 160, M); P0.forEach(([x, v]) => { if (v < 0) o += re(x - 1, 160, 2.2, Math.max(3, -v * 400), H); }); o += pl(P0.map(q => [q[0], y(q[1])]), C, 2.4); range(s.P + 1).forEach(i => { const q = i / s.P * 6.2832, v = f(q); o += li(q / 6.2832 * 360, 8, q / 6.2832 * 360, 190, v < 0 ? H : G, 1) + glow(q / 6.2832 * 360, y(v), 4, v < 0 ? H : '#fff'); }); return o; },
    say: (s, p) => { const bad = range(s.P).some(i => (Math.cos(i / s.P * 6.2832) - .6) ** 2 - .02 < 0); return bad ? `With ${s.P} checkpoints one falls in the danger zone. Found it.` : `${s.P} checkpoint${s.P > 1 ? 's' : ''}, all clear. But the red zone is still there. This real curve passes every test from 1 to 5 and fails at 6.` + (p.note ? ' ' + p.note : ''); }
  };

  // ---------- fib ----------
  const F0 = [1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144, 233];
  V.fib = {
    hint: 'Slide the number and watch its unique recipe.',
    init: () => ({ n: 100 }), ctl: () => [R('n', 'Number', 1, 232)],
    draw: s => { let n = s.n, u = new Set(); for (let i = 11; i >= 0; i--) if (F0[i] <= n) { u.add(i); n -= F0[i]; } let o = '', x = 14; [...u].sort((a, b) => b - a).forEach(i => { const w = 332 * F0[i] / s.n; o += re(x, 24, w - 3, 54, C, `opacity="${.45 + .05 * i}" rx="2"`); if (w > 22) o += tx(x + w / 2 - 1, 57, F0[i], 'middle', '#fff', 15); x += w; }); F0.forEach((f, i) => { const X = 14 + (11 - i) * 28.3, on = u.has(i); o += re(X, 116, 24, 32, on ? C : Z, `rx="3" stroke="${G}"`) + tx(X + 12, 137, on ? 1 : 0, 'middle', on ? D : M, 14) + tx(X + 12, 168, f, 'middle', M, 11.5); }); s.u = [...u].map(i => F0[i]); return o; },
    say: (s, p) => `${s.n} = ${s.u.join(' + ')}. No two neighbours are ever needed.` + (p.note ? ' ' + p.note : '')
  };

  // ---------- cat ----------
  const pic = N => (x, y) => { const u = (x + .5) / N * 2 - 1, v = (y + .5) / N * 2 - 1, r = Math.hypot(u, v); return r < .85 && !(Math.hypot(u + .3, v + .28) < .16) && !(Math.hypot(u - .3, v + .28) < .16) && !(r > .42 && r < .62 && v > .12); };
  const cat = (N, k) => { let g = range(N * N).map(i => pic(N)(i % N, Math.floor(i / N))); for (let q = 0; q < k; q++) { const h = []; g.forEach((v, i) => { const x = i % N, y = Math.floor(i / N); h[x * N + (x + y) % N] = v; }); g = h; } return g; };
  V.cat = {
    hint: 'Step forward until the face comes back.',
    init: () => ({ N: 24, k: 0 }), ctl: () => [R('k', 'Steps', 0, 60), R('N', 'Grid', 8, 30)],
    draw: s => { const g = cat(s.N, s.k), z = 184 / s.N; return g.map((v, i) => v ? re(88 + (i % s.N) * z, 8 + Math.floor(i / s.N) * z, z + .3, z + .3, C) : '').join('') + re(88, 8, 184, 184, 'none', `stroke="${G}"`); },
    say: (s, p) => { let q = 0, u = 0, v = 1; do { [u, v] = [v, (u + v) % s.N]; q++; } while (u !== 0 || v !== 1); return `Step ${s.k}. ` + (s.k % q === 0 ? s.k ? 'It is back, every dot in place.' : 'The starting picture.' : 'Looks like dust, but nothing has been lost.') + (p.note ? ' ' + p.note : ''); }
  };

  // ---------- clock ----------
  V.clock = {
    hint: 'Change the clock and the multiplier.',
    init: () => ({ m: 13, s: 1 }), ctl: () => [R('m', 'Hours on the clock', 2, 40), R('s', 'Multiplier', 1, 6)],
    seq: s => { const L = [[0, 1]]; for (;;) { const [a, b] = L.at(-1), n = [b, (s.s * b + a) % s.m]; if (n[0] === 0 && n[1] === 1 % s.m || L.length > 400) return L; L.push(n); } },
    draw: s => { const at = i => [180 + 88 * Math.sin(i / s.m * 6.2832), 100 - 88 * Math.cos(i / s.m * 6.2832)], L = V.clock.seq(s); return ci(180, 100, 88, 'none', `stroke="${G}"`) + pl([...L, [0, 0]].map(q => at(q[0])), C, 1.4, 'none', 'opacity=".8"') + range(s.m).map(i => ci(...at(i), 3.4, L.some(q => q[0] === i) ? '#fff' : G)).join(''); },
    say: (s, p) => { const L = V.clock.seq(s); return `Repeats after ${L.length} steps. It starts ${L.slice(0, 9).map(q => q[0]).join(', ')}…` + (p.note ? ' ' + p.note : ''); }
  };

  // ---------- carry ----------
  V.carry = {
    hint: 'Change the numbers or the base and watch where carries appear.',
    init: () => ({ a: 58, b: 47, p: 3 }), ctl: () => [R('a', 'First number', 0, 120), R('b', 'Second number', 0, 120), R('p', 'Base', 2, 10)],
    draw: s => { const n = 8, dg = x => range(n).map(i => Math.floor(x / s.p ** i) % s.p), A = dg(s.a), Q = dg(s.b), S = dg(s.a + s.b); let c = 0, o = '', cs = []; range(n).forEach(i => { cs[i] = c; c = A[i] + Q[i] + c >= s.p ? 1 : 0; }); range(n).forEach(i => { const x = 330 - i * 38; if (cs[i]) o += glow(x, 16, 4, H); [A, Q, null, S].forEach((d, r) => { if (!d) return; const y = 34 + r * 42 - (r > 2 ? 12 : 0), v = r === 3 ? (A[i] + Q[i]) % s.p : d[i]; o += re(x - 16, y, 32, 32, r === 3 ? cs[i] ? H : C : Z, `rx="3"`) + tx(x, y + 22, d[i], 'middle', r === 3 ? D : I, 16); }); }); s.c = cs.filter(Boolean).length; s.w = range(n).reduce((t, i) => t + (A[i] + Q[i]) % s.p * s.p ** i, 0); return o + li(40, 122, 350, 122, M); },
    say: (s, p) => `In base ${s.p}: ${s.a} + ${s.b} = ${s.a + s.b}, with ${s.c} carr${s.c === 1 ? 'y' : 'ies'}. Drop the carries and you would get ${s.w}.` + (p.note ? ' ' + p.note : '')
  };

  // ---------- stair ----------
  V.stair = {
    hint: 'Tap a column to raise it. Find the shapes the rule allows.',
    init: p => ({ h: p.rule === 'super' ? [1, 2, 4, 5, 7, 8] : [7, 5, 5, 3, 1, 0] }),
    ctl: () => [B('Flatten', s => { s.h = s.h.map(() => 3); })],
    bad: (h, r) => r === 'super' ? range(6).flatMap(i => range(6).filter(j => i + j + 1 < 6 && h[i + j + 1] < h[i] + h[j]).map(j => i + j + 1)) : range(5).filter(i => h[i + 1] > h[i]).map(i => i + 1),
    draw: (s, p) => { const b = V.stair.bad(s.h, p.rule); return s.h.map((v, i) => `<g ${key(i)} data-n="Column ${i + 1}, height ${v}">${re(20 + i * 55, 10, 46, 170, Z)}${re(20 + i * 55, 180 - v * 17, 46, v * 17, b.includes(i) ? H : C)}${tx(43 + i * 55, 195, v, 'middle', M)}</g>`).join(''); },
    tap: (s, k) => { s.h[k] = (s.h[k] + 1) % 10; },
    say: (s, p) => { const b = V.stair.bad(s.h, p.rule); return (b.length ? 'Not possible. ' : 'Allowed. ') + (p.rule === 'super' ? 'Rule: step i+j must be at least as high as step i plus step j.' : 'Rule: each step may be no higher than the one before it.') + (p.note ? ' ' + p.note : ''); }
  };

  // ---------- lattices ----------
  V.lattices = {
    hint: 'Stretch the second grid.',
    init: () => ({ a: 1, b: 2 }), ctl: () => [R('a', 'Stretch across', 0, 3, 1, x => '×' + 2 ** x), R('b', 'Stretch down', 0, 3, 1, x => '×' + 2 ** x)],
    draw: s => { let o = ''; range(17).forEach(i => range(9).forEach(j => { const on = i % 2 ** s.a === 0 && j % 2 ** s.b === 0; o += on ? glow(20 + i * 20, 20 + j * 20, 4.5, C) : ci(20 + i * 20, 20 + j * 20, 2, M); })); return o; },
    say: (s, p) => `Relative position (${s.a}, ${s.b}). One dot in ${2 ** (s.a + s.b)} is shared.` + (p.note ? ' ' + p.note : '')
  };

  // ---------- glue ----------
  V.glue = {
    hint: 'Add switches. Each bright cell is one check you cannot skip.',
    init: () => ({ n: 3 }), ctl: () => [R('n', 'Switches', 1, 6)],
    draw: s => { const N = 2 ** s.n, w = Math.ceil(Math.sqrt(N * 1.8)), z = Math.min(44, 336 / w, 170 / Math.ceil(N / w)); return range(N).map(m => { let c = 0; for (let x = m; x; x &= x - 1) c++; const x = 180 - w * z / 2 + (m % w) * z, y = 14 + Math.floor(m / w) * z; return re(x, y, z - 3, z - 3, c > 1 ? C : Z, `rx="2" stroke="${G}"`) + (z > 24 ? tx(x + z / 2 - 1.5, y + z / 2 + 4, m.toString(2).padStart(s.n, 0), 'middle', c > 1 ? D : M, 10.5) : ''); }).join(''); },
    say: (s, p) => `${s.n} switch${s.n > 1 ? 'es' : ''}, ${2 ** s.n} settings: ${2 ** s.n - s.n - 1} checks are needed, and that many are enough.` + (p.note ? ' ' + p.note : '')
  };

  // ---------- sign ----------
  const cache = {};
  const signs = t => cache[t] ||= (() => { const K = 380, Q = 800, ph = (r, th) => { const a = r * Math.cos(th), b = r * Math.sin(th), a2 = a * a - b * b, b2 = 2 * a * b, u = 1 + a, w = 1 + a + t * a2, z = b + t * b2; return [u * w - b * z, u * z + b * w, a, b]; }; const g = (r, th) => { const [x, y, a, b] = ph(r, th); return [Math.log(Math.hypot(x, y) / r), Math.atan2(y, x) - th]; };
    let br = 1, bv = 1e9; for (let r = .3; r < 3; r += .02) { let m = -1e9; for (let i = 0; i <= 60; i++) m = Math.max(m, g(r, i / 60 * Math.PI)[0]); if (m < bv) { bv = m; br = r; } }
    const G0 = range(Q / 2 + 1).map(i => g(br, i / Q * 6.283185307)), out = []; for (let n = 1; n <= K; n++) { let v = 0; G0.forEach(([l, a], i) => { v += (i && i < Q / 2 ? 2 : 1) * Math.exp(n * (l - bv)) * Math.cos(n * a); }); out.push(v < 0 ? 1 : 0); } return out; })();
  V.signs = signs;
  V.sign = {
    hint: 'Turn the dial. Red marks are negative terms among the first 380.',
    init: () => ({ t: -.2 }), ctl: () => [R('t', 'Dial', -.6, -.1, .005, x => x.toFixed(3))],
    draw: s => { const g = signs(s.t), i0 = g.indexOf(1); return g.map((v, i) => re(10 + (i % 38) * 9, 12 + Math.floor(i / 38) * 15, 7.5, 12, v ? H : C, v ? '' : 'opacity=".45"')).join('') + tx(12, 188, i0 < 0 ? 'No negative term in view' : 'First negative term: number ' + (i0 + 1) + ', counting from zero', 'start', i0 < 0 ? C : H, 14); },
    say: (s, p) => (s.t < -.1506443 ? `Dial at ${s.t.toFixed(3)}, below the threshold −0.150644…: both signs keep appearing for ever${signs(s.t).includes(1) ? '' : ', though none has shown up yet in the first 380'}.` : `Dial at ${s.t.toFixed(3)}, above the threshold −0.150644…: no sign change is claimed here.`) + (p.note ? ' ' + p.note : '')
  };

  // ---------- points ----------
  V.points = {
    hint: 'Change the curve and count its points.',
    init: () => ({ a: 1, b: 3 }), ctl: () => [R('a', 'a', 0, 12), R('b', 'b', 0, 12)],
    draw: s => { let o = '', n = 1; range(13).forEach(x => range(13).forEach(y => { const on = (y * y - x ** 3 - s.a * x - s.b) % 13 === 0; if (on) n++; const X = 22 + x * 14, Y = 186 - y * 14; o += on ? glow(X, Y, 4, C) : ci(X, Y, 1.4, M); })); s.n = n; return o + tx(228, 70, 'points on the curve', 'start', M) + tx(228, 108, n, 'start', n === 21 ? '#fff' : C, 32) + tx(228, 132, 'cap for this size: 21', 'start', M); },
    say: (s, p) => `y² = x³ + ${s.a}x + ${s.b} on a 13-hour clock: ${s.n} points, counting one at infinity.` + (p.note ? ' ' + p.note : '')
  };

  // ---------- bounds ----------
  V.bounds = {
    hint: 'Zoom in until you can see the wall move.',
    init: p => ({ r: 0, z: 6 }),
    ctl: (s, p) => [...(p.rows.length > 1 ? [R('r', 'Which one', 0, p.rows.length - 1, 1, i => p.rows[i][0])] : []), R('z', 'Zoom', 0, 10)],
    draw: (s, p) => { const [l, a, b, end] = p.rows[s.r], up = b > a, d = Math.abs(b - a), full = p.span || Math.max(Math.abs(b) * .5, d * 4), w = full * (d * 2.6 / full) ** (s.z / 10), mid = (a + b) / 2, x = v => 180 + (v - mid) / w * 330, cl = v => Math.max(12, Math.min(348, v)); let o = tx(12, 22, l, 'start', M) + li(12, 110, 348, 110, M, 1.5); const X = cl(x(b)); o += up ? re(X, 82, 348 - X, 56, C, 'opacity=".2"') : re(12, 82, X - 12, 56, C, 'opacity=".2"'); range(11).forEach(i => { o += li(12 + i * 33.6, 106, 12 + i * 33.6, 114, M); });
      if (end !== undefined) o += li(cl(x(end)), 80, cl(x(end)), 140, I, 2, 'stroke-dasharray="3 3"'); o += li(cl(x(a)), 74, cl(x(a)), 146, H, 3) + li(X, 64, X, 146, C, 4) + li(X, 64, X, 146, C, 12, 'opacity=".25"'); const far = Math.abs(x(a) - x(b)) > 24; if (far) o += arrow(cl(x(a)), 60, X, 60, '#fff', 1.6); return o + tx(12, 170, (p.oldName || 'before') + ': ' + a, 'start', H, 13) + tx(12, 190, (p.newName || 'now') + ': ' + b, 'start', C, 13); },
    say: (s, p) => { const [l, a, b] = p.rows[s.r]; return `${l}: the ${b > a ? 'floor rose' : 'ceiling dropped'} by ${Number(Math.abs(b - a).toPrecision(3))}.` + (p.note ? ' ' + p.note : ''); }
  };

  // ---------- bowl ----------
  V.bowl = {
    hint: 'Lift or drop the curve and see when the certificate exists.',
    init: () => ({ b: 2.4, c: 1.7 }), ctl: () => [R('b', 'Depth of the two dips', 0, 4, .1, x => x.toFixed(1)), R('c', 'Lift', -1, 5, .05, x => x.toFixed(2))],
    draw: s => { const f = x => x ** 4 - s.b * x * x + s.c, y = v => 150 - v * 24, P0 = range(121).map(i => { const x = -2.4 + i * .04; return [180 + x * 70, f(x)]; }).filter(q => q[1] < 6); let o = li(0, 150, 360, 150, M); P0.forEach(q => { if (q[1] < 0) o += re(q[0] - 1.4, 150, 3, -q[1] * 24, H); }); return o + pl(P0.map(q => [q[0], y(q[1])]), C, 2.6); },
    say: (s, p) => { const r = s.c - s.b * s.b / 4; return r >= -1e-9 ? `Certificate: (x² − ${(s.b / 2).toFixed(2)})² + ${Math.max(0, r).toFixed(2)}. Two squares, so never negative.` + (p.note ? ' ' + p.note : '') : `Goes ${(-r).toFixed(2)} below zero. No certificate can exist.`; }
  };

  // ---------- pack ----------
  const box = n => { const t = Math.ceil(2 * Math.sqrt(n) - 1e-9), a = Math.floor(t / 2); return [a, t - a]; };
  V.pack = {
    hint: 'Change the family sizes.',
    init: () => ({ a: 7, b: 5, c: 3 }), ctl: () => [R('a', 'Family 1', 1, 30), R('b', 'Family 2', 1, 30), R('c', 'Family 3', 0, 30)],
    draw: s => { const N = [s.a, s.b, s.c].filter(Boolean), T = N.map(n => Math.ceil(2 * Math.sqrt(n) - 1e-9)), side = Math.ceil(T.reduce((a, b) => a + b, 0) / 2), z = 184 / side; let o = re(12, 8, 184, 184, Z, `stroke="${G}"`), x = 0, y = 0; range(side + 1).forEach(i => { o += li(12 + i * z, 8, 12 + i * z, 192, G, .6) + li(12, 8 + i * z, 196, 8 + i * z, G, .6); }); let fl = 0; N.forEach((n, i) => { let [w, h] = box(n); if (w !== h && fl++ % 2) [w, h] = [h, w]; range(n).forEach(k => { o += re(12 + (x + k % w) * z + 1, 8 + (y + Math.floor(k / w)) * z + 1, z - 2, z - 2, [C, H, '#fff'][i], 'rx="1.5"'); }); x += w; y += h; }); s.side = side; return o + tx(220, 80, 'smallest hall', 'start', M) + tx(220, 118, `${side} × ${side}`, 'start', I, 28); },
    say: s => `${s.a + s.b + s.c} guests need a ${s.side} × ${s.side} hall. No row or column mixes families.`
  };

  // ---------- walk ----------
  const kag = (() => { const nb = k => { const [i, j, t] = k; return t === 0 ? [[i, j, 1], [i - 1, j, 1], [i, j, 2], [i, j - 1, 2]] : t === 1 ? [[i, j, 0], [i + 1, j, 0], [i, j, 2], [i + 1, j - 1, 2]] : [[i, j, 0], [i, j + 1, 0], [i, j, 1], [i - 1, j + 1, 1]]; }; const cnt = n => { const on = new Set(), id = q => (q[0] + 20) * 400 + (q[1] + 20) * 4 + q[2]; const rec = (p, k) => { if (!k) return 1; const i = id(p); on.add(i); let t = 0; for (const q of nb(p)) if (!on.has(id(q))) t += rec(q, k - 1); on.delete(i); return t; }; return rec([0, 0, 0], n); }; return { nb, cnt, c: {} }; })();
  const kxy = ([i, j, t]) => { const x = 2 * i + j + (t === 1 ? 1 : t === 2 ? .5 : 0), y = (j + (t === 2 ? .5 : 0)) * 1.732; return [120 + x * 17, 100 - y * 17]; };
  V.walk = {
    hint: 'Lengthen the walk. The counts are done live.',
    init: () => ({ n: 7, k: 1 }), ctl: () => [R('n', 'Steps', 1, 10), B('Another walk', s => { s.k++; })],
    draw: s => { let o = ''; for (let i = -4; i < 5; i++) for (let j = -4; j < 5; j++) for (const t of [0, 1, 2]) { const a = kxy([i, j, t]); if (a[0] < 6 || a[0] > 236 || a[1] < 6 || a[1] > 196) continue; kag.nb([i, j, t]).forEach(q => { const b = kxy(q); if (b[0] > 4 && b[0] < 240 && b[1] > 4 && b[1] < 198) o += li(...a, ...b, G, .8); }); } let P0; const r = rng(s.k * 77); for (let a = 0; a < 200; a++) { P0 = [[0, 0, 0]]; while (P0.length <= s.n) { const c = kag.nb(P0.at(-1)).filter(q => !P0.some(v => v + '' === q + '')); if (!c.length) break; P0.push(c[Math.floor(r() * c.length)]); } if (P0.length > s.n) break; } const c = kag.c[s.n] ||= kag.cnt(s.n); s.c = c; o += pl(P0.map(kxy), C, 4) + glow(...kxy(P0[0]), 4, '#fff') + glow(...kxy(P0.at(-1)), 5, H); return o + tx(250, 70, 'different walks', 'start', M) + tx(250, 102, num(c), 'start', I, 22); },
    say: (s, p) => `${s.n} steps: ${num(s.c)} walks, an average factor of ${(s.c ** (1 / s.n)).toFixed(3)} per step. The proven ceiling on the long-run factor is now 2.56542.`
  };

  // ---------- sphere ----------
  const pts = N => { const k = 'p' + N; return cache[k] ||= (() => { let P0 = range(N).map(i => { const z = 1 - (2 * i + 1) / N, a = i * 2.39996, r = Math.sqrt(1 - z * z); return [r * Math.cos(a), r * Math.sin(a), z]; }); for (let it = 0; it < 170; it++) { const st = .12 / Math.sqrt(N) * (1 - it / 185); P0 = P0.map((a, i) => { let f = [0, 0, 0]; P0.forEach((b, j) => { if (i === j) return; const d = [a[0] - b[0], a[1] - b[1], a[2] - b[2]], q = Math.hypot(...d) ** -7; range(3).forEach(c => { f[c] += d[c] * q; }); }); const l = Math.hypot(...f) || 1, v = a.map((x, c) => x + f[c] / l * st), m = Math.hypot(...v); return v.map(x => x / m); }); } return P0; })(); };
  V.sphere = {
    hint: 'Add points and turn the ball.',
    init: p => ({ n: p.n || 12, a: 20 }), ctl: () => [R('n', 'Points', 3, 32), R('a', 'Turn', 0, 180, 1, x => x + '°')],
    draw: s => { const t = s.a * Math.PI / 180, Q = pts(s.n).map(([x, y, z]) => { const X = x * Math.cos(t) - y * Math.sin(t), Y = x * Math.sin(t) + y * Math.cos(t); return [X, z * .95 - Y * .3, Y]; }).sort((a, b) => b[2] - a[2]); let o = ci(180, 100, 86, Z, `stroke="${G}"`) + ci(150, 70, 40, C, 'opacity=".05"'); Q.forEach(q => { o += q[2] < 0 ? glow(180 + q[0] * 86, 100 - q[1] * 86, 5, C) : ci(180 + q[0] * 86, 100 - q[1] * 86, 3, M); }); return o; },
    say: (s, p) => { const Q = pts(s.n); let m = -1; Q.forEach((a, i) => Q.slice(0, i).forEach(b => { m = Math.max(m, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]); })); return `${s.n} points on an ordinary ball: nearest pair about ${(Math.acos(m) * 57.29578).toFixed(0)}° apart in this arrangement.` + (p.note ? ' ' + p.note : ''); }
  };

  // ---------- code ----------
  const cw = d => { const n = 18, r = rng(9), a = range(n).map(() => r() < .5 ? 0 : 1), ix = range(n).sort((x, y) => (x * 7 % n) - (y * 7 % n)).slice(0, d); return [a, a.map((v, i) => ix.includes(i) ? 1 - v : v), ix]; };
  V.code = {
    hint: 'Tap symbols in the received row to damage them. The receiver picks the closer allowed message.',
    init: () => ({ d: 7, f: [2, 9] }), ctl: () => [R('d', 'Distance', 1, 13, 2), B('Repair', s => { s.f = []; })],
    draw: s => { const [a, b] = cw(s.d), rx = a.map((v, i) => s.f.includes(i) ? 1 - v : v), da = rx.filter((v, i) => v !== a[i]).length, db = rx.filter((v, i) => v !== b[i]).length, z = 18.6; let o = ''; [[a, 'Sent: allowed message A', da <= db], [rx, 'Received', null], [b, 'Allowed message B', db < da]].forEach(([w, l, win], r) => { const y = 20 + r * 62; o += tx(12, y, l, 'start', win ? C : M) + (win ? tx(348, y, 'chosen', 'end', C) : ''); w.forEach((v, i) => { const bad = r === 1 && s.f.includes(i); o += `<g ${r === 1 ? key(i) : ''}>${re(12 + i * z, y + 7, z - 3, 26, bad ? H : v ? C : Z, `rx="2" stroke="${G}" ${r === 1 ? '' : 'opacity=".75"'}`)}${tx(12 + i * z + 8, y + 25, v, 'middle', bad || v ? D : M, 13)}</g>`; }); }); return o; },
    tap: (s, k) => { k = +k; s.f = s.f.includes(k) ? s.f.filter(x => x !== k) : [...s.f, k]; },
    say: (s, p) => { const [a, b, ix] = cw(s.d), n = s.f.length, h = s.f.filter(i => ix.includes(i)).length, ok = n <= s.d - h + (n - h); return `${n} symbol${n === 1 ? '' : 's'} damaged: ${ok ? 'the receiver still recovers A.' : 'the receiver is fooled into B.'} Distance ${s.d} always survives ${(s.d - 1) / 2}.` + (p.note ? ' ' + p.note : ''); }
  };
  V.cells = {
    hint: 'Each dot is one entry in the public table whose ceiling was lowered. Tap one.',
    init: () => ({ i: 0 }), ctl: (s, p) => [R('i', 'Entry', 0, p.cells.length - 1, 1, i => i + 1)],
    draw: (s, p) => { const x = v => 34 + (v - 60) / 200 * 316, y = v => 178 - v / 110 * 160, mx = Math.max(...p.cells.map(c => c[0])), mk = Math.max(...p.cells.map(c => c[1])), X = v => 34 + v / mx * 312, Y = v => 174 - v / mk * 156; let o = li(34, 174, 350, 174, M) + li(34, 174, 34, 14, M) + tx(350, 192, 'message length', 'end', M, 12) + tx(40, 22, 'information carried', 'start', M, 12); p.cells.forEach((c, i) => { o += `<g ${key(i)}>${ci(X(c[0]), Y(c[1]), 7, 'transparent')}${i === s.i ? glow(X(c[0]), Y(c[1]), 5, '#fff') : ci(X(c[0]), Y(c[1]), 2.8, C)}</g>`; }); return o; },
    tap: (s, k) => { s.i = +k; },
    say: (s, p) => { const c = p.cells[s.i]; return `Length ${c[0]}, carrying ${c[1]} symbols: the table allowed a distance of up to ${c[2]}. Now proven to be at most ${c[3]}.`; }
  };

  // ---------- cover ----------
  const dig = i => [Math.floor(i / 27), Math.floor(i / 9) % 3, Math.floor(i / 3) % 3, i % 3], far = (a, b) => dig(a).filter((v, i) => v !== dig(b)[i]).length;
  const ham = range(9).map(i => { const a = Math.floor(i / 3), b = i % 3; return a * 27 + b * 9 + (a + b) % 3 * 3 + (a + 2 * b) % 3; });
  V.cover = {
    hint: 'Tap squares to place slips. Nine are enough, if you choose well.',
    init: () => ({ t: [0, 40, 77] }), ctl: () => [B('Clear', s => { s.t = []; }), B('Show nine that work', s => { s.t = [...ham]; })],
    draw: s => range(81).map(i => { const c = Math.floor(i / 9), r = i % 9, x = 88 + r * 20.6 + Math.floor(r / 3) * 2, y = 5 + c * 20.6 + Math.floor(c / 3) * 2, on = s.t.includes(i), n = s.t.filter(t => far(t, i) <= 1).length; return `<g ${key(i)}>${re(x, y, 18.6, 18.6, on ? '#fff' : n ? C : Z, `rx="2" opacity="${on ? 1 : n ? Math.min(.95, .4 + n * .2) : 1}"`)}</g>`; }).join(''),
    tap: (s, k) => { k = +k; s.t = s.t.includes(k) ? s.t.filter(x => x !== k) : [...s.t, k]; },
    say: (s, p) => { const n = range(81).filter(i => s.t.some(t => far(t, i) <= 1)).length; return `${s.t.length} slip${s.t.length === 1 ? '' : 's'} cover ${n} of 81 outcomes.` + (n === 81 ? s.t.length === 9 ? ' Perfect: nothing covered twice.' : ' Everything is covered.' : '') + (p.note ? ' ' + p.note : ''); }
  };
  V.delete = {
    hint: 'Tap the ring to flip symbols and light up all eight words.',
    init: () => ({ w: [0, 0, 1, 0, 1, 0] }), ctl: () => [B('Show a ring that works', s => { s.w = [0, 0, 1, 0, 1, 1]; })],
    got: w => { const T = new Set(); w.forEach((_, i) => { const q = range(4).map(j => w[(i + j) % w.length]); range(4).forEach(j => T.add(q.filter((_, x) => x !== j).join(''))); }); return T; },
    draw: s => { let o = ci(96, 100, 62, 'none', `stroke="${G}" stroke-width="2"`); s.w.forEach((v, i) => { const a = i / s.w.length * 6.2832, x = 96 + 62 * Math.sin(a), y = 100 - 62 * Math.cos(a); o += `<g ${key(i)}>${ci(x, y, 21, v ? C : Z, `stroke="${C}"`)}${tx(x, y + 6, v, 'middle', v ? D : I, 17)}</g>`; }); const T = V.delete.got(s.w); range(8).forEach(i => { const b = i.toString(2).padStart(3, 0), x = 206 + (i % 2) * 74, y = 22 + (i >> 1) * 43; o += re(x, y, 64, 34, T.has(b) ? C : Z, `rx="3" stroke="${G}"`) + tx(x + 32, y + 23, b, 'middle', T.has(b) ? D : M, 16); }); return o; },
    tap: (s, k) => { s.w[k] ^= 1; },
    say: s => { const n = V.delete.got(s.w).size; return `${n} of 8 words found.` + (n === 8 ? ' Complete, and no ring shorter than six can do it.' : ''); }
  };

  // ---------- interleave ----------
  V.interleave = {
    hint: 'Lengthen the scratch, then switch the shuffle on.',
    init: () => ({ b: 9, m: 'no' }), ctl: () => [R('b', 'Length of the scratch', 0, 30), P('m', 'Order sent', [['no', 'Word by word'], ['yes', 'Shuffled']])],
    draw: s => { const W = 8, L = 9, at = i => s.m === 'yes' ? [i % W, Math.floor(i / W)] : [Math.floor(i / L), i % L], hit = new Set(range(s.b).map(i => at(i + 20).join())); let o = '', lost = 0; range(W).forEach(w => { const n = range(L).filter(l => hit.has([w, l].join())).length, dead = n > 2; lost += dead; range(L).forEach(l => { o += re(60 + l * 27, 8 + w * 23.5, 24, 20, hit.has([w, l].join()) ? H : C, `rx="2" opacity="${hit.has([w, l].join()) ? 1 : dead ? .15 : .6}"`); }); o += tx(52, 23 + w * 23.5, 'word ' + (w + 1), 'end', dead ? H : M, 12); }); s.l = lost; return o; },
    say: (s, p) => `${s.b} symbols destroyed in a row: ${s.l} of 8 words lost (each word can repair two).` + (p.note ? ' ' + p.note : '')
  };

  // ---------- mult ----------
  V.mult = {
    hint: 'Switch between methods. Each square is one operation.',
    init: (p) => ({ i: p.list.length - 1 }), ctl: (s, p) => [P('i', 'Method', p.list.map((l, i) => [i, l[0]]))],
    draw: (s, p) => { const per = p.per || 1, mx = Math.max(...p.list.map(l => l[1])) / per, w = Math.ceil(Math.sqrt(mx * 1.3)), z = Math.min(20, 178 / Math.ceil(mx / w)), n = p.list[s.i][1] / per; let o = ''; range(Math.round(mx)).forEach(i => { o += re(14 + (i % w) * z, 12 + Math.floor(i / w) * z, z - 2, z - 2, i < n ? C : 'none', `rx="1.5" stroke="${i < n ? C : H}" stroke-width=".8" ${i < n ? '' : 'opacity=".8"'}`); }); const lines = (p.unit || 'multiplications').split(/ (?=for )/); return o + tx(228, 72, num(p.list[s.i][1]), 'start', I, 32) + lines.map((l, i) => tx(228, 98 + i * 18, l, 'start', M, 13)).join('') + (per > 1 ? tx(228, 106 + lines.length * 18, `1 square = ${per}`, 'start', M, 13) : ''); },
    say: (s, p) => p.list[s.i][2] + (p.note ? ' ' + p.note : '')
  };
  V.trick = {
    hint: 'Change the sides and check that the areas always agree.',
    init: () => ({ a: 5, b: 3, c: 4, d: 6 }), ctl: () => ['a', 'b', 'c', 'd'].map(k => R(k, k, 1, 9)),
    draw: s => { const k = 168 / Math.max(s.a + s.b, s.c + s.d), A = s.a * k, Q = s.b * k, E = s.c * k, F = s.d * k; const T = (x, y, w, h, v, c) => re(x, y, w - 2, h - 2, c, 'opacity=".85"') + (w > 26 && h > 18 ? tx(x + w / 2, y + h / 2 + 5, v, 'middle', D, 14) : ''); return T(14, 14, A, E, s.a * s.c, C) + T(14 + A, 14, Q, E, s.b * s.c, '#fff') + T(14, 14 + E, A, F, s.a * s.d, '#fff') + T(14 + A, 14 + E, Q, F, s.b * s.d, H) + tx(210, 60, 'whole square', 'start', M) + tx(210, 86, num((s.a + s.b) * (s.c + s.d)), 'start', I, 22) + tx(210, 124, 'white area', 'start', M) + tx(210, 150, num(s.a * s.d + s.b * s.c), 'start', I, 22); },
    say: (s, p) => `(${s.a}+${s.b}) × (${s.c}+${s.d}) − ${s.a * s.c} − ${s.b * s.d} = ${s.a * s.d + s.b * s.c}. Three multiplications, not four.` + (p.note ? ' ' + p.note : '')
  };

  // ---------- layers ----------
  const tgt = (() => { const L = [[0b10110, 0b11001], [0b01101, 0b10110], [0b11011, 0b01011]]; return { L, g: range(25).map(i => L.reduce((t, [r, c]) => t ^ ((r >> Math.floor(i / 5) & 1) & (c >> i % 5 & 1)), 0)) }; })();
  V.layers = {
    hint: 'Pick rows and columns, press Flip, and copy the target with as few flips as you can. Three is enough.',
    init: () => ({ r: 0b10110, c: 0b11001, g: Array(25).fill(0), n: 0 }),
    ctl: () => [B('Flip', s => { s.g = s.g.map((v, i) => v ^ ((s.r >> Math.floor(i / 5) & 1) & (s.c >> i % 5 & 1))); s.n++; }), B('Start again', s => { s.g.fill(0); s.n = 0; }), B('Show the three', s => { s.g = [...tgt.g]; s.n = 3; })],
    draw: s => { let o = tx(256, 18, 'target', 'start', M); range(25).forEach(i => { const r = Math.floor(i / 5), c = i % 5, sel = s.r >> r & 1 && s.c >> c & 1; o += re(44 + c * 30, 36 + r * 30, 27, 27, s.g[i] ? C : Z, `rx="2" stroke="${sel ? '#fff' : G}"`) + re(256 + c * 18, 28 + r * 18, 16, 16, tgt.g[i] ? C : Z, 'rx="1"'); }); range(5).forEach(i => { o += `<g ${key('r' + i)} data-n="Row ${i + 1}">${re(8, 36 + i * 30, 28, 27, s.r >> i & 1 ? '#fff' : Z, `rx="13" stroke="${G}"`)}</g><g ${key('c' + i)} data-n="Column ${i + 1}">${re(44 + i * 30, 4, 27, 26, s.c >> i & 1 ? '#fff' : Z, `rx="13" stroke="${G}"`)}</g>`; }); return o; },
    tap: (s, k) => { s[k[0]] ^= 1 << +k[1]; },
    say: (s, p) => { const m = s.g.every((v, i) => v === tgt.g[i]); return (m ? `Matched with ${s.n} flip${s.n === 1 ? '' : 's'}.` : `${s.n} flip${s.n === 1 ? '' : 's'} used, ${s.g.filter((v, i) => v !== tgt.g[i]).length} pixels still wrong.`) + (p.note ? ' ' + p.note : ''); }
  };
}
