(() => {
  const circ = (lab) => `<svg viewBox="0 0 240 220" style="max-width:240px" role="img" aria-label="circle parts"><circle cx="120" cy="110" r="90" fill="#f1e8ff" stroke="#334" stroke-width="2.5"/><circle cx="120" cy="110" r="3"/>
    ${lab.includes('r') ? '<line x1="120" y1="110" x2="210" y2="110" stroke="#d96ca8" stroke-width="3"/><text x="160" y="104" font-size="14" fill="#d96ca8" font-weight="700">radius</text>' : ''}
    ${lab.includes('d') ? '<line x1="56" y1="46" x2="184" y2="174" stroke="#2bb3a3" stroke-width="3"/><text x="62" y="90" font-size="14" fill="#2bb3a3" font-weight="700">diameter</text>' : ''}
    ${lab.includes('c') ? '<path d="M30 110 A90 90 0 0 1 120 20" fill="none" stroke="#7a52d1" stroke-width="5"/><text x="18" y="40" font-size="14" fill="#7a52d1" font-weight="700">circumference</text>' : ''}
    ${lab.includes('h') ? '<line x1="44" y1="160" x2="196" y2="160" stroke="#f0a030" stroke-width="3"/><text x="96" y="154" font-size="14" fill="#f0a030" font-weight="700">chord</text>' : ''}</svg>`;
  const unroll = `<svg viewBox="0 0 360 120" style="max-width:360px" role="img" aria-label="circle rolling out to show circumference is about 3.14 diameters"><circle class="hop-frog" cx="40" cy="60" r="30" fill="#ffd6ec" stroke="#334" stroke-width="2"/><line x1="10" y1="100" x2="10" y2="100" /><line class="hop-path" x1="40" y1="100" x2="228" y2="100" stroke="#d96ca8" stroke-width="5"/>${[0, 1, 2, 3].map(i => `<line x1="${40 + i * 60}" y1="92" x2="${40 + i * 60}" y2="108" stroke="#334"/>`).join('')}<text x="140" y="24" font-size="13" text-anchor="middle">circumference ≈ 3.14 × diameter</text></svg>`;
  const near = (want, alt) => inp => { const p = M.parse(inp); if (p.kind === 'bad' || p.value === undefined) return { bad: true, msg: 'Type a number, like 31.4' };
    if ([want, alt].some(w => Math.abs(p.value - w) <= Math.max(0.051, Math.abs(w) * 0.002))) return { ok: true }; return null; };
  const chk = (want, alt, rules, ph) => inp => { const r = near(want, alt)(inp); if (r) return r; const v = M.parse(inp).value; const w = rules.find(([t]) => Math.abs(v - t) <= Math.max(0.06, Math.abs(t) * 0.003)); return { ok: false, msg: w ? w[1] : 'Not quite. Try again, or tap 💡 Hint for help.' }; };
  const gens = [
    () => { const useR = Math.random() < .5, n = M.ri(2, 15); const d = useR ? 2 * n : n, C = M.round(3.14 * d, 2);
      return M.q({ text: `A circle has a ${useR ? 'radius' : 'diameter'} of ${n} cm. Find its circumference. Use π = 3.14.`, ans: C, ph: '31.4', hint: `C = π × diameter.${useR ? ' The diameter is 2 × radius.' : ''}`,
        custom: chk(C, M.round(Math.PI * d, 2), [[M.round(3.14 * n * n, 2), 'That is the AREA formula. Circumference = π × diameter.'], [useR ? M.round(3.14 * n, 2) : M.round(6.28 * n, 2), useR ? `You used the radius. Double it first: diameter = ${2 * n} cm.` : 'You doubled the diameter. C = π × d, using d as it is.']]),
        steps: [useR ? `d = 2 × ${n} = ${d} cm` : `d = ${d} cm`, `C = 3.14 × ${d} = ${C} cm`] }); },
    () => { const useR = Math.random() < .6, n = M.ri(2, 12); const r = useR ? n : n * 2, A = M.round(3.14 * r * r, 2);
      return M.q({ text: `A circle has a ${useR ? 'radius' : 'diameter'} of ${useR ? n : n * 2} cm. Find its area. Use π = 3.14.`, ans: A, ph: '78.5', hint: `A = π × r × r.${useR ? '' : ' Halve the diameter to get the radius first.'}`,
        custom: chk(A, M.round(Math.PI * r * r, 2), [[M.round(3.14 * 2 * r, 2), 'That is the circumference. Area = π × r².'], [M.round(3.14 * 4 * r * r, 2), 'You used the diameter. Area uses the RADIUS (half the diameter).'], [M.round(3.14 * r * 2, 2), 'r² means r × r, not r × 2.']]),
        steps: [`r = ${r} cm`, `A = 3.14 × ${r} × ${r} = ${A} cm²`] }); },
    () => { const p = M.pick([['radius', 'r'], ['diameter', 'd'], ['circumference', 'c'], ['chord', 'h']]);
      return M.q({ text: `What is the name of the highlighted part?<br>${circ(p[1]).replace(/<text[^>]*>[a-z]+<\/text>/g, '')}`, type: 'choice', choices: ['radius', 'diameter', 'circumference', 'chord'], ans: p[0], hint: 'Radius: centre to edge. Diameter: edge to edge through the centre. Chord: edge to edge NOT through the centre. Circumference: the distance all the way round.', steps: [`It is the ${p[0]}.`] }); },
    () => { const C = M.pick([31.4, 62.8, 94.2, 18.84, 25.12, 50.24]); const d = M.round(C / 3.14, 2);
      return M.q({ text: `A circle's circumference is ${C} cm. Find its diameter. Use π = 3.14.`, ans: d, ph: '10', hint: 'C = π × d, so d = C ÷ π.', wrong: [[M.round(d / 2, 2), 'That is the radius. The question asks for the diameter.']], steps: [`d = ${C} ÷ 3.14 = ${d} cm`] }); },
    () => { const r = M.ri(2, 10), A = M.round(3.14 * r * r / 2, 2);
      return M.q({ text: `Find the area of a semicircle with radius ${r} cm. Use π = 3.14.`, ans: A, ph: '25.12', hint: 'A semicircle is half a circle. Find the full area, then halve it.',
        custom: chk(A, M.round(Math.PI * r * r / 2, 2), [[M.round(3.14 * r * r, 2), 'That is a full circle. Halve it for a semicircle.']]), steps: [`Full circle: 3.14 × ${r}² = ${M.round(3.14 * r * r, 2)}`, `Half: ${A} cm²`] }); }
  ];
  TOPICS.push({ id: 'circles', title: 'Circles', emoji: '⭕', blurb: 'Parts of a circle, circumference and area with π.', gens,
    learn: [
      { h: 'Parts of a circle', html: `${circ('rdch')}<p>Diameter = 2 × radius.</p>` },
      { h: 'What is π?', html: `<p>Every circle's circumference is about <b>3.14 times</b> its diameter. This number is called <b>π</b> (pi).</p>${unroll}` },
      { h: 'Circumference', html: `<div class="ex">C = π × d &nbsp; (or C = 2 × π × r)<br>d = 10 cm → C = 3.14 × 10 = <b>31.4 cm</b></div>` },
      { h: 'Area', html: `<div class="ex">A = π × r²<br>r = 5 cm → A = 3.14 × 5 × 5 = <b>78.5 cm²</b></div><p class="tip">⚠️ Use the RADIUS for area. Area units are squared: cm².</p>` }
    ] });
})();
