const CACHE = 'pm-v16';
const FILES = ['./', 'index.html', 'style.css', 'lib.js', 'app.js', 'fun.js', 'manifest.json', 'icon.svg', 'topics/division.js', 'topics/decimals.js', 'topics/fractions.js', 'topics/ratio.js', 'topics/percentages.js', 'topics/conversions.js', 'topics/addsub.js', 'topics/multiplication.js', 'topics/factors.js', 'topics/negatives.js', 'topics/bodmas.js', 'topics/placevalue.js', 'topics/tables.js', 'topics/timemoney.js', 'topics/area.js', 'topics/volume.js', 'topics/angles.js', 'topics/shapes.js', 'topics/coordinates.js', 'topics/charts.js', 'topics/averages.js', 'topics/sequences.js', 'topics/equations.js', 'topics/visuals6.js', 'topics/data2.js', 'topics/probability.js', 'topics/scale.js', 'topics/transform2.js', 'topics/solids.js', 'topics/area2.js', 'topics/circles.js', 'topics/anglerel.js', 'topics/rates.js', 'topics/graphs.js', 'topics/sequences2.js', 'topics/eqineq.js', 'topics/expressions.js', 'topics/ratio2.js', 'topics/percent2.js', 'topics/fractions2.js', 'topics/rounding2.js', 'topics/factors2.js', 'topics/powers.js', 'topics/neg2.js'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))); self.clients.claim(); });
// Network first (so updates arrive), falling back to the cache when offline
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(CACHE).then(ca => ca.put(e.request, c)); return r; }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
