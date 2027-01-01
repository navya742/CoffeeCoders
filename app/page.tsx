<!DOCTYPE html>
<html lang="en">
 <head>
  <meta charset="utf-8"/>
  <meta content="width=device-width,initial-scale=1" name="viewport"/>
  <title>
   BriefReady
  </title>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;800&amp;display=swap" rel="stylesheet"/>
  <style>
   :root{--green:#2fc47e;--yellow:#f5c451;--red:#ff7b7b;--soft:#9aa8a1;--box:#131917;--line:#26302c}
*{box-sizing:border-box}html{scroll-behavior:smooth;scroll-padding-top:80px}
body{margin:0;background:#090c0b;color:#eef5f1;font:16px/1.6 Inter,system-ui,sans-serif}
.wrap{max-width:1100px;margin:auto;padding:0 20px}
nav{position:sticky;top:0;z-index:10;background:#090c0bee;border-bottom:1px solid var(--line)}
nav .wrap{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;min-height:70px}
nav a{color:inherit;text-decoration:none;margin-left:18px;font-weight:600;font-size:.9rem}a:hover{color:var(--green)}
.logo{color:var(--green);font-weight:800;font-size:1.5rem}
.hero{display:flex;flex-wrap:wrap;gap:40px;align-items:center;justify-content:space-between;padding-top:60px}
h1{color:var(--green);font-size:clamp(2.6rem,7vw,3.8rem);line-height:1.1;letter-spacing:-.03em;margin:0 0 16px;max-width:10ch}
h2{font-size:1.8rem;margin:0 0 20px}section.wrap{padding-top:80px}
.orb{width:min(380px,100%);border-radius:50%;border:2px solid #2fc47e99;box-shadow:0 0 90px #2fc47e44}
.three,.four{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:14px}
.box{background:var(--box);border:1px solid var(--line);border-radius:14px;padding:22px}
.box p,.four p{color:var(--soft);margin:4px 0}.three i{font-style:normal;font-size:2rem}
.four>div{border-top:2px solid var(--green);padding-top:12px}
.four b:first-child{display:grid;place-items:center;width:32px;height:32px;border-radius:50%;background:var(--green);color:#06130d;margin-bottom:6px}
.grid{display:grid;grid-template-columns:1fr 1fr;gap:40px;align-items:start}
@media(max-width:820px){.grid{grid-template-columns:1fr}#thread{display:none}}
.paper{position:relative;overflow:hidden}
.paper.scan:after{content:"";position:absolute;left:0;right:0;height:60px;background:linear-gradient(transparent,#2fc47e44,transparent);animation:scan 1s linear infinite}
@keyframes scan{from{top:-60px}to{top:100%}}
textarea,input[type=text]{width:100%;font:inherit;color:inherit;background:#0b100e;border:1px solid var(--line);border-radius:10px;padding:12px}
input[type=checkbox]{accent-color:var(--green)}:focus-visible{outline:2px solid var(--green);outline-offset:2px}
button{font:inherit;font-weight:600;cursor:pointer;border:1px solid var(--line);border-radius:8px;padding:10px 18px;background:#1a221f;color:inherit}
button:hover:not(:disabled){border-color:var(--green)}button:disabled{opacity:.4;cursor:default}
.primary,.chips .sel{background:var(--green);border-color:var(--green);color:#06130d}
a.primary{display:inline-block;padding:12px 22px;border-radius:8px;text-decoration:none;font-weight:600}a.primary:hover{color:#06130d;filter:brightness(1.1)}
#proof{white-space:pre-wrap;overflow-wrap:anywhere;line-height:2.4;margin-bottom:12px}
mark{cursor:pointer;color:#06130d;padding:3px 1px;border-radius:4px;background:linear-gradient(var(--c),var(--c)) no-repeat left/0 100%,#dce8e2;animation:swipe .6s forwards}
@keyframes swipe{to{background-size:100% 100%,auto}}mark.on{box-shadow:0 0 0 3px #fff}
.Confirmed{--c:var(--green)}.Unclear{--c:var(--yellow)}.Missing{--c:var(--red)}
.score{display:flex;gap:16px;align-items:center;margin-bottom:16px}
.ring{flex:none;width:90px;height:90px;border-radius:50%;display:grid;place-items:center;background:conic-gradient(var(--green) calc(var(--p)*1%),var(--line) 0)}
.ring b{width:70px;height:70px;border-radius:50%;background:#090c0b;display:grid;place-items:center}
.chips{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px}
.card{background:var(--box);border:1px solid var(--line);border-radius:14px;padding:16px;margin-bottom:12px;cursor:pointer}
.card.on{border-color:var(--c);box-shadow:0 0 28px -10px var(--c)}
.card h3{display:flex;justify-content:space-between;gap:10px;margin:0;font-size:1.05rem}.card p{color:var(--soft)}
.tag{background:var(--c);color:#06130d;border-radius:99px;padding:0 10px;font-size:.8rem;align-self:center}
.empty{border:1px dashed var(--line);border-radius:14px;padding:32px;color:var(--soft)}
.track{height:8px;border-radius:9px;background:var(--line);margin:8px 0 16px}#bar{height:100%;width:0;border-radius:9px;background:var(--green);transition:width .4s}
dl{display:grid;grid-template-columns:auto 1fr;gap:6px 24px}dt{color:var(--soft)}dd{margin:0;overflow-wrap:anywhere}
footer{margin-top:60px;border-top:1px solid var(--line);padding:30px 20px;text-align:center;color:var(--soft);font-size:.85rem}
#toast{position:fixed;bottom:20px;left:50%;translate:-50%;background:var(--green);color:#06130d;padding:8px 18px;border-radius:99px}#toast:empty{display:none}
#thread{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;fill:none;stroke-width:2.5;z-index:5}
#thread path{stroke-dasharray:1;stroke-dashoffset:1;animation:draw .5s forwards}@keyframes draw{to{stroke-dashoffset:0}}
@media(prefers-reduced-motion:reduce){*,*:after{animation-duration:.01s!important;scroll-behavior:auto!important}}
  </style>
 </head>
 <body>
  <svg aria-hidden="true" id="thread">
  </svg>
  <nav>
   <div class="wrap">
    <span class="logo">
     BriefReady
    </span>
    <div>
     <a href="#home">
      Home
     </a>
     <a href="#services">
      Services
     </a>
     <a href="#how">
      How it works
     </a>
     <a href="#checker">
      Checker
     </a>
     <a href="#summary">
      Summary
     </a>
    </div>
   </div>
  </nav>
  <header class="wrap hero" id="home">
   <div>
    <h1>
     Briefs made clear
    </h1>
    <p style="max-width:40ch;color:var(--soft)">
     For freelancers and small teams: see what a client said, what is vague and what is missing, before you quote.
    </p>
    <a class="primary" href="#checker">
     Check a message
    </a>
   </div>
   <svg aria-label="A client message turning into a checked brief" class="orb" role="img" viewbox="0 0 300 300">
    <rect fill="#eef5f1" height="70" rx="14" width="105" x="45" y="95">
    </rect>
    <path d="M65 160v28l30-28z" fill="#eef5f1">
    </path>
    <path d="M62 117h70M62 132h55M62 147h35" stroke="#8fa89c" stroke-linecap="round" stroke-width="6">
    </path>
    <rect fill="#eef5f1" height="115" rx="8" width="80" x="175" y="80">
    </rect>
    <path d="M190 103h50M190 120h50M190 137h30" stroke="#8fa89c" stroke-width="6">
    </path>
    <circle cx="225" cy="170" fill="#2fc47e" r="18">
    </circle>
    <path d="M216 170l7 7 12-14" fill="none" stroke="#06130d" stroke-width="5">
    </path>
    <path d="M55 225q45-40 95 0t95 0" fill="none" stroke="#a8ecc8" stroke-width="5">
    </path>
   </svg>
  </header>
  <section class="wrap" id="services">
   <h2>
    How BriefReady helps
   </h2>
   <div class="three">
    <div class="box">
     <i>
      💬
     </i>
     <h3>
      Clarity check
     </h3>
     <p>
      Sort each point into confirmed, unclear or missing.
     </p>
    </div>
    <div class="box">
     <i>
      🔒
     </i>
     <h3>
      Privacy Mask
     </h3>
     <p>
      Hide phone numbers, emails, amounts and names before analysis.
     </p>
    </div>
    <div class="box">
     <i>
      🧾
     </i>
     <h3>
      Brief summary
     </h3>
     <p>
      Download your checked brief as one text file.
     </p>
    </div>
   </div>
  </section>
  <section class="wrap" id="how">
   <h2>
    How it works
   </h2>
   <div class="four">
    <div>
     <b>
      1
     </b>
     <b>
      Paste
     </b>
     <p>
      Add the client&rsquo;s message.
     </p>
    </div>
    <div>
     <b>
      2
     </b>
     <b>
      Check
     </b>
     <p>
      Click a point to see the proof.
     </p>
    </div>
    <div>
     <b>
      3
     </b>
     <b>
      Ask
     </b>
     <p>
      Send the questions and add answers.
     </p>
    </div>
    <div>
     <b>
      4
     </b>
     <b>
      Download
     </b>
     <p>
      Keep the agreed brief.
     </p>
    </div>
   </div>
  </section>
  <section class="wrap" id="checker">
   <h2>
    Check the message
   </h2>
   <div class="grid">
    <section class="paper box" id="paper">
     <div id="write">
      <textarea aria-label="Client message" id="msg" maxlength="5000" placeholder="Paste the client&rsquo;s message here" rows="7">Hi, I'm Priya. We need a modern look website for our bakery, ASAP. It needs 3 pages: Home, About, Contact. Budget is ₹15,000. Call me on 98765 43210.</textarea>
      <p>
       <label>
        <input checked="" id="mask" type="checkbox"/>
        Privacy Mask: hide phone, email, amounts and these names
       </label>
      </p>
      <input aria-label="Names to hide, separated by commas" id="names" type="text" value="Priya"/>
      <p>
       <button class="primary" id="go">
        Check this message
       </button>
      </p>
     </div>
     <div hidden="" id="read">
      <div id="proof">
      </div>
      <button id="back" type="button">
       Change message
      </button>
     </div>
     <small id="mode">
     </small>
    </section>
    <section aria-live="polite" id="results">
    </section>
   </div>
  </section>
  <section class="wrap" id="summary">
   <h2>
    Brief summary
   </h2>
   <div class="box">
    <span id="count">
    </span>
    <div class="track">
     <div id="bar">
     </div>
    </div>
    <dl id="list">
    </dl>
    <button class="primary" id="dl">
     Download summary
    </button>
    <p>
     Tick the review box in the checker to enable the download.
    </p>
   </div>
  </section>
  <footer>
   <b style="color:var(--green)">
    BriefReady
   </b>
   <br/>
   Demo version by CoffeeCoders. Confirm every requirement with your client.
  </footer>
  <div id="toast" role="status">
  </div>
  <script>
   const $=id=>document.getElementById(id);
const el=(tag,props,...kids)=>{const n=Object.assign(document.createElement(tag),props);n.append(...kids);return n};
let items=[],filter="All",picked=-1,approved=false;

function maskText(text){
  const map={};let n=0;
  if(!$("mask").checked)return{text,map};
  const hide=(re,kind)=>text=text.replace(re,m=>{const t=`[${kind}_${++n}]`;map[t]=m;return t});
  hide(/[\w.%+-]+@[\w.-]+\.[a-z]{2,}/gi,"EMAIL");
  hide(/(\+?\d{1,3}[\s-]?)?\b\d{5}[\s-]?\d{5}\b/g,"PHONE");
  hide(/(₹|Rs\.?|INR|\$)\s?\d[\d,]*(\.\d{1,2})?/gi,"BUDGET");
  $("names").value.split(",").map(s=>s.trim()).filter(Boolean).forEach(s=>hide(new RegExp(s.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),"gi"),"NAME"));
  return{text,map};
}

// Used only when no backend is reachable.
function demo(text){
  return [["Pages",/\b\d+\s+pages?(:[^.\n]*)?/i,null,"Which pages do you need?"],
  ["Budget",/(\[BUDGET_\d+\]|(₹|rs\.?|\$)\s?\d[\d,]*)/i,null,"What is your budget?"],
  ["Design style",null,/\b(modern( look)?|simple|clean)\b/i,"Is there a website whose look you like?"],
  ["Deadline",/\b(by|before)\s+\d{1,2}\s+\w+/i,/\b(asap|quickly|soon|urgent)\b/i,"What date must it go live?"],
  ["Content and photos",/\b(we|i) will (provide|send)[^.\n]*/i,null,"Who writes the text and sends photos?"],
  ["Hosting",/\bhosting\b[^.\n]*/i,null,"Who arranges hosting and the domain?"]]
  .map(([label,clear,vague,question])=>{
    const yes=clear&&text.match(clear),maybe=!yes&&vague&&text.match(vague),hit=yes||maybe;
    return{label,status:yes?"Confirmed":maybe?"Unclear":"Missing",quote:hit?hit[0]:null,question:yes?null:question};
  });
}

async function analyse(){
  const original=$("msg").value.trim();
  if(original.length<10)return toast("Paste a longer message first.");
  const m=maskText(original),back=s=>s&&Object.entries(m.map).reduce((a,[t,v])=>a.replaceAll(t,v),s);
  $("go").disabled=true;$("paper").classList.add("scan");
  try{
    let res=null,list;
    if(location.protocol.startsWith("http"))try{res=await fetch("/api/analyze",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({text:m.text})})}catch{}
    if(res&&res.status!==404&&res.status!==405){
      const data=await res.json();
      if(!res.ok)throw Error(data.error);
      list=data.items;$("mode").textContent="";
    }else{
      await new Promise(r=>setTimeout(r,900));
      list=demo(m.text);$("mode").textContent="Demo mode: keyword rules, not AI.";
    }
    items=list.map(i=>{
      const quote=back(i.quote),start=quote?original.toLowerCase().indexOf(quote.trim().toLowerCase()):-1;
      const status=i.status==="Confirmed"&&start<0?"Unclear":i.status;
      return{label:back(i.label),status,start,end:start<0?-1:start+quote.trim().length,question:status==="Confirmed"?null:back(i.question)||"Can you confirm this?",answer:""};
    });
    $("msg").value=original;$("write").hidden=true;$("read").hidden=false;
    filter="All";picked=-1;approved=false;render();
  }catch(e){toast(e.message||"Analysis failed. Try again.")}
  $("go").disabled=false;$("paper").classList.remove("scan");
}

function proof(){
  const text=$("msg").value;let at=0;
  $("proof").replaceChildren();
  items.map((it,i)=>[it,i]).filter(([it])=>it.start>=0).sort((a,b)=>a[0].start-b[0].start).forEach(([it,i])=>{
    if(it.start<at)return;
    const mk=el("mark",{id:"m"+i,className:it.status+(i===picked?" on":""),tabIndex:0,textContent:text.slice(it.start,it.end),onclick:()=>pick(i),onkeydown:e=>e.key==="Enter"&&pick(i)});
    $("proof").append(text.slice(at,it.start),mk);at=it.end;
  });
  $("proof").append(text.slice(at));
}

const done=it=>it.status==="Confirmed"||it.answer.trim();
function score(){
  const p=items.length?Math.round(100*items.filter(done).length/items.length):0;
  const open=items.filter(i=>!done(i)).length;
  $("ring").style.setProperty("--p",p);$("pct").textContent=p+"%";
  $("left").textContent=open?`${open} points still need the client.`:"Every point is confirmed or answered.";
  $("ask").disabled=!open;summary();
}

function render(){
  proof();
  const chips=el("div",{className:"chips"},...["All","Confirmed","Unclear","Missing"].map(s=>el("button",{className:filter===s?"sel":"",textContent:`${s} ${items.filter(i=>s==="All"||i.status===s).length}`,onclick:()=>{filter=s;render()}})));
  const cards=items.map((it,i)=>{
    if(filter!=="All"&&it.status!==filter)return"";
    const card=el("article",{id:"c"+i,className:`card ${it.status}${i===picked?" on":""}`,onclick:e=>e.target.tagName!=="INPUT"&&pick(i)},
      el("h3",{},el("button",{textContent:it.label,style:"padding:0;background:none;text-align:left"}),el("span",{className:"tag",textContent:it.status})));
    if(it.question)card.append(el("p",{textContent:it.question}),el("input",{type:"text",value:it.answer,placeholder:"Type the client’s answer",ariaLabel:it.question,oninput:e=>{it.answer=e.target.value;approved=false;$("ok").checked=false;$("brief").disabled=true;score()}}));
    return card;
  });
  $("results").replaceChildren(
    el("div",{className:"score"},el("div",{className:"ring",id:"ring"},el("b",{id:"pct"})),el("div",{},el("h2",{textContent:"Brief readiness",style:"margin:0"}),el("span",{id:"left"}))),
    chips,...cards,
    el("button",{id:"ask",textContent:"Copy questions",onclick:()=>copy(items.filter(i=>!done(i)).map((i,n)=>`${n+1}. ${i.question}`).join("\n"))}),
    el("p",{},el("label",{},el("input",{type:"checkbox",id:"ok",checked:approved,onchange:e=>{approved=e.target.checked;$("brief").disabled=!approved;summary()}})," I checked every point and the private details.")),
    el("button",{id:"brief",className:"primary",textContent:"Copy brief",disabled:!approved,onclick:()=>copy(items.map(i=>`- ${i.label}: ${i.answer.trim()||(i.status==="Confirmed"?$("msg").value.slice(i.start,i.end):"To be confirmed")}`).join("\n"))}));
  score();requestAnimationFrame(()=>thread(true));
}

function pick(i){picked=i;render()}
function thread(animate){
  const a=$("m"+picked),b=$("c"+picked),svg=$("thread");
  if(!a||!b||$("read").hidden)return svg.replaceChildren();
  const r=a.getBoundingClientRect(),s=b.getBoundingClientRect(),x=r.right,y=r.top+r.height/2,X=s.left,Y=s.top+30,mid=(x+X)/2;
  svg.innerHTML=`<path pathLength="1" stroke="${getComputedStyle(b).getPropertyValue("--c")}" d="M${x} ${y}C${mid} ${y} ${mid} ${Y} ${X} ${Y}"${animate?"":' style="animation:none;stroke-dashoffset:0"'}/>`;
}
async function copy(t){try{await navigator.clipboard.writeText(t);toast("Copied")}catch{toast("Copy was blocked by the browser.")}}
let timer;function toast(t){$("toast").textContent=t;clearTimeout(timer);timer=setTimeout(()=>$("toast").textContent="",3000)}
function reset(){items=[];picked=-1;$("write").hidden=false;$("read").hidden=true;$("mode").textContent="";thread();
  $("results").replaceChildren(el("div",{className:"empty",textContent:"Your brief appears here. Green is clear, yellow is vague and red is missing."}));summary()}
$("go").onclick=analyse;$("back").onclick=reset;
addEventListener("scroll",()=>thread(false));addEventListener("resize",()=>thread(false));
function summary(){
  const n=items.filter(done).length;
  $("count").textContent=items.length?`${n} of ${items.length} points ready`:"No message checked yet";
  $("bar").style.width=(items.length?100*n/items.length:0)+"%";
  $("list").replaceChildren(...items.flatMap(i=>[el("dt",{textContent:i.label}),el("dd",{textContent:done(i)?i.answer.trim()||"Confirmed":"To be confirmed"})]));
  $("dl").disabled=!approved;
}
$("dl").onclick=()=>{
  const text="PROJECT BRIEF\n\n"+items.map(i=>`- ${i.label}: ${i.answer.trim()||(done(i)?$("msg").value.slice(i.start,i.end):"To be confirmed")}`).join("\n");
  const a=el("a",{href:URL.createObjectURL(new Blob([text],{type:"text/plain"})),download:"briefready-summary.txt"});
  a.click();URL.revokeObjectURL(a.href);
};
reset();
  </script>
 </body>
</html>
