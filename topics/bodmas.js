(() => {
  const gens = [
    () => { const a = M.ri(2, 20), b = M.ri(2, 9), c = M.ri(2, 9);
      return M.q({ text: `Work out ${a} + ${b} × ${c}.`, ans: a + b * c, ph: '26', hint: 'Multiply before you add, even though + comes first in the line.',
        wrong: [[(a + b) * c, `You worked left to right. In BODMAS, × comes before +. Do ${b} × ${c} first.`]],
        steps: [`× first: ${b} × ${c} = ${b * c}.`, `Then +: ${a} + ${b * c} = ${a + b * c}.`] }); },
    () => { const a = M.ri(2, 12), b = M.ri(2, 9), c = M.ri(2, 6);
      return M.q({ text: `Work out (${a} + ${b}) × ${c}.`, ans: (a + b) * c, ph: '45', hint: 'Brackets come first.',
        wrong: [[a + b * c, `Brackets first! Work out ${a} + ${b} inside the brackets before multiplying.`]],
        steps: [`Brackets: ${a} + ${b} = ${a + b}.`, `Then × ${c}: ${a + b} × ${c} = ${(a + b) * c}.`] }); },
    () => { const c = M.ri(2, 6), q = M.ri(2, 9), b = c * q, a = M.ri(b + 1, b + 30); if ((a - b) % c) {} 
      return M.q({ text: `Work out ${a} − ${b} ÷ ${c}.`, ans: a - q, ph: '17', hint: 'Divide before you subtract.',
        wrong: [[(a - b) / c, `Division comes before subtraction. Do ${b} ÷ ${c} first.`]],
        steps: [`÷ first: ${b} ÷ ${c} = ${q}.`, `Then −: ${a} − ${q} = ${a - q}.`] }); },
    () => { const a = M.ri(2, 9), b = M.ri(2, 9), c = M.ri(2, 5), d = M.ri(2, 5); if (a * b <= c * d) return gens[3]();
      return M.q({ text: `Work out ${a} × ${b} − ${c} × ${d}.`, ans: a * b - c * d, ph: '30', hint: 'Do both multiplications first, then subtract.',
        wrong: [[(a * b - c) * d, `You went left to right. Do BOTH multiplications first: ${a} × ${b} and ${c} × ${d}.`]],
        steps: [`${a} × ${b} = ${a * b}.`, `${c} × ${d} = ${c * d}.`, `${a * b} − ${c * d} = ${a * b - c * d}.`] }); },
    () => { const a = M.ri(2, 10), b = M.ri(2, 6);
      return M.q({ text: `Work out ${a} + ${b}².`, ans: a + b * b, ph: '41', hint: 'Orders (powers) come before adding.',
        wrong: [[(a + b) ** 2, `Only the ${b} is squared, not ${a} + ${b}. Square first, then add.`], [a + b * 2, `${b}² means ${b} × ${b}, not ${b} × 2.`]],
        steps: [`Powers first: ${b}² = ${b * b}.`, `Then ${a} + ${b * b} = ${a + b * b}.`] }); },
    () => { const a = M.ri(20, 60), b = M.ri(2, 9), c = M.ri(2, 9); if (a - b + c === a - (b + c)) return gens[5]();
      return M.q({ text: `Work out ${a} − ${b} + ${c}.`, ans: a - b + c, ph: '38', hint: '+ and − are equal partners: just work from left to right.',
        wrong: [[a - (b + c), `+ and − have the same rank, so go left to right: ${a} − ${b} first, then + ${c}.`]],
        steps: [`Left to right: ${a} − ${b} = ${a - b}.`, `${a - b} + ${c} = ${a - b + c}.`] }); }
  ];
  TOPICS.push({ id: 'bodmas', title: 'Order of Operations', emoji: '🧮', blurb: 'BODMAS / BIDMAS: brackets, powers, × ÷ before + −.', gens,
    learn: [
      { h: 'Why order matters', html: `<p>What is 2 + 3 × 4? If you go left to right you get 20, but the correct answer is <b>14</b>. Everyone agrees on one order so we all get the same answer.</p>` },
      { h: 'BODMAS (BIDMAS)', html: `<table class="pv"><tr><th>1</th><td><b>B</b>rackets ( )</td></tr><tr><th>2</th><td><b>O</b>rders / <b>I</b>ndices: powers like 3², roots</td></tr><tr><th>3</th><td><b>D</b>ivision and <b>M</b>ultiplication, left to right</td></tr><tr><th>4</th><td><b>A</b>ddition and <b>S</b>ubtraction, left to right</td></tr></table><p class="tip">India usually says BODMAS, UK schools often say BIDMAS. They mean the same thing.</p>` },
      { h: 'Examples', html: `<div class="ex">2 + 3 × 4 = 2 + 12 = <b>14</b><br>(2 + 3) × 4 = 5 × 4 = <b>20</b><br>20 − 8 ÷ 2 = 20 − 4 = <b>16</b><br>3 + 2² = 3 + 4 = <b>7</b><br>10 − 4 + 3 = 6 + 3 = <b>9</b> (left to right, not 10 − 7)</div>` }
    ] });
})();
