import {ROLES,NAV_ITEMS,BUILD} from "./config.js";
import {getState,setState} from "./store.js";
import {go} from "./router.js";

export function el(tag, cls="", html=""){
  const node = document.createElement(tag);
  if(cls) node.className = cls;
  if(html) node.innerHTML = html;
  return node;
}

export function button(label, cls="primary-button", fn=()=>{}){
  const b = el("button",cls);
  b.type="button"; b.textContent=label; b.onclick=fn; return b;
}

export function back(fn){ return button("← Back","back-button",fn); }

export function iconSvg(name){
  const paths={
    home:'<path d="M3 11 12 4l9 7"/><path d="M5 10v10h14V10"/><path d="M9 20v-6h6v6"/>',
    solve:'<circle cx="12" cy="12" r="9"/><path d="M9.8 9a2.4 2.4 0 0 1 4.6 1c0 2-2.4 2.2-2.4 4"/><path d="M12 17h.01"/>',
    opportunities:'<circle cx="11" cy="11" r="6"/><path d="m16 16 5 5"/><path d="M8 12l2-2 2 1 3-3"/>',
    review:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    numbers:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/><path d="M3 20h18"/>',
    profile:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    expert:'<path d="M4 20v-2a5 5 0 0 1 5-5h6a5 5 0 0 1 5 5v2"/><circle cx="12" cy="7" r="4"/>',
    plan:'<path d="M6 3h12v18H6z"/><path d="M9 8h6M9 12h6M9 16h4"/>',
    progress:'<path d="M3 17l5-5 4 3 7-8"/><path d="M15 7h4v4"/>',
    notification:'<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M10 21h4"/>'
  };
  return `<svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true">${paths[name]||paths.home}</svg>`;
}

export function navigation(active){
  const nav=el("nav","main-nav"); nav.setAttribute("aria-label","Primary");
  NAV_ITEMS.forEach(([id,label])=>{
    const b=el("button","nav-button"+(active===id?" is-active":""));
    b.type="button";
    b.innerHTML=`${iconSvg(id)}<span>${label}</span>`;
    b.onclick=()=>go(id);
    nav.appendChild(b);
  });
  return nav;
}

export function roleSelector(){
  const wrap=el("div","role-selector");
  const label=el("label","","Your role");
  const select=el("select");
  Object.values(ROLES).forEach(r=>{
    const o=document.createElement("option"); o.value=r.id; o.textContent=r.label; o.selected=getState().role===r.id; select.appendChild(o);
  });
  select.onchange=e=>setState({role:e.target.value});
  wrap.append(label,select); return wrap;
}

export function bell(){
  const state=getState(), unread=state.notifications.filter(n=>!n.read).length;
  const b=el("button","notification-bell");
  b.type="button";
  b.innerHTML=iconSvg("notification");
  b.setAttribute("aria-label", unread ? `${unread} unread notifications` : "Notifications");
  if(unread){
    const c=el("span","notification-count",String(unread));
    b.appendChild(c);
    b.classList.add("has-unread");
  }
  b.onclick=()=>go("notifications");
  return b;
}

export function shell(active,content){
  const shell=el("div","app-shell");
  const side=el("aside","sidebar");
  side.innerHTML='<div class="v159-logo">TENNIS<br>GROWTH<span>OS</span></div><div class="v159-strap">STRATEGY. PEOPLE. PERFORMANCE.</div>';
  side.appendChild(navigation(active));
  const quick=el("div","secondary-links");
  [["expert","Expert Reviews"],["plan","My Plan"],["progress","My Progress"]].forEach(([id,label])=>{
    const q=el("button","text-button");
    q.innerHTML=`${iconSvg(id)}<span>${label}</span>`;
    q.onclick=()=>go(id);
    quick.appendChild(q);
  });
  side.appendChild(quick);
  const foot=el("div","sidebar-footer");
  foot.append(roleSelector(),el("small","",BUILD));
  side.appendChild(foot);
  const main=el("main","main-content"); main.appendChild(content);
  shell.append(side,main);
  const marker=el("div","build-marker","TG2 007 · HOME UX");
  shell.appendChild(marker);
  return shell;
}

