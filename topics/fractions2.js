(() => {
  const cop = (lo, hi) => { let n, d; do { d = M.ri(lo, hi); n = M.ri(1, d - 1); } while (M.gcd(n, d) > 1); return [n, d]; };
  const simp = (n, d) => { const g = M.gcd(n, d); return [n / g, d / g]; };
  const ansF = ([n, d]) => d === 1 ? n : [n, d];
  const area = (a, b, c, d) => { const W = 200, H = 140; let s = `<svg viewBox="0 0 ${W + 20} ${H + 20}" style="max-width:220px" role="img" aria-label="area model ${a}/${b} times ${c}/${d}">`;
    for (let i = 0; i < d; i++) for (let j = 0; j < b; j++) { const on = j < a && i < c; s += `<rect class="grow" x="${10 + j * W / b}" y="${10 + i * H / d}" width="${W / b}" height="${H / d}" fill="${on ? '#c9a7ff' : j < a ? '#ffe0f0' : i < c ? '#dff3ff' : '#fff'}" stroke="#334"/>`; } return s + '</svg>'; };
  const gens = [
    () => { const [a, b] = cop(2, 9), [c, d] = cop(2, 9); const r = simp(a * c, b * d);
      return M.q({ text: `Work out ${M.fr(a, b)} × ${M.fr(c, d)}. Give your answer in its simplest form.`, type: r[1] === 1 ? 'num' : 'frac', ans: ansF(r), ph: '3/8', hint: 'Multiply the tops, multiply the bottoms, then simplify.',
        wrong: [[(a + c) / (b + d), 'You added. To multiply fractions, multiply top × top and bottom × bottom.'], [(a * d) / (b * c), 'That is dividing. For × just multiply straight across.']],
        steps: [`Tops: ${a} × ${c} = ${a * c}`, `Bottoms: ${b} × ${d} = ${b * d}`, `${M.fr(a * c, b * d)} = ${r[1] === 1 ? r[0] : M.fr(r[0], r[1])}`, area(a, b, c, d)] }); },
    () => { const [a, b] = cop(2, 9), [c, d] = cop(2, 9); const r = simp(a * d, b * c);
      return M.q({ text: `Work out ${M.fr(a, b)} ÷ ${M.fr(c, d)}. Give your answer in its simplest form.`, type: r[1] === 1 ? 'num' : 'frac', ans: ansF(r), improper: true, ph: '5/4', hint: 'Keep the first fraction, Change ÷ to ×, Flip the second fraction (KCF).',
        wrong: [[(a * c) / (b * d), `You multiplied without flipping. Flip ${M.fr(c, d)} to ${M.fr(d, c)} first.`], [(b * c) / (a * d), 'You flipped the wrong fraction. Keep the FIRST one, flip the SECOND.']],
        steps: [`Keep ${M.fr(a, b)}, change ÷ to ×, flip ${M.fr(c, d)} → ${M.fr(d, c)}`, `${M.fr(a, b)} × ${M.fr(d, c)} = ${M.fr(a * d, b * c)}`, `Simplest: ${r[1] === 1 ? r[0] : M.fr(r[0], r[1])}`] }); },
    () => { const [a, b] = cop(2, 6), w = M.ri(1, 3), k = M.ri(2, 6); const top = (w * b + a) * k, r = simp(top, b);
      return M.q({ text: `Work out ${w} ${M.fr(a, b)} × ${k}. Give your answer as a mixed number.`, type: r[1] === 1 ? 'num' : 'mixed', ans: ansF(r), ph: '5 1/2', hint: `Turn ${w} ${M.fr(a, b)} into an improper fraction first.`,
        wrong: [[w * k + a / b, `You only multiplied the whole number part. The fraction ${M.fr(a, b)} must be multiplied by ${k} too.`]],
        steps: [`${w} ${M.fr(a, b)} = ${M.fr(w * b + a, b)}`, `${M.fr(w * b + a, b)} × ${k} = ${M.fr(top, b)}`, `= ${r[1] === 1 ? r[0] : M.mixed(Math.floor(r[0] / r[1]), r[0] % r[1], r[1])}`] }); },
    () => { const [a, b] = cop(2, 5), [c, d] = cop(2, 5), w1 = M.ri(1, 2), w2 = M.ri(1, 2); const n1 = w1 * b + a, n2 = w2 * d + c, r = simp(n1 * n2, b * d);
      return M.q({ text: `Work out ${w1} ${M.fr(a, b)} × ${w2} ${M.fr(c, d)}. Give your answer as a mixed number.`, type: r[1] === 1 ? 'num' : 'mixed', ans: ansF(r), ph: '3 3/4', hint: 'Change both to improper fractions, then multiply across.',
        wrong: [[w1 * w2 + (a * c) / (b * d), 'You can\'t multiply wholes and fractions separately. Make both improper fractions first.']],
        steps: [`${w1} ${M.fr(a, b)} = ${M.fr(n1, b)}, ${w2} ${M.fr(c, d)} = ${M.fr(n2, d)}`, `${M.fr(n1, b)} × ${M.fr(n2, d)} = ${M.fr(n1 * n2, b * d)}`, `= ${r[1] === 1 ? r[0] : M.mixed(Math.floor(r[0] / r[1]), r[0] % r[1], r[1])}`] }); },
    () => { const [a, b] = cop(2, 6), k = M.ri(2, 8); const r = simp(k * b, a);
      return M.q({ text: `How many ${M.fr(a, b)}s are there in ${k}? (Work out ${k} ÷ ${M.fr(a, b)})`, type: r[1] === 1 ? 'num' : 'frac', ans: ansF(r), improper: true, simplest: true, ph: '12', hint: `${k} ÷ ${M.fr(a, b)} = ${k} × ${M.fr(b, a)}`,
        wrong: [[k * a / b, 'You multiplied by the fraction. Dividing by a fraction less than 1 makes the answer BIGGER.']],
        steps: [`${k} ÷ ${M.fr(a, b)} = ${k} × ${M.fr(b, a)}`, `= ${M.fr(k * b, a)}`, `= ${r[1] === 1 ? r[0] : M.fr(r[0], r[1])}`] }); }
  ];
  TOPICS.push({ id: 'fractions2', title: 'Fractions 2: × and ÷', emoji: '🥧', blurb: 'Multiply and divide fractions and mixed numbers.', gens,
    learn: [
      { h: 'Multiplying fractions', html: `<p>Multiply the tops, multiply the bottoms.</p><div class="ex">${M.fr(2, 3)} × ${M.fr(3, 4)} = ${M.fr(6, 12)} = <b>${M.fr(1, 2)}</b></div>${area(2, 3, 3, 4)}<p>The purple part is ${M.fr(2, 3)} of ${M.fr(3, 4)}: 6 out of 12 squares.</p>` },
      { h: 'Dividing: Keep, Change, Flip', html: `<ol class="steps"><li><b>Keep</b> the first fraction.</li><li><b>Change</b> ÷ to ×.</li><li><b>Flip</b> the second fraction.</li></ol><div class="ex">${M.fr(3, 4)} ÷ ${M.fr(1, 2)} = ${M.fr(3, 4)} × ${M.fr(2, 1)} = ${M.fr(6, 4)} = <b>1 ${M.fr(1, 2)}</b></div><p class="tip">Dividing by a fraction smaller than 1 gives a BIGGER answer. "How many halves in 3?" → 6.</p>` },
      { h: 'Mixed numbers', html: `<p>Always change mixed numbers to improper fractions first.</p><div class="ex">1 ${M.fr(1, 2)} × 2 ${M.fr(1, 3)} = ${M.fr(3, 2)} × ${M.fr(7, 3)} = ${M.fr(21, 6)} = <b>3 ${M.fr(1, 2)}</b></div><p class="tip">⚠️ Don't multiply the wholes and the fractions separately. 1 ½ × 2 ⅓ is not 2 ⅙.</p>` }
    ] });
})();
