(() => {
  const L = () => M.pick(['n', 'x', 'a', 'y', 'm']);
  const gens = [
    () => { const a = M.ri(5, 60), b = a + M.ri(5, 60), op = Math.random() < .5;
      return op ? M.q({ text: `□ + ${a} = ${b}. What is □?`, ans: b - a, ph: '27', hint: 'Use the inverse: take away instead of add.', wrong: [[a + b, 'Undo + by subtracting: □ = ' + b + ' − ' + a + '.']], steps: [`□ = ${b} − ${a} = ${b - a}.`, `Check: ${b - a} + ${a} = ${b} ✔`] })
        : M.q({ text: `${b} − □ = ${a}. What is □?`, ans: b - a, ph: '27', hint: `What do you take from ${b} to get ${a}?`, wrong: [[a + b, `Taking ${a + b} from ${b} gives a negative number! □ = ${b} − ${a}.`]], steps: [`□ = ${b} − ${a} = ${b - a}.`] }); },
    () => { const l = L(), k = M.ri(2, 12), x = M.ri(2, 12);
      return M.q({ text: `Solve: ${k}${l} = ${k * x}`, ans: x, ph: '7', hint: `${k}${l} means ${k} × ${l}. Undo × by dividing.`, wrong: [[k * x - k, `${k}${l} means ${k} × ${l}, so divide by ${k}, don't subtract.`], [k * x * k, 'Divide, don\'t multiply.']], steps: [`${k} × ${l} = ${k * x}.`, `${l} = ${k * x} ÷ ${k} = ${x}.`] }); },
    () => { const l = L(), k = M.ri(2, 6), c = M.ri(1, 15), x = M.ri(2, 12), r = k * x + c;
      return M.q({ text: `Solve: ${k}${l} + ${c} = ${r}`, ans: x, ph: '6', hint: `Undo in reverse order: first take away ${c}, then divide by ${k}.`,
        wrong: [[r - c, `Good start (${r} − ${c} = ${r - c}). Now divide by ${k}.`], [M.round(r / k - c), 'Undo the + first, THEN the ×.']], steps: [`Take away ${c}: ${k}${l} = ${r - c}.`, `Divide by ${k}: ${l} = ${x}.`, `Check: ${k} × ${x} + ${c} = ${r} ✔`] }); },
    () => { const l = L(), v = M.ri(2, 9), k = M.ri(2, 9), c = M.ri(1, 20), sub = Math.random() < .4;
      return M.q({ text: `If ${l} = ${v}, what is ${k}${l} ${sub ? '−' : '+'} ${c}?`, ans: sub ? k * v - c : k * v + c, ph: '14', hint: `${k}${l} means ${k} × ${l}. Swap ${l} for ${v}.`,
        wrong: [[+(String(k) + v) + (sub ? -c : c), `${k}${l} doesn't mean "${k}${v}" as a two-digit number. It means ${k} × ${v}.`], [k + v + (sub ? -c : c), `${k}${l} means ${k} × ${l}, not ${k} + ${l}.`]], steps: [`${k}${l} = ${k} × ${v} = ${k * v}.`, `${k * v} ${sub ? '−' : '+'} ${c} = ${sub ? k * v - c : k * v + c}.`] }); },
    () => { const f = M.pick([() => { const l = M.ri(3, 15), w = M.ri(2, 10); return [`The perimeter of a rectangle is P = 2(l + w). Find P when l = ${l} and w = ${w}.`, 2 * (l + w), [[2 * l + w, 'The 2 multiplies the WHOLE bracket: 2 × (l + w).']], [`l + w = ${l + w}.`, `P = 2 × ${l + w} = ${2 * (l + w)}.`]]; },
      () => { const [s] = M.money(), b = M.ri(2, 6) * 10, p = M.ri(2, 9) * 5, h = M.ri(2, 6); return [`A bike hire costs C = ${b} + ${p}h (${s}), where h is the number of hours. Find C for ${h} hours.`, b + p * h, [[(b + p) * h, `Only the ${p} is multiplied by h. Work out ${p} × ${h} first, then add ${b}.`]], [`${p} × ${h} = ${p * h}.`, `C = ${b} + ${p * h} = ${b + p * h}.`]]; }])();
      return M.q({ text: f[0], ans: f[1], ph: '35', hint: 'Swap the letters for numbers, then use BODMAS.', wrong: f[2], steps: f[3] }); },
    () => { const x = M.ri(2, 15), k = M.ri(2, 6), c = M.ri(1, 12), r = x * k - c;
      return M.q({ text: `I think of a number. I multiply it by ${k}, then subtract ${c}. My answer is ${r}. What was my number?`, ans: x, ph: '7', hint: `Work backwards: add ${c} first, then divide by ${k}.`,
        wrong: [[M.round(r / k + c), `Work backwards in REVERSE order: undo the − ${c} first (add ${c}), then undo × ${k}.`], [r + c, `Good, ${r} + ${c} = ${r + c}. Now divide by ${k}.`]], steps: [`Undo − ${c}: ${r} + ${c} = ${r + c}.`, `Undo × ${k}: ${r + c} ÷ ${k} = ${x}.`] }); }
  ];
  TOPICS.push({ id: 'equations', title: 'Missing Numbers & Equations', emoji: '🔤', blurb: 'Letters for numbers, substituting, formulae and solving equations.', gens,
    learn: [
      { h: 'Letters stand for numbers', html: `<p>In algebra a letter is a mystery number.</p><div class="ex">n + 5 = 12 → n = <b>7</b><br>3n means 3 × n. If n = 4, then 3n = <b>12</b> (not 34!)</div>` },
      { h: 'Inverse operations', html: `<p>Undo each step with its opposite: + ↔ −, × ↔ ÷.</p><div class="ex">4n = 28 → n = 28 ÷ 4 = <b>7</b><br>n − 9 = 15 → n = 15 + 9 = <b>24</b></div>` },
      { h: 'Two-step equations', html: `<p>Undo in <b>reverse order</b>: the last thing done is the first thing undone.</p><div class="ex">2n + 5 = 17<ol class="steps"><li>Undo + 5: 2n = 12</li><li>Undo × 2: n = <b>6</b></li></ol>Check: 2 × 6 + 5 = 17 ✔</div>` },
      { h: 'Formulae', html: `<p>A formula is a rule with letters. Swap in the numbers, then use BODMAS.</p><div class="ex">P = 2(l + w), l = 5, w = 3 → P = 2 × 8 = <b>16</b></div>` }
    ] });
})();
