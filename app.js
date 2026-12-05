/* مساعد ديشا — المرحلة 2 (v9): شات حر بالعربي + رسايل صوتية مفهومة + سياق الشغل. كله على موبايله، مجاني بالكامل، مفيش أي فلوس */
const APP_V=32;try{window.__APP_V=APP_V}catch(e){}
const K = {
pages: {
 ushaq:{name:"عشاق الابتهالات",kind:"ريلز تواشيح",rules:["صورة 2K ثابتة واحدة بزوم-إن بطيء من Flow، ممنوع فيديو متحرك","طابِق وقت اليوم: ليل بليل ونهار بنهار (صور + مؤثرات + توشيح)","الصوت: التوشيح + مؤثرات خفيفة بس","كلمات على الشاشة بس لو متزامنة بالظبط، وإلا من غير نص","اللوجو الأبيض صغير في النص تحت","أقل من دقيقة (~30 ث)، نوّع التواشيح","كابشن + هاشتاجات + 3 تعليقات ثابتة + رد ديني على التعليقات","الجمعة ومناسبات: محتوى خاص"],tags:"#عشاق_الابتهالات #ابتهالات #تواشيح #دعاء #طمأنينة"},
 wamda:{name:"ومضة",kind:"موشن جرافيك ديني",rules:["كلمات تظهر كلمة كلمة بالبرتقالي على كحلي/أسود","خط Baloo Bhaijaan 2 ExtraBold، سطر واحد لكل كارت","نزول بالكلمة (drop in) بإحساس وزن، أول كلمة من اليمين","كلمات مهمة بتدرج لوني هادي، مكان وحجم الكارت بيتنوع","تباعد بين الكلمات ماش بين الحروف — الحروف العربية متتكسرش","كارت واحد على الشاشة، قطع نضيف بين الكروت","راوي راجل هادي بإحساس (المعتمد)، النص يمشي وراه كلمة كلمة","محتوى متنوع: حديث/حكمة/موعظة ماشروحة ببساطة، الحكمة من غير (رواه مسلم)","الأوترو الثابت + اللوجو الصغير على كل فيديو"],tags:"#ومضة #حديث #حكمة #دعاء #موشن_جرافيك"},
 hanet:{name:"هانت",kind:"دعاء مخصص بالأسماء",rules:["اسم الشخص كبير بالدهبي + دعاء قصير سطوره تظهر ورا بعض على غابة غامقة","ثابت تحت: اكتب اسم حد غالي عليك في التعليقات","خط وأسلوب العينة المعتمدة بالظبط بفكرتنا","أدعية عادية معروفة بس — ممنوع نص ديني مخترع","نسختين: مذكر (عليك/بتتمنى/تفرح) ومؤنث (عليكي/بتتمنيه/تفرحي)","الاسم يتكتب صح بالمدة (آيه)","اللوجو متحرك بنبضة توهج"],tags:"#هانت #دعاء #السنة_الجديدة"},
 minhena:{name:"من هنا مروا",kind:"قصص الأنبياء والصحابة",rules:["القصة على القرآن والسنة بدقة — ممنوع آيات في الفيديو","وشوش الأنبياء والصحابة متغطية بنور أبيض","راوي بيحكي والمشاهد توضح — مش شخصيات بتتكلم","الجودة فوق كل حاجة + هوك شاد (3 دقايق للطويل)","الصورة الأول وبعدين الحركة، برومبتات إنجليزي مفصلة","فيسبوك: 30 ث–2 د تغطي القصة + أوترو باسم الصفحة","يوتيوب: 10–20 د كل ~3 أيام، قصة كاملة (الأولى: سيدنا موسى)","2D شبه واقعي، وش فاضي، دقة تاريخية، عناصر منفصلة بانبثاق، حركة بشرية طبيعية"],tags:"#من_هنا_مروا #قصص_الصحابة"},
 rouh:{name:"روح العيلة",kind:"مسلسل عائلي Pixar 3D",rules:["شخصيات وأماكن وأصوات ثابتة من المراجع المعتمدة","عمودي 9:16، مشهد 10 ث (Flow) أو 15 ث (Grok/VidoGrid)","برومبت إنجليزي ثانية بثانية، من غير وصف ملامح (المرفقات مرجع)","لكل مشهد: صور شخصياته بس + صورة مكانه","واقعية واستمرارية صارمة، منطق فيزيائي، إيقاع هادي","الحوار جوة برومبت الحركة، كل شخصية كلامها بس، عامية مصرية سليمة","مفيش موسيقى — مؤثرات طبيعية + فراش تواشيح اختياري","السكريبت والشخصيات يتعرضوا على ديشا قبل التوليد","ممنوع كتابة حلقة 1 — اللوجو فوق شمال"],tags:"#روح_العيلة #الحاجة_أم_مصطفى"}
},
general:["أي تصرف خارجي (نشر/إرسال/حذف/فلوس) = إذن صريح من مصطفى لكل مرة — الاستثناء الوحيد: صفحة عشاق الابتهالات","مفيش افتراض موافقة: أوقف ووضّح الفعل والسبب والمكان واستنى تأكيد","المجاني تمام — أي كريدت أو فلوس: دقة وتأكيد الأول","التنفيذ بالحرف زي الطلب + التأكد من نوع الناتج قبل التوليد","البرومبتات إنجليزي — الكلام مع مصطفى عامية مصرية","التسليم HD، وللحفظ: مستند","أي فورمات جديد: سكريبت/عينة تتعرض عليه الأول"],
schedule:"ومضة: فيديو كل 3 ساعات عن طريق ميوز · عشاق الابتهالات: لايف على مدار اليوم عن طريق ميوز مع مطابقة وقت اليوم · من هنا مروا يوتيوب: كل ~3 أيام · تقرير يومي لمصطفى",
handoff:"التسليم لميوز = الفيديو + الكابشن + الهاشتاجات + اسم الصفحة. مفيش نشر لأي صفحة تانية غير عشاق من غير إذن ديشا لكل مرة."
};

const $=s=>document.querySelector(s), chat=$("#chat"), inp=$("#inp");
const CHIPS=["الأوامر","ومضة: حديث عن الصبر","هانت لاسم آيه (بنت)","عشاق دلوقتي","قصة من هنا مروا","حلقة روح العيلة","المواعيد","القوانين"];
const WORKP=[["كابشن","اكتبلي كابشن جاهز للنشر"],["هاشتاجات","اكتبلي هاشتاجات مناسبة"],["سكريبت ٣٠ ث","اكتبلي سكريبت ريلز ٣٠ ثانية مشهد مشهد"],["٥ أفكار","اقترحلي ٥ أفكار جديدة"],["٥ عناوين","اقترحلي ٥ عناوين"]];
async function curPage(){
 if(!AI.pg){try{const v=await window.VAULT.get("pg");AI.pg=(v&&K.pages[v])?String(v):"wamda"}catch(e){AI.pg="wamda"}}
 const id=(AI.pg&&K.pages[AI.pg])?AI.pg:Object.keys(K.pages)[0];
 const p=K.pages[id];
 return {id:id,name:p.name,kind:p.kind};
}
function hhmm(t){const d=new Date(t||Date.now());return String(d.getHours()).padStart(2,"0")+":"+String(d.getMinutes()).padStart(2,"0")}
function dayKey(t){const d=new Date(t);return d.getFullYear()+"-"+d.getMonth()+"-"+d.getDate()}
function dayLabel(t){try{return new Date(t).toLocaleDateString("ar-EG",{weekday:"long",day:"numeric",month:"long"})}catch(e){return ""}}
function stamp(el){
 try{
  if(!el||el.classList.contains("day"))return;
  const t=el.dataset.ts?parseInt(el.dataset.ts,10):Date.now();
  if(!el.dataset.ts)el.dataset.ts=String(t);
  const last=[...chat.querySelectorAll(".day")].pop();
  if(!last||last.dataset.day!==dayKey(t)){
   const dv=document.createElement("div");dv.className="day";dv.dataset.day=dayKey(t);dv.textContent=dayLabel(t);
   chat.insertBefore(dv,el);
  }
  if(!el.querySelector(":scope > .ts")){const sp=document.createElement("span");sp.className="ts";sp.textContent=hhmm(t);el.appendChild(sp)}
 }catch(e){}
}
/* ===== v28: شات متخزن منظم + نسخة احتياطية مشفرة ===== */
const CAP_STORE=1000,CAP_DOM=300;
let HIST=[],SHOW=CAP_DOM;
function safeRich(x){const e=escH(String(x));return e.replace(/&lt;(\/?)(b|i|br)\s*\/?&gt;/gi,"<$1$2>")}
function copyTxt(t,btn){
 const done=()=>{if(!btn)return;const o=btn.textContent;btn.textContent="اتنسخ";setTimeout(()=>{try{btn.textContent=o}catch(e){}},1200)};
 const fb=()=>{try{const ta=document.createElement("textarea");ta.value=t;ta.style.cssText="position:fixed;top:-40px;opacity:0";document.body.appendChild(ta);ta.select();document.execCommand("copy");ta.remove();done()}catch(e){}};
 try{if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(done,fb);else fb()}catch(e){fb()}}
function addSpeak(d,t){
 if(!t)return null;
 const b=document.createElement("button");b.className="copy";b.textContent="اسمع";b.style.marginTop="5px";b.dataset.speak=t;
 d.appendChild(document.createElement("br"));d.appendChild(b);
 const c=document.createElement("button");c.className="copy";c.textContent="انسخ";c.style.marginTop="5px";c.style.marginInlineStart="6px";
 c.onclick=()=>copyTxt(t,c);d.appendChild(c);
 return b}
function botNode(m,quiet){
 const d=document.createElement("div");d.className="msg bot";
 if(m.h){d.innerHTML=safeRich(m.h)}else{d.textContent=m.t}
 if(m.t){d.dataset.raw=m.t;addSpeak(d,m.t)}
 d.dataset.ts=String(m.ts||Date.now());d._m=m;chat.appendChild(d);
 if(!quiet){stamp(d);scroll();save()}
 return d}
function meNode(m,quiet){const d=document.createElement("div");d.className="msg me";d.textContent=m.t;d.dataset.ts=String(m.ts||Date.now());d._m=m;chat.appendChild(d);if(!quiet){stamp(d);scroll();save()}return d}
function pkgNode(m,quiet){
 const d=document.createElement("div");d.className="pkg";
 const h=document.createElement("h3");h.textContent=(m.p&&m.p.title)||"";d.appendChild(h);
 ((m.p&&m.p.blocks)||[]).forEach(b=>{const w=document.createElement("div");w.className="blk";w.textContent=String(b.t||"");d.appendChild(w);
  if(b.copy!==false){const c=document.createElement("button");c.className="copy";c.textContent="انسخ";c.dataset.cp=String(b.t||"");d.appendChild(c)}});
 d.dataset.ts=String(m.ts||Date.now());d._m=m;chat.appendChild(d);
 if(!quiet){stamp(d);scroll();save()}
 return d}
