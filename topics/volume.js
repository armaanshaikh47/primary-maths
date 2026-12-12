(() => {
  const gens = [
    () => { const l = M.ri(2, 10), w = M.ri(2, 6), h = M.ri(2, 8);
      return M.q({ text: `${M.cuboid(l, w, h)}<br>A cuboid is ${l} cm long, ${w} cm wide and ${h} cm tall. Find its volume (in cm³).`, ans: l * w * h, ph: '60', hint: 'Volume = length × width × height.',
        wrong: [[l + w + h, 'Multiply all three, don\'t add them.'], [l * w, `That's just the bottom layer (${l} × ${w}). Multiply by the height (${h}) too.`]], steps: [`${l} × ${w} = ${l * w} (one layer).`, `${l * w} × ${h} = ${l * w * h} cm³.`] }); },
    () => { const s = M.ri(2, 10);
      return M.q({ text: `${M.cuboid(s, s, s)}<br>A cube has edges of ${s} cm. What is its volume (in cm³)?`, ans: s ** 3, ph: '27', hint: 'All edges are the same: side × side × side.',
        wrong: [[s * s, `That's the area of one face. Multiply by ${s} once more.`], [3 * s, 'Multiply, don\'t add: side × side × side.']], steps: [`${s} × ${s} × ${s} = ${s ** 3} cm³.`] }); },
    () => { const l = M.ri(2, 10), w = M.ri(2, 6), h = M.ri(2, 8), V = l * w * h;
      return M.q({ text: `A box has a volume of ${V} cm³. It is ${l} cm long and ${w} cm wide. How tall is it?`, ans: h, ph: '4', hint: `${l} × ${w} = ${l * w}. What times ${l * w} makes ${V}?`,
        wrong: [[V - l - w, 'Volume is made by multiplying, so divide to undo it.']], steps: [`Base layer: ${l} × ${w} = ${l * w}.`, `Height: ${V} ÷ ${l * w} = ${h} cm.`] }); },
    () => { const l = M.pick([10, 20, 25, 30]), w = M.pick([10, 20]), h = M.pick([10, 20, 30]), V = l * w * h;
      return M.q({ text: `A fish tank is ${l} cm × ${w} cm × ${h} cm. How many litres of water does it hold? (1 litre = 1000 cm³)`, ans: V / 1000, ph: '6', hint: 'Find the volume in cm³, then divide by 1000 to get litres.',
        wrong: [[V, `That's the volume in cm³ (or ml). Divide by 1000 for litres.`]], steps: [`Volume: ${l} × ${w} × ${h} = ${V} cm³.`, `${V} ÷ 1000 = ${V / 1000} litres.`] }); },
    () => { const q = M.pick([['the space inside a box', 'cm³'], ['the flat surface of a table', 'cm²'], ['the length of a pencil', 'cm']]);
      return M.q({ text: `Which unit would you use to measure ${q[0]}?`, type: 'choice', choices: ['cm', 'cm²', 'cm³'], ans: q[1], hint: 'Length → cm. Area (flat) → cm². Volume (3D space) → cm³.',
        wrong: ['cm', 'cm²', 'cm³'].filter(x => x !== q[1]).map(x => [x, 'cm is for length (1D), cm² for flat area (2D), cm³ for space inside (3D).']), steps: [`${q[0]} → ${q[1]}.`] }); }
  ];
  TOPICS.push({ id: 'volume', title: 'Volume', emoji: '📦', blurb: 'Volume of cubes and cuboids, missing lengths and capacity.', gens,
    learn: [
      { h: 'What volume means', html: `<p>Volume is how much <b>3D space</b> something takes up. We measure it in <b>cubic units</b> like cm³ (1 cm × 1 cm × 1 cm cubes).</p>${M.cuboid(4, 3, 2)}` },
      { h: 'Volume of a cuboid', html: `<p><b>Volume = length × width × height</b></p><div class="ex">4 cm × 3 cm × 2 cm: one layer is 4 × 3 = 12 cubes, and there are 2 layers → <b>24 cm³</b></div><p>A cube: side × side × side. 5 cm cube → 125 cm³.</p>` },
      { h: 'Capacity', html: `<p>1 cm³ holds <b>1 ml</b> of water. 1000 cm³ = <b>1 litre</b>.</p><div class="ex">Tank 20 × 10 × 30 = 6000 cm³ = <b>6 litres</b></div>` },
      { h: 'Length, area, volume', html: `<table class="pv"><tr><th>Measure</th><th>Dimensions</th><th>Unit</th></tr><tr><td>Length</td><td>1D</td><td>cm</td></tr><tr><td>Area</td><td>2D</td><td>cm²</td></tr><tr><td>Volume</td><td>3D</td><td>cm³</td></tr></table>` }
    ] });
})();
