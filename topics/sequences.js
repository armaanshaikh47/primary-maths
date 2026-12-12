(() => {
  const lin = () => { const a = M.ri(1, 30), d = M.pick([2, 3, 4, 5, 6, 7, 9, 11, -2, -3, -4, -5]), start = d < 0 ? a + 40 : a; return [start, d, Array.from({ length: 6 }, (_, i) => start + i * d)]; };
  const gens = [
    () => { const [, d, s] = lin();
      return M.q({ text: `What comes next? &nbsp; <b>${s.slice(0, 5).join(', ')}, …</b>`, ans: s[5], ph: '23', hint: 'Find the difference between neighbouring terms.',
        wrong: [[s[4] - d, `The sequence goes ${d > 0 ? 'UP' : 'DOWN'} by ${Math.abs(d)} each time.`]], steps: [`Each term is ${d > 0 ? '+' : '−'}${Math.abs(d)}.`, `${s[4]} ${d > 0 ? '+' : '−'} ${Math.abs(d)} = ${s[5]}.`] }); },
    () => { const [, d, s] = lin(), i = M.ri(1, 4), shown = s.slice(0, 6).map((x, k) => k === i ? '__' : x);
      return M.q({ text: `Find the missing number: &nbsp; <b>${shown.join(', ')}</b>`, ans: s[i], ph: '17', hint: 'Work out the step from two neighbours that are both shown.', steps: [`The step is ${d > 0 ? '+' : '−'}${Math.abs(d)}.`, `${s[i - 1]} ${d > 0 ? '+' : '−'} ${Math.abs(d)} = ${s[i]}.`] }); },
    () => { const a = M.ri(1, 9), d = M.ri(2, 8), n = M.pick([10, 12, 20, 50]), ans = a + (n - 1) * d;
      return M.q({ text: `A sequence starts at ${a} and goes up by ${d} each time. What is the ${n}th term?`, ans, ph: '39', hint: `To get from the 1st term to the ${n}th term, you add ${d} only ${n - 1} times.`,
        wrong: [[a + n * d, `Careful! From term 1 to term ${n} there are only ${n - 1} jumps, not ${n}.`], [n * d, `Don't forget to start from ${a}.`]], steps: [`Jumps: ${n} − 1 = ${n - 1}.`, `${a} + ${n - 1} × ${d} = ${a} + ${(n - 1) * d} = ${ans}.`] }); },
    () => { const t = M.pick([['square numbers', [1, 4, 9, 16, 25, 36], 49, 'Each is a number times itself: 1×1, 2×2, 3×3…'], ['triangle numbers', [1, 3, 6, 10, 15, 21], 28, 'Add 2, then 3, then 4… the step grows by 1 each time.'], ['doubling', [3, 6, 12, 24, 48, 96], 192, 'Each term is double the one before.'], ['halving', [640, 320, 160, 80, 40, 20], 10, 'Each term is half of the one before.']]);
      return M.q({ text: `What comes next? &nbsp; <b>${t[1].join(', ')}, …</b>`, ans: t[2], ph: '49', hint: 'The step is not the same each time. Look for a pattern in the steps, or try multiplying.',
        wrong: [[t[1][5] + (t[1][5] - t[1][4]), 'The difference is not fixed here. Look again at how the steps change.']], steps: [`These are ${t[0]}. ${t[3]}`, `Next: ${t[2]}.`] }); },
    () => { const d = M.pick([2, 3, 4, 5, 6, 7, 8, -2, -3, -5]), st = M.ri(1, 20) + 40 * (d < 0), s = Array.from({ length: 5 }, (_, i) => st + i * d);
      return M.q({ text: `<b>${s.join(', ')}</b><br>What number is added each time? (Use a minus sign if it goes down.)`, ans: d, ph: '4', hint: 'Subtract a term from the one after it.',
        wrong: [[-d, d < 0 ? 'The numbers are going DOWN, so the step is negative.' : 'The numbers are going UP, so the step is positive.']], steps: [`${s[1]} − ${s[0]} = ${d}.`, `The rule is ${d > 0 ? 'add' : 'subtract'} ${Math.abs(d)}.`] }); }
  ];
  TOPICS.push({ id: 'sequences', title: 'Patterns & Sequences', emoji: '🔁', blurb: 'Next terms, missing terms, rules and special number patterns.', gens,
    learn: [
      { h: 'Finding the rule', html: `<p>Look at the <b>difference</b> between terms.</p><div class="ex">5, 8, 11, 14, … → +3 each time → next is <b>17</b><br>40, 35, 30, 25, … → −5 each time → next is <b>20</b></div>` },
      { h: 'Jumping ahead', html: `<p>To find the 10th term of 3, 7, 11, 15, … (+4): from term 1 to term 10 is <b>9 jumps</b>.</p><div class="ex">3 + 9 × 4 = 3 + 36 = <b>39</b></div><p class="tip">⚠️ Common mistake: 10 jumps instead of 9.</p>` },
      { h: 'Special sequences', html: `<ul><li>Square numbers: 1, 4, 9, 16, 25, 36 …</li><li>Triangle numbers: 1, 3, 6, 10, 15, 21 … (+2, +3, +4 …)</li><li>Doubling: 3, 6, 12, 24 …</li><li>Fibonacci: 1, 1, 2, 3, 5, 8, 13 … (add the two before)</li></ul>` }
    ] });
})();
