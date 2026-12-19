
/* ======================================================================
   PART 1: MAIN PAGE SCRIPT (Halaphoria)
   ====================================================================== */


const ICON="DATA_URI_REMOVED",TEXT="DATA_URI_REMOVED";
document.getElementById('li').src=ICON;document.getElementById('lt').src=TEXT;
document.querySelector('.mark').src=ICON;
document.getElementById('gi').src=ICON;document.getElementById('gt').src=TEXT;
try{const n=localStorage.getItem('hp_name');if(n)document.getElementById('gn').value=n;const ph0=localStorage.getItem('hp_phone');if(ph0)document.getElementById('gp').value=ph0;if(localStorage.getItem('hp_in')==='1'&&ph0){document.body.classList.remove('locked');document.getElementById('gate').classList.add('done');}}catch(e){}
document.getElementById('gp').oninput=e=>e.target.setCustomValidity('');
document.getElementById('gf').onsubmit=e=>{e.preventDefault();
const gp=document.getElementById('gp'),dg=gp.value.replace(/\D/g,'');if(dg.length<7||dg.length>15){gp.setCustomValidity('Enter a valid phone number');gp.reportValidity();return;}
try{localStorage.setItem('hp_name',document.getElementById('gn').value.trim());localStorage.setItem('hp_phone',gp.value.trim());localStorage.setItem('hp_in','1');}catch(e){}
recordLogin();setTimeout(()=>{try{syncLocal()}catch(e){}},0);document.body.classList.remove('locked');document.getElementById('gate').classList.add('done');window.scrollTo(0,0);};
setTimeout(()=>document.getElementById('intro').classList.add('done'),3400);

let db=null,assets=null,items=[],logins=[];
function dev(){const u=navigator.userAgent;const os=/Android/.test(u)?'Android':/iPhone|iPad|iPod/.test(u)?'iOS':/Windows/.test(u)?'Windows':/Mac OS/.test(u)?'Mac':/Linux/.test(u)?'Linux':'Other';const br=/Edg\//.test(u)?'Edge':/OPR\//.test(u)?'Opera':/Chrome\//.test(u)?'Chrome':/Safari\//.test(u)?'Safari':/Firefox\//.test(u)?'Firefox':'Browser';const t=/iPad|Tablet/.test(u)?'Tablet':/Mobi|Android|iPhone/.test(u)?'Phone':'Computer';return{os,br,t,model:(u.match(/Android[^;]*;\s*([^;)]+)/)||[])[1]||''};}
function recordLogin(){try{if(!db)return;db.doc('logins/l'+Date.now()+Math.random().toString(36).slice(2,6)).set({name:document.getElementById('gn').value.trim(),phone:document.getElementById('gp').value.trim(),ts:Date.now()}).catch(()=>{});}catch(e){}}
function renderLogins(){const c=document.getElementById('lcount'),l=document.getElementById('llist');l.textContent='';
const seen=new Map();logins.forEach(x=>{const k=(x.phone||'').replace(/\D/g,'')||('n:'+String(x.name||'').toLowerCase());if(!seen.has(k))seen.set(k,x);});
const rows=[...seen.values()].map(x=>{const dg=(x.phone||'').replace(/\D/g,'');const nm=String(x.name||'').toLowerCase();let best=0;
 (typeof scores!=='undefined'?scores:[]).forEach(y=>{if(!y)return;const same=y.phone?(y.phone.replace(/\D/g,'')===dg&&dg):String(y.name||'').toLowerCase()===nm;if(same&&(+y.best||0)>best)best=+y.best||0;});
 return{name:x.name||'?',phone:x.phone||'',best,ts:x.ts||0};}).sort((a,b)=>b.best-a.best||b.ts-a.ts);
c.textContent=rows.length;if(!rows.length){l.textContent='No sign-ins yet.';return;}
rows.forEach(x=>{const r=document.createElement('div');r.className='row';const a=document.createElement('span');a.dir='auto';a.textContent=x.name+(x.phone?' · '+x.phone:'');const b=document.createElement('b');b.textContent=x.best?x.best.toLocaleString():'—';r.append(a,b);l.appendChild(r);});}
const $=id=>document.getElementById(id);
const okUrl=u=>typeof u==="string"&&(u.startsWith("/_blob/")||u.startsWith("https://"));
function render(){
 $("pcount").textContent=items.length?items.length+(items.length===1?" post":" posts"):"Tap to see posts";
 const f=$("feed");f.textContent="";const l=$("list");l.textContent="";
 items.forEach(it=>{
  const c=document.createElement("article");c.className="card";
  const ps=[it.tEn,it.tMl,it.tAr].filter(Boolean);if(!ps.length&&it.title)ps.push(it.title);
  const h=ps.length?document.createElement("h3"):null;if(h)ps.forEach((t,i)=>{const d=document.createElement("div");d.textContent=t;d.dir="auto";if(i)d.className="sub";h.appendChild(d);});
  const hasM=okUrl(it.url),below=hasM&&it.tpos==="below";
  if(below)c.classList.add("cap");
  if(h&&!below)c.appendChild(h);
  if(hasM){const m=document.createElement(it.type==="video"?"video":"img");m.src=it.url;if(it.type==="video"){m.controls=true;m.playsInline=true;}c.appendChild(m);}
  if(h&&below)c.appendChild(h);
  f.appendChild(c);
  const r=document.createElement("div");r.className="row";const s=document.createElement("span");s.textContent=(it.type==="video"?"🎬 ":it.type==="image"?"🖼️ ":"📝 ")+(it.title||"(no title)");
  const d=document.createElement("button");d.className="btn ghost";d.textContent="Delete";
  d.onclick=async()=>{if(!confirm2(d))return;try{await db.doc("items/"+it.id).delete();if(it.assetId&&assets)await assets.delete(it.assetId);}catch(e){$("admMsg").textContent="Delete failed: "+(e.message||e.code||e);}};
  r.append(s,d);l.appendChild(r);
 });
}
let titles=[],tfilter="all",tnote="";
const TL={en:"English",ar:"العربية",ml:"മലയാളം"};
const tget=(t,l)=>t["t"+l[0].toUpperCase()+l.slice(1)]||(t.lang===l?t.text:"")||"";
function renderTitles(){
 $("tcount").textContent=titles.length?titles.length+(titles.length===1?" title":" titles"):"Tap to view";
 document.querySelectorAll("#ttabs button").forEach(b=>b.classList.toggle("on",b.dataset.l===tfilter));
 const f=$("tfeed");f.textContent="";
 const order=tfilter==="all"?["en","ml","ar"]:[tfilter];
 titles.forEach(t=>{
  const lines=order.map(l=>[l,tget(t,l)]).filter(x=>x[1]);const hasI=okUrl(t.url);
  if(!lines.length&&!hasI)return;
  const c=document.createElement("article");c.className="card"+(hasI?" cap":"");
  if(hasI){const m=document.createElement("img");m.src=t.url;m.alt="";c.appendChild(m);}
  if(lines.length){const h=document.createElement("h3");lines.forEach(([l,x],i)=>{const d=document.createElement("div");d.textContent=x;d.dir="auto";d.lang=l;if(i)d.className="sub";h.appendChild(d);});c.appendChild(h);}
  f.appendChild(c);});
 const l=$("tlist");l.textContent="";
 titles.forEach(t=>{const r=document.createElement("div");r.className="row";const s=document.createElement("span");s.textContent="🔤 "+(tget(t,"en")||tget(t,"ml")||tget(t,"ar")||"(photo)");
  const d=document.createElement("button");d.className="btn ghost";d.textContent="Delete";
  d.onclick=async()=>{if(!confirm2(d))return;try{await db.doc("titles/"+t.id).delete();if(t.assetId&&assets)await assets.delete(t.assetId);}catch(e){$("admMsg").textContent="Delete failed: "+(e.message||e.code||e);}};
  r.append(s,d);l.appendChild(r);});
}
document.querySelectorAll("#ttabs button").forEach(b=>b.onclick=()=>{tfilter=b.dataset.l;renderTitles();});
async function translate3(text){
 const g=/[\u0D00-\u0D7F]/.test(text)?"Ml":/[\u0600-\u06FF]/.test(text)?"Ar":"En";
 const out={tEn:"",tAr:"",tMl:""};out["t"+g]=text;tnote="";
 try{
  const sample=await window.claude?.use("sample");
  if(!sample)throw{code:"unavailable"};
  const r=await sample.json("Translate this title into English, Malayalam and Arabic. Keep it short, natural and respectful, like a title on an event page. Where the title is already in one of those languages, return it unchanged for that language. Return ONLY a JSON object with the string keys en, ml and ar, nothing else.\nTitle: "+JSON.stringify(text),{modelTier:"default"});
  if(r&&typeof r==="object"){out.tEn=String(r.en||"").trim();out.tMl=String(r.ml||"").trim();out.tAr=String(r.ar||"").trim();out["t"+g]=text;}
  else throw{code:"bad_answer"};
 }catch(e){tnote="Saved, but not translated ("+((e&&e.code)||"error")+")";}
 return out;
}
$("tGo").onclick=async()=>{const m=$("tMsg"),btn=$("tGo"),text=$("tText").value.trim(),file=$("tFile").files[0];
 if(!db){m.textContent="Storage not available. Open the page while signed in to Claude as the owner.";return;}
 if(!text&&!file){m.textContent="Enter a title or choose a photo.";return;}
 btn.disabled=true;
 try{
  const d={tEn:"",tAr:"",tMl:"",ts:Date.now(),type:"text"};tnote="";
  if(text){m.textContent="Translating...";Object.assign(d,await translate3(text));}
  if(file){if(!assets)throw new Error("Only the owner/editor can upload files");m.textContent="Uploading...";const a=await assets.upload(file);d.url=a.url;d.assetId=a.id;d.type="image";}
  await db.doc("titles/t"+Date.now()).set(d);
  $("tText").value="";$("tFile").value="";m.textContent=tnote||"Uploaded ✔";
 }catch(e){m.textContent="Failed: "+(e.message||e.code||e);}finally{btn.disabled=false;}};
$("titleBtn").onclick=()=>open("tview");
$("tviewBack").onclick=()=>close("tview");
let wishes=[],canW=null;
const _nl=x=>x.toLowerCase().replace(/[@]/g,"a").replace(/[$5]/g,"s").replace(/[0]/g,"o").replace(/[1!|]/g,"i").replace(/3/g,"e").replace(/(.)\1+/g,"$1");
const _na=x=>x.replace(/[\u064B-\u065F\u0640]/g,"").replace(/[أإآ]/g,"ا").replace(/ى/g,"ي");
const BAD_LAT=["fuck","fck","fuk","fucker","motherfucker","shit","bitch","asshole","dick","cock","pussy","cunt","bastard","slut","whore","porn","sex","nude","nudes","nigga","nigger","retard","myre","myru","mayir","kunna","kunnan","punda","pundachi","pundamone","thayoli","thaayoli","oombi","oombu","ommala","kazhuveri","thendi"].map(_nl);
const BAD_ML=["മൈര്","മൈര","കുണ്ണ","പൂറ്","പൂറി","പുണ്ട","തായോളി","ഊമ്പ","ഒമ്മാല","കഴുവേറി","തെണ്ടി","നായിന്റെ","സെക്സ്"];
const BAD_AR=["شرموطة","شرموط","عاهرة","قحبة","منيوك","منيك","كسمك","كس","طيز","نيك","زب"].map(_na);
const BAD_AR_PH=["ابن الكلب","ابن الحرام","كس امك","يلعن"].map(_na);
function isBad(text){
 if(/https?:|www\.|\.(com|net|org|in|me|ly)\b|@\w+\.\w+|\+?\d[\d\s-]{8,}/i.test(text))return true;
 const clean=text.replace(/[\u200c\u200d]/g,"");
 if(/\bf[\W_]+u[\W_]+c[\W_]+k\b|\bs[\W_]+h[\W_]+i[\W_]+t\b|\bf[*#@]ck|\bsh[*#@]t|\bb[*#@]tch/i.test(clean))return true;
 if(BAD_AR_PH.some(x=>_na(clean).includes(x)))return true;
 return clean.split(/[^\p{L}\p{M}\p{N}@$!|]+/u).filter(Boolean).some(w=>{
  if(BAD_ML.some(b=>w.startsWith(b)))return true;
  if(BAD_AR.includes(_na(w)))return true;
  return BAD_LAT.includes(_nl(w));});
}
function updForm(){$("kform").hidden=canW===false;$("kNote").hidden=canW!==false;}
function renderWishes(){
 $("kcount").textContent=wishes.length?wishes.length+(wishes.length===1?" message":" messages"):"Tap to write";
 const f=$("kfeed");f.textContent="";
 wishes.forEach(w=>{if(!w.text)return;const c=document.createElement("article");c.className="kc";
  const t=document.createElement("div");t.className="kt";t.dir="auto";t.textContent=w.text;
  const m=document.createElement("small");let d="";try{d=new Date(w.ts).toLocaleDateString(undefined,{day:"numeric",month:"short",year:"numeric"});}catch(e){}
  m.textContent=(w.name||"Guest")+(d?" · "+d:"");c.append(t,m);f.appendChild(c);});
 const pv=$("kprev");pv.textContent="";
 wishes.filter(w=>w.text).slice(0,3).forEach(w=>{const c=document.createElement("article");c.className="kc";const t=document.createElement("div");t.className="kt";t.dir="auto";const x=String(w.text);t.textContent=x.length>140?x.slice(0,140)+"…":x;const m=document.createElement("small");m.textContent=w.name||"Guest";c.append(t,m);pv.appendChild(c);});
 const l=$("klist");l.textContent="";
 wishes.forEach(w=>{const r=document.createElement("div");r.className="row";const s=document.createElement("span");s.textContent="💛 "+(w.name||"Guest")+": "+String(w.text||"").slice(0,200);
  const d=document.createElement("button");d.className="btn ghost";d.textContent="Delete";
  d.onclick=async()=>{if(!confirm2(d))return;try{await db.doc("wishes/"+w.id).delete();}catch(e){$("admMsg").textContent="Delete failed: "+(e.message||e.code||e);}};
  r.append(s,d);l.appendChild(r);});
}
$("kindBtn").onclick=()=>{try{const n=localStorage.getItem("hp_name");if(n&&!$("kName").value)$("kName").value=n;}catch(e){}open("kview");};
$("kviewBack").onclick=()=>close("kview");
$("kGo").onclick=async()=>{const m=$("kMsg"),btn=$("kGo"),text=$("kText").value.trim(),name=$("kName").value.trim();
 if(!db){m.textContent="Not available right now. Try again later.";return;}
 if(!text){m.textContent="Write something first.";return;}
 if(isBad(text)||isBad(name)){m.textContent="Please keep it kind. This message was not posted.";return;}
 try{const last=+localStorage.getItem("hp_k_last")||0;if(Date.now()-last<20000){m.textContent="Please wait a few seconds before sending another.";return;}}catch(e){}
 btn.disabled=true;
 try{await db.doc("wishes/w"+Date.now()+Math.random().toString(36).slice(2,6)).set({name,text,ts:Date.now()});
  try{localStorage.setItem("hp_k_last",String(Date.now()));}catch(e){}
  $("kText").value="";m.textContent="Thank you 💛";
 }catch(e){m.textContent="Could not send. Only people with Contributor access can write here.";}finally{btn.disabled=false;}};
let armed=null;
function confirm2(b){if(armed===b){armed=null;return true;}armed=b;b.textContent="Sure?";setTimeout(()=>{if(armed===b){armed=null;b.textContent="Delete";}},3000);return false;}
let scores=[],myId=null;
function myPhone(){try{return(localStorage.getItem("hp_phone")||"").trim().slice(0,20)}catch(e){return""}}
function myName(){try{return(localStorage.getItem("hp_name")||"").trim().slice(0,40)}catch(e){return""}}
async function saveScore(v){try{if(!db||!myId||!(v>0))return;const ref=db.doc("scores/"+myId);const snap=await ref.get();const old=snap.exists?(+snap.data().best||0):0;const nm=myName()||"Player",ph=myPhone();
 if(v>old||(snap.exists&&(snap.data().name!==nm||snap.data().phone!==ph))){await ref.set({name:nm,phone:ph,best:Math.max(v,old),ts:Date.now()});}}catch(e){}}
function syncLocal(){try{saveScore(parseInt(localStorage.getItem("metro_dash_best_v1")||"0",10)||0);}catch(e){}}
(async()=>{
 try{db=await window.claude?.use("db");assets=await window.claude?.use("assets");}catch(e){}
 try{const u=await window.claude?.use("user");canW=u?await u.can("data.write"):null;try{myId=u&&u.id?await u.id():null}catch(e){}}catch(e){}
 if(db){try{db.collection("scores").orderBy("best","desc").limit(50).onSnapshot(s=>{scores=s.docs.map(d=>({id:d.id,...d.data()}));renderLogins();},()=>{});}catch(e){}syncLocal();}
 updForm();
 if(db){try{db.collection("logins").orderBy("ts","desc").onSnapshot(s=>{logins=s.docs.map(d=>d.data());renderLogins();},()=>{});}catch(e){}}
 if(db){try{db.collection("items").orderBy("ts","desc").onSnapshot(s=>{items=s.docs.map(d=>({id:d.id,...d.data()}));render();},()=>{});}catch(e){}}
 if(db){try{db.collection("wishes").orderBy("ts","desc").onSnapshot(s=>{wishes=s.docs.map(d=>({id:d.id,...d.data()}));renderWishes();},()=>{});}catch(e){}}
 if(db){try{db.collection("titles").orderBy("ts","desc").onSnapshot(s=>{titles=s.docs.map(d=>({id:d.id,...d.data()}));renderTitles();},()=>{});}catch(e){}}
})();
const open=id=>$(id).classList.add("on"),close=id=>$(id).classList.remove("on");
document.querySelectorAll("[data-close]").forEach(b=>b.onclick=()=>{close("ovLogin");close("ovAdmin");close("ovPost");close("ovTitle");});
$("menuBtn").onclick=e=>{e.stopPropagation();$("dd").classList.toggle("on");};
document.addEventListener("click",()=>$("dd").classList.remove("on"));
const GF=$("gameFrame"),LSK="metro_dash_";
function loadGame(){let d={};try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k&&k.startsWith(LSK))d[k]=localStorage.getItem(k);}}catch(e){}
const shim='<script>(function(){var d='+JSON.stringify(d).replace(/</g,"\\u003c")+';try{Object.defineProperty(window,"localStorage",{configurable:true,value:{getItem:function(k){return Object.prototype.hasOwnProperty.call(d,k)?d[k]:null},setItem:function(k,v){d[k]=String(v);parent.postMessage({mdk:k,mdv:d[k]},"*")},removeItem:function(k){delete d[k]}}})}catch(e){}window.addEventListener("error",function(e){var t=e.target,m=(t&&t.src)?"failed to load "+String(t.src).slice(-40):String(e.message||"error")+(e.filename?" @"+String(e.filename).slice(-30):"");try{parent.postMessage({mderr:m},"*")}catch(x){}},true);window.addEventListener("load",function(){setTimeout(function(){try{parent.postMessage({mdready:typeof THREE!=="undefined"},"*")}catch(x){}},400)});})()<\/script>';
GF.srcdoc=GAME.replace("<head>","<head>"+shim);gmsg("Loading game…");showPrize();clearTimeout(gT);gT=setTimeout(()=>gmsg("Game did not start. Your browser or app blocked it. Tell the owner your device and app."),8000);}
GF.addEventListener("load",()=>{try{GF.contentWindow.focus()}catch(e){}});
addEventListener("message",e=>{if(e.source!==GF.contentWindow)return;const m=e.data;if(m&&m.mdready!==undefined){clearTimeout(gT);gmsg(m.mdready?"":"3D engine could not load (internet or blocked).");return;}if(m&&typeof m.mderr==="string"){clearTimeout(gT);gmsg("Game error: "+m.mderr.slice(0,160));return;}if(m&&typeof m.mdk==="string"&&m.mdk.startsWith(LSK)&&typeof m.mdv==="string"&&m.mdv.length<5000){try{localStorage.setItem(m.mdk,m.mdv)}catch(x){}if(m.mdk===LSK+"best_v1")saveScore(parseInt(m.mdv,10)||0);}});
$("gameBtn").onclick=()=>{open("game");loadGame();};
$("menuGame").onclick=()=>{open("game");loadGame();};
$("postsBtn").onclick=()=>open("posts");
$("postsBack").onclick=()=>close("posts");
function cdText(){const s=Math.floor((new Date("2026-12-23T16:00:00+05:30")-Date.now())/1000);if(s<=0)return"";const z=n=>String(n).padStart(2,"0");return Math.floor(s/86400)+"d "+z(Math.floor(s%86400/3600))+":"+z(Math.floor(s%3600/60))+":"+z(s%60);}
function gTick(){const x=cdText(),k=$("gk"),h=$("gchip");if(k)k.textContent=x||"Contest ended";if(h)h.textContent=x?"⏳ "+x:"Contest ended";}
function showPrize(){const old=$("gprize");if(old)old.remove();const end=new Date("2026-12-23T16:00:00+05:30"),left=end-Date.now(),live=left>0;const o=document.createElement("div");o.id="gprize";o.style.cssText="position:absolute;inset:0;z-index:4;display:grid;place-items:center;padding:24px;background:rgba(5,10,30,.78)";const c=document.createElement("div");c.style.cssText="max-width:340px;width:100%;text-align:center;padding:24px 20px;border-radius:22px;background:linear-gradient(160deg,#1b2f6b,#0b1536);border:1px solid rgba(255,255,255,.25);color:#fff;font:600 15px/1.55 system-ui,sans-serif";const h=document.createElement("div");h.style.fontSize="40px";h.textContent="🏆";const t=document.createElement("div");t.style.cssText="font-size:22px;font-weight:800;color:#ffd23f;margin:6px 0";t.textContent=live?"₹200 Cash Prize!":"Contest ended";const p=document.createElement("div");p.textContent=live?"The player with the highest score on Metro Dash before 23 Dec 2026, 4:00 PM wins ₹200 cash.":"The ₹200 prize contest has ended. Thanks for playing!";c.append(h,t,p);if(live){const k=document.createElement("div");k.id="gk";k.style.cssText="margin-top:12px;font-size:26px;font-weight:800;font-variant-numeric:tabular-nums;color:#fff";c.append(k);}const b=document.createElement("button");b.textContent="Play now";b.style.cssText="margin-top:16px;padding:12px 28px;border:0;border-radius:999px;background:#ffd23f;color:#1a1a1a;font:800 16px system-ui,sans-serif;cursor:pointer";b.onclick=()=>o.remove();c.append(b);o.append(c);$("game").appendChild(o);if(!$("gchip")){const h=document.createElement("span");h.id="gchip";h.style.cssText="margin-left:auto;padding:6px 12px;border-radius:999px;background:rgba(255,255,255,.15);font:700 13px system-ui,sans-serif;font-variant-numeric:tabular-nums;color:#ffd23f";const tp=document.querySelector("#game .gtop");if(tp)tp.appendChild(h);}gTick();if(!window.gCD)window.gCD=setInterval(gTick,1000);}
let gT=null;function gmsg(t){const g=$("gmsg");g.textContent=t||"";g.style.display=t?"block":"none";}
$("gameBack").onclick=()=>{close("game");GF.removeAttribute("srcdoc");clearTimeout(gT);gmsg("");};
let target="ovAdmin";const ask=t=>{target=t;$("pw").value="";$("pwMsg").textContent="";open("ovLogin");$("pw").focus();};
$("openAdmin").onclick=()=>ask("ovAdmin");
$("menuPost").onclick=()=>ask("ovPost");
$("menuTitle").onclick=()=>{$("tMsg").textContent="";ask("ovTitle");};
const login=()=>{if($("pw").value==="1066"){close("ovLogin");open(target);}else $("pwMsg").textContent="Wrong password";};
$("pwGo").onclick=login;$("pw").onkeydown=e=>{if(e.key==="Enter")login();};
$("upGo").onclick=async()=>{
 const m=$("upMsg"),tEn=$("ttlEn").value.trim(),tAr=$("ttlAr").value.trim(),tMl=$("ttlMl").value.trim(),title=tEn||tMl||tAr,file=$("file").files[0];
 if(!db){m.textContent="Storage not available. Open the page while signed in to Claude as the owner.";return;}
 if(!title&&!file){m.textContent="Enter a title or choose a photo/video.";return;}
 m.textContent="Posting...";
 try{
  const data={title,tEn,tAr,tMl,ts:Date.now(),tpos:$("tpos").value};
  if(file){if(!assets)throw new Error("Only the owner/editor can upload files");const a=await assets.upload(file);data.url=a.url;data.assetId=a.id;data.type=file.type.startsWith("video")?"video":"image";}
  else data.type="text";
  await db.doc("items/i"+Date.now()).set(data);
  $("ttlEn").value="";$("ttlAr").value="";$("ttlMl").value="";$("file").value="";m.textContent="Posted ✔";
 }catch(e){m.textContent="Failed: "+(e.message||e.code||e);}
};


