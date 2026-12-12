(() => {
  const t = (k, v, first) => { if (!k) return ''; const s = k < 0 ? (first ? '−' : ' − ') : (first ? '' : ' + '); const a = Math.abs(k); return s + (v ? (a === 1 ? '' : a) + v : a); };
  const ex = (terms) => terms.map(([k, v], i) => t(k, v, i === 0)).join('') || '0';
  const nz = (a, b) => { let x; do { x = M.ri(a, b); } while (!x); return x; };
  const tiles = (a, b) => { let s = `<svg viewBox="0 0 ${(a + b) * 34 + 20} 60" style="max-width:${(a + b) * 34 + 20}px" role="img" aria-label="algebra tiles ${a} x and ${b} ones">`; for (let i = 0; i < a; i++) s += `<rect class="grow" x="${10 + i * 34}" y="8" width="28" height="44" rx="5" fill="#c9a7ff" stroke="#334"/><text x="${24 + i * 34}" y="36" text-anchor="middle" font-size="15">x</text>`; for (let i = 0; i < b; i++) s += `<rect class="grow" x="${10 + (a + i) * 34}" y="22" width="16" height="16" rx="3" fill="#ffd27f" stroke="#334"/>`; return s + '</svg>'; };
  const gens = [
    () => { const a = M.ri(1, 7), b = nz(-5, 7), c = M.ri(1, 9), d = nz(-6, 6); if (a + b === 0) return gens[0]();
      const want = ex([[a + b, 'x'], [c + d, '']]);
      return M.q({ text: `Simplify: ${ex([[a, 'x'], [c, ''], [b, 'x'], [d, '']])}`, ans: want, ph: '5x + 3', hint: 'Collect the x terms together and the numbers together. Keep the sign in front of each term.',
        custom: M.alg(`${a + b}x+${c + d}`, 'x', 'simplified', [[f => Math.abs(f(1) - (a + b + c + d)) < 1e-9 && Math.abs(f(2) - (a + b + c + d)) < 1e-9, `x terms and numbers are different kinds of terms. You can't add ${a + b}x and ${c + d} together.`]]),
        steps: [`x terms: ${ex([[a, 'x'], [b, 'x']])} = ${ex([[a + b, 'x']])}`, `Numbers: ${ex([[c, ''], [d, '']])} = ${c + d}`, `Answer: ${want}`] }); },
    () => { const a = M.ri(2, 6), b = nz(-4, 5), c = M.ri(2, 6), d = nz(-5, 5); if (a === c || b + d === 0) return gens[1]();
      const want = ex([[a, 'a'], [b + d, 'b']]).replace(/ \+ 0b| − 0b/, '');
      return M.q({ text: `Simplify: ${ex([[a + c, 'a'], [b, 'b'], [-c, 'a'], [d, 'b']])}`, ans: want, ph: '3a + 2b', hint: 'Group the a terms and the b terms separately.',
        custom: M.alg(`${a}a+${b + d}b`, 'ab'), steps: [`a terms: ${a + c}a − ${c}a = ${a}a`, `b terms: ${ex([[b, 'b'], [d, 'b']])} = ${ex([[b + d, 'b']])}`, `Answer: ${want}`] }); },
    () => { const k = M.ri(2, 9), a = M.ri(1, 5), b = nz(-9, 9); const want = ex([[k * a, 'x'], [k * b, '']]);
      return M.q({ text: `Expand: ${k}(${ex([[a, 'x'], [b, '']])})`, ans: want, ph: '6x + 12', hint: `Multiply EVERY term inside the bracket by ${k}.`,
        custom: M.alg(`${k * a}x+${k * b}`, 'x', 'expanded', [[f => Math.abs(f(0) - b) < 1e-9 && Math.abs(f(1) - (k * a + b)) < 1e-9, `You multiplied the first term but not the second. ${k} × ${b} = ${k * b} too.`]]),
        steps: [`${k} × ${ex([[a, 'x']])} = ${ex([[k * a, 'x']])}`, `${k} × ${b} = ${k * b}`, `Answer: ${want}`] }); },
    () => { const k = nz(-6, -2), a = M.ri(1, 4), b = nz(-8, 8); const want = ex([[k * a, 'y'], [k * b, '']]);
      return M.q({ text: `Expand: ${k}(${ex([[a, 'y'], [b, '']])})`, ans: want, ph: '-3y + 6', hint: `Multiply each term by ${k}. Watch the signs: negative × negative = positive.`,
        custom: M.alg(`${k * a}y+${k * b}`, 'y', 'expanded', [[f => Math.abs(f(0) + k * b) < 1e-9, `Check the sign of the number: ${k} × ${b < 0 ? '(' + b + ')' : b} = ${k * b}.`]]),
        steps: [`${k} × ${ex([[a, 'y']])} = ${ex([[k * a, 'y']])}`, `${k} × ${b < 0 ? '(' + b + ')' : b} = ${k * b}`, `Answer: ${want}`] }); },
    () => { const k = M.ri(2, 6), a = M.ri(1, 4), b = M.ri(1, 9), c = M.ri(1, 6), d = nz(-6, 9); const want = ex([[k * a + c, 'x'], [k * b + d, '']]);
      return M.q({ text: `Expand and simplify: ${k}(${ex([[a, 'x'], [b, '']])}) + ${ex([[c, 'x'], [d, '']])}`, ans: want, ph: '7x + 5', hint: 'Expand the bracket first, then collect like terms.',
        custom: M.alg(`${k * a + c}x+${k * b + d}`), steps: [`${k}(${ex([[a, 'x'], [b, '']])}) = ${ex([[k * a, 'x'], [k * b, '']])}`, `${ex([[k * a, 'x'], [k * b, ''], [c, 'x'], [d, '']])}`, `= ${want}`] }); },
    () => { const n = M.ri(2, 9), w = M.pick([
        [`${n} more than n`, `n+${n}`, `n + ${n}`], [`${n} less than n`, `n-${n}`, `n − ${n}`], [`n multiplied by ${n}`, `${n}n`, `${n}n`], [`n divided by ${n}`, `n/${n}`, `n/${n}`], [`${n} times n, then add 1`, `${n}n+1`, `${n}n + 1`], [`n take away ${n}, then double it`, `2(n-${n})`, `2(n − ${n})`]]);
      return M.q({ text: `Write an expression for: <b>${w[0]}</b>`, ans: w[2], ph: 'n + 4', hint: '"More than" → add. "Less than" → subtract FROM n. "Times" → multiply (write 3n, not n3).',
        custom: M.alg(w[1], 'n', 'any', [[f => Math.abs(f(10) - (n - 10)) < 1e-9 && /less/.test(w[0]), `"${n} less than n" means start with n and take ${n} away: n − ${n}.`]]), steps: [`${w[0]} → ${w[2]}`] }); },
    () => { const a = M.ri(2, 5), b = nz(-5, 9), x = nz(-4, 6); const v = a * x + b;
      return M.q({ text: `Find the value of ${ex([[a, 'x'], [b, '']])} when x = ${x}.`, ans: v, ph: '11', hint: `Replace x with ${x}. ${a}x means ${a} × x.`,
        wrong: [[Number(`${a}${Math.abs(x)}`) * Math.sign(x) + b, `${a}x means ${a} × x, not the digits ${a} and ${x} side by side.`]],
        steps: [`${a} × ${x < 0 ? '(' + x + ')' : x} = ${a * x}`, `${a * x} ${b < 0 ? '−' : '+'} ${Math.abs(b)} = ${v}`] }); }
  ];
  TOPICS.push({ id: 'expressions', title: 'Algebraic expressions', emoji: '✖️', blurb: 'Collect like terms, expand brackets, write and substitute into expressions.', gens,
    learn: [
      { h: 'Like terms', html: `<p>Terms with the <b>same letter</b> can be added. Think of x as a purple tile and numbers as yellow squares.</p>${tiles(3, 4)}<div class="ex">2x + 3 + x + 1 = <b>3x + 4</b></div><p class="tip">⚠️ 3x + 4 is NOT 7x. Different kinds of tiles can't be combined.</p>` },
      { h: 'Keep the sign with the term', html: `<div class="ex">5a + 2b − 3a + b<br>a terms: 5a − 3a = 2a, b terms: 2b + b = 3b<br>= <b>2a + 3b</b></div>` },
      { h: 'Expanding brackets', html: `<p>Multiply <b>every</b> term inside by the number outside.</p><div class="ex">3(x + 4) = 3 × x + 3 × 4 = <b>3x + 12</b><br>−2(y − 5) = −2y <b>+ 10</b></div>${tiles(3, 12)}` },
      { h: 'Words to algebra', html: `<table class="tbl"><tr><td>5 more than n</td><td>n + 5</td></tr><tr><td>5 less than n</td><td>n − 5</td></tr><tr><td>n times 5</td><td>5n</td></tr><tr><td>n shared by 5</td><td>n/5</td></tr></table>` },
      { h: 'Substituting', html: `<div class="ex">If x = −2: 3x + 7 = 3 × (−2) + 7 = −6 + 7 = <b>1</b></div><p class="tip">⚠️ 3x when x = 4 is 12, not 34.</p>` }
    ] });
})();
