(() => {
  const things = () => M.pick([['red', 'blue', 'beads'], ['boys', 'girls', 'children'], ['cats', 'dogs', 'pets'], ['apples', 'oranges', 'fruits'], ['flour', 'sugar', 'grams']]);
  const gens = [
    () => { let a, b; do { a = M.ri(1, 7); b = M.ri(1, 9); } while (a === b || M.gcd(a, b) > 1); const k = M.ri(2, 8);
      return M.q({ text: `Simplify the ratio ${a * k} : ${b * k}.`, type: 'ratio', ans: [a, b], ph: '2:3',
        hint: `Divide both sides by the same number. Try ${k}.`,
        steps: [`The highest common factor of ${a * k} and ${b * k} is ${k}.`, `${a * k} ÷ ${k} = ${a}, ${b * k} ÷ ${k} = ${b}.`, `${a * k} : ${b * k} = ${a} : ${b}`] }); },
    () => { let a, b; do { a = M.ri(1, 5); b = M.ri(2, 7); } while (a === b || M.gcd(a, b) > 1); const part = M.ri(2, 12), tot = (a + b) * part, [s] = M.money(), nm = M.name(); let nm2; do { nm2 = M.name(); } while (nm2 === nm); const big = Math.max(a, b) * part, who = a > b ? nm : nm2;
      return M.q({ text: `${nm} and ${nm2} share ${s}${tot} in the ratio ${a} : ${b}. How much does ${who} get?`, ans: big, ph: '25',
        hint: `Add the parts: ${a} + ${b} = ${a + b}. Find one part first.`,
        wrong: [[tot / 2, 'Sharing in a ratio does not mean sharing equally. Add the ratio numbers to find the total number of parts.'], [tot / Math.max(a, b), `Don't divide by ${Math.max(a, b)}. Divide by the TOTAL number of parts (${a} + ${b} = ${a + b}).`], [part, `${s}${part} is the value of one part. This person gets ${Math.max(a, b)} parts, so multiply.`], [Math.min(a, b) * part, 'That is the other person\'s share. Check which number in the ratio belongs to whom.']],
        steps: [`Total parts: ${a} + ${b} = ${a + b}.`, `One part: ${s}${tot} ÷ ${a + b} = ${s}${part}.`, `${Math.max(a, b)} parts: ${Math.max(a, b)} × ${part} = ${s}${big}.`, `Check: ${a * part} + ${b * part} = ${tot} ✔`] }); },
    () => { let a, b; do { a = M.ri(1, 6); b = M.ri(1, 8); } while (a === b || M.gcd(a, b) > 1); const k = M.ri(2, 7), [x, y, z] = things();
      return M.q({ text: `In a group, the ratio of ${x} to ${y} is ${a} : ${b}. There are ${a * k} ${x}. How many ${y} are there?`, ans: b * k, ph: '12',
        hint: `How many times bigger is ${a * k} than ${a}? Do the same to ${b}.`,
        wrong: [[b + (a * k - a), `Ratios work by multiplying, not adding. ${a} became ${a * k}, which is × ${k}. So multiply ${b} by ${k} too.`], [a * k + b * k, `That is the total of both. The question asks only for the ${y}.`]],
        steps: [`${a} → ${a * k} is × ${k}.`, `So ${b} × ${k} = ${b * k}.`, `${a} : ${b} = ${a * k} : ${b * k}`] }); },
    () => { let a, b; do { a = M.ri(1, 6); b = M.ri(1, 7); } while (a === b || M.gcd(a, b) > 1); const [x, y] = things();
      return M.q({ text: `A bag has ${x} and ${y} in the ratio ${a} : ${b}. What fraction of the bag is ${x}?`, type: 'frac', ans: [a, a + b], ph: '2/5',
        hint: `The fraction compares one part with the WHOLE. How many parts are there altogether?`,
        wrong: [[a / b, `${a}/${b} compares ${x} with ${y}. A fraction compares a part with the whole: ${a} + ${b} = ${a + b} parts in total.`]],
        steps: [`Total parts: ${a} + ${b} = ${a + b}.`, `${x}: ${a} out of ${a + b} parts.`, `Fraction = ${M.fr(a, a + b)}`] }); },
    () => { const per = M.ri(2, 5), base = M.pick([4, 6, 8, 10, 12]), want = M.pick([2, 3, 5]) * base / 2, item = M.pick([['eggs', 'cakes'], ['cups of rice', 'people'], ['tomatoes', 'bowls of soup']]);
      const need = per * want / base; if (need !== Math.round(need) || want === base) return gens[4]();
      return M.q({ text: `A recipe uses ${per} ${item[0]} for ${base} ${item[1]}. How many ${item[0]} are needed for ${want} ${item[1]}?`, ans: need, ph: '9',
        hint: `Find how many ${item[0]} for 1 of the ${item[1]} first, or find the scale factor ${base} → ${want}.`,
        wrong: [[per + (want - base), `Don't add the difference. Scale by multiplying: ${want} ÷ ${base} = ${M.fmt(want / base)}, so multiply ${per} by ${M.fmt(want / base)}.`]],
        steps: [`Scale factor: ${want} ÷ ${base} = ${M.fmt(want / base)}.`, `${per} × ${M.fmt(want / base)} = ${need}.`, `Answer: ${need} ${item[0]}.`] }); }
  ];
  TOPICS.push({ id: 'ratio', title: 'Ratio', emoji: '⚖️', blurb: 'Simplifying, sharing in a ratio, finding missing amounts, recipes.', gens,
    learn: [
      { h: 'What a ratio means', html: `<p>A ratio compares amounts. <b>2 : 3</b> (said "2 to 3") means for every 2 of the first, there are 3 of the second.</p>${M.bar([{ n: 2, color: '#ff9b9b', label: 'red' }, { n: 3, color: '#7fb0ff', label: 'blue' }])}<p class="tip">⚠️ Order matters: red : blue = 2 : 3 is not the same as blue : red.</p>` },
      { h: 'Simplifying ratios', html: `<p>Divide both sides by the same number, just like fractions.</p><div class="ex">12 : 18 → ÷ 6 → <b>2 : 3</b></div>` },
      { h: 'Sharing in a ratio', html: `<ol class="steps"><li>Add the parts to find the total number of parts.</li><li>Divide the amount by the total parts → one part.</li><li>Multiply to find each share.</li></ol><div class="ex">Share ₹40 in the ratio 3 : 5.<br>3 + 5 = 8 parts. ₹40 ÷ 8 = ₹5 per part.<br>3 × 5 = <b>₹15</b>, 5 × 5 = <b>₹25</b>. Check: 15 + 25 = 40 ✔</div>${M.bar([{ n: 3, color: '#ffd27f', label: '₹15' }, { n: 5, color: '#9fe0b4', label: '₹25' }], '₹5')}` },
      { h: 'Finding a missing amount', html: `<p>Ratios scale by <b>multiplying</b>, never by adding.</p><div class="ex">Boys : girls = 2 : 3. There are 8 boys.<br>2 → 8 is × 4, so girls = 3 × 4 = <b>12</b>.</div><p class="tip">⚠️ Wrong way: "2 went up by 6, so 3 + 6 = 9". That isn't how ratios work.</p>` },
      { h: 'Ratio and fractions', html: `<p>If red : blue = 2 : 3, there are 5 parts altogether, so red is <b>${M.fr(2, 5)}</b> of the total (not ${M.fr(2, 3)}).</p>` }
    ] });
})();
