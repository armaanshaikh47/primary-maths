(() => {
  const isPrime = n => { if (n < 2) return false; for (let i = 2; i * i <= n; i++) if (n % i === 0) return false; return true; };
  const factors = n => { const f = []; for (let i = 1; i <= n; i++) if (n % i === 0) f.push(i); return f; };
  const gens = [
    () => { const k = M.pick([2, 3, 4, 5, 6, 9, 10]), yes = Math.random() < .5; let n; do { n = M.ri(100, 9999); } while ((n % k === 0) !== yes);
      const ds = String(n).split('').reduce((a, b) => a + +b, 0);
      const R = { 2: ['the last digit is even', `the last digit is ${n % 10}`], 5: ['it ends in 0 or 5', `it ends in ${n % 10}`], 10: ['it ends in 0', `it ends in ${n % 10}`], 3: ['its digit sum divides by 3', `the digit sum is ${ds}`], 9: ['its digit sum divides by 9', `the digit sum is ${ds}`], 4: ['its last two digits divide by 4', `the last two digits are ${n % 100}`], 6: ['it divides by both 2 and 3', `the last digit is ${n % 10} and the digit sum is ${ds}`] }[k];
      return M.q({ text: `Is ${n} divisible by ${k}?`, type: 'choice', choices: ['Yes', 'No'], ans: yes ? 'Yes' : 'No', hint: `Rule for ${k}: ${R[0]}.`,
        wrong: [[yes ? 'No' : 'Yes', `Rule for ${k}: a number divides by ${k} if ${R[0]}. For ${n}, ${R[1]}, so the answer is ${yes ? 'Yes' : 'No'}.`]],
        steps: [`Rule: ${R[0]}.`, `For ${n}: ${R[1]}.`, yes ? `So yes: ${n} ÷ ${k} = ${n / k}.` : `So no, ${n} is not divisible by ${k}.`] }); },
    () => { const n = M.pick([2, 9, 15, 21, 27, 33, 39, 49, 51, 57, 91, 1, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53]), p = isPrime(n), f = factors(n);
      return M.q({ text: `Is ${n} a prime number?`, type: 'choice', choices: ['Yes', 'No'], ans: p ? 'Yes' : 'No',
        hint: 'A prime number has exactly 2 factors: 1 and itself.',
        wrong: [[p ? 'No' : 'Yes', n === 1 ? '1 is NOT prime. It only has one factor (itself), and a prime needs exactly two.' : n === 2 ? '2 IS prime (its only factors are 1 and 2). It is the only even prime number.' : p ? `${n} can only be divided by 1 and ${n}, so it is prime.` : `${n} is odd, but odd does not mean prime! ${n} = ${f[1]} × ${n / f[1]}.`]],
        steps: [`Factors of ${n}: ${f.join(', ')}.`, p ? 'Exactly 2 factors → prime.' : `${f.length === 1 ? 'Only 1 factor' : f.length + ' factors'} → not prime.`] }); },
    () => { const h = M.pick([2, 3, 4, 5, 6, 8, 12]); let a, b; do { a = M.ri(2, 9); b = M.ri(2, 9); } while (a === b || M.gcd(a, b) > 1); const A = a * h, B = b * h;
      const common = factors(h);
      return M.q({ text: `Find the HCF (highest common factor) of ${A} and ${B}.`, ans: h, ph: '6', hint: `List the factors of ${A} and ${B}. Which is the biggest number in both lists?`,
        wrong: [[M.lcm(A, B), 'That is the LCM (lowest common multiple). HCF is the biggest number that divides into BOTH.'], [p => common.includes(p.value) && p.value < h, `That is a common factor, but not the highest. Is there a bigger one?`]],
        steps: [`Factors of ${A}: ${factors(A).join(', ')}.`, `Factors of ${B}: ${factors(B).join(', ')}.`, `Biggest in both: ${h}.`] }); },
    () => { let a, b; do { a = M.ri(3, 12); b = M.ri(3, 15); } while (a === b || M.gcd(a, b) === 1 && Math.random() < .5); const L = M.lcm(a, b);
      return M.q({ text: `Find the LCM (lowest common multiple) of ${a} and ${b}.`, ans: L, ph: '24', hint: `Write out the ${a} times table and the ${b} times table. What's the first number in both?`,
        wrong: [[M.gcd(a, b) > 1 ? a * b : -1, `${a * b} is a common multiple, but not the LOWEST. There is a smaller one. Check the times tables.`], [M.gcd(a, b), 'That is the HCF. The LCM is a multiple, so it is at least as big as both numbers.']],
        steps: [`Multiples of ${a}: ${[1, 2, 3, 4, 5, 6].map(k => a * k).join(', ')}…`, `Multiples of ${b}: ${[1, 2, 3, 4, 5, 6].map(k => b * k).join(', ')}…`, `First number in both lists: ${L}.`] }); },
    () => { const n = M.ri(2, 15), sq = Math.random() < .6;
      return sq ? M.q({ text: `What is ${n}² (${n} squared)?`, ans: n * n, ph: '49', hint: `Squared means multiply the number by itself: ${n} × ${n}.`,
        wrong: [[n * 2, `${n}² means ${n} × ${n}, not ${n} × 2.`]], steps: [`${n}² = ${n} × ${n} = ${n * n}.`] })
        : M.q({ text: `What is the square root of ${n * n}?`, ans: n, ph: '7', hint: `Which number times itself makes ${n * n}?`,
          wrong: [[n * n / 2, 'Square root is not halving. Find the number that multiplies by ITSELF to give ' + n * n + '.']], steps: [`${n} × ${n} = ${n * n}, so √${n * n} = ${n}.`] }); },
    () => { const k = M.pick([3, 4, 6, 7, 8, 9]), right = k * M.ri(4, 12); let opts = new Set([right]); while (opts.size < 4) { const x = M.ri(20, 100); if (x % k) opts.add(x); }
      const c = [...opts].sort(() => Math.random() - .5).map(String);
      return M.q({ text: `Which of these is a multiple of ${k}?`, type: 'choice', choices: c, ans: String(right), hint: `A multiple of ${k} is in the ${k} times table: it divides by ${k} exactly.`,
        wrong: c.filter(x => x !== String(right)).map(x => [x, `${x} ÷ ${k} = ${Math.floor(x / k)} remainder ${x % k}, so it is not in the ${k} times table.`]),
        steps: [`${right} = ${k} × ${right / k}, so it is a multiple of ${k}.`] }); }
  ];
  TOPICS.push({ id: 'factors', title: 'Factors & Multiples', emoji: '🧩', blurb: 'Factors, multiples, divisibility rules, primes, HCF, LCM, squares and square roots.', gens,
    learn: [
      { h: 'Factors and multiples', html: `<p><b>Factors</b> divide into a number exactly. Factors of 12: 1, 2, 3, 4, 6, 12.</p><p><b>Multiples</b> are in its times table. Multiples of 4: 4, 8, 12, 16, 20 …</p><p class="tip">Find factors in pairs: 1 × 12, 2 × 6, 3 × 4.</p>` },
      { h: 'Divisibility rules', html: `<table class="pv"><tr><th>÷ by</th><th>Rule</th><th>Example</th></tr><tr><td>2</td><td>last digit even</td><td>358</td></tr><tr><td>3</td><td>digit sum divides by 3</td><td>471 → 4+7+1 = 12 ✔</td></tr><tr><td>4</td><td>last two digits divide by 4</td><td>1 316 → 16 ✔</td></tr><tr><td>5</td><td>ends in 0 or 5</td><td>845</td></tr><tr><td>6</td><td>divides by 2 AND 3</td><td>282</td></tr><tr><td>9</td><td>digit sum divides by 9</td><td>738 → 18 ✔</td></tr><tr><td>10</td><td>ends in 0</td><td>4 560</td></tr></table>` },
      { h: 'Prime numbers', html: `<p>A <b>prime</b> has exactly <b>two</b> factors: 1 and itself.</p><p>Primes under 50: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47</p><p class="tip">⚠️ 1 is not prime. 2 is the only even prime. Odd does not mean prime (9, 15, 21, 27 are not prime).</p>` },
      { h: 'HCF: highest common factor', html: `<p>The biggest number that divides into both.</p><div class="ex">HCF of 12 and 18<br>Factors of 12: 1, 2, 3, 4, <b>6</b>, 12<br>Factors of 18: 1, 2, 3, <b>6</b>, 9, 18<br>HCF = <b>6</b></div><p class="tip">You use HCF to simplify fractions and ratios!</p>` },
      { h: 'LCM: lowest common multiple', html: `<p>The smallest number in both times tables.</p><div class="ex">LCM of 4 and 6<br>4, 8, <b>12</b>, 16 …<br>6, <b>12</b>, 18 …<br>LCM = <b>12</b></div><p class="tip">You use LCM to find a common denominator when adding fractions.</p>` },
      { h: 'Square numbers and roots', html: `<p>5² = 5 × 5 = 25 (not 5 × 2!). Square numbers: 1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144.</p><p>√49 = 7, because 7 × 7 = 49.</p>` }
    ] });
})();
