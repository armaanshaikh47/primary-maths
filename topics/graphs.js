(() => {
  const nz = (a, b) => { let x; do { x = M.ri(a, b); } while (!x); return x; };
  const lo = -6, hi = 6, sc = 26, o = 30, X = v => o + (v - lo) * sc, Y = v => o + (hi - v) * sc;
  const plot = (lines) => M.grid([], lo, hi).replace('</svg>', lines.map(([m, c, col, vert]) => vert !== undefined
    ? `<line class="hop-path" x1="${X(vert)}" y1="${Y(hi)}" x2="${X(vert)}" y2="${Y(lo)}" stroke="${col}" stroke-width="3"/>`
    : `<line class="hop-path" x1="${X(lo)}" y1="${Y(m * lo + c)}" x2="${X(hi)}" y2="${Y(m * hi + c)}" stroke="${col}" stroke-width="3"/>`).join('') + `<clipPath id="c"><rect x="${X(lo)}" y="${Y(hi)}" width="${12 * sc}" height="${12 * sc}"/></clipPath></svg>`).replace(/<line class="hop-path"/g, '<line clip-path="url(#c)" class="hop-path"');
  const mach = (ops) => { let s = `<svg viewBox="0 0 ${ops.length * 110 + 110} 60" style="max-width:${ops.length * 110 + 110}px" role="img" aria-label="function machine"><text x="20" y="36" font-size="16" font-weight="700">in</text>`; ops.forEach((op, i) => { s += `<line x1="${40 + i * 110}" y1="30" x2="${60 + i * 110}" y2="30" stroke="#334" stroke-width="2"/><rect x="${60 + i * 110}" y="10" width="80" height="40" rx="8" fill="${i % 2 ? '#dff3ff' : '#ffd6ec'}" stroke="#334"/><text x="${100 + i * 110}" y="36" text-anchor="middle" font-size="17">${op}</text>`; }); return s + `<line x1="${40 + ops.length * 110}" y1="30" x2="${60 + ops.length * 110}" y2="30" stroke="#334" stroke-width="2"/><text x="${66 + ops.length * 110}" y="36" font-size="16" font-weight="700">out</text></svg>`; };
  const yeq = (m, c) => `y = ${m === 1 ? '' : m === -1 ? '−' : m}x${c ? (c > 0 ? ' + ' + c : ' − ' + -c) : ''}`;
  const gens = [
    () => { const a = M.ri(2, 6), b = nz(-9, 9), x = nz(-5, 10); const out = a * x + b;
      return M.q({ text: `Input ${x} goes into this machine. What comes out?<br>${mach(['× ' + a, (b > 0 ? '+ ' : '− ') + Math.abs(b)])}`, ans: out, ph: '11', hint: 'Do the boxes in order, left to right.', wrong: [[a * (x + b), 'Do the boxes in order: multiply first, then add/subtract.']], steps: [`${x} × ${a} = ${a * x}`, `${a * x} ${b > 0 ? '+' : '−'} ${Math.abs(b)} = ${out}`] }); },
    () => { const a = M.ri(2, 6), b = nz(-9, 9), x = nz(-5, 10); const out = a * x + b;
      return M.q({ text: `This machine gives an output of ${out}. What was the input?<br>${mach(['× ' + a, (b > 0 ? '+ ' : '− ') + Math.abs(b)])}`, ans: x, ph: '4', hint: 'Work backwards with the inverse operations, starting from the end.', wrong: [[out * a + b, 'Going backwards you use the INVERSE: − instead of +, ÷ instead of ×.'], [out / a - b, 'Go backwards from the right: undo the last box first.']], steps: [`${out} ${b > 0 ? '−' : '+'} ${Math.abs(b)} = ${out - b}`, `${out - b} ÷ ${a} = ${x}`] }); },
    () => { const m = nz(-3, 3), c = M.ri(-4, 4), x = M.ri(-3, 4);
      return M.q({ text: `For the line ${yeq(m, c)}, find y when x = ${x}.`, ans: m * x + c, ph: '7', hint: `Replace x with ${x}.`, steps: [`y = ${m} × ${x < 0 ? '(' + x + ')' : x}${c ? (c > 0 ? ' + ' + c : ' − ' + -c) : ''}`, `y = ${m * x + c}`] }); },
    () => { const m = nz(-3, 3), c = M.ri(-3, 3);
      return M.q({ text: `What is the equation of this line? (Type y = …)<br>${plot([[m, c, '#d96ca8']])}`, ans: yeq(m, c), ph: 'y = 2x + 1', hint: 'Where does it cross the y-axis? That is c. How much does y go up when x goes up 1? That is m.',
        custom: M.alg(`${m}x+${c}`, 'x', 'any', [[f => Math.abs(f(1) - f(0) - m) < 1e-9, `The steepness (${m}) is right. Now check where it crosses the y-axis: at ${c}.`], [f => Math.abs(f(0) - c) < 1e-9, `It does cross the y-axis at ${c}. Now check the steepness: for each 1 right, y changes by ${m}.`]]),
        steps: [`Crosses the y-axis at ${c} → c = ${c}`, `For each 1 across, y goes ${m > 0 ? 'up' : 'down'} ${Math.abs(m)} → m = ${m}`, yeq(m, c)] }); },
    () => { const k = nz(-5, 5), vert = Math.random() < .5;
      return M.q({ text: `What is the equation of the ${vert ? 'vertical' : 'horizontal'} line through (${vert ? k : M.ri(-4, 4)}, ${vert ? M.ri(-4, 4) : k})?`, type: 'choice', choices: M.pick([[`x = ${k}`, `y = ${k}`], [`y = ${k}`, `x = ${k}`]]), ans: vert ? `x = ${k}` : `y = ${k}`, hint: 'On a vertical line every point has the same x. On a horizontal line every point has the same y.',
        steps: [vert ? `Every point has x = ${k}` : `Every point has y = ${k}`, plot([vert ? [0, 0, '#7a52d1', k] : [0, k, '#7a52d1']])] }); },
    () => { const m = nz(-3, 4), c = M.ri(-4, 4), x = M.ri(-2, 3), on = Math.random() < .5, y = m * x + c + (on ? 0 : nz(-2, 2));
      return M.q({ text: `Does the point (${x}, ${y}) lie on the line ${yeq(m, c)}?`, type: 'choice', choices: ['Yes', 'No'], ans: on ? 'Yes' : 'No', hint: `Put x = ${x} into the equation and see if you get y = ${y}.`, steps: [`When x = ${x}, y = ${m * x + c}`, on ? 'Matches, so yes.' : `${m * x + c} ≠ ${y}, so no.`] }); }
  ];
  TOPICS.push({ id: 'graphs', title: 'Functions & straight lines', emoji: '📉', blurb: 'Function machines, y = mx + c, horizontal and vertical lines, points on a line.', gens,
    learn: [
      { h: 'Function machines', html: `${mach(['× 3', '+ 2'])}<div class="ex">in 4 → 4 × 3 = 12 → 12 + 2 = <b>14</b></div><p>To go backwards, use inverses in reverse: − 2 then ÷ 3.</p>` },
      { h: 'From rule to graph', html: `<p>y = 2x + 1 gives points (0, 1), (1, 3), (2, 5). Join them for a straight line.</p>${plot([[2, 1, '#d96ca8']])}` },
      { h: 'y = mx + c', html: `<p><b>m</b> = gradient (steepness): how far up for 1 across. Negative m slopes down.<br><b>c</b> = where it crosses the y-axis.</p>${plot([[1, 0, '#7a52d1'], [3, 0, '#d96ca8'], [-1, 2, '#2bb3a3']])}<p>Purple y = x, pink y = 3x, green y = −x + 2.</p>` },
      { h: 'Horizontal and vertical lines', html: `${plot([[0, 3, '#d96ca8'], [0, 0, '#7a52d1', -2]])}<p>Pink: <b>y = 3</b> (horizontal). Purple: <b>x = −2</b> (vertical).</p><p class="tip">⚠️ x = 3 is vertical, even though it says "x".</p>` }
    ] });
})();
