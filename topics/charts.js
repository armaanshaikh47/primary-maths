(() => {
  const sets = [['Favourite fruit', ['Mango', 'Apple', 'Banana', 'Grapes', 'Orange']], ['Pets owned', ['Dog', 'Cat', 'Fish', 'Rabbit', 'Bird']], ['Favourite sport', ['Cricket', 'Football', 'Netball', 'Swimming', 'Tennis']], ['Way to school', ['Walk', 'Bus', 'Car', 'Bike', 'Train']]];
  const cols = ['#c9a7ff', '#ff9ecf', '#7ad7c9', '#ffd166', '#8fc8ff'];
  const bar = (title, labels, vals, step) => { const max = Math.ceil(Math.max(...vals) / step) * step, H = 180, bw = 50, o = 40;
    let s = `<svg viewBox="0 0 ${o + labels.length * (bw + 16) + 10} ${H + 60}" style="max-width:420px" role="img" aria-label="bar chart: ${title}"><text x="${o}" y="14" font-size="13" font-weight="700">${title}</text>`;
    for (let v = 0; v <= max; v += step) { const y = 30 + H - v / max * H; s += `<line x1="${o}" y1="${y}" x2="${o + labels.length * (bw + 16)}" y2="${y}" stroke="#e6def7"/><text x="${o - 6}" y="${y + 4}" font-size="11" text-anchor="end">${v}</text>`; }
    labels.forEach((l, i) => { const h = vals[i] / max * H, x = o + 8 + i * (bw + 16); s += `<rect x="${x}" y="${30 + H - h}" width="${bw}" height="${h}" fill="${cols[i]}" stroke="#334"/><text x="${x + bw / 2}" y="${H + 46}" font-size="11" text-anchor="middle">${l}</text>`; });
    return s + `<line x1="${o}" y1="30" x2="${o}" y2="${30 + H}" stroke="#334"/></svg>`; };
  const pie = parts => { let a = -90, s = '<svg viewBox="0 0 320 200" style="max-width:320px" role="img" aria-label="pie chart">'; parts.forEach(([l, f], i) => { const b = a + f * 360, r = 85, P = d => [100 + r * Math.cos(d * Math.PI / 180), 100 + r * Math.sin(d * Math.PI / 180)], [x1, y1] = P(a), [x2, y2] = P(b);
    s += `<path d="M100 100 L${x1} ${y1} A${r} ${r} 0 ${f > .5 ? 1 : 0} 1 ${x2} ${y2} Z" fill="${cols[i]}" stroke="#334"/><rect x="205" y="${30 + i * 26}" width="16" height="16" fill="${cols[i]}" stroke="#334"/><text x="228" y="${43 + i * 26}" font-size="13">${l}</text>`; a = b; }); return s + '</svg>'; };
  const data = () => { const [t, ls] = M.pick(sets), step = M.pick([2, 5]), vals = ls.map(() => step * M.ri(1, 8)); return [t, ls, vals, step]; };
  const gens = [
    () => { const [t, ls, v, st] = data(), i = M.ri(0, 4);
      return M.q({ text: `${bar(t, ls, v, st)}<br>How many chose <b>${ls[i]}</b>?`, ans: v[i], ph: '12', hint: `Find the top of the ${ls[i]} bar and read across to the scale. Each line is worth ${st}.`,
        wrong: [[v[i] / st, `Each grid line is worth ${st}, not 1.`]], steps: [`The ${ls[i]} bar reaches ${v[i]}.`] }); },
    () => { const [t, ls, v, st] = data(); let i = M.ri(0, 4), j = M.ri(0, 4); if (v[i] === v[j]) return gens[1](); if (v[i] < v[j]) [i, j] = [j, i];
      return M.q({ text: `${bar(t, ls, v, st)}<br>How many more chose <b>${ls[i]}</b> than <b>${ls[j]}</b>?`, ans: v[i] - v[j], ph: '6', hint: 'Read both bars, then subtract.',
        wrong: [[v[i] + v[j], '"How many more" means find the difference, so subtract.']], steps: [`${ls[i]}: ${v[i]}, ${ls[j]}: ${v[j]}.`, `${v[i]} − ${v[j]} = ${v[i] - v[j]}.`] }); },
    () => { const [t, ls, v, st] = data(), tot = v.reduce((a, b) => a + b, 0);
      return M.q({ text: `${bar(t, ls, v, st)}<br>How many people were asked altogether?`, ans: tot, ph: '40', hint: 'Read every bar and add them all.', steps: [`${v.join(' + ')} = ${tot}.`] }); },
    () => { const k = M.pick([2, 4, 10]), n = M.ri(2, 5), half = k !== 2 && Math.random() < .5, ans = n * k + (half ? k / 2 : 0), sym = '🙂'.repeat(n) + (half ? '◐' : '');
      return M.q({ text: `In a pictogram, 🙂 = ${k} children. The row for "Art club" shows: <span style="font-size:1.6rem">${sym}</span><br>How many children are in Art club?`, ans, ph: '14', hint: `Each whole face is ${k}.${half ? ` A half face is half of ${k}.` : ''}`,
        wrong: [[n + (half ? .5 : 0), `Each symbol stands for ${k} children, not 1.`], [half ? (n + 1) * k : -1, `The last symbol is only HALF, so it's worth ${k / 2}, not ${k}.`]], steps: [`${n} × ${k} = ${n * k}.`, half ? `Half face = ${k / 2}. Total ${ans}.` : `Total: ${ans}.`] }); },
    () => { const tot = M.pick([20, 24, 40, 60, 80, 120]), parts = M.pick([[['Football', .5], ['Cricket', .25], ['Netball', .25]], [['Walk', .25], ['Bus', .5], ['Car', .25]], [['Pizza', .5], ['Pasta', .25], ['Curry', .125], ['Salad', .125]]]); const [l, f] = M.pick(parts); if ((tot * f) % 1) return gens[4]();
      return M.q({ text: `${pie(parts)}<br>The pie chart shows the choices of ${tot} children. How many chose <b>${l}</b>?`, ans: tot * f, ph: '10', hint: `What fraction of the circle is ${l}? Then find that fraction of ${tot}.`,
        wrong: [[f * 100, `${f * 100}% is the percentage. You need ${f * 100}% of ${tot} children.`]], steps: [`${l} is ${f === .5 ? 'half' : f === .25 ? 'a quarter' : 'an eighth'} of the circle.`, `${tot} × ${f} = ${tot * f}.`] }); },
    () => { const hrs = [9, 10, 11, 12, 13, 14], temps = [M.ri(12, 16)]; for (let i = 1; i < 6; i++) temps.push(temps[i - 1] + M.ri(-1, 4)); const i = M.ri(0, 5), W = 300, H = 150, mx = 30;
      let s = `<svg viewBox="0 0 ${W + 60} ${H + 50}" style="max-width:380px" role="img" aria-label="line graph of temperature"><text x="40" y="12" font-size="12" font-weight="700">Temperature (°C)</text>`;
      for (let v = 10; v <= mx; v += 5) { const y = 20 + H - (v - 10) / (mx - 10) * H; s += `<line x1="40" y1="${y}" x2="${40 + W}" y2="${y}" stroke="#e6def7"/><text x="34" y="${y + 4}" font-size="11" text-anchor="end">${v}</text>`; }
      for (let v = 10; v <= mx; v++) { const y = 20 + H - (v - 10) / (mx - 10) * H; if (v % 5) s += `<line x1="40" y1="${y}" x2="${40 + W}" y2="${y}" stroke="#f3eefb"/>`; }
      const pts = temps.map((t, k) => [40 + k * W / 5, 20 + H - (t - 10) / (mx - 10) * H]); s += `<polyline points="${pts.map(p => p.join(',')).join(' ')}" fill="none" stroke="#d96ca8" stroke-width="3"/>` + pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" fill="#7a52d1"/>`).join('') + hrs.map((h, k) => `<text x="${40 + k * W / 5}" y="${H + 38}" font-size="11" text-anchor="middle">${h}:00</text>`).join('') + '</svg>';
      return M.q({ text: `${s}<br>What was the temperature at ${hrs[i]}:00?`, ans: temps[i], ph: '18', hint: `Find ${hrs[i]}:00 on the bottom, go up to the line, then read across. Each small line is 1°C.`, steps: [`At ${hrs[i]}:00 the line is at ${temps[i]}°C.`] }); }
  ];
  TOPICS.push({ id: 'charts', title: 'Charts & Graphs', emoji: '📊', blurb: 'Bar charts, pictograms, pie charts and line graphs.', gens,
    learn: [
      { h: 'Bar charts', html: `${bar('Favourite fruit', ['Mango', 'Apple', 'Banana', 'Grapes', 'Orange'], [12, 8, 6, 10, 4], 2)}<p>Read the <b>scale</b> carefully: here each line is worth 2. Mango = 12, Orange = 4.</p>` },
      { h: 'Pictograms', html: `<p>A key tells you what each picture is worth.</p><div class="ex">Key: 🙂 = 4 children<br>Art club: 🙂🙂🙂◐ → 4 + 4 + 4 + 2 = <b>14</b></div>` },
      { h: 'Pie charts', html: `${pie([['Football', .5], ['Cricket', .25], ['Netball', .25]])}<p>The whole circle is everyone. Half the circle = half the people.</p><div class="ex">40 children: Football ½ → 20, Cricket ¼ → 10, Netball ¼ → 10</div><p class="tip">A full circle is 360°, so 90° is a quarter and 180° is a half.</p>` },
      { h: 'Line graphs', html: `<p>Line graphs show how something <b>changes over time</b>, like temperature during a day. Find the time on the bottom axis, go up to the line, then read across.</p>` }
    ] });
})();
