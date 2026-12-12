(() => {
  const nz = (a, b) => { let x; do { x = M.ri(a, b); } while (!x); return x; };
  const sg = (k) => k < 0 ? ` − ${-k}` : ` + ${k}`;
  const balance = (l, r) => `<svg viewBox="0 0 320 120" style="max-width:320px" role="img" aria-label="balance scale"><polygon points="160,40 150,110 170,110" fill="#c9a7ff"/><line x1="40" y1="40" x2="280" y2="40" stroke="#334" stroke-width="4"/><rect x="10" y="10" width="110" height="28" rx="6" fill="#ffd6ec" stroke="#334"/><text x="65" y="30" text-anchor="middle" font-size="16">${l}</text><rect x="200" y="10" width="110" height="28" rx="6" fill="#dff3ff" stroke="#334"/><text x="255" y="30" text-anchor="middle" font-size="16">${r}</text></svg>`;
  const ineq = (v, op, n) => inp => { const s = String(inp).toLowerCase().replace(/\s/g, '').replace(/≤|=<|<=/g, '≤').replace(/≥|=>|>=/g, '≥').replace(/[−–]/g, '-');
    const m = s.match(/^([a-z])(<|>|≤|≥)(-?\d+(\.\d+)?)$/) || s.match(/^(-?\d+(\.\d+)?)(<|>|≤|≥)([a-z])$/);
    if (!m) return { bad: true, msg: `Write it like ${v} < 4 or ${v} ≥ 2.` };
    let o, k; if (/^[a-z]/.test(s)) { o = m[2]; k = +m[3]; } else { k = +m[1]; o = { '<': '>', '>': '<', '≤': '≥', '≥': '≤' }[m[3]]; }
    if (k !== n) return { ok: false, msg: 'Check the number. Solve it like an equation, step by step.' };
    if (o !== op) return { ok: false, msg: o.replace('≤', '<').replace('≥', '>') === op.replace('≤', '<').replace('≥', '>') ? 'Close! Check whether it should include the number (≤ ≥) or not (< >).' : 'Right number, but the sign points the wrong way.' };
    return { ok: true }; };
  const nl = (n, op) => { const lo = n - 5, X = v => 20 + (v - lo) * 40; let s = `<svg viewBox="0 0 460 60" style="max-width:460px" role="img" aria-label="number line for inequality"><line x1="10" y1="30" x2="450" y2="30" stroke="#334" stroke-width="2"/>`; for (let v = lo; v <= n + 5; v++) s += `<line x1="${X(v)}" y1="24" x2="${X(v)}" y2="36" stroke="#334"/><text x="${X(v)}" y="54" font-size="12" text-anchor="middle">${v}</text>`; const right = op[0] === '>' || op === '≥';
    return s + `<line class="hop-path" x1="${X(n)}" y1="30" x2="${right ? 450 : 10}" y2="30" stroke="#d96ca8" stroke-width="5"/><circle cx="${X(n)}" cy="30" r="7" fill="${op.length > 1 || '≤≥'.includes(op) ? '#d96ca8' : '#fff'}" stroke="#d96ca8" stroke-width="3"/></svg>`; };
  const gens = [
    () => { const a = M.ri(2, 9), x = nz(-6, 12), b = nz(-15, 15); const r = a * x + b;
      return M.q({ text: `Solve: ${a}x${sg(b)} = ${r}`, ans: x, ph: '4', hint: `Undo in reverse order: first ${b > 0 ? 'subtract' : 'add'} ${Math.abs(b)} on both sides, then divide by ${a}.`,
        wrong: [[(r + b) / a, `To undo ${sg(b).trim()}, do the opposite: ${b > 0 ? 'subtract' : 'add'} ${Math.abs(b)}.`], [r / a - b, `Undo the ${sg(b).trim()} first, before dividing.`]],
        steps: [`${a}x = ${r} ${b > 0 ? '−' : '+'} ${Math.abs(b)} = ${r - b}`, `x = ${r - b} ÷ ${a} = ${x}`, `Check: ${a} × ${x} ${sg(b).trim()} = ${r} ✔`] }); },
    () => { const a = M.ri(3, 9), c = M.ri(1, a - 1), x = nz(-5, 10), b = nz(-12, 12); const d = (a - c) * x + b;
      return M.q({ text: `Solve: ${a}x${sg(b)} = ${c === 1 ? '' : c}x${sg(d)}`, ans: x, ph: '3', hint: `Take ${c === 1 ? '' : c}x from both sides so x is only on one side.`,
        steps: [`${a}x − ${c}x${sg(b)} = ${d}  →  ${a - c}x${sg(b)} = ${d}`, `${a - c}x = ${d - b}`, `x = ${x}`, balance(`${a}x${sg(b)}`, `${c === 1 ? '' : c}x${sg(d)}`)] }); },
    () => { const k = M.ri(2, 6), x = nz(-4, 10), b = nz(-6, 8); const r = k * (x + b);
      return M.q({ text: `Solve: ${k}(x${sg(b)}) = ${r}`, ans: x, ph: '5', hint: `Divide both sides by ${k} first, or expand the bracket.`,
        wrong: [[(r - b) / k, `Multiply out the bracket properly: ${k}(x${sg(b)}) = ${k}x${sg(k * b)}.`]],
        steps: [`÷ ${k}: x${sg(b)} = ${r / k}`, `x = ${x}`] }); },
    () => { const a = M.ri(2, 6), n = nz(-5, 8), b = M.ri(1, 12), op = M.pick(['<', '>', '≤', '≥']); const r = a * n + b;
      return M.q({ text: `Solve the inequality: ${a}x + ${b} ${op} ${r}`, ans: `x ${op} ${n}`, ph: 'x < 4', hint: 'Solve it just like an equation, but keep the inequality sign.',
        custom: ineq('x', op, n), steps: [`${a}x ${op} ${r} − ${b} = ${r - b}`, `x ${op} ${n}`, nl(n, op)] }); },
    () => { const lo = M.ri(-4, 2), hi = lo + M.ri(2, 4), l2 = M.pick(['<', '≤']), h2 = M.pick(['<', '≤']); const ints = []; for (let v = lo; v <= hi; v++) if ((l2 === '≤' || v > lo) && (h2 === '≤' || v < hi)) ints.push(v);
      return M.q({ text: `How many whole numbers (integers) n satisfy ${lo} ${l2} n ${h2} ${hi}?`, ans: ints.length, ph: '4', hint: '< means NOT including that number. ≤ means including it.',
        wrong: [[hi - lo + 1 === ints.length ? -99 : hi - lo + 1, 'Check the ends: < does not include the number.']],
        steps: [`The integers are: ${ints.join(', ')}`, `That is ${ints.length}.`] }); },
    () => { const x = M.ri(2, 15), a = M.ri(2, 5), b = M.ri(1, 20), it = M.pick(['photocards', 'stickers', 'badges']);
      return M.q({ text: `${M.name()} buys ${a} packs of ${it}, each with the same number of cards, plus ${b} loose ones. That is ${a * x + b} altogether. How many are in each pack? (Use an equation.)`, ans: x, ph: '8', hint: `Let p = cards in a pack. ${a}p + ${b} = ${a * x + b}.`,
        steps: [`${a}p + ${b} = ${a * x + b}`, `${a}p = ${a * x}`, `p = ${x}`] }); }
  ];
  TOPICS.push({ id: 'eqineq', title: 'Equations & inequalities', emoji: '⚖️', blurb: 'Two-step equations, x on both sides, brackets, inequalities on a number line.', gens,
    learn: [
      { h: 'Keep it balanced', html: `<p>An equation is a balance. Whatever you do to one side, do to the other.</p>${balance('3x + 5', '20')}<div class="ex">3x + 5 = 20<br>− 5: 3x = 15<br>÷ 3: <b>x = 5</b></div>` },
      { h: 'x on both sides', html: `<div class="ex">5x + 2 = 2x + 14<br>− 2x: 3x + 2 = 14<br>− 2: 3x = 12 → <b>x = 4</b></div><p>Move the smaller x term so you keep x positive.</p>` },
      { h: 'Brackets', html: `<div class="ex">4(x − 3) = 20<br>÷ 4: x − 3 = 5 → <b>x = 8</b></div>` },
      { h: 'Inequalities', html: `<table class="tbl"><tr><td>&lt;</td><td>less than</td><td>open circle ○</td></tr><tr><td>≤</td><td>less than or equal</td><td>filled circle ●</td></tr><tr><td>&gt;</td><td>greater than</td><td>○</td></tr><tr><td>≥</td><td>greater than or equal</td><td>●</td></tr></table><div class="ex">2x + 1 &lt; 9 → 2x &lt; 8 → <b>x &lt; 4</b></div>${nl(4, '<')}` }
    ] });
})();
