(() => {
  const ones = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'], tens = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
  const w99 = n => n < 20 ? ones[n] : tens[Math.floor(n / 10)] + (n % 10 ? '-' + ones[n % 10] : '');
  const w999 = n => { const h = Math.floor(n / 100), r = n % 100; return (h ? ones[h] + ' hundred' + (r ? ' and ' : '') : '') + (r ? w99(r) : ''); };
  const words = n => { const th = Math.floor(n / 1000), r = n % 1000; return (th ? w999(th) + ' thousand' + (r ? (r < 100 ? ' and ' : ' ') : '') : '') + (r ? w999(r) : ''); };
  const intl = n => n.toLocaleString('en-GB'), indian = n => n.toLocaleString('en-IN');
  const roman = n => [[1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']].reduce((s, [v, r]) => { while (n >= v) { s += r; n -= v; } return s; }, '');
  const naiveRoman = s => s.split('').reduce((t, c) => t + { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 }[c], 0);
  const names = ['ones', 'tens', 'hundreds', 'thousands', 'ten thousands', 'hundred thousands (lakhs)', 'millions (ten lakhs)'];
  const gens = [
    () => { const n = M.ri(100000, 9999999), s = String(n), pos = M.ri(1, Math.min(6, s.length - 1)), d = +s[s.length - 1 - pos]; if (!d || s.split('').filter(x => +x === d).length > 1) return gens[0]();
      const fmt = M.pick([intl, indian]), ans = d * 10 ** pos;
      return M.q({ text: `What is the value of the digit ${d} in ${fmt(n)}?`, ans, ph: '70000', hint: 'Count the places from the right: ones, tens, hundreds, thousands…',
        wrong: [[d, `The digit is ${d}, but its VALUE depends on where it sits. It's in the ${names[pos]} place.`], [d * 10 ** (pos + 1), 'One place too far left. Count again from the ones.'], [d * 10 ** (pos - 1), 'One place too far right. Count again from the ones.']],
        steps: [`${d} is in the ${names[pos]} place.`, `Value = ${d} × ${(10 ** pos).toLocaleString('en-GB')} = ${ans.toLocaleString('en-GB')}.`] }); },
    () => { const th = M.ri(11, 99), h = M.pick([0, 0, M.ri(1, 9)]), r = M.pick([0, M.ri(1, 9), M.ri(10, 99)]), n = th * 1000 + h * 100 + r;
      const squashed = +(String(th) + (h ? h : '') + (r || ''));
      return M.q({ text: `Write in digits: <i>${words(n)}</i>`, ans: n, ph: '45006', hint: `Write the thousands first (${th}), then make sure there are exactly 3 digits after them (use 0s as placeholders).`,
        wrong: [[squashed, `Missing zeros! After "${w99(th)} thousand" there must be exactly 3 more digits. Use 0 for any empty places.`]],
        steps: [`Thousands: ${th}.`, `Then hundreds, tens, ones: ${String(h * 100 + r).padStart(3, '0')}.`, `So the number is ${n}.`] }); },
    () => { const to = M.pick([10, 100, 1000, 10000]), n = M.ri(1000, 99999), ans = Math.round(n / to) * to, dn = Math.floor(n / to) * to, up = dn + to;
      return M.q({ text: `Round ${intl(n)} to the nearest ${intl(to)}.`, ans, ph: '45000', hint: `Is ${intl(n)} closer to ${intl(dn)} or ${intl(up)}? Look at the digit just to the right of the ${intl(to)}s.`,
        wrong: [[ans === up ? dn : up, `Look at the next digit to the right: ${String(n % to).padStart(String(to).length - 1, '0')[0]}. 5 or more rounds UP, 4 or less rounds DOWN.`]],
        steps: [`${intl(n)} is between ${intl(dn)} and ${intl(up)}.`, `The deciding digit is ${String(n % to).padStart(String(to).length - 1, '0')[0]}.`, `So it rounds to ${intl(ans)}.`] }); },
    () => { const ds = M.pick([[3, 0, 7, 5], [6, 4, 0, 9], [2, 8, 1, 0], [5, 5, 0, 3]]); const perm = () => [...ds].sort(() => Math.random() - .5).join(''); const set = new Set(); while (set.size < 3) { const p = perm(); if (p[0] !== '0') set.add(+p); }
      const c = [...set].map(String), big = String(Math.max(...set));
      return M.q({ text: 'Which number is the biggest?', type: 'choice', choices: c, ans: big, hint: 'Compare the thousands digits first. If they match, compare the hundreds.',
        wrong: c.filter(x => x !== big).map(x => [x, `Compare from the LEFT (biggest place) first: ${big} has more in the highest place that differs.`]), steps: [`Compare thousands, then hundreds, then tens.`, `${big} is the biggest.`] }); },
    () => { const n = M.pick([M.ri(4, 99), M.ri(4, 99), M.pick([1990, 2024, 1666, 444, 949, 1888])]), r = roman(n);
      return M.q({ text: `What number is the Roman numeral <b>${r}</b>?`, ans: n, ph: '44', hint: 'I=1, V=5, X=10, L=50, C=100, D=500, M=1000. A smaller letter BEFORE a bigger one means subtract.',
        wrong: [[naiveRoman(r) !== n ? naiveRoman(r) : -1, 'When a smaller numeral comes before a bigger one (like IV or XC), you subtract it, not add it.']],
        steps: [`Split it up: ${r.match(/CM|CD|XC|XL|IX|IV|M|D|C|L|X|V|I/g).join(' + ')}.`, `= ${r.match(/CM|CD|XC|XL|IX|IV|M|D|C|L|X|V|I/g).map(x => roman.inv[x]).join(' + ')} = ${n}.`] }); },
    () => { const f = M.pick([['How many thousands make 1 lakh?', 100], ['How many lakhs make 1 million?', 10], ['How many lakhs make 1 crore?', 100], ['1 crore = how many millions?', 10], ['How many zeros are in 1 lakh (1,00,000)?', 5], ['How many zeros are in 1 million?', 6], ['How many zeros are in 1 crore?', 7]]);
      return M.q({ text: f[0], ans: f[1], ph: '10', hint: '1 lakh = 1,00,000 = 100 thousand. 1 million = 10,00,000 = 10 lakh. 1 crore = 1,00,00,000 = 10 million.',
        steps: ['1 lakh = 100,000 (5 zeros).', '1 million = 1,000,000 = 10 lakh (6 zeros).', '1 crore = 10,000,000 = 100 lakh = 10 million (7 zeros).', `Answer: ${f[1]}.`] }); }
  ];
  roman.inv = { M: 1000, CM: 900, D: 500, CD: 400, C: 100, XC: 90, L: 50, XL: 40, X: 10, IX: 9, V: 5, IV: 4, I: 1 };
  TOPICS.push({ id: 'placevalue', title: 'Place Value & Rounding', emoji: '🏠', blurb: 'Big numbers (millions and lakhs/crores), rounding, ordering and Roman numerals.', gens,
    learn: [
      { h: 'Every digit has a place', html: `<table class="pv"><tr><th>M</th><th>HTh</th><th>TTh</th><th>Th</th><th>H</th><th>T</th><th>O</th></tr><tr><td>4</td><td>7</td><td>3</td><td>5</td><td>1</td><td>2</td><td>6</td></tr></table><p>In 4,735,126 the 7 is in the hundred-thousands place, so its <b>value</b> is <b>700,000</b>.</p>` },
      { h: 'Indian and international commas', html: `<p>The same number can be written two ways:</p><div class="ex">International: <b>4,735,126</b> → 4 million, 735 thousand, 126<br>Indian: <b>47,35,126</b> → 47 lakh, 35 thousand, 126</div><table class="pv"><tr><th>Indian</th><th>International</th></tr><tr><td>1 lakh = 1,00,000</td><td>100 thousand</td></tr><tr><td>10 lakh</td><td>1 million</td></tr><tr><td>1 crore = 1,00,00,000</td><td>10 million</td></tr></table>` },
      { h: 'Zeros as placeholders', html: `<p>"Forty-five thousand and six" → 45 thousand, then 3 more digits: <b>45 006</b>, not 4506.</p><p class="tip">⚠️ After "thousand" there must always be 3 digits.</p>` },
      { h: 'Rounding', html: `<p>Find the two numbers it's between, then look at the <b>next digit to the right</b>: 5 or more → round up, 4 or less → round down.</p><div class="ex">Round 34,682 to the nearest 1000 → between 34,000 and 35,000. Next digit is 6 → <b>35,000</b></div>` },
      { h: 'Roman numerals', html: `<p>I = 1, V = 5, X = 10, L = 50, C = 100, D = 500, M = 1000</p><p>Normally add: XVI = 10 + 5 + 1 = 16. A smaller letter <b>before</b> a bigger one subtracts: IV = 4, IX = 9, XL = 40, XC = 90, CM = 900.</p><div class="ex">MCMXC = 1000 + 900 + 90 = <b>1990</b></div>` }
    ] });
})();
