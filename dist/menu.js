function nuts(i){return [0,34,35,36,37,41,43].includes(i)?'<div class="nuts">Contains nuts</div>':''}
const extrasByCategory = new Map()
function priceList(category){
 const extras = extrasByCategory.get(category)
 if(!extras) return ''
 const title = category === 'Coffee' ? 'Coffee milk options' : 'Sandwich extras'
 return '<div class="extras"><h4>'+title+'</h4><dl>'+extras.map(([label,cost])=>
  '<div><dt>'+label+'</dt><dd>+$'+cost+'</dd></div>').join('')+'</dl></div>'
}
function showExtras(category){
 const panel = $('#extras')
 const keys = category==='All' ? [...extrasByCategory.keys()] : [category]
 const body = keys.map(priceList).join('')
 panel.hidden = !body
 panel.innerHTML = body ? '<summary>Extras &amp; prices</summary><div class="extra-groups">'+body+'</div>' : ''
}
let items=[],active='All'
function openItem(id){
 const [name,description,price,cat]=items[id];
 $('#info').innerHTML='<div class="plate" aria-hidden="true"><img alt="" src="/'+photo(id)+'.webp"></div><small>'+cat+'</small><h3>'+name+' · $'+price+'</h3><p>'+description+'</p>'+nuts(id)+$('.allergy').outerHTML+priceList(cat)+'<a class="details" href="/order/">Check ordering availability</a>';
 $('dialog').showModal(); $('dialog').scrollTop=0
}
$('#close').onclick=()=>$('dialog').close();$('dialog').onclick=e=>{if(e.target===$('dialog'))$('dialog').close()};
function photo(i){return ({19:'hero0',1:'hero1',21:'hero2'})[i]||i}
const names={'Schiacciata':'Sandwiches','Dolci':'Desserts','Bibite':'Cold drinks'};
const normalize=t=>t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
function filter(cat){
 active=cat; showExtras(cat);
 for(const b of $('#filters').children)b.setAttribute('aria-pressed',b.dataset.cat===cat);
 const query=normalize($('#search').value.trim());
 const list=$('#items');list.replaceChildren();
 const order=[19,1,21,...items.map((_,i)=>i).filter(n=>![19,1,21].includes(n))];
 for(const i of order){
 const [name,desc,price,category]=items[i];
 if(cat!=='All'&&cat!==category)continue;
 if(!normalize([name,desc,category,names[category],...(extrasByCategory.get(category)||[]).map(x=>x[0])].join(' ')).includes(query))continue;
 let b=document.createElement('button');
 b.innerHTML='<div class="plate" aria-hidden="true"><img loading="lazy" alt="" src="/'+photo(i)+'.webp"></div><small>'+category+'</small><span>'+name.split(' (')[0]+'<strong>$'+price+'</strong></span><div class="desc">'+desc+'</div>'+nuts(i);
 b.onclick=()=>openItem(i);list.append(b)
 }
 let n=list.childElementCount;$('#count').textContent=n?n+' item'+(n===1?'':'s'):'No matching items. Try another category or search.';
 $('#reset').hidden=!!n;
}
fetch('/menu.json').then(r=>r.json()).then(data=>{
 for(const [category,,extras] of data) if(extras) extrasByCategory.set(category,extras);
 items=data.flatMap(([cat,list])=>list.map(x=>[...x,cat]));
 for(const cat of ['All','Coffee','Matcha','Schiacciata','Gelato','Gelato Drinks','Dolci','Bibite','Bundles']){
 let b=document.createElement('button');b.textContent=names[cat]||cat;b.dataset.cat=cat;b.onclick=()=>filter(cat);$('#filters').append(b)
 }
 $('#search').oninput=()=>filter(active);$('#reset').onclick=()=>{$('#search').value='';filter('All')};filter(document.body.dataset.category||'All')
 const featured={'#la-sognatrice':0,'#horchata-cold-brew':19,'#il-pesto':1,'#la-patria-matcha':21};
 if(Object.hasOwn(featured,location.hash)){
  openItem(featured[location.hash]);
  $('dialog').addEventListener('close',()=>history.replaceState(null,'',location.pathname),{once:true});
 }
}).catch(()=>{$('#count').innerHTML='Menu unavailable. <a href="/menu/">Reload menu</a>'})