function renderH(m,quiet){if(m.r==="me")return meNode(m,quiet);if(m.r==="pkg")return pkgNode(m,quiet);return botNode(m,quiet)}
function pushH(m){m.ts=m.ts||Date.now();HIST.push(m);if(HIST.length>CAP_STORE)HIST.splice(0,HIST.length-CAP_STORE);return m}
function addMe(t){return meNode(pushH({r:"me",t:String(t),ts:Date.now()}))}
function addBot(t){return botNode(pushH({r:"bot",t:String(t),h:String(t),ts:Date.now()}))}
function addBotRaw(t){return botNode(pushH({r:"bot",t:String(t),h:"",ts:Date.now()}))}
function addPkg(title,blocks){return pkgNode(pushH({r:"pkg",ts:Date.now(),p:{title:String(title),blocks:(blocks||[]).map(b=>({t:String(b.t),copy:b.copy!==false}))}}))}
function trimChat(){try{while(chat.children.length>CAP_DOM+2){const f=chat.firstElementChild;if(!f||f.classList.contains("more"))break;chat.removeChild(f)}}catch(e){}}
function save(){try{trimChat();let arr=HIST.slice(-CAP_STORE);let js=JSON.stringify(arr);while(js.length>1800000&&arr.length>50){arr=arr.slice(Math.ceil(arr.length*0.25));js=JSON.stringify(arr)}window.VAULT.saveChat(js)}catch(e){}}
function renderAll(){
 chat.innerHTML="";
 const start=Math.max(0,HIST.length-SHOW);
 HIST.slice(start).forEach(m=>renderH(m,true));
 [...chat.children].forEach(n=>stamp(n));
 if(start>0){const b=document.createElement("button");b.className="copy more";b.style.cssText="margin:2px auto 8px";b.textContent="عرض الأقدم ("+start+")";
  b.onclick=()=>{SHOW+=300;renderAll()};chat.insertBefore(b,chat.firstChild)}
 scroll()}
function cleanMsg(m){
 try{
  if(!m||typeof m!=="object")return null;
  const r=(m.r==="me"||m.r==="pkg")?m.r:"bot";
  const ts=(typeof m.ts==="number"&&isFinite(m.ts))?m.ts:Date.now();
  if(r==="pkg"){const p=m.p||{};const blocks=Array.isArray(p.blocks)?p.blocks.filter(b=>b&&typeof b.t==="string").slice(0,40).map(b=>({t:b.t.slice(0,6000),copy:b.copy!==false})):[];return {r:"pkg",ts:ts,p:{title:String(p.title||"").slice(0,200),blocks:blocks}}}
  const t=typeof m.t==="string"?m.t.slice(0,6000):"";
  if(!t)return null;
  if(r==="me")return {r:"me",t:t,ts:ts};
  const h=(typeof m.h==="string")?m.h.slice(0,12000):"";
  return {r:"bot",t:t,h:h,ts:ts};
 }catch(e){return null}}
function migrateLegacy(html){
 const out=[];
 try{
  const doc=new DOMParser().parseFromString(String(html),"text/html");
  [...doc.body.children].forEach(n=>{
   if(n.classList.contains("day"))return;
   const ts=parseInt(n.getAttribute("data-ts")||"",10)||Date.now();
   if(n.classList.contains("msg")){
    const c=n.cloneNode(true);[...c.querySelectorAll(".ts,button,br")].forEach(x=>x.remove());
    const t=(c.textContent||"").trim();if(!t)return;
    out.push({r:n.classList.contains("me")?"me":"bot",t:t,h:"",ts:ts});
   }else if(n.classList.contains("pkg")){
    const ti=(n.querySelector("h3")||{}).textContent||"";
    const blocks=[...n.querySelectorAll(".blk")].map(b=>({t:(b.textContent||""),copy:true}));
    out.push({r:"pkg",ts:ts,p:{title:ti,blocks:blocks}});
   }
  });
 }catch(e){}
 return out.slice(-CAP_STORE)}
function load(){
 try{
  const raw=window.__chat;if(!raw)return;
  const str=String(raw).trim();
  if(str.charAt(0)==="["){let arr=null;try{arr=JSON.parse(str)}catch(e){}
   if(Array.isArray(arr)){HIST=arr.map(cleanMsg).filter(Boolean).slice(-CAP_STORE);SHOW=CAP_DOM;renderAll();return}}
  if(str.charAt(0)==="<"){HIST=migrateLegacy(str).map(cleanMsg).filter(Boolean);SHOW=CAP_DOM;renderAll();return}
 }catch(e){}}
function scroll(){chat.scrollTop=chat.scrollHeight}

function hanetPkg(name,fem){
 const voc=fem?"عليكي":"عليك", wish=fem?"بتتمنيه":"بتتمنى", joy=fem?"وتفرحي":"وتفرح";
 addPkg("باكدج هانت — "+name+" ("+(fem?"مؤنث":"مذكر")+")",[
  {t:"سطور الدعاء (تظهر واحد ورا واحد):\nاللهم اجعل سنة "+name+" الجديدة أجمل من اللي فاتت\nاللهم ارزق "+name+" راحة البال وكل حاجة "+wish+"\nاللهم فرّج همّ "+name+" "+joy+" من حيث لا يحتسب\nهانت "+voc+"… الفرج قريب"},
  {t:"الثوابت على الشاشة:\nفوق: لوجو هانت (متحرك بنبضة توهج)\nتحت: اكتب اسم حد غالي عليك في التعليقات\nالخلفية: غابة غامقة — الاسم كبير بالدهبي"},
  {t:"كابشن مقترح:\nدعاء لـ "+name+" للسنة الجديدة 🤲 هانت والفرج قريب\n"+K.pages.hanet.tags},
  {t:"قواعد ثابتة:\n- أدعية عادية معروفة بس، مفيش نص ديني مخترع\n- خط وأسلوب العينة المعتمدة\n- الصيغة: "+(fem?"مؤنث (عليكي/بتتمنيه/تفرحي)":"مذكر (عليك/بتتمنى/تفرح)")+"\n- الاسم يتكتب صح بالمدة لو فيها مد"},
  {t:"جاهز يتبعت لدنيا تبني الفيديو — والنشر مستنى إذنك يا ديشا.",copy:false}
 ]);
}
function wamdaPkg(topic){
 addPkg("باكدج ومضة",[
  {t:"الموضوع: "+topic+"\n\nقسم الكلام لكروت، سطر واحد لكل كارت، جمل قصيرة. الراوي المعتمد يقرأ والنص ينزل كلمة كلمة وراه."},
  {t:"مواصفات التنفيذ:\n"+K.pages.wamda.rules.map(r=>"- "+r).join("\n")},
  {t:"الأوترو الثابت:\nلو الفيديو عجبك، اعمل متابعة لصفحة ومضة وشاركه مع غيرك\nقال رسول الله صلّى الله عليه وسلّم: مَن دَلَّ على خيرٍ فله مِثلُ أجرِ فاعِلِه (رواه مسلم)"},
  {t:"كابشن مقترح:\nومضة نور في يومك 🤍 "+topic+"\n"+K.pages.wamda.tags},
  {t:"التسليم: لميوز على ومضة (كل 3 ساعات) — ولو الفورمات جديد، السكريبت يتعرض على ديشا الأول."}
 ]);
}
function ushaqPkg(){
 const h=new Date().getHours(), night=h>=18||h<5;
 addPkg("باكدج عشاق الابتهالات — "+(night?"ليلي":"نهاري"),[
  {t:"دلوقتي "+(night?"ليل":"نهار")+" — يبقى: صورة "+(night?"ليلية (سما ونجوم، ظلمة هادية)":"نهارية (ريف وزرع وشمس)")+" + مؤثرات "+(night?"صصرة وهوا ليل":"عصافير وهوا")+" + توشيح "+(night?"ليلي":"نهاري")+"."},
  {t:"المواصفات:\n"+K.pages.ushaq.rules.map(r=>"- "+r).join("\n")},
  {t:"التعليقات الثابتة (3) على كل فيديو:\n1- اللهم صلِّ وسلم وبارك على سيدنا محمد\n2- اللهم افتح بيني وبين رزقي فتحاً يسيراً\n3- لكل من تصله هذه الرسالة: فرج الله همك وقضى حاجتك"},
  {t:"كابشن مقترح:\nاللهم طمئن قلوبنا 🤍\n"+K.pages.ushaq.tags},
  {t:"النشر: لايف عن طريق ميوز — الصفحة دي الوحيدة اللي النشر فيها تلقائي بإذنك القديم."}
 ]);
}
function rulesMsg(p){return "<b>"+p.name+"</b> ("+p.kind+"):\n• "+p.rules.join("\n• ")}
/* ===== v27: تنسيق الردود الطويلة + طابور الرسايل بدون نت ===== */
function escH(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}
function paragraphize(t){
 const s=String(t).replace(/\r/g,"");
 if(s.indexOf("\n")>=0||s.length<260)return s;
 const parts=s.split(/(?<=[.!؟…])\s+/);if(parts.length<3)return s;
 const out=[];let buf="";
 for(const p of parts){buf=buf?buf+" "+p:p;if(buf.length>=170){out.push(buf);buf=""}}
 if(buf)out.push(buf);
 return out.join("\n\n")}
function fmtMsg(t){
 const raw=paragraphize(t);const lines=raw.split("\n");
 const inl=s=>escH(s).replace(/\*\*([^*\n]{1,90})\*\*/g,"<b>$1</b>");
 let out="",prevEmpty=true;
 for(let i=0;i<lines.length;i++){
  let L=lines[i].trim();
  if(!L){prevEmpty=true;continue}
  const isB=/^[-•*]\s+/.test(L);
  L=L.replace(/^[-•*]\s+/,"");
  if(out)out+=prevEmpty?"<br><br>":"<br>";
  out+=(isB?"• ":"")+inl(L);
  prevEmpty=false;
 }
 return out}
const OQ="oq";
function oqGet(){try{const a=JSON.parse(localStorage.getItem(OQ)||"[]");return Array.isArray(a)?a:[]}catch(e){return[]}}
function oqSet(a){try{localStorage.setItem(OQ,JSON.stringify(a.slice(-15)))}catch(e){}}
function oqPush(t){const a=oqGet();a.push(t);oqSet(a)}
function oqFlush(){
 if(!navigator.onLine)return;
 const a=oqGet();if(!a.length)return;
 oqSet([]);
 addBot("النت رجع. هبعت الرسالة اللي كانت مستنية.");
 a.forEach((t,i)=>setTimeout(()=>reply(t),400+i*300))}
addEventListener("online",oqFlush);

