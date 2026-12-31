// Regression test for the rounding picture (V.order in docs/js/viz-more.js). Run: node tools/test_order.js
// Reference: real double-precision sums at 2^53, where whole numbers stop being storable and only even steps remain.
const fs = require('fs'), path = require('path'), vm = require('vm'), assert = require('assert');
const js = process.argv[2] || path.join(__dirname, '../docs/js');
const V = vm.runInNewContext(['stage.js', 'viz-more.js'].map(f => fs.readFileSync(path.join(js, f), 'utf8')).join('\n') + '\nV');
const TOP = 2 ** 53, store = v => TOP + v - TOP, m = V.order, minus = x => String(x).replace('-', '−');
const marks = svg => [...svg.matchAll(/<circle cx="([-\d.]+)" cy="(\d+)" r="4" fill="#fff"/g)].map(q => [+q[1], +q[2]]);
const arcs = svg => [...svg.matchAll(/<path d="M([-\d.]+) (\d+)Q[-\d.]+ [-\d.]+ ([-\d.]+) /g)].map(q => [+q[1], +q[2], +q[3]]);
const X = v => Math.round((24 + (v + 28) * 5.2) * 10) / 10;

const slider = m.ctl(m.init(), {}).find(c => c.t === 'r'), positions = [];
for (let n = slider.min; n <= slider.max; n += slider.step) positions.push(n);
const shown = positions.map(n => String(slider.fmt(n)));

// Boundary: every whole number up to 0, then 2 and 4, each once. The positive odd starts 1 and 3 cannot be chosen.
assert.deepStrictEqual(shown, [...Array.from({ length: 27 }, (_, i) => i - 26), 2, 4].map(minus), 'slider offers exactly the storable starts');
for (const odd of [1, 3]) { assert.notStrictEqual(store(odd), odd); assert(!shown.includes(String(odd)), `start ${odd} must not be offered`); }

// Label, marker, first arc, text and end points all use the same start.
let cases = 0;
m.lists.forEach(([, lists, agree], i) => {
  let same = true;
  positions.forEach((n, k) => {
    const s = { ...m.init(), i, [slider.k]: n }, svg = m.draw(s, {}, true), say = m.say(s, {}), start = Number(shown[k].replace('−', '-'));
    const at = `list ${i}, start ${start}`, ends = lists.map(q => q.reduce((v, a) => store(v + a), start));
    assert.strictEqual(store(start), start, at + ': storable');
    assert.deepStrictEqual(marks(svg), [[X(start), 50], [X(start), 150]], at + ': marker');
    lists.forEach((q, j) => { let v = start; const row = arcs(svg).filter(a => a[1] === (j ? 150 : 50)); assert.strictEqual(row.length, q.length);
      q.forEach((a, h) => { const w = store(v + a); assert.deepStrictEqual([row[h][0], row[h][2]], [X(v), X(w)], `${at}: step ${h + 1}`); v = w; }); });
    assert(say.startsWith(`Starting at ${minus(start)}, one list ends at ${minus(ends[0])} and the other at ${minus(ends[1])}. `), at + ': ' + say);
    same = same && ends[0] === ends[1]; cases++;
  });
  assert.strictEqual(same, !!agree, `list ${i}: claim about agreement`);
});

// Odd sums past the boundary: 1 rounds down to 0, 3 rounds up to 4, and so on, as real arithmetic does.
for (let v = -26; v <= 60; v++) if (store(v) === v) for (let a = 1; a <= 18; a++) { assert.strictEqual(m.plus(v, a), store(v + a), `${v} + ${a}`); cases++; }
console.log(`rounding picture: ${positions.length} starts, ${cases} cases agree with real arithmetic`);
