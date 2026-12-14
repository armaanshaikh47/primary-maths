(() => {
  const gens = [
    () => { let a, b, c; do { a = M.ri(1, 5); b = M.ri(1, 5); c = M.ri(1, 5); } while (M.gcd(M.gcd(a, b), c) > 1 || (a === b && b === c)); const k = M.ri(2, 12), [s] = M.money(), tot = (a + b + c) * k; const ns = [M.name(), M.name(), M.name()]; if (new Set(ns).size < 3) return gens[0](); const i = M.ri(0, 2);
      return M.q({ text: `${ns[0]}, ${ns[1]} and ${ns[2]} share ${s}${tot} in the ratio ${a} : ${b} : ${c}. How much does ${ns[i]} get?`, ans: [a, b, c][i] * k, ph: '40', hint: `Total parts: ${a} + ${b} + ${c}. Find one part first.`,
        wrong: [[tot / 3, 'Not equal shares! Use the ratio: add up the parts first.'], [k, `${s}${k} is one part. ${ns[i]} gets ${[a, b, c][i]} parts.`]],
        steps: [`Parts: ${a} + ${b} + ${c} = ${a + b + c}`, `One part: ${tot} ÷ ${a + b + c} = ${k}`, `${ns[i]}: ${[a, b, c][i]} × ${k} = ${[a, b, c][i] * k}`], visual: 1 }); },
    () => { const n = M.ri(3, 8), each = M.ri(2, 15) * 5 / 100 * 20, m = M.ri(2, 12); if (n === m) return gens[1](); const [s] = M.money(), it = M.pick(['pens', 'stickers', 'notebooks', 'photocards']); const cost = M.round(n * each, 2);
      return M.q({ text: `${n} ${it} cost ${s}${M.fmt(cost)}. How much do ${m} ${it} cost?`, ans: M.round(m * each, 2), ph: '12', hint: 'Unitary method: find the cost of ONE first, then multiply.',
        wrong: [[M.round(cost + (m - n) * 1, 2) === M.round(m * each, 2) ? -1 : M.round(cost + (m - n), 2), 'Proportion works by multiplying, not adding on.']],
        steps: [`1 costs ${M.fmt(cost)} ÷ ${n} = ${M.fmt(each)}`, `${m} cost ${M.fmt(each)} × ${m} = ${M.fmt(m * each)}`] }); },
    () => { const s1 = M.pick([200, 250, 400, 500]), s2 = M.pick([300, 600, 750, 1000]); if (s1 === s2) return gens[2](); const u1 = M.pick([0.5, 0.6, 0.8, 1, 1.2]), u2 = M.round(u1 + M.pick([-0.2, -0.1, 0.1, 0.2]), 2); const p1 = M.round(s1 * u1 / 100, 2), p2 = M.round(s2 * u2 / 100, 2); if (u1 === u2 || u2 <= 0) return gens[2](); const best = u1 < u2 ? 'A' : 'B', [s] = M.money();
      return M.q({ text: `Best buy? Pack A: ${s1} g for ${s}${p1.toFixed(2)}. Pack B: ${s2} g for ${s}${p2.toFixed(2)}. Type A or B.`, type: 'text', ans: best, accept: ['Pack ' + best], ph: 'A', hint: 'Work out the cost of 100 g (or 1 g) for each pack and compare.',
        steps: [`A: ${p1.toFixed(2)} ÷ ${s1 / 100} = ${u1.toFixed(2)} per 100 g`, `B: ${p2.toFixed(2)} ÷ ${s2 / 100} = ${u2.toFixed(2)} per 100 g`, `Cheaper per 100 g: ${best}`] }); },
    () => { const t = M.ri(2, 6), d = t * M.ri(4, 12) * 5, t2 = M.ri(2, 9); if (t2 === t) return gens[3](); const rate = d / t;
      return M.q({ text: `A K-pop dance video gets ${d} likes in ${t} minutes. At the same rate, how many likes in ${t2} minutes?`, ans: rate * t2, ph: '150', hint: `Find the likes per minute (the unit rate): ${d} ÷ ${t}.`,
        wrong: [[d + (t2 - t), 'Don\'t add the difference in minutes. Use likes per minute.']],
        steps: [`Unit rate: ${d} ÷ ${t} = ${rate} per minute`, `${rate} × ${t2} = ${rate * t2}`] }); },
    () => { let a, b; do { a = M.ri(1, 9); b = M.ri(1, 9); } while (a === b || M.gcd(a, b) > 1); const k = M.ri(2, 9), dif = Math.abs(a - b) * k;
      return M.q({ text: `The ratio of ${M.pick(['boys to girls', 'cats to dogs', 'red to blue beads'])} is ${a} : ${b}. There are ${dif} more of the ${a > b ? 'first' : 'second'}. How many are there altogether?`, ans: (a + b) * k, ph: '35', hint: `The difference is ${Math.abs(a - b)} parts. Find one part.`,
        wrong: [[dif * (a + b), `${dif} is ${Math.abs(a - b)} parts, not 1 part. Find one part first.`]],
        steps: [`Difference: ${Math.max(a, b)} − ${Math.min(a, b)} = ${Math.abs(a - b)} parts = ${dif}`, `1 part = ${k}`, `Total: ${a + b} × ${k} = ${(a + b) * k}`] }); },
    () => { const x = M.ri(2, 6), k = M.ri(2, 9), x2 = M.ri(2, 12); if (x === x2) return gens[5]();
      return M.q({ text: `y is directly proportional to x. When x = ${x}, y = ${x * k}. Find y when x = ${x2}.`, ans: k * x2, ph: '24', hint: `Find the multiplier: y = ? × x. ${x * k} ÷ ${x} = ${k}.`, wrong: [[x * k + x2 - x, 'Proportional means multiply, not add on.']],
        steps: [`y = ${k}x (because ${x * k} ÷ ${x} = ${k})`, `y = ${k} × ${x2} = ${k * x2}`] }); }
  ];
  TOPICS.push({ id: 'ratio2', title: 'Ratio & proportion 2', emoji: '🧪', blurb: '3-part ratios, unitary method, best buys, unit rates, direct proportion.', gens,
    learn: [
      { h: 'Three-part ratios', html: `<p>Same method: add all the parts.</p>${M.bar([{ n: 2, color: '#ff9ecf', label: 'Ana' }, { n: 3, color: '#c9a7ff', label: 'Ben' }, { n: 1, color: '#7ad7c9', label: 'Cy' }], '£10')}<div class="ex">Share £60 as 2 : 3 : 1 → 6 parts → £10 each part → <b>£20, £30, £10</b></div>` },
      { h: 'Unitary method', html: `<p>Find <b>one</b> first, then scale.</p><div class="ex">4 pens cost £6 → 1 pen £1.50 → 7 pens <b>£10.50</b></div>` },
      { h: 'Best buys and unit rates', html: `<p>Compare the price for the <b>same amount</b> (per 100 g, per 1 item, per minute).</p><div class="ex">500 g £3 → 60p per 100 g<br>750 g £4.20 → 56p per 100 g ✔ cheaper</div>` },
      { h: 'Direct proportion', html: `<p>If one doubles, the other doubles. y = k × x. The graph is a straight line through (0, 0).</p><div class="ex">x = 3, y = 12 → k = 4 → y = 4x</div>` }
    ] });
})();
