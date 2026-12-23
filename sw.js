'use strict'
// Offline copy of SKIN LAB's own files. Notes and photos never pass through here.
// The two versions below are written by tools/stamp.cjs. Do not edit by hand.
const APP='skinlab-app-cbe5dc891'
const OCR='skinlab-ocr-94e1d2048'
const CORE=["./","care.js?v=aa1fc8385","spots.js?v=c7ed4f1d4","studio.css?v=f56efaa37","care.css?v=6a69af62e","karte.css?v=1eb66e85c","path.css?v=c03ea6feb","path.js?v=532e68e3e","proof.js?v=ba540ba96","karte.js?v=68d9e9cf0","match.js?v=931d30f9d","diary.js?v=224bad7a9","routine.js?v=4f6a7fbd4","glass.js?v=115ada42b","notebook.js?v=71a57ced6","reader.js?v=50f47d47d","plus.js?v=c34b031e8","studio.js?v=d7241a44d","collection.webp","face.webp","icon-180.png","icon-192.png","icon-512.png","icon-maskable.png","legal.css","manifest.webmanifest","privacy.html","terms.html"]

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
