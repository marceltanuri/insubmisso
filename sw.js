// Offline: a página tenta a rede primeiro e guarda a cópia mais nova; fontes e ícones vêm do cache.
// Se trocar fonte, ícone ou manifesto, suba V.
const V = 1, NOME = 'insubmisso-' + V;
const ARQ = ['./', 'manifest.webmanifest', 'icone-192.png', 'icone-512.png', 'fontes/alfa-slab-one-400.woff2', 'fontes/alegreya-sans-500.woff2', 'fontes/alegreya-sans-700.woff2', 'fontes/alegreya-sans-800.woff2'];
self.addEventListener('install', e => e.waitUntil(caches.open(NOME).then(c => c.addAll(ARQ)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('insubmisso-') && n !== NOME).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  if (e.request.mode === 'navigate') e.respondWith(fetch(e.request).then(r => { if (r.ok) { const c = r.clone(); e.waitUntil(caches.open(NOME).then(k => k.put('./', c))); } return r; }).catch(() => caches.match('./')));
  else e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});