/* ======================================================================
   PART 2: METRO DASH GAME SCRIPT (needs three.js r128 from https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js loaded first)
   ====================================================================== */


    window.addEventListener('load', () => {
      if (typeof THREE === 'undefined') {
        document.getElementById('fallback-msg').style.display = 'flex';
        return;
      }

      // ===== DOM Refs =====
      const canvas = document.getElementById('game-canvas');
      const hudEl = document.getElementById('hud');
      const scoreEl = document.getElementById('score-display');
      const coinEl = document.getElementById('coin-display');
      const bestEl = document.getElementById('best-display');
      const multBadgeEl = document.getElementById('mult-badge');
      const powerupBarEl = document.getElementById('powerup-bar');
      const toastEl = document.getElementById('toast');
      const speedLinesEl = document.getElementById('speed-lines');
      const flashEl = document.getElementById('flash-overlay');

      const startOverlay = document.getElementById('start-overlay');
      const pauseOverlay = document.getElementById('pause-overlay');
      const gameoverOverlay = document.getElementById('gameover-overlay');
      const goScoreEl = document.getElementById('go-score');
      const goCoinsEl = document.getElementById('go-coins');
      const goBestEl = document.getElementById('go-best');
      const newBestBadge = document.getElementById('new-best-badge');

      const btnStart = document.getElementById('btn-start');
      const btnRetry = document.getElementById('btn-retry');
      const btnPause = document.getElementById('btn-pause');
      const btnResume = document.getElementById('btn-resume');
      const btnRestartPause = document.getElementById('btn-restart-pause');
      const btnMute = document.getElementById('btn-mute');
      const btnJetpack = document.getElementById('btn-jetpack');
      const jetpackLabel = document.getElementById('jetpack-label');
      const iconSoundOn = document.getElementById('icon-sound-on');
      const iconSoundOff = document.getElementById('icon-sound-off');

      // ===== Storage =====
      const BEST_KEY = 'metro_dash_best_v1';
      const COINS_KEY = 'metro_dash_total_coins_v1';
      const LOOK_KEY = 'metro_dash_look_v2_shinobi';
      let highScore = 0;
      let totalCoins = 0;
      try {
        highScore = parseInt(localStorage.getItem(BEST_KEY) || '0', 10) || 0;
        totalCoins = parseInt(localStorage.getItem(COINS_KEY) || '0', 10) || 0;
      } catch (e) { highScore = 0; totalCoins = 0; }
      bestEl.textContent = highScore;

      function syncHomeStats() {
        const hbTop = document.getElementById('home-best-top');
        const hbVal = document.getElementById('home-best-val');
        const hcTop = document.getElementById('home-coins-top');
        const hcAll = document.getElementById('home-total-coins');
        if (hbTop) hbTop.textContent = highScore;
        if (hbVal) hbVal.textContent = highScore;
        if (hcTop) hcTop.textContent = totalCoins;
        if (hcAll) hcAll.textContent = totalCoins;
      }
      syncHomeStats();

      // ===== Web Audio Synthesizer =====
      class SoundFX {
        constructor() {
          this.ctx = null;
          this.muted = false;
          this.coinStreak = 0;
          this.lastCoinTime = 0;
        }
        init() {
          if (!this.ctx) {
            const AC = window.AudioContext || window.webkitAudioContext;
            if (AC) this.ctx = new AC();
          }
          if (this.ctx && this.ctx.state === 'suspended') {
            this.ctx.resume().catch(() => {});
          }
        }
        toggleMute() {
          this.muted = !this.muted;
          iconSoundOn.style.display = this.muted ? 'none' : 'block';
          iconSoundOff.style.display = this.muted ? 'block' : 'none';
        }
        tone(freq, dur, type = 'sine', vol = 0.12, slideTo = null) {
          if (this.muted || !this.ctx) return;
          const now = this.ctx.currentTime;
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          osc.type = type;
          osc.frequency.setValueAtTime(freq, now);
          if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, now + dur);
          gain.gain.setValueAtTime(vol, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
          osc.connect(gain);
          gain.connect(this.ctx.destination);
          osc.start(now);
          osc.stop(now + dur + 0.02);
        }
        coin() {
          const now = performance.now();
          if (now - this.lastCoinTime < 450) {
            this.coinStreak = Math.min(this.coinStreak + 1, 10);
          } else {
            this.coinStreak = 0;
          }
          this.lastCoinTime = now;
          const base = 760 + this.coinStreak * 45;
          this.tone(base, 0.08, 'sine', 0.11);
          setTimeout(() => this.tone(base * 1.32, 0.13, 'triangle', 0.09), 40);
        }
        jump() { this.tone(240, 0.16, 'triangle', 0.11, 560); }
        slide() { this.tone(360, 0.14, 'sawtooth', 0.05, 130); }
        lane() { this.tone(320, 0.06, 'sine', 0.06, 420); }
        powerup() {
          [523, 659, 784, 1046].forEach((f, i) => {
            setTimeout(() => this.tone(f, 0.16, 'triangle', 0.12), i * 55);
          });
        }
        shieldBreak() {
          this.tone(520, 0.22, 'sawtooth', 0.12, 160);
          setTimeout(() => this.tone(280, 0.18, 'square', 0.08, 90), 50);
        }
        jetpack() {
          this.tone(150, 0.38, 'sawtooth', 0.12, 620);
          setTimeout(() => this.tone(380, 0.3, 'triangle', 0.09, 860), 120);
        }
        crash() {
          this.tone(180, 0.32, 'sawtooth', 0.18, 42);
          this.tone(110, 0.4, 'square', 0.1, 35);
        }
      }
      const sfx = new SoundFX();

      let toastTimer = null;
      function showToast(msg) {
        toastEl.textContent = msg;
        toastEl.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toastEl.classList.remove('show'), 1400);
      }

      // ===== Three.js Setup =====
      const scene = new THREE.Scene();
      scene.background = new THREE.Color(0x52b7ff);
      scene.fog = new THREE.FogExp2(0x9bd7ff, 0.0085);

      // Soft drifting stylized sky clouds for depth & polish
      const cloudGroup = new THREE.Group();
      const cloudMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.78 });
      for (let i = 0; i < 12; i++) {
        const cl = new THREE.Group();
        const puffCount = 3 + (i % 2);
        for (let j = 0; j < puffCount; j++) {
          const p = new THREE.Mesh(new THREE.SphereGeometry(2.2 + (j === 1 ? 1.0 : 0), 8, 6), cloudMat);
          p.position.set((j - 1) * 2.4, (j === 1 ? 0.8 : 0), 0);
          p.scale.set(1.2, 0.65, 0.8);
          cl.add(p);
        }
        cl.position.set((Math.random() - 0.5) * 90, 18 + Math.random() * 14, -25 - Math.random() * 95);
        cloudGroup.add(cl);
      }
      scene.add(cloudGroup);

      const camera = new THREE.PerspectiveCamera(62, window.innerWidth / window.innerHeight, 0.2, 180);
      camera.position.set(0, 5.2, 9.2);
      camera.lookAt(0, 2.0, -10);

      const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;

      function resize() {
        const w = canvas.parentElement.clientWidth || window.innerWidth;
        const h = canvas.parentElement.clientHeight || window.innerHeight;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.fov = w < h ? 74 : 60;
        camera.updateProjectionMatrix();
      }
      resize();
      window.addEventListener('resize', resize);
      window.addEventListener('orientationchange', () => setTimeout(resize, 120));
      document.addEventListener('visibilitychange', () => {
        if (document.hidden && state === 'playing') togglePause();
      });

      const hemi = new THREE.HemisphereLight(0xdff4ff, 0x5c5346, 0.92);
      scene.add(hemi);

      const sun = new THREE.DirectionalLight(0xfff5d6, 0.95);
      sun.position.set(16, 28, 14);
      sun.castShadow = true;
      sun.shadow.mapSize.set(1024, 1024);
      sun.shadow.camera.near = 2;
      sun.shadow.camera.far = 90;
      const d = 22;
      sun.shadow.camera.left = -d;
      sun.shadow.camera.right = d;
      sun.shadow.camera.top = d;
      sun.shadow.camera.bottom = -d;
      scene.add(sun);

      // ===== Procedural Canvas Textures =====
      function makeCoinFaceTexture(dataUri, ringColor) {
        const c = document.createElement('canvas');
        c.width = 256;
        c.height = 256;
        const ctx = c.getContext('2d');
        // Dark base + colorful glowing rim
        ctx.fillStyle = ringColor;
        ctx.fillRect(0, 0, 256, 256);
        ctx.beginPath();
        ctx.arc(128, 128, 114, 0, Math.PI * 2);
        ctx.fillStyle = '#0c0c12';
        ctx.fill();

        const tex = new THREE.CanvasTexture(c);
        const img = new Image();
        img.onload = () => {
          ctx.save();
          ctx.beginPath();
          ctx.arc(128, 128, 114, 0, Math.PI * 2);
          ctx.clip();
          ctx.fillStyle = '#0c0c12';
          ctx.fillRect(0, 0, 256, 256);
          ctx.drawImage(img, 14, 14, 228, 228);
          ctx.restore();
          ctx.strokeStyle = ringColor;
          ctx.lineWidth = 14;
          ctx.beginPath();
          ctx.arc(128, 128, 120, 0, Math.PI * 2);
          ctx.stroke();
          tex.needsUpdate = true;
        };
        img.src = dataUri;
        return tex;
      }

      const coinFaceHalaTex = makeCoinFaceTexture('DATA_URI_REMOVED', '#ffd43b');
      const coinFaceWafyTex = makeCoinFaceTexture('DATA_URI_REMOVED', '#38bdf8');

      function makeTrackTexture() {
        const c = document.createElement('canvas');
        c.width = 512; c.height = 512;
        const ctx = c.getContext('2d');
        ctx.fillStyle = '#5c5956';
        ctx.fillRect(0, 0, 512, 512);
        for (let i = 0; i < 4000; i++) {
          const g = 75 + Math.floor(Math.random() * 55);
          ctx.fillStyle = `rgb(${g},${g - 2},${g - 5})`;
          ctx.fillRect(Math.random() * 512, Math.random() * 512, 3, 3);
        }
        const laneCenters = [90, 256, 422];
        for (let y = 0; y < 512; y += 64) {
          ctx.fillStyle = '#4a3525';
          for (const cx of laneCenters) {
            ctx.fillRect(cx - 58, y + 10, 116, 18);
            ctx.fillStyle = '#38271a';
            ctx.fillRect(cx - 58, y + 25, 116, 3);
            ctx.fillStyle = '#4a3525';
          }
        }
        for (const cx of laneCenters) {
          for (const off of [-36, 36]) {
            ctx.fillStyle = '#9aa3ad';
            ctx.fillRect(cx + off - 4, 0, 8, 512);
            ctx.fillStyle = '#dfe6ed';
            ctx.fillRect(cx + off - 1.5, 0, 3, 512);
          }
        }
        ctx.fillStyle = '#3c4045';
        ctx.fillRect(166, 0, 14, 512);
        ctx.fillRect(332, 0, 14, 512);

        const tex = new THREE.CanvasTexture(c);
        tex.wrapS = THREE.ClampToEdgeWrapping;
        tex.wrapT = THREE.RepeatWrapping;
        tex.repeat.set(1, 14);
        return tex;
      }

      function makeBarrierTexture() {
        const c = document.createElement('canvas');
        c.width = 256; c.height = 64;
        const ctx = c.getContext('2d');
        ctx.fillStyle = '#ffd43b';
        ctx.fillRect(0, 0, 256, 64);
        ctx.fillStyle = '#1f2937';
        for (let x = -64; x < 320; x += 44) {
          ctx.beginPath();
          ctx.moveTo(x, 0);
          ctx.lineTo(x + 22, 0);
          ctx.lineTo(x - 10, 64);
          ctx.lineTo(x - 32, 64);
          ctx.closePath();
          ctx.fill();
        }
        return new THREE.CanvasTexture(c);
      }

      function makeTrainSideTexture(mainColor, stripeColor) {
        const c = document.createElement('canvas');
        c.width = 256; c.height = 128;
        const ctx = c.getContext('2d');
        ctx.fillStyle = mainColor;
        ctx.fillRect(0, 0, 256, 128);
        ctx.fillStyle = stripeColor;
        ctx.fillRect(0, 76, 256, 14);
        ctx.fillStyle = '#e5e7eb';
        ctx.fillRect(0, 0, 256, 14);
        ctx.fillRect(0, 114, 256, 14);
        for (let x = 18; x < 240; x += 56) {
          ctx.fillStyle = '#1e293b';
          ctx.fillRect(x, 28, 40, 34);
          ctx.fillStyle = 'rgba(125,211,252,0.55)';
          ctx.fillRect(x + 3, 31, 14, 28);
        }
        return new THREE.CanvasTexture(c);
      }

      const trackTex = makeTrackTexture();
      const barrierTex = makeBarrierTexture();
      function makeImageTrainSideTexture(dataUri, bgHex) {
        const c = document.createElement('canvas');
        c.width = 512; c.height = 160;
        const g = c.getContext('2d');
        g.fillStyle = bgHex;
        g.fillRect(0, 0, 512, 160);
        const tex = new THREE.CanvasTexture(c);
        const img = new Image();
        img.onload = () => {
          g.drawImage(img, 0, 0, 512, 160);
          tex.needsUpdate = true;
        };
        img.src = dataUri;
        return tex;
      }

      const trainHalaTex = makeImageTrainSideTexture('DATA_URI_REMOVED', '#0e101a');
      const trainWafyTex = makeImageTrainSideTexture('DATA_URI_REMOVED', '#0e1224');

      const trainTexList = [
        { side: trainHalaTex, front: 0x111827, roof: 0xffd43b },
        { side: trainWafyTex, front: 0x0f172a, roof: 0x38bdf8 },
        { side: makeTrainSideTexture('#e63946', '#ffd43b'), front: 0xd62828, roof: 0xc9d1d9 },
        { side: makeTrainSideTexture('#1d84e5', '#00f5d4'), front: 0x1565c0, roof: 0xd1dbe6 },
        { side: trainHalaTex, front: 0x1e293b, roof: 0xff4d6d },
        { side: trainWafyTex, front: 0x1e293b, roof: 0xff7b00 },
        { side: makeTrainSideTexture('#00a878', '#ffe066'), front: 0x00875a, roof: 0xcad5d0 },
        { side: makeTrainSideTexture('#f77f00', '#eae2b7'), front: 0xd96b00, roof: 0xd8d3c8 }
      ];

      // ===== Game Constants =====
      const LANES = [-2.9, 0, 2.9];
      const TRACK_WIDTH = 9.2;
      const SPAWN_Z = -105;
      const DESPAWN_Z = 18;
      const GRAVITY = 42;
      const JUMP_VEL = 15.2;

      // ===== Static Environment =====
      const groundMat = new THREE.MeshLambertMaterial({ map: trackTex });
      const ground = new THREE.Mesh(new THREE.PlaneGeometry(TRACK_WIDTH, 180), groundMat);
      ground.rotation.x = -Math.PI / 2;
      ground.position.set(0, 0, -55);
      ground.receiveShadow = true;
      scene.add(ground);

      const wallMat = new THREE.MeshLambertMaterial({ color: 0xe2e8f0 });
      const curbMat = new THREE.MeshLambertMaterial({ color: 0xf59e0b });
      [-1, 1].forEach(side => {
        const curb = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.35, 180), curbMat);
        curb.position.set(side * (TRACK_WIDTH / 2 + 0.45), 0.17, -55);
        scene.add(curb);

        const wall = new THREE.Mesh(new THREE.BoxGeometry(1.2, 2.6, 180), wallMat);
        wall.position.set(side * (TRACK_WIDTH / 2 + 1.4), 1.3, -55);
        scene.add(wall);
      });

      const props = [];
      const bColors = [0xffadad, 0xffd6a5, 0xcaffbf, 0x9bf6ff, 0xa0c4ff, 0xf1f5f9, 0xfde68a];
      for (let z = -120; z < 25; z += 18) {
        const archGroup = new THREE.Group();
        const pillarGeo = new THREE.BoxGeometry(0.45, 7.6, 0.45);
        const steelMat = new THREE.MeshLambertMaterial({ color: 0x334155 });
        const pL = new THREE.Mesh(pillarGeo, steelMat);
        pL.position.set(-5.3, 3.8, 0);
        const pR = new THREE.Mesh(pillarGeo, steelMat);
        pR.position.set(5.3, 3.8, 0);
        const bar = new THREE.Mesh(new THREE.BoxGeometry(11.1, 0.45, 0.45), steelMat);
        bar.position.set(0, 7.4, 0);
        archGroup.add(pL, pR, bar);
        archGroup.position.z = z;
        scene.add(archGroup);
        props.push({ mesh: archGroup, span: 145, type: 'arch' });

        [-1, 1].forEach(side => {
          const h = 10 + Math.random() * 18;
          const w = 6 + Math.random() * 5;
          const dLen = 9 + Math.random() * 5;
          const col = bColors[Math.floor(Math.random() * bColors.length)];
          const bMesh = new THREE.Mesh(
            new THREE.BoxGeometry(w, h, dLen),
            new THREE.MeshLambertMaterial({ color: col })
          );
          bMesh.position.set(side * (TRACK_WIDTH / 2 + 6.5 + Math.random() * 2.5), h / 2 - 1, z);
          // Place glowing Halaphoria & Wafy Wafiyya logo billboards on ~45% of buildings facing the track!
          if (Math.random() < 0.45) {
            const useHala = Math.random() < 0.5;
            const bbTex = useHala ? trainHalaTex : trainWafyTex;
            const bbFrameColor = useHala ? 0xffd43b : 0x38bdf8;
            const bbW = dLen * 0.86;
            const bbH = bbW * 0.34;
            const bbFace = new THREE.Mesh(
              new THREE.PlaneGeometry(bbW, bbH),
              new THREE.MeshBasicMaterial({ map: bbTex, side: THREE.DoubleSide })
            );
            // Mount on the building face looking inward toward the track
            bbFace.rotation.y = side === -1 ? Math.PI / 2 : -Math.PI / 2;
            bbFace.position.set(-side * (w / 2 + 0.14), Math.min(h * 0.14, 2.2), 0);
            bMesh.add(bbFace);

            const bbBack = new THREE.Mesh(
              new THREE.BoxGeometry(0.12, bbH + 0.3, bbW + 0.3),
              new THREE.MeshBasicMaterial({ color: bbFrameColor })
            );
            bbBack.position.set(-side * (w / 2 + 0.06), Math.min(h * 0.14, 2.2), 0);
            bMesh.add(bbBack);
          }
          scene.add(bMesh);
          props.push({ mesh: bMesh, span: 145, type: 'building' });

          if (Math.random() > 0.45) {
            const tree = new THREE.Group();
            const trunk = new THREE.Mesh(
              new THREE.CylinderGeometry(0.22, 0.3, 1.8, 6),
              new THREE.MeshLambertMaterial({ color: 0x7c4a2d })
            );
            trunk.position.y = 0.9;
            const crown = new THREE.Mesh(
              new THREE.SphereGeometry(1.15, 7, 6),
              new THREE.MeshLambertMaterial({ color: 0x22c55e })
            );
            crown.position.y = 2.5;
            tree.add(trunk, crown);
            tree.position.set(side * (TRACK_WIDTH / 2 + 2.8), 0, z + 6);
            scene.add(tree);
            props.push({ mesh: tree, span: 145, type: 'tree' });
          }
        });
      }

      // ===== Player Character =====
      const playerGroup = new THREE.Group();
      const bodyMat = new THREE.MeshLambertMaterial({ color: 0xff4d6d });
      const capMat = new THREE.MeshLambertMaterial({ color: 0xffd43b });
      const skinMat = new THREE.MeshLambertMaterial({ color: 0xf4c29f });
      const jeansMat = new THREE.MeshLambertMaterial({ color: 0x1e3a8a });
      const shoeMat = new THREE.MeshLambertMaterial({ color: 0xffffff });
      const bagMat = new THREE.MeshLambertMaterial({ color: 0x0f172a });

      const torso = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.92, 0.46), bodyMat);
      torso.position.y = 1.26;
      torso.castShadow = true;

      const backpack = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.65, 0.28), bagMat);
      backpack.position.set(0, 1.28, 0.34);

      // 3D Jetpack visual (visible while flying!)
      const jetpackMesh = new THREE.Group();
      const tankGeo = new THREE.CylinderGeometry(0.14, 0.14, 0.72, 10);
      const tankMat = new THREE.MeshStandardMaterial({ color: 0xff7b00, metalness: 0.65, roughness: 0.25 });
      const tankL = new THREE.Mesh(tankGeo, tankMat);
      tankL.position.set(-0.22, 1.32, 0.42);
      const tankR = new THREE.Mesh(tankGeo, tankMat);
      tankR.position.set(0.22, 1.32, 0.42);
      const flameMat = new THREE.MeshBasicMaterial({ color: 0xffe066 });
      const flameGeo = new THREE.ConeGeometry(0.13, 0.68, 8);
      const flameL = new THREE.Mesh(flameGeo, flameMat);
      flameL.rotation.x = Math.PI;
      flameL.position.set(-0.22, 0.62, 0.42);
      const flameR = new THREE.Mesh(flameGeo, flameMat);
      flameR.rotation.x = Math.PI;
      flameR.position.set(0.22, 0.62, 0.42);
      jetpackMesh.add(tankL, tankR, flameL, flameR);
      jetpackMesh.visible = false;

      const head = new THREE.Mesh(new THREE.SphereGeometry(0.32, 12, 10), skinMat);
      head.position.y = 2.02;
      head.castShadow = true;

      // Spiky anime hair (using capMat so wardrobe hair color updates live!)
      const hairBase = new THREE.Mesh(new THREE.SphereGeometry(0.34, 12, 10), capMat);
      hairBase.position.set(0, 2.14, 0.02);
      const hairSpikes = new THREE.Group();
      const spikeConfigs = [
        [0, 2.46, -0.05, -0.25, 0, 0, 0.16, 0.42],
        [-0.22, 2.38, -0.02, -0.2, 0, 0.55, 0.14, 0.38],
        [0.22, 2.38, -0.02, -0.2, 0, -0.55, 0.14, 0.38],
        [-0.18, 2.32, 0.22, -0.85, 0, 0.35, 0.15, 0.36],
        [0.18, 2.32, 0.22, -0.85, 0, -0.35, 0.15, 0.36],
        [0, 2.36, 0.26, -1.0, 0, 0, 0.16, 0.42],
        [-0.31, 2.16, 0.04, 0, 0, 1.05, 0.12, 0.32],
        [0.31, 2.16, 0.04, 0, 0, -1.05, 0.12, 0.32]
      ];
      spikeConfigs.forEach(([x, y, z, rx, ry, rz, r, h]) => {
        const sp = new THREE.Mesh(new THREE.ConeGeometry(r, h, 6), capMat);
        sp.position.set(x, y, z);
        sp.rotation.set(rx, ry, rz);
        hairSpikes.add(sp);
      });

      // Ninja Headband + Metallic Forehead Plate + Flowing Tails
      const headbandMat = new THREE.MeshLambertMaterial({ color: 0x1e3a8a });
      const headband = new THREE.Mesh(new THREE.CylinderGeometry(0.345, 0.345, 0.12, 14), headbandMat);
      headband.position.set(0, 2.1, 0);
      const plate = new THREE.Mesh(
        new THREE.BoxGeometry(0.3, 0.1, 0.05),
        new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.85, roughness: 0.2 })
      );
      plate.position.set(0, 2.1, -0.33);
      const tailGroup = new THREE.Group();
      tailGroup.position.set(0, 2.08, 0.34);
      const tailGeo = new THREE.BoxGeometry(0.08, 0.44, 0.03);
      const tailL = new THREE.Mesh(tailGeo, headbandMat);
      tailL.position.set(-0.07, -0.18, 0.08);
      tailL.rotation.set(0.55, 0, 0.22);
      const tailR = new THREE.Mesh(tailGeo, headbandMat);
      tailR.position.set(0.07, -0.18, 0.08);
      tailR.rotation.set(0.55, 0, -0.22);
      tailGroup.add(tailL, tailR);

      // Anime Expressive Eyes + Face Details
      const eyeWhiteMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
      const pupilMat = new THREE.MeshBasicMaterial({ color: 0x1d4ed8 });
      const eyeL = new THREE.Mesh(new THREE.SphereGeometry(0.065, 8, 8), eyeWhiteMat);
      eyeL.scale.set(1, 1.15, 0.45);
      eyeL.position.set(-0.12, 1.99, -0.29);
      const eyeR = eyeL.clone();
      eyeR.position.x = 0.12;
      const pupilL = new THREE.Mesh(new THREE.SphereGeometry(0.04, 8, 8), pupilMat);
      pupilL.position.set(-0.12, 1.985, -0.315);
      const pupilR = pupilL.clone();
      pupilR.position.x = 0.12;

      // Distinct character-specific 3D groups (toggled live by rebuildCharacterVisual!)
      // --- Hair variants ---
      const hairNaruto = new THREE.Group();
      const hnBase = new THREE.Mesh(new THREE.SphereGeometry(0.34, 12, 10), capMat);
      hnBase.position.set(0, 2.15, 0.02);
      hairNaruto.add(hnBase);
      [
        [0, 2.52, -0.02, -0.1, 0, 0, 0.17, 0.48],
        [-0.26, 2.40, 0.0, -0.15, 0, 0.65, 0.15, 0.44],
        [0.26, 2.40, 0.0, -0.15, 0, -0.65, 0.15, 0.44],
        [-0.36, 2.22, 0.06, 0, 0, 1.18, 0.13, 0.38],
        [0.36, 2.22, 0.06, 0, 0, -1.18, 0.13, 0.38],
        [0, 2.38, 0.28, -1.1, 0, 0, 0.17, 0.45],
        [-0.2, 2.32, 0.24, -0.95, 0, 0.38, 0.15, 0.38],
        [0.2, 2.32, 0.24, -0.95, 0, -0.38, 0.15, 0.38]
      ].forEach(([x, y, z, rx, ry, rz, r, h]) => {
        const sp = new THREE.Mesh(new THREE.ConeGeometry(r, h, 6), capMat);
        sp.position.set(x, y, z); sp.rotation.set(rx, ry, rz); hairNaruto.add(sp);
      });

      const hairSasuke = new THREE.Group();
      const hsBase = new THREE.Mesh(new THREE.SphereGeometry(0.33, 12, 10), capMat);
      hsBase.position.set(0, 2.13, 0.03);
      hairSasuke.add(hsBase);
      // Sharp back-swept duckbutt spikes + long front bangs framing face
      [
        [0, 2.38, 0.30, -1.25, 0, 0, 0.19, 0.56],
        [-0.18, 2.34, 0.28, -1.2, 0, 0.25, 0.15, 0.48],
        [0.18, 2.34, 0.28, -1.2, 0, -0.25, 0.15, 0.48],
        [-0.26, 2.12, -0.14, 0.2, 0, 0.45, 0.12, 0.42],
        [0.26, 2.12, -0.14, 0.2, 0, -0.45, 0.12, 0.42],
        [0, 2.48, 0.12, -0.85, 0, 0, 0.16, 0.42]
      ].forEach(([x, y, z, rx, ry, rz, r, h]) => {
        const sp = new THREE.Mesh(new THREE.ConeGeometry(r, h, 5), capMat);
        sp.position.set(x, y, z); sp.rotation.set(rx, ry, rz); hairSasuke.add(sp);
      });

      const hairSakura = new THREE.Group();
      const hskTop = new THREE.Mesh(new THREE.SphereGeometry(0.35, 14, 12), capMat);
      hskTop.position.set(0, 2.14, 0.03);
      hairSakura.add(hskTop);
      // Smooth bob sides + back curtain
      const hskBack = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.38, 0.56, 12), capMat);
      hskBack.position.set(0, 1.92, 0.1);
      const hskL = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.44, 0.26), capMat);
      hskL.position.set(-0.28, 1.96, -0.06);
      hskL.rotation.z = -0.16;
      const hskR = hskL.clone();
      hskR.position.x = 0.28;
      hskR.rotation.z = 0.16;
      hairSakura.add(hskBack, hskL, hskR);

      const hairKakashi = new THREE.Group();
      const hkBase = new THREE.Mesh(new THREE.SphereGeometry(0.33, 12, 10), capMat);
      hkBase.position.set(0, 2.14, 0.02);
      hairKakashi.add(hkBase);
      // Tall gravity-defying slanted spikes leaning dramatically to the right!
      [
        [0.14, 2.58, 0.0, 0, 0, -0.58, 0.18, 0.62],
        [0.02, 2.52, 0.14, -0.35, 0, -0.68, 0.15, 0.52],
        [-0.08, 2.48, -0.04, 0.1, 0, -0.52, 0.14, 0.48],
        [0.26, 2.42, -0.04, 0, 0, -0.92, 0.14, 0.48],
        [0.20, 2.38, 0.20, -0.5, 0, -0.82, 0.13, 0.42]
      ].forEach(([x, y, z, rx, ry, rz, r, h]) => {
        const sp = new THREE.Mesh(new THREE.ConeGeometry(r, h, 6), capMat);
        sp.position.set(x, y, z); sp.rotation.set(rx, ry, rz); hairKakashi.add(sp);
      });

      // --- Unique Character Signature Accessories & Effects ---
      const fxNaruto = new THREE.Group();
      // Cheek whiskers
      const whiskerMat = new THREE.MeshBasicMaterial({ color: 0x334155 });
      [-1, 1].forEach(side => {
        for (let i = 0; i < 3; i++) {
          const w = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.016, 0.02), whiskerMat);
          w.position.set(side * 0.20, 1.94 - i * 0.032, -0.26);
          w.rotation.z = side * (0.12 - i * 0.08);
          fxNaruto.add(w);
        }
      });
      // Giant red summoning scroll on back
      const scrollCyl = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.96, 12), bagMat);
      scrollCyl.rotation.z = Math.PI / 2;
      scrollCyl.position.set(0, 1.56, 0.46);
      const scrollCapMat = new THREE.MeshBasicMaterial({ color: 0xfef08a });
      const scL = new THREE.Mesh(new THREE.CylinderGeometry(0.175, 0.175, 0.08, 12), scrollCapMat);
      scL.rotation.z = Math.PI / 2; scL.position.set(-0.46, 1.56, 0.46);
      const scR = scL.clone(); scR.position.x = 0.46;
      fxNaruto.add(scrollCyl, scL, scR);
      // Glowing spinning Wind Chakra Orb (right hand)
      const rasenganOrb = new THREE.Mesh(
        new THREE.SphereGeometry(0.24, 14, 12),
        new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.78 })
      );
      rasenganOrb.position.set(0.72, 1.15, -0.22);
      const rasenganRing = new THREE.Mesh(
        new THREE.TorusGeometry(0.32, 0.035, 8, 20),
        new THREE.MeshBasicMaterial({ color: 0xe0f2fe })
      );
      rasenganRing.position.copy(rasenganOrb.position);
      fxNaruto.add(rasenganOrb, rasenganRing);

      const fxSasuke = new THREE.Group();
      // Purple rope belt (Obi) + huge bow at back
      const ropeMat = new THREE.MeshLambertMaterial({ color: 0x7c3aed });
      const ropeBelt = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.09, 8, 18), ropeMat);
      ropeBelt.rotation.x = Math.PI / 2;
      ropeBelt.position.set(0, 0.88, 0);
      const bowL = new THREE.Mesh(new THREE.SphereGeometry(0.18, 10, 8), ropeMat);
      bowL.scale.set(1.3, 0.8, 0.7); bowL.position.set(-0.22, 0.9, 0.48);
      const bowR = bowL.clone(); bowR.position.x = 0.22;
      // Diagonal Katana sword across back
      const blade = new THREE.Mesh(
        new THREE.BoxGeometry(0.08, 1.55, 0.06),
        new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.7, roughness: 0.3 })
      );
      blade.position.set(0.05, 1.38, 0.42);
      blade.rotation.z = -0.68;
      const hilt = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.34, 0.09), new THREE.MeshBasicMaterial({ color: 0xf8fafc }));
      hilt.position.set(0.56, 1.82, 0.42);
      hilt.rotation.z = -0.68;
      fxSasuke.add(ropeBelt, bowL, bowR, blade, hilt);
      // Lightning ring at left hand
      const chidoriRing = new THREE.Mesh(
        new THREE.TorusGeometry(0.28, 0.04, 6, 16),
        new THREE.MeshBasicMaterial({ color: 0x93c5fd })
      );
      chidoriRing.position.set(-0.7, 1.15, -0.2);
      fxSasuke.add(chidoriRing);

      const fxSakura = new THREE.Group();
      // Pleated ninja tunic skirt
      const skirt = new THREE.Mesh(new THREE.ConeGeometry(0.58, 0.56, 12, 1, true), bodyMat);
      skirt.position.set(0, 0.76, 0);
      skirt.material = new THREE.MeshLambertMaterial({ color: 0xe11d48, side: THREE.DoubleSide });
      fxSakura.add(skirt);
      // Orbiting Cherry Blossom Petals
      const petalGroup = new THREE.Group();
      petalGroup.position.set(0, 1.35, 0);
      const petalMat = new THREE.MeshBasicMaterial({ color: 0xf9a8d4, side: THREE.DoubleSide });
      for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2;
        const p = new THREE.Mesh(new THREE.CircleGeometry(0.11, 6), petalMat);
        p.position.set(Math.cos(ang) * 0.92, Math.sin(i * 1.3) * 0.35, Math.sin(ang) * 0.92);
        petalGroup.add(p);
      }
      fxSakura.add(petalGroup);

      const fxKakashi = new THREE.Group();
      // Navy Face Mask covering lower face
      const mask = new THREE.Mesh(
        new THREE.CylinderGeometry(0.328, 0.315, 0.24, 14),
        new THREE.MeshLambertMaterial({ color: 0x0f172a })
      );
      mask.position.set(0, 1.88, -0.02);
      // Jonin Tactical Vest shoulder pads & chest pockets
      const vestMat = new THREE.MeshLambertMaterial({ color: 0x166534 });
      const padL = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.16, 0.52), vestMat);
      padL.position.set(-0.42, 1.66, 0);
      const padR = padL.clone(); padR.position.x = 0.42;
      const pocketL = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.22, 0.12), vestMat);
      pocketL.position.set(-0.18, 1.34, -0.26);
      const pocketR = pocketL.clone(); pocketR.position.x = 0.18;
      // Dramatic fluttering navy scarf
      const scarf = new THREE.Mesh(
        new THREE.BoxGeometry(0.22, 0.85, 0.05),
        new THREE.MeshLambertMaterial({ color: 0x1e3a8a })
      );
      scarf.position.set(0.18, 1.32, 0.46);
      scarf.rotation.x = 0.45;
      fxKakashi.add(mask, padL, padR, pocketL, pocketR, scarf);

      const cap = new THREE.Group();
      cap.add(hairNaruto, hairSasuke, hairSakura, hairKakashi, headband, plate, tailGroup, eyeL, eyeR, pupilL, pupilR);
      playerGroup.add(fxNaruto, fxSasuke, fxSakura, fxKakashi);
      const brim = new THREE.Mesh(new THREE.BoxGeometry(0.01, 0.01, 0.01), headbandMat);
      brim.visible = false;

      function updateCharacterShape(charId) {
        hairNaruto.visible = charId === 'naruto';
        hairSasuke.visible = charId === 'sasuke';
        hairSakura.visible = charId === 'sakura';
        hairKakashi.visible = charId === 'kakashi';

        fxNaruto.visible = charId === 'naruto';
        fxSasuke.visible = charId === 'sasuke';
        fxSakura.visible = charId === 'sakura';
        fxKakashi.visible = charId === 'kakashi';

        // Tilted headband for Kakashi covering one eye!
        headband.rotation.z = charId === 'kakashi' ? 0.24 : 0;
        plate.rotation.z = charId === 'kakashi' ? 0.24 : 0;
        eyeL.visible = charId !== 'kakashi';
        pupilL.visible = charId !== 'kakashi';

        // Distinct anime eye colors per character
        if (charId === 'naruto') pupilMat.color.set(0x2563eb);      // Bright blue
        else if (charId === 'sasuke') pupilMat.color.set(0xdc2626); // Crimson Sharingan glint
        else if (charId === 'sakura') pupilMat.color.set(0x10b981); // Emerald green
        else pupilMat.color.set(0x0f172a);                          // Dark sharp eye

        // Hide regular backpack on Naruto (has giant scroll) and Sasuke (has katana)
        backpack.visible = (charId === 'sakura' || charId === 'kakashi');
      }

      const armGeo = new THREE.BoxGeometry(0.22, 0.72, 0.22);
      const legGeo = new THREE.BoxGeometry(0.26, 0.76, 0.26);
      const leftArm = new THREE.Mesh(armGeo, bodyMat);
      leftArm.position.set(-0.5, 1.22, 0);
      const rightArm = new THREE.Mesh(armGeo, bodyMat);
      rightArm.position.set(0.5, 1.22, 0);

      const leftLeg = new THREE.Mesh(legGeo, jeansMat);
      leftLeg.position.set(-0.2, 0.44, 0);
      leftLeg.castShadow = true;
      const rightLeg = new THREE.Mesh(legGeo, jeansMat);
      rightLeg.position.set(0.2, 0.44, 0);
      rightLeg.castShadow = true;

      const lShoe = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.16, 0.42), shoeMat);
      lShoe.position.set(0, -0.36, -0.06);
      leftLeg.add(lShoe);
      const rShoe = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.16, 0.42), shoeMat);
      rShoe.position.set(0, -0.36, -0.06);
      rightLeg.add(rShoe);

      const shieldBubble = new THREE.Mesh(
        new THREE.SphereGeometry(1.45, 16, 14),
        new THREE.MeshBasicMaterial({ color: 0x00f5d4, transparent: true, opacity: 0.24, wireframe: false })
      );
      shieldBubble.position.y = 1.25;
      shieldBubble.visible = false;

      const magnetRing = new THREE.Mesh(
        new THREE.TorusGeometry(1.1, 0.08, 8, 24),
        new THREE.MeshBasicMaterial({ color: 0xff595e, transparent: true, opacity: 0.85 })
      );
      magnetRing.rotation.x = Math.PI / 2;
      magnetRing.position.y = 1.25;
      magnetRing.visible = false;

      playerGroup.add(torso, backpack, jetpackMesh, head, cap, brim, leftArm, rightArm, leftLeg, rightLeg, shieldBubble, magnetRing);
      scene.add(playerGroup);

      // Dynamic ground contact shadow blob
      const shadowBlob = new THREE.Mesh(
        new THREE.CircleGeometry(0.68, 16),
        new THREE.MeshBasicMaterial({ color: 0x0f172a, transparent: true, opacity: 0.34, depthWrite: false })
      );
      shadowBlob.rotation.x = -Math.PI / 2;
      shadowBlob.position.set(0, 0.04, 0);
      scene.add(shadowBlob);

      // ===== Naruto Anime-Style Villain Chaser (Akatsuki-inspired Rogue Ninja) =====
      const villainGroup = new THREE.Group();
      const cloakMat = new THREE.MeshLambertMaterial({ color: 0x0f172a });
      const cloudMatRed = new THREE.MeshBasicMaterial({ color: 0xdc2626 });
      const vSkinMat = new THREE.MeshLambertMaterial({ color: 0xe2c0a4 });
      const vHairMat = new THREE.MeshLambertMaterial({ color: 0x111827 });

      // Flowing black cloak body + flared bottom
      const vCloak = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.62, 1.65, 10), cloakMat);
      vCloak.position.y = 1.05;
      // High red-lined villain collar
      const vCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.42, 0.32, 10), cloudMatRed);
      vCollar.position.y = 1.82;
      // Iconic red cloud emblems on cloak
      [[-0.2, 1.25, -0.44], [0.22, 0.88, -0.48], [0, 1.15, 0.44]].forEach(([x, y, z]) => {
        const cld = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 8), cloudMatRed);
        cld.scale.set(1.4, 0.75, 0.5);
        cld.position.set(x, y, z);
        villainGroup.add(cld);
      });
      // Head + spiky dark hair + glowing crimson eyes
      const vHead = new THREE.Mesh(new THREE.SphereGeometry(0.31, 12, 10), vSkinMat);
      vHead.position.y = 2.08;
      const vHairBase = new THREE.Mesh(new THREE.SphereGeometry(0.33, 10, 8), vHairMat);
      vHairBase.position.set(0, 2.2, 0.03);
      for (let i = 0; i < 6; i++) {
        const sp = new THREE.Mesh(new THREE.ConeGeometry(0.13, 0.38, 5), vHairMat);
        const a = (i / 6) * Math.PI * 2;
        sp.position.set(Math.cos(a) * 0.22, 2.42, Math.sin(a) * 0.18 + 0.06);
        sp.rotation.z = -Math.cos(a) * 0.55;
        sp.rotation.x = Math.sin(a) * 0.45 - 0.3;
        villainGroup.add(sp);
      }
      const vEyeMat = new THREE.MeshBasicMaterial({ color: 0xff2a2a });
      const vEyeL = new THREE.Mesh(new THREE.SphereGeometry(0.055, 6, 6), vEyeMat);
      vEyeL.position.set(-0.11, 2.06, -0.28);
      const vEyeR = vEyeL.clone();
      vEyeR.position.x = 0.11;
      // Villain arms & feet
      const vArmL = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.76, 0.22), cloakMat);
      vArmL.position.set(-0.48, 1.32, 0);
      const vArmR = vArmL.clone();
      vArmR.position.x = 0.48;
      const vAura = new THREE.Mesh(
        new THREE.TorusGeometry(0.75, 0.06, 6, 20),
        new THREE.MeshBasicMaterial({ color: 0xdc2626, transparent: true, opacity: 0.75 })
      );
      vAura.rotation.x = Math.PI / 2;
      vAura.position.y = 0.12;
      villainGroup.add(vCloak, vCollar, vHead, vHairBase, vEyeL, vEyeR, vArmL, vArmR, vAura);
      villainGroup.scale.set(1.16, 1.16, 1.16);
      villainGroup.position.set(0.65, 0, 12);
      villainGroup.visible = false;
      scene.add(villainGroup);

      // ===== Characters & Wardrobe System =====
      const CHARACTERS = [
        { id: 'naruto', name: 'Naruto', role: 'Wind Ninja', emoji: '🍥', skin: '#f4c29f', body: '#ff7b00', cap: '#ffd43b', band: '#1e3a8a', pants: '#f97316', shoes: '#1e293b', bag: '#b91c1c', scale: 1.0 },
        { id: 'sasuke', name: 'Sasuke', role: 'Shadow Blade', emoji: '⚡', skin: '#f1d0b8', body: '#1e3a8a', cap: '#111827', band: '#0f172a', pants: '#1e293b', shoes: '#334155', bag: '#7c3aed', scale: 1.01 },
        { id: 'sakura', name: 'Sakura', role: 'Blossom Ninja', emoji: '🌸', skin: '#f6d2be', body: '#e11d48', cap: '#f472b6', band: '#be123c', pants: '#1e293b', shoes: '#0f172a', bag: '#be185d', scale: 0.96 },
        { id: 'kakashi', name: 'Kakashi', role: 'Copy Ninja', emoji: '🌪', skin: '#e8c4a8', body: '#15803d', cap: '#e2e8f0', band: '#1e293b', pants: '#0f172a', shoes: '#1e3a8a', bag: '#334155', scale: 1.05 }
      ];

      const SWATCHES = {
        body: ['#ff7b00', '#1e3a8a', '#e11d48', '#15803d', '#6d28d9', '#1e293b'],
        cap: ['#ffd43b', '#111827', '#f472b6', '#e2e8f0', '#ef4444', '#38bdf8'],
        pants: ['#f97316', '#1e293b', '#0f172a', '#1e3a8a', '#065f46'],
        shoes: ['#1e293b', '#0f172a', '#334155', '#b91c1c', '#f8fafc'],
        bag: ['#b91c1c', '#7c3aed', '#0f172a', '#f59e0b']
      };

      let currentLook = {
        charId: 'naruto',
        skin: '#f4c29f',
        body: '#ff7b00',
        cap: '#ffd43b',
        band: '#1e3a8a',
        pants: '#f97316',
        shoes: '#1e293b',
        bag: '#b91c1c',
        scale: 1.0
      };

      try {
        const savedLook = JSON.parse(localStorage.getItem(LOOK_KEY) || 'null');
        if (savedLook && savedLook.charId) currentLook = { ...currentLook, ...savedLook };
      } catch (e) {}

      function applyLook() {
        skinMat.color.set(currentLook.skin);
        bodyMat.color.set(currentLook.body);
        capMat.color.set(currentLook.cap);
        if (currentLook.band) headbandMat.color.set(currentLook.band);
        if (typeof updateCharacterShape === 'function') updateCharacterShape(currentLook.charId);
        jeansMat.color.set(currentLook.pants);
        shoeMat.color.set(currentLook.shoes);
        bagMat.color.set(currentLook.bag);
        try { localStorage.setItem(LOOK_KEY, JSON.stringify(currentLook)); } catch (e) {}
      }

      function renderCharactersAndWardrobe() {
        const grid = document.getElementById('char-grid');
        if (grid) {
          grid.innerHTML = '';
          CHARACTERS.forEach(ch => {
            const btn = document.createElement('button');
            btn.className = 'char-card' + (currentLook.charId === ch.id ? ' selected' : '');
            btn.innerHTML = `<div class="char-avatar" style="background:${ch.body};border-color:${ch.cap};">${ch.emoji}</div><div class="char-name">${ch.name}</div><div class="char-role">${ch.role}</div>`;
            btn.addEventListener('click', () => {
              sfx.init(); sfx.lane();
              currentLook = {
                charId: ch.id,
                skin: ch.skin,
                body: ch.body,
                cap: ch.cap,
                band: ch.band,
                pants: ch.pants,
                shoes: ch.shoes,
                bag: ch.bag,
                scale: ch.scale
              };
              applyLook();
              renderCharactersAndWardrobe();
            });
            grid.appendChild(btn);
          });
        }

        Object.keys(SWATCHES).forEach(part => {
          const row = document.getElementById('swatch-' + part);
          if (!row) return;
          row.innerHTML = '';
          SWATCHES[part].forEach(hex => {
            const b = document.createElement('button');
            b.className = 'swatch' + (currentLook[part].toLowerCase() === hex.toLowerCase() ? ' selected' : '');
            b.style.background = hex;
            b.setAttribute('aria-label', hex);
            b.addEventListener('click', () => {
              sfx.init(); sfx.lane();
              currentLook[part] = hex;
              applyLook();
              renderCharactersAndWardrobe();
            });
            row.appendChild(b);
          });
        });
      }

      function switchTab(tabName) {
        document.querySelectorAll('.nav-tab').forEach(t => {
          t.classList.toggle('active', t.dataset.tab === tabName);
        });
        document.querySelectorAll('.tab-pane').forEach(p => {
          p.classList.toggle('active', p.id === 'pane-' + tabName);
        });
        sfx.init();
      }

      document.querySelectorAll('.nav-tab').forEach(t => {
        t.addEventListener('click', () => switchTab(t.dataset.tab));
      });
      document.getElementById('btn-goto-chars').addEventListener('click', () => switchTab('chars'));
      document.getElementById('btn-goto-dress').addEventListener('click', () => switchTab('dress'));
      document.getElementById('btn-chars-to-dress').addEventListener('click', () => switchTab('dress'));
      document.getElementById('btn-dress-back').addEventListener('click', () => switchTab('home'));

      applyLook();
      renderCharactersAndWardrobe();

      // ===== Dynamic Entity Lists =====
      let obstacles = [];
      let coins = [];
      let powerups = [];
      let particles = [];
      let coinFlipToggle = 0;

      // Shared 3D Logo Coin Materials
      const coinGeo = new THREE.CylinderGeometry(0.56, 0.56, 0.14, 24);
      const coinRimHala = new THREE.MeshStandardMaterial({
        color: 0xffd43b, emissive: 0xb87700, emissiveIntensity: 0.4, metalness: 0.72, roughness: 0.24
      });
      const coinRimWafy = new THREE.MeshStandardMaterial({
        color: 0x38bdf8, emissive: 0x0369a1, emissiveIntensity: 0.45, metalness: 0.65, roughness: 0.24
      });
      const coinFaceHalaMat = new THREE.MeshBasicMaterial({ map: coinFaceHalaTex });
      const coinFaceWafyMat = new THREE.MeshBasicMaterial({ map: coinFaceWafyTex });

      const coinMatsHala = [coinRimHala, coinFaceHalaMat, coinFaceHalaMat];
      const coinMatsWafy = [coinRimWafy, coinFaceWafyMat, coinFaceWafyMat];

      const barrierBarMat = new THREE.MeshLambertMaterial({ map: barrierTex });
      const legMetalMat = new THREE.MeshLambertMaterial({ color: 0x334155 });

      function spawnCoin(laneIdx, y, z, kind = null) {
        const isHala = kind ? (kind === 'hala') : (coinFlipToggle++ % 2 === 0);
        const holder = new THREE.Group();
        const disc = new THREE.Mesh(coinGeo, isHala ? coinMatsHala : coinMatsWafy);
        disc.rotation.x = Math.PI / 2;
        holder.add(disc);
        holder.position.set(LANES[laneIdx], y, z);
        holder.rotation.y = Math.random() * 0.6;
        scene.add(holder);
        coins.push({ mesh: holder, isHala, burstColor: isHala ? 0xffd43b : 0x38bdf8 });
      }

      function spawnCoinLine(laneIdx, startZ, count, spacing = 2.6, y = 1.15, arc = false) {
        for (let i = 0; i < count; i++) {
          const z = startZ - i * spacing;
          const cy = arc ? y + Math.sin((i / (count - 1)) * Math.PI) * 2.1 : y;
          spawnCoin(laneIdx, cy, z);
        }
      }

      // Crisp 3D icon badge textures for every power-up so you know what each one does instantly!
      function makePowerupBadgeTexture(type) {
        const c = document.createElement('canvas');
        c.width = 256;
        c.height = 256;
        const g = c.getContext('2d');

        const styles = {
          magnet: { bg1: '#ff4d6d', bg2: '#b91c1c', ring: '#ffe066', label: 'MAGNET' },
          shield: { bg1: '#00f5d4', bg2: '#0284c7', ring: '#ffffff', label: 'SHIELD' },
          double: { bg1: '#ffe066', bg2: '#f59e0b', ring: '#ffffff', label: '2X' },
          jetpack: { bg1: '#ff9f1c', bg2: '#ea580c', ring: '#fef08a', label: 'FLY' }
        };
        const st = styles[type] || styles.magnet;

        // Outer bright ring
        g.fillStyle = st.ring;
        g.beginPath();
        g.arc(128, 128, 122, 0, Math.PI * 2);
        g.fill();

        // Rich radial background circle
        const grad = g.createRadialGradient(104, 92, 16, 128, 128, 114);
        grad.addColorStop(0, st.bg1);
        grad.addColorStop(1, st.bg2);
        g.fillStyle = grad;
        g.beginPath();
        g.arc(128, 128, 108, 0, Math.PI * 2);
        g.fill();

        g.textAlign = 'center';
        g.textBaseline = 'middle';

        if (type === 'magnet') {
          // Crisp drawn U-shaped Horseshoe Magnet icon
          g.save();
          g.translate(128, 122);
          g.strokeStyle = '#ffffff';
          g.lineWidth = 30;
          g.lineCap = 'butt';
          g.beginPath();
          g.arc(0, 12, 48, Math.PI, 0, false);
          g.stroke();
          // Vertical legs
          g.fillStyle = '#ffffff';
          g.fillRect(-63, -44, 30, 58);
          g.fillRect(33, -44, 30, 58);
          // Metallic silver tips
          g.fillStyle = '#e2e8f0';
          g.fillRect(-63, -44, 30, 22);
          g.fillRect(33, -44, 30, 22);
          g.restore();
        } else if (type === 'shield') {
          // Crisp Shield icon
          g.save();
          g.translate(128, 124);
          g.fillStyle = '#ffffff';
          g.beginPath();
          g.moveTo(0, -64);
          g.lineTo(54, -40);
          g.lineTo(44, 18);
          g.quadraticCurveTo(26, 54, 0, 68);
          g.quadraticCurveTo(-26, 54, -44, 18);
          g.lineTo(-54, -40);
          g.closePath();
          g.fill();
          g.fillStyle = '#0284c7';
          g.beginPath();
          g.moveTo(0, -44);
          g.lineTo(36, -26);
          g.lineTo(29, 14);
          g.quadraticCurveTo(16, 38, 0, 48);
          g.closePath();
          g.fill();
          g.restore();
        } else if (type === 'double') {
          // Bold crisp 2X badge
          g.fillStyle = '#111827';
          g.font = '900 116px Inter, system-ui, sans-serif';
          g.fillText('2X', 128, 134);
        } else if (type === 'jetpack') {
          // Crisp Rocket / Jetpack icon
          g.save();
          g.translate(128, 122);
          g.rotate(-0.45);
          // Rocket flame
          g.fillStyle = '#fef08a';
          g.beginPath();
          g.moveTo(-18, 36);
          g.lineTo(0, 74);
          g.lineTo(18, 36);
          g.closePath();
          g.fill();
          // Fins
          g.fillStyle = '#991b1b';
          g.beginPath();
          g.moveTo(-24, 12); g.lineTo(-48, 42); g.lineTo(-18, 38); g.closePath(); g.fill();
          g.beginPath();
          g.moveTo(24, 12); g.lineTo(48, 42); g.lineTo(18, 38); g.closePath(); g.fill();
          // Rocket body
          g.fillStyle = '#ffffff';
          g.beginPath();
          g.ellipse(0, -4, 28, 52, 0, 0, Math.PI * 2);
          g.fill();
          // Window
          g.fillStyle = '#38bdf8';
          g.beginPath();
          g.arc(0, -14, 13, 0, Math.PI * 2);
          g.fill();
          g.restore();
        }

        return new THREE.CanvasTexture(c);
      }

      const puTextures = {
        magnet: makePowerupBadgeTexture('magnet'),
        shield: makePowerupBadgeTexture('shield'),
        double: makePowerupBadgeTexture('double'),
        jetpack: makePowerupBadgeTexture('jetpack')
      };
      const puColors = { magnet: 0xff4d6d, shield: 0x00f5d4, double: 0xffd43b, jetpack: 0xff7b00 };
      const puDiscGeo = new THREE.CylinderGeometry(0.68, 0.68, 0.16, 24);

      function spawnPowerup(laneIdx, z, forceType = null) {
        const types = ['magnet', 'shield', 'double', 'jetpack'];
        const type = forceType || types[Math.floor(Math.random() * types.length)];
        const group = new THREE.Group();
        const color = puColors[type];

        const rimMat = new THREE.MeshStandardMaterial({
          color, emissive: color, emissiveIntensity: 0.45, roughness: 0.25, metalness: 0.55
        });
        const faceMat = new THREE.MeshBasicMaterial({ map: puTextures[type] });
        const core = new THREE.Mesh(puDiscGeo, [rimMat, faceMat, faceMat]);
        core.rotation.x = Math.PI / 2;

        const halo = new THREE.Mesh(
          new THREE.TorusGeometry(0.84, 0.06, 8, 24),
          new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.85 })
        );
        group.add(core, halo);
        group.position.set(LANES[laneIdx], 1.4, z);
        scene.add(group);
        powerups.push({ mesh: group, core, halo, type, collected: false });
      }

      function spawnTrain(laneIdx, z, moving = false, withRamp = false) {
        const palette = trainTexList[Math.floor(Math.random() * trainTexList.length)];
        const length = 14 + (moving ? 2 : 0);
        const height = 3.6;
        const width = 2.25;
        const group = new THREE.Group();

        const sideMat = new THREE.MeshLambertMaterial({ map: palette.side });
        const frontMat = new THREE.MeshLambertMaterial({ color: palette.front });
        const roofMat = new THREE.MeshLambertMaterial({ color: palette.roof });

        const body = new THREE.Mesh(
          new THREE.BoxGeometry(width, height, length),
          [sideMat, sideMat, roofMat, frontMat, frontMat, frontMat]
        );
        body.position.y = height / 2 + 0.1;
        body.castShadow = true;
        body.receiveShadow = true;
        group.add(body);

        const wind = new THREE.Mesh(
          new THREE.BoxGeometry(1.75, 0.95, 0.08),
          new THREE.MeshBasicMaterial({ color: 0x1e293b })
        );
        wind.position.set(0, 2.55, length / 2 + 0.03);
        group.add(wind);

        const hlMat = new THREE.MeshBasicMaterial({ color: moving ? 0xffffff : 0xfef08a });
        [-0.7, 0.7].forEach(hx => {
          const hl = new THREE.Mesh(new THREE.CircleGeometry(moving ? 0.28 : 0.19, 12), hlMat);
          hl.position.set(hx, 1.05, length / 2 + 0.05);
          group.add(hl);
        });
        let beacon = null;
        if (moving) {
          // Bright red pulsing roof beacon so players clearly recognize moving oncoming trains!
          beacon = new THREE.Mesh(
            new THREE.SphereGeometry(0.28, 10, 8),
            new THREE.MeshBasicMaterial({ color: 0xff2a2a })
          );
          beacon.position.set(0, height + 0.42, length / 2 - 0.8);
          group.add(beacon);
        }

        let hasRamp = false;
        const rampLen = 5.6;
        if (withRamp && !moving) {
          hasRamp = true;
          const roofTop = height + 0.1;
          const slopeLen = Math.hypot(rampLen, roofTop);
          // Positive rotation.x tilts the +Z end (facing player) DOWN to the ground
          // and the -Z end UP to meet the train roof!
          const angle = Math.atan2(roofTop, rampLen);

          const rampGeo = new THREE.BoxGeometry(width * 0.98, 0.26, slopeLen);
          const rampMat = new THREE.MeshStandardMaterial({
            color: 0xffb703, emissive: 0xd97706, emissiveIntensity: 0.32, roughness: 0.4
          });
          const ramp = new THREE.Mesh(rampGeo, rampMat);
          ramp.rotation.x = angle;
          ramp.position.set(0, roofTop / 2, length / 2 + rampLen / 2);
          group.add(ramp);

          // Glowing side rails sloping smoothly down toward the player
          const railGeo = new THREE.BoxGeometry(0.14, 0.48, slopeLen);
          const railMat = new THREE.MeshBasicMaterial({ color: 0xffe066 });
          [-width * 0.46, width * 0.46].forEach(rx => {
            const rl = new THREE.Mesh(railGeo, railMat);
            rl.rotation.x = angle;
            rl.position.set(rx, roofTop / 2 + 0.22, length / 2 + rampLen / 2);
            group.add(rl);
          });

          // Clear step/stair treads rising from ground (+Z) up to the train roof (-Z)
          const steps = 6;
          const stepH = roofTop / steps;
          const stepD = rampLen / steps;
          const stepMat = new THREE.MeshStandardMaterial({
            color: 0x1e293b, emissive: 0x0f172a, roughness: 0.5
          });
          const stripeMat = new THREE.MeshBasicMaterial({ color: 0xffe066 });
          for (let i = 0; i < steps; i++) {
            const h = (steps - i) * stepH;
            const zPos = length / 2 + i * stepD + stepD / 2;
            const tread = new THREE.Mesh(new THREE.BoxGeometry(width * 0.92, h, stepD), stepMat);
            tread.position.set(0, h / 2, zPos);
            group.add(tread);

            // Bright yellow edge stripe on each step front
            const edge = new THREE.Mesh(new THREE.BoxGeometry(width * 0.92, 0.08, 0.14), stripeMat);
            edge.position.set(0, h + 0.02, zPos + stepD / 2 - 0.05);
            group.add(edge);
          }
        }

        group.position.set(LANES[laneIdx], 0, z);
        scene.add(group);

        obstacles.push({
          mesh: group,
          type: 'train',
          lane: laneIdx,
          width,
          height,
          length,
          speed: moving ? 18 : 0,
          moving,
          beacon,
          hasRamp,
          rampLen: hasRamp ? rampLen : 0,
          roofY: height + 0.1
        });

        if (hasRamp || Math.random() > 0.35) {
          for (let i = -5; i <= 5; i += 2.5) {
            spawnCoin(laneIdx, height + 1.15, z + i);
          }
        }
      }

      function spawnLowBarrier(laneIdx, z) {
        const group = new THREE.Group();
        const bar = new THREE.Mesh(new THREE.BoxGeometry(2.35, 0.82, 0.36), barrierBarMat);
        bar.position.y = 1.05;
        bar.castShadow = true;
        const l1 = new THREE.Mesh(new THREE.BoxGeometry(0.18, 1.2, 0.24), legMetalMat);
        l1.position.set(-0.98, 0.6, 0);
        const l2 = l1.clone();
        l2.position.x = 0.98;
        group.add(bar, l1, l2);
        group.position.set(LANES[laneIdx], 0, z);
        scene.add(group);
        obstacles.push({
          mesh: group,
          type: 'low',
          lane: laneIdx,
          width: 2.35,
          height: 1.46,
          length: 0.6,
          speed: 0
        });
        spawnCoinLine(laneIdx, z + 3.8, 5, 1.9, 1.2, true);
      }

      function spawnHighBarrier(laneIdx, z) {
        const group = new THREE.Group();
        const sign = new THREE.Mesh(new THREE.BoxGeometry(2.45, 1.45, 0.36), barrierBarMat);
        sign.position.y = 2.42;
        sign.castShadow = true;
        const l1 = new THREE.Mesh(new THREE.BoxGeometry(0.18, 3.1, 0.22), legMetalMat);
        l1.position.set(-1.12, 1.55, 0);
        const l2 = l1.clone();
        l2.position.x = 1.12;
        group.add(sign, l1, l2);
        group.position.set(LANES[laneIdx], 0, z);
        scene.add(group);
        obstacles.push({
          mesh: group,
          type: 'high',
          lane: laneIdx,
          width: 2.4,
          bottomY: 1.66,
          height: 3.15,
          length: 0.6,
          speed: 0
        });
        spawnCoinLine(laneIdx, z + 2.8, 4, 2.0, 0.72, false);
      }

      function spawnBurst(pos, colorHex, count = 8) {
        const pMat = new THREE.MeshBasicMaterial({ color: colorHex });
        const pGeo = new THREE.BoxGeometry(0.18, 0.18, 0.18);
        for (let i = 0; i < count; i++) {
          const m = new THREE.Mesh(pGeo, pMat);
          m.position.copy(pos);
          scene.add(m);
          particles.push({
            mesh: m,
            vel: new THREE.Vector3(
              (Math.random() - 0.5) * 9,
              2 + Math.random() * 6,
              (Math.random() - 0.5) * 9
            ),
            life: 0.42 + Math.random() * 0.22
          });
        }
      }

      // ===== Game State =====
      let state = 'start';
      let score = 0;
      let coinsCount = 0;
      let speed = 22;
      let runTime = 0;
      let spawnTimer = 0;
      let shakeTime = 0;

      let targetLane = 1;
      let prevLane = 1;
      let playerX = 0;
      let playerY = 0;
      let velY = 0;
      let groundY = 0;
      let isJumping = false;
      let isSliding = false;
      let slideTimer = 0;

      const activePU = { magnet: 0, shield: 0, double: 0, jetpack: 0 };
      let jetpackCharges = 1;
      let coinsSinceJetpack = 0;
      let landingGrace = 0;
      let chaserTimer = 0; // >0 means rogue anime villain is right behind chasing!
      let chaserX = 0;
      let chaserZ = 12;
      let stumbleCooldown = 0;
      let villainActiveChase = false;
      let skyCoinTimer = 0;
      const JETPACK_DURATION = 7.0;
      const JETPACK_HEIGHT = 6.8;

      function activateJetpack() {
        if (state !== 'playing') return;
        if (activePU.jetpack > 0) return;
        activePU.jetpack = JETPACK_DURATION;
        isSliding = false;
        slideTimer = 0;
        isJumping = false;
        velY = 0;
        sfx.jetpack();
        showToast('🚀 Jetpack Active!');
        // Spawn welcoming sky coin trails across all 3 lanes
        for (let l = 0; l < 3; l++) {
          spawnCoinLine(l, -18, 6, 3.0, JETPACK_HEIGHT + 0.85, false);
        }
        skyCoinTimer = 0.7;
        updateHUD();
      }

      function useJetpackButton() {
        sfx.init();
        if (state !== 'playing') return;
        if (jetpackCharges > 0 && activePU.jetpack <= 0) {
          jetpackCharges--;
          activateJetpack();
        }
      }

      function updateHUD() {
        scoreEl.textContent = Math.floor(score);
        coinEl.textContent = coinsCount;
        bestEl.textContent = highScore;
        const mult = activePU.double > 0 ? 2 : 1;
        multBadgeEl.textContent = `x${mult}`;
        multBadgeEl.style.background = mult === 2
          ? 'linear-gradient(135deg,#ffe066,#ff595e)'
          : 'linear-gradient(135deg,#ff9f1c,#ff595e)';

        let html = '';
        if (activePU.magnet > 0) {
          const pct = Math.min(100, (activePU.magnet / 8) * 100);
          html += `<div class="pw-item"><span class="pw-icon" style="background:#ff595e;">🧲</span><div class="pw-track"><div class="pw-fill" style="width:${pct}%;background:#ff595e;"></div></div></div>`;
        }
        if (activePU.shield > 0) {
          const pct = Math.min(100, (activePU.shield / 10) * 100);
          html += `<div class="pw-item"><span class="pw-icon" style="background:#00d68f;">🛡</span><div class="pw-track"><div class="pw-fill" style="width:${pct}%;background:#00f5d4;"></div></div></div>`;
        }
        if (activePU.double > 0) {
          const pct = Math.min(100, (activePU.double / 10) * 100);
          html += `<div class="pw-item"><span class="pw-icon" style="background:#ffd43b;color:#111;">2x</span><div class="pw-track"><div class="pw-fill" style="width:${pct}%;background:#ffd43b;"></div></div></div>`;
        }
        if (activePU.jetpack > 0) {
          const pct = Math.min(100, (activePU.jetpack / JETPACK_DURATION) * 100);
          html += `<div class="pw-item"><span class="pw-icon" style="background:#ff7b00;">🚀</span><div class="pw-track"><div class="pw-fill" style="width:${pct}%;background:#ffb703;"></div></div></div>`;
        }
        powerupBarEl.innerHTML = html;

        if (state === 'playing' && jetpackCharges > 0 && activePU.jetpack <= 0) {
          btnJetpack.classList.add('ready');
          jetpackLabel.textContent = jetpackCharges > 1 ? `FLY! (${jetpackCharges})` : 'FLY!';
        } else {
          btnJetpack.classList.remove('ready');
        }
      }

      function clearDynamic() {
        obstacles.forEach(o => scene.remove(o.mesh));
        coins.forEach(c => scene.remove(c.mesh));
        powerups.forEach(p => scene.remove(p.mesh));
        particles.forEach(p => scene.remove(p.mesh));
        obstacles = [];
        coins = [];
        powerups = [];
        particles = [];
      }

      function resetGame() {
        clearDynamic();
        score = 0;
        coinsCount = 0;
        speed = 23;
        runTime = 0;
        spawnTimer = 0.25;
        shakeTime = 0;

        targetLane = 1;
        playerX = 0;
        playerY = 0;
        velY = 0;
        groundY = 0;
        isJumping = false;
        isSliding = false;
        slideTimer = 0;

        activePU.magnet = 0;
        activePU.shield = 0;
        activePU.double = 0;
        activePU.jetpack = 0;
        jetpackCharges = 1;
        coinsSinceJetpack = 0;
        landingGrace = 0;
        prevLane = 1;
        chaserTimer = 4.5;
        chaserX = 0.65;
        chaserZ = 3.2;
        stumbleCooldown = 0;
        villainActiveChase = false;
        villainGroup.visible = true;
        skyCoinTimer = 0;
        shieldBubble.visible = false;
        magnetRing.visible = false;
        jetpackMesh.visible = false;

        playerGroup.position.set(0, 0, 0);
        playerGroup.rotation.set(0, 0, 0);
        playerGroup.scale.set(currentLook.scale, currentLook.scale, currentLook.scale);

        // Friendly opening: coin trail leading directly up a climbable train ramp!
        spawnCoinLine(1, -12, 4, 2.5, 1.15, false);
        spawnTrain(1, -34, false, true);
        spawnPowerup(0, -28, 'jetpack');
        spawnCoinLine(2, -32, 5, 2.5, 1.15, false);
        updateHUD();
      }

      function startGame() {
        sfx.init();
        resetGame();
        state = 'playing';
        startOverlay.classList.add('hidden');
        hudEl.style.display = 'flex';
        pauseOverlay.classList.add('hidden');
        gameoverOverlay.classList.add('hidden');
        sfx.lane();
      }

      function togglePause() {
        if (state === 'playing') {
          state = 'paused';
          pauseOverlay.classList.remove('hidden');
          btnJetpack.classList.remove('ready');
        } else if (state === 'paused') {
          state = 'playing';
          pauseOverlay.classList.add('hidden');
        }
      }

      function goToMainPage() {
        state = 'start';
        clearDynamic();
        playerGroup.position.set(0, 0, 0);
        playerGroup.rotation.set(0, 0, 0);
        playerGroup.scale.set(currentLook.scale, currentLook.scale, currentLook.scale);
        pauseOverlay.classList.add('hidden');
        gameoverOverlay.classList.add('hidden');
        startOverlay.classList.remove('hidden');
        hudEl.style.display = 'none';
        btnJetpack.classList.remove('ready');
        villainGroup.visible = false;
        chaserTimer = 0;
        villainActiveChase = false;
        syncHomeStats();
        switchTab('home');
      }

      function triggerGameOver() {
        state = 'gameover';
        btnJetpack.classList.remove('ready');
        sfx.crash();
        shakeTime = 0.45;
        flashEl.style.opacity = '0.55';
        setTimeout(() => { flashEl.style.opacity = '0'; }, 160);
        spawnBurst(new THREE.Vector3(playerX, playerY + 1.2, 0), 0xff4d6d, 16);

        const finalScore = Math.floor(score);
        let isNewBest = false;
        if (finalScore > highScore) {
          highScore = finalScore;
          isNewBest = true;
          try { localStorage.setItem(BEST_KEY, String(highScore)); } catch (e) {}
        }
        totalCoins += coinsCount;
        try { localStorage.setItem(COINS_KEY, String(totalCoins)); } catch (e) {}
        syncHomeStats();

        goScoreEl.textContent = finalScore;
        goCoinsEl.textContent = coinsCount;
        goBestEl.textContent = highScore;
        newBestBadge.style.display = isNewBest ? 'inline-block' : 'none';
        bestEl.textContent = highScore;

        setTimeout(() => {
          if (state === 'gameover') gameoverOverlay.classList.remove('hidden');
        }, 380);
      }

      // ===== Player Actions =====
      function setLane(l) {
        if (state !== 'playing') return;
        const clamped = Math.max(0, Math.min(2, l));
        if (clamped !== targetLane) {
          prevLane = targetLane;
          targetLane = clamped;
          sfx.lane();
        }
      }
      function moveLeft() { setLane(targetLane - 1); }
      function moveRight() { setLane(targetLane + 1); }
      function jump() {
        if (state !== 'playing') return;
        if (!isJumping) {
          isJumping = true;
          isSliding = false;
          slideTimer = 0;
          velY = JUMP_VEL;
          sfx.jump();
        }
      }
      function slide() {
        if (state !== 'playing') return;
        if (isJumping) velY = -28;
        isSliding = true;
        slideTimer = 0.62;
        sfx.slide();
      }



      // Button events
      btnStart.addEventListener('click', startGame);
      document.getElementById('btn-start-chars').addEventListener('click', startGame);
      document.getElementById('btn-start-dress').addEventListener('click', startGame);
      btnRetry.addEventListener('click', startGame);
      btnPause.addEventListener('click', togglePause);
      btnResume.addEventListener('click', togglePause);
      btnRestartPause.addEventListener('click', startGame);
      document.getElementById('btn-home-pause').addEventListener('click', goToMainPage);
      document.getElementById('btn-home-go').addEventListener('click', goToMainPage);
      btnMute.addEventListener('click', () => { sfx.init(); sfx.toggleMute(); });
      btnJetpack.addEventListener('pointerdown', e => { e.preventDefault(); e.stopPropagation(); useJetpackButton(); });
      btnJetpack.addEventListener('click', e => { e.stopPropagation(); useJetpackButton(); });



      // Keyboard controls
      window.addEventListener('keydown', e => {
        if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Space'].includes(e.code)) {
          e.preventDefault();
        }
        if (e.code === 'KeyP' || e.code === 'Escape') { togglePause(); return; }
        if ((state === 'start' || state === 'gameover') && (e.code === 'Space' || e.code === 'Enter')) { startGame(); return; }
        if (state !== 'playing') return;
        sfx.init();
        if (e.code === 'ArrowLeft' || e.code === 'KeyA') moveLeft();
        else if (e.code === 'ArrowRight' || e.code === 'KeyD') moveRight();
        else if (e.code === 'ArrowUp' || e.code === 'KeyW' || e.code === 'Space') jump();
        else if (e.code === 'ArrowDown' || e.code === 'KeyS') slide();
        else if (e.code === 'KeyF' || e.code === 'ShiftLeft' || e.code === 'ShiftRight') useJetpackButton();
      });

      // Professional 1-lane-step Subway Surfers swipe controls!
      // A small flick moves EXACTLY one lane left/right (never jumps two lanes at once).
      let pDown = false, pStartX = 0, pStartY = 0, pDidSwipe = false;
      const SWIPE_THRESHOLD = 24;

      canvas.addEventListener('pointerdown', e => {
        sfx.init();
        if (state !== 'playing') return;
        pDown = true;
        pStartX = e.clientX;
        pStartY = e.clientY;
        pDidSwipe = false;
      });

      canvas.addEventListener('pointermove', e => {
        if (!pDown || pDidSwipe || state !== 'playing') return;
        const dx = e.clientX - pStartX;
        const dy = e.clientY - pStartY;
        if (Math.abs(dx) >= SWIPE_THRESHOLD || Math.abs(dy) >= SWIPE_THRESHOLD) {
          pDidSwipe = true;
          if (Math.abs(dx) > Math.abs(dy)) {
            if (dx > 0) moveRight();
            else moveLeft();
          } else {
            if (dy < 0) jump();
            else slide();
          }
        }
      });

      window.addEventListener('pointerup', e => {
        if (pDown && !pDidSwipe && state === 'playing') {
          // Gentle tap fallback: steps only 1 lane toward the tapped side
          const w = window.innerWidth || 1;
          if (e.clientX < w * 0.44) moveLeft();
          else if (e.clientX > w * 0.56) moveRight();
        }
        pDown = false;
      });
      window.addEventListener('pointercancel', () => { pDown = false; });

      // ===== Wave Spawner =====
      function spawnWave() {
        const lanes = [0, 1, 2];
        for (let i = lanes.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [lanes[i], lanes[j]] = [lanes[j], lanes[i]];
        }

        const r = Math.random();
        if (r < 0.36) {
          const withRamp = Math.random() > 0.15;
          spawnTrain(lanes[0], SPAWN_Z, false, withRamp);
          if (Math.random() > 0.45) spawnTrain(lanes[1], SPAWN_Z - 8, true, false);
          else spawnCoinLine(lanes[1], SPAWN_Z + 5, 5, 2.6, 1.15, false);
          if (Math.random() > 0.55) spawnHighBarrier(lanes[2], SPAWN_Z - 3);
        } else if (r < 0.62) {
          spawnTrain(lanes[0], SPAWN_Z, true, false);
          spawnTrain(lanes[1], SPAWN_Z - 2, false, Math.random() > 0.35);
          spawnCoinLine(lanes[2], SPAWN_Z + 6, 6, 2.6, 1.15, false);
        } else if (r < 0.79) {
          spawnLowBarrier(lanes[0], SPAWN_Z);
          spawnHighBarrier(lanes[1], SPAWN_Z);
          if (Math.random() > 0.5) spawnLowBarrier(lanes[2], SPAWN_Z - 6);
        } else {
          spawnTrain(lanes[0], SPAWN_Z - 10, true, false);
          spawnCoinLine(lanes[1], SPAWN_Z + 4, 6, 2.4, 1.15, false);
          if (Math.random() > 0.5) spawnHighBarrier(lanes[2], SPAWN_Z + 1);
        }

        if (Math.random() < 0.24) {
          spawnPowerup(lanes[2], SPAWN_Z + 9);
        }
      }

      // ===== Main Loop =====
      let lastTime = performance.now();
      let animId = null;

      function animate(now) {
        animId = requestAnimationFrame(animate);
        const dt = Math.min((now - lastTime) / 1000, 0.05);
        lastTime = now;

        if (state === 'start') {
          runTime += dt;
          trackTex.offset.y -= dt * 0.25;
          const sc = currentLook.scale || 1;
          playerGroup.scale.set(sc, sc, sc);
          playerGroup.position.set(0, Math.sin(runTime * 3) * 0.04, 0);
          shadowBlob.position.set(0, 0.05, 0);
          shadowBlob.scale.setScalar(currentLook.scale || 1);
          // Slowly showcase front & back (hoodie, cap, shoes, backpack) on the main page!
          playerGroup.rotation.set(0, Math.PI + Math.sin(runTime * 0.9) * 0.95, 0);
          tailGroup.rotation.x = Math.sin(runTime * 4) * 0.14;
          // Unique anime model animations!
          rasenganRing.rotation.x += dt * 7;
          rasenganRing.rotation.y += dt * 5;
          rasenganOrb.scale.setScalar(0.92 + Math.sin(runTime * 14) * 0.14);
          chidoriRing.rotation.z += dt * 11;
          chidoriRing.scale.setScalar(0.9 + Math.sin(runTime * 18) * 0.18);
          petalGroup.rotation.y += dt * 2.4;
          scarf.rotation.x = 0.38 + Math.sin(runTime * 10) * 0.22;
          leftLeg.rotation.x = Math.sin(runTime * 3.5) * 0.14;
          rightLeg.rotation.x = -Math.sin(runTime * 3.5) * 0.14;
          leftArm.rotation.x = -Math.sin(runTime * 3.5) * 0.18;
          rightArm.rotation.x = Math.sin(runTime * 3.5) * 0.18;
          camera.position.set(0, 2.35, 5.2);
          camera.lookAt(0, 0.95, 0);
          renderer.render(scene, camera);
          return;
        }

        if (state === 'paused') {
          renderer.render(scene, camera);
          return;
        }

        if (state === 'playing') {
          runTime += dt;
          speed = Math.min(46, 23 + runTime * 0.36);

          trackTex.offset.y -= (speed * dt) / 12.8;
          for (const p of props) {
            p.mesh.position.z += speed * dt;
            if (p.mesh.position.z > 25) {
              p.mesh.position.z -= p.span;
            }
          }

          const mult = activePU.double > 0 ? 2 : 1;
          score += speed * dt * 0.42 * mult;

          if (activePU.magnet > 0) {
            activePU.magnet = Math.max(0, activePU.magnet - dt);
            magnetRing.visible = true;
            magnetRing.rotation.z += dt * 5;
          } else {
            magnetRing.visible = false;
          }
          if (activePU.shield > 0) {
            activePU.shield = Math.max(0, activePU.shield - dt);
            shieldBubble.visible = true;
            shieldBubble.rotation.y += dt * 2.2;
          } else {
            shieldBubble.visible = false;
          }
          if (activePU.double > 0) {
            activePU.double = Math.max(0, activePU.double - dt);
          }
          if (landingGrace > 0) {
            landingGrace = Math.max(0, landingGrace - dt);
          }
          if (stumbleCooldown > 0) {
            stumbleCooldown = Math.max(0, stumbleCooldown - dt);
          }

          const isFlying = activePU.jetpack > 0;

          // Animate Akatsuki-style Villain chasing right behind the player!
          if (chaserTimer > 0 && !isFlying) {
            chaserTimer = Math.max(0, chaserTimer - dt);
            villainGroup.visible = true;
            // Offset slightly left/right so the villain is clearly visible right behind the runner!
            const sideOff = playerX > 0.5 ? -0.78 : 0.78;
            const desiredVX = playerX + sideOff;
            chaserX += (desiredVX - chaserX) * Math.min(1, dt * 6.5);
            const targetZ = 2.65;
            chaserZ += (targetZ - chaserZ) * Math.min(1, dt * 5.5);
            villainGroup.position.set(chaserX, Math.abs(Math.sin(runTime * 14)) * 0.16, chaserZ);
            villainGroup.rotation.z = (desiredVX - chaserX) * -0.08;
            vArmL.rotation.x = Math.sin(runTime * 14) * 0.85;
            vArmR.rotation.x = -Math.sin(runTime * 14) * 0.85;
            vAura.rotation.z += dt * 5;
            vAura.scale.setScalar(0.95 + Math.sin(runTime * 10) * 0.12);
            if (chaserTimer === 0) {
              if (villainActiveChase) showToast('Escaped the Villain!');
              villainActiveChase = false;
            }
          } else if (chaserTimer <= 0) {
            if (villainGroup.visible) {
              chaserZ += dt * 10;
              villainGroup.position.z = chaserZ;
              if (chaserZ > 12) villainGroup.visible = false;
            }
          } else {
            // While flying with jetpack, villain stays far below/behind
            villainGroup.visible = false;
          }

          if (isFlying) {
            activePU.jetpack = Math.max(0, activePU.jetpack - dt);
            jetpackMesh.visible = true;
            // Flicker rocket flames
            const fScale = 0.8 + Math.random() * 0.65;
            flameL.scale.y = fScale;
            flameR.scale.y = fScale;
            // Trail spark particles
            if (Math.random() < 0.55) {
              spawnBurst(new THREE.Vector3(playerX + (Math.random() - 0.5) * 0.4, playerY + 0.45, 0.55), 0xffb703, 1);
            }
            // Spawn continuous aerial logo coins!
            skyCoinTimer -= dt;
            if (skyCoinTimer <= 0) {
              const laneChoice = Math.floor(Math.random() * 3);
              spawnCoinLine(laneChoice, -72, 5, 2.8, JETPACK_HEIGHT + 0.85, false);
              skyCoinTimer = 0.58;
            }
            if (activePU.jetpack === 0) {
              landingGrace = 1.6;
              jetpackMesh.visible = false;
              showToast('Landing...');
            }
          } else {
            jetpackMesh.visible = false;
          }

          spawnTimer -= dt;
          if (spawnTimer <= 0) {
            spawnWave();
            spawnTimer = Math.max(0.72, 1.65 - (speed - 23) * 0.032);
          }

          const desiredX = LANES[targetLane];
          const dx = desiredX - playerX;
          playerX += dx * Math.min(1, dt * 15);
          playerGroup.rotation.z = -dx * 0.095;

          if (isSliding) {
            slideTimer -= dt;
            if (slideTimer <= 0) isSliding = false;
          }

          // 1) Advance obstacle positions FIRST so physics & collisions share the exact same frame
          for (let i = obstacles.length - 1; i >= 0; i--) {
            const o = obstacles[i];
            o.mesh.position.z += (speed + o.speed) * dt;
            if (o.beacon) {
              o.beacon.scale.setScalar(0.85 + Math.abs(Math.sin(runTime * 10)) * 0.55);
            }
            if (o.mesh.position.z > DESPAWN_Z + 12) {
              scene.remove(o.mesh);
              obstacles.splice(i, 1);
            }
          }

          // 2) Calculate ground/ramp/roof support cleanly
          let supportY = 0;
          for (const o of obstacles) {
            if (o.type === 'train') {
              const oz = o.mesh.position.z;
              const ox = o.mesh.position.x;
              if (Math.abs(playerX - ox) < 1.45) {
                const frontZ = oz + o.length / 2;
                const backZ = oz - o.length / 2;
                // Case A: Player is on the stepped ramp in front of train (frontZ < 0 <= frontZ + rampLen)
                if (o.hasRamp && frontZ < 0 && frontZ + o.rampLen + 0.6 >= 0) {
                  const progress = Math.max(0, Math.min(1, (0 - (frontZ + o.rampLen)) / (-o.rampLen)));
                  supportY = Math.max(supportY, progress * o.roofY);
                }
                // Case B: Player is on/over the train body
                else if (frontZ >= 0 && backZ <= 0.4) {
                  if (o.hasRamp && frontZ < 1.8) {
                    // Coming smoothly off the top of the ramp onto the roof
                    supportY = Math.max(supportY, o.roofY);
                  } else if (playerY >= o.roofY - 0.35) {
                    // Already at roof height (from ramp or adjacent roof jump) — NO jumping from ground!
                    supportY = Math.max(supportY, o.roofY);
                  }
                }
              }
            }
          }
          groundY = supportY;

          if (isFlying) {
            playerY += (JETPACK_HEIGHT - playerY) * Math.min(1, dt * 6);
            velY = 0;
            isJumping = false;
            playerGroup.rotation.x = -0.28;
          } else {
            playerGroup.rotation.x *= Math.max(0, 1 - dt * 10);
            if (playerY > groundY || velY > 0) {
              isJumping = true;
              velY -= GRAVITY * dt;
              playerY += velY * dt;
              if (playerY <= groundY) {
                playerY = groundY;
                velY = 0;
                if (isJumping) {
                  spawnBurst(new THREE.Vector3(playerX, groundY + 0.1, 0), 0xe2e8f0, 4);
                }
                isJumping = false;
              }
            } else {
              playerY = groundY;
              isJumping = false;
            }
          }

          playerGroup.position.set(playerX, playerY, 0);
          // Update dynamic contact shadow directly under player on ground/roof
          shadowBlob.position.set(playerX, groundY + 0.05, 0);
          const airGap = Math.max(0, playerY - groundY);
          const shScale = Math.max(0.45, 1 - airGap * 0.14);
          shadowBlob.scale.setScalar(shScale);
          shadowBlob.material.opacity = Math.max(0.1, 0.36 - airGap * 0.05);

          // Drift clouds smoothly for atmospheric depth
          cloudGroup.children.forEach(cl => {
            cl.position.z += dt * (2.5 + speed * 0.05);
            if (cl.position.z > 24) cl.position.z = -115;
          });

          // Dynamic speed-reactive camera FOV (feels super snappy!)
          const baseFov = (window.innerWidth < window.innerHeight ? 74 : 60);
          const targetFov = baseFov + Math.max(0, (speed - 23) * 0.38) + (isFlying ? 6 : 0);
          camera.fov += (targetFov - camera.fov) * Math.min(1, dt * 4);
          camera.updateProjectionMatrix();
          tailGroup.rotation.x = 0.35 + Math.sin(runTime * 16) * 0.25;
          // Unique anime model animations!
          rasenganRing.rotation.x += dt * 7;
          rasenganRing.rotation.y += dt * 5;
          rasenganOrb.scale.setScalar(0.92 + Math.sin(runTime * 14) * 0.14);
          chidoriRing.rotation.z += dt * 11;
          chidoriRing.scale.setScalar(0.9 + Math.sin(runTime * 18) * 0.18);
          petalGroup.rotation.y += dt * 2.4;
          scarf.rotation.x = 0.38 + Math.sin(runTime * 10) * 0.22;
          if (isSliding && !isJumping && !isFlying) {
            playerGroup.scale.set(1.06, 0.52, 1.06);
            leftArm.rotation.x = -0.5;
            rightArm.rotation.x = -0.5;
          } else {
            playerGroup.scale.set(1, 1, 1);
            const swing = Math.sin(runTime * (12 + speed * 0.22));
            if (isFlying) {
              leftLeg.rotation.x = 0.25;
              rightLeg.rotation.x = 0.15;
              leftArm.rotation.x = -1.6;
              rightArm.rotation.x = -1.6;
            } else if (isJumping) {
              leftLeg.rotation.x = 0.6;
              rightLeg.rotation.x = -0.5;
              leftArm.rotation.x = -1.1;
              rightArm.rotation.x = -1.1;
            } else {
              leftLeg.rotation.x = swing * 0.85;
              rightLeg.rotation.x = -swing * 0.85;
              leftArm.rotation.x = -swing * 0.78;
              rightArm.rotation.x = swing * 0.78;
            }
          }

          const pTop = playerY + (isSliding ? 1.05 : 2.15);
          const pBottom = playerY + 0.12;
          const pHalfW = 0.44;

          for (let i = obstacles.length - 1; i >= 0; i--) {
            const o = obstacles[i];
            const oz = o.mesh.position.z;
            const ox = o.mesh.position.x;

            const hitX = Math.abs(playerX - ox) < (o.width / 2 + pHalfW - 0.14);
            const hitZ = Math.abs(oz) < (o.length / 2 + 0.45);
            if (hitX && hitZ && !isFlying && landingGrace <= 0) {
              let crashed = false;
              if (o.type === 'low') {
                if (pBottom < o.height - 0.18) crashed = true;
              } else if (o.type === 'high') {
                if (pTop > o.bottomY + 0.08 && pBottom < o.height) crashed = true;
              } else if (o.type === 'train') {
                const frontZ = oz + o.length / 2;
                const steppingOffRamp = o.hasRamp && frontZ >= -0.4 && frontZ <= 2.0 && playerY >= o.roofY - 1.1;
                if (!steppingOffRamp && playerY < o.roofY - 0.35) {
                  crashed = true;
                }
              }

              if (crashed) {
                if (stumbleCooldown > 0) continue;
                // Detect whether this is a LIGHT SIDE/GRAZE bump vs a HEAD-ON full-speed hit!
                let isLightBump = false;
                if (o.type === 'low' || o.type === 'high') {
                  // Grazing a barrier is a light stumble (unless villain is already chasing!)
                  isLightBump = true;
                } else if (o.type === 'train') {
                  const frontZ = oz + o.length / 2;
                  // Side-brushing a stationary train while switching lanes = light stumble
                  // Slamming straight into the front of a train (or ANY moving oncoming train) = DEAD!
                  const hitSide = Math.abs(playerX - ox) > 0.72;
                  const notHeadOn = frontZ < -0.5;
                  if (!o.moving && (hitSide || notHeadOn)) {
                    isLightBump = true;
                  }
                }

                if (activePU.shield > 0) {
                  activePU.shield = 0;
                  shieldBubble.visible = false;
                  chaserTimer = 0;
                  villainActiveChase = false;
                  sfx.shieldBreak();
                  shakeTime = 0.25;
                  showToast('Shield Saved You!');
                  spawnBurst(new THREE.Vector3(playerX, playerY + 1.2, 0), 0x00f5d4, 14);
                  scene.remove(o.mesh);
                  obstacles.splice(i, 1);
                } else if (isLightBump && !villainActiveChase) {
                  // Light bump! Always bounce to a DIFFERENT safe lane & summon the Villain chaser!
                  if (o.type === 'train') {
                    targetLane = (prevLane !== o.lane) ? prevLane : (o.lane === 0 ? 1 : o.lane === 2 ? 1 : 0);
                    prevLane = targetLane;
                  } else {
                    scene.remove(o.mesh);
                    obstacles.splice(i, 1);
                  }
                  chaserTimer = 8.0;
                  villainActiveChase = true;
                  stumbleCooldown = 1.0;
                  chaserZ = 4.2;
                  chaserX = playerX + (playerX > 0.5 ? -0.78 : 0.78);
                  villainGroup.visible = true;
                  shakeTime = 0.26;
                  flashEl.style.opacity = '0.35';
                  setTimeout(() => { flashEl.style.opacity = '0'; }, 150);
                  sfx.shieldBreak();
                  showToast('⚠ Villain Chasing You!');
                  spawnBurst(new THREE.Vector3(playerX, playerY + 1.0, 0), 0xdc2626, 12);
                } else {
                  // Full-speed head-on train crash OR hit again while villain is right behind -> Game Over!
                  chaserZ = 1.65;
                  villainGroup.visible = true;
                  villainGroup.position.set(playerX + 0.45, 0, chaserZ);
                  showToast(villainActiveChase ? 'Caught by the Villain!' : '💥 Direct Crash!');
                  triggerGameOver();
                  break;
                }
              }
            }
          }

          // Update & collect 3D logo coins
          const magnetActive = activePU.magnet > 0;
          for (let i = coins.length - 1; i >= 0; i--) {
            const c = coins[i];
            c.mesh.position.z += speed * dt;
            c.mesh.rotation.y += dt * 3.0;

            if (magnetActive && c.mesh.position.z > -20 && c.mesh.position.z < 3) {
              const targetPos = new THREE.Vector3(playerX, playerY + 1.2, 0);
              c.mesh.position.lerp(targetPos, Math.min(1, dt * 11));
            }

            const distSq =
              Math.pow(c.mesh.position.x - playerX, 2) +
              Math.pow(c.mesh.position.y - (playerY + 1.15), 2) +
              Math.pow(c.mesh.position.z, 2);

            if (distSq < (isFlying ? 2.8 : 1.95)) {
              coinsCount += 1;
              if (!isFlying) {
                coinsSinceJetpack += 1;
                if (coinsSinceJetpack >= 15 && jetpackCharges < 3) {
                  coinsSinceJetpack = 0;
                  jetpackCharges += 1;
                  showToast('🚀 Jetpack Charge Ready!');
                }
              }
              score += 5 * mult;
              sfx.coin();
              spawnBurst(c.mesh.position, c.burstColor, 6);
              scene.remove(c.mesh);
              coins.splice(i, 1);
              continue;
            }
            if (c.mesh.position.z > DESPAWN_Z) {
              scene.remove(c.mesh);
              coins.splice(i, 1);
            }
          }

          for (let i = powerups.length - 1; i >= 0; i--) {
            const p = powerups[i];
            p.mesh.position.z += speed * dt;
            p.mesh.rotation.y = Math.sin(runTime * 3.2 + p.mesh.position.z * 0.1) * 0.35;
            p.halo.rotation.z += dt * 2.2;

            const distSq =
              Math.pow(p.mesh.position.x - playerX, 2) +
              Math.pow(p.mesh.position.y - (playerY + 1.2), 2) +
              Math.pow(p.mesh.position.z, 2);

            if (distSq < 2.2) {
              sfx.powerup();
              if (p.type === 'magnet') {
                activePU.magnet = 8;
                showToast('🧲 Magnet Active!');
              } else if (p.type === 'shield') {
                activePU.shield = 10;
                showToast('🛡 Shield Active!');
              } else if (p.type === 'jetpack') {
                activateJetpack();
              } else {
                activePU.double = 10;
                showToast('⚡ 2x Score Boost!');
              }
              spawnBurst(p.mesh.position, 0xffffff, 12);
              scene.remove(p.mesh);
              powerups.splice(i, 1);
              continue;
            }
            if (p.mesh.position.z > DESPAWN_Z) {
              scene.remove(p.mesh);
              powerups.splice(i, 1);
            }
          }

          speedLinesEl.style.opacity = speed > 31 ? String(Math.min(0.9, (speed - 31) / 14)) : '0';

          const camX = playerX * 0.52;
          const camY = 4.9 + playerY * 0.72;
          const camZ = isFlying ? 11.4 : 9.2;
          camera.position.x += (camX - camera.position.x) * Math.min(1, dt * 8);
          camera.position.y += (camY - camera.position.y) * Math.min(1, dt * 8);
          camera.position.z += (camZ - camera.position.z) * Math.min(1, dt * 5);
          camera.lookAt(playerX * 0.3, 1.85 + playerY * 0.65, -12);

          updateHUD();
        }

        for (let i = particles.length - 1; i >= 0; i--) {
          const pt = particles[i];
          pt.life -= dt;
          if (pt.life <= 0) {
            scene.remove(pt.mesh);
            particles.splice(i, 1);
            continue;
          }
          pt.vel.y -= 18 * dt;
          pt.mesh.position.addScaledVector(pt.vel, dt);
          pt.mesh.scale.setScalar(Math.max(0.05, pt.life * 2.1));
        }

        if (shakeTime > 0) {
          shakeTime -= dt;
          camera.position.x += (Math.random() - 0.5) * 0.55;
          camera.position.y += (Math.random() - 0.5) * 0.45;
        }

        renderer.render(scene, camera);
      }

      if (animId) cancelAnimationFrame(animId);
      requestAnimationFrame(animate);
    });
  
