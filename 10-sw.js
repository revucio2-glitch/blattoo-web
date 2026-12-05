/* Blattoo service worker: network-first, offline fallback */
var C = "blattoo-pwa-v1";
self.addEventListener("install", function(e){ self.skipWaiting(); });
self.addEventListener("activate", function(e){
  e.waitUntil(self.clients.claim());
});
self.addEventListener("fetch", function(e){
  if(e.request.method !== "GET") return;
  var url = new URL(e.request.url);
  if(url.origin !== location.origin) return;
  e.respondWith(
    fetch(e.request).then(function(n){
      if(n.ok){
        var cl = n.clone();
        caches.open(C).then(function(c){ c.put(e.request, cl); });
      }
      return n;
    }).catch(function(){
      return caches.match(e.request).then(function(r){
        return r || (e.request.mode === "navigate" ? caches.match("blattoo.html") : Response.error());
      });
    })
  );
});
