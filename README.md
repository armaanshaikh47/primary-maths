# Primary Maths

A friendly, offline-capable maths learning and practice site for Grade 6 (India) / Year 6–7 (UK).

Each topic has **Learn** (short illustrated lessons), **Practice** (fresh questions every time, hints, and an explanation of the exact mistake when an answer is wrong), and **Check** (6 questions, marked with corrections at the end). Progress is saved in the browser on that device.

- Plain HTML, CSS and JavaScript. There is no build step, server or login.
- A service worker caches everything, so after the first visit the site works fully offline.
- Deploy: import this repo in Vercel (Framework preset: Other, no build command).

Topics so far: Division, Decimals, Fractions, Ratio. Add a topic by creating `topics/<name>.js` (copy an existing one), then adding it to `index.html` and `sw.js`.
