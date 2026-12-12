(() => {
  const gens = [
    () => { const p = M.pick([10, 20, 25, 50, 5, 15, 30, 75, 40, 1]), amt = M.pick([20, 40, 60, 80, 120, 200, 240, 300, 360, 500]), ans = M.round(p * amt / 100), [s] = M.money();
      return M.q({ text: `Find ${p}% of ${s}${amt}.`, ans, ph: '30',
        hint: `${p}% means ${p} out of every 100. Try finding 10% first (divide by 10).`,
        wrong: [[M.round(amt / p), `You divided by ${p}. Percent means "out of 100", so find 1% (÷ 100) or 10% (÷ 10) and build up.`], [p * amt, 'Don\'t forget to divide by 100! ' + p + '% means ' + p + '/100.'], [amt / 10, `That's 10% of ${amt}. You need ${p}%.`]],
        steps: p === 50 ? [`50% = half. ${amt} ÷ 2 = ${ans}.`] : p === 25 ? [`25% = a quarter. ${amt} ÷ 4 = ${ans}.`] : p === 75 ? [`25% = ${amt} ÷ 4 = ${amt / 4}.`, `75% = 3 × ${amt / 4} = ${ans}.`] : p === 5 ? [`10% = ${amt} ÷ 10 = ${amt / 10}.`, `5% = half of 10% = ${ans}.`] : p === 15 ? [`10% = ${amt / 10}.`, `5% = ${amt / 20}.`, `15% = ${amt / 10} + ${amt / 20} = ${ans}.`] : p === 1 ? [`1% = ${amt} ÷ 100 = ${ans}.`] : [`10% = ${amt} ÷ 10 = ${amt / 10}.`, `${p}% = ${p / 10} × ${amt / 10} = ${ans}.`] }); },
    () => { const [n, d] = M.pick([[1, 2], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5], [1, 10], [3, 10], [7, 10], [9, 20], [7, 25], [1, 20], [11, 50]]), ans = M.round(n / d * 100);
      return M.q({ text: `Write ${M.fr(n, d)} as a percentage.`, ans, ph: '75%',
        hint: `Make the bottom 100. What do you multiply ${d} by to get 100?`,
        wrong: [[M.round(n / d), 'That is the decimal. To turn a decimal into a percentage, multiply by 100.'], [p => p.raw === `${n}${d}`, `${M.fr(n, d)} is not "${n}${d}". Make the bottom 100 first.`]],
        steps: [`${100 / d} × ${d} = 100, so multiply the top and bottom by ${100 / d}.`, `${M.fr(n, d)} = ${M.fr(n * 100 / d, 100)} = ${ans}%.`] }); },
    () => { const p = M.pick([35, 7, 60, 125, 4, 82, 50, 3, 99, 45]), ans = p / 100;
      return M.q({ text: `Write ${p}% as a decimal.`, ans, ph: '0.35',
        hint: 'Divide by 100: move the digits 2 places to the right.',
        wrong: [[p / 10, 'You moved the digits only 1 place. Percent means ÷ 100, so move 2 places.'], [p, 'A percentage is out of 100, so divide by 100.'], [p < 10 ? p / 10 : -1, `${p}% is ${p} hundredths, so it's 0.0${p}, not 0.${p}.`]],
        steps: [`${p}% = ${p} ÷ 100.`, `= ${ans}`] }); },
    () => { const tot = M.pick([20, 25, 50, 10, 40]), sc = M.ri(Math.ceil(tot / 3), tot - 1), ans = M.round(sc / tot * 100); if (ans !== Math.round(ans)) return gens[3]();
      const nm = M.name();
      return M.q({ text: `${nm} scored ${sc} out of ${tot} in a test. What percentage is that?`, ans, ph: '72%',
        hint: `Write it as a fraction ${sc}/${tot}, then make the bottom 100.`,
        wrong: [[M.round(sc / tot), 'That is the decimal. Multiply by 100 to get the percentage.'], [sc, `${sc} is the score, but the test was out of ${tot}, not 100.`]],
        steps: [`As a fraction: ${M.fr(sc, tot)}.`, `Multiply top and bottom by ${100 / tot}: ${M.fr(sc * 100 / tot, 100)}.`, `= ${ans}%`] }); },
    () => { const p = M.pick([10, 20, 25, 50, 30, 15]), price = M.pick([40, 60, 80, 120, 200, 240]), [s] = M.money(), off = p * price / 100, up = Math.random() < .35, ans = up ? price + off : price - off;
      const item = M.pick(['jacket', 'pair of trainers', 'bike helmet', 'school bag', 'board game']);
      return M.q({ text: up ? `A ${item} costs ${s}${price}. The price goes UP by ${p}%. What is the new price?` : `A ${item} costs ${s}${price}. In a sale it is ${p}% off. What is the sale price?`, ans, ph: '48',
        hint: `First find ${p}% of ${price}, then ${up ? 'add it on' : 'take it away'}.`,
        wrong: [[off, `${s}${off} is the ${up ? 'increase' : 'discount'}. Now ${up ? 'add it to' : 'take it away from'} the original price.`], [up ? price + p : price - p, `You ${up ? 'added' : 'took away'} ${p} pounds/rupees, not ${p}%. Find ${p}% of ${price} first.`]],
        steps: [`${p}% of ${price} = ${off}.`, `${price} ${up ? '+' : '−'} ${off} = ${ans}.`, `New price: ${s}${ans}.`] }); },
    () => { const [n, d] = M.pick([[3, 5], [2, 5], [3, 4], [7, 10], [1, 4], [4, 5]]), fp = n / d * 100; let pc; do { pc = fp + M.pick([-15, -5, 5, 15]); } while (pc <= 0 || pc >= 100);
      const big = fp > pc ? `${n}/${d}` : `${pc}%`, other = fp > pc ? `${pc}%` : `${n}/${d}`;
      return M.q({ text: 'Which is bigger?', type: 'choice', choices: M.pick([[`${n}/${d}`, `${pc}%`], [`${pc}%`, `${n}/${d}`]]), ans: big,
        hint: `Change ${M.fr(n, d)} to a percentage so they are the same type.`,
        wrong: [[other, `Change them to the same type first: ${M.fr(n, d)} = ${fp}%. Now compare ${fp}% and ${pc}%.`]],
        steps: [`${M.fr(n, d)} = ${M.fr(n * 100 / d, 100)} = ${fp}%.`, `${Math.max(fp, pc)}% > ${Math.min(fp, pc)}%.`, `So ${big.includes('/') ? M.fr(n, d) : big} is bigger.`] }); }
  ];
  TOPICS.push({ id: 'percentages', title: 'Percentages', emoji: '💯', blurb: 'Percent of an amount, fractions/decimals ↔ %, discounts and increases.', gens,
    learn: [
      { h: 'What percent means', html: `<p><b>Per cent</b> means <b>out of 100</b>. 35% means 35 out of 100.</p>${M.strip(35, 100).replace(/stroke-width="2"/g, 'stroke-width="0.3"')}<p>35% = ${M.fr(35, 100)} = 0.35</p><p class="tip">100% is the whole thing. 50% is half. 25% is a quarter.</p>` },
      { h: 'Fractions, decimals and percentages', html: `<table class="pv"><tr><th>Fraction</th><th>Decimal</th><th>Percent</th></tr>${[[1, 2, '0.5', 50], [1, 4, '0.25', 25], [3, 4, '0.75', 75], [1, 5, '0.2', 20], [1, 10, '0.1', 10], [1, 100, '0.01', 1]].map(r => `<tr><td>${M.fr(r[0], r[1])}</td><td>${r[2]}</td><td>${r[3]}%</td></tr>`).join('')}</table><ul><li>Decimal → % : × 100 (0.4 → 40%)</li><li>% → decimal : ÷ 100 (7% → 0.07)</li><li>Fraction → % : make the bottom 100 (${M.fr(3, 20)} = ${M.fr(15, 100)} = 15%)</li></ul><p class="tip">⚠️ 0.4 is 40%, not 4%!</p>` },
      { h: 'Finding a percentage of an amount', html: `<p>Use <b>10%</b> as your building block: 10% = ÷ 10.</p><div class="ex"><b>35% of ₹80</b><ol class="steps"><li>10% = 80 ÷ 10 = 8</li><li>30% = 3 × 8 = 24</li><li>5% = half of 10% = 4</li><li>35% = 24 + 4 = <b>₹28</b></li></ol></div><p>Quick ones: 50% = ÷ 2, 25% = ÷ 4, 1% = ÷ 100.</p>` },
      { h: 'Writing one number as a percentage of another', html: `<div class="ex">18 out of 25 → ${M.fr(18, 25)} → × 4 top and bottom → ${M.fr(72, 100)} = <b>72%</b></div><p>If the bottom doesn't go into 100 easily, divide on a calculator and × 100.</p>` },
      { h: 'Sales and price increases', html: `<p>Find the percentage, then <b>take it away</b> (discount) or <b>add it on</b> (increase).</p><div class="ex">£60 with 20% off: 20% of 60 = 12. 60 − 12 = <b>£48</b></div><p class="tip">⚠️ "20% off" does not mean take away 20.</p>` }
    ] });
})();
