(() => {
  const map = (cm, sc) => `<svg viewBox="0 0 320 120" style="max-width:320px" role="img" aria-label="map with a route"><rect x="2" y="2" width="316" height="116" rx="12" fill="#e8f7ee" stroke="#9bd3b0"/><path d="M20 90 Q120 20 220 70 T300 40" fill="none" stroke="#7ad7c9" stroke-width="10" opacity=".5"/><circle cx="40" cy="80" r="8" fill="#d96ca8"/><text x="40" y="106" font-size="12" text-anchor="middle">Home</text><circle cx="${40 + cm * 25}" cy="40" r="8" fill="#7a52d1"/><text x="${40 + cm * 25}" y="26" font-size="12" text-anchor="middle">School</text><line class="hop-path" x1="40" y1="80" x2="${40 + cm * 25}" y2="40" stroke="#334" stroke-width="2" stroke-dasharray="5 4"/><text x="250" y="110" font-size="12">Scale ${sc}</text></svg>`;
  const gens = [
    () => { const s = M.pick([2, 5, 10, 20, 50]), cm = M.ri(2, 12);
      return M.q({ text: `On a scale drawing, 1 cm represents ${s} m. A wall measures ${cm} cm on the drawing. How long is the real wall (m)?`, ans: s * cm, ph: '30', hint: `Each cm is ${s} m. Multiply.`, steps: [`${cm} × ${s} = ${s * cm} m`] }); },
    () => { const s = M.pick([2, 4, 5, 10]), real = s * M.ri(2, 9);
      return M.q({ text: `On a plan, 1 cm represents ${s} m. A room is ${real} m long. How long should it be on the plan (cm)?`, ans: real / s, ph: '4', hint: `Divide the real length by ${s}.`, wrong: [[real * s, 'Going from real to the drawing makes it SMALLER, so divide.']], steps: [`${real} ÷ ${s} = ${real / s} cm`] }); },
    () => { const sc = M.pick([25000, 50000, 100000, 200000]), cm = M.ri(2, 9); const km = sc * cm / 100000;
      return M.q({ text: `A map has scale 1 : ${sc.toLocaleString('en-GB')}. Home to school is ${cm} cm on the map. What is the real distance in km?<br>${map(Math.min(cm, 9), '1 : ' + sc.toLocaleString('en-GB'))}`, ans: km, ph: '2.5', hint: `1 cm on the map = ${sc.toLocaleString('en-GB')} cm in real life. Then change cm to km (÷ 100 000).`, wrong: [[sc * cm, 'That is in cm. Change it to km: ÷ 100 000.'], [sc * cm / 100, 'That is in metres. Divide by 1000 for km.']],
        steps: [`${cm} × ${sc.toLocaleString('en-GB')} = ${(sc * cm).toLocaleString('en-GB')} cm`, `÷ 100 = ${(sc * cm / 100).toLocaleString('en-GB')} m`, `÷ 1000 = ${km} km`] }); },
    () => { const a = M.ri(2, 8), k = M.pick([2, 4, 5, 10]), w = M.ri(2, 6); if (Math.abs(a * w / k / k * 100 - Math.round(a * w / k / k * 100)) > 1e-9) return gens[3]();
      return M.q({ text: `A drawing of a ${a} m by ${w} m garden uses the scale 1 cm : ${k} m. What is the AREA of the garden on the drawing (cm²)? Give a decimal if needed.`, ans: M.round(a / k * w / k, 4), ph: '1.5', hint: `Find each length on the drawing first: ${a} ÷ ${k} and ${w} ÷ ${k}.`, wrong: [[M.round(a * w / k, 4), `Both lengths shrink by ${k}, so the area shrinks by ${k * k}.`]],
        steps: [`Lengths: ${M.fmt(a / k)} cm and ${M.fmt(w / k)} cm`, `Area: ${M.fmt(a / k)} × ${M.fmt(w / k)} = ${M.fmt(a / k * w / k)} cm²`] }); },
    () => { const s = M.pick([10, 20, 50, 100]), cm = M.ri(3, 9), m = s * cm / 100;
      return M.q({ text: `A model car is built to the scale 1 : ${s}. The model is ${cm} cm long. How long is the real car in metres?`, ans: m, ph: '4.5', hint: `Real = model × ${s}, then change cm to m.`, wrong: [[s * cm, 'That is in cm. Divide by 100 for metres.']], steps: [`${cm} × ${s} = ${s * cm} cm`, `= ${m} m`] }); }
  ];
  TOPICS.push({ id: 'scale', title: 'Scale drawings & maps', emoji: '🧭', blurb: 'Scale drawings, map scales like 1 : 50 000, models, scaled areas.', gens,
    learn: [
      { h: 'What a scale means', html: `<p>A scale tells you how a drawing compares with real life.</p><div class="ex">1 cm : 5 m means every 1 cm on paper is 5 m in real life.</div>` },
      { h: 'Map scales', html: `${map(6, '1 : 50 000')}<div class="ex">1 : 50 000 → 1 cm on the map = 50 000 cm = 500 m = 0.5 km<br>6 cm → 6 × 0.5 = <b>3 km</b></div>` },
      { h: 'Going back to the drawing', html: `<p>Real → drawing: <b>divide</b>. Drawing → real: <b>multiply</b>.</p>` },
      { h: 'Scaled areas', html: `<p class="tip">If lengths are ÷ 4, areas are ÷ 16 (4 × 4).</p>` }
    ] });
})();
