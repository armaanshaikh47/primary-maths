// Shared helpers for building questions and checking answers.
const M = {
  ri: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),
  pick: arr => arr[Math.floor(Math.random() * arr.length)],
  gcd: (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; },
  lcm: (a, b) => a / M.gcd(a, b) * b,
  round: (x, dp = 6) => { const s = Math.sign(x) || 1, a = Math.abs(x); if (/e/.test(String(a))) return Math.round(x * 10 ** dp) / 10 ** dp; return s * Number(Math.round(Number(a + 'e' + dp)) + 'e-' + dp); },
  fmt: x => String(M.round(x)),
  // Visual fraction a/b as HTML
  fr: (n, d) => `<span class="frac"><span>${n}</span><span>${d}</span></span>`,
  mixed: (w, n, d) => (w ? w + ' ' : '') + M.fr(n, d),
  simp: (n, d) => { const g = M.gcd(n, d); return [n / g, d / g]; },
  frText: (n, d) => { [n, d] = M.simp(n, d); return d === 1 ? String(n) : `${n}/${d}`; },
  mixedText: (n, d) => { [n, d] = M.simp(n, d); if (d === 1) return String(n); const w = Math.floor(n / d); return w ? `${w} ${n % d}/${d}` : `${n}/${d}`; },
  money: () => M.pick([['£', 'pounds'], ['₹', 'rupees']]),
  name: () => M.pick(['Aarav', 'Maya', 'Leo', 'Priya', 'Zara', 'Kabir', 'Ella', 'Rohan', 'Amira', 'Sam', 'Isha', 'Noah']),
  // Parse what the child typed. Returns {kind, value, n, d, a, b, q, r, raw}
  parse(s) {
    let raw = String(s).trim().replace(/\s+/g, ' ').replace(/,/g, '').replace(/[−–—]/g, '-').replace(/[÷⁄]/g, '/').replace(/\.$/, '')
      .replace(/^[a-z]\s*=\s*/i, '').replace(/^(-?)\s*(?:£|₹|\$|rs\.?)\s*/i, '$1').replace(/^(?:about|approx\.?|≈)\s*/i, '');
    // drop units or words typed after the number (cm², °, km/h, litres, hours, %, people…), but keep remainders like "13 r 2"
    if (!/^\d+ ?(?:r|rem|remainder) ?\d+$/i.test(raw)) raw = raw.replace(/(\d)\s*(?:[a-z°²³%£₹$\/'"]+\.?\s*)+$/i, '$1');
    raw = raw.replace(/\s*\/\s*/g, '/').replace(/\s*:\s*/g, ':');
    let m;
    if ((m = raw.match(/^(\d+) ?(?:r|rem|remainder) ?(\d+)$/i))) return { kind: 'rem', q: +m[1], r: +m[2], value: NaN, raw };
    if ((m = raw.match(/^(\d+(?:\.\d+)?) ?: ?(\d+(?:\.\d+)?)$/))) return { kind: 'ratio', a: +m[1], b: +m[2], raw };
    if ((m = raw.match(/^(-?\d+) (\d+)\/(\d+)$/))) { const w = +m[1], n = +m[2], d = +m[3]; return { kind: 'mixed', w, n: w * d + n, d, value: (w * d + n) / d, raw }; }
    if ((m = raw.match(/^(-?\d+)\/(\d+)$/))) { const n = +m[1], d = +m[2]; return { kind: 'frac', n, d, value: n / d, raw }; }
    if ((m = raw.replace(/^[£₹]/, '').match(/^-?(\d+\.?\d*|\.\d+)$/))) { const v = parseFloat(raw.replace(/^[£₹]/, '')); return { kind: 'num', value: v, raw }; }
    return { kind: 'bad', raw };
  },
  eq: (a, b) => Math.abs(a - b) < 1e-9,
  // Bar model: parts = [{n, label, color}], each part split into n boxes
  bar(parts, unitLabel) {
    const total = parts.reduce((s, p) => s + p.n, 0), W = 520, H = 46, w = W / total;
    let x = 0, out = `<svg viewBox="0 0 ${W + 120} ${parts.length > 1 ? H + 30 : H + 10}" role="img" aria-label="bar model">`;
    parts.forEach(p => {
      for (let i = 0; i < p.n; i++) { out += `<rect x="${x + 2}" y="4" width="${w - 4}" height="${H - 8}" rx="6" fill="${p.color}" stroke="#334" stroke-width="1"/>`; if (unitLabel) out += `<text x="${x + w / 2}" y="${H / 2 + 6}" text-anchor="middle" font-size="15">${unitLabel}</text>`; x += w; }
      if (p.label) out += `<text x="${x - (p.n * w) / 2}" y="${H + 20}" text-anchor="middle" font-size="15" font-weight="600">${p.label}</text>`;
    });
    return out + '</svg>';
  },
  // Fraction strip: d parts, n shaded
  strip(n, d, color = '#7fb0ff') {
    const W = 400, w = W / d; let s = `<svg viewBox="0 0 ${W + 4} 50" role="img" aria-label="${n} out of ${d} parts shaded">`;
    for (let i = 0; i < d; i++) s += `<rect x="${i * w + 2}" y="2" width="${w}" height="44" fill="${i < n ? color : '#fff'}" stroke="#334" stroke-width="2"/>`;
    return s + '</svg>';
  }
};
window.TOPICS = [];

// Build a question. spec: {text, hint, steps[], ans, type:'num'|'frac'|'mixed'|'rem'|'ratio'|'choice', choices, wrong:[[test,msg]], simplest, ph}
// Read a time like 6:30 pm, 6pm, 6.30 p.m., 18:30, 1830 → minutes after midnight
M.time = t => { const m = String(t).toLowerCase().replace(/\s+/g, '').replace(/\./g, ':').replace(/:(?=[ap])/, '').match(/^(\d{1,2})(?::?(\d{2}))?(am|pm|a:?m:?|p:?m:?)?$/); if (!m) return null;
  let h = +m[1]; const mi = +(m[2] || 0), ap = m[3] ? m[3][0] : ''; if (!m[2] && !ap) return null; if (h > 23 || mi > 59 || (ap && (h < 1 || h > 12))) return null;
  if (ap === 'p' && h < 12) h += 12; if (ap === 'a' && h === 12) h = 0; return { mins: h * 60 + mi, ampm: !!ap, h12: +m[1] <= 12 }; };
M.q = function (spec) {
  const s = Object.assign({ type: 'num', simplest: true, wrong: [] }, spec);
  s.check = function (input) {
    if (s.custom) return s.custom(String(input).trim());
    const p = M.parse(input), a = s.ans;
    if (s.type === 'text') {
      const norm = x => String(x).toLowerCase().replace(/[\s()]+/g, '').replace(/[−–]/g, '-').replace(/\./g, ':').replace(/^0(?=\d:)/, '');
      const v = norm(input); if (!v) return { bad: true, msg: 'Type an answer first.' };
      const tm = M.time(s.ans), ti = M.time(input);
      if (tm && ti) { if (tm.ampm && !ti.ampm && ti.h12 && (ti.mins + 720) % 1440 === tm.mins) return { ok: false, msg: 'Nearly! Add am or pm to show which half of the day.' };
        if (ti.mins !== tm.mins) return { ok: false, msg: 'Not quite. Try again, or tap 💡 Hint for help.' };
        if (tm.ampm && !ti.ampm) return { ok: false, msg: 'Right time! But this question wants 12-hour time with am or pm, like 6:30 pm.' };
        if (!tm.ampm && ti.ampm) return { ok: false, msg: 'Right time! But write it in 24-hour time, like 18:30 (no am or pm).' };
        return { ok: true }; }
      if ([s.ans, ...(s.accept || [])].map(norm).includes(v)) return { ok: true };
      const w = s.wrong.find(w => typeof w[0] === 'function' ? w[0](v) : norm(w[0]) === v);
      return { ok: false, msg: w ? w[1] : 'Not quite. Try again, or tap 💡 Hint for help.' };
    }
    if (s.type === 'choice') {
      const ok = String(input) === String(a);
      return { ok, msg: ok ? '' : (s.wrong.find(w => w[0] === String(input)) || [, 'Not quite.'])[1] };
    }
    if (p.kind === 'bad') return { bad: true, msg: `I couldn't read that. Try typing it like: ${s.ph || 'a number'}` };
    for (const [t, msg] of s.wrong) {
      const right = p.value !== undefined && M.eq(p.value, Array.isArray(a) ? a[0] / a[1] : a);
      const hit = !right && (typeof t === 'function' ? t(p) : (p.value !== undefined && M.eq(p.value, t)));
      if (hit) return { ok: false, msg };
    }
    if (s.type === 'rem') {
      if (p.kind === 'rem' && p.q === a[0] && p.r === a[1]) return { ok: true };
      if (a[1] === 0 && p.kind === 'num' && M.eq(p.value, a[0])) return { ok: true };
      if (p.kind === 'num' && M.eq(p.value, a[0] + a[1] / s.div)) return { ok: false, msg: 'That is the exact decimal answer, which is right in value! But this question wants a whole number and a remainder, like ' + a[0] + ' r ' + a[1] + '.' };
      if (p.kind === 'rem' && p.r >= s.div) return { ok: false, msg: `Your remainder (${p.r}) is bigger than or equal to ${s.div}. A remainder must always be smaller than the number you divide by, so ${s.div} could have gone in one more time.` };
      if (p.kind === 'rem' && Math.abs(p.q - a[0]) <= 2) return { ok: false, msg: 'Close! One of your division steps is slightly off. Check each digit and what you carried.' };
      if (p.kind !== 'rem') return { ok: false, msg: 'Remember to give the remainder too, like ' + 'a r b.' };
      return { ok: false, msg: 'Not quite. Try again, or tap 💡 Hint for help.' };
    }
    if (s.type === 'ratio') {
      if (p.kind !== 'ratio') return { ok: false, msg: 'Write your answer as a ratio with a colon, like 2:3.' };
      if (M.eq(p.a, a[0]) && M.eq(p.b, a[1])) return { ok: true };
      if (M.eq(p.a, a[1]) && M.eq(p.b, a[0])) return { ok: false, msg: 'Your numbers are the right way round? Order matters in a ratio. Keep the same order as the question.' };
      if (M.eq(p.a * a[1], p.b * a[0])) return { ok: false, msg: `That ratio is equivalent, so you are on the right track! But it can be simplified further. Divide both sides by ${M.gcd(p.a, p.b)}.` };
      return { ok: false, msg: 'Not quite. Try again, or tap 💡 Hint for help.' };
    }
    const want = Array.isArray(a) ? a[0] / a[1] : a;
    if (!M.eq(p.value, want)) return { ok: false, msg: 'Not quite. Try again, or tap 💡 Hint for help.' };
    if (s.type === 'num') return { ok: true };
    // fraction-type answers: right value, check form
    if (s.type === 'mixed' && p.kind === 'frac' && Math.abs(p.n) >= p.d) return { ok: false, msg: 'Right value! But the question asks for a mixed number (a whole number and a fraction), like 2 1/3.' };
    if (s.type === 'frac' && s.improper && p.kind === 'mixed') return { ok: false, msg: 'Right value! But the question asks for an improper fraction (top bigger than bottom), like 7/3.' };
    if (s.simplest && (p.kind === 'frac' || p.kind === 'mixed')) {
      const fn = p.kind === 'mixed' ? p.n - p.w * p.d : p.n, g = M.gcd(fn, p.d);
      if (g > 1) return { ok: false, msg: `Right value, well done! Now simplify it: both the top and bottom can be divided by ${g}.` };
    }
    return { ok: true };
  };
  return s;
};

// Rectangle / compound shape drawing with side labels
M.rect = (w, h, lw, lh, unit = 'cm') => { const sc = 200 / Math.max(w, h), W = w * sc, H = h * sc;
  return `<svg viewBox="0 0 ${W + 90} ${H + 50}" style="max-width:${W + 90}px" role="img" aria-label="rectangle ${w} by ${h}"><rect x="40" y="10" width="${W}" height="${H}" fill="#e8f6ff" stroke="#334" stroke-width="2"/><text x="${40 + W / 2}" y="${H + 32}" text-anchor="middle" font-size="15">${lw ?? w} ${unit}</text><text x="${W + 46}" y="${10 + H / 2}" font-size="15">${lh ?? h} ${unit}</text></svg>`; };
M.cuboid = (l, w, h) => { const s = Math.min(26, 200 / Math.max(l, h)), L = l * s, H = h * s, D = w * s * .6, x = 52;
  return `<svg viewBox="0 0 ${L + D + x + 70} ${H + D + 40}" style="max-width:${L + D + x + 70}px" role="img" aria-label="cuboid ${l} by ${w} by ${h} cm"><g stroke="#334" stroke-width="2"><polygon points="${x},${D + 10} ${x + D},10 ${x + D + L},10 ${x + L},${D + 10}" fill="#f1e8ff"/><polygon points="${x + L},${D + 10} ${x + D + L},10 ${x + D + L},${H + 10} ${x + L},${H + D + 10}" fill="#e2d4ff"/><rect x="${x}" y="${D + 10}" width="${L}" height="${H}" fill="#f8f3ff"/></g>
  <text x="${x + L / 2}" y="${H + D + 30}" text-anchor="middle" font-size="14">${l} cm</text><text x="${x + 6 + D + L}" y="${D / 2 + H + 6}" font-size="14">${w} cm</text><text x="${x - 6}" y="${D + 14 + H / 2}" font-size="14" text-anchor="end">${h} cm</text></svg>`; };

// Angle drawing: rays at the given degrees from a vertex, with labels at their arcs
M.angle = (rays, labels, cx = 150, cy = 120, r = 100) => { const P = d => [cx + r * Math.cos(d * Math.PI / 180), cy - r * Math.sin(d * Math.PI / 180)];
  let s = `<svg viewBox="0 0 300 ${cy + 30}" style="max-width:300px" role="img" aria-label="angle diagram">`;
  rays.forEach(d => { const [x, y] = P(d); s += `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="#334" stroke-width="2.5"/>`; });
  labels.forEach(([a, b, t]) => { const m = (a + b) / 2, rr = 26, ax = cx + 40 * Math.cos(m * Math.PI / 180), ay = cy - 40 * Math.sin(m * Math.PI / 180);
    const [x1, y1] = [cx + rr * Math.cos(a * Math.PI / 180), cy - rr * Math.sin(a * Math.PI / 180)], [x2, y2] = [cx + rr * Math.cos(b * Math.PI / 180), cy - rr * Math.sin(b * Math.PI / 180)];
    s += `<path d="M${x1} ${y1} A${rr} ${rr} 0 ${b - a > 180 ? 1 : 0} 0 ${x2} ${y2}" fill="none" stroke="#a066d9" stroke-width="2"/><text x="${ax}" y="${ay + 5}" text-anchor="middle" font-size="14" font-weight="700" fill="#5a2d91">${t}</text>`; });
  return s + `<circle cx="${cx}" cy="${cy}" r="3" fill="#334"/></svg>`; };
// Coordinate grid from lo..hi with labelled points [[x,y,label]]
M.grid = (pts, lo = 0, hi = 8, poly) => { const sc = 26, o = 30, n = hi - lo, X = v => o + (v - lo) * sc, Y = v => o + (hi - v) * sc;
  let s = `<svg viewBox="0 0 ${n * sc + 2 * o} ${n * sc + 2 * o}" style="max-width:${n * sc + 2 * o}px" role="img" aria-label="coordinate grid">`;
  for (let v = lo; v <= hi; v++) { s += `<line x1="${X(v)}" y1="${Y(lo)}" x2="${X(v)}" y2="${Y(hi)}" stroke="${v === 0 ? '#334' : '#d9ccf5'}" stroke-width="${v === 0 ? 2 : 1}"/><line x1="${X(lo)}" y1="${Y(v)}" x2="${X(hi)}" y2="${Y(v)}" stroke="${v === 0 ? '#334' : '#d9ccf5'}" stroke-width="${v === 0 ? 2 : 1}"/>`;
    s += `<text x="${X(v)}" y="${Y(Math.max(lo, 0)) + 16}" font-size="11" text-anchor="middle">${v}</text>`; if (v) s += `<text x="${X(Math.max(lo, 0)) - 8}" y="${Y(v) + 4}" font-size="11" text-anchor="end">${v}</text>`; }
  if (poly) s += `<polygon points="${poly.map(([x, y]) => X(x) + ',' + Y(y)).join(' ')}" fill="#c9a7ff55" stroke="#7a52d1" stroke-width="2"/>`;
  pts.forEach(([x, y, l]) => { s += `<circle cx="${X(x)}" cy="${Y(y)}" r="5" fill="#d96ca8"/><text x="${X(x) + 7}" y="${Y(y) - 7}" font-size="14" font-weight="700">${l}</text>`; });
  return s + '</svg>'; };

// Sticker badge: star-burst with the topic emoji
M.sticker = (emoji, got) => `<svg viewBox="0 0 100 100" width="90" height="90" aria-hidden="true"><defs><linearGradient id="sg${emoji.codePointAt(0)}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${got ? '#ffd6ec' : '#eee'}"/><stop offset="1" stop-color="${got ? '#d9c7ff' : '#ddd'}"/></linearGradient></defs>
  <polygon points="${Array.from({ length: 24 }, (_, i) => { const r = i % 2 ? 40 : 48, a = i * Math.PI / 12; return (50 + r * Math.cos(a)) + ',' + (50 + r * Math.sin(a)); }).join(' ')}" fill="url(#sg${emoji.codePointAt(0)})" stroke="${got ? '#b07ad9' : '#bbb'}" stroke-width="2"/>
  <circle cx="50" cy="50" r="30" fill="#fff" opacity=".85"/><text x="50" y="62" font-size="32" text-anchor="middle" ${got ? '' : 'opacity=".25" filter="grayscale(1)"'}>${got ? emoji : '🔒'}</text></svg>`;
// Animated number line with a hop from a to b
M.hop = (a, b, lo = Math.min(a, b, 0) - 1, hi = Math.max(a, b, 0) + 1) => { const W = 520, st = W / (hi - lo), X = v => 20 + (v - lo) * st;
  let s = `<svg viewBox="0 0 ${W + 40} 90" style="max-width:560px" role="img" aria-label="number line jump from ${a} to ${b}"><line x1="20" y1="60" x2="${W + 20}" y2="60" stroke="#334" stroke-width="2"/>`;
  for (let v = lo; v <= hi; v++) s += `<line x1="${X(v)}" y1="54" x2="${X(v)}" y2="66" stroke="#334"/>${(hi - lo) <= 24 || v % 2 === 0 ? `<text x="${X(v)}" y="82" font-size="12" text-anchor="middle" ${v === 0 ? 'font-weight="700"' : ''}>${v}</text>` : ''}`;
  const mid = (X(a) + X(b)) / 2, h = Math.min(50, Math.abs(X(b) - X(a)) / 2 + 10);
  return s + `<path class="hop-path" d="M${X(a)} 56 Q${mid} ${56 - h * 1.6} ${X(b)} 56" fill="none" stroke="#d96ca8" stroke-width="3" stroke-dasharray="6 5"/><circle cx="${X(a)}" cy="60" r="6" fill="#7a52d1"/><text x="${X(b)}" y="52" font-size="20" text-anchor="middle" class="hop-frog">🐸</text></svg>`; };
// Percentage bar: shows p% of a 100% bar (p may exceed 100)
M.pbar = (p, label) => { const W = 400, w = Math.min(p, 200) / 100 * W / 2 * 1; const full = W / 2;
  return `<svg viewBox="0 0 ${W + 20} 70" style="max-width:440px" role="img" aria-label="${p} percent bar"><rect x="10" y="10" width="${full}" height="28" fill="#fff" stroke="#334" stroke-width="2"/><rect class="grow" x="10" y="10" width="${w}" height="28" fill="${p > 100 ? '#ff9ecf' : '#7ad7c9'}" opacity=".85"/><rect x="10" y="10" width="${full}" height="28" fill="none" stroke="#334" stroke-width="2"/><text x="${10 + full}" y="56" font-size="12" text-anchor="middle">100%</text><text x="10" y="56" font-size="12">0</text><text x="${14 + w}" y="30" font-size="13" font-weight="700">${label || p + '%'}</text></svg>`; };
// Algebra answer checker: compares the typed expression with the expected one at several values.
// form: 'simplified' (each letter term once, one number), 'expanded' (no brackets), or 'any'
M.alg = (expected, vars = 'x', form = 'simplified', extra = []) => inp => {
  const raw = String(inp).toLowerCase().replace(/\s+/g, '').replace(/[−–]/g, '-').replace(/[×·]/g, '*').replace(/÷/g, '/').replace(/²/g, '^2').replace(/³/g, '^3').replace(/^[a-z]=(?=.)/, '');
  if (!raw) return { bad: true, msg: 'Type an answer first.' };
  if (!new RegExp(`^[0-9${vars}+\\-*/().^]+$`).test(raw)) return { bad: true, msg: `Use only numbers, the letter${vars.length > 1 ? 's' : ''} ${vars.split('').join(', ')}, and + − × ( ).` };
  const js = s => s.replace(/(\d|\))(?=[a-z(])/g, '$1*').replace(/([a-z])(?=[a-z(\d])/g, '$1*').replace(/\^/g, '**');
  let f, g; try { f = new Function(...vars, 'return ' + js(raw)); g = new Function(...vars, 'return ' + js(String(expected).toLowerCase().replace(/[−–]/g, '-').replace(/\s/g, ''))); } catch (e) { return { bad: true, msg: 'I could not read that. Try something like 3x + 2.' }; }
  const pts = [[2, 3, 5], [-1, 4, 2], [3.5, -2, 7], [0.5, 1.5, -3]];
  let same = true; try { for (const p of pts) { const a = f(...p), b = g(...p); if (!isFinite(a) || Math.abs(a - b) > 1e-6) same = false; } } catch (e) { return { bad: true, msg: 'I could not read that. Try something like 3x + 2.' }; }
  for (const [test, msg] of extra) if (!same && test(f)) return { ok: false, msg };
  if (!same) return { ok: false, msg: 'Not quite. Try again, or tap 💡 Hint for help.' };
  if (form !== 'any' && /\(/.test(raw)) return { ok: false, msg: 'Right value! Now remove the brackets: multiply out every term inside.' };
  if (form === 'simplified') { const terms = raw.replace(/^[+-]/, '').split(/[+-]/); const keys = terms.map(t => t.replace(/[\d.*/]/g, '') || '#');
    if (new Set(keys).size < keys.length) return { ok: false, msg: 'Right value! But collect the like terms together so each letter (and the number) appears only once.' }; }
  return { ok: true };
};
