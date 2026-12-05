(()=>{
const APP_V=30;
const $=s=>document.querySelector(s),E=new TextEncoder(),D=new TextDecoder();
const b64=u=>{let s="";u=new Uint8Array(u);for(let i=0;i<u.length;i++)s+=String.fromCharCode(u[i]);return btoa(s)};
const ub=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const fromUrl=s=>ub(s.replace(/-/g,"+").replace(/_/g,"/"));
const ITER=600000;
let KEY=null,SALT=null,timer=null;
async function derive(pw,salt){const m=await crypto.subtle.importKey("raw",E.encode(pw),"PBKDF2",false,["deriveKey"]);return crypto.subtle.deriveKey({name:"PBKDF2",salt,iterations:ITER,hash:"SHA-256"},m,{name:"AES-GCM",length:256},false,["encrypt","decrypt"])}
async function enc(key,data){const iv=crypto.getRandomValues(new Uint8Array(12));const c=await crypto.subtle.encrypt({name:"AES-GCM",iv},key,E.encode(data));return {i:b64(iv),c:b64(c)}}
async function dec(key,o){return D.decode(await crypto.subtle.decrypt({name:"AES-GCM",iv:ub(o.i)},key,ub(o.c)))}
window.VAULT={async put(n,val){if(!KEY)throw 0;localStorage.setItem("dk_"+n,val?JSON.stringify(await enc(KEY,val)):"")},async get(n){const c=localStorage.getItem("dk_"+n);if(!c||!KEY)return null;try{return await dec(KEY,JSON.parse(c))}catch(e){return null}},saveChat(html){clearTimeout(timer);timer=setTimeout(async()=>{if(!KEY)return;try{const o=await enc(KEY,html);localStorage.setItem("dc",JSON.stringify(o))}catch(e){}},400)},async bkEncrypt(txt){if(!KEY)throw new Error("locked");const o=await enc(KEY,txt);return {s:b64(SALT),i:o.i,c:o.c}},async bkDecrypt(o){if(!KEY)throw new Error("locked");if(!o||!o.i||!o.c)throw new Error("bad");return dec(KEY,o)},async bkDecryptPw(pw,o){if(!o||!o.i||!o.c||!o.s)throw new Error("bad");const k=await derive(String(pw),ub(o.s));return dec(k,o)}};

const idb=()=>new Promise((r,j)=>{const q=indexedDB.open("disha-vault",1);q.onupgradeneeded=()=>q.result.createObjectStore("a");q.onsuccess=()=>r(q.result);q.onerror=()=>j(q.error)});
async function idbPut(k,v){const d=await idb();return new Promise((r,j)=>{const t=d.transaction("a","readwrite");t.objectStore("a").put(v,k);t.oncomplete=()=>r();t.onerror=()=>j(t.error)})}
async function idbGet(k){const d=await idb();return new Promise((r,j)=>{const q=d.transaction("a").objectStore("a").get(k);q.onsuccess=()=>r(q.result);q.onerror=()=>j(q.error)})}
async function encBytes(key,buf){const iv=crypto.getRandomValues(new Uint8Array(12));const c=await crypto.subtle.encrypt({name:"AES-GCM",iv},key,buf);return {iv,c}}
function parseTar(u){const files=[];let p=0;while(p+512<=u.length){const h=u.subarray(p,p+512);if(h[0]===0)break;const name=D.decode(h.subarray(0,100)).replace(/\0.*$/,"");const size=parseInt(D.decode(h.subarray(124,136)).replace(/\0.*$/,"").trim()||"0",8);const type=String.fromCharCode(h[156]||48);p+=512;if(type==="0"||type==="\0")files.push({name,data:u.subarray(p,p+size)});p+=Math.ceil(size/512)*512}return files}
async function initAssets(){
  const btn=document.createElement("button");btn.id="astBtn";btn.textContent="الأصول";btn.style.cssText="background:none;border:none;color:#8696a0;font-family:inherit;font-size:13px;cursor:pointer;padding:6px 8px";
  const kb=$("#kbBtn");kb.parentNode.insertBefore(btn,kb);btn.style.marginInlineStart="auto";kb.style.marginInlineStart="0";
  const pn=document.createElement("div");pn.style.cssText="position:fixed;inset:0;background:#0b141a;z-index:20;display:none;overflow-y:auto;padding:14px;color:#e9edef;font-family:inherit";document.body.appendChild(pn);
  let files=null;
  btn.onclick=async()=>{pn.style.display="block";pn.innerHTML="<p style='color:#8696a0'>بفتح الأصول…</p>";
    try{if(!files){const o=await idbGet("a");if(!o){pn.innerHTML="<p>الأصول لسه مترفعتش على التطبيق. هتتضاف في التحديث الجاي.</p>";return}
      files=parseTar(new Uint8Array(await crypto.subtle.decrypt({name:"AES-GCM",iv:o.iv},KEY,o.c))).filter(f=>f.name!=="index.json")}
      const tot=files.reduce((a,f)=>a+f.data.length,0);
      pn.innerHTML="<button id='astX' style='background:#202c33;border:none;color:#e9edef;border-radius:8px;padding:4px 12px;font-family:inherit'>✕ قفل</button><h2 style='color:#00a884;font-size:16px;margin:10px 0'>أصول الشغل ("+files.length+" ملف، "+(tot/1048576).toFixed(1)+" MB)</h2><p style='color:#8696a0;font-size:12px;margin-bottom:8px'>كلها متشفرة ومتخزنة على موبايلك بس. دوس على أي ملف عشان تنزله.</p>";
      $("#astX").onclick=()=>pn.style.display="none";
      files.forEach(f=>{const b=document.createElement("button");b.style.cssText="display:flex;justify-content:space-between;width:100%;background:#202c33;border:none;color:#e9edef;border-radius:8px;padding:9px 12px;margin:4px 0;font-size:12.5px;font-family:inherit;direction:ltr";b.innerHTML="<span>"+f.name.replace(/</g,"&lt;")+"</span><span style='color:#8696a0'>"+(f.data.length/1024).toFixed(0)+" KB</span>";
        b.onclick=()=>{const u=URL.createObjectURL(new Blob([f.data]));const a=document.createElement("a");a.href=u;a.download=f.name.split("/").pop();a.click();setTimeout(()=>URL.revokeObjectURL(u),4000)};pn.appendChild(b)})
    }catch(e){pn.innerHTML="<p>حصلت مشكلة في فتح الأصول.</p>"}}}

let DEF=null;
window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();DEF=e;const b=$("#instBtn");if(b)b.style.display=""});
function installUI(host){
  const b=document.createElement("button");b.id="instBtn";b.textContent="تثبيت";b.style.cssText="background:#202c33;margin-top:4px;padding:9px 26px;font-size:14px";
  const h=document.createElement("p");h.id="instHint";h.style.cssText="font-size:12px;color:#8696a0;max-width:300px";
  b.onclick=async()=>{if(DEF){DEF.prompt();try{await DEF.userChoice}catch(e){}DEF=null}else{h.textContent="لو مفيش زرار تثبيت: دوس على النقط التلاتة فوق في كروم، وبعدين «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».";}};
  host.appendChild(b);host.appendChild(h);
  if(matchMedia("(display-mode: standalone)").matches)b.style.display="none"}
