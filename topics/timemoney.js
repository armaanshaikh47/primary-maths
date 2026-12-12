(() => {
  const pad = n => String(n).padStart(2, '0');
  const gens = [
    () => { const h = M.ri(1, 11), m = M.pick([0, 5, 15, 20, 30, 35, 45, 50]), pm = Math.random() < .7, H = pm ? h + 12 : h, ans = `${pad(H)}:${pad(m)}`;
      return M.q({ type: 'text', text: `Write ${h}:${pad(m)} ${pm ? 'pm' : 'am'} in 24-hour time.`, ans, accept: [`${H}:${pad(m)}`, `${pad(H)}${pad(m)}`], ph: '16:35', hint: pm ? 'For pm times, add 12 to the hour.' : 'For am times, keep the hour (add a 0 at the front if needed).',
        wrong: pm ? [[`${h}:${pad(m)}`, 'For afternoon and evening (pm) times, add 12 to the hours.'], [`${pad(h)}:${pad(m)}`, 'For afternoon and evening (pm) times, add 12 to the hours.'], [`${h + 10}:${pad(m)}`, 'Add 12, not 10. There are 12 hours before noon.']] : [[`${h + 12}:${pad(m)}`, 'Morning (am) times keep the same hour. Only pm times get +12.']],
        steps: [pm ? `pm → add 12: ${h} + 12 = ${H}.` : 'am → the hour stays the same.', `Answer: ${ans}.`] }); },
    () => { const H = M.ri(13, 23), m = M.pick([0, 10, 20, 25, 40, 55]), h = H - 12, ans = `${h}:${pad(m)} pm`;
      return M.q({ type: 'text', text: `Write ${H}:${pad(m)} in 12-hour time (with am or pm).`, ans, accept: [`${h}:${pad(m)}pm`, `${h}.${pad(m)} pm`, `${pad(h)}:${pad(m)} pm`], ph: '7:20 pm', hint: 'Hours after 12 are pm. Take away 12.',
        wrong: [[`${H - 10}:${pad(m)} pm`, 'Take away 12, not 10.'], [p => !/pm/.test(p) && p.startsWith(String(h)), 'Right time! But don\'t forget to say "pm".'], [p => /am/.test(p), 'After 12:00 it is afternoon or evening, so pm.']],
        steps: [`${H} − 12 = ${h}.`, `After midday → pm. Answer: ${ans}.`] }); },
    () => { const sh = M.ri(7, 15), sm = M.pick([25, 35, 40, 45, 50]), dh = M.ri(1, 2), dm = M.pick([25, 30, 35, 40, 45]), t = sh * 60 + sm + dh * 60 + dm, ans = `${pad(Math.floor(t / 60))}:${pad(t % 60)}`;
      const naive = `${sh + dh}:${sm + dm}`; if (sm + dm < 60) return gens[2]();
      return M.q({ type: 'text', text: `A train leaves at ${pad(sh)}:${pad(sm)}. The journey takes ${dh} h ${dm} min. What time does it arrive? (24-hour time)`, ans, accept: [`${Math.floor(t / 60)}:${pad(t % 60)}`], ph: '10:20', hint: 'Add the hours first, then the minutes. Remember 60 minutes make 1 hour.',
        wrong: [[naive, `${sm + dm} minutes is more than 60! Swap 60 minutes for 1 extra hour: ${sm + dm} min = 1 h ${sm + dm - 60} min.`]],
        steps: [`Add hours: ${pad(sh)}:${pad(sm)} + ${dh} h = ${pad(sh + dh)}:${pad(sm)}.`, `Add ${dm} min: ${sm} + ${dm} = ${sm + dm} min = 1 h ${sm + dm - 60} min.`, `Arrives at ${ans}.`] }); },
    () => { const [s] = M.money(), r = s === '₹'; const a = r ? M.ri(45, 260) : M.ri(105, 395) / 100, b = r ? M.ri(35, 220) : M.ri(65, 295) / 100, pay = r ? (a + b < 500 ? 500 : 1000) : (a + b < 5 ? 5 : 10), ans = M.round(pay - a - b), f = x => r ? x : x.toFixed(2);
      return M.q({ text: `You buy a ${M.pick(['notebook', 'snack', 'pen set'])} for ${s}${f(a)} and a ${M.pick(['drink', 'ruler', 'keyring'])} for ${s}${f(b)}. You pay with ${s}${pay}. How much change do you get?`, ans, ph: r ? '116' : '0.85', hint: `Add the prices first, then take the total away from ${s}${pay}.`,
        wrong: [[M.round(a + b), `That's the total cost. Now take it away from ${s}${pay} to find the change.`]],
        steps: [`Total: ${s}${f(a)} + ${s}${f(b)} = ${s}${f(M.round(a + b))}.`, `Change: ${s}${pay} − ${s}${f(M.round(a + b))} = ${s}${f(ans)}.`] }); },
    () => { const [s] = M.money(); const ua = M.ri(10, 30), ub = ua + M.pick([-3, -2, 2, 3]), na = M.pick([3, 4, 5]), nb = M.pick([6, 8, 10]), ta = ua * na, tb = ub * nb, best = ua < ub ? 'A' : 'B';
      return M.q({ text: `Which is better value?<br>Pack A: ${na} for ${s}${ta}<br>Pack B: ${nb} for ${s}${tb}`, type: 'choice', choices: ['Pack A', 'Pack B'], ans: `Pack ${best}`, hint: 'Work out the price of ONE item in each pack.',
        wrong: [[`Pack ${best === 'A' ? 'B' : 'A'}`, `Find the cost of one item: A = ${s}${ta} ÷ ${na} = ${s}${ua}, B = ${s}${tb} ÷ ${nb} = ${s}${ub}. The cheaper one each is better value.`]],
        steps: [`A: ${ta} ÷ ${na} = ${s}${ua} each.`, `B: ${tb} ÷ ${nb} = ${s}${ub} each.`, `Pack ${best} is cheaper per item.`] }); },
    () => { const f = M.pick([['seconds', 'minutes', 60], ['minutes', 'hours', 60], ['hours', 'days', 24], ['days', 'weeks', 7], ['months', 'years', 12]]), n = M.ri(2, 9);
      return M.q({ text: `How many ${f[0]} are in ${n} ${f[1]}?`, ans: n * f[2], ph: '240', hint: `1 ${f[1].slice(0, -1)} = ${f[2]} ${f[0]}.`,
        wrong: [[n * 100, `Time doesn't use 100s! 1 ${f[1].slice(0, -1)} = ${f[2]} ${f[0]}.`]], steps: [`${n} × ${f[2]} = ${n * f[2]}.`] }); }
  ];
  TOPICS.push({ id: 'timemoney', title: 'Time & Money', emoji: '⏰', blurb: '12/24-hour clock, timetables, durations, change and best buys.', gens,
    learn: [
      { h: '12-hour and 24-hour clocks', html: `<table class="pv"><tr><th>12-hour</th><th>24-hour</th></tr><tr><td>7:15 am</td><td>07:15</td></tr><tr><td>12:30 pm</td><td>12:30</td></tr><tr><td>4:35 pm</td><td>16:35</td></tr><tr><td>11:50 pm</td><td>23:50</td></tr><tr><td>12:00 midnight</td><td>00:00</td></tr></table><p><b>pm → add 12</b> to the hour. <b>Over 12 → take away 12</b> and write pm.</p>` },
      { h: 'Adding times', html: `<p>Add hours, then minutes. If the minutes go past 60, swap 60 minutes for 1 hour.</p><div class="ex">08:45 + 1 h 35 min → 09:45 + 35 min → 45 + 35 = 80 min = 1 h 20 min → <b>10:20</b></div><p class="tip">⚠️ 9:80 is not a time!</p>` },
      { h: 'Time facts', html: `<p>60 seconds = 1 minute · 60 minutes = 1 hour · 24 hours = 1 day · 7 days = 1 week · 12 months = 1 year · 365 days = 1 year (366 in a leap year)</p>` },
      { h: 'Money: change and best buys', html: `<p><b>Change</b> = money paid − total cost.</p><div class="ex">Spend ₹135 + ₹249 = ₹384. Pay ₹500. Change = ₹500 − ₹384 = <b>₹116</b></div><p><b>Best buy:</b> find the price of <b>one</b> item in each pack.</p><div class="ex">4 for £60 → £15 each. 6 for £84 → £14 each. The 6-pack is better value.</div>` }
    ] });
})();
