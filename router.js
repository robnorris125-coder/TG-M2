const routes = new Set([
  "home","choose","solve","opportunities","review","numbers","profile",
  "notifications","expert","expert-case","plan","progress"
]);
export function route(){
  const raw = location.hash.replace(/^#\/?/,"") || "home";
  const [name,param] = raw.split("/");
  return {name: routes.has(name) ? name : "home", param: param || ""};
}
export function go(name,param=""){ location.hash = "#/" + name + (param ? "/" + param : ""); }
export function listen(fn){ addEventListener("hashchange",fn); }
