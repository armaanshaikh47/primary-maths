(() => {
  const R = d => d * Math.PI / 180;
  const par = (th, known, ask) => { // known/ask: [intersection 0 top|1 bottom, region 'TR','TL','BL','BR', label]
    const P = [[190, 60], [190 - 90 / Math.tan(R(th)), 150]]; const dir = { TR: th / 2, TL: (th + 180) / 2, BL: 180 + th / 2, BR: (th + 540) / 2 };
    let s = `<svg viewBox="0 0 380 210" style="max-width:380px" role="img" aria-label="parallel lines cut by a transversal"><line x1="20" y1="60" x2="360" y2="60" stroke="#334" stroke-width="2.5"/><line x1="20" y1="150" x2="360" y2="150" stroke="#334" stroke-width="2.5"/>
    <path d="M70 54 l8 6 l-8 6 M70 144 l8 6 l-8 6" fill="none" stroke="#7a52d1" stroke-width="2"/>`;
    const dx = Math.cos(R(th)), dy = Math.sin(R(th)); s += `<line x1="${P[0][0] + dx * 55}" y1="${P[0][1] - dy * 55}" x2="${P[1][0] - dx * 55}" y2="${P[1][1] + dy * 55}" stroke="#334" stroke-width="2.5"/>`;
    [[known, '#d96ca8'], [ask, '#2bb3a3']].forEach(([[i, r, l], c]) => { const a = R(dir[r]), x = P[i][0] + 30 * Math.cos(a), y = P[i][1] - 30 * Math.sin(a); s += `<circle cx="${x}" cy="${y - 5}" r="17" fill="${c}" opacity=".2"/><text x="${x}" y="${y}" text-anchor="middle" font-size="14" font-weight="700" fill="${c}">${l}</text>`; });
    return s + '</svg>'; };
  const val = (th, r) => (r === 'TR' || r === 'BL') ? th : 180 - th;
  const rel = (a, b) => { if (a[0] === b[0]) return null; if (a[1] === b[1]) return 'Corresponding'; const top = a[0] === 0 ? a : b, bot = a[0] === 0 ? b : a;
    if ((top[1] === 'BL' && bot[1] === 'TR') || (top[1] === 'BR' && bot[1] === 'TL')) return 'Alternate'; if ((top[1] === 'BL' && bot[1] === 'TL') || (top[1] === 'BR' && bot[1] === 'TR')) return 'Co-interior'; return null; };
  const pair = () => { const regs = ['TR', 'TL', 'BL', 'BR']; let k, a, r; do { k = [0, M.pick(regs)]; a = [1, M.pick(regs)]; if (Math.random() < .5) [k, a] = [[1, k[1]], [0, a[1]]]; r = rel(k, a); } while (!r); return [k, a, r]; };
  const gens = [
    () => { const th = M.ri(35, 75), [k, a, r] = pair(); const kv = val(th, k[1]), av = val(th, a[1]);
      return M.q({ text: `The two lines with arrows are parallel. Find x.<br>${par(th, [...k, kv + '°'], [...a, 'x'])}`, ans: av, ph: '65', hint: 'Look for an F shape (corresponding, equal), Z shape (alternate, equal) or C shape (co-interior, add to 180°).',
        wrong: [[av === kv ? 180 - kv : kv, av === kv ? `These angles are ${r.toLowerCase()}, so they are EQUAL.` : 'These are co-interior (C shape) angles, so they ADD to 180°, not equal.']],
        steps: [`These are ${r.toLowerCase()} angles (${{ Corresponding: 'F shape', Alternate: 'Z shape', 'Co-interior': 'C shape' }[r]}).`, r === 'Co-interior' ? `x = 180° − ${kv}° = ${av}°` : `So x = ${kv}°`] }); },
    () => { const th = M.ri(35, 75), [k, a, r] = pair();
      return M.q({ text: `What type of angle pair are the two marked angles?<br>${par(th, [...k, 'a'], [...a, 'b'])}`, type: 'choice', choices: ['Corresponding', 'Alternate', 'Co-interior'], ans: r, hint: 'F shape = corresponding. Z shape = alternate. C (or U) shape = co-interior.', steps: [`They make a ${{ Corresponding: 'F', Alternate: 'Z', 'Co-interior': 'C' }[r]} shape → ${r.toLowerCase()}.`] }); },
    () => { const t = M.pick(['complementary', 'supplementary']), a = M.ri(12, t === 'complementary' ? 80 : 170); const tot = t === 'complementary' ? 90 : 180;
      return M.q({ text: `Two angles are ${t}. One is ${a}°. What is the other?`, ans: tot - a, ph: '40', hint: `Complementary angles add to 90°. Supplementary angles add to 180°.`, wrong: [[(t === 'complementary' ? 180 : 90) - a, `Mix-up! ${t[0].toUpperCase() + t.slice(1)} angles add to ${tot}°.`]], steps: [`${tot}° − ${a}° = ${tot - a}°`] }); },
    () => { const a = M.ri(25, 75), k = M.ri(2, 4), x = a; const e = M.pick(['vert', 'line']);
      if (e === 'vert') { const c = M.ri(1, 20), sum = k * x + c; return M.q({ text: `Two straight lines cross. Vertically opposite angles are (${k}x + ${c})° and ${sum}°. Find x.`, ans: x, ph: '20', hint: 'Vertically opposite angles are equal, so make an equation.', steps: [`${k}x + ${c} = ${sum}`, `${k}x = ${sum - c}`, `x = ${x}`] }); }
      const b = 180 - (k + 1) * x; if (b <= 10) return gens[3]();
      return M.q({ text: `Angles on a straight line are ${k}x°, x° and ${b}°. Find x.`, ans: x, ph: '30', hint: 'Angles on a straight line add to 180°.', steps: [`${k}x + x + ${b} = 180`, `${k + 1}x = ${180 - b}`, `x = ${x}`] }); },
    () => { const a = M.ri(30, 80), b = M.ri(30, 80); if (a + b >= 160) return gens[4]();
      return M.q({ text: `In triangle ABC, angle A = ${a}° and angle B = ${b}°. The side BC is extended. Find the exterior angle at C.`, ans: a + b, ph: '110', hint: 'The exterior angle of a triangle equals the two opposite interior angles added together.', wrong: [[180 - a - b, 'That is the interior angle at C. The exterior angle is on the straight line next to it.']], steps: [`Interior C = 180 − ${a} − ${b} = ${180 - a - b}°`, `Exterior = 180 − ${180 - a - b} = ${a + b}°`, `(Shortcut: ${a} + ${b} = ${a + b}°)`] }); }
  ];
  TOPICS.push({ id: 'anglerel', title: 'Angle relationships', emoji: '🛤️', blurb: 'Parallel lines (F, Z, C angles), complementary, supplementary, vertically opposite.', gens,
    learn: [
      { h: 'Angle facts you know', html: `<ul><li>Straight line: 180°. Around a point: 360°. Triangle: 180°.</li><li><b>Complementary</b> angles add to 90°. <b>Supplementary</b> add to 180°.</li><li>Vertically opposite angles are equal.</li></ul>` },
      { h: 'Corresponding angles (F)', html: `${par(60, [0, 'TR', 'a'], [1, 'TR', 'a'])}<p>Same position at each crossing. They are <b>equal</b>.</p>` },
      { h: 'Alternate angles (Z)', html: `${par(60, [0, 'BL', 'a'], [1, 'TR', 'a'])}<p>Inside the parallel lines, on opposite sides. They are <b>equal</b>.</p>` },
      { h: 'Co-interior angles (C)', html: `${par(60, [0, 'BL', 'a'], [1, 'TL', 'b'])}<p>Inside, on the same side. They <b>add to 180°</b>.</p>` },
      { h: 'Exterior angle of a triangle', html: `<p>The exterior angle equals the two opposite interior angles added together.</p><div class="ex">Angles 50° and 60° → exterior angle at the third corner = <b>110°</b></div>` }
    ] });
})();
