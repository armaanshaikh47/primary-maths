(() => {
  const noCarryMul = (a, d) => +String(a).split('').map(x => (+x * d) % 10).join('');
  const gens = [
    () => { const a = M.ri(3, 12), b = M.ri(3, 12);
      return M.q({ text: `${a} × ${b} = ?`, ans: a * b, ph: '56', hint: `If you don't know it, use one you do: ${a} × ${b - 1} = ${a * (b - 1)}, then add one more ${a}.`,
        wrong: [[a * (b - 1), `That's ${a} × ${b - 1}. Add one more ${a}.`], [a * (b + 1), `That's ${a} × ${b + 1}. Take one ${a} away.`], [a + b, 'You added. × means "lots of".']],
        steps: [`${a} × ${b} means ${b} lots of ${a}.`, `${a} × ${b} = ${a * b}.`] }); },
    () => { let a, d; do { a = M.ri(23, 899); d = M.ri(3, 9); } while (noCarryMul(a, d) === a * d);
      const parts = String(a).split('').reverse().map((x, i) => +x * 10 ** i).filter(Boolean).reverse();
      return M.q({ text: `Work out ${a} × ${d}.`, ans: a * d, ph: '1536', hint: `Split ${a} into ${parts.join(' + ')}, multiply each part by ${d}, then add.`,
        wrong: [[noCarryMul(a, d), 'You forgot to carry. When a column gives 10 or more, carry the tens into the next column.']],
        steps: [...parts.map(p => `${p} × ${d} = ${p * d}`), `Add: ${parts.map(p => p * d).join(' + ')} = ${a * d}.`] }); },
    () => { const a = M.ri(13, 89), b = M.ri(13, 49), t = Math.floor(b / 10) * 10, u = b % 10;
      return M.q({ text: `Work out ${a} × ${b}.`, ans: a * b, ph: '1426', hint: `Split ${b} into ${t} + ${u}. Do ${a} × ${t} and ${a} × ${u}, then add.`,
        wrong: [[a * (t / 10) + a * u, `You forgot the 0 placeholder! The ${t / 10} in ${b} means ${t}, so you need ${a} × ${t} = ${a * t}, not ${a * t / 10}.`], [a * t + u, `Multiply ${a} by the ${u} as well, not just add ${u}.`]],
        steps: [`${a} × ${t} = ${a * t}`, `${a} × ${u} = ${a * u}`, `${a * t} + ${a * u} = ${a * b}`] }); },
    () => { const a = M.ri(2, 9), b = M.ri(2, 9), za = M.pick([10, 100]), zb = M.pick([1, 10]), A = a * za, B = b * zb, ans = A * B;
      return M.q({ text: `Work out ${A} × ${B}.`, ans, ph: '1200', hint: `Do ${a} × ${b} first, then think about the zeros.`,
        wrong: [[ans / 10, 'Count the zeros again! Both numbers\' zeros go on the end.'], [ans * 10, 'Too many zeros. Count the zeros in the question carefully.']],
        steps: [`${a} × ${b} = ${a * b}.`, `${A} × ${B} has ${Math.log10(za * zb)} zero${za * zb > 10 ? 's' : ''} in total, so put them on the end.`, `Answer: ${ans}.`] }); },
    () => { const n = M.ri(12, 48), per = M.ri(6, 24), [s] = M.money(), it = M.pick(['pencils', 'stickers', 'biscuits', 'cards']);
      return M.q({ text: `A box holds ${per} ${it}. How many ${it} are in ${n} boxes?`, ans: n * per, ph: '288', hint: `${n} boxes of ${per}: multiply ${n} × ${per}.`,
        wrong: [[n + per, 'You added. Each box has ' + per + ', and there are ' + n + ' boxes, so multiply.']],
        steps: per < 10 ? [`${n} × ${per} = ${n * per}`, `Total: ${n * per} ${it}.`] : [`${n} × ${per}: ${n} × ${Math.floor(per / 10) * 10} = ${n * Math.floor(per / 10) * 10}`, `${n} × ${per % 10} = ${n * (per % 10)}`, `Total: ${n * per} ${it}.`] }); }
  ];
  TOPICS.push({ id: 'multiplication', title: 'Multiplication', emoji: '✖️', blurb: 'Times tables, short and long multiplication, multiplying by 10s.', gens,
    learn: [
      { h: 'What multiplying means', html: `<p>4 × 3 means <b>4 lots of 3</b> (or 3 lots of 4). The order doesn't matter: 4 × 3 = 3 × 4 = 12.</p>${M.bar([{ n: 4, color: '#9fe0b4' }], '3')}<p class="tip">Knowing your times tables up to 12 × 12 makes multiplying, division and fractions much easier. Practise a few every day!</p>` },
      { h: 'Times table tricks', html: `<ul><li>× 5: × 10 then halve (5 × 14 = 140 ÷ 2 = 70)</li><li>× 9: × 10 then take one away (9 × 7 = 70 − 7 = 63)</li><li>× 4: double, then double again</li><li>× 11 (up to 9): repeat the digit (11 × 6 = 66)</li><li>Forgot one? Use a neighbour: 7 × 8 = 7 × 7 + 7 = 49 + 7 = 56</li></ul>` },
      { h: 'Multiplying by a 1-digit number', html: `<p><b>Partition</b> (split) the big number.</p><div class="ex">346 × 4 = 300 × 4 + 40 × 4 + 6 × 4 = 1200 + 160 + 24 = <b>1384</b></div><p>In columns, start with the ones and carry when you get 10 or more.</p>` },
      { h: 'Long multiplication', html: `<div class="ex"><b>47 × 23</b><ol class="steps"><li>47 × 20 = 940 (remember the 0!)</li><li>47 × 3 = 141</li><li>940 + 141 = <b>1081</b></li></ol></div><p class="tip">⚠️ Common mistake: doing 47 × 2 = 94 instead of 47 × 20 = 940. The 2 is in the tens column, so it means 20.</p>` },
      { h: 'Multiplying with zeros', html: `<p>30 × 40: do 3 × 4 = 12, then add both zeros → <b>1200</b>.</p><p>600 × 5: 6 × 5 = 30, add two zeros → <b>3000</b>.</p>` }
    ] });
})();
