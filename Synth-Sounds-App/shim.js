/* offline stand-in for the Claude runtime: data lives in this phone's storage */
(function(){var NS=document.documentElement.getAttribute("data-app")||"app";var SEED=window.__SEED||{};var store={},subs={};
function key(c){return "syn:"+NS+":"+c;}
function clone(x){return JSON.parse(JSON.stringify(x));}
function get(c){if(!store[c]){var v=null;try{var r=localStorage.getItem(key(c));if(r)v=JSON.parse(r);}catch(e){}store[c]=v||(SEED[c]?clone(SEED[c]):{});}return store[c];}
function save(c){try{localStorage.setItem(key(c),JSON.stringify(store[c]));}catch(e){}}
function emit(c){var s=get(c);var snap={metadata:{fromCache:false},docs:Object.keys(s).map(function(id){return {id:id,exists:true,data:function(){return clone(s[id]);}};})};(subs[c]||[]).forEach(function(cb){try{cb(snap);}catch(e){console.error(e);}});}
var db={collection:function(c){return {doc:function(id){return {
  set:function(d){get(c)[id]=clone(d);save(c);setTimeout(function(){emit(c);},0);return Promise.resolve();},
  delete:function(){delete get(c)[id];save(c);setTimeout(function(){emit(c);},0);return Promise.resolve();},
  get:function(){var s=get(c);return Promise.resolve({id:id,exists:id in s,data:function(){return s[id]?clone(s[id]):undefined;}});}};},
  onSnapshot:function(cb){(subs[c]=subs[c]||[]).push(cb);setTimeout(function(){emit(c);},0);return function(){subs[c]=subs[c].filter(function(x){return x!==cb;});};}};}};
window.claude={use:function(n){return Promise.resolve(n==="db"?db:n==="user"?{can:function(){return Promise.resolve(true);}}:null);}};
if("serviceWorker" in navigator)window.addEventListener("load",function(){navigator.serviceWorker.register("sw.js").catch(function(){});});
})();
