// Regression test for the web of bars (V.rigid in docs/js/viz-more.js). Run: node tools/test_rigid.js
// Reference: the rank of the rigidity matrix at random positions, computed modulo a prime.
const fs = require('fs'), path = require('path'), vm = require('vm'), assert = require('assert');
const V = vm.runInNewContext(['stage.js', 'viz-more.js'].map(f => fs.readFileSync(path.join(__dirname, '../docs/js', f), 'utf8')).join('\n') + '\nV'), check = V.rigid.check;
const Q = 32749; let seed = 2027; const rnd = () => (seed = seed * 48271 % 2147483647) % Q;
const inv = a => { let r = 1, e = Q - 2; for (; e; e >>= 1, a = a * a % Q) if (e & 1) r = r * a % Q; return r; };
const rank = (t, d) => {
  const g = t.flatMap((n, i) => Array(n).fill(i)), x = g.map(() => Array.from({ length: d }, rnd)), piv = new Map();
  g.forEach((a, i) => g.slice(0, i).forEach((b, j) => {
    if (a === b) return;
    const r = new Int32Array(g.length * d); for (let k = 0; k < d; k++) { const v = (x[i][k] - x[j][k] + Q) % Q; r[i * d + k] = v; r[j * d + k] = (Q - v) % Q; }
    for (let c = 0; c < r.length; c++) if (r[c]) { const p = piv.get(c); if (!p) { const s = inv(r[c]); for (let k = c; k < r.length; k++) r[k] = r[k] * s % Q; piv.set(c, r); return; } const f = Q - r[c]; for (let k = c; k < r.length; k++) if (p[k]) r[k] = (r[k] + f * p[k]) % Q; }
  }));
  return piv.size;
};
let n = 0; const same = (t, d) => { assert.strictEqual(check(t, d).rank, rank(t, d), `${t} in ${d} dimensions`); n++; };
const parts = (left, most, k) => left === 0 ? [[]] : k === 0 ? [] : Array.from({ length: Math.min(left, most) }, (_, i) => i + 1).flatMap(a => parts(left - a, a, k - 1).map(r => [a, ...r]));
for (let d = 2; d <= 5; d++) for (let N = 2; N <= d + 6; N++) parts(N, N, 4).forEach(t => same(t, d));
[[[10, 6, 4], 8], [[12, 12, 9, 3], 17], [[13, 12, 7, 4], 17], [[9, 8, 8, 8], 17], /* the three largest groups decide: */ [[11, 9, 6], 11], [[12, 8, 8], 12], [[11, 10, 9], 13], [[11, 9, 6, 1], 12], [[13, 12, 10, 2], 17]].forEach(([t, d]) => same(t, d));
assert.deepStrictEqual([check([12, 12, 9, 3], 17), check([13, 12, 7, 4], 17)].map(w => [w.bars, w.need, w.rank]), [[459, 459, 459], [459, 459, 456]]);
console.log(`web of bars: ${n} cases agree with the rank at random positions`);
