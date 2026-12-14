(() => {
  const nz = (a, b) => { let x; do { x = M.ri(a, b); } while (!x); return x; };
  const nth = (d, c) => `${d === 1 ? '' : d === -1 ? '−' : d}n${c ? (c > 0 ? ' + ' + c : ' − ' + -c) : ''}`;
  const dots = (d, c) => { let s = '<svg viewBox="0 0 330 90" style="max-width:330px" role="img" aria-label="growing pattern">'; for (let n = 1; n <= 3; n++) { const k = d * n + c; for (let i = 0; i < k; i++) s += `<circle class="grow" cx="${(n - 1) * 110 + 12 + (i % 6) * 15}" cy="${14 + Math.floor(i / 6) * 15}" r="6" fill="${i < c ? '#ffd27f' : '#c9a7ff'}"/>`; s += `<text x="${(n - 1) * 110 + 40}" y="86" font-size="12" text-anchor="middle">n = ${n}</text>`; } return s + '</svg>'; };
  const gens = [
    () => { const d = nz(-5, 9), c = M.ri(-6, 10); const seq = [1, 2, 3, 4, 5].map(n => d * n + c);
      return M.q({ text: `Find the nth term of: ${seq.join(', ')}, …`, ans: nth(d, c), ph: '3n + 2', hint: `The difference is ${d}, so start with ${d}n. Then compare ${d}n with the sequence.`,
        custom: M.alg(`${d}n+${c}`, 'n', 'any', [[f => Math.abs(f(1) - f(0) - d) < 1e-9, `Good, ${d}n is right! Now fix the number: when n = 1, ${d}n = ${d} but the first term is ${seq[0]}.`], [f => Math.abs(f(1) - f(0) - 1) < 1e-9 && Math.abs(f(0) - d) < 1e-9, `That is the term-to-term rule written backwards. The nth term is ${d}n + something.`]]),
        steps: [`Difference: ${d} → ${nth(d, 0)}`, `${nth(d, 0)}: ${[1, 2, 3].map(n => d * n).join(', ')}…`, `Sequence is ${c >= 0 ? c + ' more' : -c + ' less'} each time → ${nth(d, c)}`] }); },
    () => { const d = nz(-4, 8), c = M.ri(-9, 9), n = M.ri(10, 100);
      return M.q({ text: `The nth term of a sequence is ${nth(d, c)}. Find term number ${n}.`, ans: d * n + c, ph: '302', hint: `Replace n with ${n}.`, steps: [`${d} × ${n}${c ? (c > 0 ? ' + ' + c : ' − ' + -c) : ''} = ${d * n + c}`] }); },
    () => { const d = M.ri(2, 9), c = M.ri(-5, 9), yes = Math.random() < .5; let N = d * M.ri(10, 40) + c; if (!yes) N += M.ri(1, d - 1);
      return M.q({ text: `The nth term is ${nth(d, c)}. Is ${N} a term in the sequence?`, type: 'choice', choices: ['Yes', 'No'], ans: yes ? 'Yes' : 'No', hint: `Solve ${nth(d, c)} = ${N}. If n is a whole number, it is in the sequence.`,
        steps: [`${nth(d, c)} = ${N}`, ...(c ? [`${d}n = ${N - c}`] : []), `n = ${N - c} ÷ ${d} = ${yes ? (N - c) / d : M.round((N - c) / d, 2) + '…'} → ${yes ? 'a whole number, so YES' : 'not a whole number, so NO'}`] }); },
    () => { const d = M.ri(2, 5), c = M.ri(1, 4);
      return M.q({ text: `A pattern has ${d + c}, ${2 * d + c}, ${3 * d + c} dots. How many dots in pattern 20?`, ans: 20 * d + c, ph: '62', hint: `Find the nth term first: + ${d} each time → ${d}n + ?`,
        wrong: [[(d + c) * 20, `The pattern does not just multiply pattern 1 by 20. It adds ${d} each time. Use the nth term ${nth(d, c)}.`]],
        steps: [dots(d, c), `nth term: ${nth(d, c)}`, `n = 20: ${d} × 20 + ${c} = ${20 * d + c}`] }); },
    () => { const a = M.ri(1, 5), r = M.pick([2, 3]); const seq = [0, 1, 2, 3].map(i => a * r ** i);
      return M.q({ text: `What comes next? ${seq.join(', ')}, …`, ans: a * r ** 4, ph: '48', hint: 'Is it adding the same each time, or multiplying?', wrong: [[seq[3] + (seq[3] - seq[2]), `The gaps are not the same, so it is not adding. Each term is × ${r}.`]],
        steps: [`Each term × ${r}`, `${seq[3]} × ${r} = ${a * r ** 4}`] }); }
  ];
  TOPICS.push({ id: 'sequences2', title: 'Sequences 2: nth term', emoji: '🪜', blurb: 'Find and use the nth term, test if a number is in a sequence, growing patterns.', gens,
    learn: [
      { h: 'Position and term', html: `<p>Each term has a position n. The <b>nth term</b> is a rule that gives any term from its position.</p><table class="tbl"><tr><th>n</th><td>1</td><td>2</td><td>3</td><td>4</td></tr><tr><th>term</th><td>5</td><td>8</td><td>11</td><td>14</td></tr></table>` },
      { h: 'Finding the nth term', html: `<ol class="steps"><li>Find the difference: +3 → <b>3n</b>.</li><li>Write the 3 times table: 3, 6, 9, 12.</li><li>Compare: sequence is 2 more → <b>3n + 2</b>.</li></ol>${dots(3, 2)}<p>Yellow dots stay the same (+2). Purple dots grow by 3 each time (3n).</p>` },
      { h: 'Is it in the sequence?', html: `<div class="ex">Is 50 in 3n + 2? 3n + 2 = 50 → 3n = 48 → n = 16 ✔ yes<br>Is 40 in 3n + 2? 3n = 38 → n = 12.66… ✘ no</div>` }
    ] });
})();
