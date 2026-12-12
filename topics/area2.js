(() => {
  const para = (b, h, off) => { const s = 180 / Math.max(b + off, h * 1.4), B = b * s, H = h * s, O = off * s; return `<svg viewBox="0 0 ${B + O + 60} ${H + 40}" style="max-width:${B + O + 60}px" role="img" aria-label="parallelogram"><polygon class="grow" points="${20 + O},10 ${20 + O + B},10 ${20 + B},${10 + H} 20,${10 + H}" fill="#dff3ff" stroke="#334" stroke-width="2"/><line x1="${20 + O}" y1="10" x2="${20 + O}" y2="${10 + H}" stroke="#d96ca8" stroke-dasharray="5 4" stroke-width="2"/><text x="${20 + B / 2}" y="${H + 30}" text-anchor="middle" font-size="14">${b} cm</text><text x="${26 + O}" y="${14 + H / 2}" font-size="14" fill="#d96ca8">${h} cm</text></svg>`; };
  const trap = (a, b, h) => { const s = 200 / Math.max(b, h * 1.4), A = a * s, B = b * s, H = h * s, o = (B - A) / 2; return `<svg viewBox="0 0 ${B + 60} ${H + 56}" style="max-width:${B + 60}px" role="img" aria-label="trapezium"><polygon class="grow" points="${20 + o},24 ${20 + o + A},24 ${20 + B},${24 + H} 20,${24 + H}" fill="#ffe0f0" stroke="#334" stroke-width="2"/><line x1="${20 + o}" y1="24" x2="${20 + o}" y2="${24 + H}" stroke="#7a52d1" stroke-dasharray="5 4" stroke-width="2"/><text x="${20 + o + A / 2}" y="18" text-anchor="middle" font-size="14">${a} cm</text><text x="${20 + B / 2}" y="${H + 44}" text-anchor="middle" font-size="14">${b} cm</text><text x="${26 + o}" y="${28 + H / 2}" font-size="14" fill="#7a52d1">${h} cm</text></svg>`; };
  const gens = [
    () => { const b = M.ri(3, 15), h = M.ri(2, 10), sl = M.ri(h + 1, h + 5);
      return M.q({ text: `Find the area of this parallelogram (cm²).<br>${para(b, h, 2)}<br>The sloping side is ${sl} cm.`, ans: b * h, ph: '40', hint: 'Area = base × PERPENDICULAR height (the dashed line), not the sloping side.', wrong: [[b * sl, `You used the sloping side (${sl} cm). Use the perpendicular height (${h} cm).`], [b * h / 2, 'Don\'t halve! That is for triangles. A parallelogram is a rectangle that has been pushed over.']],
        steps: [`Area = ${b} × ${h} = ${b * h} cm²`] }); },
    () => { let a = M.ri(2, 10), b = M.ri(a + 2, 16), h = M.ri(2, 10); if ((a + b) * h % 2) h++;
      return M.q({ text: `Find the area of this trapezium (cm²).<br>${trap(a, b, h)}`, ans: (a + b) * h / 2, ph: '36', hint: 'Area = (a + b) ÷ 2 × h. Add the parallel sides, halve, then × height.', wrong: [[(a + b) * h, 'Don\'t forget to halve: (a + b) ÷ 2 × h.'], [a * b * h / 2, 'ADD the parallel sides, don\'t multiply them.']],
        steps: [`a + b = ${a} + ${b} = ${a + b}`, `÷ 2 = ${(a + b) / 2}`, `× ${h} = ${(a + b) * h / 2} cm²`] }); },
    () => { const m = M.ri(2, 9) + M.pick([0, 0.5]); const up = Math.random() < .5;
      return up ? M.q({ text: `Convert ${m} m² to cm².`, ans: m * 10000, ph: '30000', hint: '1 m² is a square 100 cm by 100 cm. 100 × 100 = 10 000.', wrong: [[m * 100, '1 m = 100 cm, but 1 m² = 100 × 100 = 10 000 cm².']], steps: [`1 m² = 10 000 cm²`, `${m} × 10 000 = ${m * 10000} cm²`] })
        : M.q({ text: `Convert ${m * 10000} cm² to m².`, ans: m, ph: '3', hint: 'Divide by 10 000 (not 100).', wrong: [[m * 100, 'Divide by 10 000, because 1 m² = 100 cm × 100 cm.']], steps: [`${m * 10000} ÷ 10 000 = ${m} m²`] }); },
    () => { const l = M.ri(1, 6) * 100, w = M.ri(1, 5) * 50;
      return M.q({ text: `A farm field is a rectangle ${l} m by ${w} m. What is its area in hectares? (1 hectare = 10 000 m²)`, ans: M.round(l * w / 10000, 4), ph: '3', hint: 'Find the area in m², then divide by 10 000.', steps: [`${l} × ${w} = ${l * w} m²`, `÷ 10 000 = ${M.fmt(l * w / 10000)} ha`] }); },
    () => { const b = M.ri(4, 14), h = M.ri(3, 10); const A = b * h; if (A % 2) return gens[4]();
      return M.q({ text: `A triangle has area ${A / 2} cm² and base ${b} cm. What is its perpendicular height?`, ans: h, ph: '6', hint: 'Area = ½ × base × height. Work backwards: double the area, then ÷ base.', wrong: [[A / 2 / b, 'Remember the ½. Double the area first, then divide by the base.']], steps: [`2 × ${A / 2} = ${A}`, `${A} ÷ ${b} = ${h} cm`] }); }
  ];
  TOPICS.push({ id: 'area2', title: 'Area 2', emoji: '🟪', blurb: 'Parallelograms, trapezia, working backwards, cm² ↔ m², hectares.', gens,
    learn: [
      { h: 'Parallelogram', html: `${para(8, 5, 2)}<p>Cut off the triangle and move it to the other end: it makes a rectangle!</p><div class="ex">Area = base × perpendicular height = 8 × 5 = <b>40 cm²</b></div>` },
      { h: 'Trapezium', html: `${trap(4, 10, 5)}<div class="ex">Area = (a + b) ÷ 2 × h = (4 + 10) ÷ 2 × 5 = <b>35 cm²</b></div><p>Two copies of a trapezium make a parallelogram, so we halve.</p>` },
      { h: 'Area units', html: `<div class="ex">1 m² = 100 cm × 100 cm = <b>10 000 cm²</b><br>1 hectare = 10 000 m² (a square 100 m by 100 m)</div><p class="tip">⚠️ Area conversions use 100 × 100, not just 100.</p>` }
    ] });
})();
