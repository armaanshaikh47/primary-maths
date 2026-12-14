(() => {
  const sf = (x, n) => { if (!x) return 0; const p = Math.floor(Math.log10(Math.abs(x))) - n + 1, sg = Math.sign(x); return sg * Number(Math.round(Number(Math.abs(x) + 'e' + (-p))) + 'e' + p); };
  const gens = [
    () => { const dp = M.pick([1, 2]), x = M.round(M.ri(100, 99999) / 1000, 3); const r = M.round(x, dp);
      return M.q({ text: `Round ${x} to ${dp} decimal place${dp > 1 ? 's' : ''}.`, ans: r, ph: '3.14', hint: `Look at the digit in decimal place ${dp + 1}. 5 or more → round up.`,
        wrong: [[Math.trunc(x * 10 ** dp) / 10 ** dp === r ? -999 : Math.trunc(x * 10 ** dp) / 10 ** dp, 'You chopped the digits off. Check the next digit: 5 or more means round UP.']],
        steps: [`Next digit after place ${dp}: ${String(x.toFixed(3)).split('.')[1][dp]}`, `${x} ≈ ${r}`] }); },
    () => { const n = M.pick([1, 2, 3]), x = M.pick([M.ri(1000, 99999), M.round(M.ri(100, 9999) / 100, 2), M.round(M.ri(1, 999) / 10000, 4)]); const r = sf(x, n); if (r === x) return gens[1]();
      return M.q({ text: `Round ${x} to ${n} significant figure${n > 1 ? 's' : ''}.`, ans: r, ph: '4000', hint: 'Count from the first NON-ZERO digit. Keep the size of the number the same (use zeros as place holders).',
        wrong: [[Number(String(r).replace(/0+$/, '').replace(/\.$/, '')) !== r && x >= 10 ? Number(String(r).replace(/0+$/, '')) : -999, 'Keep the number the same size! Fill the empty places with zeros.']],
        steps: [`Start counting at the first non-zero digit.`, `Look at the next digit to decide up or down.`, `${x} ≈ ${r} (${n} s.f.)`] }); },
    () => { const a = M.ri(11, 99) + M.pick([0.2, 0.4, 0.6, 0.8]), b = M.ri(2, 9) + M.pick([0.1, 0.3, 0.7, 0.9]); const A = sf(a, 1), B = sf(b, 1);
      return M.q({ text: `Estimate ${M.fmt(a)} × ${M.fmt(b)} by rounding each number to 1 significant figure.`, ans: M.round(A * B), ph: '400', hint: `${M.fmt(a)} ≈ ${A}, ${M.fmt(b)} ≈ ${B}.`,
        wrong: [[M.round(a * b, 2), 'That is the exact answer. An estimate rounds first, so the sum is easy in your head.']],
        steps: [`${M.fmt(a)} ≈ ${A}`, `${M.fmt(b)} ≈ ${B}`, `${A} × ${B} = ${M.round(A * B)}`] }); },
    () => { const c = M.ri(2, 9) * 10 ** M.ri(1, 2) + M.ri(1, 4) * 10 ** 0, u = M.ri(41, 59) / 10;
      const A = sf(c, 1), B = sf(u, 1); if ((A * 10) % B) return gens[3]();
      return M.q({ text: `Estimate ${c} ÷ ${u} by rounding each number to 1 significant figure.`, ans: M.round(A / B), ph: '50', hint: `${c} ≈ ${A}, ${u} ≈ ${B}.`, steps: [`${c} ≈ ${A}`, `${u} ≈ ${B}`, `${A} ÷ ${B} = ${M.round(A / B)}`] }); },
    () => { const x = M.round(M.ri(1000, 9999) / 100, 2), r = Math.round(x);
      return M.q({ text: `Round ${x} to the nearest whole number.`, ans: r, ph: '12', hint: 'Look at the tenths digit.', wrong: [[Math.trunc(x) === r ? -999 : Math.trunc(x), 'The tenths digit is 5 or more, so round up.']], steps: [`Tenths digit: ${String(x.toFixed(2)).split('.')[1][0]}`, `${x} ≈ ${r}`] }); }
  ];
  TOPICS.push({ id: 'rounding2', title: 'Rounding & estimating', emoji: '🎯', blurb: 'Decimal places, significant figures, estimating answers.', gens,
    learn: [
      { h: 'Decimal places', html: `<p>Count digits after the decimal point. Look at the <b>next</b> digit: 5 or more rounds up.</p><div class="ex">3.<b>14</b>7 → 2 d.p. → next digit 7 → <b>3.15</b></div>` },
      { h: 'Significant figures', html: `<p>Start counting at the <b>first non-zero</b> digit.</p><div class="ex">4<b>8</b>62 → 2 s.f. → <b>4900</b> (keep the zeros!)<br>0.00<b>3</b>71 → 1 s.f. → <b>0.004</b></div><p class="tip">⚠️ 4862 to 2 s.f. is 4900, not 49. Keep the number the same size.</p>` },
      { h: 'Estimating', html: `<p>Round every number to 1 significant figure, then work it out in your head.</p><div class="ex">38.7 × 6.2 ≈ 40 × 6 = <b>240</b></div><p>Use estimates to check your answers are sensible.</p>` }
    ] });
})();
