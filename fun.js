// Riddles: an original K-pop-idol-style guide character, plus confetti, speech, streaks and trivia rewards.
const Fun = (() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const store = { get: (k, d) => { try { return JSON.parse(localStorage.getItem('nn-' + k)) ?? d; } catch { return d; } }, set: (k, v) => localStorage.setItem('nn-' + k, JSON.stringify(v)) };
  let muted = store.get('muted', false), streak = 0;

  // ---------- Character (SVG, original design) ----------
  const mouths = {
    happy: '<path d="M88 128 Q100 140 112 128" stroke="#7a2d4a" stroke-width="3.5" fill="none" stroke-linecap="round"/>',
    cheer: '<path d="M86 125 Q100 146 114 125 Z" fill="#7a2d4a"/><path d="M92 133 Q100 140 108 133" fill="#ff8fab"/>',
    think: '<path d="M90 131 Q100 127 110 131" stroke="#7a2d4a" stroke-width="3.5" fill="none" stroke-linecap="round"/>',
    talk: '<ellipse cx="100" cy="131" rx="7" ry="6" fill="#7a2d4a"/>'
  };
  const eyes = {
    open: '<ellipse cx="84" cy="108" rx="7" ry="9" fill="#3b2a4a"/><ellipse cx="116" cy="108" rx="7" ry="9" fill="#3b2a4a"/><circle cx="86" cy="104" r="2.6" fill="#fff"/><circle cx="118" cy="104" r="2.6" fill="#fff"/>',
    smile: '<path d="M77 109 Q84 101 91 109" stroke="#3b2a4a" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M109 109 Q116 101 123 109" stroke="#3b2a4a" stroke-width="3.5" fill="none" stroke-linecap="round"/>',
    think: '<ellipse cx="84" cy="110" rx="6" ry="7" fill="#3b2a4a"/><ellipse cx="116" cy="110" rx="6" ry="7" fill="#3b2a4a"/><path d="M76 98 Q84 92 92 95" stroke="#8a6a9a" stroke-width="3" stroke-linecap="round"/><path d="M124 98 Q116 92 108 95" stroke="#8a6a9a" stroke-width="3" stroke-linecap="round"/>'
  };
  const svg = `<svg viewBox="0 0 200 250" class="riddles-svg" aria-hidden="true">
    <defs><linearGradient id="hair" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#c9a7ff"/><stop offset="1" stop-color="#ff9ecf"/></linearGradient>
    <linearGradient id="jacket" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7ad7c9"/><stop offset="1" stop-color="#5bb8e8"/></linearGradient></defs>
    <g class="r-body">
      <path d="M58 250 Q60 185 100 180 Q140 185 142 250 Z" fill="url(#jacket)"/>
      <path d="M88 180 L100 205 L112 180 Z" fill="#fff"/><circle cx="100" cy="212" r="4" fill="#ffd166"/><circle cx="100" cy="228" r="4" fill="#ffd166"/>
      <g class="r-arm"><path d="M138 195 Q165 175 162 140" stroke="url(#jacket)" stroke-width="14" fill="none" stroke-linecap="round"/><circle cx="162" cy="136" r="9" fill="#ffe0cc"/>
        <rect x="157" y="100" width="9" height="30" rx="4" fill="#5a4a6a" transform="rotate(10 161 115)"/><path d="M164 86 l4 9 10 1 -8 6 3 10 -9-5 -9 5 3-10 -8-6 10-1z" fill="#ffd166" stroke="#e0a800" stroke-width="1.5"/></g>
    </g>
    <g class="r-head">
      <circle cx="58" cy="58" r="22" fill="url(#hair)"/><circle cx="142" cy="58" r="22" fill="url(#hair)"/>
      <ellipse cx="100" cy="110" rx="52" ry="58" fill="url(#hair)"/>
      <ellipse cx="100" cy="117" rx="40" ry="44" fill="#ffe0cc"/>
      <path d="M56 100 Q70 58 100 62 Q130 58 144 100 Q128 80 100 82 Q72 80 56 100Z" fill="url(#hair)"/>
      <path d="M132 70 l3 7 7 0 -5 5 2 7 -7-4 -7 4 2-7 -5-5 7 0z" fill="#ffd166"/>
      <g class="r-eyes">${eyes.open}</g>
      <ellipse cx="74" cy="124" rx="8" ry="5" fill="#ffb3c7" opacity=".7"/><ellipse cx="126" cy="124" rx="8" ry="5" fill="#ffb3c7" opacity=".7"/>
      <g class="r-mouth">${mouths.happy}</g>
      <path d="M70 160 Q100 172 130 160" stroke="#c9a7ff" stroke-width="3" fill="none"/>
    </g></svg>`;

  const el = document.createElement('div');
  el.id = 'riddles';
  el.innerHTML = `<div class="r-bubble" role="status" aria-live="polite"></div><button class="r-char" title="Tap Riddles">${svg}<span class="r-name">Riddles</span></button>
    <div class="r-ctrl"><span class="r-streak" title="Streak">🔥 <b>0</b></span><button class="r-mute" title="Sound on/off" aria-label="Sound on or off"></button></div>`;
  document.addEventListener('DOMContentLoaded', () => document.body.appendChild(el));
  const $ = s => el.querySelector(s);
  const setMute = () => { $('.r-mute').textContent = muted ? '🔇' : '🔊'; };
  setTimeout(() => { setMute(); $('.r-mute').onclick = () => { muted = !muted; store.set('muted', muted); setMute(); if (muted) speechSynthesis?.cancel(); else say('Sound is on!'); };
    $('.r-char').onclick = () => { mood('cheer', 'dance'); say(M.pick(['Annyeong! I\'m Riddles. Let\'s train our maths brains!', 'Every mistake makes your brain stronger! Fighting! 💪', 'You\'re doing amazing. Keep going!', 'Tip: tap the speaker button and I\'ll read the question to you!'])); }; }, 0);

  let moodTimer;
  function mood(m, move) {
    const e = { happy: 'open', cheer: 'smile', think: 'think', talk: 'open' }[m] || 'open';
    $('.r-eyes').innerHTML = eyes[e]; $('.r-mouth').innerHTML = mouths[m] || mouths.happy;
    const c = $('.r-char'); c.classList.remove('dance', 'tilt', 'bounce'); void c.offsetWidth; if (move && !reduce) c.classList.add(move);
    clearTimeout(moodTimer); moodTimer = setTimeout(() => { $('.r-eyes').innerHTML = eyes.open; $('.r-mouth').innerHTML = mouths.happy; c.classList.remove('dance', 'tilt', 'bounce'); }, 2600);
  }

  // ---------- Speech ----------
  // Prefer young / female English voices (Edge natural voices first, then Windows, Chrome, Apple); never pick a known male voice
  let voice;
  const PREF = [/ana online/i, /maisie/i, /jenny/i, /aria/i, /sonia/i, /libby/i, /neerja/i, /natasha/i, /clara/i, /emma/i, /michelle/i, /zira/i, /hazel/i, /heera/i, /susan/i, /google uk english female/i, /google us english/i, /samantha/i, /karen/i, /serena/i, /moira/i, /tessa/i, /female/i];
  const MALE = /\b(david|mark|george|ravi|guy|ryan|thomas|prabhat|william|liam|christopher|eric|roger|steffan|brian|andrew|daniel|alex|fred|oliver|arthur|male)\b/i;
  const pickVoice = () => { const vs = speechSynthesis.getVoices().filter(v => /^en/i.test(v.lang) && !MALE.test(v.name)); for (const r of PREF) { const v = vs.find(v => r.test(v.name)); if (v) return (voice = v); } voice = vs[0]; };
  if ('speechSynthesis' in window) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }
  const plain = html => html.replace(/<span class="frac"><span>([^<]*)<\/span><span>([^<]*)<\/span><\/span>/g, ' $1 over $2 ').replace(/<[^>]+>/g, ' ')
    .replace(/×/g, ' times ').replace(/÷/g, ' divided by ').replace(/−/g, ' minus ').replace(/²/g, ' squared ').replace(/√/g, 'square root of ').replace(/₹/g, ' rupees ').replace(/£/g, ' pounds ').replace(/%/g, ' percent ').replace(/°C/g, ' degrees').replace(/(\d) ?: ?(\d)/g, '$1 to $2').replace(/[…]/g, '.').replace(/\p{Extended_Pictographic}/gu, '').replace(/\s+/g, ' ').trim();
  function say(text, opts = {}) {
    const t = plain(text);
    $('.r-bubble').innerHTML = text; $('.r-bubble').classList.add('show');
    clearTimeout(say.t); say.t = setTimeout(() => $('.r-bubble').classList.remove('show'), Math.max(3500, t.length * 70));
    if ((muted && !opts.force) || !('speechSynthesis' in window)) return;
    speechSynthesis.cancel(); if (!voice) pickVoice(); const u = new SpeechSynthesisUtterance(t); if (voice) { u.voice = voice; u.lang = voice.lang; } u.rate = 1; u.pitch = voice && /ana|maisie/i.test(voice.name) ? 1.1 : 1.35; speechSynthesis.speak(u);
  }

  // ---------- Confetti ----------
  function confetti(n = 120) {
    if (reduce) return;
    const cv = document.createElement('canvas'); cv.className = 'confetti'; document.body.appendChild(cv);
    const ctx = cv.getContext('2d'), W = cv.width = innerWidth, H = cv.height = innerHeight, cols = ['#c9a7ff', '#ff9ecf', '#7ad7c9', '#ffd166', '#8fc8ff'];
    const ps = Array.from({ length: n }, () => ({ x: W / 2 + (Math.random() - .5) * W * .4, y: H * .35, vx: (Math.random() - .5) * 14, vy: -Math.random() * 14 - 4, r: Math.random() * 6 + 4, c: M.pick(cols), a: Math.random() * 6, s: Math.random() < .3 }));
    let f = 0; (function tick() { ctx.clearRect(0, 0, W, H); ps.forEach(p => { p.vy += .4; p.vx *= .99; p.x += p.vx; p.y += p.vy; p.a += .15; ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.a); ctx.fillStyle = p.c;
      if (p.s) { ctx.font = `${p.r * 3}px serif`; ctx.fillText('★', 0, 0); } else ctx.fillRect(-p.r / 2, -p.r / 4, p.r, p.r / 2); ctx.restore(); });
      if (++f < 110) requestAnimationFrame(tick); else cv.remove(); })();
  }

  // ---------- K-pop trivia rewards ----------
  const TRIVIA = [
    ['What does the Korean word "daebak" mean?', ['Amazing!', 'Goodbye', 'Hungry'], 0, '"Daebak" (대박) means "awesome" or "amazing". Fans shout it when something is incredible, just like you!'],
    ['In a K-pop group, what is the "maknae"?', ['The leader', 'The youngest member', 'The best dancer'], 1, 'The maknae is the youngest member of the group.'],
    ['What do K-pop fans wave at concerts?', ['Flags', 'Light sticks', 'Balloons'], 1, 'Fans wave official light sticks. At many concerts they can even change colour together!'],
    ['What does fans shouting "Hwaiting!" (Fighting!) mean?', ['Let\'s fight!', 'You can do it!', 'Be quiet!'], 1, '"Hwaiting!" is a cheer that means "You can do it!" Hwaiting with your maths! 💪'],
    ['Which song was the first YouTube video to reach 1 billion views?', ['Gangnam Style', 'Baby Shark', 'Despacito'], 0, 'PSY\'s "Gangnam Style" was the first video to hit 1 billion views, in 2012.'],
    ['Korean has how many systems for counting numbers?', ['1', '2', '3'], 1, 'Two! Native Korean (hana, dul, set…) and Sino-Korean (il, i, sam…). They are used for different things, like age and money.'],
    ['How do you say "thank you" in Korean?', ['Annyeong', 'Gamsahamnida', 'Saranghae'], 1, '"Gamsahamnida" (감사합니다) means thank you. "Annyeong" means hi, and "saranghae" means I love you!'],
    ['Who created Hangul, the Korean alphabet?', ['King Sejong', 'A K-pop band', 'A pop star'], 0, 'King Sejong the Great created Hangul in the 1440s so everyone could learn to read.'],
    ['How many basic letters does the Korean alphabet have?', ['10', '24', '52'], 1, '24 basic letters: 14 consonants and 10 vowels.'],
    ['What is a "debut" in K-pop?', ['A group\'s first official performance', 'A dance move', 'A type of song'], 0, 'A debut is a group\'s first official release or show. Trainees often practise for years before they debut!'],
    ['What is "aegyo"?', ['A dance move', 'Acting super cute', 'A snack'], 1, 'Aegyo means acting cute, with hearts, puppy eyes and sweet voices. 🥰'],
    ['What is the capital city of South Korea?', ['Busan', 'Seoul', 'Tokyo'], 1, 'Seoul! It\'s home to many K-pop companies and music shows.'],
    ['What do K-pop fans call the group of all the fans of one band?', ['A fandom', 'A team', 'A class'], 0, 'A fandom! Each fandom has its own name and often its own colour.'],
    ['What are "finger hearts"?', ['A hand sign made with thumb and finger', 'A type of ring', 'A song'], 0, 'Cross your thumb and finger to make a tiny heart 🫰. Idols use it to say thank you to fans!']
  ];
  function trivia() {
    const seen = store.get('trivia', []); let pool = TRIVIA.map((_, i) => i).filter(i => !seen.includes(i)); if (!pool.length) { pool = TRIVIA.map((_, i) => i); store.set('trivia', []); }
    const i = M.pick(pool), [q, opts, ans, fact] = TRIVIA[i]; store.set('trivia', [...store.get('trivia', []), i]);
    const box = document.createElement('div'); box.className = 'modal';
    box.innerHTML = `<div class="modal-card" role="dialog" aria-modal="true" aria-label="Bonus K-pop trivia"><h2>🎤 Streak reward: K-pop trivia!</h2><p class="q">${q}</p><div class="choices">${opts.map((o, k) => `<button data-k="${k}">${o}</button>`).join('')}</div><div class="t-res"></div></div>`;
    document.body.appendChild(box);
    say('Streak bonus! Here\'s some K-pop trivia!');
    box.querySelectorAll('[data-k]').forEach(b => b.onclick = () => {
      const ok = +b.dataset.k === ans; box.querySelectorAll('[data-k]').forEach(x => { x.disabled = true; if (+x.dataset.k === ans) x.classList.add('sel'); });
      box.querySelector('.t-res').innerHTML = `<div class="fb ${ok ? 'ok' : 'hint'}"><b>${ok ? 'Daebak! You got it! 🎉' : 'Good guess!'}</b> ${fact}</div><button class="t-close">Back to maths →</button>`;
      if (ok) confetti(80); say((ok ? 'Daebak! ' : '') + fact);
      box.querySelector('.t-close').onclick = () => box.remove(); box.querySelector('.t-close').focus();
    });
  }

  // ---------- Hooks called by the app ----------
  const PRAISE = ['Daebak! That\'s right! 🎉', 'Wow, you nailed it! ⭐', 'Perfect! You\'re a star! 🌟', 'Yes! Ninja skills unlocked! 🥷', 'Amazing! Keep it up! 💜', 'Correct! Fighting! 💪'];
  const FIXED = ['You fixed it! That\'s how brains grow! 💜', 'Yes! You worked it out! 🌟'];
  const ENCOURAGE = ['Almost! Let\'s fix it together 💜', 'Hmm, not quite. You\'ve got this!', 'Oops! Mistakes help us learn. Try again!', 'So close! Have another go 🌟'];
  function setStreak(n) { streak = n; $('.r-streak b').textContent = n; $('.r-streak').classList.toggle('hot', n >= 3); const best = store.get('best', 0); if (n > best) store.set('best', n); }
  return {
    say, confetti, mood, plain,
    correct(firstTry) {
      confetti(firstTry ? 120 : 60); mood('cheer', 'dance');
      if (firstTry) setStreak(streak + 1); const p = firstTry ? M.pick(PRAISE) : M.pick(FIXED);
      say(streak >= 3 && firstTry ? `${p} That's ${streak} in a row! 🔥` : p);
      if (firstTry && streak > 0 && streak % 5 === 0) setTimeout(trivia, 1400);
      return p;
    },
    wrong() { setStreak(0); mood('think', 'tilt'); const m = M.pick(ENCOURAGE); say(m); return m; },
    hint(text) { mood('talk', 'bounce'); say('💡 ' + text); },
    read(html) { mood('talk', 'bounce'); say(html, { force: true }); },
    finish(score, total) { if (score / total >= .8) { confetti(200); mood('cheer', 'dance'); say(`Daebak! ${score} out of ${total}! You're a true Number Ninja! 🥷`); } else { mood('happy', 'bounce'); say(`${score} out of ${total}. Great effort! Let's look at the fixes together 💜`); } },
    bestStreak: () => store.get('best', 0)
  };
})();
