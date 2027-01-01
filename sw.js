'use strict'
// Offline copy of SKIN LAB's own files. Notes and photos never pass through here.
// The two versions below are written by tools/stamp.cjs. Do not edit by hand.
const APP='skinlab-app-e14e1646f'
const OCR='skinlab-ocr-94e1d2048'
const CORE=["./","care.js?v=ff05b9a9c","spots.js?v=c7ed4f1d4","studio.css?v=5dddca05b","care.css?v=4c99dfdd9","karte.css?v=7235dbcce","path.css?v=41a98e197","path.js?v=ccd5e09ed","proof.js?v=838f63201","type.js?v=400d89d6f","pick.js?v=7a734825d","insight.js?v=b2d345a9f","clinic.js?v=a0fda05bb","drop.js?v=697244de7","place.js?v=f0dd5ce83","karte.js?v=733c1b9b1","match.js?v=45c8b6b1f","diary.js?v=2e3f50b67","routine.js?v=329f3dec3","glass.js?v=2fb9eebab","notebook.js?v=8e34d19d8","reader.js?v=50f47d47d","plus.js?v=c34b031e8","studio.js?v=38e1e8eb8","face.webp","font-license.txt","icon-180.png","icon-192.png","icon-512.png","icon-maskable.png","legal.css","manifest.webmanifest","p-acne-1.webp","p-acne-2.webp","p-acne-3.webp","p-brow-0.webp","p-brown.webp","p-bump.webp","p-cheek-0.webp","p-chin-0.webp","p-clear.webp","p-deep.webp","p-dent.webp","p-droop.webp","p-dry-1.webp","p-dry-2.webp","p-dry-3.webp","p-dull-0.webp","p-dull-1.webp","p-dull-2.webp","p-dull-3.webp","p-eye-0.webp","p-eyes-0.webp","p-eyes-1.webp","p-eyes-2.webp","p-eyes-3.webp","p-freckle.webp","p-haze.webp","p-lines-1.webp","p-lines-2.webp","p-lines-3.webp","p-mark-1.webp","p-mark-2.webp","p-mark-3.webp","p-nose-0.webp","p-open.webp","p-plug.webp","p-pores-1.webp","p-pores-2.webp","p-pores-3.webp","p-pus.webp","p-raise.webp","p-raised.webp","p-red-1.webp","p-red-2.webp","p-red-3.webp","p-rosy.webp","p-sag-0.webp","p-sag-1.webp","p-sag-2.webp","p-sag-3.webp","p-scar.webp","p-shine-1.webp","p-shine-2.webp","p-shine-3.webp","p-spots-1.webp","p-spots-2.webp","p-spots-3.webp","p-white.webp","privacy.html","pro.html","round-2.woff2","round.woff2","sheet-sample.webp","t-cream.webp","t-foam.webp","t-gel.webp","t-lotion.webp","t-med.webp","t-oil.webp","t-serum.webp","t-sun.webp","t-water.webp","terms.html"]

self.addEventListener('install',event=>{
  event.waitUntil((async()=>{
    const cache=await caches.open(APP)
    await cache.addAll(CORE.map(url=>new Request(url,{cache:'reload'})))
    await self.skipWaiting()
  })())
})
self.addEventListener('activate',event=>{
  event.waitUntil((async()=>{
    for(const name of await caches.keys())
      if(name.startsWith('skinlab-')&&name!==APP&&name!==OCR)await caches.delete(name)
    await self.clients.claim()
  })())
})
// Pages prefer the network so a new release is picked up, but never leave the
// visitor waiting on a weak signal.
async function page(request){
  const path=new URL(request.url).pathname
  const saved=await caches.match(path.endsWith('/')?'./':path,{cacheName:APP})
  const live=fetch(request)
  if(!saved)return live
  let timer
  const slow=new Promise(done=>{timer=setTimeout(()=>done(saved),2500)})
  try{
    const answer=await Promise.race([live,slow])
    return answer.status>=500?saved:answer
  }catch{return saved}
  finally{clearTimeout(timer);live.catch(()=>{})}
}
// The label reader is 7 MB. It is stored the first time it is actually used.
async function reader(request){
  const cache=await caches.open(OCR)
  const saved=await cache.match(request)
  if(saved)return saved
  const answer=await fetch(request)
  if(answer.ok)await cache.put(request,answer.clone()).catch(()=>{})
  return answer
}
self.addEventListener('fetch',event=>{
  const {request}=event,url=new URL(request.url)
  if(request.method!=='GET'||url.origin!==location.origin)return
  if(request.mode==='navigate')event.respondWith(page(request))
  else if(url.pathname.endsWith('/ocr.js'))event.respondWith(reader(request))
  else event.respondWith(caches.match(request,{cacheName:APP}).then(saved=>saved||fetch(request)))
})
