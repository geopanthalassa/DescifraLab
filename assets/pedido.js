(function(){
var P=window.PRECIOS;if(!P)return;
function unit(base,n){var d=0;for(var i=0;i<P.tramos.length;i++){if(n>=P.tramos[i].desde){d=P.tramos[i].descuento;break}}
return Math.round(base*(1-d/100)/P.redondeo)*P.redondeo}
function f(n){return P.moneda+String(n).replace(/\B(?=(\d{3})+(?!\d))/g,'.')}
function tierText(base){return [f(base),f(unit(base,6)),f(unit(base,12))]}
var tt=tierText(P.cuadernillo);['t1','t6','t12'].forEach(function(id,i){var e=document.getElementById(id);if(e)e.textContent=tt[i]});
var sel={c:[],r:[]},KEY='dl_pedido';
try{var s=JSON.parse(localStorage.getItem(KEY)||'null');if(s&&s.c&&s.r)sel=s}catch(e){}
function save(){try{localStorage.setItem(KEY,JSON.stringify(sel))}catch(e){}}
var rows={};[].forEach.call(document.querySelectorAll('.pv-row'),function(r){rows[r.dataset.id]=r});
function has(k,id){return sel[k].indexOf(id)>-1}
function toggle(k,id){var a=sel[k],i=a.indexOf(id);if(i>-1)a.splice(i,1);else{a.push(id);if(k==='c'){var j=sel.r.indexOf(id);if(j>-1)sel.r.splice(j,1)}else if(has('c',id)){a.pop()}}}
function totals(){var nc=sel.c.length,nr=sel.r.length;var uc=unit(P.cuadernillo,nc),ur=unit(P.resumen,nr);
return{nc:nc,nr:nr,uc:uc,ur:ur,tot:nc*uc+nr*ur,full:nc*P.cuadernillo+nr*P.resumen}}
function nudge(n){var next=null;for(var i=P.tramos.length-1;i>=0;i--){if(n<P.tramos[i].desde){next=P.tramos[i];break}}
if(!next||n===0)return'';var falta=next.desde-n;return 'Suma '+falta+' más y cada cuadernillo sale '+f(unit(P.cuadernillo,next.desde))}
function title(id){return rows[id]?rows[id].dataset.title:id}
function render(){
Object.keys(rows).forEach(function(id){var r=rows[id];[].forEach.call(r.querySelectorAll('.pv-add'),function(b){var k=b.dataset.k,on=has(k,id);b.classList.toggle('on',on);
b.disabled=(k==='r'&&has('c',id));
b.textContent=k==='c'?(on?'Agregado · quitar':'Agregar a mi pedido'):(on?'Resumen agregado · quitar':'Solo el resumen')})});
var t=totals(),bar=document.getElementById('pvbar'),n=t.nc+t.nr;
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
var body='Hola! Quisiera hacer este pedido:\n\n';
if(sel.c.length){body+='Cuadernillos (con resumen):\n'+sel.c.map(function(i){return '- '+title(i)}).join('\n')+'\n\n'}
if(sel.r.length){body+='Solo resumen:\n'+sel.r.map(function(i){return '- '+title(i)}).join('\n')+'\n\n'}
body+='Total: '+f(t.tot);
document.getElementById('pvmail').href='mailto:nuku.mkt@gmail.com?subject='+encodeURIComponent('Pedido DescifraLab')+'&body='+encodeURIComponent(body);
box.classList.add('show')}
document.getElementById('pvgo').addEventListener('click',open);
document.getElementById('pvclose').addEventListener('click',function(){box.classList.remove('show')});
document.getElementById('pvclr').addEventListener('click',function(){sel={c:[],r:[]};save();box.classList.remove('show');render()});
box.addEventListener('click',function(e){if(e.target===box)box.classList.remove('show')});
render();
})();
