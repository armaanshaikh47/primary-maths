// Extra animated pictures for the Grade 6 weak topics (division, decimals, fractions, ratio)
(() => {
  const T = id => TOPICS.find(t => t.id === id);
  const add = (id, at, sec) => { const t = T(id); if (t) t.learn.splice(at, 0, sec); };
  // Sharing 12 sweets into 3 plates: counters drop into each plate in turn
  const share = (n, g) => { const per = n / g, W = g * 110; let s = `<svg viewBox="0 0 ${W + 20} 140" style="max-width:${W + 20}px" role="img" aria-label="${n} shared into ${g} groups">`;
    for (let j = 0; j < g; j++) s += `<ellipse cx="${65 + j * 110}" cy="110" rx="48" ry="16" fill="#f1e8ff" stroke="#334"/>`;
    for (let i = 0; i < n; i++) { const j = i % g, k = Math.floor(i / g); s += `<circle class="drop" style="animation-delay:${i * .15}s" cx="${35 + j * 110 + (k % 4) * 20}" cy="${100 - Math.floor(k / 4) * 20}" r="8" fill="${['#ff9ecf', '#7fb0ff', '#ffd27f', '#7ad7a0'][j % 4]}" stroke="#334"/>`; }
    return s + `<text x="${(W + 20) / 2}" y="20" font-size="14" text-anchor="middle">${n} ÷ ${g} = ${per} each</text></svg>`; };
  // Decimal number line zoom: 2 → 3 in tenths, then zoom 2.3 → 2.4 in hundredths
  const zoom = `<svg viewBox="0 0 440 170" style="max-width:440px" role="img" aria-label="number line zooming in from tenths to hundredths">
    <line x1="20" y1="40" x2="420" y2="40" stroke="#334" stroke-width="2"/>${Array.from({ length: 11 }, (_, i) => `<line x1="${20 + i * 40}" y1="${i % 10 ? 34 : 28}" x2="${20 + i * 40}" y2="${i % 10 ? 46 : 52}" stroke="#334"/><text x="${20 + i * 40}" y="66" font-size="11" text-anchor="middle">${(2 + i / 10).toFixed(1)}</text>`).join('')}
    <rect x="135" y="26" width="50" height="28" fill="none" stroke="#d96ca8" stroke-width="2.5" rx="4"/>
    <path class="hop-path" d="M140 54 L20 110 M180 54 L420 110" stroke="#d96ca8" stroke-dasharray="4 4" fill="none"/>
    <g class="zoom"><line x1="20" y1="130" x2="420" y2="130" stroke="#334" stroke-width="2"/>${Array.from({ length: 11 }, (_, i) => `<line x1="${20 + i * 40}" y1="124" x2="${20 + i * 40}" y2="136" stroke="#334"/><text x="${20 + i * 40}" y="156" font-size="11" text-anchor="middle">${(2.3 + i / 100).toFixed(2)}</text>`).join('')}<circle cx="${20 + 7 * 40}" cy="130" r="7" fill="#7a52d1"/><text x="${20 + 7 * 40}" y="116" font-size="13" text-anchor="middle" font-weight="700" fill="#7a52d1">2.37</text></g></svg>`;
  // Equivalent fractions: 1/2 = 2/4 = 4/8 bars appear one after another
  const eq = `<svg viewBox="0 0 340 150" style="max-width:340px" role="img" aria-label="one half equals two quarters equals four eighths">${[[2, '#ff9ecf'], [4, '#c9a7ff'], [8, '#7ad7c9']].map(([d, c], r) => Array.from({ length: d }, (_, i) => `<rect class="grow" style="animation-delay:${r * .6}s" x="${20 + i * 240 / d}" y="${10 + r * 46}" width="${240 / d}" height="36" fill="${i < d / 2 ? c : '#fff'}" stroke="#334"/>`).join('') + `<text x="275" y="${34 + r * 46}" font-size="16" font-weight="700">${d / 2}/${d}</text>`).join('')}</svg>`;
  // Ratio table: 2 : 3 scaled ×1, ×2, ×3 as growing bar pairs
  const rt = `<svg viewBox="0 0 360 150" style="max-width:360px" role="img" aria-label="ratio 2 to 3 scaled up">${[1, 2, 3].map((k, r) => Array.from({ length: 5 * k }, (_, i) => `<rect class="grow" style="animation-delay:${r * .5}s" x="${20 + i * 18}" y="${10 + r * 46}" width="16" height="30" rx="3" fill="${i < 2 * k ? '#ff9ecf' : '#7fb0ff'}"/>`).join('') + `<text x="${30 + 5 * k * 18}" y="${31 + r * 46}" font-size="14" font-weight="700">${2 * k} : ${3 * k}</text>`).join('')}</svg>`;
  add('division', 1, { h: 'See it: sharing', html: `<p>Watch 12 sweets shared fairly onto 3 plates, one at a time.</p>${share(12, 3)}<p>Each plate gets <b>4</b>. Division is fair sharing.</p>` });
  add('decimals', 1, { h: 'See it: zooming in', html: `<p>Between 2.3 and 2.4 there are 10 hundredths. Zoom in on the number line!</p>${zoom}<p>2.37 is 7 hundredths past 2.3.</p>` });
  add('fractions', 2, { h: 'See it: equivalent fractions', html: `<p>Cut the same bar into more pieces. The shaded amount stays the same.</p>${eq}<div class="ex">${M.fr(1, 2)} = ${M.fr(2, 4)} = ${M.fr(4, 8)}</div>` });
  add('ratio', 1, { h: 'See it: scaling a ratio', html: `<p>For every 2 pink there are 3 blue. Add another group each time.</p>${rt}<div class="ex">2 : 3 = 4 : 6 = 6 : 9 (multiply both sides)</div>` });
})();
