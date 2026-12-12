(() => {
  const U = [['km', 'm', 1000], ['m', 'cm', 100], ['cm', 'mm', 10], ['kg', 'g', 1000], ['l', 'ml', 1000]];
  const gens = [
    () => { const [big, small, f] = M.pick(U), x = M.pick([M.ri(2, 9), M.ri(11, 95) / 10, M.ri(101, 999) / 100]), ans = M.round(x * f);
      return M.q({ text: `Convert ${x} ${big} to ${small}.`, ans, ph: '2500',
        hint: `1 ${big} = ${f} ${small}. Going to a smaller unit → you need MORE of them → multiply.`,
        wrong: [[M.round(x / f), `You divided. ${small} are smaller than ${big}, so you need more of them: multiply by ${f}.`], ...[10, 100, 1000].filter(k => k !== f).map(k => [M.round(x * k), `Check the number: 1 ${big} = ${f} ${small}, not ${k}.`])],
        steps: [`1 ${big} = ${f} ${small}.`, `${x} × ${f} = ${ans}.`, `${x} ${big} = ${ans} ${small}`] }); },
    () => { const [big, small, f] = M.pick(U), y = M.pick([M.ri(2, 9) * f, M.ri(11, 999) * (f / 10 >= 1 ? f / 10 : 1), M.ri(15, 950)]), ans = M.round(y / f);
      return M.q({ text: `Convert ${y} ${small} to ${big}.`, ans, ph: '1.25',
        hint: `${f} ${small} = 1 ${big}. Going to a bigger unit → you need FEWER → divide.`,
        wrong: [[M.round(y * f), `You multiplied. ${big} are bigger than ${small}, so you need fewer of them: divide by ${f}.`], ...[10, 100, 1000].filter(k => k !== f).map(k => [M.round(y / k), `Check the number: 1 ${big} = ${f} ${small}, not ${k}.`])],
        steps: [`${f} ${small} = 1 ${big}.`, `${y} ÷ ${f} = ${ans}.`, `${y} ${small} = ${ans} ${big}`] }); },
    () => { const h = M.ri(1, 4), m = M.ri(5, 55), ans = h * 60 + m;
      return M.q({ text: `How many minutes are there in ${h} hour${h > 1 ? 's' : ''} ${m} minutes?`, ans, ph: '135',
        hint: 'There are 60 minutes in 1 hour (not 100!).',
        wrong: [[h * 100 + m, 'Time does not work in 100s! 1 hour = 60 minutes.'], [h * 60, `That's just the hours. Add the extra ${m} minutes.`]],
        steps: [`${h} hour${h > 1 ? 's' : ''} = ${h} × 60 = ${h * 60} minutes.`, `${h * 60} + ${m} = ${ans} minutes.`] }); },
    () => { const sh = M.ri(7, 15), sm = M.pick([10, 15, 20, 35, 40, 45, 50]), dur = M.ri(40, 150), e = sh * 60 + sm + dur, eh = Math.floor(e / 60), em = e % 60;
      const f = (H, Mi) => `${H}:${String(Mi).padStart(2, '0')}`, naive = (eh * 100 + em) - (sh * 100 + sm);
      return M.q({ text: `A film starts at ${f(sh, sm)} and ends at ${f(eh, em)} on the same day. How many minutes long is it?`, ans: dur, ph: '95',
        hint: `Count up: first to the next full hour, then on to ${f(eh, em)}.`,
        wrong: [[naive, 'You subtracted the times like normal numbers. Time uses 60 minutes in an hour, not 100. Count up to the next hour instead.']],
        steps: [`From ${f(sh, sm)} to ${f(sh + 1, 0)} is ${60 - sm} minutes.`, `From ${f(sh + 1, 0)} to ${f(eh, em)} is ${(eh - sh - 1) * 60 + em} minutes.`, `Total: ${60 - sm} + ${(eh - sh - 1) * 60 + em} = ${dur} minutes.`] }); },
    () => { const [big, small, f] = M.pick(U.filter(u => u[2] === 1000)), a = M.ri(11, 49) / 10, b = M.ri(5, 95) * 10, ans = M.round(a * f + b), it = big === 'kg' ? 'flour' : big === 'l' ? 'water' : 'walk';
      return M.q({ text: `Add ${a} ${big} and ${b} ${small}. Give your answer in ${small}.`, ans, ph: '1650',
        hint: `Change ${a} ${big} into ${small} first so both are in the same unit.`,
        wrong: [[M.round(a + b), `You can't add different units directly. Change ${a} ${big} into ${small} first: × ${f}.`], [M.round(a + b / f), `That is the right amount, but in ${big}. The question wants ${small}.`]],
        steps: [`${a} ${big} = ${a} × ${f} = ${M.round(a * f)} ${small}.`, `${M.round(a * f)} + ${b} = ${ans} ${small}.`] }); },
    () => { const rate = M.pick([100, 105, 110]), gbp = M.pick([2, 3, 4, 5, 10, 2.5, 1.5, 20]), ans = M.round(gbp * rate);
      return M.q({ text: `If £1 = ₹${rate}, how many rupees is £${gbp % 1 ? gbp.toFixed(2) : gbp}?`, ans, ph: '350',
        hint: `Each pound is worth ${rate} rupees, so multiply.`,
        wrong: [[M.round(rate / gbp), 'You divided. Each £1 gives ₹' + rate + ', so more pounds means more rupees: multiply.']],
        steps: [`£1 = ₹${rate}.`, `£${gbp % 1 ? gbp.toFixed(2) : gbp} = ${gbp} × ${rate} = ₹${ans}.`] }); }
  ];
  TOPICS.push({ id: 'conversions', title: 'Conversions', emoji: '📏', blurb: 'Length, mass, capacity, time and money conversions.', gens,
    learn: [
      { h: 'Metric units', html: `<table class="pv"><tr><th>Measure</th><th>Units</th></tr><tr><td>Length</td><td>1 km = 1000 m · 1 m = 100 cm · 1 cm = 10 mm</td></tr><tr><td>Mass</td><td>1 kg = 1000 g</td></tr><tr><td>Capacity</td><td>1 l = 1000 ml</td></tr></table><p class="tip">"kilo" means 1000, "centi" means 100th, "milli" means 1000th.</p>` },
      { h: 'Which way? Multiply or divide', html: `<p><b>Big unit → small unit: MULTIPLY</b> (you need more of the small ones).<br><b>Small unit → big unit: DIVIDE</b> (you need fewer of the big ones).</p><div class="ex">2.5 km → m: × 1000 = <b>2500 m</b><br>350 cm → m: ÷ 100 = <b>3.5 m</b><br>750 g → kg: ÷ 1000 = <b>0.75 kg</b></div><p class="tip">Sense check: should the number get bigger or smaller?</p>` },
      { h: 'Adding mixed units', html: `<p>Change everything into the <b>same unit</b> first.</p><div class="ex">1.2 kg + 450 g = 1200 g + 450 g = <b>1650 g</b></div>` },
      { h: 'Time', html: `<p>⚠️ Time does <b>not</b> use 100s: 1 hour = <b>60</b> minutes, 1 minute = 60 seconds, 1 day = 24 hours.</p><div class="ex">2 h 15 min = 2 × 60 + 15 = <b>135 minutes</b></div><p><b>Time between two times:</b> count up through the next hour.</p><div class="ex">9:45 → 10:00 = 15 min, 10:00 → 11:20 = 80 min. Total = <b>95 min</b><br>(11:20 − 9:45 like normal numbers gives 175. That's wrong!)</div>` },
      { h: 'Money', html: `<p>An exchange rate tells you how much one unit is worth.</p><div class="ex">£1 = ₹105. So £4 = 4 × 105 = <b>₹420</b></div><p class="tip">Rates change every day. These are just for practice.</p>` }
    ] });
})();
