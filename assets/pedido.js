(function(){
var P=window.PRECIOS;if(!P)return;
var API=window.API_PAGOS||'',mon='ARS';
try{if(API&&localStorage.getItem('dl_mon')==='USD')mon='USD'}catch(e){}
function M(){return P.monedas[mon]}
function unit(base,n){var d=0;for(var i=0;i<P.tramos.length;i++){if(n>=P.tramos[i].desde){d=P.tramos[i].descuento;break}}
return Math.round(base*(1-d/100)/M().redondeo)*M().redondeo}
function f(n){var m=M(),x=m.decimales?n.toFixed(2).replace('.',','):String(Math.round(n));return m.simbolo+x.replace(/\B(?=(\d{3})+(?!\d))/g,'.')}
function tiers(){var b=M().cuadernillo,tt=[f(b),f(unit(b,6)),f(unit(b,12))];['t1','t6','t12'].forEach(function(id,i){var e=document.getElementById(id);if(e)e.textContent=tt[i]})}
function desc(){P.tramos.forEach(function(t){var e=document.getElementById('d'+t.desde);if(e)e.textContent=t.descuento+'% menos'})}
desc();tiers();
var sw=document.getElementById('pvmon');
if(sw&&API){sw.hidden=false;[].forEach.call(sw.querySelectorAll('button'),function(b){b.addEventListener('click',function(){mon=b.dataset.cur;try{localStorage.setItem('dl_mon',mon)}catch(e){}tiers();render()})})}
var sel={c:[],r:[]},KEY='dl_pedido';
try{var s=JSON.parse(localStorage.getItem(KEY)||'null');if(s&&s.c&&s.r)sel=s}catch(e){}
function save(){try{localStorage.setItem(KEY,JSON.stringify(sel))}catch(e){}}
var rows={};[].forEach.call(document.querySelectorAll('.pv-row'),function(r){rows[r.dataset.id]=r});
function has(k,id){return sel[k].indexOf(id)>-1}
function toggle(k,id){var a=sel[k],i=a.indexOf(id);if(i>-1)a.splice(i,1);else{a.push(id);if(k==='c'){var j=sel.r.indexOf(id);if(j>-1)sel.r.splice(j,1)}else if(has('c',id)){a.pop()}}}
function totals(){var nc=sel.c.length,nr=sel.r.length,m=M();var uc=unit(m.cuadernillo,nc),ur=unit(m.resumen,nr);
return{nc:nc,nr:nr,uc:uc,ur:ur,tot:nc*uc+nr*ur,full:nc*m.cuadernillo+nr*m.resumen}}
function nudge(n){var next=null;for(var i=P.tramos.length-1;i>=0;i--){if(n<P.tramos[i].desde){next=P.tramos[i];break}}
if(!next||n===0)return'';var falta=next.desde-n;return 'Suma '+falta+' más y cada cuadernillo sale '+f(unit(M().cuadernillo,next.desde))}
function title(id){return rows[id]?rows[id].dataset.title:id}
function render(){
Object.keys(rows).forEach(function(id){var r=rows[id];[].forEach.call(r.querySelectorAll('.pv-add'),function(b){var k=b.dataset.k,on=has(k,id);b.classList.toggle('on',on);
b.disabled=(k==='r'&&has('c',id));
b.textContent=k==='c'?(on?'Agregado · quitar':'Agregar a mi pedido'):(on?'Resumen agregado · quitar':'Solo el resumen')})});
var t=totals(),bar=document.getElementById('pvbar'),n=t.nc+t.nr;
if(sw)[].forEach.call(sw.querySelectorAll('button'),function(b){b.setAttribute('aria-pressed',b.dataset.cur===mon)});
if(!bar)return;bar.classList.toggle('show',n>0);
var parts=[];if(t.nc)parts.push(t.nc+(t.nc===1?' cuadernillo':' cuadernillos'));if(t.nr)parts.push(t.nr+(t.nr===1?' resumen':' resúmenes'));
document.getElementById('pvtot').textContent=f(t.tot);
document.getElementById('pvsub').textContent=parts.join(' + ')+(t.full>t.tot?' · ahorras '+f(t.full-t.tot):'');
document.getElementById('pvnud').textContent=nudge(t.nc)}
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.pv-add');
if(b){var r=b.closest('.pv-row');toggle(b.dataset.k,r.dataset.id);save();render();return}
var a=e.target.closest&&e.target.closest('.pv-all');
if(a){a.dataset.ids.split(',').forEach(function(id){if(!has('c',id)){sel.c.push(id);var j=sel.r.indexOf(id);if(j>-1)sel.r.splice(j,1)}});save();render()}});
var box=document.getElementById('pvbox');
function open(){var t=totals(),l=document.getElementById('pvlist');l.textContent='';
function grp(h,arr,u){if(!arr.length)return;var p=document.createElement('p');p.style.cssText='margin:6px 0 0;font-weight:700';p.textContent=h+' · '+f(u)+' c/u';l.appendChild(p);
var ul=document.createElement('ul');arr.forEach(function(id){var li=document.createElement('li');li.textContent=title(id);ul.appendChild(li)});l.appendChild(ul)}
grp('Cuadernillos (con resumen)',sel.c,t.uc);grp('Solo resumen',sel.r,t.ur);
document.getElementById('pvt2').textContent='Total: '+f(t.tot);
var body='Hola! Quisiera hacer este pedido (precios en '+(mon==='ARS'?'pesos':'dólares')+'):\n\n';
if(sel.c.length){body+='Cuadernillos (con resumen):\n'+sel.c.map(function(i){return '- '+title(i)}).join('\n')+'\n\n'}
if(sel.r.length){body+='Solo resumen:\n'+sel.r.map(function(i){return '- '+title(i)}).join('\n')+'\n\n'}
body+='Total: '+f(t.tot);
document.getElementById('pvmail').href='mailto:nuku.mkt@gmail.com?subject='+encodeURIComponent('Pedido DescifraLab')+'&body='+encodeURIComponent(body);
var pay=document.getElementById('pvpay');if(pay){pay.hidden=!API;pay.textContent=mon==='ARS'?'Pagar con Mercado Pago':'Pagar con PayPal';pay.disabled=false}
var ml=document.getElementById('pvmail');if(ml)ml.hidden=!!API;
var pe=document.getElementById('pverr');if(pe)pe.textContent='';
box.classList.add('show')}
var pay=document.getElementById('pvpay');
if(pay)pay.addEventListener('click',function(){var items=sel.c.map(function(i){return{id:i,k:'c'}}).concat(sel.r.map(function(i){return{id:i,k:'r'}}));
pay.disabled=true;pay.textContent='Preparando el pago...';
fetch(API+'/api/crear-pago',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({items:items,moneda:mon})}).then(function(r){return r.json()}).then(function(j){
if(j&&j.url){window.location.href=j.url}else{throw 0}}).catch(function(){pay.disabled=false;pay.textContent=mon==='ARS'?'Pagar con Mercado Pago':'Pagar con PayPal';document.getElementById('pverr').textContent='No pudimos iniciar el pago. Intenta de nuevo o envía el pedido por mail.'})});
document.getElementById('pvgo').addEventListener('click',open);
document.getElementById('pvclose').addEventListener('click',function(){box.classList.remove('show')});
document.getElementById('pvclr').addEventListener('click',function(){sel={c:[],r:[]};save();box.classList.remove('show');render()});
box.addEventListener('click',function(e){if(e.target===box)box.classList.remove('show')});
render();
})();
