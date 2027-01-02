const version="13.8.2", revision="6e7e34311ce6", sizes={
 "art/captains97.6b3ea9c48530.webp": 80274,
 "art/cities83.d86ab4b6e459.webp": 655330,
 "art/cover.f14762acb03a.webp": 397480,
 "art/epics.bdeb033cf8c4.webp": 221064,
 "art/faces.0653bc2f8ecf.webp": 386402,
 "art/faces10.ac8c4208ed62.webp": 35566,
 "art/faces11.d7aa8622017c.webp": 31452,
 "art/faces12.a0e61763e3ef.webp": 40534,
 "art/faces13.f358b55795d8.webp": 35088,
 "art/faces14.e24e5cedb0f1.webp": 32760,
 "art/faces15.12c241506a67.webp": 35870,
 "art/faces16.e1e0afb2140b.webp": 33238,
 "art/faces17.c53f2b01ac67.webp": 34642,
 "art/faces18.bc8782e4b182.webp": 33056,
 "art/faces19.d717e366e0e4.webp": 33362,
 "art/faces2.d289a93fa5fb.webp": 41070,
 "art/faces20.ff5d058f59e9.webp": 35980,
 "art/faces21.60211dac22a3.webp": 33932,
 "art/faces22.5130a9c84157.webp": 36306,
 "art/faces23.fcba1c8cbe79.webp": 37670,
 "art/faces24.6e11dcef4616.webp": 33290,
 "art/faces25.f55270464c3a.webp": 30876,
 "art/faces26.d767a17aa620.webp": 34508,
 "art/faces27.f94d64c3a1b6.webp": 34628,
 "art/faces28.f0843cc6a934.webp": 31862,
 "art/faces29.4e0a0dc3bf73.webp": 36008,
 "art/faces3.254b9f1fd7f6.webp": 31194,
 "art/faces30.8cdc0f895656.webp": 29424,
 "art/faces31.ab898276fe39.webp": 36534,
 "art/faces32.396732e9d112.webp": 37246,
 "art/faces33.03d91ce9ccbb.webp": 33812,
 "art/faces4.9582bb8cfbfe.webp": 32646,
 "art/faces5.1a05d8d89141.webp": 31560,
 "art/faces6.0ba4ed0e7501.webp": 36336,
 "art/faces7.b01ccbddde4c.webp": 35724,
 "art/faces8.d07b70501fbf.webp": 38062,
 "art/faces9.5be96e4bd420.webp": 34252,
 "art/field.fbf675229d5b.webp": 80278,
 "art/fields83.7321517ba1bf.webp": 511598,
 "art/frontierVista.7b477824d1b5.webp": 27830,
 "art/fullsea.cab892b0285b.webp": 62128,
 "art/marchers.77b577bcedc0.webp": 52948,
 "art/merits.21d7a225ebbc.webp": 127980,
 "art/mountain.54e2042c5e13.webp": 29294,
 "art/northCampaign.187d4ce54975.webp": 29156,
 "art/riverCampaign.ae013a07a763.webp": 24704,
 "art/sealsA.ca0ec7764f89.webp": 332360,
 "art/sealsB.b56e7d28f3eb.webp": 331176,
 "art/siegeVista.94a594801b78.webp": 36658,
 "art/silk.63aa34cd5efb.woff": 1302920,
 "art/studyHall.9611c0534ec4.webp": 21426,
 "art/tokens.7dc266f40f6a.webp": 483794,
 "art/tourney.f7a5f4166865.webp": 25504,
 "art/towns.492a36854a9f.webp": 62958,
 "art/townscape.10fd38ccfbdf.webp": 39154,
 "art/traitIcons.b9234471985d.webp": 107458,
 "art/tribunal.ce589868ebef.webp": 30906,
 "audio/arrows.a0977acb94cf.mp3": 6236,
 "audio/bazaar.0d6c9c13aaca.mp3": 115316,
 "audio/blades.4e9182a1cc0b.mp3": 13436,
 "audio/blast.daefdd9ad3bf.mp3": 14036,
 "audio/drill.8541be5517de.mp3": 13316,
 "audio/field.b07cbafc666d.mp3": 26276,
 "audio/fight.73ec9bd380ac.mp3": 260516,
 "audio/fire.fdf595b0d3e1.mp3": 14636,
 "audio/forge.cbddd6eee92a.mp3": 11756,
 "audio/gallop.bbb1dbbdc5e8.mp3": 20876,
 "audio/hall.60d383c99403.mp3": 11636,
 "audio/horn.a874aaa513d1.mp3": 13196,
 "audio/horse.1f0b6f8c1491.mp3": 12596,
 "audio/land.88f96d3de85d.mp3": 340556,
 "audio/market.c556c098501c.mp3": 5516,
 "audio/river.06fa13cf1aba.mp3": 31196,
 "audio/war.e0690363c9dd.mp3": 100676,
 "icon.png": 154778,
 "index.html": 1344046,
 "js/capture.634fad56e9be.js": 225014,
 "js/fengqi.0a83e8e6f233.js": 3114900,
 "js/three.ebcbdacfa59b.js": 687221,
 "manifest.webmanifest": 364,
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
