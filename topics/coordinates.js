(() => {
  const c = (x, y) => `(${x}, ${y})`, acc = (x, y) => [`${x},${y}`];
  const gens = [
    () => { const x = M.ri(1, 7), y = M.ri(1, 7); if (x === y) return gens[0]();
      return M.q({ type: 'text', text: `${M.grid([[x, y, 'A']])}<br>What are the coordinates of point A?`, ans: c(x, y), accept: acc(x, y), ph: '(3, 5)', hint: 'Go ALONG the x-axis first, then UP the y-axis. "Along the corridor, then up the stairs."',
        wrong: [[c(y, x), 'You swapped them! The x (across) number comes first, then the y (up) number.']], steps: [`Across: ${x}.`, `Up: ${y}.`, `A = ${c(x, y)}.`] }); },
    () => { const x = M.ri(1, 5), y = M.ri(1, 5), ax = M.pick(['y-axis', 'x-axis']), [rx, ry] = ax === 'y-axis' ? [-x, y] : [x, -y];
      return M.q({ type: 'text', text: `${M.grid([[x, y, 'P']], -6, 6)}<br>Point P ${c(x, y)} is reflected in the ${ax}. What are the coordinates of its image?`, ans: c(rx, ry), accept: acc(rx, ry), ph: '(-3, 2)', hint: ax === 'y-axis' ? 'Reflecting in the y-axis (the vertical line) flips left↔right: the x number changes sign.' : 'Reflecting in the x-axis (the horizontal line) flips up↔down: the y number changes sign.',
        wrong: [[ax === 'y-axis' ? c(x, -y) : c(-x, y), `That reflects in the ${ax === 'y-axis' ? 'x-axis' : 'y-axis'}. The ${ax} is the ${ax === 'y-axis' ? 'vertical' : 'horizontal'} line.`]], steps: [`The ${ax} is the ${ax === 'y-axis' ? 'vertical' : 'horizontal'} mirror line.`, `${ax === 'y-axis' ? 'x' : 'y'} changes sign; the other stays the same.`, `Image: ${c(rx, ry)}.`] }); },
    () => { const x = M.ri(1, 5), y = M.ri(3, 7), r = M.ri(1, 3), d = M.ri(1, y - 1);
      return M.q({ type: 'text', text: `Point B is at ${c(x, y)}. It moves ${r} squares right and ${d} squares down. Where is it now?`, ans: c(x + r, y - d), accept: acc(x + r, y - d), ph: '(6, 1)', hint: 'Right/left changes the x number. Up/down changes the y number.',
        wrong: [[c(x + r, y + d), 'Down means the y number gets SMALLER.'], [c(x - d, y + r), 'Right changes x (add), down changes y (subtract).']], steps: [`x: ${x} + ${r} = ${x + r}.`, `y: ${y} − ${d} = ${y - d}.`, `New position: ${c(x + r, y - d)}.`] }); },
    () => { const s = M.pick([['square', 4], ['rectangle', 2], ['equilateral triangle', 3], ['regular hexagon', 6], ['isosceles triangle', 1], ['parallelogram', 0], ['regular pentagon', 5], ['kite', 1]]);
      return M.q({ text: `How many lines of symmetry does a ${s[0]} have?`, ans: s[1], ph: '4', hint: 'A line of symmetry folds the shape into two matching halves. Imagine folding it.',
        wrong: s[0] === 'rectangle' ? [[4, 'A rectangle folded along its diagonal does NOT match up, so only 2 lines (across the middle both ways).']] : s[0] === 'parallelogram' ? [[2, 'Try folding a parallelogram: no fold makes the halves match. It has 0 lines (but it does have rotational symmetry).']] : [],
        steps: [`A ${s[0]} has ${s[1]} line${s[1] === 1 ? '' : 's'} of symmetry.`, s[0].startsWith('regular') || s[0] === 'square' || s[0].startsWith('equilateral') ? 'Regular shapes have as many lines of symmetry as sides.' : ''].filter(Boolean) }); },
    () => { const x1 = M.ri(1, 3), y1 = M.ri(1, 3), w = M.ri(2, 4), h = M.ri(2, 4), pts = [[x1, y1, 'A'], [x1 + w, y1, 'B'], [x1 + w, y1 + h, 'C']];
      return M.q({ type: 'text', text: `${M.grid(pts)}<br>A, B and C are three corners of a rectangle. What are the coordinates of the fourth corner, D?`, ans: c(x1, y1 + h), accept: acc(x1, y1 + h), ph: '(1, 4)', hint: 'D is straight above A and straight across from C.',
        wrong: [[c(y1 + h, x1), 'Right point, but you swapped the numbers. x (across) comes first.']], steps: [`D has the same x as A: ${x1}.`, `D has the same y as C: ${y1 + h}.`, `D = ${c(x1, y1 + h)}.`] }); }
  ];
  TOPICS.push({ id: 'coordinates', title: 'Symmetry & Coordinates', emoji: '🗺️', blurb: 'Reading coordinates, four quadrants, reflections, translations and symmetry.', gens,
    learn: [
      { h: 'Coordinates', html: `${M.grid([[3, 5, 'A (3, 5)']])}<p>Write <b>(x, y)</b>: go <b>along</b> first, then <b>up</b>. "Along the corridor, then up the stairs!"</p>` },
      { h: 'Four quadrants', html: `${M.grid([[3, 2, 'P'], [-3, 2, 'Q'], [-3, -2, 'R'], [3, -2, 'S']], -5, 5)}<p>Left of 0 is negative x. Below 0 is negative y. P (3, 2), Q (−3, 2), R (−3, −2), S (3, −2).</p>` },
      { h: 'Reflection and translation', html: `<p><b>Reflect in the y-axis</b> (vertical): x changes sign. (3, 2) → (−3, 2)<br><b>Reflect in the x-axis</b> (horizontal): y changes sign. (3, 2) → (3, −2)</p><p><b>Translate</b> = slide. Right/left changes x, up/down changes y. (2, 3) moved 4 right, 1 down → (6, 2).</p>` },
      { h: 'Lines of symmetry', html: `<p>A line of symmetry is a fold line where both halves match exactly.</p><table class="pv"><tr><th>Square</th><th>Rectangle</th><th>Equilateral △</th><th>Isosceles △</th><th>Parallelogram</th></tr><tr><td>4</td><td>2</td><td>3</td><td>1</td><td>0</td></tr></table><p class="tip">A regular polygon has as many lines of symmetry as sides.</p>` }
    ] });
})();
