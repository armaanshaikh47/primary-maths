(() => {
  const gens = [
    () => { const w = M.ri(3, 15), h = M.ri(2, 12); if (w === h) return gens[0]();
      return M.q({ text: `${M.rect(w, h)}<br>Find the <b>perimeter</b> of this rectangle.`, ans: 2 * (w + h), ph: '30', hint: 'Perimeter is the distance all the way round: add all 4 sides.',
        wrong: [[w * h, 'That is the area (the space inside). Perimeter is the distance around the edge.'], [w + h, 'You only added 2 sides. A rectangle has 4 sides!']],
        steps: [`Sides: ${w} + ${h} + ${w} + ${h}.`, `= ${2 * (w + h)} cm.`] }); },
    () => { const w = M.ri(3, 15), h = M.ri(2, 12); if (w === h) return gens[1]();
      return M.q({ text: `${M.rect(w, h)}<br>Find the <b>area</b> of this rectangle (in cm²).`, ans: w * h, ph: '36', hint: 'Area = length × width.',
        wrong: [[2 * (w + h), 'That is the perimeter (distance round). Area is the space inside: length × width.'], [w + h, 'Multiply, don\'t add: area = length × width.']],
        steps: [`Area = ${w} × ${h}.`, `= ${w * h} cm².`] }); },
    () => { const b = M.ri(2, 12) * 2, h = M.ri(3, 12), W = 220, sc = W / Math.max(b, h), B = b * sc, H = h * sc, apex = M.ri(0, B);
      const svg = `<svg viewBox="0 0 ${B + 80} ${H + 40}" style="max-width:${B + 80}px" role="img" aria-label="triangle"><polygon points="20,${H + 10} ${20 + B},${H + 10} ${20 + apex},10" fill="#fff0e0" stroke="#334" stroke-width="2"/><line x1="${20 + apex}" y1="10" x2="${20 + apex}" y2="${H + 10}" stroke="#a66" stroke-dasharray="5 4"/><text x="${20 + B / 2}" y="${H + 30}" text-anchor="middle" font-size="15">${b} cm</text><text x="${26 + apex}" y="${H / 2 + 14}" font-size="15">${h} cm</text></svg>`;
      return M.q({ text: `${svg}<br>Find the area of this triangle (in cm²). The dashed line is the height.`, ans: b * h / 2, ph: '24', hint: 'Area of a triangle = base × height ÷ 2.',
        wrong: [[b * h, 'A triangle is half of a rectangle, so halve it: base × height ÷ 2.']], steps: [`${b} × ${h} = ${b * h}.`, `÷ 2 = ${b * h / 2} cm².`] }); },
    () => { const W = M.ri(8, 14), H = M.ri(6, 10), cw = M.ri(2, W - 4), ch = M.ri(2, H - 3), sc = 16, ans = W * H - cw * ch;
      const svg = `<svg viewBox="0 0 ${W * sc + 90} ${H * sc + 40}" style="max-width:${W * sc + 90}px" role="img" aria-label="L shape"><polygon points="40,10 ${40 + (W - cw) * sc},10 ${40 + (W - cw) * sc},${10 + ch * sc} ${40 + W * sc},${10 + ch * sc} ${40 + W * sc},${10 + H * sc} 40,${10 + H * sc}" fill="#eafaf6" stroke="#334" stroke-width="2"/>
        <text x="${40 + W * sc / 2}" y="${H * sc + 32}" text-anchor="middle" font-size="14">${W} cm</text><text x="4" y="${10 + H * sc / 2}" font-size="14">${H} cm</text><text x="${40 + (W - cw / 2) * sc}" y="${ch * sc + 4}" text-anchor="middle" font-size="13">${cw} cm</text><text x="${44 + (W - cw) * sc}" y="${10 + ch * sc / 2}" font-size="13">${ch} cm</text></svg>`;
      return M.q({ text: `${svg}<br>Find the area of this shape (in cm²). A ${cw} cm × ${ch} cm corner has been cut out.`, ans, ph: '74', hint: 'Find the area of the whole big rectangle, then take away the missing corner.',
        wrong: [[W * H, `That's the whole rectangle. Take away the cut-out corner: ${cw} × ${ch}.`], [W * H + cw * ch, 'The corner is missing, so subtract it, don\'t add it.']],
        steps: [`Big rectangle: ${W} × ${H} = ${W * H}.`, `Missing corner: ${cw} × ${ch} = ${cw * ch}.`, `${W * H} − ${cw * ch} = ${ans} cm².`] }); },
    () => { const w = M.ri(3, 12), l = M.ri(4, 12), A = w * l;
      return M.q({ text: `A rectangle has an area of ${A} cm². Its width is ${w} cm. How long is it?`, ans: l, ph: '8', hint: `Length × ${w} = ${A}. So length = ${A} ÷ ${w}.`,
        wrong: [[A - w, 'Area is length × width, so divide, don\'t subtract.'], [A * w, 'Divide the area by the width.']], steps: [`${A} ÷ ${w} = ${l} cm.`, `Check: ${l} × ${w} = ${A} ✔`] }); },
    () => { const s = M.ri(3, 15), q = Math.random() < .5;
      return q ? M.q({ text: `A square has a perimeter of ${4 * s} cm. How long is each side?`, ans: s, ph: '9', hint: 'A square has 4 equal sides.', wrong: [[2 * s, 'A square has 4 equal sides, so divide by 4.']], steps: [`${4 * s} ÷ 4 = ${s} cm.`] })
        : M.q({ text: `A square has sides of ${s} cm. What is its area (in cm²)?`, ans: s * s, ph: '49', hint: 'Area = side × side.', wrong: [[4 * s, 'That is the perimeter. Area = side × side.']], steps: [`${s} × ${s} = ${s * s} cm².`] }); }
  ];
  TOPICS.push({ id: 'area', title: 'Perimeter & Area', emoji: '🟩', blurb: 'Rectangles, squares, triangles and compound (L-shaped) shapes.', gens,
    learn: [
      { h: 'Perimeter: the distance around', html: `${M.rect(8, 5)}<p>Walk around the edge and add every side: 8 + 5 + 8 + 5 = <b>26 cm</b>.</p><p class="tip">Rectangle shortcut: 2 × (length + width).</p>` },
      { h: 'Area: the space inside', html: `<p>Area counts the <b>squares</b> that fit inside. For a rectangle, area = <b>length × width</b>.</p><div class="ex">8 cm × 5 cm = <b>40 cm²</b></div><p class="tip">Area units are <b>squared</b>: cm², m². Perimeter units are just cm, m.</p>` },
      { h: 'Triangles', html: `<p>A triangle is <b>half</b> a rectangle. Area = <b>base × height ÷ 2</b>.</p><div class="ex">Base 10 cm, height 6 cm → 10 × 6 = 60 → ÷ 2 = <b>30 cm²</b></div><p class="tip">The height must be straight up at a right angle to the base (the dashed line).</p>` },
      { h: 'Compound shapes', html: `<p>Split an L-shape into two rectangles <b>or</b> take the big rectangle and subtract the missing corner.</p><div class="ex">Big 10 × 8 = 80. Missing corner 3 × 2 = 6. Area = 80 − 6 = <b>74 cm²</b></div>` }
    ] });
})();
