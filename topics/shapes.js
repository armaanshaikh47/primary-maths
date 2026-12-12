(() => {
  const solids = [['cube', 6, 12, 8], ['cuboid', 6, 12, 8], ['triangular prism', 5, 9, 6], ['square-based pyramid', 5, 8, 5], ['triangle-based pyramid (tetrahedron)', 4, 6, 4], ['pentagonal prism', 7, 15, 10], ['hexagonal prism', 8, 18, 12]];
  const quads = [['Square', '4 equal sides and 4 right angles'], ['Rectangle', 'opposite sides equal and 4 right angles, but not all sides equal'], ['Rhombus', '4 equal sides but no right angles'], ['Parallelogram', '2 pairs of parallel sides, opposite sides equal, no right angles, not all sides equal'], ['Trapezium', 'exactly 1 pair of parallel sides'], ['Kite', '2 pairs of equal sides next to each other, and no parallel sides']];
  const polys = [[3, 'Triangle'], [4, 'Quadrilateral'], [5, 'Pentagon'], [6, 'Hexagon'], [7, 'Heptagon'], [8, 'Octagon'], [9, 'Nonagon'], [10, 'Decagon']];
  const gens = [
    () => { const [n, f, e, v] = M.pick(solids), k = M.pick([['faces', f], ['edges', e], ['vertices (corners)', v]]);
      return M.q({ text: `How many ${k[0]} does a ${n} have?`, ans: k[1], ph: '6', hint: 'Faces are flat surfaces, edges are where two faces meet, vertices are corners.',
        wrong: [[f, 'That is the number of faces (flat surfaces).'], [e, 'That is the number of edges (lines where faces meet).'], [v, 'That is the number of vertices (corners).']].filter(w => w[0] !== k[1]),
        steps: [`A ${n} has ${f} faces, ${e} edges and ${v} vertices.`, `Check with Euler: faces + vertices − edges = ${f} + ${v} − ${e} = 2 ✔`] }); },
    () => { const [ans, desc] = M.pick(quads), others = quads.map(q => q[0]).filter(x => x !== ans).sort(() => Math.random() - .5).slice(0, 3), c = [ans, ...others].sort(() => Math.random() - .5);
      return M.q({ text: `Which quadrilateral has ${desc}?`, type: 'choice', choices: c, ans, hint: 'Think about sides (equal? parallel?) and angles (right angles?).',
        wrong: c.filter(x => x !== ans).map(x => [x, `A ${x.toLowerCase()} has ${quads.find(q => q[0] === x)[1]}. The answer is ${ans.toLowerCase()}.`]), steps: [`${ans}: ${desc}.`] }); },
    () => { const t = M.pick([['Equilateral', () => { const a = M.ri(3, 9); return [a, a, a]; }], ['Isosceles', () => { const a = M.ri(4, 9), b = M.ri(2, 2 * a - 1); return a === b ? [a, a, b + 1] : [a, a, b]; }], ['Scalene', () => { const a = M.ri(3, 6), b = a + M.ri(1, 3), c = b + M.ri(1, a - 1); return [a, b, c]; }]]);
      const sides = t[1]().sort(() => Math.random() - .5);
      return M.q({ text: `A triangle has sides of ${sides.join(' cm, ')} cm. What type of triangle is it?`, type: 'choice', choices: ['Equilateral', 'Isosceles', 'Scalene'], ans: t[0], hint: 'Equilateral: all 3 sides equal. Isosceles: 2 equal. Scalene: none equal.',
        wrong: ['Equilateral', 'Isosceles', 'Scalene'].filter(x => x !== t[0]).map(x => [x, `Count the equal sides: ${sides.join(', ')}. Equilateral = 3 equal, isosceles = 2 equal, scalene = none equal.`]), steps: [`Sides: ${sides.join(', ')}.`, `→ ${t[0]}.`] }); },
    () => { const [n, name] = M.pick(polys), c = [name, ...polys.filter(p => p[1] !== name).sort(() => Math.random() - .5).slice(0, 3).map(p => p[1])].sort(() => Math.random() - .5);
      return M.q({ text: `What do we call a polygon with ${n} sides?`, type: 'choice', choices: c, ans: name, hint: 'penta = 5, hexa = 6, hepta = 7, octa = 8, nona = 9, deca = 10',
        wrong: c.filter(x => x !== name).map(x => [x, `A ${x.toLowerCase()} has ${polys.find(p => p[1] === x)[0]} sides.`]), steps: [`${n} sides → ${name}.`] }); },
    () => { const [n, name] = M.pick(polys.slice(2)), s = M.ri(3, 12);
      return M.q({ text: `A regular ${name.toLowerCase()} has sides of ${s} cm. What is its perimeter?`, ans: n * s, ph: '30', hint: `Regular means all sides are equal. How many sides does a ${name.toLowerCase()} have?`,
        wrong: [[s * s, 'Perimeter means add up all the sides, not side × side.']], steps: [`A ${name.toLowerCase()} has ${n} sides.`, `${n} × ${s} = ${n * s} cm.`] }); }
  ];
  TOPICS.push({ id: 'shapes', title: '2D & 3D Shapes', emoji: '🔷', blurb: 'Triangles, quadrilaterals, polygons, faces, edges and vertices.', gens,
    learn: [
      { h: 'Polygons', html: `<p>A polygon is a flat shape with straight sides. <b>Regular</b> means all sides and angles are equal.</p><table class="pv"><tr>${polys.map(p => `<td>${p[0]}<br>${p[1]}</td>`).join('')}</tr></table>` },
      { h: 'Triangles', html: `<ul><li><b>Equilateral:</b> 3 equal sides, 3 angles of 60°</li><li><b>Isosceles:</b> 2 equal sides, 2 equal angles</li><li><b>Scalene:</b> no equal sides</li><li><b>Right-angled:</b> one 90° angle</li></ul>` },
      { h: 'Quadrilaterals', html: `<table class="pv">${quads.map(q => `<tr><th>${q[0]}</th><td style="text-align:left">${q[1]}</td></tr>`).join('')}</table><p class="tip">A square is a special rectangle AND a special rhombus!</p>` },
      { h: '3D shapes', html: `<p><b>Faces</b> = flat surfaces · <b>Edges</b> = where 2 faces meet · <b>Vertices</b> = corners</p><table class="pv"><tr><th>Shape</th><th>F</th><th>E</th><th>V</th></tr>${solids.filter((s, i) => i !== 1).map(s => `<tr><td>${s[0]}</td><td>${s[1]}</td><td>${s[2]}</td><td>${s[3]}</td></tr>`).join('')}</table><p class="tip">Euler's trick: Faces + Vertices − Edges = 2. Always!</p><p>A <b>net</b> is a 3D shape unfolded flat. A cube's net has 6 squares.</p>` }
    ] });
})();
