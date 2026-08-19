import {route,listen} from "./router.js";
import {shell} from "./components.js";
import {subscribe} from "./store.js";
import {home,choose,solve,opportunities,review,numbers,profile,expertList,expertCase,notifications,plan,progress} from "./journeys.js";

function render(){
  const r=route();
  let content;
  if(r.name==="home") content=home();
  else if(r.name==="choose") content=choose();
  else if(r.name==="solve") content=solve();
  else if(r.name==="opportunities") content=opportunities();
  else if(r.name==="review") content=review();
  else if(r.name==="numbers") content=numbers();
  else if(r.name==="profile") content=profile();
  else if(r.name==="expert") content=expertList();
  else if(r.name==="expert-case") content=expertCase(r.param);
  else if(r.name==="notifications") content=notifications();
  else if(r.name==="plan") content=plan();
  else if(r.name==="progress") content=progress();
  document.getElementById("app").replaceChildren(shell(r.name,content));
}
listen(render);subscribe(render);
if(!location.hash) location.hash="#/home";
render();