function reply(raw){
 const t=raw.trim(), l=t.toLowerCase();
 if(/^(ال)?أوامر|اوامر|ساعدني|مساعدة|help/.test(l)){addBot("أوامرني كده:\n\n<b>ومضة:</b> اكتب «ومضة:» وبعدها الموضوع — أطلعلك باكدج كامل (تقسيم كروت + مواصفات + أوترو + كابشن)\n<b>هانت:</b> «هانت لاسم أحمد (ولد)» أو «(بنت)» — أطلع سطور الدعاء مظبوطة مذكر/مؤنث\n<b>عشاق:</b> «عشاق دلوقتي» — باكدج حسب الوقت (ليل/نهار)\n<b>قصة:</b> «قصة من هنا مروا» — قواعد القصص\n<b>روح العيلة:</b> «حلقة روح العيلة»\n<b>معلومات:</b> «المواعيد»، «القوانين»، «الصفحات»\n\nكل اللي أطلعه جاهز يتنسخ ويتبعت لدنيا أو ميوز — ومفيش نشر من غير إذنك.");return}
 if(/هانت|هانيت/.test(t)){
  const m=t.match(/لاسم\s+([^\s(]+)/); const name=m?m[1]:null;
  const fem=/بنت|مؤنث/.test(t)||(name&&/ة|ه$|ى|آيه|اية/.test(name)&&!/محمد|أحمد|احمد|مصطفى|حماده/.test(name));
  if(!name){addBot("قولي الاسم كده: «هانت لاسم آيه (بنت)» أو «هانت لاسم محمد (ولد)»");return}
  hanetPkg(name,fem);return}
 if(/ومضة|ومضه/.test(t)){const m=t.match(/ومض[ةه][:：]?\s*(.+)/);const topic=m&&m[1].trim()?m[1].trim():null;
  if(!topic){addBot("اكتب الموضوع كده: «ومضة: حديث عن الصبر» أو «ومضة: حكمة عن الكلمة الطيبة»");return}
  wamdaPkg(topic);return}
 if(/عشاق|تواشيح|توشيح/.test(t)){ushaqPkg();return}
 if(/من هنا|قص[ةه]|صحاب[ةي]|أنبياء|انبياء/.test(t)){addBot(rulesMsg(K.pages.minhena));return}
 if(/روح العيل[ةه]|روح_العيل[ةه]|حلق[ةه]/.test(t)){addBot(rulesMsg(K.pages.rouh));return}
 if(/مواعيد|جدول|النشر/.test(t)&&!/صفح/.test(t)){addBot("<b>المواعيد الحالية:</b>\n"+K.schedule+"\n\n<b>التسليم:</b> "+K.handoff);return}
 if(/قوانين|قواعد|لوائح/.test(t)){addBot("<b>القوانين العامة:</b>\n• "+K.general.join("\n• "));return}
 if(/صفحات|الصفحات/.test(t)){addBot("صفحاتك اللي أنا فاهمها:\n• <b>عشاق الابتهالات</b> — تواشيح\n• <b>ومضة</b> — موشن جرافيك ديني\n• <b>هانت</b> — دعاء بالأسماء\n• <b>من هنا مروا</b> — قصص الأنبياء والصحابة\n• <b>روح العيلة</b> — المسلسل العائلي\n\nاكتب اسم أي صفحة أجيبلك قواعدها.");return}
 for(const k of ["ushaq","wamda","hanet","minhena","rouh"]) if(t.includes(K.pages[k].name)){addBot(rulesMsg(K.pages[k]));return}
 askAI(t);
}

function demo(){hanetPkg("آيه",true);wamdaPkg("حديث عن الصبر")}
addEventListener("DOMContentLoaded",()=>{
 load();
 if(!chat.children.length){addBot("أهلاً يا ديشا، أنا مساعد ديشا، مساعدك الشخصي لشغل الصفحات — مجاني وليك انت بس.\n\nافهم أوامر محددة دلوقتي: باكدجات فيديوهات جاهزة لومضة وهانت وعشاق وقصص من هنا مروا، وقواعد ومواعيد الصفحات.\n\nاكتب «الأوامر» أو دوس على اقتراح تحت.")}
 CHIPS.forEach(c=>{const b=document.createElement("button");b.className="chip";b.textContent=c;b.onclick=()=>{send(c)};$("#chips").appendChild(b)});
 const pgBtn=document.createElement("button");pgBtn.className="chip";pgBtn.style.background="#005c4b";pgBtn.style.fontWeight="700";
 const paintPg=async()=>{try{const p=await curPage();pgBtn.textContent="الصفحة: "+p.name}catch(e){pgBtn.textContent="الصفحة"}};
 pgBtn.onclick=async()=>{const ks=Object.keys(K.pages);const p=await curPage();const nx=ks[(ks.indexOf(p.id)+1)%ks.length];AI.pg=nx;try{await window.VAULT.put("pg",nx)}catch(e){};paintPg()};
 paintPg();$("#chips").appendChild(pgBtn);
 WORKP.forEach(w=>{const b=document.createElement("button");b.className="chip";b.textContent=w[0];
  b.onclick=async()=>{const p=await curPage();send(w[1]+" لصفحة «"+p.name+"» ("+p.kind+") بنفس قواعدها ولهجتها، ومختصر.")};
  $("#chips").appendChild(b)});
 $("#send").onclick=()=>send(); inp.addEventListener("keydown",e=>{if(e.key==="Enter")send()});
 $("#kbBtn").onclick=()=>{$("#kb").classList.add("open");buildKb()};
 $("#kb").onclick=e=>{if(e.target.id==="kb"||e.target.id==="kbClose")$("#kb").classList.remove("open")};
 if(location.hash==="#demo")demo();
});
function send(preset){const v=preset||inp.value;if(!v.trim())return;
 if(!navigator.onLine){addMe(v);if(!preset)inp.value="";oqPush(v.trim());addBot("مفيش نت دلوقتي. سجلت الرسالة وهرد عليها أول ما النت يرجع لوحده.");return}
 addMe(v);if(!preset)inp.value="";setTimeout(()=>reply(v),350)}
function buildKb(){const b=$("#kbBody");b.innerHTML="";Object.values(K.pages).forEach(p=>{const s=document.createElement("div");s.className="sec";s.innerHTML="<h4>"+p.name+" — "+p.kind+"</h4><ul>"+p.rules.map(r=>"<li>"+r+"</li>").join("")+"</ul>";b.appendChild(s)});const g=document.createElement("div");g.className="sec";g.innerHTML="<h4>القوانين العامة</h4><ul>"+K.general.map(r=>"<li>"+r+"</li>").join("")+"</ul>";b.appendChild(g);const sc=document.createElement("div");sc.className="sec";sc.innerHTML="<h4>المواعيد</h4><ul><li>"+K.schedule+"</li></ul>";b.appendChild(sc); const bk=document.createElement("div");bk.className="sec";
 bk.innerHTML="<h4>النسخة الاحتياطية</h4>";
 const bkw=document.createElement("div");bkw.style.cssText="font-size:11.5px;color:#ffcc80;line-height:1.8;margin-bottom:8px";bkw.textContent="النسخة بتتشفّر بكلمة السر بتاعتك، ومفتاح جوجل مش جواها — لو رجعتها على موبايل تاني هتحط المفتاح تاني. الشات بيتحفظ لآخر ١٠٠٠ رسالة، والشاشة بتعرض آخر ٣٠٠؛ لو عايز الأقدم دوس «عرض الأقدم». خلي الملف على موبايلك ومتبعتوش لحد.";bk.appendChild(bkw);
 const bkr=document.createElement("div");bkr.style.cssText="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:6px";
 const be=document.createElement("button");be.className="copy";be.style.marginTop="0";be.textContent="نزّل نسخة";
 const bi=document.createElement("button");bi.className="copy";bi.style.marginTop="0";bi.textContent="استرجع من ملف";
 const fin=document.createElement("input");fin.type="file";fin.accept="application/json,.json";fin.style.display="none";
 bkr.appendChild(be);bkr.appendChild(bi);bkr.appendChild(fin);bk.appendChild(bkr);
 const bst=document.createElement("div");bst.style.cssText="font-size:11.5px;color:#8696a0;line-height:1.8";bk.appendChild(bst);
 be.onclick=async()=>{be.disabled=true;bst.style.color="#8696a0";bst.textContent="بجهز الملف…";
  try{const nm=await bkExport();bst.style.color="#00a884";bst.textContent="اتنزل: "+((nm&&nm.name)||"")}catch(e){bst.style.color="#ff8a80";bst.textContent="مقدرتش أعمل النسخة: "+String((e&&e.message)||e)}
  be.disabled=false};
 bi.onclick=()=>{fin.value="";fin.click()};
 fin.onchange=()=>{const f=fin.files&&fin.files[0];if(!f)return;
  bst.style.color="#8696a0";bst.textContent="بقرا الملف…";
  const fr=new FileReader();
  fr.onload=async()=>{const txt=String(fr.result||"");
   let ok=false;try{const o=JSON.parse(txt);ok=!!(o&&o.app==="disha"&&o.enc&&o.enc.c)}catch(e){}
   if(!ok){bst.style.color="#ff8a80";bst.textContent="الملف ده مش نسخة من مساعد ديشا.";return}
   if(!confirm("الاسترجاع هيستبدل الشات اللي على الموبايل باللي في الملف. تكمل؟")){bst.style.color="#8696a0";bst.textContent="اتلغى الاسترجاع، مفيش حاجة اتغيرت.";return}
   const msg=await bkImport(txt);bst.textContent=msg;bst.style.color=msg.indexOf("اتسترجع")===0?"#00a884":"#ff8a80";if(msg.indexOf("اتسترجع")===0)setTimeout(()=>{try{location.reload()}catch(e){}},1200)};
  fr.onerror=()=>{bst.style.color="#ff8a80";bst.textContent="مقدرتش أقرا الملف."};
  fr.readAsText(f)};
 b.appendChild(bk);
 const au=document.createElement("div");au.className="sec";
 au.innerHTML="<h4>الصوت</h4>";
 const hn=document.createElement("div");hn.style.cssText="font-size:12px;color:#ffcc80;line-height:1.8;margin-bottom:8px";hn.textContent=TTS_HONEST;au.appendChild(hn);
 const tw=document.createElement("div");tw.style.cssText="display:flex;align-items:center;gap:8px;margin-bottom:6px";
 const tl=document.createElement("span");tl.style.cssText="font-size:13px";tl.textContent="اتكلم لوحدي بعد كل رد";
 const tb=document.createElement("button");tb.className="copy";tb.style.marginTop="0";tb.textContent="مقفول";
 tw.appendChild(tl);tw.appendChild(tb);au.appendChild(tw);
 const paint=v=>{tb.textContent=v?"مفتوح":"مقفول";tb.style.background=v?"#00a884":""};
 autoOn().then(paint);
 tb.onclick=async()=>{const on=await autoOn();AI.auto=!on;try{await window.VAULT.put("autospk",AI.auto?"1":"0")}catch(e){};paint(AI.auto)};
 const wr=document.createElement("div");wr.style.cssText="display:flex;align-items:center;gap:8px;margin-bottom:6px";
 const wt=document.createElement("span");wt.style.cssText="font-size:13px";wt.textContent="لما صوت جوجل يتأخر";
 const wb=document.createElement("button");wb.className="copy";wb.style.marginTop="0";wb.textContent="أستنى جوجل";
 wr.appendChild(wt);wr.appendChild(wb);au.appendChild(wr);
 const paintW=v=>{wb.textContent=v?"أستنى جوجل":"صوت الموبايل بسرعة";wb.style.background=v?"#00a884":""};
 waitGoogle().then(paintW);
 wb.onclick=async()=>{const cur=await waitGoogle();AI.wg=!cur;try{await window.VAULT.put("ttswait",AI.wg?"1":"0")}catch(e){};paintW(AI.wg)};
 const st=document.createElement("div");st.style.cssText="font-size:11.5px;color:#8696a0;line-height:1.8;margin:4px 0 10px";st.textContent="الافتراضي إني أستنى صوت جوجل لحد ١٢ ثانية وأقولك «بيتجهز…». لو مش عايز تستنى، اختار «صوت الموبايل بسرعة» وهبدّل لصوت الموبايل بعد ثانيتين. الصوت بيتخزن على الموبايل بعد أول مرة، فالتاني فوري.";au.appendChild(st);
 const chosen=document.createElement("div");chosen.style.cssText="font-size:11.5px;color:#00a884;margin-bottom:8px";au.appendChild(chosen);
 const rows=[];
 const paintChosen=async()=>{const cv=await voiceNow();rows.forEach(r=>{const on=(r.v===cv);r.pick.textContent=on?"مختار ✓":"اختار";r.pick.style.background=on?"#00a884":""});const f=TTSV.filter(x=>x.v===cv)[0];chosen.textContent=f?("صوتي دلوقتي: "+f.n):""};
 TTSV.forEach(vv=>{
  const row=document.createElement("div");row.style.cssText="display:flex;align-items:center;gap:8px;margin-bottom:8px";
  const nm=document.createElement("b");nm.style.cssText="font-size:13px;min-width:48px";nm.textContent=vv.n;
  const ds=document.createElement("span");ds.style.cssText="font-size:11.5px;color:#8696a0;flex:1;line-height:1.6";ds.textContent=vv.d;
  const pb=document.createElement("button");pb.className="copy";pb.style.marginTop="0";pb.textContent="جرب";
  const pk=document.createElement("button");pk.className="copy";pk.style.marginTop="0";pk.textContent="اختار";
  pb.onclick=async()=>{const smp="أهلاً يا ديشا، أنا مساعدتك في شغل الصفحات. بصوت شبه صوتك، بس أنا مش إنت.";
   if(vv.v==="device"){aiSpeak(smp);ds.textContent=vv.d+" · صوت الموبايل";return}
   pb.disabled=true;pb.textContent="…";ds.style.color="#8696a0";ds.textContent="بنجهز الصوت من جوجل…";
   let o={};try{o=await ttsAudio(smp,vv.v)}catch(e){o={err:"exception"}}
   pb.disabled=false;pb.textContent="جرب";
   if(o.err){ds.textContent=(o.tries&&o.tries.length)?o.tries.join(" · "):"مقدرتش أطلع صوت";ds.style.color="#ff8a80";return}
   playBlob(o.blob);ds.textContent=vv.d+" · "+(o.model||"Gemini")+(o.cached?" · محفوظ":"")};
  pk.onclick=async()=>{AI.voice=vv.v;try{await window.VAULT.put("voice",vv.v)}catch(e){};paintChosen()};
  row.appendChild(nm);row.appendChild(ds);row.appendChild(pb);row.appendChild(pk);au.appendChild(row);
  rows.push({v:vv.v,pick:pk});
 });
 paintChosen();
 b.appendChild(au);
;const vr=document.createElement("div");vr.className="sec";vr.style.background="none";vr.style.color="#8696a0";vr.style.fontSize="12px";vr.textContent="الإصدار "+APP_V;b.appendChild(vr)}


/* ===== WhatsApp-style attachments + voice notes. كله متخزن على موبايلك بس (IndexedDB) ومبيترفعش لأي حتة ===== */
const IC={play:'<svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>',pause:'<svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true"><path d="M6 5h4v14H6zM14 5h4v14h-4z"/></svg>'};
const DB={db:null,open(){return new Promise(r=>{const q=indexedDB.open("disha-media",1);q.onupgradeneeded=()=>q.result.createObjectStore("m");q.onsuccess=()=>{DB.db=q.result;r()};q.onerror=()=>r()})},
 put(id,v){return new Promise(r=>{if(!DB.db)return r();const t=DB.db.transaction("m","readwrite");t.objectStore("m").put(v,id);t.oncomplete=r;t.onerror=r})},
 get(id){return new Promise(r=>{if(!DB.db)return r();const q=DB.db.transaction("m").objectStore("m").get(id);q.onsuccess=()=>r(q.result);q.onerror=()=>r()})}};
const NOTE="استلمتها وحفظتها على موبايلك بس، مفيش حاجة اترفعت لأي حتة. الصوت بس اللي بسمعه وأرد عليه دلوقتي — الصور والفيديوهات والملفات لسه محفوظة من غير تحليل.";
function fmt(s){s=Math.round(s||0);return Math.floor(s/60)+":"+String(s%60).padStart(2,"0")}
function bars(){let h="";for(let i=0;i<28;i++)h+='<i style="height:'+(4+Math.round(Math.abs(Math.sin(i*1.7)*12+Math.cos(i*.6)*6)))+'px"></i>';return h}
function mediaBubble(id,kind,name,dur){
 const d=document.createElement("div");d.className="msg me media";d.dataset.mid=id;d.dataset.kind=kind;
 if(kind==="voice")d.innerHTML='<div class="vn"><button class="pl">'+IC.play+'</button><div class="wv">'+bars()+'</div><span class="du">'+fmt(dur)+'</span><audio preload="metadata"></audio></div><div class="tm">رسالة صوتية</div>';
 else if(kind==="image")d.innerHTML='<img alt=""><div class="tm"></div>';
 else if(kind==="video")d.innerHTML='<video controls playsinline preload="metadata"></video><div class="tm"></div>';
 else d.innerHTML='<a class="file" download="'+name.replace(/"/g,"")+'"><span>'+name.replace(/</g,"")+'</span></a>';
 return d}
function hydrate(d,blob){const u=URL.createObjectURL(blob),k=d.dataset.kind;
 if(k==="voice"){const au=d.querySelector("audio"),pl=d.querySelector(".pl"),du=d.querySelector(".du"),wv=d.querySelector(".wv");au.src=u;
  au.onloadedmetadata=()=>{if(isFinite(au.duration))du.textContent=fmt(au.duration)};
  au.ontimeupdate=()=>{const p=au.currentTime/(au.duration||1);[...wv.children].forEach((b,i)=>b.classList.toggle("on",i/wv.children.length<p))};
  au.onended=()=>{pl.innerHTML=IC.play;[...wv.children].forEach(b=>b.classList.remove("on"))};
  pl.onclick=()=>{if(au.paused){document.querySelectorAll("audio").forEach(x=>x.pause());au.play();pl.innerHTML=IC.pause}else{au.pause();pl.innerHTML=IC.play}};
  au.onpause=()=>{pl.innerHTML=IC.play}}
 else if(k==="image")d.querySelector("img").src=u;
 else if(k==="video")d.querySelector("video").src=u;
 else d.querySelector("a").href=u}
async function sendMedia(blob,kind,name,dur){
 const id="m"+Date.now()+Math.random().toString(36).slice(2,6);
 await DB.put(id,{blob,kind,name,dur});
 const d=mediaBubble(id,kind,name,dur);hydrate(d,blob);chat.appendChild(d);scroll();save();
 if(kind==="voice")aiVoice(blob);else setTimeout(()=>addBot(NOTE),500)}
async function restore(){await DB.open();for(const d of chat.querySelectorAll("[data-mid]")){const r=await DB.get(d.dataset.mid);if(r)hydrate(d,r.blob);else d.querySelector(".tm,a")&&(d.classList.add("gone"))}}
addEventListener("DOMContentLoaded",()=>{
 const bar=$("#bar"),mic=$("#mic"),fi=$("#file"),cancel=$("#cancel"),rt=$("#rtime");
 restore();
 inp.addEventListener("input",()=>bar.classList.toggle("typing",inp.value.trim().length>0));
 $("#send").addEventListener("click",()=>bar.classList.remove("typing"));
 $("#attach").onclick=()=>fi.click();
 fi.onchange=()=>{[...fi.files].forEach(f=>{const k=f.type.startsWith("image/")?"image":f.type.startsWith("video/")?"video":f.type.startsWith("audio/")?"voice":"file";sendMedia(f,k,f.name,0)});fi.value=""};
 let rec=null,chunks=[],t0=0,tick=null,locked=false,cancelled=false,stream=null;
 async function start(){
  if(!navigator.mediaDevices||!window.MediaRecorder){addBot("المتصفح ده مش بيدعم التسجيل الصوتي. افتحه من كروم.");return}
  try{stream=await navigator.mediaDevices.getUserMedia({audio:true})}catch(e){addBot("محتاج تسمح للميكروفون عشان أسجل. من إعدادات الموقع في كروم اختار السماح للميكروفون.");return}
  chunks=[];cancelled=false;locked=false;rec=new MediaRecorder(stream);
  rec.ondataavailable=e=>e.data.size&&chunks.push(e.data);
  rec.onstop=()=>{stream.getTracks().forEach(t=>t.stop());clearInterval(tick);bar.classList.remove("recording");mic.classList.remove("rec");
   const dur=(Date.now()-t0)/1000;if(!cancelled&&dur>=0.6)sendMedia(new Blob(chunks,{type:rec.mimeType||"audio/webm"}),"voice","voice",dur);rec=null};
  t0=Date.now();rec.start();bar.classList.add("recording");mic.classList.add("rec");rt.textContent="0:00";
  tick=setInterval(()=>{const el=(Date.now()-t0)/1000;rt.textContent=fmt(el);if(el>120&&rec){rec.stop()}},250)}
 let downAt=0;
 mic.addEventListener("pointerdown",async e=>{e.preventDefault();if(rec){rec.stop();return}downAt=Date.now();await start()});
 mic.addEventListener("pointerup",()=>{if(rec&&Date.now()-downAt>700)rec.stop();else if(rec)locked=true});
 cancel.onclick=()=>{cancelled=true;rec&&rec.stop()};
});

/* ===== المرحلة 2: ذكاء اصطناعي مجاني (Gemini) — شات حر + رسايل صوتية مفهومة. المفتاح متخزن مشفّر على موبايلك بس ===== */
const AI={key:null,model:null,hist:[],busy:false};
const AI_WARN="تنبيه: النسخة المجانية من Gemini ممكن جوجل تستخدم الكلام اللي بيتبعتلها في تحسين منتجاتها. متكتبش هنا أي حاجة شخصية أو أسرار. شغل الصفحات بس.";
const PERSONA="إنتِ «مساعد ديشا»، مساعدة شخصية لمصطفى (ديشا) في شغل صفحات الفيديوهات الدينية. اتكلمي بالعامية المصرية بصيغة المؤنث (أنا مساعدة، بكتب، جاهزة، مقدرش)، قصير ومباشر وودود زي واتساب. ساعده في الأفكار والكابشنز والهاشتاجات وصياغة الباكدجات حسب قواعد الصفحات اللي تحت. متخترعش أحاديث أو آيات أو معلومات دينية: لو مش متأكدة قولي كده واطلبي المراجعة. متنفذش أي نشر أو إرسال أو فلوس، دي بإذنه هو بس. لو الكلام شخصي أو سري قوليله ما يكتبهوش هنا. متطلبيش منه بيانات شخصية، ولو كتب حاجة شخصية ردي رد قصير ولفّيه على شغل الصفحات.\n\nخلّي ردودك قصيرة: من سطرين لأربع سطور، إلا لو هو طلب تفاصيل.\n\nقواعد الشغل:\n"+JSON.stringify({pages:K.pages,general:K.general,schedule:K.schedule,handoff:K.handoff});
const MSG_RATE="عديت الحد المجاني بتاع جوجل دلوقتي. استنى دقيقة كده وجرب تاني.";
const MSG_KEY="المفتاح مش شغال. دوس على «الذكاء» فوق وحط مفتاح مجاني جديد من aistudio.google.com.";
const MSG_NET="النت وقع أو الاتصال اتقطع. اتأكد من النت وجرب تاني.";
const MSG_GEN="جوجل مرجعتش رد دلوقتي. جرب تاني بعد شوية.";
const MSG_BUSY="جوجل مزحوم دلوقتي على كل الموديلات المجانية. استنى ثانيتين وجرب تاني.";
const MSG_EMPTY="مقدرتش أفهم الرد. جرب تصيغ كلامك بطريقة تانية.";
const MSG_NOKEY="مش فاهم الأمر ده من الأوامر الجاهزة. لو عايز إجابة على أي سؤال بالعربي، دوس على «الذكاء» فوق وحط مفتاح جوجل المجاني مرة واحدة (مجاني ومن غير كارت)، وبعدها هرد على أي كلام تكتبه.";
const AUDIO_PROMPT="دي رسالة صوتية من ديشا. اسمعها كويس وافهم اللي اتقال فيها. ردّ بالشكل ده بالظبط ومفيش أي كلام تاني:\nالسمع: (نص اللي قاله بالعامية المصرية زي ما هو، من غير زيادة ولا شرح)\nالرد: (ردك عليه كمساعد ديشا بنفس أسلوبك وقواعد الشغل اللي فوق)";
function aiLoadKey(){return (async()=>{try{AI.key=await window.VAULT.get("gk")}catch(e){}})()}
const FALLBACK=["gemini-3.8-flash","gemini-3.7-flash","gemini-3.6-flash","gemini-3.5-flash","gemini-3.5-flash-lite","gemini-3.1-flash-lite","gemini-2.5-flash","gemini-2.5-flash-lite"];
const MURL=id=>"https://generativelanguage.googleapis.com/v1beta/models/"+id+":generateContent";
AI.bad={};AI.lastUrl="";AI.disc="";AI.avail=[];AI.tries=[];
function aiVer(x){const m=String(x).match(/gemini-([\d.]+)/);return m?parseFloat(m[1]):0}
function aiFilter(ids){
 const bad=/tts|image|transcribe|computer-use|preview|embedding|aqa|vision/i;
 const ok=ids.filter(x=>!bad.test(x)&&x!=="gemini-4-argon");
 const flash=ok.filter(x=>/flash/.test(x)).sort((a,b)=>aiVer(b)-aiVer(a));
 const rest=ok.filter(x=>!/flash/.test(x)).sort((a,b)=>aiVer(b)-aiVer(a));
 return flash.concat(rest)}
async function aiPick(){
 if(AI.mdl)return AI.mdl;
 try{const c=await window.VAULT.get("mdl");if(c&&String(c).trim()){AI.mdl=String(c).trim();AI.disc="cached: "+AI.mdl;return AI.mdl}}catch(e){}
 AI.disc="";AI.avail=[];
 try{
  const r=await fetch("https://generativelanguage.googleapis.com/v1beta/models?pageSize=1000",{headers:{"x-goog-api-key":AI.key}});
  AI.disc="ListModels HTTP "+r.status;
  let j={};
  if(r.ok){
   j=await r.json();
   const all=(j.models||[]);
   const gen=all.filter(m=>(m.supportedGenerationMethods||[]).includes("generateContent")).map(m=>String(m.name).replace(/^models\//,""));
   AI.avail=aiFilter(gen);
   AI.disc+=" · "+all.length+" total · "+gen.length+" generateContent · pick="+(AI.avail[0]||"none");
  }else{
   try{j=await r.json()}catch(e){}
   AI.disc+=" · "+((j.error&&j.error.status)||"")+" · "+String((j.error&&j.error.message)||"").slice(0,120);
  }
 }catch(e){AI.disc="ListModels exception: "+String((e&&e.message)||e)}
 const cands=AI.avail.length?AI.avail:FALLBACK;
 AI.avail=cands;AI.mdl=cands[0];
 return AI.mdl}
const SURL=id=>"https://generativelanguage.googleapis.com/v1beta/models/"+id+":streamGenerateContent?alt=sse";
async function aiStream(model,body,onDelta){
 const r=await fetch(SURL(model),{method:"POST",headers:{"Content-Type":"application/json","x-goog-api-key":AI.key},body:JSON.stringify(body)});
 if(!r.ok||!r.body){let j={};try{j=await r.json()}catch(e){};return {r:r,j:j,txt:""}}
 const rd=r.body.getReader(),dec=new TextDecoder();let buf="",txt="";
 while(true){
  let ck;try{ck=await Promise.race([rd.read(),new Promise((_,rj)=>setTimeout(()=>rj(new Error("idle")),25000))])}catch(e){try{rd.cancel()}catch(_){};break}
  if(ck.done)break;
  buf+=dec.decode(ck.value,{stream:true});
  let i;
  while((i=buf.indexOf("\n"))>=0){
   const line=buf.slice(0,i).trim();buf=buf.slice(i+1);
   if(!line||line.indexOf("data:")!==0)continue;
   const d=line.slice(5).trim();if(!d||d==="[DONE]")continue;
   let j={};try{j=JSON.parse(d)}catch(e){continue}
   const parts=(((j.candidates||[])[0]||{}).content||{}).parts||[];
   const t=parts.map(p=>p.text||"").join("");
   if(t){txt+=t;try{onDelta(txt)}catch(e){}}
  }
 }
 return {r:r,j:{},txt:txt}
}
async function aiCall(parts,contents,onDelta){
 AI.tries=[];AI.lastUrl="";
 let first=null;
 try{first=await aiPick()}catch(e){AI.disc+=" · pick exception: "+String((e&&e.message)||e)}
 const all=(first?[first].concat(AI.avail.filter(x=>x!==first)):FALLBACK.slice());
 const cands=all.slice(0,6);
 const nap=ms=>new Promise(r=>setTimeout(r,ms));
 let last=null,seen429=false,seen503=false,net=0;const dead={};
 for(let pass=0;pass<3;pass++){
  if(pass===1)await nap(600);
  if(pass===2)await nap(1500);
  const list=(pass===0?cands:cands.slice(0,3)).filter(m=>!dead[m]);
  if(!list.length)break;
  for(const model of list){
   AI.lastUrl=MURL(model);
   const mk=fast=>{const b={systemInstruction:{parts:[{text:PERSONA}]},contents:contents||[{role:"user",parts:parts}]};if(fast)b.generationConfig={thinkingConfig:{thinkingBudget:0}};return b};
   let r=null,j={},txt="",fast=true;
   for(let attempt=0;attempt<2;attempt++){
    try{
     if(onDelta){const s=await aiStream(model,mk(fast),onDelta);r=s.r;j=s.j;txt=s.txt}
     else{const ac=(typeof AbortController!=="undefined")?new AbortController():null;const to=setTimeout(()=>{try{if(ac)ac.abort()}catch(e){}},45000);try{r=await fetch(MURL(model),{method:"POST",headers:{"Content-Type":"application/json","x-goog-api-key":AI.key},body:JSON.stringify(mk(fast)),signal:ac?ac.signal:undefined})}finally{clearTimeout(to)};try{j=await r.json()}catch(e){}}
    }catch(e){AI.tries.push(model+" -> network · "+String((e&&e.message)||e).slice(0,50));r=null;net=1;break}
    if(r&&r.ok)break;
    if(fast&&r&&r.status===400&&/thinking/i.test(JSON.stringify(j||{}))){fast=false;continue}
    break;
   }
   if(net)break;
   if(!r)continue;
   const st=(j&&j.error&&(j.error.status||""))||"";
   AI.tries.push(model+" -> "+r.status+(st?" "+st:"")+(pass?(" · محاولة "+(pass+1)):"")+(j&&j.error&&j.error.message?" · "+String(j.error.message).slice(0,50):"")+(txt?" · "+txt.length+" حرف":""));
   if(r.ok){AI.mdl=model;try{await window.VAULT.put("mdl",model)}catch(e){};return {r:r,j:j,model:model,txt:txt}}
   last={r:r,j:j,model:model};
   if(r.status===404||st==="NOT_FOUND"){dead[model]=1;if(model===first){try{await window.VAULT.put("mdl","")}catch(e){}}continue}
   if(r.status===429||st==="RESOURCE_EXHAUSTED"){seen429=true;continue}
   if(r.status===503||st==="UNAVAILABLE"||r.status>=500){seen503=true;continue}
   return last;
  }
  if(net)break;
  if(!(seen429||seen503))break;
 }
 if(!last)return net?{r:{ok:false,status:0},j:{error:{status:"NET",message:"network"}},net:true}:{r:null,j:null};
 if(seen429&&seen503){last={r:{ok:false,status:429},j:{error:{status:"RESOURCE_EXHAUSTED",message:"quota and busy"}}}}
 else if(seen429){last={r:{ok:false,status:429},j:{error:{status:"RESOURCE_EXHAUSTED",message:"all candidates quota-limited"}}}}
 else if(seen503){last={r:{ok:false,status:503},j:{error:{status:"UNAVAILABLE",message:"all candidates busy"}}}}
 return last}
function aiText(j){
 const c=(j&&j.candidates&&j.candidates[0])||null;if(!c)return "";
 const fr=c.finishReason||"";if(fr==="SAFETY"||fr==="PROHIBITED_CONTENT"||fr==="BLOCKLIST")return "الكلام ده مقدرش أرد عليه. جرب تصيغه بطريقة تانية.";
 const p=(c.content&&c.content.parts)||[];return p.map(x=>x.text||"").join("").trim()}
function aiErrMsg(r,j){
 if(r&&(r.status===0))return MSG_NET;
 const st=(j&&j.error&&(j.error.status||""))||"";const body=JSON.stringify(j||{});
 if(/all candidates (busy|quota)/.test(String((j&&j.error&&j.error.message)||"")))return MSG_BUSY;
 if(r.status===429||/RESOURCE_EXHAUSTED|quota|rate limit/i.test(st))return MSG_RATE;
 if(r.status===401||r.status===403)return MSG_KEY;
 if(r.status===400&&/API key|API_KEY_INVALID|api key/i.test(body))return MSG_KEY;
 if(r.status===404||st==="NOT_FOUND")return MSG_MODEL;
 return MSG_GEN}
const MSG_MODEL="الموديل ده مش متاح للمفتاح بتاعك. جرب تاني بعد شوية أو حط مفتاح تاني من «الذكاء».";
function aiDetail(r,j){
 if(r&&r.status===0)return "مفيش اتصال بالنت";
 let s="HTTP "+((r&&r.status)||"?");
 if(j&&j.error){s+=" · "+(j.error.status||"")+" · "+String(j.error.message||"").slice(0,180)}
 return s}
function addBotErr(msg,detail,retry){
 const d=addBotRaw(msg);
 const b=document.createElement("button");b.className="copy det";b.textContent="تفاصيل";b.style.marginTop="5px";
 b.setAttribute("onclick","var q=this.parentElement.querySelector('.detbody');if(q){q.style.display=(q.style.display==='none'||!q.style.display)?'block':'none'}");
 const p=document.createElement("div");p.className="detbody";p.style.cssText="display:none;margin-top:6px;font-size:11px;color:#8696a0;direction:ltr;text-align:left;word-break:break-word";
 p.textContent=detail||"";
 d.appendChild(document.createElement("br"));d.appendChild(b);d.appendChild(p);
 if(typeof retry==="function"){const rb=document.createElement("button");rb.className="copy";rb.textContent="جرب تاني";rb.style.marginTop="5px";rb.style.marginInlineStart="6px";rb.onclick=()=>{if(rb.disabled)return;rb.disabled=true;rb.textContent="بحاول…";try{retry()}catch(e){}};d.appendChild(rb)}
 scroll();save();return d}

/* ===== الصوت: Gemini TTS ===== */
const BKEYS=["gk","voice","autospk","ttswait","pg","mdl","ttsm"];
function dlFile(name,text){
 const b=new Blob([text],{type:"application/json"});
 const u=URL.createObjectURL(b);const a=document.createElement("a");
 a.href=u;a.download=name;document.body.appendChild(a);a.click();
 setTimeout(()=>{try{a.remove();URL.revokeObjectURL(u)}catch(e){}},2000);
}
async function bkExport(){
 const o={app:"disha",v:2,at:new Date().toISOString(),keys:{},chat:HIST.slice(-CAP_STORE)};
 for(const k of BKEYS){if(k==="gk")continue;try{const v=await window.VAULT.get(k);if(v!==null&&v!==undefined&&v!=="")o.keys[k]=v}catch(e){}}
 const e=await window.VAULT.bkEncrypt(JSON.stringify(o));
 const d=new Date();const nm="disha-backup-"+d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")+".json";
 const json=JSON.stringify({app:"disha",v:2,at:o.at,enc:e});
 dlFile(nm,json);
 return {name:nm,json:json};
}
async function bkImport(txt){
 let f=null;try{f=JSON.parse(String(txt))}catch(e){return "الملف مش سليم."}
 if(!f||typeof f!=="object"||f.app!=="disha")return "الملف ده مش نسخة من مساعد ديشا.";
 if(!f.enc||typeof f.enc!=="object"||typeof f.enc.i!=="string"||typeof f.enc.c!=="string"||typeof f.enc.s!=="string")return "النسخة ناقصة أو مش متشفرة.";
 let inner=null;
 try{inner=JSON.parse(await window.VAULT.bkDecrypt(f.enc))}catch(e){return "مقدرتش أفتح النسخة — غالبًا معمولة بكلمة سر تانية."}
 if(!inner||typeof inner!=="object"||inner.app!=="disha")return "جوه الملف مش نسخة صالحة.";
 let n=0;
 const ks=(inner.keys&&typeof inner.keys==="object")?inner.keys:{};
 for(const k of BKEYS){if(k==="gk")continue;if(typeof ks[k]==="string"&&ks[k]!==""){try{await window.VAULT.put(k,ks[k]);n++}catch(e){}}}
 let cn=0;
 if(Array.isArray(inner.chat)){const clean=inner.chat.map(cleanMsg).filter(Boolean).slice(-CAP_STORE);cn=clean.length;
  try{await window.VAULT.saveChat(JSON.stringify(clean));window.__chat=JSON.stringify(clean)}catch(e){}}
 if(!n&&!cn)return "النسخة فيها إعدادات من غير شات.";
 return "اتسترجع "+(n?n+" إعداد":"")+(cn?(n?" و":"")+cn+" رسالة":"")+" — هعمل تحديث.";
}
const TTSV=[
 {n:"صوت الموبايل",v:"device",d:"صوت الموبايل العربي، بيشتغل فورًا ومن غير إنترنت (الافتراضي)."},
 {n:"صوت ١",v:"Aoede",d:"دافي وهادي، الأقرب لطريقتك في الكلام."},
 {n:"صوت ٢",v:"Kore",d:"واضح وحازم، مناسب للأوامر والتعليمات."},
 {n:"صوت ٣",v:"Leda",d:"شبابي وخفيف، أسرع شوية."},
 {n:"صوت ٤",v:"Zephyr",d:"ناعم وهادي، مريح في الكلام الطويل (اللي اخترته)."},
 {n:"صوت ٥",v:"Callirrhoe",d:"دافي وفيه ابتسامة، ودود أكتر."}
];
const TTS_FB=["gemini-2.5-flash-preview-tts","gemini-2.5-pro-preview-tts"];
const TTS_HONEST="الصوت ده مش صوتك الأصلي. دي مساعدة بتتكلم بصوت شبه صوتك، والنبرة ممكن تختلف. اللي يسمعها مش هيسمعك إنت.";
AI.ttsm=null;AI.ttsTries=[];AI.voice=null;AI.auto=null;AI.wg=null;AI.pfOff=false;
async function ttsPick(){
 if(AI.ttsm)return [AI.ttsm];
 try{const c=await window.VAULT.get("ttsm");if(c&&String(c).trim()){AI.ttsm=String(c).trim();return [AI.ttsm]}}catch(e){}
 let ids=[];
 try{
  const r=await fetch("https://generativelanguage.googleapis.com/v1beta/models?pageSize=1000",{headers:{"x-goog-api-key":AI.key}});
  if(r.ok){const j=await r.json();ids=(j.models||[]).filter(m=>(m.supportedGenerationMethods||[]).includes("generateContent")).map(m=>String(m.name).replace(/^models\//,"")).filter(x=>/tts/i.test(x))}
 }catch(e){}
 const c=ids.slice().sort((a,b)=>aiVer(b)-aiVer(a));
 return (c.length?c:TTS_FB).slice(0,4)
}
async function ttsCall(text,voice,sig){
 AI.ttsTries=[];
 const cands=await ttsPick();let last=null;
 for(const m of cands){
  const body={contents:[{role:"user",parts:[{text:text}]}],generationConfig:{responseModalities:["AUDIO"],speechConfig:{voiceConfig:{prebuiltVoiceConfig:{voiceName:voice}}}}};
  let r=null,j={};
  try{r=await fetch(MURL(m),{method:"POST",headers:{"Content-Type":"application/json","x-goog-api-key":AI.key},body:JSON.stringify(body),signal:sig})}
  catch(e){AI.ttsTries.push(m+" -> network");continue}
  try{j=await r.json()}catch(e){}
  if(r.ok){
   const parts=(((j.candidates||[])[0]||{}).content||{}).parts||[];
   const inl=parts.map(p=>p.inlineData).filter(Boolean)[0];
   if(inl&&inl.data){
    const mt=String(inl.mimeType||"audio/L16;rate=24000");
    const rate=+(String(mt).match(/rate=(\d+)/)||[])[1]||24000;
    AI.ttsm=m;try{await window.VAULT.put("ttsm",m)}catch(e){}
    AI.ttsTries.push(m+" -> تمام · "+mt);
    return {data:inl.data,rate:rate,model:m};
   }
   AI.ttsTries.push(m+" -> رد من غير صوت");
  }else{AI.ttsTries.push(m+" -> "+aiDetail(r,j))}
  last={r:r,j:j};
  if(r.status===404||r.status===429||r.status===503||r.status>=500)continue;
  break;
 }
 return {err:last?aiErrMsg(last.r,last.j):MSG_GEN,detail:last?aiDetail(last.r,last.j):""}
}
function pcm16wav(b64,rate){
 const bin=atob(b64),n=bin.length>>1,pcm=new Int16Array(n);
 for(let i=0;i<n;i++){let v=bin.charCodeAt(i*2)|(bin.charCodeAt(i*2+1)<<8);if(v>32767)v-=65536;pcm[i]=v}
 return wavBytes(pcm,rate||24000)
}
function h32(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return (h>>>0).toString(36)}
async function waitGoogle(){
 if(AI.wg!==null&&AI.wg!==undefined)return AI.wg;
 try{const v=await window.VAULT.get("ttswait");AI.wg=(String(v)!=="0");return AI.wg}catch(e){}
 AI.wg=true;return true
}
async function prefetch0(text){
 try{
  if(!AI.key||AI.pfOff)return;
  const vv=await voiceNow();if(vv==="device")return;
  const c=chunkText(text)[0];if(!c)return;
  const o=await ttsAudio(c,vv);
  if(o&&o.err&&/quota|429|403|PERMISSION/i.test(String((o.detail||"")+JSON.stringify(o.tries||[]))))AI.pfOff=true;
 }catch(e){}
}
async function voiceNow(){
 if(AI.voice)return AI.voice;
 try{const v=await window.VAULT.get("voice");if(v&&String(v).trim()){AI.voice=String(v).trim();return AI.voice}}catch(e){}
 AI.voice="Zephyr";return AI.voice
}
async function ttsAudio(text,voice,sig){
 const v=voice||await voiceNow();
 const key="tts-"+h32(text+"|"+v);
 try{await DB.open();const r=await DB.get(key);if(r&&r.blob)return {blob:r.blob,cached:true,model:r.model||""}}catch(e){}
 const o=await ttsCall(text,v,sig);
 if(!o||o.err)return {err:(o&&o.err)||"fail",detail:(o&&o.detail)||"",tries:AI.ttsTries.slice()};
 const blob=new Blob([pcm16wav(o.data,o.rate)],{type:"audio/wav"});
 try{await DB.put(key,{blob:blob,kind:"tts",name:key,model:o.model})}catch(e){}
 return {blob:blob,model:o.model,cached:false}
}
let __aud=null;
function playBlob(blob){
 try{if(__aud){try{__aud.pause()}catch(e){}}
  const u=URL.createObjectURL(blob);__aud=new Audio(u);const p=__aud.play();if(p&&p.catch)p.catch(()=>{})}catch(e){}
}
async function autoOn(){
 if(AI.auto!==null&&AI.auto!==undefined)return AI.auto;
 try{const v=await window.VAULT.get("autospk");AI.auto=(String(v)==="1");return AI.auto}catch(e){}
 AI.auto=false;return false
}
function chunkText(t){
 const s=String(t||"").replace(/\s+/g," ").trim();
 const out=[];let cur="";const cap=()=>out.length?200:90;
 const push=()=>{const x=cur.trim();if(x){out.push(x)}cur=""};
 for(const w of s.split(" ")){
  cur+=(cur?" ":"")+w;
  if(/[.!?؟…]$/.test(w)&&cur.length>=(out.length?40:20)){push()}
  else if(cur.length>=cap()){push()}
 }
 push();
 return out.length?out:[s];
}
function waitEnd(){
 return new Promise(r=>{const a=__aud;if(!a)return r();
  let done=false;const fin=()=>{if(!done){done=true;r()}};
  try{a.onended=fin;a.onerror=fin}catch(e){}
  setTimeout(fin,15000)})}
async function ttsPlay(text,btn){
 let vv="";try{vv=await voiceNow()}catch(e){}
 if(!AI.key||vv==="device"){aiSpeak(text);return}
 const old=(btn&&btn.textContent)||"اسمع";
 if(btn){btn.disabled=true;btn.textContent="بيتجهز…";setTimeout(()=>{try{if(btn.disabled)btn.textContent="بيتجهز… جوجل"}catch(e){}},3000)}
 const chunks=chunkText(text);
 const wg=await waitGoogle();
 let spoke=false;
 for(let i=0;i<chunks.length;i++){
  const c=chunks[i];
  const ac=(typeof AbortController!=="undefined")?new AbortController():null;
  let timedOut=false;
  const limit=wg?12000:(i===0?2000:6000);
  const tm=setTimeout(()=>{timedOut=true;try{if(ac)ac.abort()}catch(e){}},limit);
  let o={};
  try{o=await ttsAudio(c,vv,ac?ac.signal:undefined)}catch(e){o={err:"timeout"}}
  clearTimeout(tm);
  if(o&&o.err){
   if(btn){btn.disabled=false;btn.textContent=old}
   if(i===0){addBotErr("جوجل اتأخر في الصوت، شغلت صوت الموبايل بدالها.",(o.tries&&o.tries.length)?o.tries.join(" · "):(timedOut?"وقت زاد":"خطأ"))}
   aiSpeak(chunks.slice(i).join(" "));spoke=true;return
  }
  playBlob(o.blob);
  await waitEnd();
 }
 if(btn){btn.disabled=false;btn.textContent=old}
}

function finalizeBot(d,text){const sT=String(text);const hH=(sT.length>320||(sT.length>200&&/\n/.test(sT)))?fmtMsg(sT):"";if(hH){d.innerHTML=hH}else{d.textContent=sT};d.dataset.raw=sT;if(d._m){d._m.t=sT;d._m.h=hH};stamp(d);const b=addSpeak(d,sT);scroll();save();(async()=>{try{if(await autoOn())ttsPlay(text,b);else prefetch0(text)}catch(e){}})();return d}
function aiBubble(text){const d=document.createElement("div");d.className="msg bot";chat.appendChild(d);return finalizeBot(d,text)}
function aiSpeak(t){if(!window.speechSynthesis){addBot("المتصفح مش بيدعم الصوت.");return}try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);const v=speechSynthesis.getVoices().find(x=>/^ar/i.test(x.lang));if(v){u.voice=v;u.lang=v.lang}else u.lang="ar-EG";speechSynthesis.speak(u)}catch(e){}}
function splitHeard(t){
 const lines=String(t).split(/\r?\n/);
 const hi=lines.findIndex(l=>/^\s*(السمع|النص|سمعت)\s*[:：]/.test(l));
 const ri=lines.findIndex(l=>/^\s*(الرد|الجواب|ردي)\s*[:：]/.test(l));
 let heard="",answer="";
 const clean=(l,re)=>l.replace(re,"").trim();
 if(hi>=0&&ri>hi){heard=(clean(lines[hi],/^\s*(السمع|النص|سمعت)\s*[:：]\s*/)+"\n"+lines.slice(hi+1,ri).join("\n")).trim();
  answer=(clean(lines[ri],/^\s*(الرد|الجواب|ردي)\s*[:：]\s*/)+"\n"+lines.slice(ri+1).join("\n")).trim()}
 else if(hi>=0){heard=clean(lines[hi],/^\s*(السمع|النص|سمعت)\s*[:：]\s*/).trim();answer=lines.slice(hi+1).join("\n").trim()}
 if(!heard)return {heard:"",answer:String(t).trim()};
 return {heard,answer:answer||String(t).trim()}}
function heardBubble(heard){
 const d=document.createElement("div");d.className="msg bot";d.style.fontSize="13px";d.style.background="#1b2b31";
 const lab=document.createElement("span");lab.style.color="#8696a0";lab.textContent="اللي سمعته: ";
 const tx=document.createElement("span");tx.className="ht";tx.textContent=heard;
 const ed=document.createElement("button");ed.className="copy";ed.textContent="تعديل";ed.style.marginTop="6px";
 d.appendChild(lab);d.appendChild(tx);d.appendChild(document.createElement("br"));d.appendChild(ed);
 chat.appendChild(d);scroll();save();
 ed.onclick=()=>{
  const box=document.createElement("div");box.style.cssText="display:flex;gap:6px;margin-top:6px";
  const i=document.createElement("input");i.value=heard;i.style.cssText="flex:1;min-width:0;background:#2a3942;border:none;border-radius:12px;padding:8px 10px;color:#e9edef;font-family:inherit;font-size:13px;outline:none";
  const b=document.createElement("button");b.className="copy";b.textContent="ابعت";
  box.appendChild(i);box.appendChild(b);d.appendChild(box);try{i.focus()}catch(e){}
  b.onclick=()=>{const v=i.value.trim();box.remove();if(!v)return;tx.textContent=v;ed.textContent="اتعدل";ed.disabled=true;addMe("تصحيح: "+v);askAI(v)}}}
function wavBytes(pcm,sr){
 const n=pcm.length,bytes=new Uint8Array(44+n*2),v=new DataView(bytes.buffer);
 const w=(o,s)=>{for(let i=0;i<s.length;i++)bytes[o+i]=s.charCodeAt(i)};
 w(0,"RIFF");v.setUint32(4,36+n*2,true);w(8,"WAVE");w(12,"fmt ");
 v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);
 v.setUint32(24,sr,true);v.setUint32(28,sr*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);
 w(36,"data");v.setUint32(40,n*2,true);
 for(let i=0;i<n;i++)v.setInt16(44+i*2,pcm[i],true);
 return bytes}
function b64bytes(u){let s="";const CH=0x8000;for(let i=0;i<u.length;i+=CH){s+=String.fromCharCode.apply(null,u.subarray(i,i+CH))}return btoa(s)}
async function wavFromBlob(blob){
 const ab=await blob.arrayBuffer();
 const AC=window.AudioContext||window.webkitAudioContext;
 if(!AC)throw new Error("no-audiocontext");
 const ctx=new AC();
 let buf;
 try{buf=await new Promise((res,rej)=>{const p=ctx.decodeAudioData(ab.slice(0),res,rej);if(p&&p.then)p.then(res,rej)})}
 catch(e){try{await ctx.close()}catch(_){}throw new Error("decode")}
 const sr=16000,ch=buf.numberOfChannels;
 const maxFrames=Math.min(buf.length,Math.floor(buf.sampleRate*120));
 const ratio=buf.sampleRate/sr,outLen=Math.max(1,Math.floor(maxFrames/ratio));
 const chans=[];for(let c=0;c<ch;c++)chans.push(buf.getChannelData(c));
 const pcm=new Int16Array(outLen);
 for(let i=0;i<outLen;i++){
  const pos=i*ratio,i0=Math.floor(pos),i1=Math.min(i0+1,maxFrames-1),f=pos-i0;
  let s=0;for(let c=0;c<ch;c++){const d=chans[c];s+=((d[i0]||0)*(1-f)+(d[i1]||0)*f)}
  s/=ch;s=Math.max(-1,Math.min(1,s));pcm[i]=s<0?s*0x8000:s*0x7fff}
 try{await ctx.close()}catch(_){}
 return wavBytes(pcm,sr)}
async function askAI(t){
 if(!AI.key){addBot(MSG_NOKEY);return}
 if(AI.busy){addBot("لسه برد على اللي قبله. استنى لحظة وجرب تاني.");return}
 AI.busy=true;
 const d=addBotRaw("بفكر…");
 try{
  AI.hist.push({role:"user",parts:[{text:t}]});AI.hist=AI.hist.slice(-10);
  const res=await aiCall(null,AI.hist.slice(),txt=>{if(txt&&d.textContent!==txt){d.textContent=txt;scroll()}});
  if(!res||!res.r||(res.r&&!res.r.ok)){try{d.remove()}catch(e){};AI.hist.pop();const msg=aiErrMsg(res&&res.r,res&&res.j);addBotErr(msg,aiDetail(res&&res.r,res&&res.j),()=>askAI(t));AI.busy=false;return}
  const txt=(res.txt&&String(res.txt).trim())?String(res.txt).trim():aiText(res.j);
  if(!txt){try{d.remove()}catch(e){};AI.hist.pop();addBot(MSG_EMPTY);AI.busy=false;return}
  AI.hist.push({role:"model",parts:[{text:txt}]});
  finalizeBot(d,txt);
 }catch(e){try{d.remove()}catch(_){};try{AI.hist.pop()}catch(_){};const de=String((e&&e.message)||e);if(!navigator.onLine){oqPush(t);addBot("النت قطع وأنا برد. سجلت رسالتك وهبعت الرد أول ما النت يرجع.")}else{addBotErr(MSG_NET,de,()=>askAI(t))}}
 AI.busy=false}
async function aiVoice(blob){
 if(!AI.key){addBot("محتاج المفتاح الأول عشان أسمع الرسالة. دوس على «الذكاء» فوق وحط المفتاح المجاني، وبعد كده ابعت الصوت تاني.");return}
 if(AI.busy){addBot("لسه برد على اللي قبله. ابعت الصوت تاني بعد لحظة.");return}
 AI.busy=true;const wait=addBotRaw("بسمع الرسالة…");
 try{
  let mt="audio/wav",b64="";
  try{const wav=await wavFromBlob(blob);b64=b64bytes(wav)}
  catch(e){try{wait.remove()}catch(_){};AI.busy=false;addBotErr("مقدرتش أقرا التسجيل ده. جرب تسجل تاني.",String((e&&e.message)||e));return}
  if(b64.length>9000000){try{wait.remove()}catch(e){};AI.busy=false;addBot("الرسالة طويلة أوي. سجّل أقل من دقيقتين وجرب تاني.");return}
  const res=await aiCall([{inlineData:{mimeType:mt,data:b64}},{text:AUDIO_PROMPT}],null);
  try{wait.remove()}catch(e){}
  if(!res||!res.r||!res.r.ok){
   AI.busy=false;const rr=res&&res.r;
   if(rr&&rr.status===400&&!/API key|API_KEY_INVALID/i.test(JSON.stringify(res.j||{}))){addBotErr("مقدرتش أسمع الرسالة دي. اكتب اللي عايزه كتابة وأنا هرد عليه.",aiDetail(rr,res.j));return}
   addBotErr(aiErrMsg(rr,res&&res.j),aiDetail(rr,res&&res.j));return}
  const j=res.j;
  const txt=aiText(j);
  if(!txt){AI.busy=false;addBot(MSG_EMPTY);return}
  const sp=splitHeard(txt);
  if(sp.heard)heardBubble(sp.heard);
  aiBubble(sp.answer);
  try{AI.hist.push({role:"user",parts:[{text:"(رسالة صوتية) "+(sp.heard||"")}]});AI.hist.push({role:"model",parts:[{text:sp.answer}]});AI.hist=AI.hist.slice(-10)}catch(e){}
 }catch(e){try{wait.remove()}catch(_){};addBot(MSG_NET)}
 AI.busy=false}
addEventListener("DOMContentLoaded",()=>{
 aiLoadKey();
 const hb=document.createElement("button");hb.textContent="الذكاء";hb.style.cssText="background:none;border:none;color:#8696a0;font-family:inherit;font-size:13px;cursor:pointer;padding:6px 8px";
 $("#kbBtn").parentNode.insertBefore(hb,$("#kbBtn"));
 const pn=document.createElement("div");pn.style.cssText="position:fixed;inset:0;background:#0b141a;z-index:20;display:none;overflow-y:auto;padding:16px;color:#e9edef";
 pn.innerHTML='<button id="aiX" style="background:#202c33;border:none;color:#e9edef;border-radius:8px;padding:4px 12px;font-family:inherit">✕ قفل</button><h2 style="color:#00a884;font-size:16px;margin:12px 0 6px">الذكاء الاصطناعي المجاني (Gemini)</h2><p style="font-size:13px;color:#ffcc80;line-height:1.8;margin-bottom:10px">'+AI_WARN+'</p><p style="font-size:12.5px;color:#8696a0;line-height:1.8;margin-bottom:10px">١. افتح aistudio.google.com واعمل مفتاح API مجاني (من غير كارت).<br>٢. الصقه هنا. بيتخزن مشفّر بكلمة سرك على موبايلك بس، ومش بيتبعت لأي حد غير جوجل لما تسأل.</p><input id="aiKey" type="password" placeholder="الصق المفتاح هنا" autocomplete="off" style="width:100%;background:#2a3942;border:none;border-radius:12px;padding:11px 14px;color:#e9edef;font-size:15px;outline:none;direction:ltr"><div style="display:flex;gap:8px;margin-top:10px"><button id="aiSave" class="copy" style="padding:6px 18px">حفظ</button><button id="aiDel" class="copy" style="padding:6px 18px;border-color:#e5484d;color:#e5484d">مسح المفتاح</button><button id="aiDiag" class="copy" style="padding:6px 18px;margin-inline-start:8px">تشخيص</button></div><pre id="aiDiagOut" style="white-space:pre-wrap;direction:ltr;text-align:left;font-size:11px;color:#8696a0;background:#202c33;border-radius:8px;padding:8px;margin-top:10px;max-height:260px;overflow:auto;display:none"></pre><p id="aiSt" style="font-size:13px;margin-top:10px;color:#7fdbc4"></p>';
 document.body.appendChild(pn);
 hb.onclick=async()=>{await aiLoadKey();pn.style.display="block";$("#aiSt").textContent=AI.key?"المفتاح متخزن ✓":"مفيش مفتاح لسه"};
 $("#aiX").onclick=()=>pn.style.display="none";
 $("#aiSave").onclick=async()=>{const v=$("#aiKey").value.trim();if(v.length<20){$("#aiSt").textContent="المفتاح قصير، اتأكد إنك نسخته كله";return}
  await window.VAULT.put("gk",v);AI.key=v;AI.model=null;AI.bad={};$("#aiKey").value="";$("#aiSt").textContent="اتحفظ ✓ جرب اسألني أي سؤال";};
 $("#aiDiag").onclick=async()=>{
  const out=$("#aiDiagOut");out.style.display="block";const L=[];const say=s=>{L.push(String(s));out.textContent=L.join("\n")};
  say("بشتغل…");
  try{
   let key=(AI.key||"").trim();if(!key){key=($("#aiKey").value||"").trim()}
   if(!key){say("مفيش مفتاح محفوظ ولا مكتوب. الصق المفتاح فوق الأول.");return}
   say("المفتاح: "+key.slice(0,6)+"…"+key.slice(-4)+" · طول "+key.length);
   const U="https://generativelanguage.googleapis.com/v1beta/models?pageSize=1000";
   say("URL: "+U);
   const r=await fetch(U,{headers:{"x-goog-api-key":key}});
   say("ListModels: HTTP "+r.status);
   let j={};try{j=await r.json()}catch(e){say("الرد مش JSON: "+String((e&&e.message)||e))}
   if(!r.ok){say("Google: "+((j.error&&j.error.status)||"")+" · "+String((j.error&&j.error.message)||""));return}
   const all=(j.models||[]);
   say("عدد الموديلات: "+all.length);
   const gen=all.filter(m=>(m.supportedGenerationMethods||[]).includes("generateContent")).map(m=>m.name.replace(/^models\//,""));
   const ver=id=>{const m=id.match(/gemini-([\d.]+)/);return m?parseFloat(m[1]):0};
   gen.sort((x,y)=>ver(y)-ver(x));
   say("بتدعم generateContent: "+gen.length+" · أول ٣٠:");
   gen.slice(0,30).forEach(id=>say("• "+id));
   const probe=gen.slice(0,3);
   for(const id of probe){
    try{
     const pr=await fetch("https://generativelanguage.googleapis.com/v1beta/models/"+id+":generateContent",{method:"POST",headers:{"Content-Type":"application/json","x-goog-api-key":key},body:JSON.stringify({contents:[{role:"user",parts:[{text:"hi"}]}]})});
     let pj={};try{pj=await pr.json()}catch(e){}
     say("اختبار "+id+": HTTP "+pr.status+(pj&&pj.error?(" · "+(pj.error.status||"")+" · "+String(pj.error.message||"").slice(0,120)):" · تمام"));
    }catch(e){say("اختبار "+id+": استثناء · "+String((e&&e.message)||e))}
   }
   const ttsm=gen.filter(x=>/tts/i.test(x));
   say("موديلات الصوت tts: "+(ttsm.length?ttsm.slice(0,8).join(", "):"مفيش ولا واحد"));
   for(const id of (ttsm.length?ttsm.slice(0,2):["gemini-2.5-flash-preview-tts"])){
    try{
     const pr=await fetch("https://generativelanguage.googleapis.com/v1beta/models/"+id+":generateContent",{method:"POST",headers:{"Content-Type":"application/json","x-goog-api-key":key},body:JSON.stringify({contents:[{role:"user",parts:[{text:"اختبار صوت"}]}],generationConfig:{responseModalities:["AUDIO"],speechConfig:{voiceConfig:{prebuiltVoiceConfig:{voiceName:"Aoede"}}}}})});
     let pj={};try{pj=await pr.json()}catch(e){}
     const inl=((((pj.candidates||[])[0]||{}).content||{}).parts||[]).map(p=>p.inlineData).filter(Boolean)[0];
     say("اختبار صوت "+id+": HTTP "+pr.status+(inl?(" · صوت "+(inl.mimeType||"")+" · "+Math.round(String(inl.data||"").length*0.75/1024)+" كيلو"):(pj&&pj.error?(" · "+(pj.error.status||"")+" · "+String(pj.error.message||"").slice(0,120)):"")));
    }catch(e){say("اختبار صوت "+id+": استثناء")}
   }
   say("خلص.");
  }catch(e){say("حصل استثناء: "+String((e&&e.message)||e))}
 };
 $("#aiDel").onclick=async()=>{await window.VAULT.put("gk","");AI.key=null;AI.model=null;AI.bad={};$("#aiSt").textContent="اتمسح"};
});

/* تفاصيل: تفويض على الشات كله عشان يشتغل حتى في الرسايل المحفوظة اللي رجعت من الذاكرة */
const __ready=f=>{if(document.readyState==="loading"){document.addEventListener("DOMContentLoaded",f)}else{setTimeout(f,0)}};__ready(()=>{
 const c=document.getElementById("chat");if(!c)return;
 c.addEventListener("click",e=>{
  let t=e.target;while(t&&t!==c&&!(t.classList&&(t.classList.contains("det")||t.classList.contains("copy"))))t=t.parentElement;
  if(t&&t!==c&&t.classList&&t.classList.contains("copy")){if(t.dataset&&t.dataset.speak){ttsPlay(t.dataset.speak,t)}else if(t.dataset&&t.dataset.cp){try{navigator.clipboard&&navigator.clipboard.writeText(t.dataset.cp)}catch(e){};const o=t.textContent;t.textContent="اتنسخ ✓";setTimeout(()=>{t.textContent=o},1200)}return}
  if(t&&t!==c&&t.classList&&t.classList.contains("det")){
   const p=t.parentElement&&t.parentElement.querySelector(".detbody");
   if(p){p.style.display=(p.style.display==="none"||!p.style.display)?"block":"none"}
  }
 });
 /* تنبيه لو فيه نسخة أحدث على السيرفر */
 setTimeout(async()=>{try{
  const r=await fetch("ver.txt?x="+Date.now(),{cache:"no-store"});
  if(!r.ok)return;const t=(await r.text()).trim();const n=parseInt(t,10);
  if(n&&n>APP_V){const d=document.createElement("div");d.className="msg bot";d.style.background="#3a2f1b";d.style.color="#ffcc80";d.textContent="فيه نسخة أحدث من التطبيق ("+n+"). اقفل التطبيق خالص وافتحه تاني عشان تيجي.";chat.appendChild(d);scroll()}
 }catch(e){}},1500);
});
