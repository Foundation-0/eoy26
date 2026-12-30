// Explorable pictures: memory, reasoning and speed of small AI systems.
{
  // ---------- facts: a memory made of dots and lines ----------
  const node = { Ana: [44, 176], Bo: [150, 108], Cy: [276, 168], Di: [392, 92], Ed: [508, 160], Gus: [262, 52], Hal: [404, 34], Ivy: [66, 62] };
  const text = [['Ana', 'teacher', 'Bo'], null, ['Ivy', 'friend', 'Ana'], ['Bo', 'sister', 'Cy'], null, ['Gus', 'boss', 'Hal'], ['Cy', 'boss', 'Di'], null, ['Di', 'friend', 'Ed']];
  const chat = { 1: 'It rained until noon.', 4: 'The café had run out of bread.', 7: 'Nobody could find the good scissors.' };
  const ask = ['teacher', 'sister', 'boss', 'friend'];
  const facts = s => text.slice(0, s.read).filter(Boolean).map(f => s.edit && f[0] === 'Bo' ? ['Bo', 'sister', 'Gus'] : f);
  const walk = s => { let at = 'Ana', path = ['Ana']; for (const r of ask.slice(0, s.hops)) { const f = facts(s).find(f => f[0] === at && f[1] === r); if (!f) return { path, miss: at + '’s ' + r }; at = f[2]; path.push(at); } return { path }; };
  V.facts = {
    hint: 'Feed it more of the text, ask a longer question, then rewrite one fact and watch the answer change.',
    box: [560, 230],
    init: () => ({ read: 9, hops: 3, edit: false }),
    ctl: () => [R('read', 'Sentences read', 0, 9), R('hops', 'Steps in the question', 1, 4), B(s => s.edit ? 'Put the fact back' : 'Rewrite one fact', s => { s.edit = !s.edit; })],
    draw: (s, p, live) => {
      const r = rng(7), w = walk(s), F = facts(s); let o = '', tags = '';
      for (let i = 0; i < 70; i++) o += ci(r() * 560, r() * 230, r() < .15 ? 1.6 : .8, M, 'opacity=".5"');
      const seen = new Set(F.flatMap(f => [f[0], f[2]])); seen.add('Ana');
      for (const [a, l, b] of F) {
        const [x1, y1] = node[a], [x2, y2] = node[b], i = w.path.indexOf(a), on = i >= 0 && w.path[i + 1] === b;
        o += li(x1, y1, x2, y2, on ? C : G, on ? 9 : 1.5, on ? 'opacity=".25"' : '') + li(x1, y1, x2, y2, on ? C : M, on ? 2.5 : 1.2);
        tags += tx((x1 + x2) / 2, (y1 + y2) / 2 + 5, l, 'middle', on ? C : M, 14, HALO);
      }
      for (const n of seen) { const [x, y] = node[n], i = w.path.indexOf(n), last = i >= 0 && i === w.path.length - 1; o += i >= 0 ? glow(x, y, last ? 9 : 6, last ? '#fff' : C) : ci(x, y, 5, M); tags += tx(x, n === 'Ivy' || n === 'Hal' ? y - 14 : y + 14 + 14 * zoom, n, 'middle', i >= 0 ? I : M, 16, HALO); }
      return o + tags;
    },
    say: s => { const w = walk(s), q = 'Ana' + ask.slice(0, s.hops).map(r => '’s ' + r).join(''), l = text[s.read - 1], c = l ? `${l[0]}’s ${l[1]} is ${s.edit && l[0] === 'Bo' ? 'Gus' : l[2]}.` : chat[s.read - 1];
      return (c ? `Last sentence read: “${c}”${l ? '' : ' No fact there, so nothing is stored.'} ` : 'Nothing read yet. ') + (w.miss ? `Who is ${q}? No line stored for ${w.miss}, so it says it does not know.` : `Who is ${q}? ${w.path.at(-1)}. ${w.path.length - 1} exact step${w.path.length > 2 ? 's' : ''}: ${w.path.join(' → ')}.`); }
  };

  // ---------- slots: what to forget when memory is full ----------
  const stream = (() => { const r = rng(12); return range(60).map(i => ({ real: [1, 3, 6, 8].includes(i), c: [1, 3, 6, 8].includes(i) ? .9 + r() * .09 : .1 + r() * .5 })); })();
  const held = s => { const a = stream.slice(0, s.len).map((e, i) => ({ ...e, i })); return s.keep === 'old' ? a.slice(-8) : a.sort((x, y) => y.c - x.c).slice(0, 8).sort((x, y) => x.i - y.i); };
  V.slots = {
    hint: 'Blue squares are real facts, planted early. Lengthen the text and switch the rule.',
    init: p => ({ len: p.len || 40, keep: p.keep || 'old' }),
    ctl: () => [R('len', 'Things that looked like facts', 4, 60), P('keep', 'When full, throw out', [['old', 'The oldest'], ['sure', 'The least certain']])],
    draw: (s, p) => {
      const h = held(s); let o = tx(12, 22, 'Eight memory slots', 'start', M);
      range(8).forEach(i => { const e = h[i], x = 12 + i * 42.5; o += re(x, 32, 36, 36, 'none', `stroke="${G}" stroke-width="1.5" rx="3"`); if (e) o += e.real ? re(x - 2, 30, 40, 40, C, 'opacity=".25" rx="5"') + re(x + 3, 35, 30, 30, C, 'rx="2"') : re(x + 3, 35, 30, 30, M, 'opacity=".35" rx="2"'); });
      (p.rows || []).forEach(([l, a, b, of], i) => { const y = 98 + i * 50; o += tx(12, y, l, 'start', M) + tx(348, y, `out of ${num(of)}`, 'end', M);
        [[a, H], [b, C]].forEach(([v, c], j) => { o += re(12, y + 6 + j * 14, 336, 11, Z) + re(12, y + 6 + j * 14, 336 * v / of, 11, c) + tx(Math.min(300, 18 + 336 * v / of), y + 16 + j * 14, num(v), 'start', 336 * v / of > 290 ? D : I, 11); }); });
      return o;
    },
    say: (s, p) => { const n = held(s).filter(e => e.real).length, all = stream.slice(0, s.len).filter(e => e.real).length; return `${n} of ${all} real facts still remembered in this toy.` + (p.rows ? ` Bars: measured answers right, ${p.names || 'oldest-out in red, least-certain-out in blue'}.` : ''); }
  };

  // ---------- decoy: sentences that only sound like facts ----------
  const lines = [['Mira is Tom’s boss.', 1], ['It is not true that Mira is Tom’s boss.', 0], ['If Mira were Tom’s boss, he would know.', 0], ['Jo claims that Mira is Tom’s boss.', 0], ['Mira used to be Tom’s boss.', 0]];
  V.decoy = {
    hint: 'Tap a sentence to decide whether it should be written into memory. Then compare with the two machines.',
    init: () => ({ m: 'you', y: [1, 0, 0, 1, 0] }),
    ctl: () => [P('m', 'Who decides', [['you', 'You'], ['old', 'Pattern spotter'], ['new', 'With a gatekeeper']])],
    draw: (s, p) => { const w = i => s.m === 'old' ? 1 : s.m === 'new' ? lines[i][1] : s.y[i];
      return lines.map(([l, ok], i) => { const on = w(i), bad = on && !ok, y = 10 + i * 37; return `<g ${s.m === 'you' ? key(i) + ` data-n="${esc(l)}"` : ''}>${re(8, y, 344, 32, Z, `rx="3" stroke="${on ? bad ? H : C : G}" stroke-width="1.5"`)}${tx(18, y + 21, l, 'start', on ? I : M, 13.5)}${tx(342, y + 21, on ? 'stored' : 'ignored', 'end', on ? bad ? H : C : M, 12)}</g>`; }).join(''); },
    tap: (s, k) => { s.y[k] ^= 1; },
    say: (s, p) => { const w = lines.map(([, ok], i) => s.m === 'old' ? 1 : s.m === 'new' ? ok : s.y[i]), bad = w.filter((v, i) => v && !lines[i][1]).length, miss = w.filter((v, i) => !v && lines[i][1]).length;
      return (bad || miss ? `${bad} false memor${bad === 1 ? 'y' : 'ies'} stored${miss ? ', and the one real fact was missed' : ''}.` : 'Exactly the one real fact is stored.') + (p.note ? ' ' + p.note : ''); }
  };

  // ---------- route: send a question to the right machine ----------
  const qs = [['a', 'ASK Ana / teacher / sister', 1], ['b', 'Write me a poem about rain', 0], ['c', 'So who is the sister of Ana’s teacher?', 2]];
  V.route = {
    hint: 'Send each kind of question in and watch which way it goes.',
    init: () => ({ q: 'a' }),
    ctl: () => [P('q', 'Send in', [['a', 'A strict query'], ['b', 'A poem request'], ['c', 'The same query, chatty']])],
    draw: (s, p) => { const q = qs.find(x => x[0] === s.q), up = q[2] === 1; let o = tx(12, 24, '“' + q[1] + '”', 'start', I, 14);
      o += arrow(30, 40, 30, 74, C) + re(12, 76, 80, 34, 'none', `stroke="${I}" stroke-width="1.5" rx="3"`) + tx(52, 98, 'sorter', 'middle');
      [[60, 'exact graph walk', up], [122, 'language model', !up]].forEach(([y, l, on]) => { o += arrow(94, 93, 168, y + 16, on ? C : G, on ? 3 : 1.5) + re(172, y, 176, 34, on ? C : 'none', `stroke="${on ? C : G}" rx="3" stroke-width="1.5"`) + tx(260, y + 22, l, 'middle', on ? D : M); });
      (p.rows || []).slice(0, 2).forEach(([l, v], i) => { const y = 164 + i * 18; o += tx(12, y + 10, l, 'start', M, 12) + re(130, y, 180, 12, Z) + re(130, y, 180 * v / p.of, 12, i ? H : C) + tx(348, y + 10, num(v), 'end', I, 12); }); return o; },
    say: (s, p) => ({ a: 'Recognised as an exact question. The answer is walked, checked, and comes with its path.', b: 'Not a graph question. It passes through to the language model unchanged.', c: 'Same meaning, different wording. A strict sorter does not recognise it, so it falls through to the language model, which may guess.' })[s.q] + (p.rows ? ` Bars: right answers out of ${num(p.of)}.` : '')
  };

  // ---------- race: speeds side by side ----------
  V.race = {
    hint: 'Drag the clock and compare how far each one gets.',
    init: () => ({ t: 6 }),
    ctl: (s, p) => [R('t', 'Clock', 0, 10, .5, x => x + (p.clock || ' s'))],
    draw: (s, p) => { const mx = Math.max(...p.rows.map(r => r[1])), n = p.rows.length, h = Math.min(56, 172 / n);
      return p.rows.map(([l, v, c], i) => { const y = 26 + i * h, w = 336 * v / mx * s.t / 10, col = c ? C : M; return tx(12, y, l, 'start', c ? I : M) + tx(348, y, num(v) + ' ' + p.unit, 'end', c ? C : M) + re(12, y + 7, 336, 10, Z) + re(12, y + 7, w, 10, col, c ? '' : 'opacity=".6"') + glow(12 + w, y + 12, 5, c ? '#fff' : M); }).join(''); },
    say: (s, p) => { const a = p.rows.find(r => r[2]) || p.rows[0], b = p.rows.find(r => !r[2]) || p.rows[1]; return `After ${s.t}${p.clock || ' s'}: ${num(Math.round(a[1] * s.t))} against ${num(Math.round(b[1] * s.t))}. That is ${(a[1] / b[1]).toFixed(a[1] / b[1] > 20 ? 0 : 2)} times.` + (p.note ? ' ' + p.note : ''); }
  };

  // ---------- gates: tests written before the experiment ----------
  V.gates = {
    hint: 'Tap a gate to open it and see the result.',
    init: p => ({ open: [1] }),
    ctl: (s, p) => [B('Open all the gates', s => { s.open = p.rows.map(() => 1); })],
    draw: (s, p) => { const n = p.rows.length, h = 184 / n; return p.rows.map(([l, ok], i) => { const y = 8 + i * h, on = s.open[i]; return `<g ${key(i)} data-n="${esc(l)}">${re(8, y, 344, h - 6, Z, `rx="3" stroke="${on ? ok ? C : H : G}" stroke-width="1.5"`)}${tx(20, y + h / 2 + 2, l, 'start', I, 13)}${on ? (ok ? glow(326, y + h / 2 - 3, 5, C) : pl([[320, y + h / 2 - 9], [332, y + h / 2 + 3]], H, 3) + pl([[332, y + h / 2 - 9], [320, y + h / 2 + 3]], H, 3)) : tx(332, y + h / 2 + 2, '?', 'end', M, 15)}</g>`; }).join(''); },
    tap: (s, k) => { s.open[k] = 1; },
    say: (s, p) => { const o = p.rows.filter((r, i) => s.open[i]); return `${o.length} of ${p.rows.length} opened: ${o.filter(r => r[1]).length} passed, ${o.filter(r => !r[1]).length} failed.` + (o.length === p.rows.length && p.note ? ' ' + p.note : ''); }
  };

  // ---------- quant: squeezing numbers onto few levels ----------
  const wts = seed => { const r = rng(seed); const g = () => (r() + r() + r() + r() - 2); return range(28).map(i => g() * (i < 14 ? 1 : .32)); };
  const snap = (x, s, amp) => { const n = 2 ** s.bits, st = 2 * amp / (n - 1); return Math.max(-amp, Math.min(amp, Math.round((x + amp) / st) * st - amp)); };
  const amps = (w, s) => s.b === 'one' ? w.map(() => 1.5) : w.map((_, i) => { const g = w.slice(i < 14 ? 0 : 14, i < 14 ? 14 : 28); return Math.max(...g.map(Math.abs)); });
  const qerr = (w, s) => { const a = amps(w, s); return Math.sqrt(w.reduce((t, x, i) => t + (x - snap(x, s, a[i])) ** 2, 0) / w.length); };
  V.quant = {
    hint: 'Change the number of bits, then give each half its own ruler.',
    init: p => ({ bits: p.bits || 3, b: p.b || 'one' }),
    ctl: () => [R('bits', 'Bits per number', 2, 6, 1, b => `${b} (${2 ** b} levels)`), P('b', 'Ruler', [['one', 'One for all'], ['two', 'One per group']])],
    draw: (s, p) => { const w = wts(p.seed || 1), a = amps(w, s), y = v => 78 - v * 44; let o = '';
      [0, 14].forEach(g => { const n = 2 ** s.bits; if (n <= 32) range(n).forEach(i => { const v = -a[g] + 2 * a[g] * i / (n - 1); o += li(12 + g * 12, y(v), 178 + g * 12, y(v), G, 1); }); });
      w.forEach((x, i) => { const X = 18 + i * 12, q = snap(x, s, a[i]); o += li(X, y(x), X, y(q), H, 3) + ci(X, y(x), 2.6, I) + ci(X, y(q), 2, C); });
      if (p.rows) p.rows.forEach(([l, v, c], i) => { const mx = Math.max(...p.rows.map(r => r[1])), Y = 158 + i * 20; o += tx(12, Y + 10, l, 'start', M, 12) + re(150, Y, 140, 12, Z) + re(150, Y, 140 * v / mx, 12, c ? C : M) + tx(348, Y + 10, v + (p.unit || ''), 'end', c ? C : M, 12); }); return o; },
    say: (s, p) => `Rounding error in this toy: ${qerr(wts(p.seed || 1), s).toFixed(3)} (red lines). Memory: ${s.bits} bits per number whichever ruler you use.` + (p.note ? ' ' + p.note : '')
  };

  // ---------- state: rereading everything, or carrying a summary ----------
  V.state = {
    hint: 'Make the text longer and watch the two desks.',
    init: () => ({ n: 40 }),
    ctl: (s, p) => [R('n', 'Text length', 4, 100, 1, x => num(Math.round(x * (p.max || 8192) / 100)) + ' characters')],
    draw: (s, p) => { let o = tx(12, 20, 'Keep every page', 'start', H) + tx(252, 20, 'One notebook', 'start', C); range(100).forEach(i => { o += re(12 + (i % 20) * 11, 30 + Math.floor(i / 20) * 15, 8, 11, i < s.n ? H : Z, 'rx="1"'); });
      o += re(248, 34, 40, 54, C, 'opacity=".2" rx="5"') + re(254, 38, 28, 46, C, 'rx="2"');
      (p.rows || []).forEach(([l, v], i) => { o += tx(12, 134 + i * 24, l, 'start', M) + tx(348, 134 + i * 24, v, 'end', I, 14); }); return o; },
    say: (s, p) => `At this length the left desk holds ${s.n} pages and the notebook is still one.` + (p.note ? ' ' + p.note : '')
  };

  // ---------- dilate: skipping stones ----------
  V.dilate = {
    hint: 'Change how far each step reaches back.',
    init: () => ({ d: 4, keep: 92 }),
    ctl: () => [R('d', 'Reach', 1, 12), R('keep', 'Kept at each hand-over', 70, 99, 1, x => x + '%')],
    draw: s => { let o = '', x = i => 18 + i * 13.5, hop = Math.floor(24 / s.d); range(25).forEach(i => { o += ci(x(i), 120, 3, M); });
      range(hop).forEach(k => { const a = x(k * s.d), b = x((k + 1) * s.d), str = (s.keep / 100) ** (k + 1); o += `<path d="M${f1(a)} 116Q${f1((a + b) / 2)} ${f1(110 - s.d * 9)} ${f1(b)} 116" fill="none" stroke="${C}" stroke-width="${f1(1 + 5 * str)}" opacity="${(.25 + .75 * str).toFixed(2)}"/>`; });
      o += glow(x(0), 120, 5, '#fff') + glow(x(hop * s.d), 120, 5, C); return o + re(12, 158, 336, 12, Z) + re(12, 158, 336 * (s.keep / 100) ** hop, 12, C) + tx(12, 190, 'How much of the clue survives', 'start', M); },
    say: (s, p) => { const h = Math.floor(24 / s.d); return `${h} hand-over${h > 1 ? 's' : ''}, ${Math.round(100 * (s.keep / 100) ** h)}% of the signal left.` + (p.note ? ' ' + p.note : ''); }
  };

  // ---------- prune: skip what cannot matter ----------
  V.prune = {
    hint: 'Raise the score you already have in hand and watch boxes close.',
    init: () => ({ have: 60 }),
    ctl: () => [R('have', 'Best score so far', 0, 88)],
    draw: s => { const r = rng(5); return range(40).map(i => { const top = i === 23 ? 92 : 10 + r() * r() * 88, x = 14 + (i % 10) * 34, y = 14 + Math.floor(i / 10) * 45, on = top > s.have; return re(x, y, 28, 36, Z, `stroke="${on ? C : G}" rx="2"`) + re(x + 4, y + 32 - 28 * top / 100, 20, 28 * top / 100, on ? C : M, on ? '' : 'opacity=".3"'); }).join(''); },
    say: (s, p) => { const r = rng(5), n = range(40).filter(i => (i === 23 ? 92 : 10 + r() * r() * 88) <= s.have).length; return `${n} of 40 boxes skipped without opening. The true winner (92) is always in a box that stays open.` + (p.note ? ' ' + p.note : ''); }
  };

  // ---------- drift: tiny turning errors ----------
  V.drift = {
    hint: 'Increase the error and the number of steps, then switch the refresh on.',
    init: () => ({ e: 2, n: 6, r: 'no' }),
    ctl: (s, p) => [R('e', 'Error in each turn', 0, 6, .5, x => x + '°'), R('n', 'Steps', 1, 9), P('r', 'Refresh', [['no', 'Off'], ['yes', 'On']])],
    draw: s => { const e = s.r === 'yes' ? (s.e ** 2) / 57 : s.e; let o = '', cx = 100, cy = 100; o += ci(cx, cy, 76, 'none', `stroke="${G}" stroke-width="1.5"`) + arrow(cx, cy, cx, cy - 76, M, 1.5);
      const a = i => s.r === 'yes' ? Math.min(180, e * (1 + (i % 3))) : Math.min(180, s.e * 1.618 ** i); const t = a(s.n) * Math.PI / 180; o += arrow(cx, cy, cx + 76 * Math.sin(t), cy - 76 * Math.cos(t), a(s.n) > 45 ? H : C, 4);
      range(s.n + 1).forEach(i => { const v = Math.min(150, a(i) * 1.5); o += re(204 + i * 15, 172 - v, 10, v, a(i) > 45 ? H : C); }); return o + li(200, 172, 352, 172, M) + tx(204, 190, 'error after each step', 'start', M); },
    say: (s, p) => { const v = s.r === 'yes' ? (s.e ** 2) / 57 * (1 + (s.n % 3)) : Math.min(180, s.e * 1.618 ** s.n); return `Off by ${v.toFixed(1)}° after ${s.n} step${s.n > 1 ? 's' : ''}. ` + (s.r === 'yes' ? 'With refresh only the much smaller second-order error remains.' : 'Without refresh the error grows about 1.6 times per level.') + (p.note ? ' ' + p.note : ''); }
  };

  // ---------- expr: the order of doing things ----------
  V.expr = {
    hint: 'Pick a wiring.',
    init: () => ({ w: 'l' }), ctl: () => [P('w', 'Wiring', [['l', 'Left to right'], ['t', 'Multiply first']]), B('New sum', s => { s.n = (s.n || 0) + 1; })],
    draw: s => { const r = rng(3 + (s.n || 0)), a = 2 + Math.floor(r() * 7), b = 2 + Math.floor(r() * 7), c = 2 + Math.floor(r() * 7); Object.assign(s, { a, b, c }); const L = s.w === 'l', x = [70, 180, 290]; let o = ''; const j = L ? [125, 100] : [235, 100], top = [180, 50];
      o += li(x[L ? 0 : 1], 150, ...j, C, 3) + li(x[L ? 1 : 2], 150, ...j, C, 3) + li(...j, ...top, C, 3) + li(x[L ? 2 : 0], 150, ...top, C, 3);
      [a, b, c].forEach((v, i) => { o += glow(x[i], 160, 14, D) + tx(x[i], 166, v, 'middle', I, 18); }); o += ci(...j, 15, C) + tx(j[0], j[1] + 6, L ? '+' : '×', 'middle', D, 18) + ci(...top, 15, C) + tx(180, 56, L ? '×' : '+', 'middle', D, 18); return o + tx(180, 24, L ? (a + b) * c : a + b * c, 'middle', L ? H : '#fff', 20); },
    say: (s, p) => `${s.a} + ${s.b} × ${s.c}: this wiring gives ${s.w === 'l' ? (s.a + s.b) * s.c : s.a + s.b * s.c}; the correct answer is ${s.a + s.b * s.c}.` + (p.note ? ' ' + p.note : '')
  };

  // ---------- ripple: wave against diffusion ----------
  V.ripple = {
    hint: 'Let more rounds go by and compare how far the news has travelled.',
    init: () => ({ t: 18 }), ctl: () => [R('t', 'Rounds', 0, 40)],
    draw: s => { const x = i => 180 + i * 4.1; let o = tx(12, 20, 'As a wave', 'start', C) + tx(12, 116, 'By spreading', 'start', H); range(81).forEach(k => { const i = k - 40, a = Math.abs(i), w = Math.exp(-((a - s.t) ** 2) / 5), d = Math.exp(-(i * i) / (2 * (s.t || .2))); o += re(x(i) - 1.4, 92 - 62 * w, 2.8, 62 * w + 1.5, C) + re(x(i) - 1.4, 186 - 58 * d / Math.sqrt(1 + s.t * .12), 2.8, 58 * d / Math.sqrt(1 + s.t * .12) + 1.5, H); }); return o; },
    say: (s, p) => `After ${s.t} rounds: wave front ${s.t} neighbours away, typical ink spread ${Math.sqrt(s.t).toFixed(1)}.` + (p.note ? ' ' + p.note : '')
  };

  // ---------- valley: rolling downhill ----------
  const roll = s => { let x = -7, y = 1.6, P = [[x, y]]; const k = s.k, lr = s.fix === 'yes' ? .5 : 1.7 / k; for (let i = 0; i < 400; i++) { const gx = x, gy = k * y; if (s.fix === 'yes') { x -= lr * gx; y -= lr * gy / k; } else { x -= lr * gx; y -= lr * gy; } P.push([x, y]); if (Math.hypot(x, y) < .05) break; } return P; };
  V.valley = {
    hint: 'Narrow the valley, then stretch the map.',
    init: p => ({ k: 14, fix: 'no' }), ctl: () => [R('k', 'How narrow the valley is', 1, 40), P('fix', 'Map', [['no', 'As it is'], ['yes', 'Stretched']])],
    draw: s => { let o = '', q = s.fix === 'yes' ? 1 : Math.sqrt(s.k) / 2.2; range(6).forEach(i => { const r = 28 * (i + 1); o += `<ellipse cx="205" cy="100" rx="${r}" ry="${f1(r / Math.max(1, q))}" fill="none" stroke="${G}" stroke-width="1.2"/>`; }); const T = roll(s).map(([x, y]) => [205 + x * 25, 100 + y * 30]); return o + pl(T, C, 2) + T.slice(0, 40).map(t => ci(t[0], t[1], 2.4, C)).join('') + glow(T[0][0], T[0][1], 4, H) + glow(205, 100, 4, '#fff'); },
    say: (s, p) => `${roll(s).length - 1} steps to the bottom.` + (p.note ? ' ' + p.note : '')
  };

  // ---------- flat: hidden slopes ----------
  V.flat = {
    hint: 'Shrink the hidden exit or add dimensions.',
    init: () => ({ d: 3, w: 5 }), ctl: () => [R('d', 'Dimensions', 2, 8), R('w', 'Finer detail', 2, 10, 1, x => '1 in ' + x)],
    draw: s => { const n = s.w; let o = '', r = rng(s.d * 31 + s.w), h = Math.floor(r() * n * n), z = 176 / n; range(n * n).forEach(i => { o += re(12 + (i % n) * z, 12 + Math.floor(i / n) * z, z - 2, z - 2, i === h ? C : Z, `stroke="${G}" stroke-width=".7"`); }); const v = Math.log10(s.w ** s.d); return o + tx(212, 60, 'Places to look', 'start', M) + tx(212, 90, num(s.w ** s.d), 'start', I, 20) + re(212, 108, 136, 10, Z) + re(212, 108, 136 * v / 8, 10, H); },
    say: (s, p) => `${s.w} positions in each of ${s.d} directions: ${num(s.w ** s.d)} spots, one exit.` + (p.note ? ' ' + p.note : '')
  };

  // ---------- shadow: simplify by projection ----------
  V.shadow = {
    hint: 'Turn the cube and watch its shadow.',
    init: () => ({ a: 32 }), ctl: () => [R('a', 'Turn', 0, 90, 1, x => x + '°')],
    draw: s => { const t = s.a * Math.PI / 180, q = .6, pt = range(8).map(i => [(i & 1) * 2 - 1, (i & 2) - 1, (i & 4) / 2 - 1]).map(([x, y, z]) => { const X = x * Math.cos(t) - z * Math.sin(t), Zz = x * Math.sin(t) + z * Math.cos(t); return [X, y * Math.cos(q) - Zz * Math.sin(q)]; }); let o = ''; range(8).forEach(i => [1, 2, 4].forEach(b => { if (!(i & b)) o += li(180 + pt[i][0] * 44, 84 + pt[i][1] * 38, 180 + pt[i | b][0] * 44, 84 + pt[i | b][1] * 38, C, 2); })); const w = Math.max(...pt.map(v => v[0])); return o + re(180 - w * 44, 176, w * 88, 7, H) + li(20, 188, 340, 188, G) + pt.map(v => ci(180 + v[0] * 44, 84 + v[1] * 38, 3, I)).join(''); },
    say: (s, p) => { const t = s.a * Math.PI / 180; return `Shadow width ${(2 * (Math.cos(t) + Math.sin(t))).toFixed(2)}. The solid never changed.` + (p.note ? ' ' + p.note : ''); }
  };
}
