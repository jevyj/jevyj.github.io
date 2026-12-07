// Knotwork Deep service worker: keeps the whole game cached so it opens in airplane mode.
const CACHE = 'knotwork-8.256.2-43267';
const FILES = ["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png","icon-maskable-512.png","apple-touch-icon.png","favicon-32.png"];
// (2026-11-15, the journeys) the lands' pictures: kept in a cache of their own from version to version, each the first time the
// game fetches it (a run fetches the lands ahead of it as it goes); a land's old picture (another hash) is dropped
const LANDS = 'knotwork-lands';
const LANDFILES = ["lands/arabia.webp?v=11a71806c7","lands/ashwoods.webp?v=aad7a2c909","lands/boat-iso.webp?v=89447538d6","lands/circle-entrance-arabia.webp?v=06925eb6a8","lands/circle-entrance-eden.webp?v=f8568d8229","lands/circle.webp?v=acd9cdfd4c","lands/eden.webp?v=9021c9831d","lands/erythraeum-entrance-ashwoods.webp?v=b29249def2","lands/erythraeum-entrance-xanthe.webp?v=f103e86672","lands/erythraeum.webp?v=d49dfc2e83","lands/hellespontus-entrance-promethei.webp?v=c1a94579e4","lands/hellespontus-entrance-shore.webp?v=b9a31d3b47","lands/hellespontus.webp?v=557b81dc93","lands/ismenius-iso-front.webp?v=68183da7dc","lands/ismenius-iso.webp?v=6238a71ac5","lands/ismenius.webp?v=8ab5bab6d3","lands/northrim-entrance-circle.webp?v=5f8f611def","lands/northrim-entrance-erythraeum.webp?v=42f0c396c4","lands/northrim-entrance-hellespontus.webp?v=7aede93cb8","lands/northrim.webp?v=95471516d3","lands/promethei-iso-front.webp?v=79f2aac7ca","lands/promethei-iso.webp?v=ab6fc15760","lands/promethei.webp?v=6d96bd3622","lands/rootways-entrance-circle.webp?v=ea063a60b0","lands/rootways-entrance-erythraeum.webp?v=5298f289a6","lands/rootways-entrance-hellespontus.webp?v=771eac4b45","lands/rootways.webp?v=b0e4437965","lands/shore-iso-front.webp?v=8b318695ba","lands/shore-iso.webp?v=65b154bae5","lands/shore.webp?v=009c8e7d0c","lands/still-iso-front.webp?v=05577d5f51","lands/still-iso.webp?v=8e920d032f","lands/still.webp?v=0487ec5747","lands/town-camp.webp?v=20effa9faa","lands/town-tentl-open.webp?v=26e29be04b","lands/town-tentl.webp?v=bf0806c000","lands/town-tentr-open.webp?v=42c22932a8","lands/town-tentr.webp?v=1da0c731af","lands/town-walk-bandit.webp?v=860f072214","lands/town-walk-footpad.webp?v=bcce86782e","lands/town-walk-megan.webp?v=483aa64b11","lands/town-walk-pickpocket.webp?v=4a50de924f","lands/town-walk-pyro.webp?v=013d7a5443","lands/town-walk-sleeper.webp?v=65f2782e1c","lands/town-walk-warden.webp?v=4d33755f04","lands/town-worldmini.webp?v=3c5b65f9ce","lands/tyrrhena-iso-front.webp?v=28c9939ebd","lands/tyrrhena-iso.webp?v=9026c4f418","lands/tyrrhena.webp?v=134c35c5c5","lands/walker-iso-alchemist.webp?v=3c99e2a11d","lands/walker-iso-pyromancer.webp?v=baeb384b40","lands/walker-iso.webp?v=c9d6cb5c68","lands/world-places.webp?v=4cfb65a5d6","lands/world.webp?v=5a009981cf","lands/xanthe.webp?v=8df82ed107","lands/zm-arabia.webp?v=3b79ef94fa","lands/zm-ashwoods.webp?v=96f26cfaa9","lands/zm-circle-from-arabia.webp?v=9346f4798d","lands/zm-circle-from-eden.webp?v=984ea18b07","lands/zm-circle.webp?v=3db31e4368","lands/zm-eden.webp?v=8e670e8544","lands/zm-erythraeum-from-ashwoods.webp?v=b027e4fef8","lands/zm-erythraeum-from-xanthe.webp?v=8bca2f21ba","lands/zm-erythraeum.webp?v=cae978a72f","lands/zm-hellespontus-from-promethei.webp?v=5e2e0d3dce","lands/zm-hellespontus-from-shore.webp?v=8b18b4a0a9","lands/zm-hellespontus.webp?v=849f74d2f7","lands/zm-ismenius.webp?v=e3faff3910","lands/zm-northrim-from-circle.webp?v=9df3691401","lands/zm-northrim-from-erythraeum.webp?v=cb47f78ed6","lands/zm-northrim-from-hellespontus.webp?v=89fdb9dad4","lands/zm-northrim.webp?v=b1e85626bf","lands/zm-promethei.webp?v=48fcd88f14","lands/zm-rootways-from-circle.webp?v=c402536405","lands/zm-rootways-from-erythraeum.webp?v=41866d0c11","lands/zm-rootways-from-hellespontus.webp?v=a98c148039","lands/zm-rootways.webp?v=f751c232ee","lands/zm-shore.webp?v=31c4b198c4","lands/zm-still.webp?v=8eb6c3da1c","lands/zm-tyrrhena.webp?v=e460f0a34b","lands/zm-xanthe.webp?v=36abea9da6","lands/zs-still.webp?v=b6897fcc9e","lands/zs-tyrrhena.webp?v=f17c702641"];
// (8.124) the battle songs: kept in a cache of their own from version to version, each the first time the game fetches it;
// an old render of a song (another hash) is dropped
const MUSIC = 'knotwork-music';
const SONGS = ["music/act1-fight.mp3?v=8056121fd1","music/act2-fight.mp3?v=1cfaf0d0b8","music/act3-fight.mp3?v=e945e3a831","music/act4-fight.mp3?v=69afd3fde0","music/act1-boss.mp3?v=c2975ec8e6","music/act2-boss.mp3?v=32d6afa012","music/act3-boss.mp3?v=61e1105873","music/act4-boss.mp3?v=b9e73446e3","music/still-map.mp3?v=c205d03af3","music/still-fight.mp3?v=b96dcab8f1","music/still-boss.mp3?v=1abf236a2e","music/ismenius-map.mp3?v=ccfb838ad1","music/ismenius-fight.mp3?v=f217803508","music/ismenius-boss.mp3?v=9ac4478722","music/tyrrhena-map.mp3?v=37ecbd8e12","music/tyrrhena-fight.mp3?v=38b3f9fc00","music/tyrrhena-boss.mp3?v=2448d542fc","music/ashwoods-map.mp3?v=e76f36a1a6","music/ashwoods-fight.mp3?v=7227bf9e82","music/ashwoods-boss.mp3?v=43261479f4","music/xanthe-map.mp3?v=35cec6c7eb","music/xanthe-fight.mp3?v=95ea762dc5","music/xanthe-boss.mp3?v=651b95cd33","music/eden-map.mp3?v=9eb21fac9c","music/eden-fight.mp3?v=56c0cbdaf6","music/eden-boss.mp3?v=c0dd49e94c","music/arabia-map.mp3?v=5d53b81a48","music/arabia-fight.mp3?v=97b89c20f9","music/arabia-boss.mp3?v=ce03b902a9","music/shore-map.mp3?v=7c55b9ef1b","music/shore-fight.mp3?v=7dc468e1a1","music/shore-boss.mp3?v=72ae3ea90b","music/promethei-map.mp3?v=1c5bc54c90","music/promethei-fight.mp3?v=aca86b5ff8","music/promethei-boss.mp3?v=147c95110e","music/erythraeum-map.mp3?v=0c81e87d2c","music/erythraeum-fight.mp3?v=ad1848ba69","music/erythraeum-boss.mp3?v=a012dde87b","music/circle-map.mp3?v=7d0af84d6f","music/circle-fight.mp3?v=a1403816c1","music/circle-boss.mp3?v=faa6f8a623","music/hellespontus-map.mp3?v=74545bd444","music/hellespontus-fight.mp3?v=5506dc2a4b","music/hellespontus-boss.mp3?v=39c4f652da","music/northrim-map.mp3?v=cb536e6539","music/northrim-fight.mp3?v=9855d0d21d","music/northrim-boss.mp3?v=d1e3e1910b","music/rootways-map.mp3?v=376a047520","music/rootways-fight.mp3?v=22943e7112","music/rootways-boss.mp3?v=afd6f3e79a"];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE && k !== MUSIC && k !== LANDS).map((k) => caches.delete(k))))
    .then(() => caches.open(LANDS)).then((c) => c.keys().then((reqs) => Promise.all(reqs.filter((r) => { const u = new URL(r.url); return !LANDFILES.some((s) => u.pathname.endsWith('/' + s.split('?')[0]) && u.search === '?' + s.split('?')[1]); }).map((r) => c.delete(r)))))
    .then(() => caches.open(MUSIC)).then((c) => c.keys().then((reqs) => Promise.all(reqs.filter((r) => { const u = new URL(r.url); return !SONGS.some((s) => u.pathname.endsWith('/' + s.split('?')[0]) && u.search === '?' + s.split('?')[1]); }).map((r) => c.delete(r)))))
    .catch(() => {}).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  if (new URL(req.url).pathname.includes('/music/')) {
    e.respondWith(caches.open(MUSIC).then((c) => c.match(req).then((hit) => hit || fetch(req).then((res) => { if (res && res.ok) c.put(req, res.clone()); return res; }))));
    return;
  }
  if (new URL(req.url).pathname.includes('/lands/')) {
    e.respondWith(caches.open(LANDS).then((c) => c.match(req).then((hit) => hit || fetch(req).then((res) => { if (res && res.ok) c.put(req, res.clone()); return res; }))));
    return;
  }
  // cache first (it works offline); the page itself refreshes in the background when there is a connection
  e.respondWith(caches.match(req, { ignoreSearch: true }).then((hit) => {
    const net = fetch(req).then((res) => {
      if (res && res.ok && (req.mode === 'navigate' || FILES.some((f) => f !== './' && req.url.endsWith(f)))) {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(req, copy));
      }
      return res;
    }).catch(() => hit || caches.match('index.html'));
    return hit || net;
  }));
});
