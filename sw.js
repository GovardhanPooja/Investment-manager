// Finance Manager service worker: lets the app open offline. Your data stays in the browser storage, not here.
const CACHE='finance-manager-v8';
const CORE=['./','./index.html','./manifest.webmanifest','./icons/icon-192.png','./icons/icon-512.png','./icons/apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const req=e.request; if(req.method!=='GET')return;
  const url=new URL(req.url);
  // Excel library: cache after first successful load so import works offline later
  if(url.hostname==='cdn.jsdelivr.net'){
    e.respondWith(caches.match(req).then(hit=>hit||fetch(req).then(res=>{const copy=res.clone();caches.open(CACHE).then(c=>c.put(req,copy));return res})));
    return;
  }
  if(url.origin!==location.origin)return;
  // Own files: try the network first so updates arrive, fall back to the saved copy offline
  e.respondWith(fetch(req).then(res=>{const copy=res.clone();caches.open(CACHE).then(c=>c.put(req,copy));return res}).catch(()=>caches.match(req).then(h=>h||caches.match('./index.html'))));
});

// ---- Due-payment reminders (background check) ----
// The app saves a list of upcoming due dates; this checks it and shows a notification, even when the app is closed.
// Chrome on Android runs it about twice a day for an installed app. iPhone does not support this.
function idbOpen(){return new Promise((res,rej)=>{const r=indexedDB.open('financeDue',1);r.onupgradeneeded=()=>r.result.createObjectStore('kv');r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)})}
function idbGet(db,k){return new Promise(r=>{const q=db.transaction('kv').objectStore('kv').get(k);q.onsuccess=()=>r(q.result);q.onerror=()=>r(undefined)})}
function idbPut(db,k,v){return new Promise(r=>{const t=db.transaction('kv','readwrite');t.objectStore('kv').put(v,k);t.oncomplete=()=>r();t.onerror=()=>r()})}
const rs=a=>'\u20b9'+Number(a).toLocaleString('en-IN');
function daysTo(iso){const t=new Date();t.setHours(0,0,0,0);const p=iso.split('-').map(Number);return Math.round((new Date(p[0],p[1]-1,p[2])-t)/86400000)}
function iso(d){return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function noteFor(g,items){
  const n=items.length,title=g==='overdue'?(n===1?'Overdue payment':n+' overdue payments'):g==='today'?(n===1?'Payment due today':n+' payments due today'):(items.every(x=>x.days===1)?(n===1?'Payment due tomorrow':n+' payments due tomorrow'):(n===1?'Payment due soon':n+' payments due soon'));
  const lines=items.slice(0,3).map(x=>x.title+' '+rs(x.amount)+(g==='soon'?' ('+(x.days===1?'tomorrow':'in '+x.days+' days')+')':''));if(n>3)lines.push('+'+(n-3)+' more');
  return {title,body:lines.join('\n')};
}
async function dueCheck(){
  const db=await idbOpen(),snap=await idbGet(db,'snap');
  if(!snap||!snap.notify||!Array.isArray(snap.items))return 0;
  if(self.Notification&&Notification.permission!=='granted')return 0;
  const items=snap.items.map(x=>Object.assign({},x,{days:daysTo(x.date)})),n=snap.days||0;
  const groups={overdue:items.filter(x=>x.days<0),today:items.filter(x=>x.days===0),soon:items.filter(x=>x.days>=1&&x.days<=n)};
  const day=iso(new Date()),done=(await idbGet(db,'notified'))||{};let shown=0;
  for(const g of ['overdue','today','soon']){
    if(!groups[g].length)continue;const key=day+'|'+g;if(done[key])continue;
    const m=noteFor(g,groups[g]);
    await self.registration.showNotification(m.title,{body:m.body,icon:'icons/icon-192.png',badge:'icons/favicon-32.png',tag:key,data:{url:'./'}});
    done[key]=1;shown++;
  }
  Object.keys(done).forEach(k=>{if(!k.startsWith(day))delete done[k]});
  await idbPut(db,'notified',done);return shown;
}
self.addEventListener('periodicsync',e=>{if(e.tag==='due-check')e.waitUntil(dueCheck())});
self.addEventListener('message',e=>{if(e.data==='due-check')e.waitUntil(dueCheck())});
self.addEventListener('notificationclick',e=>{
  e.notification.close();
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(list=>{for(const c of list){if('focus' in c)return c.focus()}return self.clients.openWindow('./')}));
});
