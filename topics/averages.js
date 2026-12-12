(() => {
  const gens = [
    () => { const n = M.pick([3, 4, 5]), mean = M.ri(4, 20); let v = Array.from({ length: n - 1 }, () => M.ri(Math.max(1, mean - 6), mean + 6)); const last = mean * n - v.reduce((a, b) => a + b, 0); if (last < 1) return gens[0](); v.push(last); v = v.sort(() => Math.random() - .5); const sum = mean * n;
      return M.q({ text: `Find the mean of: ${v.join(', ')}`, ans: mean, ph: '8', hint: 'Mean = add them all up, then divide by how many numbers there are.',
        wrong: [[sum, `That's the total. Now divide by how many numbers there are (${n}).`], [M.round(sum / (n - 1)), `Divide by ${n} (the number of values), not ${n - 1}.`]], steps: [`Total: ${v.join(' + ')} = ${sum}.`, `There are ${n} numbers: ${sum} ÷ ${n} = ${mean}.`] }); },
    () => { const m = M.ri(2, 15); let v = [m, m, m]; while (v.length < 7) { const x = M.ri(1, 20); if (x !== m && v.filter(y => y === x).length < 1) v.push(x); } v = v.sort(() => Math.random() - .5);
      return M.q({ text: `Find the mode of: ${v.join(', ')}`, ans: m, ph: '5', hint: 'The mode is the value that appears MOST often.', wrong: [[v.length, 'The mode is the most common VALUE, not how many there are.']], steps: [`${m} appears 3 times, more than any other number.`, `Mode = ${m}.`] }); },
    () => { const v = Array.from({ length: M.pick([5, 7]) }, () => M.ri(1, 30)), s = [...v].sort((a, b) => a - b), med = s[(s.length - 1) / 2], unsorted = v[(v.length - 1) / 2];
      return M.q({ text: `Find the median of: ${v.join(', ')}`, ans: med, ph: '12', hint: 'Put the numbers in order first, then find the middle one.',
        wrong: [[unsorted !== med ? unsorted : -1, 'You picked the middle without putting them in order first. Order them from smallest to largest.']], steps: [`In order: ${s.join(', ')}.`, `Middle value: ${med}.`] }); },
    () => { const v = Array.from({ length: 6 }, () => M.ri(2, 45)), mx = Math.max(...v), mn = Math.min(...v);
      return M.q({ text: `Find the range of: ${v.join(', ')}`, ans: mx - mn, ph: '30', hint: 'Range = biggest − smallest.', wrong: [[mx, 'That is the biggest value. Range = biggest − smallest.'], [v[v.length - 1] - v[0], 'Use the biggest and smallest values, not the first and last.']], steps: [`Biggest ${mx}, smallest ${mn}.`, `${mx} − ${mn} = ${mx - mn}.`] }); },
    () => { const mean = M.ri(6, 15), a = M.ri(mean - 4, mean + 4), b = M.ri(mean - 4, mean + 4), c = 3 * mean - a - b; if (c < 1) return gens[4]();
      return M.q({ text: `The mean of three numbers is ${mean}. Two of the numbers are ${a} and ${b}. What is the third number?`, ans: c, ph: '9', hint: `If the mean of 3 numbers is ${mean}, the total must be 3 × ${mean}.`,
        wrong: [[mean, 'The mean is the average, not the missing number. Find the total first: 3 × ' + mean + '.']], steps: [`Total = 3 × ${mean} = ${3 * mean}.`, `${3 * mean} − ${a} − ${b} = ${c}.`] }); }
  ];
  TOPICS.push({ id: 'averages', title: 'Averages', emoji: '⚖️', blurb: 'Mean, median, mode and range.', gens,
    learn: [
      { h: 'Three kinds of average', html: `<p>Data: <b>3, 7, 7, 8, 10</b></p><table class="pv"><tr><th>Mean</th><td>add up ÷ how many</td><td>35 ÷ 5 = <b>7</b></td></tr><tr><th>Median</th><td>middle value (in order)</td><td><b>7</b></td></tr><tr><th>Mode</th><td>most common</td><td><b>7</b></td></tr><tr><th>Range</th><td>biggest − smallest</td><td>10 − 3 = <b>7</b></td></tr></table><p class="tip">Remember: <b>mode = most</b>, <b>median = middle</b> (like the middle of the road), <b>mean</b> is the "mean" one with the most work!</p>` },
      { h: 'The mean', html: `<div class="ex">Scores: 6, 9, 4, 5 → total 24 → 4 numbers → 24 ÷ 4 = <b>6</b></div><p>Reverse it: if the mean of 3 numbers is 8, their total is 3 × 8 = 24.</p>` },
      { h: 'The median', html: `<p><b>Always put the numbers in order first!</b></p><div class="ex">12, 3, 9, 15, 6 → 3, 6, <b>9</b>, 12, 15 → median = 9</div>` }
    ] });
})();
