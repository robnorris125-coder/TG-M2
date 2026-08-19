const KEY = "tg2_migration_001";

const initial = {
  role: "independent_coach",
  profile: {
    businessName: "", venues: "", courts: "", coaches: "", customers: "",
    weeklyHours: "", pricing: "", priority: "", notes: ""
  },
  help: { step: 0, answers: {} },
  solve: { step: 0, problem: "", desired: "", context: "", constraints: "", timing: "" },
  opportunity: { step: 0, area: "", areaLabel: "", current: "", desired: "", gap: "", timing: "", constraints: "",
    assessment: {weeklyHours:"",targetHours:"",active:"",inactive:"",retention:"",capacity:"",filled:"",privateClients:"",groupClients:""} },
  review: { area: "", strength: "", concern: "", evidence: "", priority: "" },
  reviewHistory: [],
  numbers: { primary: "", rate: "", capacity: "" },
  expertCases: [],
  plan: [],
  progress: [],
  notifications: [
    { id: "welcome", message: "Welcome to Tennis Growth 2.0. Your Business Profile will build as you use the platform.", read: false, createdAt: new Date().toISOString() }
  ]
};

function clone(obj){ return JSON.parse(JSON.stringify(obj)); }

function load(){
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return clone(initial);
    const parsed = JSON.parse(raw);
    return {
      ...clone(initial),
      ...parsed,
      profile: {...initial.profile, ...(parsed.profile || {})},
      help: {...initial.help, ...(parsed.help || {})},
      solve: {...initial.solve, ...(parsed.solve || {})},
      opportunity: {...initial.opportunity, ...(parsed.opportunity || {})},
      review: {...initial.review, ...(parsed.review || {})},
      numbers: {...initial.numbers, ...(parsed.numbers || {})}
    };
  } catch { return clone(initial); }
}

let state = load();
const listeners = new Set();

export function getState(){ return state; }
export function setState(patch){
  state = {...state, ...patch};
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch {}
  listeners.forEach(fn => fn());
}
export function setNested(key, patch){ setState({[key]: {...state[key], ...patch}}); }
export function subscribe(fn){ listeners.add(fn); return () => listeners.delete(fn); }
export function addNotification(message, linkedCaseId=""){
  const n = {id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()), message, linkedCaseId, read:false, createdAt:new Date().toISOString()};
  setState({notifications:[n,...state.notifications]});
}
export function resetJourney(key){ setState({[key]: clone(initial[key])}); }
