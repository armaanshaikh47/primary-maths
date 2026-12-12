(() => {
  const nz = (a, b) => { let x; do { x = M.ri(a, b); } while (!x); return x; };
  const sgn = x => x < 0 ? `(${x})` : x;
  const gens = [
    () => { const a = nz(-12, 12), b = nz(-12, 12); if (a > 0 && b > 0) return gens[0](); const p = a * b;
      return M.q({ text: `Work out ${sgn(a)} × ${sgn(b)}`, ans: p, ph: '-24', hint: 'Multiply the numbers, then use the sign rule: same signs → positive, different signs → negative.',
        wrong: [[-p, `The size ${Math.abs(p)} is right, but check the sign. ${(a < 0) === (b < 0) ? 'Two negatives make a positive.' : 'One negative and one positive make a negative.'}`]],
        steps: [`${Math.abs(a)} × ${Math.abs(b)} = ${Math.abs(p)}`, `Signs: ${a < 0 ? '−' : '+'} and ${b < 0 ? '−' : '+'} → ${(a < 0) === (b < 0) ? 'same → positive' : 'different → negative'}`, `Answer: ${p}`] }); },
    () => { const b = nz(-9, 9), q = nz(-10, 10); if (b > 0 && q > 0) return gens[1](); const a = b * q;
      return M.q({ text: `Work out ${sgn(a)} ÷ ${sgn(b)}`, ans: q, ph: '-4', hint: 'Divide the numbers, then use the same sign rule as multiplying.',
        wrong: [[-q, `The number is right, but the sign isn't. ${(a < 0) === (b < 0) ? 'Same signs give a positive answer.' : 'Different signs give a negative answer.'}`]],
        steps: [`${Math.abs(a)} ÷ ${Math.abs(b)} = ${Math.abs(q)}`, `Signs ${(a < 0) === (b < 0) ? 'are the same → positive' : 'are different → negative'}`, `Answer: ${q}`] }); },
    () => { const a = M.ri(-9, 9), b = nz(-9, -1), op = M.pick(['+', '−']); const r = op === '+' ? a + b : a - b;
      return M.q({ text: `Work out ${a} ${op} ${sgn(b)}`, ans: r, ph: '-3', hint: op === '+' ? 'Adding a negative is the same as subtracting.' : 'Subtracting a negative is the same as adding. Two minus signs next to each other become +.',
        wrong: [[op === '+' ? a - b : a + b, op === '+' ? `Adding ${b} means moving LEFT on the number line (it's like taking away ${-b}).` : `Taking away a negative moves you RIGHT. ${a} − (${b}) = ${a} + ${-b}.`]],
        steps: [op === '+' ? `${a} + (${b}) = ${a} − ${-b}` : `${a} − (${b}) = ${a} + ${-b}`, `= ${r}`] }); },
    () => { const a = nz(-6, -2), n = M.pick([2, 3]); const p = a ** n;
      return M.q({ text: `Work out (${a})${n === 2 ? '²' : '³'}`, ans: p, ph: '25', hint: `(${a})${n === 2 ? '²' : '³'} means ${Array(n).fill(`(${a})`).join(' × ')}.`,
        wrong: [[-p, n === 2 ? 'A negative times a negative is positive, so a negative number squared is positive.' : 'Three negatives multiplied: the first two make a positive, then × negative makes it negative again.'], [a * n, `Squaring/cubing is not × ${n}. It means multiply the number by itself.`]],
        steps: [Array(n).fill(`(${a})`).join(' × '), `= ${p}`] }); },
    () => { const t = nz(-8, 5), ch = M.pick([-1, 1]) * M.ri(3, 12), place = M.pick(['Seoul', 'Shimla', 'Edinburgh', 'Oslo']); const e = t + ch;
      return M.q({ text: `At night in ${place} it is ${t}°C. By morning the temperature has ${ch > 0 ? 'risen' : 'fallen'} by ${Math.abs(ch)}°C. What is it now?`, ans: e, ph: '-2', hint: ch > 0 ? 'Rising means move up (right) on the number line.' : 'Falling means move down (left) on the number line.',
        wrong: [[t - ch, ch > 0 ? 'A rise makes it warmer, so the number gets bigger.' : 'A fall makes it colder, so the number gets smaller.']],
        steps: [`${t} ${ch > 0 ? '+' : '−'} ${Math.abs(ch)} = ${e}`, `It is ${e}°C.`] }); }
  ];
  TOPICS.push({ id: 'neg2', title: 'Negative numbers 2', emoji: '🧊', blurb: 'Multiply and divide negatives, powers of negatives, real-life temperatures.', gens,
    learn: [
      { h: 'Adding and subtracting', html: `<p>Adding a negative moves <b>left</b>. Subtracting a negative moves <b>right</b>.</p>${M.hop(3, -2, -6, 6)}<div class="ex">3 + (−5) = 3 − 5 = <b>−2</b></div>${M.hop(-2, 3, -6, 6)}<div class="ex">−2 − (−5) = −2 + 5 = <b>3</b></div>` },
      { h: 'The sign rule for × and ÷', html: `<table class="tbl"><tr><th>Signs</th><th>Answer</th></tr><tr><td>+ × +</td><td>+</td></tr><tr><td>− × −</td><td><b>+</b></td></tr><tr><td>+ × −</td><td>−</td></tr><tr><td>− × +</td><td>−</td></tr></table><p>Same signs → <b>positive</b>. Different signs → <b>negative</b>. Division works the same way.</p><div class="ex">−6 × −4 = <b>24</b> &nbsp; 20 ÷ −5 = <b>−4</b></div>` },
      { h: 'Why − × − is +', html: `<p>Look at the pattern: −3 × 2 = −6, −3 × 1 = −3, −3 × 0 = 0, so −3 × −1 = <b>3</b>, −3 × −2 = <b>6</b>. Each step goes up by 3.</p>` },
      { h: 'Powers of negatives', html: `<div class="ex">(−3)² = −3 × −3 = <b>9</b><br>(−2)³ = −2 × −2 × −2 = <b>−8</b></div><p class="tip">⚠️ Even power → positive. Odd power → negative.</p>` }
    ] });
})();