export function hero(title, copy, image, eyebrow="", withBell=false){
  const h=el("section","hero");
  h.style.backgroundImage=`linear-gradient(90deg,rgba(4,20,16,.94),rgba(4,20,16,.38)),url("${image}")`;
  const c=el("div","hero-copy",`${eyebrow?`<p class="eyebrow">${eyebrow}</p>`:""}<h1>${title}</h1><p>${copy}</p>`);
  h.appendChild(c);
  if(withBell){ const w=el("div","home-bell"); w.appendChild(bell()); h.appendChild(w); }
  return h;
}

export function field(labelText, value="", type="textarea"){
  const label=el("label","field-group"); label.appendChild(el("span","",labelText));
  const input=document.createElement(type==="input"?"input":"textarea"); input.value=value||""; label.appendChild(input);
  return {wrap:label,input};
}

export function spokenNumberToValue(text){
  if(!text) return "";
  let t=String(text).toLowerCase().trim()
    .replace(/£/g," pounds ").replace(/,/g,"")
    .replace(/\bper cent\b/g," percent")
    .replace(/\bpercentage\b/g," percent")
    .replace(/\bgrand\b/g," thousand")
    .replace(/-/g," ").replace(/\band\b/g," ")
    .replace(/\s+/g," ").trim();
  const direct=t.match(/[-+]?\d+(?:\.\d+)?/);
  if(direct) return direct[0];
  const ones={zero:0,one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10,eleven:11,twelve:12,thirteen:13,fourteen:14,fifteen:15,sixteen:16,seventeen:17,eighteen:18,nineteen:19};
  const tens={twenty:20,thirty:30,forty:40,fifty:50,sixty:60,seventy:70,eighty:80,ninety:90};
  let total=0,current=0,found=false;
  for(const w of t.split(" ")){
    if(w in ones){current+=ones[w];found=true}
    else if(w in tens){current+=tens[w];found=true}
    else if(w==="hundred"){current=(current||1)*100;found=true}
    else if(w==="thousand"){total+=(current||1)*1000;current=0;found=true}
  }
  return found ? String(total+current) : "";
}

export function micButton(target){
  const supported="webkitSpeechRecognition" in window || "SpeechRecognition" in window;
  const wrap=el("div","voice-wrap");
  const b=button("🎙 Speak","secondary-button");
  const status=el("div","voice-status");
  wrap.append(b,status);
  if(!supported){
    b.disabled=true;
    status.textContent="Microphone unavailable in this browser. You can type your response.";
    return wrap;
  }
  let recognition=null, listening=false, base="";
  b.onclick=()=>{
    if(listening && recognition){ recognition.stop(); return; }
    const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
    recognition=new SR(); recognition.lang="en-GB"; recognition.continuous=true; recognition.interimResults=true;
    base=target.value.trim(); listening=true;
    recognition.onstart=()=>{b.classList.add("live");b.textContent="■ Stop listening";status.textContent="Listening now. Speak normally. Your words will appear here.";};
    recognition.onresult=e=>{
      let text="";
      for(let i=0;i<e.results.length;i++) text+=(text?" ":"")+e.results[i][0].transcript.trim();
      if(target.tagName==="INPUT" && target.type==="number"){
        const parsed=spokenNumberToValue(text);
        if(parsed!=="") target.value=parsed;
      }else target.value=(base+" "+text).trim();
    };
    recognition.onend=()=>{listening=false;b.classList.remove("live");b.textContent="🎙 Speak";status.textContent=target.value.trim()?"Review your response before continuing. You can edit it or speak again.":"No usable speech was captured. Try again or type your response.";};
    recognition.onerror=()=>{listening=false;b.classList.remove("live");b.textContent="🎙 Speak";status.textContent="Voice input stopped. Check microphone permission or type your response.";};
    recognition.start();
  };
  return wrap;
}
