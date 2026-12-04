(function(){
var API=window.API_PAGOS||'',box=document.getElementById('gr'),sub=document.getElementById('grsub'),q=new URLSearchParams(location.search);
function lista(arc){box.textContent='';box.className='';var ul=document.createElement('div');ul.className='pv-list';
arc.forEach(function(a){var d=document.createElement('div');d.className='pv-row';d.style.gridTemplateColumns='1fr';var h=document.createElement('h3');h.textContent=a.titulo+' · '+a.tipo;var l=document.createElement('a');l.className='pv-btn';l.textContent='Descargar PDF';l.href=a.url;l.style.cssText='display:block;text-align:center;padding:12px;text-decoration:none';d.appendChild(h);d.appendChild(l);ul.appendChild(d)});box.appendChild(ul)}
function msg(t,s){box.textContent=t;if(s)sub.textContent=s}
if(!API){msg('El servicio de descargas todavía no está disponible.','');return}
var url=null;
if(q.get('payment_id')&&q.get('status')!=='failure')url=API+'/api/verificar?payment_id='+encodeURIComponent(q.get('payment_id'));
else if(q.get('pp')&&q.get('token'))url=API+'/api/verificar?token='+encodeURIComponent(q.get('token'));
if(!url){try{var s=JSON.parse(localStorage.getItem('dl_compra')||'null');if(s&&s.length){sub.textContent='Tus materiales';lista(s);return}}catch(e){}msg('No encontramos una compra para mostrar.','');return}
fetch(url).then(function(r){return r.json()}).then(function(j){
if(j&&j.ok){sub.textContent='Tu pago fue aprobado. Descarga tus materiales:';try{localStorage.setItem('dl_pedido',JSON.stringify({c:[],r:[]}));localStorage.setItem('dl_compra',JSON.stringify(j.archivos))}catch(e){}lista(j.archivos)}
else if(j&&j.estado&&j.estado!=='rejected'){msg('Tu pago está pendiente de confirmación. Cuando se apruebe, vuelve a esta página con el mismo enlace y aparecerán las descargas.','Pago pendiente')}
else{msg('No pudimos confirmar el pago. Si ya pagaste, escríbenos a nuku.mkt@gmail.com con el comprobante.','No pudimos confirmar el pago')}}).catch(function(){msg('Hubo un problema al verificar. Recarga la página en unos segundos.','')})
})();
