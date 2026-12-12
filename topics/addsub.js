(() => {
  // Column result without carrying / "smaller from bigger" mistakes
  const noCarryAdd = (a, b) => { const A = String(a).padStart(6, '0'), B = String(b).padStart(6, '0'); return +A.split('').map((d, i) => (+d + +B[i]) % 10).join(''); };
  const smallFromBig = (a, b) => { const A = String(a).padStart(6, '0'), B = String(b).padStart(6, '0'); return +A.split('').map((d, i) => Math.abs(+d - +B[i])).join(''); };
  const colAdd = (a, b) => { const A = String(a).split('').reverse(), B = String(b).split('').reverse(), names = ['ones', 'tens', 'hundreds', 'thousands', 'ten thousands']; let c = 0, st = [];
    for (let i = 0; i < Math.max(A.length, B.length); i++) { const t = +(A[i] || 0) + +(B[i] || 0) + c; st.push(`${names[i]}: ${A[i] || 0} + ${B[i] || 0}${c ? ' + ' + c + ' (carried)' : ''} = ${t}${t >= 10 ? ` → write ${t % 10}, carry 1` : ''}`); c = t >= 10 ? 1 : 0; }
    if (c) st.push('write the final carried 1 at the front'); return st; };
  const colSub = (a, b) => { const A = String(a).split('').reverse().map(Number), B = String(b).split('').reverse().map(Number), names = ['ones', 'tens', 'hundreds', 'thousands', 'ten thousands']; let st = [];
    for (let i = 0; i < A.length; i++) { const bb = B[i] || 0; if (A[i] < bb) { let j = i + 1; while (A[j] === 0) j++; A[j]--; for (let k = j - 1; k > i; k--) A[k] = 9; st.push(`${names[i]}: ${A[i]} is smaller than ${bb}, so exchange 1 from the next column → ${A[i] + 10} − ${bb} = ${A[i] + 10 - bb}`); A[i] += 10; } else st.push(`${names[i]}: ${A[i]} − ${bb} = ${A[i] - bb}`); }
    return st; };
  const gens = [
    () => { let a, b; do { a = M.ri(1000, 8999); b = M.ri(100, 999); } while (noCarryAdd(a, b) === a + b);
      return M.q({ text: `Work out ${a} + ${b}.`, ans: a + b, ph: '4321', hint: 'Line up the digits by place value and start from the ones column on the right.',
        wrong: [[noCarryAdd(a, b), 'You forgot to carry! When a column adds up to 10 or more, write the ones digit and carry 1 into the next column.']],
        steps: [...colAdd(a, b), `Answer: ${a + b}`] }); },
    () => { let a, b; do { a = M.ri(300, 9999); b = M.ri(100, a - 50); } while (smallFromBig(a, b) === a - b);
      return M.q({ text: `Work out ${a} − ${b}.`, ans: a - b, ph: '1234', hint: 'Start from the ones. If the top digit is smaller, exchange 1 from the next column.',
        wrong: [[smallFromBig(a, b), 'It looks like you took the smaller digit from the bigger one in some columns. You must always do TOP − BOTTOM. If the top is smaller, exchange (borrow) from the next column.'], [a + b, 'You added. This is a take-away.']],
        steps: [...colSub(a, b), `Answer: ${a - b}`, `Check: ${a - b} + ${b} = ${a} ✔`] }); },
    () => { const a = M.pick([300, 500, 600, 1000, 2000, 4000, 700]), b = M.ri(101, a - 11);
      return M.q({ text: `Work out ${a} − ${b}.`, ans: a - b, ph: '263', hint: `Subtracting from a number with zeros: try counting up from ${b} to ${a}.`,
        wrong: [[smallFromBig(a, b), 'Careful with zeros! You can\'t do 0 − ' + (b % 10) + ' by swapping to ' + (b % 10) + ' − 0. Exchange from the next column, or count up instead.']],
        steps: [`Count up from ${b}: to the next ten ${Math.ceil(b / 10) * 10} is ${Math.ceil(b / 10) * 10 - b}.`, `${Math.ceil(b / 10) * 10} to ${Math.ceil(b / 100) * 100} is ${Math.ceil(b / 100) * 100 - Math.ceil(b / 10) * 10}.`, `${Math.ceil(b / 100) * 100} to ${a} is ${a - Math.ceil(b / 100) * 100}.`, `Total: ${a - b}.`].filter(x => !/is 0\./.test(x)) }); },
    () => { const t = M.pick([500, 750, 900, 1000, 1200]), b = M.ri(120, t - 50), [s] = M.money(), nm = M.name();
      return M.q({ text: `${nm} wants to save ${s}${t}. ${nm} has saved ${s}${b} so far. How much more is needed?`, ans: t - b, ph: '250', hint: 'Find the difference: target − saved so far.',
        wrong: [[t + b, 'You added. We need the difference between the target and what is already saved, so subtract.']],
        steps: [`${t} − ${b} = ${t - b}.`, `Check: ${b} + ${t - b} = ${t} ✔`] }); },
    () => { const a = M.ri(2, 8) * 100 - M.pick([1, 2]), b = M.ri(120, 680), k = Math.ceil(a / 100) * 100 - a;
      return M.q({ text: `Work it out in your head: ${a} + ${b}.`, ans: a + b, ph: '856', hint: `${a} is close to ${a + k}. Add ${a + k}, then take away ${k}.`,
        steps: [`${a} = ${a + k} − ${k}.`, `${a + k} + ${b} = ${a + k + b}.`, `${a + k + b} − ${k} = ${a + b}.`] }); }
  ];
  TOPICS.push({ id: 'addsub', title: 'Adding & Subtracting', emoji: '➕', blurb: 'Column methods, carrying, exchanging, zeros and mental tricks.', gens,
    learn: [
      { h: 'Column addition', html: `<p>Line up the digits by <b>place value</b>: ones under ones, tens under tens. Start on the <b>right</b>.</p><div class="ex"><b>2 476 + 358</b><ol class="steps"><li>ones: 6 + 8 = 14 → write 4, carry 1</li><li>tens: 7 + 5 + 1 = 13 → write 3, carry 1</li><li>hundreds: 4 + 3 + 1 = 8</li><li>thousands: 2</li></ol>Answer: <b>2 834</b></div>` },
      { h: 'Column subtraction', html: `<p>Always <b>top − bottom</b>. If the top digit is smaller, <b>exchange</b> 1 from the next column (it becomes 10 more).</p><div class="ex"><b>542 − 178</b><ol class="steps"><li>ones: 2 − 8? Exchange: 12 − 8 = 4</li><li>tens: now 3 − 7? Exchange: 13 − 7 = 6</li><li>hundreds: now 4 − 1 = 3</li></ol>Answer: <b>364</b></div><p class="tip">⚠️ Common mistake: doing 8 − 2 instead. You can't swap the numbers round!</p>` },
      { h: 'Subtracting from zeros', html: `<p>For 500 − 237, <b>count up</b> from 237: +3 → 240, +60 → 300, +200 → 500. Total = <b>263</b>.</p><p>Or exchange across the zeros: 500 → 4 hundreds, 9 tens, 10 ones.</p>` },
      { h: 'Mental tricks', html: `<p><b>Round and adjust:</b> 399 + 245 = 400 + 245 − 1 = <b>644</b>.</p><p><b>Check with the inverse:</b> if 542 − 178 = 364, then 364 + 178 should equal 542.</p>` }
    ] });
})();
