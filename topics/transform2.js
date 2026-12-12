(() => {
  const nz = (a, b) => { let x; do { x = M.ri(a, b); } while (!x); return x; };
  const c = (x, y) => `(${x}, ${y})`; const acc = (x, y) => [`${x},${y}`, `(${x},${y})`];
  const gens = [
    () => { const x = nz(-5, 5), y = nz(-5, 5), t = M.pick(['90° clockwise', '90° anticlockwise', '180°']); const r = t === '180°' ? [-x, -y] : t[3] === 'c' ? [y, -x] : [-y, x];
      return M.q({ text: `Point A ${c(x, y)} is rotated ${t} about the origin (0, 0). Where does it go?<br>${M.grid([[x, y, 'A']], -6, 6)}`, type: 'text', ans: c(...r), accept: acc(...r), ph: '(2, -3)', hint: t === '180°' ? '180°: both signs change: (x, y) → (−x, −y).' : t[3] === 'c' ? '90° clockwise: (x, y) → (y, −x). Try turning your tracing paper.' : '90° anticlockwise: (x, y) → (−y, x).',
        wrong: [[c(-x, y), 'That is a reflection in the y-axis, not a rotation.'], [c(x, -y), 'That is a reflection in the x-axis, not a rotation.']],
        steps: [`Rotate ${t}: ${c(x, y)} → ${c(...r)}`, M.grid([[x, y, 'A'], [r[0], r[1], "A'"]], -6, 6)] }); },
    () => { const k = M.pick([2, 3, 0.5, 4]), x = M.ri(1, 4) * (k === 0.5 ? 2 : 1), y = M.ri(1, 4) * (k === 0.5 ? 2 : 1); if (x * k > 12 || y * k > 12) return gens[1]();
      return M.q({ text: `Point P ${c(x, y)} is enlarged by scale factor ${k} from the origin. Where does it go?`, type: 'text', ans: c(x * k, y * k), accept: acc(x * k, y * k), ph: '(6, 4)', hint: `From the origin: multiply both coordinates by ${k}.`, wrong: [[c(x + k, y + k), `Enlargement multiplies, it doesn't add. × ${k}.`]], steps: [`(${x} × ${k}, ${y} × ${k}) = ${c(x * k, y * k)}`] }); },
    () => { const a = M.ri(2, 8), k = M.pick([2, 3, 4, 1.5, 0.5]); const b = a * k; if (b !== Math.round(b)) return gens[2]();
      return M.q({ text: `A side of length ${a} cm becomes ${b} cm after an enlargement. What is the scale factor?`, ans: k, ph: '3', hint: 'Scale factor = new length ÷ old length.', wrong: [[b - a, 'Scale factor is how many TIMES bigger, so divide, don\'t subtract.'], [M.round(a / b, 4), 'Divide new ÷ old, not old ÷ new.']], steps: [`${b} ÷ ${a} = ${k}`] }); },
    () => { const x = nz(-4, 4), y = nz(-4, 4), dx = nz(-4, 4), dy = nz(-4, 4);
      return M.q({ text: `Point B ${c(x, y)} is translated ${Math.abs(dx)} ${dx > 0 ? 'right' : 'left'} and ${Math.abs(dy)} ${dy > 0 ? 'up' : 'down'}. Where does it go?`, type: 'text', ans: c(x + dx, y + dy), accept: acc(x + dx, y + dy), ph: '(1, 2)', hint: 'Right/left changes x. Up/down changes y.', steps: [`x: ${x} ${dx > 0 ? '+' : '−'} ${Math.abs(dx)} = ${x + dx}`, `y: ${y} ${dy > 0 ? '+' : '−'} ${Math.abs(dy)} = ${y + dy}`] }); },
    () => { const k = M.pick([2, 3]), w = M.ri(2, 5), h = M.ri(2, 5);
      return M.q({ text: `A ${w} cm by ${h} cm rectangle is enlarged by scale factor ${k}. What is the area of the new rectangle (cm²)?`, ans: w * k * h * k, ph: '96', hint: `Find the new lengths first: ${w} × ${k} and ${h} × ${k}.`, wrong: [[w * h * k, `Both lengths get × ${k}, so the area gets × ${k * k}, not × ${k}.`]], steps: [`New sides: ${w * k} cm and ${h * k} cm`, `Area: ${w * k} × ${h * k} = ${w * k * h * k} cm²`, `(The area is ${k}² = ${k * k} times bigger.)`] }); }
  ];
  TOPICS.push({ id: 'transform2', title: 'Transformations 2', emoji: '🔄', blurb: 'Rotations about the origin, translations, enlargements and scale factors.', gens,
    learn: [
      { h: 'Rotation', html: `<p>Turn a shape about a centre. You need: angle, direction, centre.</p>${M.grid([[3, 2, 'A'], [2, -3, 'B'], [-3, -2, 'C']], -6, 6)}<div class="ex">A (3, 2) → 90° clockwise → B (2, −3) → another 90° → C (−3, −2)</div><p class="tip">Use tracing paper: trace, pin the centre, turn.</p>` },
      { h: 'Translation', html: `<p>Slide a shape. Every point moves the same way.</p><div class="ex">(1, 2) moved 3 right, 2 down → <b>(4, 0)</b></div>` },
      { h: 'Enlargement', html: `<p>Every length is multiplied by the <b>scale factor</b>. Angles stay the same.</p><div class="ex">Scale factor 2 from (0, 0): (3, 1) → <b>(6, 2)</b></div><p class="tip">Scale factor ½ makes it smaller!</p>` }
    ] });
})();
