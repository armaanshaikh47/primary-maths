(() => {
  // Short-division steps for n ÷ d
  function shortSteps(n, d) {
    const digits = String(n).split('').map(Number); let carry = 0, q = '', st = [];
    digits.forEach((dg, i) => {
      const cur = carry * 10 + dg, t = Math.floor(cur / d); carry = cur % d;
      if (q || t || i === digits.length - 1) q += t;
      st.push(`${cur} ÷ ${d} = ${t}${carry ? ` remainder ${carry}` : ''}${carry && i < digits.length - 1 ? ` → carry the ${carry} to the next digit, making ${carry * 10 + digits[i + 1]}` : ''}.`);
    });
    return st;
  }
  const gens = [
    () => { const d = M.ri(3, 9), qq = M.ri(21, 160), r = M.ri(1, d - 1), n = qq * d + r;
      return M.q({ text: `Work out ${n} ÷ ${d}. Give the remainder.`, type: 'rem', ans: [qq, r], div: d, ph: '13 r 2',
        hint: `Start from the left: how many ${d}s go into the first digit (or first two digits)?`,
        steps: [...shortSteps(n, d), `So ${n} ÷ ${d} = ${qq} r ${r}.`, `Check: ${qq} × ${d} + ${r} = ${n} ✔`] }); },
    () => { const d = M.ri(3, 9); let qq; do { qq = M.ri(101, 999); } while (!String(qq).includes('0')); const n = qq * d;
      const noZero = +String(qq).replace(/0/g, '');
      return M.q({ text: `Work out ${n} ÷ ${d}.`, ans: qq, ph: '504',
        hint: `When ${d} doesn't go into a digit, write 0 in the answer. Don't skip it!`,
        wrong: [[noZero, `You missed a 0 in your answer. When ${d} does not go into a number, you must write a 0 as a placeholder, otherwise the other digits move to the wrong place value.`]],
        steps: [...shortSteps(n, d), `Answer: ${qq}.`] }); },
    () => { const p = M.pick([10, 100, 1000]), n = M.pick([M.ri(2, 99), M.ri(100, 9999)]), a = n / p, z = Math.log10(p);
      return M.q({ text: `Work out ${n} ÷ ${p}.`, ans: a, ph: '4.56',
        hint: `Dividing by ${p} moves every digit ${z} place${z > 1 ? 's' : ''} to the right (the number gets smaller).`,
        wrong: [[n * p, `You multiplied instead of dividing. Dividing by ${p} makes the number smaller.`], ...[1, 2, 3, 4].filter(k => k !== z).map(k => [n / 10 ** k, `You moved the digits ${k} place${k > 1 ? 's' : ''}. ${p} has ${z} zero${z > 1 ? 's' : ''}, so move the digits exactly ${z} place${z > 1 ? 's' : ''} to the right.`])],
        steps: [`${p} has ${z} zero${z > 1 ? 's' : ''}.`, `Move every digit of ${n} ${z} place${z > 1 ? 's' : ''} to the right (smaller).`, `${n} ÷ ${p} = ${M.fmt(a)}.`] }); },
    () => { const d = M.pick([6, 7, 8, 9, 12, 15]), qq = M.ri(3, 9), r = M.ri(1, d - 1), n = qq * d + r, nm = M.name();
      const ctx = M.pick([[`children are going on a trip. Each minibus holds ${d} children`, 'minibuses are needed'], [`eggs need packing. Each box holds ${d} eggs`, 'boxes are needed to pack all of them']]);
      return M.q({ text: `${n} ${ctx[0]}. How many ${ctx[1]}?`, ans: qq + 1, ph: '6',
        hint: 'Divide, then think: what happens to the ones left over?',
        wrong: [[qq, `${n} ÷ ${d} = ${qq} r ${r}. But those ${r} left over still need somewhere to go, so you need one more! Round UP here.`], [n / d, 'You can\'t have part of a bus or box. Think about what the remainder means in real life.']],
        steps: [`${n} ÷ ${d} = ${qq} remainder ${r}.`, `${qq} are full, but ${r} are left over and still need one more.`, `So the answer is ${qq} + 1 = ${qq + 1}.`] }); },
    () => { const d = M.ri(12, 25), qq = M.ri(11, 45), n = qq * d, t = Math.floor(qq / 10) * 10;
      return M.q({ text: `Work out ${n} ÷ ${d}.`, ans: qq, ph: '23',
        hint: `Try chunking: take away ${d} × 10 = ${d * 10} as many times as you can first.`,
        steps: [`Take away ${t} lots of ${d}: ${t} × ${d} = ${t * d}. ${n} − ${t * d} = ${n - t * d}.`, ...(n - t * d ? [`How many ${d}s in ${n - t * d}? ${(n - t * d) / d} × ${d} = ${n - t * d}.`] : ['Nothing is left, so you are done.']), `Add the chunks: ${t} + ${(n - t * d) / d} = ${qq}.`, `Check: ${qq} × ${d} = ${n} ✔`] }); }
  ];
  TOPICS.push({ id: 'division', title: 'Division', emoji: '➗', blurb: 'Short division, remainders, dividing by 10/100 and word problems.', gens,
    learn: [
      { h: 'What division means', html: `<p>Division means <b>sharing equally</b> or <b>finding how many groups</b>.</p><div class="ex">12 ÷ 3 = 4 means "12 shared into 3 equal groups gives 4 in each group".</div>${M.bar([{ n: 3, color: '#ffd27f' }], '4')}<p class="tip">Division is the opposite of multiplication: 4 × 3 = 12, so 12 ÷ 3 = 4. Knowing your times tables makes division much easier.</p>` },
      { h: 'Short division (the "bus stop")', html: `<p>Work <b>from left to right</b>, one digit at a time. If it doesn't divide exactly, <b>carry the remainder</b> to the next digit.</p><div class="ex"><b>Example: 744 ÷ 6</b><ol class="steps"><li>7 ÷ 6 = 1 remainder 1 → write 1, carry 1 (next digit becomes 14)</li><li>14 ÷ 6 = 2 remainder 2 → write 2, carry 2 (next becomes 24)</li><li>24 ÷ 6 = 4 → write 4</li></ol>Answer: <b>124</b></div><p class="tip">⚠️ Common mistake: if the divisor doesn't go in, write <b>0</b>. 618 ÷ 6 = 103, not 13!</p>` },
      { h: 'Remainders', html: `<p>Sometimes there's some left over. That's the <b>remainder</b>. It must always be <b>smaller</b> than the number you are dividing by.</p><div class="ex">17 ÷ 5 = 3 r 2 because 3 × 5 = 15, and 2 left over.</div><p>In word problems, think about what the remainder means:</p><ul><li>23 people, 4 per car → 5 r 3 → you need <b>6 cars</b> (round up).</li><li>23 sweets, 4 per bag → you can fill <b>5 bags</b> (round down).</li></ul>` },
      { h: 'Dividing by 10, 100, 1000', html: `<p>Move every digit to the <b>right</b>: 1 place for 10, 2 places for 100, 3 places for 1000.</p><table class="pv"><tr><th>H</th><th>T</th><th>O</th><th>.</th><th>t</th><th>h</th></tr><tr><td>3</td><td>4</td><td>5</td><td>.</td><td></td><td></td></tr><tr><td></td><td></td><td>3</td><td>.</td><td>4</td><td>5</td></tr></table><p>345 ÷ 100 = <b>3.45</b></p>` },
      { h: 'Dividing by a 2-digit number: chunking', html: `<p>Take away big "chunks" of the divisor you know easily (like ×10).</p><div class="ex"><b>Example: 391 ÷ 17</b><ol class="steps"><li>20 × 17 = 340. 391 − 340 = 51</li><li>3 × 17 = 51. 51 − 51 = 0</li><li>20 + 3 = <b>23</b></li></ol></div>` }
    ] });
})();
