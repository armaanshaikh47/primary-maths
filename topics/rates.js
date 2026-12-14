(() => {
  const dt = (legs, tmax, dmax, unitT = 'min', unitD = 'km') => { const W = 300, H = 180, ox = 40, oy = 200, sx = W / tmax, sy = H / dmax; let s = `<svg viewBox="0 0 360 240" style="max-width:360px" role="img" aria-label="distance-time graph">`;
    for (let t = 0; t <= tmax; t += tmax / 6) s += `<line x1="${ox + t * sx}" y1="${oy}" x2="${ox + t * sx}" y2="${oy - H}" stroke="#eadff9"/><text x="${ox + t * sx}" y="${oy + 16}" font-size="11" text-anchor="middle">${M.fmt(t)}</text>`;
    for (let d = 0; d <= dmax; d += dmax / 5) s += `<line x1="${ox}" y1="${oy - d * sy}" x2="${ox + W}" y2="${oy - d * sy}" stroke="#eadff9"/><text x="${ox - 6}" y="${oy - d * sy + 4}" font-size="11" text-anchor="end">${M.fmt(d)}</text>`;
    s += `<line x1="${ox}" y1="${oy}" x2="${ox + W}" y2="${oy}" stroke="#334" stroke-width="2"/><line x1="${ox}" y1="${oy}" x2="${ox}" y2="${oy - H}" stroke="#334" stroke-width="2"/><text x="${ox + W / 2}" y="${oy + 34}" font-size="12" text-anchor="middle">Time (${unitT})</text><text x="12" y="${oy - H / 2}" font-size="12" transform="rotate(-90 12 ${oy - H / 2})" text-anchor="middle">Distance (${unitD})</text>`;
    let t = 0, d = 0, p = `M${ox} ${oy}`; legs.forEach(([dt_, dd]) => { t += dt_; d += dd; p += ` L${ox + t * sx} ${oy - d * sy}`; });
    return s + `<path class="hop-path" d="${p}" fill="none" stroke="#d96ca8" stroke-width="3"/></svg>`; };
  const gens = [
    () => { const t = M.ri(2, 6) * 10, sp = M.pick([3, 6, 12]); const d = sp * t / 60 * 1; if (d !== Math.round(d)) return gens[0]();
      return M.q({ text: `The graph shows ${M.name()}'s bike ride. What was the speed in km per hour?<br>${dt([[t, d]], 60, Math.max(d, 5) % 5 ? Math.ceil(d / 5) * 5 : Math.max(d, 5))}`, ans: sp, ph: '12', hint: `Speed = distance ÷ time. ${t} minutes is ${M.fmt(t / 60)} of an hour.`,
        wrong: [[M.round(d / t, 3), 'That is km per MINUTE. Change to km per hour (× 60).']],
        steps: [`Distance ${d} km in ${t} min`, `In 60 min: ${d} × ${M.fmt(60 / t)} = ${sp} km`, `Speed = ${sp} km/h`] }); },
    () => { const s1 = M.ri(2, 4) * 2, t1 = M.ri(1, 2) * 10, rest = M.ri(1, 2) * 10, d2 = M.ri(1, 3) * 2, t2 = 60 - t1 - rest; if (t2 <= 0) return gens[1]();
      return M.q({ text: `This graph shows a journey. For how many minutes did the person stop?<br>${dt([[t1, s1], [rest, 0], [t2, d2]], 60, 15)}`, ans: rest, ph: '10', hint: 'A flat (horizontal) part means the distance is not changing, so they are stopped.',
        steps: [`Flat part from ${t1} to ${t1 + rest} minutes`, `Stopped for ${rest} minutes`] }); },
    () => { const sp = M.pick([40, 50, 60, 70, 80, 90]), h = M.pick([0.5, 1.5, 2, 2.5, 3]);
      return M.q({ text: `A car travels at ${sp} km/h for ${h} hours. How far does it go?`, ans: sp * h, ph: '120', hint: 'Distance = speed × time.', wrong: [[M.round(sp / h, 2), 'Multiply speed by time, don\'t divide.']], steps: [`${sp} × ${h} = ${sp * h} km`] }); },
    () => { const k = M.pick([1.5, 2, 2.5, 3, 4, 5, 6]), st = M.ri(1, 3), xs = [1, 2, 3, 4].map(i => i * st + M.pick([0, 0, 1]) * 0).map((x, i) => x + (i === 3 ? st * M.ri(0, 2) : 0)); const [s] = M.money();
      return M.q({ text: `This table shows a proportional relationship. What is the constant of proportionality (the unit rate)?<table class="tbl"><tr><th>Kilograms</th>${xs.map(x => `<td>${x}</td>`).join('')}</tr><tr><th>Cost (${s})</th>${xs.map(x => `<td>${M.fmt(k * x)}</td>`).join('')}</tr></table>`, ans: k, ph: '2.5', hint: 'Divide any cost by its kilograms. You get the same number every time.',
        wrong: [[M.round(1 / k, 4), 'Divide cost by kilograms (y ÷ x), not the other way.']], steps: [`${M.fmt(k * xs[0])} ÷ ${xs[0]} = ${k}`, `${M.fmt(k * xs[2])} ÷ ${xs[2]} = ${k}`, `y = ${k}x`] }); },
    () => { const ok = Math.random() < .5, k = M.ri(2, 5), xs = [1, 2, 3, 4], ys = xs.map(x => k * x + (ok ? 0 : M.ri(1, 3)));
      return M.q({ text: `Is this a proportional relationship?<table class="tbl"><tr><th>x</th>${xs.map(x => `<td>${x}</td>`).join('')}</tr><tr><th>y</th>${ys.map(y => `<td>${y}</td>`).join('')}</tr></table>`, type: 'choice', choices: ['Yes', 'No'], ans: ok ? 'Yes' : 'No', hint: 'Work out y ÷ x for each column. Proportional means it is always the same (and the line goes through (0, 0)).',
        steps: [`y ÷ x: ${xs.map((x, i) => M.round(ys[i] / x, 2)).join(', ')}`, ok ? 'All the same → proportional.' : 'Not all the same → not proportional.'] }); },
    () => { const l = M.pick([2, 3, 4, 5]), m = M.pick([10, 15, 20, 30]), r = l * 60 / m;
      return M.q({ text: `A tap fills ${l} litres in ${m} seconds. What is the rate in litres per minute?`, ans: r, ph: '12', hint: `How many lots of ${m} seconds are in 60 seconds?`, steps: [`60 ÷ ${m} = ${60 / m}`, `${l} × ${60 / m} = ${r} litres per minute`] }); }
  ];
  TOPICS.push({ id: 'rates', title: 'Real-life graphs & rates', emoji: '🚲', blurb: 'Distance-time graphs, speed, unit rates, proportional relationships.', gens,
    learn: [
      { h: 'Distance-time graphs', html: `${dt([[20, 6], [10, 0], [30, 9]], 60, 15)}<ul><li>Steeper line → faster.</li><li>Flat line → stopped.</li></ul>` },
      { h: 'Speed', html: `<div class="ex">Speed = distance ÷ time<br>Distance = speed × time<br>Time = distance ÷ speed</div><p>Check the units! 30 minutes = 0.5 hours.</p>` },
      { h: 'Rate of change', html: `<p>A rate tells you how much one thing changes for <b>each 1</b> of another: km per hour, £ per kg, likes per minute.</p>` },
      { h: 'Proportional relationships', html: `<p>y ÷ x is always the same number (k). The graph is a straight line through (0, 0): <b>y = kx</b>.</p><table class="tbl"><tr><th>kg</th><td>1</td><td>2</td><td>3</td></tr><tr><th>£</th><td>2.5</td><td>5</td><td>7.5</td></tr></table><p>k = 2.5, so y = 2.5x.</p>` }
    ] });
})();
