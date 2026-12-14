(() => {
  const gens = [
    () => { const [a, b] = M.pick([[2, 3], [3, 4], [2, 5], [3, 5], [4, 5], [5, 6], [3, 8], [5, 8], [7, 10], [4, 7]]), k = M.ri(2, 6), n = a * k, d = b * k;
      return M.q({ text: `Simplify ${M.fr(n, d)} fully.`, type: 'frac', ans: [a, b], ph: '2/3',
        hint: `Find the biggest number that divides into both ${n} and ${d}.`,
        steps: [`The highest common factor of ${n} and ${d} is ${k}.`, `${n} ÷ ${k} = ${a} and ${d} ÷ ${k} = ${b}.`, `${M.fr(n, d)} = ${M.fr(a, b)}`] }); },
    () => { let b, d; do { b = M.ri(2, 8); d = M.ri(2, 10); } while (b === d); const a = M.ri(1, b - 1), c = M.ri(1, d - 1), L = M.lcm(b, d), n = a * L / b + c * L / d; if (M.gcd(a, b) > 1 || M.gcd(c, d) > 1) return gens[1]();
      const sn = M.simp(n, L);
      return M.q({ text: `Work out ${M.fr(a, b)} + ${M.fr(c, d)}. Simplify your answer.`, type: 'frac', ans: sn, ph: '7/12 or 1 1/4',
        hint: `You can only add fractions when the bottoms are the same. Find a common denominator: ${L}.`,
        wrong: [[p => (p.kind === 'frac' && p.n === a + c && p.d === b + d), `You added the tops and added the bottoms. That doesn't work! The bottom number says what size the pieces are. First change both fractions to have the same bottom (${L}), then add only the tops.`]],
        steps: [`Common denominator: ${L}.`, `${M.fr(a, b)} = ${M.fr(a * L / b, L)} and ${M.fr(c, d)} = ${M.fr(c * L / d, L)}.`, `Add the tops: ${a * L / b} + ${c * L / d} = ${n}, so ${M.fr(n, L)}.`, `Simplified: ${M.mixedText(n, L)}.`] }); },
    () => { const d = M.ri(2, 9), w = M.ri(1, 6); let r; do { r = M.ri(1, d - 1); } while (M.gcd(r, d) > 1); const n = w * d + r; if (M.gcd(r, d) > 1) return gens[2]();
      return M.q({ text: `Write ${M.fr(n, d)} as a mixed number.`, type: 'mixed', ans: [n, d], ph: '2 1/3',
        hint: `How many whole ${d}s are in ${n}? What is left over?`,
        wrong: [[p => p.kind === 'mixed' && p.w === w && p.n - p.w * p.d !== r, `The whole number ${w} is right! The leftover: ${n} − ${w} × ${d} = ${r}, so the fraction part is ${r}/${d}.`]],
        steps: [`${n} ÷ ${d} = ${w} remainder ${r}.`, `${w} wholes, and ${r} parts out of ${d} left over.`, `${M.fr(n, d)} = ${M.mixed(w, r, d)}`] }); },
    () => { const d = M.ri(2, 9), w = M.ri(1, 6), r = M.ri(1, d - 1), n = w * d + r;
      return M.q({ text: `Write ${M.mixed(w, r, d)} as an improper fraction.`, type: 'frac', improper: true, simplest: false, ans: [n, d], ph: '7/3',
        hint: `Each whole has ${d} parts. Multiply, then add the extra parts.`,
        wrong: [[p => p.kind === 'frac' && p.n === w * r + d && p.d === d, `Multiply the whole number by the bottom (${w} × ${d}), then add the top (${r}).`], [p => p.kind === 'frac' && p.n === w + r && p.d === d, `${w} wholes isn't ${w} parts. Each whole is ${d} parts, so ${w} wholes = ${w * d} parts.`]],
        steps: [`${w} wholes = ${w} × ${d} = ${w * d} parts.`, `Add the ${r} extra parts: ${w * d} + ${r} = ${n}.`, `${M.mixed(w, r, d)} = ${M.fr(n, d)}`] }); },
    () => { const d = M.pick([3, 4, 5, 6, 8, 10]), n = M.ri(1, d - 1), each = M.ri(2, 12), amt = d * each, [s, u] = M.money(), ans = n * each; if (M.gcd(n, d) > 1) return gens[4]();
      return M.q({ text: `What is ${M.fr(n, d)} of ${s}${amt}?`, ans, ph: '15',
        hint: `Find ${M.fr(1, d)} first (divide by ${d}), then multiply by ${n}.`,
        wrong: [[each, `That's ${M.fr(1, d)} of ${s}${amt}. You need ${n} of those parts, so multiply by ${n}.`], [amt * n, `First divide by the bottom (${d}), then multiply by the top (${n}).`], [amt / n, 'Divide by the bottom number (the denominator), not the top.']],
        steps: [`${M.fr(1, d)} of ${amt} = ${amt} ÷ ${d} = ${each}.`, `${M.fr(n, d)} = ${n} × ${each} = ${ans}.`, `Answer: ${s}${ans}.`] }); },
    () => { const a = M.ri(1, 4), b = M.ri(a + 1, 7), c = M.ri(1, 4), d = M.ri(c + 1, 8), sn = M.simp(a * c, b * d); if (M.gcd(a, b) > 1 || M.gcd(c, d) > 1) return gens[5]();
      return M.q({ text: `Work out ${M.fr(a, b)} × ${M.fr(c, d)}. Simplify your answer.`, type: 'frac', ans: sn, ph: '3/10',
        hint: 'Multiply the tops together and the bottoms together.',
        wrong: [[p => p.kind === 'frac' && p.d === b && p.n === a * c, 'Multiply the bottoms too! Unlike adding, when you multiply fractions you multiply both tops and both bottoms.'], [p => M.eq(p.value, (a * d) / (b * c)), 'That would be dividing. For ×, just multiply straight across: top × top, bottom × bottom.']],
        steps: [`Tops: ${a} × ${c} = ${a * c}.`, `Bottoms: ${b} × ${d} = ${b * d}.`, `${M.fr(a * c, b * d)}${sn[0] !== a * c ? ' = ' + M.fr(sn[0], sn[1]) + ' (simplified)' : ''}.`] }); },
    () => { const b = M.ri(2, 9), a = M.ri(1, b - 1), k = M.ri(2, 5), sn = M.simp(a, b * k); if (M.gcd(a, b) > 1) return gens[6]();
      return M.q({ text: `Work out ${M.fr(a, b)} ÷ ${k}. Simplify your answer.`, type: 'frac', ans: sn, ph: '3/8',
        hint: `Dividing by ${k} makes each piece ${k} times smaller. Multiply the bottom by ${k}.`,
        wrong: [[p => M.eq(p.value, a * k / b), `That made the fraction bigger, so you multiplied. Dividing by ${k} should make it smaller: multiply the bottom by ${k}.`]],
        steps: [`${M.fr(a, b)} ÷ ${k} = ${M.fr(a, b + ' × ' + k)}`, `= ${M.fr(a, b * k)}${sn[1] !== b * k ? ' = ' + M.fr(sn[0], sn[1]) : ''}`] }); },
    () => { let b, d; do { b = M.ri(2, 8); d = M.ri(2, 8); } while (b === d); const L = M.lcm(b, d), a = M.ri(1, b - 1), c = M.ri(1, d - 1), x = a * L / b, y = c * L / d;
      if (x === y || M.gcd(a, b) > 1 || M.gcd(c, d) > 1) return gens[7]();
      const big = x > y ? [a, b] : [c, d];
      return M.q({ text: `Which fraction is bigger?`, type: 'choice', choices: [`${a}/${b}`, `${c}/${d}`], ans: `${big[0]}/${big[1]}`,
        hint: `Change both to the same denominator (${L}) and compare the tops.`,
        wrong: [[x > y ? `${c}/${d}` : `${a}/${b}`, `Make the bottoms the same first: ${M.fr(a, b)} = ${M.fr(x, L)} and ${M.fr(c, d)} = ${M.fr(y, L)}. Now compare ${x} and ${y}.`]],
        steps: [`Common denominator: ${L}.`, `${M.fr(a, b)} = ${M.fr(x, L)},  ${M.fr(c, d)} = ${M.fr(y, L)}.`, `${Math.max(x, y)} > ${Math.min(x, y)}, so ${M.fr(big[0], big[1])} is bigger.`] }); }
  ];
  TOPICS.push({ id: 'fractions', title: 'Fractions', emoji: '🍕', blurb: 'Equivalent and simplifying, mixed numbers, +, ×, ÷ and fractions of amounts.', gens,
    learn: [
      { h: 'What a fraction means', html: `<p>The <b>bottom</b> (denominator) says how many equal parts the whole is cut into. The <b>top</b> (numerator) says how many parts we have.</p>${M.strip(3, 4)}<p>${M.fr(3, 4)}: the whole is cut into 4 equal parts, and 3 are shaded.</p>` },
      { h: 'Equivalent fractions and simplifying', html: `<p>Multiply or divide the top <b>and</b> bottom by the same number. The fraction stays the same size.</p>${M.strip(1, 2)}<br>${M.strip(2, 4)}<br>${M.strip(4, 8)}<p>${M.fr(1, 2)} = ${M.fr(2, 4)} = ${M.fr(4, 8)}</p><div class="ex">Simplify ${M.fr(12, 18)}: both divide by 6 → <b>${M.fr(2, 3)}</b></div><p class="tip">Simplest form means no number (other than 1) divides into both the top and bottom.</p>` },
      { h: 'Mixed numbers and improper fractions', html: `<p>${M.fr(7, 3)} (improper: top bigger) = ${M.mixed(2, 1, 3)} (mixed: wholes and a fraction).</p>${M.strip(3, 3)} ${M.strip(3, 3)} ${M.strip(1, 3)}<div class="ex">Improper → mixed: 7 ÷ 3 = 2 r 1 → ${M.mixed(2, 1, 3)}<br>Mixed → improper: ${M.mixed(2, 1, 3)} → 2 × 3 + 1 = 7 → ${M.fr(7, 3)}</div>` },
      { h: 'Adding and subtracting', html: `<p>⚠️ <b>Never add the bottoms!</b> The bottoms must be the same first.</p><div class="ex">${M.fr(1, 3)} + ${M.fr(1, 4)}<ol class="steps"><li>Common denominator: 12</li><li>${M.fr(1, 3)} = ${M.fr(4, 12)}, ${M.fr(1, 4)} = ${M.fr(3, 12)}</li><li>Add the tops: ${M.fr(7, 12)}</li></ol></div><p class="tip">Wrong way: 1+1 over 3+4 = ${M.fr(2, 7)}, which is smaller than ${M.fr(1, 3)}! That can't be right.</p>` },
      { h: 'Fractions of an amount', html: `<p><b>Divide by the bottom, multiply by the top.</b></p><div class="ex">${M.fr(3, 4)} of 20: 20 ÷ 4 = 5, then 5 × 3 = <b>15</b></div>${M.bar([{ n: 3, color: '#7fb0ff' }, { n: 1, color: '#fff' }], '5')}` },
      { h: 'Multiplying and dividing', html: `<p><b>Multiply:</b> top × top, bottom × bottom.</p><div class="ex">${M.fr(2, 3)} × ${M.fr(3, 5)} = ${M.fr(6, 15)} = <b>${M.fr(2, 5)}</b></div><p><b>Divide by a whole number:</b> multiply the bottom by that number.</p><div class="ex">${M.fr(3, 4)} ÷ 2 = ${M.fr(3, 8)} (half of three quarters is three eighths)</div>` }
    ] });
})();
