(() => {
  const app = document.getElementById('app');
  const STAGES = [
    ['Number foundations 🔢', ['placevalue', 'addsub', 'tables', 'multiplication', 'division', 'factors', 'negatives', 'bodmas']],
    ['Parts of a whole 🍕', ['fractions', 'decimals', 'percentages', 'ratio']],
    ['Measurement 📏', ['conversions', 'timemoney', 'area', 'volume']],
    ['Geometry 📐', ['angles', 'shapes', 'coordinates']],
    ['Data 📊', ['charts', 'averages']],
    ['Early algebra 🔤', ['sequences', 'equations']]];
  const STAGES7 = [
    ['Number 🔢', ['neg2', 'powers', 'factors2', 'rounding2', 'fractions2', 'percent2', 'ratio2']],
    ['Algebra 🔤', ['expressions', 'eqineq', 'sequences2', 'graphs', 'rates']],
    ['Geometry & measure 📐', ['anglerel', 'circles', 'area2', 'solids', 'transform2', 'scale']],
    ['Statistics & probability 🎲', ['probability', 'data2']]];
  const G7 = new Set(STAGES7.flatMap(s => s[1]));
  const gradeOf = id => G7.has(id) ? 7 : 6;
  const KEY = 'pm-progress-v1';
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } };
  const save = p => localStorage.setItem(KEY, JSON.stringify(p));
  const prog = id => load()[id] || { learn: false, practice: 0, best: null };
  const setProg = (id, ch) => { const p = load(); p[id] = Object.assign(prog(id), ch); save(p); };
  const stars = id => { const p = prog(id); return (p.learn ? 1 : 0) + (p.practice >= 8 ? 1 : 0) + (p.best !== null && p.best >= 5 ? 1 : 0); };
  const starHtml = n => `<span class="stars" aria-label="${n} of 3 stars">${'★'.repeat(n)}${'☆'.repeat(3 - n)}</span>`;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const praise = () => M.pick(['Brilliant! 🎉', 'Correct! ⭐', 'Well done! 👏', 'Spot on! ✅', 'Great work! 💪']);
  const shuffle = a => a.map(v => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map(v => v[1]);

  function home(grade = 6) {
    const stagesG = grade === 7 ? STAGES7 : STAGES, mine = TOPICS.filter(t => gradeOf(t.id) === grade);
    const total = mine.reduce((n, t) => n + stars(t.id), 0), max = Math.max(1, mine.length * 3);
    const belts = [[0, 'White', '#ffffff'], [.08, 'Yellow', '#ffe066'], [.2, 'Orange', '#ffb066'], [.35, 'Green', '#8fd694'], [.5, 'Blue', '#8fc8ff'], [.7, 'Purple', '#c9a7ff'], [.9, 'Black', '#3b2a4a']].map(([f, n, c]) => [Math.ceil(f * max), n, c]);
    const bi = belts.filter(b => total >= b[0]).length - 1, belt = belts[bi], nextB = belts[bi + 1];
    app.innerHTML = `<nav class="grade-tabs"><a href="#/" class="${grade === 6 ? 'on' : ''}">Grade 6</a><a href="#/g7" class="${grade === 7 ? 'on' : ''}">Grade 7 🚀</a><a href="#/stickers">🌟 Stickers</a></nav>
      <h1>${grade === 7 ? 'Level up, Ninja! Grade 7 training 🚀' : 'Hi, Ninja! Which skill shall we train today? 🥷'}</h1>
      <div class="card belt"><span class="belt-swatch" style="background:${belt[2]}"></span><div><b>Grade ${grade}: ${belt[1]} Belt Ninja</b> · ${total} of ${max} stars${nextB ? ` · ${nextB[0] - total} more star${nextB[0] - total > 1 ? 's' : ''} to ${nextB[1]} Belt` : ' · Grand Master! 🏆'}<br><span class="muted">Best streak: 🔥 ${Fun.bestStreak()}. Every 5 in a row unlocks K-pop trivia! 🎤</span></div></div>
      <p class="muted">Each topic has 3 stars: ① read the lesson, ② get 8 practice questions right, ③ score 5 or more out of 6 in the check. Get all 3 to earn the topic's sticker!</p>
      ${stagesG.map(([name, ids], si) => { const ts = ids.map(id => TOPICS.find(t => t.id === id)).filter(Boolean); if (!ts.length) return '';
        return `<h2 class="stage">Stage ${si + 1}: ${name}</h2><div class="grid">${ts.map(t => `<a class="card" href="#/t/${t.id}/learn"><div class="emoji">${t.emoji}</div><h2>${t.title}</h2><p class="muted">${t.blurb}</p>${starHtml(stars(t.id))}</a>`).join('')}</div>`; }).join('')}
      <p class="tip">${grade === 7 ? 'Matches Cambridge Lower Secondary Stage 7, Pearson Edexcel iLowerSecondary Year 7 and US Common Core Grade 7.' : 'Suits Grade 6 (India) / Year 6–7 (UK). Work through the stages in order, or jump to any topic.'}</p>`;
  }

  function stickers() {
    const all = TOPICS.map(t => ({ t, got: stars(t.id) === 3 }));
    app.innerHTML = `<nav class="grade-tabs"><a href="#/">Grade 6</a><a href="#/g7">Grade 7 🚀</a><a href="#/stickers" class="on">🌟 Stickers</a></nav><h1>My sticker book 🌟</h1>
      <p class="muted">${all.filter(x => x.got).length} of ${all.length} stickers collected. Get 3 stars on a topic to unlock its sticker!</p>
      <div class="stickers">${all.map(({ t, got }) => `<a href="#/t/${t.id}/learn" class="sticker ${got ? 'got' : ''}" title="${t.title}">${M.sticker(t.emoji, got)}<span>${t.title}</span></a>`).join('')}</div>`;
  }

  function topicShell(t, tab) {
    return `<p><a href="${gradeOf(t.id) === 7 ? '#/g7' : '#/'}">← All Grade ${gradeOf(t.id)} topics</a></p>${t.banner ? `<div class="banner">${t.banner}</div>` : ''}<h1>${t.emoji} ${t.title} ${starHtml(stars(t.id))}</h1>
      <nav class="tabs">${[['learn', '📖 Learn'], ['practice', '✏️ Practice'], ['check', '✅ Check']].map(([k, l]) => `<a href="#/t/${t.id}/${k}" class="${k === tab ? 'on' : ''}">${l}</a>`).join('')}</nav><div id="pane"></div>`;
  }

  function learn(t, pane) {
    let i = 0;
    const draw = () => {
      const s = t.learn[i];
      pane.innerHTML = `<div class="card"><p class="muted">Part ${i + 1} of ${t.learn.length}</p><h2>${s.h}</h2>${s.html}</div>
        ${i > 0 ? '<button class="alt" id="prev">← Back</button>' : ''}${i < t.learn.length - 1 ? '<button id="next">Next →</button>' : `<a class="btn" href="#/t/${t.id}/practice">Start practising →</a>`}`;
      if (i === t.learn.length - 1) setProg(t.id, { learn: true });
      pane.querySelector('#prev')?.addEventListener('click', () => { i--; draw(); });
      pane.querySelector('#next')?.addEventListener('click', () => { i++; draw(); });
    };
    draw();
  }

  // Render one question. onDone(firstTryCorrect) when the child moves on. mode: 'practice' or 'check'
  function askQ(pane, q, header, mode, onDone) {
    let tries = 0, chosen = null;
    pane.innerHTML = `<div class="card">${header}<div class="q">${q.text} <button class="speak" title="Read the question to me" aria-label="Read the question aloud">🔈</button></div>
      ${q.type === 'choice' ? `<div class="choices">${q.choices.map(c => `<button data-c="${esc(c)}">${c.includes('/') ? M.fr(...c.split('/')) : c}</button>`).join('')}</div>`
        : `<label class="tip" for="ans">Your answer (for example: ${esc(q.ph || '12')})</label><br><input id="ans" class="ans" autocomplete="off" inputmode="text">`}
      <div><button id="go">Check</button>${mode === 'practice' ? '<button class="alt" id="hint">💡 Hint</button>' : ''}</div><div id="fb" aria-live="polite"></div></div>`;
    const inp = pane.querySelector('#ans'), fb = pane.querySelector('#fb'), go = pane.querySelector('#go');
    inp?.focus();
    pane.querySelector('.speak').addEventListener('click', () => Fun.read(q.text + (q.type === 'choice' ? ' Is it ' + q.choices.join(', or ') + '?' : '')));
    pane.querySelectorAll('.choices button').forEach(b => b.addEventListener('click', () => { pane.querySelectorAll('.choices button').forEach(x => x.classList.remove('sel')); b.classList.add('sel'); chosen = b.dataset.c; }));
    pane.querySelector('#hint')?.addEventListener('click', () => { fb.innerHTML = `<div class="fb hint">💡 ${q.hint}</div>`; Fun.hint(q.hint); });
    const steps = () => `<p><b>How to do it:</b></p><ol class="steps">${q.steps.map(s => `<li>${s}</li>`).join('')}</ol>`;
    const submit = () => {
      const val = q.type === 'choice' ? chosen : inp.value;
      if (val === null || val === '') { fb.innerHTML = '<div class="fb hint">Type or choose an answer first.</div>'; return; }
      const r = q.check(val);
      if (r.bad) { fb.innerHTML = `<div class="fb hint">${r.msg}</div>`; return; }
      tries++;
      if (mode === 'check') { onDone(r.ok, { q, val, r }); return; }
      if (r.ok) {
        const pr = Fun.correct(tries === 1);
        fb.innerHTML = `<div class="fb ok"><b>${pr}</b><details><summary>See the method</summary>${steps()}</details></div><button id="nx">Next question →</button>`;
        go.disabled = true; pane.querySelector('#nx').focus();
        pane.querySelector('#nx').addEventListener('click', () => onDone(tries === 1));
      } else {
        const en = Fun.wrong();
        fb.innerHTML = `<div class="fb no"><b>${en}</b> ${r.msg}${tries >= 2 ? steps() + `<p>The answer is <b>${answerText(q)}</b>.</p>` : '<p>Have another go. Use the hint if you need it.</p>'}</div>${tries >= 2 ? '<button id="nx">Next question →</button>' : ''}`;
        if (tries >= 2) { go.disabled = true; pane.querySelector('#nx').addEventListener('click', () => onDone(false)); pane.querySelector('#nx').focus(); }
      }
    };
    go.addEventListener('click', submit);
    inp?.addEventListener('keydown', e => { if (e.key === 'Enter') submit(); });
  }
  const answerText = q => { const a = q.ans; if (q.type === 'rem') return `${a[0]} r ${a[1]}`; if (q.type === 'ratio') return `${a[0]} : ${a[1]}`; if (q.type === 'mixed') return M.mixedText(a[0], a[1]); if (q.type === 'frac' && q.improper) return `${a[0]}/${a[1]}`; if (Array.isArray(a)) return M.mixedText(a[0], a[1]) + (a[0] > a[1] && a[1] > 1 ? ` (or ${M.frText(a[0], a[1])})` : ''); return String(a); };

  function practice(t, pane) {
    const N = 8; let n = 0, right = 0, order = [];
    const next = () => {
      if (n === N) {
        setProg(t.id, { practice: Math.max(prog(t.id).practice, right) }); Fun.finish(right, N);
        pane.innerHTML = `<div class="card"><h2>You got ${right} out of ${N} right first time.</h2><p>${right >= 7 ? 'Excellent! You are ready for the check. ✅' : right >= 5 ? 'Good effort! One more round will make it stick.' : 'Every mistake teaches your brain something. Re-read the lesson, then try again. You can do this! 💪'}</p>
          <button id="again">Practise again</button><a class="btn" href="#/t/${t.id}/check">Take the check →</a> <a class="btn alt" href="#/t/${t.id}/learn" style="background:#e3eafa;color:var(--blue)">Re-read lesson</a></div>`;
        pane.querySelector('#again').addEventListener('click', () => practice(t, pane)); return;
      }
      if (!order.length) order = shuffle(t.gens.map((_, i) => i));
      const q = t.gens[order.pop()]();
      askQ(pane, q, `<p class="muted">Question ${n + 1} of ${N} · ${right} right first time</p><div class="prog"><i style="width:${n / N * 100}%"></i></div>`, 'practice', ok => { n++; if (ok) right++; next(); });
    };
    next();
  }

  function check(t, pane) {
    const qs = shuffle(t.gens).slice(0, 6).map(g => g()); while (qs.length < 6) qs.push(M.pick(t.gens)()); const res = [];
    const next = () => {
      if (res.length === qs.length) {
        const score = res.filter(r => r.ok).length; const prev = prog(t.id).best;
        setProg(t.id, { best: Math.max(prev ?? 0, score) }); Fun.finish(score, qs.length);
        pane.innerHTML = `<div class="card"><h2>You scored ${score} out of ${qs.length} ${score >= 5 ? '🏆' : ''}</h2><p>${score >= 5 ? 'Fantastic, you have mastered this topic!' : 'Look at the mistakes below to see how to fix them, then try again.'}</p></div>` +
          res.map((r, i) => `<div class="card"><p class="muted">Question ${i + 1}</p><div class="q">${r.q.text}</div><p>Your answer: <b>${esc(r.val)}</b> ${r.ok ? '✅' : '❌'}</p>${r.ok ? '' : `<div class="fb no">${r.r.msg}<p><b>How to do it:</b></p><ol class="steps">${r.q.steps.map(s => `<li>${s}</li>`).join('')}</ol><p>Answer: <b>${answerText(r.q)}</b></p></div>`}</div>`).join('') +
          `<button id="again">Try a new check</button> <a class="btn" href="#/t/${t.id}/practice">More practice</a> <a class="btn" href="${gradeOf(t.id) === 7 ? '#/g7' : '#/'}">All topics</a>`;
        pane.querySelector('#again').addEventListener('click', () => check(t, pane)); window.scrollTo(0, 0); return;
      }
      askQ(pane, qs[res.length], `<p class="muted">Check question ${res.length + 1} of ${qs.length}. No hints here. Do your best!</p><div class="prog"><i style="width:${res.length / qs.length * 100}%"></i></div>`, 'check', (ok, r) => { res.push(r); next(); });
    };
    next();
  }

  function route() {
    const [, a, id, tab] = location.hash.split('/'); const t = TOPICS.find(x => x.id === id);
    if (a === 'g7') return home(7);
    if (a === 'stickers') return stickers();
    if (!t) return home(6);
    app.innerHTML = topicShell(t, tab || 'learn'); const pane = document.getElementById('pane');
    ({ learn, practice, check }[tab] || learn)(t, pane); app.focus();
  }
  window.addEventListener('hashchange', route); route();

  const net = document.getElementById('netStatus');
  const upd = () => net.textContent = navigator.onLine ? '' : '📴 Offline mode';
  window.addEventListener('online', upd); window.addEventListener('offline', upd); upd();
  if ('serviceWorker' in navigator && location.protocol !== 'file:') navigator.serviceWorker.register('sw.js');
})();
