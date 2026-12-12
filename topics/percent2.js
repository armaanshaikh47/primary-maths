(() => {
  const gens = [
    () => { const p = M.pick([5, 10, 15, 20, 25, 30, 40, 50]), a = M.ri(2, 40) * 20, up = Math.random() < .5, [s] = M.money(); const r = M.round(a * (1 + (up ? p : -p) / 100), 2);
      return M.q({ text: `${up ? 'Increase' : 'Decrease'} ${s}${a} by ${p}%.`, ans: r, ph: '96', hint: `Find ${p}% of ${a}, then ${up ? 'add it on' : 'take it away'}.`,
        wrong: [[a * p / 100, `That is ${p}% of ${s}${a}, the change. Now ${up ? 'add it to' : 'take it from'} ${s}${a}.`], [M.round(a * (1 + (up ? -p : p) / 100), 2), `Check the direction: ${up ? 'increase means ADD' : 'decrease means TAKE AWAY'}.`]],
        steps: [`${p}% of ${a} = ${M.fmt(a * p / 100)}`, `${a} ${up ? '+' : '−'} ${M.fmt(a * p / 100)} = ${M.fmt(r)}`, `Or use a multiplier: ${a} × ${M.fmt(1 + (up ? p : -p) / 100)} = ${M.fmt(r)}`] }); },
    () => { const p = M.pick([3, 5, 12, 15, 20, 35, 60, 120, 150]), up = p > 100 || Math.random() < .6; const m = M.round(up ? 1 + p / 100 : 1 - p / 100, 2); if (m <= 0) return gens[1]();
      return M.q({ text: `What decimal multiplier would you use to ${up ? 'increase' : 'decrease'} an amount by ${p}%?`, ans: m, ph: '1.15', hint: `Start at 100%. ${up ? 'Add' : 'Subtract'} ${p}%, then divide by 100.`,
        wrong: [[p / 100, `${M.fmt(p / 100)} would just find ${p}% of the amount. ${up ? 'Add' : 'Take'} that ${up ? 'to' : 'from'} 1 (which is 100%).`], [M.round(up ? 1 + p / 10 : 1 - p / 10, 2), 'Divide the percentage by 100, not 10.']],
        steps: [`100% ${up ? '+' : '−'} ${p}% = ${100 + (up ? p : -p)}%`, `${100 + (up ? p : -p)} ÷ 100 = ${m}`] }); },
    () => { const o = M.ri(4, 40) * 5, p = M.pick([10, 20, 25, 40, 50, 60, 75]), up = Math.random() < .5; const n = o * (1 + (up ? p : -p) / 100); if (n !== Math.round(n)) return gens[2](); const [s] = M.money(), it = M.pick(['concert ticket', 'K-pop album', 'phone case', 'pair of trainers']);
      return M.q({ text: `A ${it} went ${up ? 'up' : 'down'} from ${s}${o} to ${s}${n}. What is the percentage ${up ? 'increase' : 'decrease'}?`, ans: p, ph: '20', hint: 'Percentage change = change ÷ ORIGINAL × 100.',
        wrong: [[M.round(Math.abs(n - o) / n * 100, 2), `Divide by the ORIGINAL price (${s}${o}), not the new price.`], [Math.abs(n - o), `${Math.abs(n - o)} is the change in money. Turn it into a percentage of ${s}${o}.`]],
        steps: [`Change: ${Math.abs(n - o)}`, `${Math.abs(n - o)} ÷ ${o} = ${M.fmt(Math.abs(n - o) / o)}`, `× 100 = ${p}%`] }); },
    () => { const p = M.pick([110, 120, 125, 150, 175, 200, 250, 300]), a = M.ri(2, 20) * 4;
      return M.q({ text: `Work out ${p}% of ${a}.`, ans: M.round(a * p / 100, 2), ph: '90', hint: `${p}% = 100% + ${p - 100}%. More than 100% means the answer is bigger than ${a}.`,
        wrong: [[M.round(a * (p - 100) / 100, 2), `That is only ${p - 100}%. Add the 100% (${a}) as well.`]],
        steps: [`${p}% = ${M.fmt(p / 100)}`, `${a} × ${M.fmt(p / 100)} = ${M.fmt(a * p / 100)}`, M.pbar(p, `${p}%`)] }); },
    () => { const P = M.ri(2, 20) * 100, r = M.pick([2, 3, 4, 5, 6, 8]), y = M.ri(2, 5), [s] = M.money(); const I = P * r * y / 100;
      return M.q({ text: `${M.name()} saves ${s}${P} in a bank paying ${r}% simple interest per year. How much interest is earned in ${y} years?`, ans: I, ph: '120', hint: `Find ${r}% of ${P} for one year, then × ${y}.`,
        wrong: [[P * r / 100, `That is the interest for 1 year. Multiply by ${y} years.`], [P + I, 'That is the total in the bank. The question asks for the interest only.']],
        steps: [`1 year: ${r}% of ${P} = ${P * r / 100}`, `${y} years: ${P * r / 100} × ${y} = ${I}`] }); },
    () => { const b = M.ri(4, 30) * 10, t = M.pick([5, 10, 15, 18, 20]), [s] = M.money(), what = M.pick([['meal', 'a tip of'], ['bill', 'tax of'], ['jacket', 'a mark-up of']]); const r = M.round(b * (1 + t / 100), 2);
      return M.q({ text: `A ${what[0]} costs ${s}${b} before ${what[1]} ${t}% is added. What is the total?`, ans: r, ph: '115', hint: `Total = ${b} × ${M.fmt(1 + t / 100)}`,
        wrong: [[b * t / 100, `That's just the extra. Add it to ${s}${b}.`]],
        steps: [`${t}% of ${b} = ${M.fmt(b * t / 100)}`, `${b} + ${M.fmt(b * t / 100)} = ${M.fmt(r)}`] }); }
  ];
  TOPICS.push({ id: 'percent2', title: 'Percentages 2', emoji: '📈', blurb: 'Increase/decrease, multipliers, % change, over 100%, interest, tips and tax.', gens,
    learn: [
      { h: 'Percentage increase and decrease', html: `<p>Find the percentage, then add it on or take it away.</p><div class="ex">Increase £80 by 15%: 10% = 8, 5% = 4, so 15% = 12. 80 + 12 = <b>£92</b></div>${M.pbar(115, '115%')}` },
      { h: 'Multipliers (the quick way)', html: `<table class="tbl"><tr><th>Change</th><th>Multiplier</th></tr><tr><td>+15%</td><td>× 1.15</td></tr><tr><td>−20%</td><td>× 0.8</td></tr><tr><td>+5%</td><td>× 1.05</td></tr><tr><td>−3%</td><td>× 0.97</td></tr></table><div class="ex">£80 × 1.15 = <b>£92</b></div>` },
      { h: 'More than 100%', html: `<p>150% of something is one whole and a half more.</p>${M.pbar(150, '150%')}<div class="ex">150% of 40 = 1.5 × 40 = <b>60</b></div>` },
      { h: 'Percentage change', html: `<div class="ex">% change = <b>change ÷ original × 100</b><br>£40 → £50: change 10, 10 ÷ 40 = 0.25 → <b>25% increase</b></div><p class="tip">⚠️ Always divide by the ORIGINAL amount.</p>` },
      { h: 'Simple interest', html: `<p>The same interest is added every year.</p><div class="ex">£500 at 4% for 3 years: 4% of 500 = £20 per year. 20 × 3 = <b>£60 interest</b></div>` }
    ] });
})();