const err=t=>$("#lockErr").textContent=t||"";
function ask(title,text,second){$("#lockT").textContent=title;$("#lockP").textContent=text;$("#lp2").style.display=second?"":"none";$("#lp1").placeholder=second?"اختار كلمة سر":"كلمة السر";$("#lp1").value="";$("#lp2").value="";$("#lp1").focus()}

function patchRec(){
  const rb=$("#rbar");if(!rb)return;
  let s=$("#rsend");
  if(!s){s=document.createElement("button");s.id="rsend";s.innerHTML='<svg viewBox="0 0 24 24" width="21" height="21" fill="currentColor" aria-hidden="true"><path d="M2 21 23 12 2 3l0 7 15 2-15 2z"/></svg>';s.setAttribute("aria-label","إرسال");
    s.style.cssText="width:46px;height:46px;border-radius:50%;border:none;background:#00a884;color:#fff;font-size:20px;cursor:pointer;flex:none;display:flex;align-items:center;justify-content:center";rb.appendChild(s);
    const h=rb.querySelector(".hint");if(h)h.textContent="دوس على السهم للإرسال أو على السلة للإلغاء"}
  if(s._h)return;s._h=1;
  s.addEventListener("click",e=>{e.preventDefault();$("#mic").dispatchEvent(new PointerEvent("pointerdown",{bubbles:true,cancelable:true}))});
}
async function run(stored){
  let js=stored;
  try{const r=await fetch("app.js?v="+APP_V,{cache:"no-store"});if(r.ok){const t=await r.text();if(t&&t.length>800)js=t}}catch(e){}
  try{localStorage.removeItem("disha-app")}catch(e){}
  const lk=$("#lock");if(lk)lk.remove();
  (0,eval)(js);
  window.__vaultDone=1;window.dispatchEvent(new Event("DOMContentLoaded"));try{patchRec()}catch(e){}
}
async function openChat(){try{const c=localStorage.getItem("dc");if(c)window.__chat=await dec(KEY,JSON.parse(c))}catch(e){window.__chat=""}}
async function main(){
  if(window.__vaultStarted)return;window.__vaultStarted=1;
  if(!window.crypto||!crypto.subtle){ask("مساعد ديشا","المتصفح ده مش بيدعم التشفير. افتحه من كروم على اللينك الأصلي (https).",false);$("#lockGo").style.display="none";return}
  installUI($("#lock"));
  const stored=localStorage.getItem("dv");
  if(stored){
    const v=JSON.parse(stored);ask("مساعد ديشا","اكتب كلمة السر عشان تفتح.",false);
    const go=async()=>{err();$("#lockGo").disabled=true;try{const k=await derive($("#lp1").value,ub(v.s));let js=await dec(k,v);KEY=k;SALT=v.s;const um=location.hash.match(/k=([A-Za-z0-9_-]+)/);if(um){try{const r=await fetch("app.enc",{cache:"no-store"});const o=await r.json();const k1=await crypto.subtle.importKey("raw",fromUrl(um[1]),"AES-GCM",false,["decrypt"]);const nj=await dec(k1,o);const e2=await enc(k,nj);localStorage.setItem("dv",JSON.stringify({s:v.s,i:e2.i,c:e2.c}));js=nj}catch(e){}history.replaceState(null,"",location.pathname)}await openChat();await run(js);initAssets()}catch(e){err("كلمة السر غلط");$("#lockGo").disabled=false}};
    $("#lockGo").onclick=go;$("#lp1").onkeydown=e=>{if(e.key==="Enter")go()};return}
  const m=location.hash.match(/k=([A-Za-z0-9_-]+)/);
  if(!m){ask("مساعد ديشا","التطبيق ده مقفول. افتحه مرة واحدة من اللينك الأول اللي اتبعتلك عشان تختار كلمة السر.",false);$("#lockGo").style.display="none";$("#lp1").style.display="none";return}
  const k1=fromUrl(m[1]);history.replaceState(null,"",location.pathname);
  ask("أول مرة","اختار كلمة سر طويلة (٤ كلمات على الأقل). هتكتبها هنا على موبايلك بس، ومحدش يعرفها غيرك. لو نسيتها محدش يقدر يرجعها.",true);
  const go=async()=>{err();const a=$("#lp1").value,b=$("#lp2").value;if(a.length<12){err("كلمة السر قصيرة، ١٢ حرف على الأقل");return}if(a!==b){err("الكلمتين مش زي بعض");return}
   $("#lockGo").disabled=true;try{
    const r=await fetch("app.enc",{cache:"no-store"});const o=await r.json();
    const k=await crypto.subtle.importKey("raw",k1,"AES-GCM",false,["decrypt"]);const js=await dec(k,o);
    const salt=crypto.getRandomValues(new Uint8Array(16));const key=await derive(a,salt);const e2=await enc(key,js);
    try{const ar=await fetch("a.enc",{cache:"no-store"});if(ar.ok){const ab=new Uint8Array(await ar.arrayBuffer());const apt=await crypto.subtle.decrypt({name:"AES-GCM",iv:ab.subarray(0,12)},k,ab.subarray(12));const ae=await encBytes(key,apt);await idbPut("a",ae)}}catch(e){}
    localStorage.setItem("dv",JSON.stringify({s:b64(salt),i:e2.i,c:e2.c}));KEY=key;SALT=b64(salt);await openChat();await run(js);initAssets()
   }catch(e){err("اللينك ده مش شغال. اطلب لينك جديد.");$("#lockGo").disabled=false}};
  $("#lockGo").onclick=go;$("#lp2").onkeydown=e=>{if(e.key==="Enter")go()};
}
document.addEventListener("DOMContentLoaded",main);
if(document.readyState!=="loading")main();
})();
