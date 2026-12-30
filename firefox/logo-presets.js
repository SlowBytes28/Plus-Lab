// Plus Lab: vectorial propio; no reproduce marcas registradas.
(()=>{const ns='http://www.w3.org/2000/svg';
 const DATA={original:{width:108},plus:{width:106},symbol:{width:24}};
 function el(n,a={}){const x=document.createElementNS(ns,n);for(const[k,v]of Object.entries(a))x.setAttribute(k,v);return x}
 function create(k){k=DATA[k]?k:'original';const w=DATA[k].width,s=el('svg',{viewBox:'0 0 '+w+' 24',width:w,height:24,class:'ytp-vector-brand','aria-hidden':'true'});
 if(k==='original'){const t=el('text',{x:0,y:17,fill:'currentColor','font-size':13,'font-family':'system-ui,sans-serif','font-weight':600});t.textContent='Logo nativo';s.append(t);return s}
 s.append(el('path',{d:'M8 3h8 M10 3v6l-5.7 9.2A2 2 0 0 0 6 21h12a2 2 0 0 0 1.7-2.8L14 9V3',fill:'none',stroke:'currentColor','stroke-width':1.65,'stroke-linecap':'round','stroke-linejoin':'round'}));
 s.append(el('path',{d:'M11 12h2v2h2v2h-2v2h-2v-2H9v-2h2z',class:'ytplus-brand-accent',fill:'#58b778'}));
 if(k==='plus'){const t=el('text',{x:30,y:18,fill:'currentColor','font-size':18,'font-family':'system-ui,sans-serif','font-weight':700});t.textContent='Plus Lab';s.append(t)}
 return s}
 globalThis.YTP_BRAND={DATA,create}
})();
