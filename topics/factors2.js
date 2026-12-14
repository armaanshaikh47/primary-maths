(() => {
  const isP = n => n > 1 && [...Array(Math.floor(Math.sqrt(n)) + 1).keys()].slice(2).every(d => n % d);
  const pf = n => { const r = []; for (let d = 2; n > 1; d++) while (n % d === 0) { r.push(d); n /= d; } return r; };
  const idx = fs => { const c = {}; fs.forEach(p => c[p] = (c[p] || 0) + 1); return Object.keys(c).map(p => c[p] > 1 ? `${p}${String(c[p]).replace(/\d/g, d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d])}` : p).join(' × '); };
  const tree = n => { const f = pf(n); let s = `<svg viewBox="0 0 ${70 + f.length * 56} ${40 + f.length * 46}" style="max-width:${70 + f.length * 56}px" role="img" aria-label="factor tree for ${n}">`, v = n, x = 30, y = 24;
    f.slice(0, -1).forEach((p, i) => { const nv = v / p; s += `<line x1="${x}" y1="${y + 6}" x2="${x - 18}" y2="${y + 34}" stroke="#334"/><line x1="${x}" y1="${y + 6}" x2="${x + 34}" y2="${y + 34}" stroke="#334"/><text x="${x}" y="${y}" text-anchor="middle" font-size="16" font-weight="700">${v}</text><circle cx="${x - 18}" cy="${y + 44}" r="14" fill="#ffd6ec"/><text x="${x - 18}" y="${y + 50}" text-anchor="middle" font-size="15">${p}</text>`; v = nv; x += 52; y += 46; });
    return s + `<circle cx="${x}" cy="${y - 6}" r="14" fill="#ffd6ec"/><text x="${x}" y="${y}" text-anchor="middle" font-size="15">${v}</text></svg>`; };
  const nice = () => { let n; do { n = M.pick([2, 2, 2, 3, 3, 5]) * M.pick([2, 3, 2, 5, 7]) * M.pick([2, 3, 5, 7, 11, 1]) * M.pick([1, 2, 3]); } while (n < 12 || n > 300 || isP(n)); return n; };
  const gens = [
    () => { const n = nice(), f = pf(n);
      return M.q({ text: `Write ${n} as a product of prime factors. (Type like 2×2×3 or 2^2×3)`, ans: f.join('×'), ph: '2×2×3', hint: `Start dividing ${n} by the smallest prime that goes in (2, 3, 5, 7…). Keep going until every branch ends in a prime.`,
        steps: [`Factor tree: ${tree(n)}`, `${n} = ${f.join(' × ')}`, `Index form: ${idx(f)}`],
        custom: inp => { const s = inp.replace(/^\s*(?:\d+|[a-z])\s*=\s*/i, '').replace(/\s/g, '').replace(/[x×*·.]/gi, '*').replace(/([²³⁴⁵⁶⁷⁸⁹])/g, c => '^' + '²³⁴⁵⁶⁷⁸⁹'.indexOf(c) + 2 + ''); if (!s) return { bad: true, msg: 'Type an answer first.' };
          if (!/^\d+(\^\d+)?(\*\d+(\^\d+)?)*$/.test(s)) return { bad: true, msg: 'Write it like 2×2×3 or 2^2×3.' };
          const terms = s.split('*').map(t => { const [b, e] = t.split('^').map(Number); return [b, e || 1]; });
          const prod = terms.reduce((a, [b, e]) => a * b ** e, 1);
          if (prod !== n) return { ok: false, msg: `Those multiply to ${prod}, not ${n}. Check your factor tree.` };
          const bad = terms.find(([b]) => !isP(b)); if (bad) return { ok: false, msg: `Nearly! ${bad[0]} is not prime, so split it further (${bad[0]} = ${pf(bad[0]).join(' × ')}).` };
          return { ok: true }; } }); },
    () => { const g = M.pick([2, 3, 4, 5, 6, 8, 9, 10, 12, 15]); let a, b; do { a = M.ri(2, 9); b = M.ri(2, 9); } while (a === b || M.gcd(a, b) > 1); const A = a * g, B = b * g;
      return M.q({ text: `Find the HCF (highest common factor) of ${A} and ${B}.`, ans: g, ph: '6', hint: `Write both as products of primes. Multiply the primes they SHARE.`,
        wrong: [[A * B / g, 'That is the LCM. HCF is the biggest number that goes INTO both.'], [A * B, 'That multiplies them. The HCF is a factor of both, so it is smaller than both.']],
        steps: [`${A} = ${pf(A).join(' × ')}`, `${B} = ${pf(B).join(' × ')}`, `Shared primes multiply to ${g}.`, `HCF = ${g}`] }); },
    () => { let a, b; do { a = M.ri(4, 20); b = M.ri(4, 20); } while (a === b || a % b === 0 || b % a === 0 || M.gcd(a, b) === 1); const l = M.lcm(a, b);
      return M.q({ text: `Find the LCM (lowest common multiple) of ${a} and ${b}.`, ans: l, ph: '24', hint: `List the multiples of ${Math.max(a, b)} until one is also in the ${Math.min(a, b)} times table.`,
        wrong: [[a * b, `${a * b} is a common multiple, but not the LOWEST. Both share a factor of ${M.gcd(a, b)}, so there is a smaller one.`], [M.gcd(a, b), 'That is the HCF. LCM is a multiple, so it is at least as big as both numbers.']],
        steps: [`${a} = ${pf(a).join(' × ')}, ${b} = ${pf(b).join(' × ')}`, `Take every prime the most times it appears.`, `LCM = ${l}`] }); },
    () => { const a = M.pick([4, 6, 8, 10, 12, 15]), b = M.pick([6, 9, 10, 14, 16, 20]); if (a === b) return gens[3](); const l = M.lcm(a, b), what = M.pick([['buses leave', 'minutes', 'leave together again'], ['lights flash', 'seconds', 'flash together again']]);
      return M.q({ text: `Two ${what[0]} every ${a} and ${b} ${what[1]}. They start together. After how many ${what[1]} do they next ${what[2]}?`, ans: l, ph: '30', hint: 'This is an LCM question: you want a time in BOTH lists of multiples.',
        wrong: [[M.gcd(a, b), 'That is the HCF. You need a time both reach, which is a common MULTIPLE.'], [a * b === l ? -1 : a * b, `That works, but they meet earlier. Find the LOWEST common multiple.`]],
        steps: [`Multiples of ${a}: ${Array.from({ length: l / a }, (_, k) => a * (k + 1)).join(', ')}`, `Multiples of ${b}: ${Array.from({ length: l / b }, (_, k) => b * (k + 1)).join(', ')}`, `First number in both lists: ${l}`] }); }
  ];
  TOPICS.push({ id: 'factors2', title: 'Primes, HCF & LCM', emoji: '🌳', blurb: 'Factor trees, prime factorisation, HCF and LCM, problems.', gens,
    learn: [
      { h: 'Factor trees', html: `<p>Split a number into factors until every branch ends in a <b>prime</b> (circled).</p>${tree(60)}<div class="ex">60 = 2 × 2 × 3 × 5 = <b>2² × 3 × 5</b></div>` },
      { h: 'HCF with primes', html: `<div class="ex">24 = 2 × 2 × 2 × 3<br>36 = 2 × 2 × 3 × 3<br>Shared: 2 × 2 × 3 = <b>12</b></div><p>HCF: the biggest number that goes into both.</p>` },
      { h: 'LCM with primes', html: `<div class="ex">24 = 2³ × 3, 36 = 2² × 3²<br>Take the highest power of each: 2³ × 3² = <b>72</b></div><p>LCM: the smallest number both go into.</p>` },
      { h: 'Which one do I need?', html: `<p class="tip">"Split into equal groups / biggest size" → <b>HCF</b>. "When will they happen together again?" → <b>LCM</b>.</p>` }
    ] });
})();
