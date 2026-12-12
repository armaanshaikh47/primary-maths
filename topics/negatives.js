(() => {
  const line = (lo, hi, mark) => { const W = 520, step = W / (hi - lo); let s = `<svg viewBox="0 0 ${W + 40} 60" role="img" aria-label="number line from ${lo} to ${hi}"><line x1="20" y1="25" x2="${W + 20}" y2="25" stroke="#334" stroke-width="2"/>`;
    for (let v = lo; v <= hi; v++) { const x = 20 + (v - lo) * step; s += `<line x1="${x}" y1="18" x2="${x}" y2="32" stroke="#334"/><text x="${x}" y="50" text-anchor="middle" font-size="13" ${v === 0 ? 'font-weight="700"' : ''}>${v}</text>`; if (mark && mark.includes(v)) s += `<circle cx="${x}" cy="25" r="6" fill="#2f6fde"/>`; }
    return s + '</svg>'; };
  const gens = [
    () => { const t = -M.ri(2, 9), r = M.ri(3, 15), ans = t + r;
      return M.q({ text: `The temperature is ${t}°C. It rises by ${r}°C. What is the new temperature?`, ans, ph: '4', hint: `Start at ${t} on the number line and count ${r} to the right (up).`,
        wrong: [[t - r, 'Rises means go UP (to the right on the number line), so add.'], [-t + r, `Start from ${t}, not ${-t}. Below zero matters!`], [-(Math.abs(t) + r), 'Going up from a negative number gets closer to zero, then past it.']],
        steps: [`Start at ${t}.`, ans >= 0 ? `Count up ${-t} to reach 0, then ${ans} more.` : `Count up ${r}.`, `New temperature: ${ans}°C.`] }); },
    () => { const a = M.ri(1, 9), b = M.ri(a + 1, a + 12);
      return M.q({ text: `Work out ${a} − ${b}.`, ans: a - b, ph: '-5', hint: `${b} is bigger than ${a}, so the answer will be below zero.`,
        wrong: [[b - a, `You did ${b} − ${a}. But ${a} − ${b} takes away MORE than you have, so the answer is negative: −${b - a}.`]],
        steps: [`From ${a}, go down ${a} to reach 0.`, `You still need to go down ${b - a} more.`, `Answer: ${a - b}.`] }); },
    () => { const a = -M.ri(1, 9); let b; do { b = -M.ri(1, 9); } while (b === a); const lo = Math.min(a, b);
      return M.q({ text: `Which is colder: ${a}°C or ${b}°C?`, type: 'choice', choices: [`${a}`, `${b}`], ans: `${lo}`, hint: 'The further below zero, the colder it is.',
        wrong: [[`${Math.max(a, b)}`, `${-lo} is a bigger number than ${-Math.max(a, b)}, but with a minus sign ${lo} is further BELOW zero, so it's colder.`]],
        steps: [`On a number line, ${lo} is further left (further below zero).`, `So ${lo}°C is colder.`] }); },
    () => { const a = M.ri(1, 9), b = M.ri(1, 9);
      return M.q({ text: `Work out −${a} − ${b}.`, ans: -a - b, ph: '-10', hint: `Start at −${a} and go DOWN ${b} more.`,
        wrong: [[b - a, `You started from −${a} but went up. Subtracting ${b} means go DOWN.`], [a - b, 'Start below zero at −' + a + ', then go down even further.'], [a + b, 'You are going further below zero, so the answer must be negative.']],
        steps: [`Start at −${a}.`, `Go down ${b}: −${a} − ${b} = −${a + b}.`] }); },
    () => { const a = M.ri(-6, 9), b = M.ri(1, 9);
      return M.q({ text: `Work out ${a} − (−${b}).`, ans: a + b, ph: '8', hint: 'Subtracting a negative is the same as adding.',
        wrong: [[a - b, `Two minus signs next to each other make a plus: ${a} − (−${b}) = ${a} + ${b}.`]],
        steps: [`− (−${b}) is the same as + ${b}.`, `${a} + ${b} = ${a + b}.`] }); }
  ];
  TOPICS.push({ id: 'negatives', title: 'Negative Numbers', emoji: '🌡️', blurb: 'Below zero: temperatures, the number line, adding and subtracting.', gens,
    learn: [
      { h: 'Below zero', html: `<p>Negative numbers are <b>less than zero</b>. We see them on thermometers, in lifts (basement −1) and in bank balances.</p>${line(-6, 6, [-3, 2])}<p>−3 is to the left of 2, so −3 is <b>smaller</b>.</p><p class="tip">⚠️ −8 is smaller than −3, even though 8 is bigger than 3. Further left = smaller (colder).</p>` },
      { h: 'Adding and subtracting', html: `<p>Use the number line. <b>Add → move right</b>. <b>Subtract → move left</b>.</p><div class="ex">−3 + 7: start at −3, move 7 right → <b>4</b><br>2 − 6: start at 2, move 6 left → <b>−4</b><br>−4 − 3: start at −4, move 3 left → <b>−7</b></div>` },
      { h: 'Subtracting a negative', html: `<p>Two minus signs side by side make a plus.</p><div class="ex">5 − (−3) = 5 + 3 = <b>8</b><br>−2 − (−6) = −2 + 6 = <b>4</b></div><p class="tip">Think: taking away a debt of ₹3 leaves you ₹3 better off!</p>` }
    ] });
})();
