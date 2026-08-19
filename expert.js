import {getState,setState,addNotification} from "./store.js";

export const EXPERT_STATUSES = ["Submitted","Under Review","More Information Requested","Response Available","Closed"];

export function createExpertCase(sourceJourney, summary, context){
  const state=getState();
  const item={
    id:"TG-"+Date.now(),
    sourceJourney,
    summary,
    context,
    role:state.role,
    status:"Submitted",
    createdAt:new Date().toISOString(),
    updates:[],
    response:""
  };
  setState({expertCases:[item,...state.expertCases]});
  addNotification("Your Expert Review has been submitted.", item.id);
  return item;
}

export function addCaseUpdate(caseId, text){
  const state=getState();
  const cases=state.expertCases.map(c=>c.id===caseId
    ? {...c,updates:[...c.updates,{text,createdAt:new Date().toISOString()}]}
    : c);
  setState({expertCases:cases});
}

export function addPlanAction(title, why, source, measure=""){
  const state=getState();
  const item={
    id:"A-"+Date.now(),
    title,why,source,measure,
    status:"To Do",
    createdAt:new Date().toISOString()
  };
  setState({plan:[item,...state.plan]});
  return item;
}
