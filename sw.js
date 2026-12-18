/* Blattoo service worker v3.28: network-first, offline fallback.
   Only Blattoo's own caches (blattoo-pwa-*) are ever deleted.
   Foreign caches on the same origin stay untouched.
   The 12 MB HTML is cached as a fresh Response from its bytes:
   Cache.put of the raw network response failed in Chromium. */
var C = "blattoo-pwa-v15";
function putBytes(cache, request, response){
  return response.clone().arrayBuffer().then(function(buf){
    return cache.put(request, new Response(buf, {
      status: 200,
      headers: {"Content-Type": response.headers.get("Content-Type") || "text/html"}
    }));
  });
}
self.addEventListener("install", function(e){
  e.waitUntil(
    caches.open(C).then(function(c){
      var assets = ["blattoo.html", "manifest.webmanifest",
                    "icon-192.png", "icon-512.png",
                    "icon-maskable-512.png","blattoo-v328-0.txt","blattoo-v328-1.txt","blattoo-v328-2.txt","blattoo-v328-3.txt","blattoo-v328-4.txt"];
      return Promise.all(assets.map(function(a){
        return fetch(a, {cache: "reload"}).then(function(r){
          if(r && r.ok) return putBytes(c, a, r);
        }).catch(function(){});
      }));
    }).then(function(){ return self.skipWaiting(); })
  );
});
self.addEventListener("activate", function(e){
  e.waitUntil(caches.keys().then(function(keys){
    return Promise.all(keys
      .filter(function(k){ return /^blattoo-pwa-/.test(k) && k !== C; })
      .map(function(k){ return caches.delete(k); }));
  }).then(function(){ return self.clients.claim(); }));
});
self.addEventListener("fetch", function(e){
  if(e.request.method !== "GET") return;
  var url = new URL(e.request.url);
  if(url.origin !== location.origin) return;
  e.respondWith(
    fetch(e.request, {cache: "no-cache"}).then(function(n){
      if(n && n.ok && n.type === "basic"){
        e.waitUntil(caches.open(C).then(function(c){
          return putBytes(c, e.request, n);
        }).catch(function(){}));
      }
      return n;
    }).catch(function(){
      return caches.match(e.request, {ignoreSearch: true}).then(function(r){
        if(r) return r;
        if(e.request.mode === "navigate"){
          return caches.match("blattoo.html").then(function(h){
            return h || Response.error();
          });
        }
        return Response.error();
      });
    })
  );
});
