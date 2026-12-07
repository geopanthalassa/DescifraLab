(function(){
var P=window.PRECIOS;if(!P)return;
var API=window.API_PAGOS||'',mon='ARS',KIND=(document.getElementById('pvkind')||{dataset:{k:'c'}}).dataset.k||'c';
try{if(API&&window.USD_OK&&localStorage.getItem('dl_mon')==='USD')mon='USD'}catch(e){}
function M(){return P.monedas[mon]}
function base(k){var m=M();return k==='c'?m.cuadernillo:k==='r'?m.resumen:(m.docente||m.cuadernillo)}
function unit(b,n){var d=0;for(var i=0;i<P.tramos.length;i++){if(n>=P.tramos[i].desde){d=P.tramos[i].descuento;break}}
return Math.round(b*(1-d/100)/M().redondeo)*M().redondeo}
function f(n){var m=M(),x=m.decimales?n.toFixed(2).replace('.',','):String(Math.round(n));return m.simbolo+x.replace(/\B(?=(\d{3})+(?!\d))/g,'.')}
function $(id){return document.getElementById(id)}
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
window.DL={price:function(k){return f(base(k))}};
var sel={c:[],r:[],d:[]},KEY='dl_pedido';
try{var s0=JSON.parse(localStorage.getItem(KEY)||'null');if(s0&&s0.c&&s0.r){sel.c=s0.c;sel.r=s0.r;sel.d=s0.d||[]}}catch(e){}
function save(){try{localStorage.setItem(KEY,JSON.stringify(sel))}catch(e){}}
function has(k,id){return sel[k].indexOf(id)>-1}
function rm(k,id){var j=sel[k].indexOf(id);if(j>-1)sel[k].splice(j,1)}
function toggle(k,id){if(has(k,id)){rm(k,id);return}
if(k==='r'&&(has('c',id)||has('d',id)))return;sel[k].push(id);if(k!=='r')rm('r',id)}
var rows={};[].forEach.call(document.querySelectorAll('[data-id]'),function(r){rows[r.dataset.id]=r});
function title(id){return rows[id]?rows[id].dataset.title:id}
function totals(){var n={c:sel.c.length,r:sel.r.length,d:sel.d.length},u={c:unit(base('c'),n.c),r:unit(base('r'),n.r),d:unit(base('d'),n.d)};
return{n:n,u:u,tot:n.c*u.c+n.r*u.r+n.d*u.d,full:n.c*base('c')+n.r*base('r')+n.d*base('d')}}
function nudge(n){if(!n)return'';var next=null;for(var i=P.tramos.length-1;i>=0;i--){if(n<P.tramos[i].desde){next=P.tramos[i];break}}
if(!next)return'';return'Suma '+(next.desde-n)+' más y cada uno sale '+f(unit(base(KIND),next.desde))}
function tiers(){var b=base(KIND),tt=[f(b),f(unit(b,6)),f(unit(b,12))];['t1','t6','t12'].forEach(function(id,i){var e=$(id);if(e)e.textContent=tt[i]});
P.tramos.forEach(function(t){var e=$('d'+t.desde);if(e)e.textContent=t.descuento+'% menos'});
[].forEach.call(document.querySelectorAll('.pv-price'),function(e){e.textContent=f(base(e.dataset.pk))});
var n=sel[KIND].length,on=n>=12?'tr12':n>=6?'tr6':n>=1?'tr1':'';['tr1','tr6','tr12'].forEach(function(id){var e=$(id);if(e)e.classList.toggle('on',id===on)})}
var sw=$('pvmon');
if(sw&&API&&window.USD_OK){sw.hidden=false;[].forEach.call(sw.querySelectorAll('button'),function(b){b.addEventListener('click',function(){mon=b.dataset.cur;try{localStorage.setItem('dl_mon',mon)}catch(e){}render();if(box.classList.contains('show'))openSheet()})})}
var LBL={c:['Agregar al pedido','En tu pedido · quitar'],d:['Agregar al pedido','En tu pedido · quitar'],r:['Solo el resumen','Resumen en tu pedido · quitar']};
function setL(b,t){var l=b.querySelector('.l');if(l)l.textContent=t;else b.textContent=t}
function render(){
tiers();
Object.keys(rows).forEach(function(id){var r=rows[id];
[].forEach.call(r.querySelectorAll('.pv-add'),function(b){var k=b.dataset.k,on=has(k,id),inc=(k==='r'&&(has('c',id)||has('d',id)));
b.classList.toggle('on',on);b.disabled=inc;
setL(b,inc?'Resumen incluido en tu pedido':on?(b.dataset.l1||LBL[k][1]):(b.dataset.l0||LBL[k][0]));var pr=b.querySelector('.pv-price');if(pr)pr.hidden=inc||on});
[].forEach.call(r.querySelectorAll('.pv-buy'),function(b){var k=b.dataset.k,on=has(k,id),inc=(k==='r'&&(has('c',id)||has('d',id)));
b.disabled=false;setL(b,inc||on?'Ir a pagar':(b.dataset.l0||'Comprar ahora'));var p=b.querySelector('.pv-price');if(p)p.hidden=inc||on})});
var t=totals(),bar=$('pvbar'),n=t.n.c+t.n.r+t.n.d;
if(sw)[].forEach.call(sw.querySelectorAll('button'),function(b){b.setAttribute('aria-pressed',b.dataset.cur===mon)});
document.body.classList.toggle('pv-pad',n>0);
if(!bar)return;bar.classList.toggle('show',n>0);
var parts=[];if(t.n.c)parts.push(t.n.c+(t.n.c===1?' cuadernillo':' cuadernillos'));if(t.n.d)parts.push(t.n.d+(t.n.d===1?' guía docente':' guías docentes'));if(t.n.r)parts.push(t.n.r+(t.n.r===1?' resumen':' resúmenes'));
$('pvtot').textContent=f(t.tot);
$('pvsub').textContent=parts.join(' + ')+(t.full>t.tot?' · ahorras '+f(t.full-t.tot):'');
$('pvnud').textContent=nudge(t.n[KIND])}
document.addEventListener('click',function(e){var tg=e.target.closest?e.target:e.target.parentNode;
var b=tg.closest('.pv-add');
if(b){var r=b.closest('[data-id]');toggle(b.dataset.k,r.dataset.id);save();render();return}
var y=tg.closest('.pv-buy');
if(y){var r2=y.closest('[data-id]'),k2=y.dataset.k;if(!has(k2,r2.dataset.id))toggle(k2,r2.dataset.id);save();render();openSheet();return}
var a=tg.closest('.pv-all');
if(a){a.dataset.ids.split(',').forEach(function(id){if(!has(KIND,id)){sel[KIND].push(id);if(KIND!=='r')rm('r',id)}});save();render()}});
var box=$('pvbox');
function closeSheet(){box.classList.remove('show');document.documentElement.style.overflow=''}
function openSheet(){var t=totals(),l=$('pvlist');l.textContent='';
if(t.n.c+t.n.r+t.n.d===0){closeSheet();return}
function grp(k,arr,sub){arr.forEach(function(id){var u=t.u[k],b=base(k),li=el('div','pv-li'),w=el('div');
w.appendChild(el('b','',title(id)));var sm0=el('small','',sub+' \u00b7');w.appendChild(sm0);li.appendChild(w);
var pp=el('div','pp');if(u<b)pp.appendChild(el('s','',f(b)));pp.appendChild(document.createTextNode(f(u)));li.appendChild(pp);
var x=el('button','pv-x','Quitar');x.type='button';x.setAttribute('aria-label','Quitar '+title(id));x.dataset.k=k;x.dataset.id=id;sm0.appendChild(x);l.appendChild(li)})}
grp('c',sel.c,'Cuadernillo + resumen · PDF');grp('d',sel.d,'Guía docente + resumen · PDF');grp('r',sel.r,'Resumen · PDF');
var sm=$('pvsum');sm.textContent='';
function line(c,a,b){var d=el('div',c);d.appendChild(el('span','',a));d.appendChild(el('span','',b));sm.appendChild(d)}
if(t.full>t.tot){line('','Subtotal',f(t.full));line('sv','Descuento por cantidad','−'+f(t.full-t.tot))}
line('tt','Total',f(t.tot));
$('pvnud2').textContent=nudge(t.n[KIND]);
var body='Hola! Quisiera hacer este pedido (precios en '+(mon==='ARS'?'pesos':'dólares')+'):\n\n';
function sec(h,a){if(a.length)body+=h+':\n'+a.map(function(i){return '- '+title(i)}).join('\n')+'\n\n'}
sec('Cuadernillos (con resumen)',sel.c);sec('Guías docentes (con resumen)',sel.d);sec('Solo resumen',sel.r);body+='Total: '+f(t.tot);
var ml=$('pvmail');if(ml){ml.href='mailto:nuku.mkt@gmail.com?subject='+encodeURIComponent('Pedido DescifraLab')+'&body='+encodeURIComponent(body);ml.hidden=!!API}
var pay=$('pvpay');if(pay){pay.hidden=!API;payLabel(pay);pay.disabled=false}
var nt=$('pvnote');if(nt){nt.hidden=!API;var ns=nt.querySelector('span');if(ns)ns.textContent='Pagas en el sitio seguro de '+(mon==='ARS'?'Mercado Pago':'PayPal')+'. Al terminar, descargas tus PDF aquí mismo y no vencen.'}
$('pverr').textContent='';
box.classList.add('show');document.documentElement.style.overflow='hidden'}
var LOCK='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>';
function payLabel(pay){var t=totals();pay.innerHTML=LOCK;pay.appendChild(document.createTextNode('Pagar '+f(t.tot)+(mon==='ARS'?' con Mercado Pago':' con PayPal')))}
var pay=$('pvpay');
if(pay)pay.addEventListener('click',function(){var items=sel.c.map(function(i){return{id:i,k:'c'}}).concat(sel.d.map(function(i){return{id:i,k:'d'}}),sel.r.map(function(i){return{id:i,k:'r'}}));
pay.disabled=true;pay.textContent=mon==='ARS'?'Abriendo Mercado Pago...':'Abriendo PayPal...';
fetch(API+'/api/crear-pago',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({items:items,moneda:mon})}).then(function(r){return r.json()}).then(function(j){
if(j&&j.url){window.location.href=j.url}else{throw j&&j.detalle?String(j.detalle):0}}).catch(function(e){pay.disabled=false;payLabel(pay);$('pverr').textContent='No pudimos iniciar el pago. Intenta de nuevo en unos minutos.'+(typeof e==='string'?' ('+e+')':'')})});
$('pvgo').addEventListener('click',openSheet);
$('pvclose').addEventListener('click',closeSheet);
var more=$('pvmore');if(more)more.addEventListener('click',closeSheet);
$('pvclr').addEventListener('click',function(){sel={c:[],r:[],d:[]};save();closeSheet();render()});
box.addEventListener('click',function(e){if(e.target===box){closeSheet();return}
var x=e.target.closest&&e.target.closest('.pv-x');if(x){rm(x.dataset.k,x.dataset.id);save();render();openSheet()}});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&box.classList.contains('show'))closeSheet()});
render();
})();
