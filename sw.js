// Use the browser HTTP cache, including the site's normal freshness limits.
// No separate offline copy and no interception of other repositories or videos.
const home = self.registration.scope;
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));
self.addEventListener('fetch', event => {
  const r = event.request;
  if (r.method !== 'GET' || !r.url.startsWith(home)) return;
  const path = r.url.slice(home.length);
  if (r.mode === 'navigate' && (path === '' || path === 'index.html')) {
    event.respondWith(fetch(r.url, {cache:'default'}));
  } else if (r.destination === 'image' && /^preview\/[a-f0-9]{18}\.webp$/.test(path)) {
    // Content hashes change whenever a preview changes.
    event.respondWith(fetch(r.url, {cache:'force-cache'}));
  }
});
