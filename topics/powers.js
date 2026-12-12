(() => {
  const sup = n => String(n).replace(/\d/g, d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]);
  const sqSVG = n => { const s = Math.min(18, 180 / n); let r = `<svg viewBox="0 0 ${n * s + 4} ${n * s + 4}" style="max-width:${n * s + 4}px" role="img" aria-label="${n} by ${n} square">`; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) r += `<rect class="grow" x="${2 + j * s}" y="${2 + i * s}" width="${s - 2}" height="${s - 2}" rx="2" fill="${(i + j) % 2 ? '#c9a7ff' : '#ffb3d9'}"/>`; return r + '</svg>'; };
  const gens = [
    () => { const n = M.ri(2, 15); return M.q({ text: `Work out ${n}²`, ans: n * n, ph: '49', hint: `${n}² means ${n} × ${n}.`, wrong: [[n * 2, `${n}² is not ${n} × 2. The little 2 means multiply ${n} by itself.`]], steps: [`${n}² = ${n} × ${n} = ${n * n}`] }); },
    () => { const n = M.ri(1, 10); return M.q({ text: `Work out ${n}³`, ans: n ** 3, ph: '27', hint: `${n}³ means ${n} × ${n} × ${n}.`, wrong: [[n * 3, `${n}³ is not ${n} × 3. It means ${n} × ${n} × ${n}.`], [n * n, `That is ${n}². Cubed needs one more × ${n}.`]], steps: [`${n} × ${n} = ${n * n}`, `${n * n} × ${n} = ${n ** 3}`] }); },
    () => { const n = M.ri(2, 15); return M.q({ text: `Work out √${n * n}`, ans: n, ph: '8', hint: `Which number times itself makes ${n * n}?`, wrong: [[n * n / 2, `Square root is not halving. Find the number that multiplies by ITSELF to make ${n * n}.`]], steps: [`${n} × ${n} = ${n * n}`, `So √${n * n} = ${n}`] }); },
    () => { const n = M.ri(1, 6); return M.q({ text: `Work out ∛${n ** 3}`, ans: n, ph: '3', hint: `Which number × itself × itself makes ${n ** 3}?`, wrong: [[n ** 3 / 3, 'Cube root is not dividing by 3. Find the number that is used 3 times in a multiplication.']], steps: [`${n} × ${n} × ${n} = ${n ** 3}`, `So ∛${n ** 3} = ${n}`] }); },
    () => { const b = M.ri(2, 5), e = M.ri(2, b === 2 ? 6 : 4); return M.q({ text: `Write ${Array(e).fill(b).join(' × ')} using index (power) notation, then work it out. Type just the value.`, ans: b ** e, ph: '81', hint: `There are ${e} lots of ${b} multiplied, so it's ${b}${sup(e)}.`, wrong: [[b * e, `That is ${b} × ${e}. Powers mean repeated MULTIPLYING: ${b}${sup(e)}.`]], steps: [`${b}${sup(e)}`, `= ${b ** e}`] }); },
    () => { const a = M.ri(2, 6), b = M.ri(2, 5), c = M.ri(2, 9), op = M.pick(['+', '−']); const r = op === '+' ? c + a * a * b : a * a * b - c; if (r < 0) return gens[5]();
      return M.q({ text: op === '+' ? `Work out ${c} + ${b} × ${a}²` : `Work out ${b} × ${a}² − ${c}`, ans: r, ph: '20', hint: 'BIDMAS: Indices (powers) come before × and +/−.',
        wrong: [[op === '+' ? (c + b * a) ** 2 : (b * a) ** 2 - c, `Do the power on ${a} only, before multiplying.`], [op === '+' ? (c + b) * a * a : null, 'Multiply before you add.']],
        steps: [`${a}² = ${a * a}`, `${b} × ${a * a} = ${a * a * b}`, op === '+' ? `${c} + ${a * a * b} = ${r}` : `${a * a * b} − ${c} = ${r}`] }); },
    () => { const n = M.ri(10, 120); const lo = Math.floor(Math.sqrt(n)); if (lo * lo === n) return gens[6]();
      return M.q({ text: `√${n} lies between which two whole numbers? Type the smaller one.`, ans: lo, ph: '7', hint: `Find square numbers either side of ${n}.`, wrong: [[lo + 1, `${lo + 1}² = ${(lo + 1) ** 2}, which is bigger than ${n}. That's the larger number.`]], steps: [`${lo}² = ${lo * lo} and ${lo + 1}² = ${(lo + 1) ** 2}`, `${lo * lo} < ${n} < ${(lo + 1) ** 2}`, `So √${n} is between ${lo} and ${lo + 1}.`] }); }
  ];
  TOPICS.push({ id: 'powers', title: 'Powers & roots', emoji: '🧱', blurb: 'Squares, cubes, square and cube roots, index notation, BIDMAS with powers.', gens,
    learn: [
      { h: 'Square numbers', html: `<p>A square number makes a square shape. 4² = 4 × 4 = 16.</p>${sqSVG(4)}<div class="ex">1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144, 169, 196, 225</div>` },
      { h: 'Cube numbers', html: `<p>2³ = 2 × 2 × 2 = 8, like a cube made of 8 small cubes.</p>${M.cuboid(2, 2, 2)}<div class="ex">1, 8, 27, 64, 125, 216, 343, 512, 729, 1000</div>` },
      { h: 'Roots undo powers', html: `<p>√ (square root) undoes squaring. ∛ (cube root) undoes cubing.</p><div class="ex">7² = 49 so √49 = <b>7</b><br>4³ = 64 so ∛64 = <b>4</b></div><p class="tip">⚠️ √ is not ÷ 2, and 5² is not 5 × 2.</p>` },
      { h: 'Index notation', html: `<p>3 × 3 × 3 × 3 = 3⁴. The 3 is the <b>base</b>, the 4 is the <b>index</b> (power).</p>` },
      { h: 'Powers in BIDMAS', html: `<p>Indices come straight after Brackets.</p><div class="ex">2 + 3 × 4² = 2 + 3 × 16 = 2 + 48 = <b>50</b></div>` }
    ] });
})();
