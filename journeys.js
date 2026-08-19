import {ROLES,HELP_QUESTIONS,helpRecommendation,V161_OPPORTUNITY_CARDS,PROFILE_SECTIONS,SUGGESTED_ACTIONS,HOME_CARD_IMAGES,HERO_IMAGES,HOME_JOURNEY_COPY} from "./config.js";
import {OPPORTUNITY_AREAS,REVIEW_FRAMEWORKS,classifySolve,classifyOpportunity,reviewAssessment,opportunityQuestions} from "./intelligence.js";
import {getState,setState,setNested,resetJourney} from "./store.js";
import {go} from "./router.js";
import {el,button,back,hero,field,micButton,roleSelector,bell,iconSvg} from "./components.js";
import {createExpertCase,addPlanAction,addCaseUpdate,EXPERT_STATUSES} from "./expert.js";

function page(){ return el("section","page"); }
function panel(cls="panel"){ return el("div",cls); }
function role(){ return ROLES[getState().role]; }
function esc(value){ return String(value??"").replace(/[&<>"']/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[m])); }

function bandCard(rec){
  const box=el("div",`decision-card band-${rec.band}`);
  box.innerHTML=`<div class="decision-band">${esc(rec.label)}</div><h2>${esc(rec.title)}</h2><p>${esc(rec.why)}</p><div class="next-action"><strong>Next move</strong><span>${esc(rec.next)}</span></div>${rec.measure?`<div class="measure-box"><strong>Measure</strong><span>${esc(rec.measure)}</span></div>`:""}`;
  return box;
}

export function home(){
  const p=page(), state=getState(), r=role(), images=HOME_CARD_IMAGES[state.role], heroImage=HERO_IMAGES[state.role] || r.image;
  const unread=state.notifications.filter(n=>!n.read).length;
  const activeCases=state.expertCases.filter(c=>c.status!=="Closed").length;
  const activeActions=state.plan.filter(a=>a.status==="To Do"||a.status==="In Progress").length;
  const completedActions=state.plan.filter(a=>a.status==="Completed").length;
  const progressReviews=state.progress.filter(x=>String(x.outcome||"").trim()||String(x.lesson||"").trim()||String(x.nextStep||"").trim()).length;
  const isNewUser=state.plan.length===0 && state.expertCases.length===0 && state.progress.length===0;

  const top=el("div","home-topbar");
  const roleBlock=el("div","home-role-block");
  roleBlock.innerHTML=`<span class="home-role-label">Your role</span>`;
  const selector=roleSelector();
  selector.classList.add("home-role-selector");
  roleBlock.appendChild(selector);
  const tools=el("div","home-tools");
  tools.appendChild(bell());
  const profileBtn=el("button","home-profile-button");
  profileBtn.innerHTML=`${iconSvg("profile")}<span>Profile</span>`;
  profileBtn.onclick=()=>go("profile");
  tools.appendChild(profileBtn);
  top.append(roleBlock,tools);
  p.appendChild(top);

  const welcome=el("section","home-hero");
  welcome.style.backgroundImage=`linear-gradient(90deg,rgba(6,21,34,.95) 0%,rgba(6,21,34,.72) 44%,rgba(6,21,34,.10) 78%),url("${heroImage}")`;
  welcome.innerHTML=`<div class="home-hero-copy"><p class="eyebrow">${esc(r.label)}</p><h1>${isNewUser?"Start with what matters most":"Welcome back"}</h1><p>${isNewUser?"You do not need to know which Tennis Growth journey to choose. If you are unsure, start with Help Me Choose.":"Continue your current work or choose the area that matters most today."}</p><div class="hero-rule"></div></div>`;
  p.appendChild(welcome);

  const guide=el("section","start-guidance"+(isNewUser?" is-primary":""));
  guide.innerHTML=`
    <div class="choose-icon">${iconSvg("opportunities")}</div>
    <div class="choose-copy">
      <p class="eyebrow">${isNewUser?"Recommended starting point":"Not sure where to start?"}</p>
      <h2>Not sure where to start?</h2>
      <p>Answer 3 quick questions and Tennis Growth will point you to the right journey.</p>
    </div>`;
  guide.appendChild(button("Help Me Choose →","outline-lime-button",()=>go("choose")));
  p.appendChild(guide);

  const primaryHeading=el("div","home-section-heading","<h2>Or choose what you want to work on</h2><p>Four clear ways to move your tennis business, programme or club forward.</p>");
  p.appendChild(primaryHeading);

  const grid=el("div","journey-grid home-primary-grid");
  const homeCopy=HOME_JOURNEY_COPY[state.role];
  [
    ["solve","solve","Solve a Problem",homeCopy.solve],
    ["opportunities","opportunities","Find Opportunities",homeCopy.opportunities],
    ["review","review","Review My Business",homeCopy.review],
    ["numbers","numbers","Understand My Numbers",homeCopy.numbers]
  ].forEach(([route,key,title,copy])=>{
    const c=el("button","journey-card visual-card");
    c.type="button";
    c.setAttribute("aria-label",`${title}. ${copy} Start`);
    c.innerHTML=`
      <div class="journey-photo-wrap"><img src="${images[key]}" alt="" class="journey-photo"></div>
      <div class="journey-card-body">
        <div class="journey-title-row">${iconSvg(key)}<h2>${title}</h2></div>
        <p>${copy}</p>
        <strong class="journey-start" aria-hidden="true">Start <span aria-hidden="true">→</span></strong>
      </div>`;
    c.onclick=()=>go(route);
    grid.appendChild(c);
  });
  p.appendChild(grid);

  const sectionTitle=el("div","home-section-heading your-growth-heading","<h2>Your Tennis Growth</h2><p>Your current work and follow-up in one place.</p>");
  p.appendChild(sectionTitle);

  const workspace=el("div","workspace-grid compact-workspace");
  const cards=[
    ["expert","Expert Reviews",activeCases?`${activeCases} active ${activeCases===1?"review":"reviews"}`:"No active reviews",unread?`${unread} unread ${unread===1?"notification":"notifications"}`:"View review cases","View my cases"],
    ["plan","My Plan",activeActions?`${activeActions} active ${activeActions===1?"action":"actions"}`:"No active actions",completedActions?`${completedActions} completed`:"Add your next action","Open my plan"],
    ["progress","My Progress",progressReviews?`${progressReviews} ${progressReviews===1?"review":"reviews"} recorded`:"No progress reviews yet",completedActions?`${completedActions} completed ${completedActions===1?"action":"actions"}`:"Complete an action to start tracking","View my progress"]
  ];
  cards.forEach(([rte,title,status,detail,cta])=>{
    const w=el("button","workspace-card status-workspace-card");
    w.innerHTML=`
      <div class="workspace-title-row">${iconSvg(rte)}<h3>${title}</h3></div>
      <strong class="workspace-status">${esc(status)}</strong>
      <p>${esc(detail)}</p>
      <span>${cta} →</span>`;
    w.onclick=()=>go(rte);
    workspace.appendChild(w);
  });
  p.appendChild(workspace);
  return p;
}

export function choose(){
  const s=getState(), h=s.help, p=page(); p.classList.add("narrow-page");
  if(h.step>=3){
    p.appendChild(back(()=>setNested("help",{step:2})));
    const [rte,label,reason]=helpRecommendation(h.answers);
    const box=panel("result-panel"); box.innerHTML=`<p class="eyebrow">Best place to start</p><h1>${label}</h1><p>${reason}</p>`;
    box.appendChild(button(`Start ${label}`,"primary-button",()=>go(rte))); p.appendChild(box); return p;
  }
  p.appendChild(back(()=>h.step?setNested("help",{step:h.step-1}):go("home")));
  const q=HELP_QUESTIONS[h.step], box=panel("question-panel");
  box.innerHTML=`<p class="eyebrow">Question ${h.step+1} of 3</p><h1>${q.title}</h1>`;
  let options=q.options;
  if(q.id==="area") options=role().reviewAreas.map((x,i)=>["a"+i,x]);
  const list=el("div","option-list");
  options.forEach(([value,label])=>list.appendChild(button(label,"option-button",()=>{
    setNested("help",{answers:{...getState().help.answers,[q.id]:value},step:h.step+1});
  })));
  box.appendChild(list); p.appendChild(box); return p;
}

function textJourneyHeader(p,title,copy,img){
  p.appendChild(back(()=>go("home")));
  p.appendChild(hero(title,copy,img,role().label,false));
}

export function solve(){
  const s=getState().solve;
  if(s.step>=5) return solveSummary();
  const p=page(); textJourneyHeader(p,"Solve a Problem","Describe the issue naturally. Tennis Growth will structure the situation, distinguish what can be handled reliably and flag where expert judgement is the stronger route.",role().image);
  const labels=[
    ["problem","What is happening?"],
    ["desired","What would you like to be happening instead?"],
    ["context","What important context changes how we should look at this?"],
    ["constraints","What is making this difficult to change?"],
    ["timing","Is there a deadline, target or timing issue that matters?"]
  ];
  const current=Math.min(s.step,4), [key,labelText]=labels[current];
  const box=panel("form-panel"); box.innerHTML=`<p class="eyebrow">Step ${current+1} of 5</p><h2>${labelText}</h2><p class="section-intro">Only add information that materially helps us understand the situation.</p>`;
  const f=field(labelText,s[key]); box.appendChild(f.wrap);
  const controls=el("div","input-controls"); controls.appendChild(micButton(f.input));
  if(current>0) controls.appendChild(button("Previous","secondary-button",()=>setNested("solve",{step:current-1})));
  controls.appendChild(button(current===4?"Review problem":"Continue","primary-button",()=>{
    const val=f.input.value.trim(); if(!val){f.input.focus();return;}
    setNested("solve",{[key]:val,step:current===4?5:current+1});
  }));
  box.appendChild(controls); p.appendChild(box); return p;
}

function solveSummary(){
  const s=getState().solve,p=page(); p.appendChild(back(()=>setNested("solve",{step:4})));
  const box=panel("result-panel");
  box.innerHTML=`<p class="eyebrow">Problem summary</p><h1>You've provided enough information.</h1>
  <dl class="summary-list"><dt>What is happening</dt><dd>${esc(s.problem)}</dd><dt>What you want instead</dt><dd>${esc(s.desired)}</dd><dt>Context</dt><dd>${esc(s.context)}</dd><dt>Constraints</dt><dd>${esc(s.constraints)}</dd><dt>Timing</dt><dd>${esc(s.timing)}</dd></dl>`;
  p.appendChild(box);
  const rec=classifySolve(s,getState().role); const decision=bandCard(rec); p.appendChild(decision);
  const actions=el("div","action-row");
  if(rec.band==="red" || rec.band==="amber"){
    actions.appendChild(button("Request Expert Review","primary-button",()=>{const c=createExpertCase("Solve a Problem",s.problem,{...s,recommendation:rec});go("expert-case",c.id);}));
  }
  if(rec.band==="green"){
    actions.appendChild(button("Add this next move to My Plan","primary-button",()=>{addPlanAction(rec.next,rec.why,"Solve a Problem",rec.measure);go("plan");}));
    actions.appendChild(button("Request Expert Review instead","secondary-button",()=>{const c=createExpertCase("Solve a Problem",s.problem,{...s,recommendation:rec});go("expert-case",c.id);}));
  }
  actions.appendChild(button("Start again","text-button",()=>{resetJourney("solve");go("solve");}));
  p.appendChild(actions); return p;
}

export function opportunities(){
  const state=getState(), s=state.opportunity, p=page();
  textJourneyHeader(p,"Find Opportunities","Choose the growth area first. Tennis Growth will then use the right questions and, where a validated calculation exists, show the commercial gap without inventing missing data.","opportunity.jpg");

  if(!s.area){
    const box=panel("form-panel"); box.innerHTML="<p class='eyebrow'>Opportunity area</p><h2>Where do you want to look for improvement?</h2>";
    const cards=el("div","opportunity-card-grid");
    V161_OPPORTUNITY_CARDS[state.role].forEach(card=>{
      const c=el("button","opportunity-choice",`<h3>${esc(card.title)}</h3><p>${esc(card.desc)}</p><span>Start assessment →</span>`);
      c.onclick=()=>setNested("opportunity",{area:card.id,areaLabel:card.title,step:0});
      cards.appendChild(c);
    });
    box.appendChild(cards);p.appendChild(box);return p;
  }

  if(state.role==="independent_coach" && s.area==="coach-growth"){
    return coachingGrowthAssessment();
  }

  if(s.step>=5) return opportunitySummary();
  const questions=opportunityQuestions(s.areaLabel), [key,title]=questions[s.step];
  const box=panel("form-panel"); box.innerHTML=`<p class="eyebrow">${esc(s.areaLabel)} · Step ${s.step+1} of 5</p><h2>${title}</h2>`;
  const f=field(title,s[key]); box.appendChild(f.wrap);
  const row=el("div","input-controls");row.appendChild(micButton(f.input));
  if(s.step>0)row.appendChild(button("Previous","secondary-button",()=>setNested("opportunity",{step:s.step-1})));
  else row.appendChild(button("Change area","secondary-button",()=>setNested("opportunity",{area:"",areaLabel:"",step:0})));
  row.appendChild(button(s.step===4?"Review opportunity":"Continue","primary-button",()=>{const v=f.input.value.trim();if(!v){f.input.focus();return;}setNested("opportunity",{[key]:v,step:s.step+1});}));
  box.appendChild(row);p.appendChild(box);return p;
}

function coachingGrowthAssessment(){
  const state=getState(),s=state.opportunity,a=s.assessment||{},p=page();
  p.appendChild(back(()=>setNested("opportunity",{area:"",areaLabel:"",step:0})));
  p.appendChild(hero("Coaching Business Growth Assessment","Measure the gap between where your coaching business is now and where you want it to be using your own hours, customers, retention and programme capacity.","opportunity.jpg",role().label,false));
  const box=panel("form-panel");
  const defs=[
    ["weeklyHours","Current weekly coaching hours","Your average total coaching hours in a normal week."],
    ["targetHours","Target weekly coaching hours","The weekly coaching hours you would ideally like to reach."],
    ["active","Active customers","Individual customers currently buying or attending your coaching."],
    ["inactive","Inactive / previous contacts","Former customers or previous enquiries you could potentially contact again."],
    ["retention","Retention %","The percentage of customers continuing from one relevant programme period to the next."],
    ["capacity","Weekly programme spaces available","Total realistic customer places available across group coaching in a normal week."],
    ["filled","Weekly programme spaces filled","How many available weekly places are currently occupied."],
    ["privateClients","Private lesson clients","Customers currently taking individual lessons with you."],
    ["groupClients","Group coaching clients","Individual customers currently attending group coaching."]
  ];
  const refs={};
  defs.forEach(([key,labelText,help])=>{
    const f=field(labelText,a[key],"input");f.input.type="number";f.input.min="0";f.input.step="0.01";refs[key]=f.input;
    const helpEl=el("div","field-help",help);f.wrap.insertBefore(helpEl,f.input);f.wrap.appendChild(micButton(f.input));box.appendChild(f.wrap);
  });
  const status=el("p","save-status");
  box.appendChild(button("Run assessment","primary-button",()=>{
    const data={};Object.entries(refs).forEach(([k,i])=>data[k]=i.value);
    if(!data.weeklyHours||!data.targetHours||!data.capacity||!data.filled){status.textContent="Add current hours, target hours, programme capacity and filled spaces to run the assessment.";return;}
    setNested("opportunity",{assessment:data,step:6});
  }),status);
  p.appendChild(box);

  if(s.step>=6){
    const d=getState().opportunity.assessment;
    const weekly=Number(d.weeklyHours),target=Number(d.targetHours),active=Number(d.active||0),inactive=Number(d.inactive||0),ret=Number(d.retention||0),cap=Number(d.capacity),filled=Number(d.filled);
    const hoursGap=Math.max(0,target-weekly), util=cap?filled/cap*100:0, spare=Math.max(0,cap-filled);
    const result=panel("result-panel");
    result.innerHTML=`<p class="eyebrow">Your opportunity</p><h1>${hoursGap.toFixed(1)} coaching hours between current and target</h1>
      <div class="assessment-metrics">
        <div><span>Current hours</span><strong>${weekly.toFixed(1)}h</strong></div>
        <div><span>Target hours</span><strong>${target.toFixed(1)}h</strong></div>
        <div><span>Programme utilisation</span><strong>${util.toFixed(1)}%</strong></div>
        <div><span>Unused weekly spaces</span><strong>${spare.toFixed(0)}</strong></div>
        <div><span>Active customers</span><strong>${active||"—"}</strong></div>
        <div><span>Inactive contacts</span><strong>${inactive||"—"}</strong></div>
        <div><span>Retention</span><strong>${ret?ret.toFixed(1)+"%":"—"}</strong></div>
      </div>
      <p class="source-note">Calculated only from the figures you supplied. Tennis Growth has not assumed a market conversion rate or industry benchmark.</p>`;
    p.appendChild(result);
    const rec=classifyOpportunity({current:`${weekly} hours`,desired:`${target} hours`,gap:`${hoursGap} hours`,timing:"User-defined",constraints:`Programme utilisation ${util.toFixed(1)}%`},state.role,s.areaLabel);
    p.appendChild(bandCard(rec));
    const row=el("div","action-row");
    row.append(
      button("Add next move to My Plan","primary-button",()=>{addPlanAction(rec.next,rec.why,"Coaching Business Growth",rec.measure);go("plan");}),
      button("Request Expert Review","secondary-button",()=>{const c=createExpertCase("Find Opportunities","Coaching Business Growth",{assessment:d,recommendation:rec});go("expert-case",c.id);}),
      button("Finish","text-button",()=>go("home"))
    );p.appendChild(row);
  }
  return p;
}

function opportunitySummary(){
  const s=getState().opportunity,p=page();p.appendChild(back(()=>setNested("opportunity",{step:4})));
  const box=panel("result-panel");box.innerHTML=`<p class="eyebrow">${esc(s.areaLabel)}</p><h1>The opportunity is now clearly defined.</h1>
  <dl class="summary-list"><dt>Current position</dt><dd>${esc(s.current)}</dd><dt>Desired position</dt><dd>${esc(s.desired)}</dd><dt>Gap</dt><dd>${esc(s.gap)}</dd><dt>Timing</dt><dd>${esc(s.timing)}</dd><dt>Constraints / previous attempts</dt><dd>${esc(s.constraints)}</dd></dl>`;
  p.appendChild(box);
  const rec=classifyOpportunity(s,getState().role,s.areaLabel);p.appendChild(bandCard(rec));
  const row=el("div","action-row");
  if(rec.band==="green")row.appendChild(button("Add opportunity action to My Plan","primary-button",()=>{addPlanAction(rec.next,rec.why,"Find Opportunities",rec.measure);go("plan");}));
  row.appendChild(button("Request Expert Review","secondary-button",()=>{const c=createExpertCase("Find Opportunities",s.areaLabel,{...s,recommendation:rec});go("expert-case",c.id);}));
  row.appendChild(button("Finish","text-button",()=>go("home")));
  p.appendChild(row);return p;
}

export function review(){
  const s=getState().review,p=page(),r=role();
  textJourneyHeader(p,"Review My Business","Take a structured role-specific look at what is working, where the evidence says attention is needed and whether the next decision can be made reliably or needs Expert Review.","review.jpg");
  const box=panel("form-panel");box.innerHTML="<p class='eyebrow'>Structured review</p><h2>Choose the area that deserves attention</h2>";
  const select=document.createElement("select");select.className="select-input";select.innerHTML='<option value="">Choose an area</option>'+r.reviewAreas.map(a=>`<option ${s.area===a?"selected":""}>${a}</option>`).join("");box.appendChild(select);
  const framework=select.value||s.area;
  const hint=el("div","review-hints");
  if(framework && REVIEW_FRAMEWORKS[getState().role][framework]){
    hint.innerHTML="<strong>Look at:</strong> "+REVIEW_FRAMEWORKS[getState().role][framework].join(" · ");
  }
  select.onchange=()=>{setNested("review",{area:select.value});};
  box.appendChild(hint);
  const strength=field("What is working well in this area?",s.strength),concern=field("What concerns you most?",s.concern),evidence=field("What evidence or numbers support that concern?",s.evidence),priority=field("What would good progress look like?",s.priority);
  [strength,concern,evidence,priority].forEach(f=>box.appendChild(f.wrap));
  box.appendChild(button("Create review summary","primary-button",()=>{if(!select.value||!concern.input.value.trim())return;const record={area:select.value,strength:strength.input.value.trim(),concern:concern.input.value.trim(),evidence:evidence.input.value.trim(),priority:priority.input.value.trim(),role:getState().role,createdAt:new Date().toISOString()};
    setNested("review",record);
    setState({reviewHistory:[record,...getState().reviewHistory]});}));
  p.appendChild(box);

  if(s.area && s.concern){
    const rec=reviewAssessment(s,getState().role);
    const result=panel("result-panel");result.innerHTML=`<p class="eyebrow">${esc(s.area)}</p><h2>Review summary</h2><p><strong>Working well:</strong> ${esc(s.strength||"Not yet recorded")}</p><p><strong>Main concern:</strong> ${esc(s.concern)}</p><p><strong>Evidence:</strong> ${esc(s.evidence||"No supporting evidence entered yet")}</p><p><strong>Desired progress:</strong> ${esc(s.priority||"Not yet defined")}</p>`;
    p.appendChild(result,bandCard(rec));
    const row=el("div","action-row");
    if(rec.band==="green")row.appendChild(button("Add priority to My Plan","primary-button",()=>{addPlanAction(rec.next,rec.why,"Review My Business","Review the stated priority against the evidence");go("plan");}));
    row.appendChild(button("Request Expert Review","secondary-button",()=>{const c=createExpertCase("Review My Business",s.area,{...s,recommendation:rec});go("expert-case",c.id);}));
    p.appendChild(row);
  }
  if(getState().reviewHistory.length){
    const hist=panel("list-panel");hist.innerHTML="<p class='eyebrow'>Review history</p><h3>Previous reviews</h3>";
    getState().reviewHistory.slice(0,5).forEach(r=>hist.appendChild(el("div","history-item",`<strong>${esc(r.area)}</strong><span>${esc(r.concern)}</span><small>${new Date(r.createdAt).toLocaleDateString()}</small>`)));
    p.appendChild(hist);
  }
  return p;
}

export function numbers(){
  const s=getState().numbers,p=page(),r=role();textJourneyHeader(p,"Understand My Numbers","Use your own figures to understand utilisation, current value, unused capacity and the commercial size of the gap. Tennis Growth will not invent benchmarks.","numbers.jpg");
  const box=panel("form-panel");box.innerHTML="<p class='eyebrow'>Your figures</p><h2>Enter what you know</h2>";
  const primary=field(r.numberLabels.primary,s.primary,"input"),rate=field(r.numberLabels.secondary,s.rate,"input"),capacity=field(r.numberLabels.capacity,s.capacity,"input");
  [primary,rate,capacity].forEach(f=>{f.input.type="number";f.input.min="0";f.input.step="0.01";box.appendChild(f.wrap);});
  box.appendChild(button("Calculate","primary-button",()=>setNested("numbers",{primary:primary.input.value,rate:rate.input.value,capacity:capacity.input.value})));p.appendChild(box);
  const a=Number(s.primary),b=Number(s.rate),c=Number(s.capacity);
  if(s.primary!==""&&s.rate!==""&&s.capacity!==""&&c>0){
    const utilisation=(a/c)*100,revenue=a*b,remaining=Math.max(0,c-a),potential=remaining*b,totalPotential=c*b;
    const result=panel("numbers-grid");
    [["Current utilisation",utilisation.toFixed(1)+"%"],["Current value","£"+revenue.toFixed(2)],["Unused capacity",remaining.toFixed(1)+" hours"],["Unused capacity value","£"+potential.toFixed(2)],["Full-capacity value at current rate","£"+totalPotential.toFixed(2)]].forEach(([t,v])=>result.appendChild(el("div","metric-card",`<span>${t}</span><strong>${v}</strong>`)));
    p.appendChild(result);
    p.appendChild(el("p","source-note","Calculated only from the figures you supplied. No external benchmark or assumed market rate has been used."));
  }
  return p;
}

export function profile(){
  const s=getState().profile,p=page(),state=getState();
  textJourneyHeader(p,"Business Profile","Choose one area to update. Keeping this information current helps Tennis Growth make recommendations more relevant without forcing a long onboarding form.","profile.jpg");
  const sections=PROFILE_SECTIONS[state.role];
  const nav=panel("form-panel");nav.innerHTML="<p class='eyebrow'>Business Profile</p><h2>What would you like to update?</h2>";
  const cards=el("div","profile-section-grid");
  sections.forEach(([id,title,keys])=>{
    const filled=keys.filter(k=>String(s[k]||"").trim()).length;
    const b=el("button","profile-section-card",`<h3>${esc(title)}</h3><p>${filled} of ${keys.length} fields currently added</p><span>Update →</span>`);
    b.onclick=()=>setState({profileSection:id});cards.appendChild(b);
  });
  nav.appendChild(cards);p.appendChild(nav);

  const selected=state.profileSection||sections[0][0];
  const sec=sections.find(x=>x[0]===selected)||sections[0];
  const box=panel("form-panel");box.innerHTML=`<p class="eyebrow">${esc(sec[1])}</p><h2>Keep this context current</h2>`;
  const labels={
    businessName:"Business / programme / club name",venues:"Number of venues",courts:"Number of courts",coaches:"Number of coaches",
    customers:state.role==="committee"?"Approximate members / active participants":"Approximate customers / players",
    weeklyHours:"Approximate weekly coaching / programme hours",pricing:"Typical pricing or income context",priority:"Main priority right now",notes:"Other useful context"
  };
  const refs={};
  sec[2].forEach(k=>{const f=field(labels[k],s[k],["venues","courts","coaches","customers","weeklyHours"].includes(k)?"input":"textarea");refs[k]=f.input;box.appendChild(f.wrap);});
  const status=el("p","save-status");
  box.append(button("Save this section","primary-button",()=>{const data={};Object.entries(refs).forEach(([k,i])=>data[k]=i.value.trim());setNested("profile",data);status.textContent="Business Profile updated."; }),button("Finish","text-button",()=>go("home")),status);
  p.appendChild(box);return p;
}

export function expertList(){
  const s=getState(),p=page();p.classList.add("narrow-page");p.appendChild(back(()=>go("home")));
  const active=s.expertCases.filter(c=>!["Response Available","Closed"].includes(c.status));
  const complete=s.expertCases.filter(c=>["Response Available","Closed"].includes(c.status));
  const box=panel("list-panel");box.innerHTML="<p class='eyebrow'>Expert Review</p><h1>Your Expert Reviews</h1>";
  box.appendChild(el("h3","","Active reviews"));
  if(!active.length)box.appendChild(el("p","","No active Expert Reviews."));
  active.forEach(c=>box.appendChild(caseButton(c)));
  box.appendChild(el("h3","","Completed / response available"));
  if(!complete.length)box.appendChild(el("p","","No completed Expert Reviews yet."));
  complete.forEach(c=>box.appendChild(caseButton(c)));
  p.appendChild(box);return p;
}

function caseButton(c){
  const b=el("button","case-card",`<strong>${esc(c.sourceJourney)}</strong><span>${esc(c.summary)}</span><small>${esc(c.status)}</small>`);
  b.onclick=()=>go("expert-case",c.id);return b;
}

export function expertCase(id){
  const c=getState().expertCases.find(x=>x.id===id),p=page();p.classList.add("narrow-page");p.appendChild(back(()=>go("expert")));
  const box=panel("result-panel");
  if(!c){box.innerHTML="<h1>Case not found</h1>";p.appendChild(box);return p;}
  box.innerHTML=`<p class="eyebrow">${esc(c.id)}</p><h1>${esc(c.summary)}</h1><p><strong>Status:</strong> ${esc(c.status)}</p><p><strong>Source:</strong> ${esc(c.sourceJourney)}</p><p>You've provided enough information. If we need anything else, we'll contact you through Tennis Growth notifications.</p>`;
  if(c.updates.length){box.appendChild(el("h3","","Additional information"));c.updates.forEach(u=>box.appendChild(el("div","update-item",`<p>${esc(u.text)}</p><small>${new Date(u.createdAt).toLocaleString()}</small>`)));}
  const f=field("Add relevant information to this case");box.appendChild(f.wrap);box.appendChild(button("Add information","secondary-button",()=>{if(f.input.value.trim()){addCaseUpdate(c.id,f.input.value.trim());f.input.value="";}}));p.appendChild(box);return p;
}

export function notifications(){
  const s=getState(),p=page();p.classList.add("narrow-page");p.appendChild(back(()=>go("home")));
  const box=panel("list-panel");box.innerHTML="<p class='eyebrow'>Notifications</p><h1>Tennis Growth notifications</h1>";
  s.notifications.forEach(n=>{const item=el("button","notification-item"+(n.read?"":" unread"),`<span>${esc(n.message)}</span><small>${n.read?"Read":"Unread"} · ${new Date(n.createdAt).toLocaleString()}</small>`);item.onclick=()=>{setState({notifications:getState().notifications.map(x=>x.id===n.id?{...x,read:true}:x)});if(n.linkedCaseId)go("expert-case",n.linkedCaseId);};box.appendChild(item);});p.appendChild(box);return p;
}

export function plan(){
  const s=getState(),p=page(),state=getState();p.classList.add("narrow-page");p.appendChild(back(()=>go("home")));
  const suggested=panel("list-panel");suggested.innerHTML="<p class='eyebrow'>My Plan</p><h1>Choose your next action</h1><p class='section-intro'>Start with a Tennis Growth suggestion or create your own. Nothing is added until you choose it.</p><h3>Suggested for you</h3>";
  const choices=el("div","suggestion-grid");
  SUGGESTED_ACTIONS[state.role].forEach(([title,why,measure])=>{
    const c=el("div","suggestion-card",`<strong>${esc(title)}</strong><p>${esc(why)}</p><small>Measure: ${esc(measure)}</small>`);
    c.appendChild(button("Add to My Plan","secondary-button",()=>{addPlanAction(title,why,"Tennis Growth suggestion",measure);}));
    choices.appendChild(c);
  });
  suggested.appendChild(choices);
  const own=el("details","custom-action");own.innerHTML="<summary>Create my own action</summary>";
  const title=field("What will you do?"),why=field("Why does this matter?"),measure=field("How will you know if it worked?");
  own.append(title.wrap,why.wrap,measure.wrap,button("Add my action","primary-button",()=>{if(title.input.value.trim()){addPlanAction(title.input.value.trim(),why.input.value.trim(),"User-created action",measure.input.value.trim());title.input.value=why.input.value=measure.input.value="";}}));
  suggested.appendChild(own);p.appendChild(suggested);

  const box=panel("list-panel");box.innerHTML=`<h3>Your committed actions</h3><span class="badge">${s.plan.length} ACTIONS</span>`;
  if(!s.plan.length)box.appendChild(el("p","","Nothing has been added to your plan yet."));
  s.plan.forEach(a=>{const item=el("div","plan-item",`<div><strong>${esc(a.title)}</strong><p>${esc(a.why)}</p>${a.measure?`<small>Measure: ${esc(a.measure)}</small>`:""}<small>${esc(a.source)}</small></div>`);const select=document.createElement("select");["To Do","In Progress","Completed","Paused"].forEach(v=>{const o=document.createElement("option");o.textContent=v;o.selected=a.status===v;select.appendChild(o)});select.onchange=()=>{const plan=getState().plan.map(x=>x.id===a.id?{...x,status:select.value}:x);setState({plan});if(select.value==="Completed"&&!getState().progress.some(pr=>pr.actionId===a.id)){setState({progress:[{id:"P-"+Date.now(),actionId:a.id,title:a.title,outcome:"",blockers:"",lesson:"",nextStep:"",createdAt:new Date().toISOString()},...getState().progress]});}};item.appendChild(select);box.appendChild(item);});
  p.appendChild(box);return p;
}

export function progress(){
  const s=getState(),p=page();p.classList.add("narrow-page");p.appendChild(back(()=>go("home")));
  const summary=panel("progress-summary");
  const completed=s.plan.filter(a=>a.status==="Completed").length,inProgress=s.plan.filter(a=>a.status==="In Progress").length;
  summary.innerHTML=`<p class="eyebrow">My Progress</p><h1>What is changing?</h1><div class="assessment-metrics"><div><span>Committed actions</span><strong>${s.plan.length}</strong></div><div><span>In progress</span><strong>${inProgress}</strong></div><div><span>Completed</span><strong>${completed}</strong></div></div>`;
  p.appendChild(summary);
  const box=panel("list-panel");box.innerHTML="<h3>Review a completed action</h3><p class='section-intro'>Capture the outcome, blockers, learning and next step so the plan becomes more useful over time.</p>";
  if(!s.progress.length)box.appendChild(el("p","","Complete an action in My Plan to start recording progress."));
  s.progress.forEach(pr=>{
    const item=el("div","progress-item",`<strong>${esc(pr.title)}</strong>`);
    const outcome=field("What changed after you took this action?",pr.outcome),blockers=field("What blocked or slowed progress?",pr.blockers),lesson=field("What did you learn?",pr.lesson),next=field("What is the next best step?",pr.nextStep);
    item.append(outcome.wrap,blockers.wrap,lesson.wrap,next.wrap);
    item.appendChild(button("Save progress review","secondary-button",()=>{const progress=getState().progress.map(x=>x.id===pr.id?{...x,outcome:outcome.input.value.trim(),blockers:blockers.input.value.trim(),lesson:lesson.input.value.trim(),nextStep:next.input.value.trim()}:x);setState({progress});}));
    box.appendChild(item);
  });
  p.appendChild(box);p.appendChild(button("Finish","text-button",()=>go("home")));return p;
}
