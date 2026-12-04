/* DescifraLab · tienda: filtro por materia, buscador con sugerencias y salto a un tema (#id) */
(function(){
var rows=[].slice.call(document.querySelectorAll('[data-m]'));if(!rows.length)return;
function N(s){return String(s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'')}
function $(id){return document.getElementById(id)}
rows.forEach(function(r){r._t=N(r.dataset.title);r._s=N(r.dataset.t)});
var kind=($('pvkind')||{dataset:{k:'c'}}).dataset.k||'c';
var pills=[].slice.call(document.querySelectorAll('.pv-pill[data-k]')),m=pills.length?pills[0].dataset.k:'Matemática',q='';
pills.forEach(function(b){var n=rows.filter(function(r){return r.dataset.m===b.dataset.k}).length;b.textContent=b.dataset.k;var s=document.createElement('small');s.textContent=n;b.appendChild(s)});
var input=$('pvq'),sug=$('pvsug'),none=$('pvnone'),cnt=$('pvcount'),act=-1,cur=[];
function toks(){return N(q).split(' ').filter(Boolean)}
function hit(r,x,loose){return loose?r._s.indexOf(x)>-1:r._s.indexOf(' '+x)>-1}
function matches(t,loose){return rows.filter(function(r){return t.every(function(x){return hit(r,x,loose)})})}
function ap(){var t=toks(),shown=0,loose=t.length&&!matches(t,false).length;
rows.forEach(function(r){var ok=t.length?t.every(function(x){return hit(r,x,loose)}):r.dataset.m===m;r.hidden=!ok;if(ok)shown++});
[].forEach.call(document.querySelectorAll('.pv-sec'),function(s){s.hidden=![].some.call(s.querySelectorAll('[data-m]'),function(c){return !c.hidden})});
pills.forEach(function(b){b.setAttribute('aria-pressed',!t.length&&b.dataset.k===m)});
if(none)none.hidden=!(t.length&&!shown);
if(cnt)cnt.textContent=t.length&&shown?shown+(shown===1?' resultado':' resultados'):''}
function rank(r,t,loose){var s=0;t.forEach(function(x){if(r._t.indexOf(' '+x)===0)s+=4;else if(r._t.indexOf(' '+x)>0)s+=3;else if(hit(r,x,false))s+=2;else if(loose&&hit(r,x,true))s+=1;else s-=100});return s}
function closeSug(){sug.classList.remove('show');act=-1}
function mark(txt,t){var b=document.createElement('b'),x=t[0]||'',base=txt.split('').map(function(c){return c.normalize('NFD').charAt(0).toLowerCase()}).join(''),i=-1,re=/[a-z0-9]+/g,mm;
while(x&&(mm=re.exec(base))){if(mm[0].indexOf(x)===0){i=mm.index;break}}
if(i<0){b.textContent=txt;return b}
b.appendChild(document.createTextNode(txt.slice(0,i)));var mk=document.createElement('mark');mk.textContent=txt.slice(i,i+x.length);b.appendChild(mk);b.appendChild(document.createTextNode(txt.slice(i+x.length)));return b}
function suggest(){var t=toks();sug.textContent='';cur=[];act=-1;if(!t.length){closeSug();return}
var loose=!matches(t,false).length;
var list=rows.map(function(r,i){return{r:r,s:rank(r,t,loose),i:i}}).filter(function(x){return x.s>0}).sort(function(a,b){return b.s-a.s||a.i-b.i}).slice(0,6);
if(!list.length){var d=document.createElement('div');d.className='pv-sgn';d.appendChild(document.createTextNode('No encontramos ese tema. '));var a=document.createElement('a');a.href='mailto:nuku.mkt@gmail.com?subject='+encodeURIComponent('Tema que busco: '+q);a.textContent='Pídelo por mail';d.appendChild(a);sug.appendChild(d);sug.classList.add('show');return}
list.forEach(function(x){var b=document.createElement('button');b.type='button';b.className='pv-sg';b.setAttribute('role','option');
var w=document.createElement('div');w.appendChild(mark(x.r.dataset.title,t));var sp=document.createElement('span');sp.textContent=x.r.dataset.m+(x.r.dataset.lv?' · '+x.r.dataset.lv:'');w.appendChild(sp);b.appendChild(w);
var pr=document.createElement('i');pr.textContent=window.DL?window.DL.price(kind):'';b.appendChild(pr);
b.addEventListener('click',function(){pick(x.r)});sug.appendChild(b);cur.push({b:b,r:x.r})});
sug.classList.add('show')}
function pick(r){input.value=r.dataset.title;q=input.value;closeSug();ap();input.blur();
setTimeout(function(){var sb=document.querySelector('.pv-search');(sb||r).scrollIntoView({behavior:'smooth',block:'start'});flash(r)},60)}
function flash(r){r.classList.remove('pv-flash');void r.offsetWidth;r.classList.add('pv-flash')}
if(input){

['input','keyup','change','compositionend','paste'].forEach(function(ev){input.addEventListener(ev,function(){setTimeout(function(){q=input.value;ap();suggest()},0)})});
input.addEventListener('focus',function(){if(toks().length)suggest()});
input.addEventListener('keydown',function(e){
if(e.key==='ArrowDown'||e.key==='ArrowUp'){if(!cur.length)return;e.preventDefault();act=(act+(e.key==='ArrowDown'?1:-1)+cur.length)%cur.length;cur.forEach(function(c,i){c.b.classList.toggle('act',i===act)})}
else if(e.key==='Enter'){e.preventDefault();if(act>-1&&cur[act])pick(cur[act].r);else if(cur.length===1)pick(cur[0].r);else{closeSug();input.blur();var f=rows.filter(function(r){return !r.hidden})[0];if(f)setTimeout(function(){f.scrollIntoView({behavior:'smooth',block:'start'})},60)}}
else if(e.key==='Escape')closeSug()});
document.addEventListener('click',function(e){if(!e.target.closest('.pv-search'))closeSug()})}
pills.forEach(function(b){b.addEventListener('click',function(){m=b.dataset.k;q='';if(input)input.value='';closeSug();ap()})});
function hash(){var id=decodeURIComponent(location.hash.replace('#',''));if(!id)return;var r=rows.filter(function(x){return x.dataset.id===id})[0];if(!r)return;
m=r.dataset.m;q='';if(input)input.value='';ap();setTimeout(function(){r.scrollIntoView({behavior:'smooth',block:'center'});flash(r)},150)}
ap();hash();window.addEventListener('hashchange',hash);
})();
