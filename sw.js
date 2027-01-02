const version="13.8.8", revision="3543b2925782", sizes={
 "art/captains97.e691f5817a34.webp": 180956,
 "art/cities83.d86ab4b6e459.webp": 655330,
 "art/cover.f14762acb03a.webp": 397480,
 "art/epics.c1b6bc860ddd.webp": 659702,
 "art/faces.0653bc2f8ecf.webp": 386402,
 "art/faces10.8361b7c35538.webp": 119322,
 "art/faces11.4e19a6caf785.webp": 114332,
 "art/faces12.72c4dc7c3e54.webp": 128420,
 "art/faces13.b984edf66251.webp": 118732,
 "art/faces14.5a497f2ee8b5.webp": 111048,
 "art/faces15.101514728b35.webp": 117452,
 "art/faces16.a7fefba663c4.webp": 113660,
 "art/faces17.92f4bc128e3b.webp": 116738,
 "art/faces18.7449cbba4003.webp": 108788,
 "art/faces19.7df604f00021.webp": 109386,
 "art/faces2.dff9f01fc363.webp": 103556,
 "art/faces20.83acc4351d87.webp": 115352,
 "art/faces21.469a13730a6a.webp": 110240,
 "art/faces22.1dfc54992fd4.webp": 111774,
 "art/faces23.86ee82dd9fd8.webp": 116306,
 "art/faces24.b2514c443603.webp": 107850,
 "art/faces25.c7e717f7fc6f.webp": 102430,
 "art/faces26.2b3d887f310f.webp": 109992,
 "art/faces27.02eedd2d0f16.webp": 111792,
 "art/faces28.a6c59ceb27a2.webp": 105394,
 "art/faces29.fdf562cbdd40.webp": 112776,
 "art/faces3.6c3b9167a43a.webp": 106226,
 "art/faces30.fe06ce856b73.webp": 103944,
 "art/faces31.9a47b6aa360f.webp": 116896,
 "art/faces32.fef369119f6e.webp": 120354,
 "art/faces33.e2533cac9aec.webp": 114300,
 "art/faces4.0c5b3a244564.webp": 108178,
 "art/faces5.612a470c3b44.webp": 105656,
 "art/faces6.ffe7b2b511ec.webp": 120190,
 "art/faces7.6ad18c98d540.webp": 120344,
 "art/faces8.8ede4c205441.webp": 123806,
 "art/faces9.4fb84ea17872.webp": 117578,
 "art/field.a8b024db7b99.webp": 444496,
 "art/fields83.7321517ba1bf.webp": 511598,
 "art/frontierVista.3fdaea2eb808.webp": 68324,
 "art/fullsea.1019c04f34b9.webp": 349106,
 "art/marchers.e5d3e0fcc567.webp": 223928,
 "art/merits.53d2f508dcf6.webp": 495024,
 "art/mountain.ebc2d5bd1e03.webp": 74734,
 "art/northCampaign.5e4dae6a2383.webp": 71094,
 "art/riverCampaign.e2d9b39a0ef2.webp": 62978,
 "art/sealsA.ca0ec7764f89.webp": 332360,
 "art/sealsB.b56e7d28f3eb.webp": 331176,
 "art/siegeVista.9ae32c8c4452.webp": 83634,
 "art/silk.63aa34cd5efb.woff": 1302920,
 "art/studyHall.990795f693b8.webp": 54262,
 "art/tokens.7dc266f40f6a.webp": 483794,
 "art/tourney.c395a534ccd6.webp": 63386,
 "art/towns.9d357aec0a00.webp": 328084,
 "art/townscape.f58826d3d008.webp": 88430,
 "art/traitIcons.efb4b3229df3.webp": 307116,
 "art/tribunal.00f2e54d6162.webp": 75752,
 "audio/arrows.9f304868f392.mp3": 8636,
 "audio/bazaar.ee8e2690eaab.mp3": 161348,
 "audio/blades.e05c9a4316c4.mp3": 18716,
 "audio/blast.1359708eb186.mp3": 19556,
 "audio/drill.54ffb6115dbd.mp3": 18548,
 "audio/field.844465ba61fb.mp3": 36692,
 "audio/fight.d1966ed212db.mp3": 728912,
 "audio/fire.59edc7d50c58.mp3": 20396,
 "audio/forge.d09ffbb7a37b.mp3": 16364,
 "audio/gallop.d8afd1e24a7f.mp3": 29132,
 "audio/hall.039524bd938c.mp3": 16196,
 "audio/horn.99d3b50eb2df.mp3": 18380,
 "audio/horse.5b572e6b481a.mp3": 17540,
 "audio/land.e8279c7a97d8.mp3": 953094,
 "audio/market.1618155a069b.mp3": 7628,
 "audio/river.772d4f67f144.mp3": 43580,
 "audio/war.498864a25f5b.mp3": 140852,
 "icon.png": 154778,
 "index.html": 1372175,
 "js/capture.f16b33715979.js": 225595,
 "js/fengqi.2e524f54033f.js": 3405967,
 "js/three.ebcbdacfa59b.js": 687221,
 "manifest.webmanifest": 364,
 "js/army-field.71ee72b39e4f.glb": 733768,
 "js/army-near.0932213f8470.glb": 1863852,
 "art/map.210d9a98a0d5.webp": 592660
};
const base = self.registration.scope
const pagesBuild=revision
const prefix = 'fengqi-static:' + base + ':'
const cacheName = prefix + revision + '-stable'
const urls = Object.keys(sizes)
const immutable=k=>/\.[a-f0-9]{12}\./.test(k)
async function asset(k){
 const url=absolute(k)
 const hit=await (await caches.open(cacheName)).match(url,{ignoreVary:true})
 if(hit||!immutable(k))return hit
 for(const key of await caches.keys())if(key.startsWith(prefix)&&key!==cacheName){
  const copy=await caches.match(url,{cacheName:key,ignoreVary:true})
  if(copy?.ok&&(await copy.clone().arrayBuffer()).byteLength===sizes[k])return copy
 }
}
// Keep one valid copy per URL and avoid reserving enough storage for two
// full editions. Never discard the previous shell while installing.
async function compact(active){
 const keep=new Set()
 const known=new Map(urls.map(k=>[absolute(k),k]))
 const stores=(await caches.keys()).filter(key=>key.startsWith(prefix))
 stores.sort((a,b)=>Number(b===cacheName)-Number(a===cacheName))
 for(const key of stores){
  const bucket=await caches.open(key)
  for(const request of await bucket.keys()){
   const url=request.url,k=known.get(url)
   if(!k||!immutable(k)){
    if(active&&(key!==cacheName||!k))await bucket.delete(request)
    continue
   }
   if(keep.has(url)){if(active||key===prefix+revision)await bucket.delete(request);continue}
   const entry=await bucket.match(request,{ignoreVary:true})
   if(entry?.ok&&(await entry.arrayBuffer()).byteLength===sizes[k])keep.add(url)
   else if(active)await bucket.delete(request)
  }
  if(active&&key!==cacheName&&!(await bucket.keys()).length)await caches.delete(key)
 }
}
function absolute(key){return new URL(key, base).href}
async function broadcast(state){
 const windows = await self.clients.matchAll({type:'window',includeUncontrolled:true})
 for (const w of windows) if(w.url.startsWith(base) && !w.url.slice(base.length).split(/[?#]/)[0].includes('/'))w.postMessage({version,revision,...state})
}
async function warm(){
 const cache=await caches.open(cacheName)
 let count=0
 const previous=(await caches.keys()).filter(k=>k.startsWith(prefix)&&k!==cacheName)
 const priority=k=>k==='index.html'?0:k.startsWith('js/')?1:k.startsWith('audio/')?3:2
 const jobs=urls.slice().sort((a,b)=>priority(a)-priority(b))
 async function worker(){
  while(jobs.length){
   const k=jobs.shift(), url=absolute(k)
   let response=await cache.match(url,{ignoreVary:true})
   if(response && (!response.ok || (await response.clone().arrayBuffer()).byteLength!==sizes[k]))response=undefined
   if(!response){
    const hashed=/\.[a-f0-9]{12}\./.test(k)
    // Unchanged content-addressed assets can be reused offline across releases.
    if(hashed)for(const key of previous)try{
     const hit=await caches.match(url,{cacheName:key,ignoreVary:true})
     if(hit && hit.ok && (await hit.clone().arrayBuffer()).byteLength===sizes[k]){
      response=hit;break
     }
    }catch{continue}
    if(!response)for(let n=0;n<6;n++){
     try{
      const bust='?release='+pagesBuild+'&attempt='+n+'&t='+Date.now()
      const documentURL=['index.html','play-now.html','./','index.html?v='+revision,'play-now.html'+bust,'index.html'+bust][n]
      response=await fetch(k==='index.html'?absolute(documentURL):n>1 ? url+bust : url,{cache:k==='index.html'?'no-store':hashed && !n?'no-cache':'no-store',credentials:'same-origin'})
      if(!response.ok || response.type==='opaque')throw Error('Unavailable')
      if(k==='index.html'){
       const html=await response.clone().text()
       if(!html.includes('name="fengqi-version" content="'+version+'"')||!html.includes('</html>')||!urls.filter(x=>x.startsWith('js/')).every(name=>html.includes(name)))throw Error('Different release')
      }else if(hashed && (await response.clone().arrayBuffer()).byteLength!==sizes[k])throw Error('Incomplete')
      // Avoid a partial CDN stream, Vary entries and content-encoding
      // metadata from the network response in the persistent copy.
      const data=await response.arrayBuffer()
      if(data.byteLength!==sizes[k])throw Error('Length mismatch')
      const headers=new Headers(response.headers)
      for(const name of ['content-encoding','content-length','vary','transfer-encoding'])headers.delete(name)
      await cache.put(url,new Response(data,{status:200,headers}))
      break
     }catch(e){
      if(e.name==='QuotaExceededError')throw Error(k+' · 浏览器离线空间已满，仍可在线游玩');if(n===5)throw Error(k+': '+e.message)
      await new Promise(resolve=>setTimeout(resolve,n===0?400:1600))
     }
    }
   }
   count++
   if(count<urls.length && count%3===1)await broadcast({count,total:urls.length})
  }
 }
 await Promise.all([worker(),worker(),worker()])
}
self.addEventListener('install',e=>e.waitUntil((async()=>{
 try {await compact(false);await warm();await self.skipWaiting()}
 catch(err){await broadcast({error:true,reason:String(err)});throw err}
})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 await self.clients.claim()
 await compact(true)
 await broadcast({ready:true})
})()))
self.addEventListener('message',e=>{
 if(e.data?.check!==version)return
 e.waitUntil((async()=>{
  try{
   const cache=await caches.open(cacheName)
   const keys=new Set((await cache.keys()).map(r=>r.url))
   for(const key of await caches.keys())if(key.startsWith(prefix)&&key!==cacheName){
    for(const r of await (await caches.open(key)).keys())if(immutable(r.url))keys.add(r.url)
   }
   if(!urls.every(k=>keys.has(absolute(k))))await warm()
   e.source?.postMessage({version,ready:true})
  }catch{e.source?.postMessage({version,error:true})}
 })())
})
// Keep the last complete offline copy. Check for a newer page on a live launch.
// Never serve a stale CDN response over a newer installed game.
async function launch(request,cached){
 if(!cached)return fetch(request)
 const ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),2600)
 try{
  const r=await fetch(request,{cache:'no-store',signal:ctrl.signal})
  if(!r.ok||r.status!==200)return cached
  const h=await r.clone().text(),m=h.match(/name="fengqi-version" content="([0-9.]+)"/)
  if(m&&m[1].localeCompare(version,'en',{numeric:true})>0&&h.includes('</html>')&&h.includes('./js/fengqi.'))return r
  return cached
 }catch{return cached}
 finally{clearTimeout(timer)}
}
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!e.request.url.startsWith(base))return
 const path=e.request.url.slice(base.length).split('?')[0]
 const k=(path===''||path==='play-now.html')?'index.html':path
 if(!Object.hasOwn(sizes,k))return
 e.respondWith((async()=>{
  const cached=await asset(k).catch(()=>null)
  if(k==='index.html')return launch(e.request,cached)
  if(cached)return cached
  return fetch(e.request)
 })())
})
