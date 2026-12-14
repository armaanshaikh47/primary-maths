(() => {
  const dp = x => (String(x).split('.')[1] || '').length;
  const gens = [
    () => { const a = M.ri(11, 99) / 10, b = M.ri(11, 99) / 100, add = Math.random() < .6, ans = M.round(add ? a + b : a - b);
      const naive = M.round((Math.round(a * 10) + Math.round(b * 100)) / 100), naive2 = M.round(Math.abs(Math.round(a * 10) - Math.round(b * 100)) / 100);
      return M.q({ text: `Work out ${a} ${add ? '+' : '−'} ${b}.`, ans, ph: '3.27',
        hint: 'Line up the decimal points. Fill empty places with 0: ' + a + ' = ' + a.toFixed(2) + '.',
        wrong: [[add ? naive : naive2, 'It looks like the digits were lined up from the right instead of lining up the decimal points. Tenths must go under tenths and hundredths under hundredths.']],
        steps: [`Write ${a} as ${a.toFixed(2)} so both numbers have 2 decimal places.`, `Line up the points:  ${a.toFixed(2)} ${add ? '+' : '−'} ${b.toFixed(2)}.`, `Work from the right, as with whole numbers: ${a.toFixed(2)} ${add ? '+' : '−'} ${b.toFixed(2)} = ${ans.toFixed(2)}.`] }); },
    () => { const t = M.ri(2, 8), big = t / 10, small = M.round((t - 1) / 10 + M.ri(11, 99) / 1000), order = Math.random() < .5;
      const c = order ? [String(big), String(small)] : [String(small), String(big)];
      return M.q({ text: `Which is bigger?`, type: 'choice', choices: c, ans: String(big),
        hint: 'Compare the tenths digit first (the first digit after the point).',
        wrong: [[String(small), `${small} has more digits, but that doesn't make it bigger! Compare tenths first: ${big} has ${t} tenths, ${small} has only ${t - 1} tenths.`]],
        steps: [`Write both with the same number of decimal places: ${big.toFixed(dp(small))} and ${small}.`, `Compare tenths: ${t} vs ${t - 1}.`, `So ${big} is bigger.`] }); },
    () => { let x; do { x = M.ri(11, 999) / M.pick([10, 100]); } while (Number.isInteger(x)); const p = M.pick([10, 100, 1000]), ans = M.round(x * p), z = Math.log10(p);
      return M.q({ text: `Work out ${x} × ${p}.`, ans, ph: '345',
        hint: `Multiplying by ${p} moves every digit ${z} place${z > 1 ? 's' : ''} to the LEFT (the number gets bigger).`,
        wrong: [[p => p.raw === String(x) + '0'.repeat(z), `"Just add ${'0'.repeat(z)}" only works for whole numbers! With decimals, move the digits ${z} place${z > 1 ? 's' : ''} to the left instead.`], [M.round(x / p), 'You divided. Multiplying by ' + p + ' makes the number bigger.']],
        steps: [`Move every digit ${z} place${z > 1 ? 's' : ''} to the left.`, `${x} × ${p} = ${ans}.`] }); },
    () => { const a = M.ri(2, 9) / 10 + (Math.random() < .5 ? M.ri(1, 5) : 0), n = M.ri(3, 9), ans = M.round(a * n);
      return M.q({ text: `Work out ${M.round(a)} × ${n}.`, ans, ph: '2.4',
        hint: `Ignore the point: work out ${Math.round(a * 10)} × ${n}. Then put the point back.`,
        wrong: [[M.round(ans / 10), `The decimal point is in the wrong place. ${M.round(a)} has 1 decimal place, so your answer needs exactly 1 decimal place. Estimate: ${M.round(a)} × ${n} is about ${Math.round(a) * n || 'less than ' + n}.`], [M.round(ans * 10), `Put the decimal point back! ${M.round(a)} has 1 decimal place, so the answer has 1 decimal place too.`]],
        steps: [`Ignore the decimal point: ${Math.round(a * 10)} × ${n} = ${Math.round(a * 10) * n}.`, `${M.round(a)} has 1 decimal place, so put 1 decimal place back.`, `Answer: ${ans}.`] }); },
    () => { const [n, d] = M.pick([[1, 2], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5], [1, 10], [7, 10], [3, 20], [9, 20], [1, 8], [3, 8]]), ans = n / d;
      return M.q({ text: `Write ${M.fr(n, d)} as a decimal.`, ans, ph: '0.75',
        hint: `Make the bottom 10, 100 or 1000, or work out ${n} ÷ ${d}.`,
        wrong: [[p => p.raw === `${n}.${d}` || p.raw === `0.${n}${d}`, `A fraction is not just the two numbers with a point between them. ${M.fr(n, d)} means ${n} ÷ ${d}.`]],
        steps: d === 8 || d === 20 && false ? [] : [`${M.fr(n, d)} means ${n} ÷ ${d}.`, (1000 % d === 0) ? `Make the bottom ${[10, 100, 1000].find(t => t % d === 0)}: multiply top and bottom by ${[10, 100, 1000].find(t => t % d === 0) / d}.` : '', `${n} ÷ ${d} = ${ans}.`].filter(Boolean) }); },
    () => { const x = M.ri(1001, 9999) / 1000, ans = M.round(x, 1), h = Math.floor(Math.round(x * 1000) / 10) % 10;
      return M.q({ text: `Round ${x} to 1 decimal place.`, ans, ph: '3.5',
        hint: 'Look at the hundredths digit (2nd after the point). 5 or more → round up.',
        wrong: [[Math.trunc(x * 10) / 10 === ans ? -1 : Math.trunc(x * 10) / 10, `The hundredths digit is ${h}, which is 5 or more, so you must round UP.`], [Number.isInteger(ans) ? -1 : Math.round(x), 'You rounded to the nearest whole number. 1 decimal place means keep one digit after the point.'], [Math.round(x * 100) / 100, 'That is 2 decimal places. Keep just one digit after the point.']],
        steps: [`The 1st decimal place is ${Math.floor(x * 10) % 10}. Look at the next digit: ${h}.`, h >= 5 ? `${h} is 5 or more, so round up.` : `${h} is less than 5, so keep it the same.`, `Answer: ${ans}.`] }); }
  ];
  TOPICS.push({ id: 'decimals', title: 'Decimals', emoji: '🔢', blurb: 'Place value, comparing, +/−, × and ÷ by 10, fractions to decimals, rounding.', gens,
    learn: [
      { h: 'Place value after the point', html: `<p>Digits after the decimal point are parts of 1: <b>tenths</b>, then <b>hundredths</b>, then <b>thousandths</b>.</p><table class="pv"><tr><th>Ones</th><th>.</th><th>tenths</th><th>hundredths</th><th>thousandths</th></tr><tr><td>3</td><td>.</td><td>4</td><td>7</td><td>5</td></tr></table><p>3.475 = 3 + 4 tenths + 7 hundredths + 5 thousandths.</p><p class="tip">0.5 = ${M.fr(5, 10)} = ${M.fr(1, 2)} &nbsp; 0.25 = ${M.fr(25, 100)} = ${M.fr(1, 4)}</p>` },
      { h: 'Comparing decimals', html: `<p>⚠️ <b>Longer does not mean bigger!</b> Compare digit by digit from the left: ones, then tenths, then hundredths.</p><div class="ex">Is 0.4 or 0.35 bigger?<br>Write 0.4 as 0.40. Tenths: 4 vs 3 → <b>0.4 is bigger</b>.</div>${M.strip(4, 10)}<br>${M.strip(35, 100, '#ffb27f').replace(/stroke-width="2"/g, 'stroke-width="0.3"')}` },
      { h: 'Adding and subtracting', html: `<p><b>Line up the decimal points</b>, fill gaps with zeros, then work as normal.</p><div class="ex">2.5 + 0.37<br><code>&nbsp;2.50<br>+0.37<br>&nbsp;2.87</code></div><p class="tip">⚠️ Common mistake: lining up the right-hand digits gives 0.62, which is wrong.</p>` },
      { h: '× and ÷ by 10, 100, 1000', html: `<p>× 10 → digits move 1 place <b>left</b> (bigger). ÷ 10 → 1 place <b>right</b> (smaller). 100 = 2 places, 1000 = 3 places.</p><div class="ex">2.5 × 10 = <b>25</b> (not 2.50!)<br>2.5 × 100 = <b>250</b><br>2.5 ÷ 10 = <b>0.25</b></div>` },
      { h: 'Multiplying a decimal by a whole number', html: `<ol class="steps"><li>Ignore the point and multiply: 0.3 × 4 → 3 × 4 = 12</li><li>Count the decimal places in the question: 1</li><li>Put back the same number: <b>1.2</b></li></ol><p class="tip">Always estimate: 0.3 × 4 is less than 4, so 1.2 makes sense and 12 does not.</p>` },
      { h: 'Fractions to decimals', html: `<p>Make the denominator 10, 100 or 1000.</p><div class="ex">${M.fr(3, 4)} = ${M.fr(75, 100)} = <b>0.75</b> &nbsp;&nbsp; ${M.fr(2, 5)} = ${M.fr(4, 10)} = <b>0.4</b></div><p>Learn these: ${M.fr(1, 2)} = 0.5, ${M.fr(1, 4)} = 0.25, ${M.fr(3, 4)} = 0.75, ${M.fr(1, 5)} = 0.2, ${M.fr(1, 10)} = 0.1, ${M.fr(1, 8)} = 0.125</p>` },
      { h: 'Rounding', html: `<p>To round to 1 decimal place, look at the <b>2nd</b> digit after the point. 5 or more → round up. 4 or less → keep it.</p><div class="ex">3.46 → <b>3.5</b> &nbsp;&nbsp; 3.43 → <b>3.4</b> &nbsp;&nbsp; 2.96 → <b>3.0</b></div>` }
    ] });
})();
