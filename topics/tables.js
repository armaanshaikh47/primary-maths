(() => {
  const gens = [
    () => { const a = M.ri(2, 12), b = M.ri(2, 12); return M.q({ text: `${a} × ${b} = ?`, ans: a * b, ph: '42', hint: `Count up in ${a}s, or use ${a} × 10 and adjust.`,
      wrong: [[a * b - a, `One ${a} short. Add another ${a}.`], [a * b + a, `One ${a} too many.`], [a * b - b, `One ${b} short.`], [a * b + b, `One ${b} too many.`]], steps: [`${a} × ${b} = ${a * b}.`] }); },
    () => { const a = M.ri(2, 12), b = M.ri(2, 12); return M.q({ text: `? × ${b} = ${a * b}`, ans: a, ph: '7', hint: `Which number times ${b} makes ${a * b}? It's the same as ${a * b} ÷ ${b}.`,
      wrong: [[a * b * b, 'Divide, don\'t multiply! Missing number = ' + a * b + ' ÷ ' + b + '.']], steps: [`${a * b} ÷ ${b} = ${a}.`, `Check: ${a} × ${b} = ${a * b} ✔`] }); },
    () => { const a = M.ri(2, 12), b = M.ri(2, 12); return M.q({ text: `${a * b} ÷ ${b} = ?`, ans: a, ph: '6', hint: `Think: ${b} × what = ${a * b}?`, steps: [`${b} × ${a} = ${a * b}, so ${a * b} ÷ ${b} = ${a}.`] }); },
    () => { const n = M.ri(13, 99), d = Math.random() < .5; return M.q({ text: d ? `Double ${n}.` : `Halve ${n * 2}.`, ans: d ? n * 2 : n, ph: '84', hint: d ? 'Double the tens, double the ones, add.' : 'Halve the tens, halve the ones, add.',
      steps: d ? [`${Math.floor(n / 10) * 10} × 2 = ${Math.floor(n / 10) * 20}`, `${n % 10} × 2 = ${(n % 10) * 2}`, `Total: ${n * 2}`] : [`${n * 2} ÷ 2 = ${n}`] }); },
    () => { const a = M.ri(2, 12), b = M.ri(2, 9), z = M.pick([10, 100]); return M.q({ text: `${a} × ${b * z} = ?`, ans: a * b * z, ph: '2400', hint: `Use ${a} × ${b} = ${a * b}, then multiply by ${z}.`,
      wrong: [[a * b, `Don't forget the zero${z > 10 ? 's' : ''}!`]], steps: [`${a} × ${b} = ${a * b}.`, `× ${z} → ${a * b * z}.`] }); }
  ];
  const grid = () => { let s = '<div style="overflow-x:auto"><table class="pv" style="font-size:.8rem">'; for (let i = 1; i <= 12; i++) { s += '<tr>'; for (let j = 1; j <= 12; j++) s += i === 1 || j === 1 ? `<th>${i * j}</th>` : `<td${i === j ? ' style="background:#ffe3ef"' : ''}>${i * j}</td>`; s += '</tr>'; } return s + '</table></div>'; };
  TOPICS.push({ id: 'tables', title: 'Times Tables Sprint', emoji: '⚡', blurb: 'Fast recall up to 12 × 12, missing numbers, division facts, doubling and halving.', gens,
    learn: [
      { h: 'Why times tables matter', html: `<p>Times tables are the key to division, fractions, ratio, percentages and area. If you know them by heart, everything else gets much easier and faster! Aim for <b>under 3 seconds</b> per fact.</p>` },
      { h: 'The 12 × 12 grid', html: `${grid()}<p class="tip">The pink diagonal shows the square numbers. Notice the grid is symmetrical: 7 × 8 = 8 × 7, so you only need to learn half!</p>` },
      { h: 'Tricks for the tricky ones', html: `<ul><li><b>× 9 finger trick:</b> hold up 10 fingers, fold down finger number n. Fingers left of it = tens, right = ones (9 × 4: fold the 4th → 3 | 6 → 36)</li><li><b>× 6:</b> × 5, then add one more (6 × 7 = 35 + 7 = 42)</li><li><b>× 8:</b> double, double, double (8 × 7: 14, 28, 56)</li><li><b>× 12:</b> × 10 plus × 2 (12 × 7 = 70 + 14 = 84)</li><li><b>5, 6, 7, 8:</b> 56 = 7 × 8</li></ul>` },
      { h: 'Facts come in families', html: `<p>If you know 6 × 7 = 42, you also know:</p><div class="ex">7 × 6 = 42 &nbsp; 42 ÷ 7 = 6 &nbsp; 42 ÷ 6 = 7 &nbsp; 60 × 7 = 420 &nbsp; 600 × 7 = 4200</div>` }
    ] });
})();
