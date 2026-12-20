const banner=$('.page-banner'),scenery=$('.scenery'),vip=$('.vip'),cup=$('.takeaway'),ceramic=$('#ceramic');
const clamp=t=>Math.min(1,Math.max(0,t));
let x=0,y=0,tx=0,ty=0,p=0,frame=0;
function updateScene(){
 frame=0;
 const rect=banner.getBoundingClientRect(),goal=motion.matches?0:clamp(-rect.top/rect.height);
 $('header').classList.toggle('dark',scrollY>50);
 x+=.085*(tx-x);y+=.085*(ty-y);p+=.14*(goal-p);
 if(motion.matches){x=0;y=0;p=0}
 const live=rect.bottom>0;
 if(live){
  scenery.style.transform='translate3d('+(-x*1.2)+'%,'+(p*9-y*1.1)+'%,0) scale('+(1.045+p*.18)+') rotateY('+x*1.6+'deg)';
  $('.lead').style.translate='0 '+(-p*45)+'px';
  if(vip){
   vip.style.transform='translate3d('+x*15+'px,'+(-p*60+y*10)+'px,0) rotateY('+(-16+x*20+48*p)+'deg) rotateX('+(8-y*15+10*p)+'deg)';
   vip.style.setProperty('--sheen',55+24*x-50*p+'%');
   cup.style.transform='translate3d('+(-x*15)+'px,'+(y*10-110*p)+'px,30px) rotateZ('+(p*19-x*4)+'deg)';
  }
  if(ceramic){
   ceramic.dataset.turn=clamp(p*.84+.03*y);
   ceramic.dispatchEvent(new Event('turn'));
   $('.object').style.transform='translate3d('+(-x*12)+'px,'+(-p*60-y*8)+'px,0) scale('+(1+p*.27)+')';
   $('.vapor').style.opacity=1-p;
  }
 }
 if(live&&!motion.matches&&Math.abs(goal-p)+Math.abs(tx-x)+Math.abs(ty-y)>.001)queueScene()
}
function queueScene(){if(!frame)frame=requestAnimationFrame(updateScene)}
banner.addEventListener('pointermove',e=>{
 if(motion.matches||e.pointerType!=='mouse')return;
 tx=2*e.clientX/innerWidth-1;ty=2*e.clientY/innerHeight-1;queueScene()
});
banner.onpointerleave=()=>{tx=ty=0;queueScene()};
for(const name of ['scroll','pageshow','resize'])window.addEventListener(name,queueScene,{passive:true});
motion.addEventListener('change',queueScene);updateScene();
if(!motion.matches){
 for(let i=0;i<23;i++){
  const particle=document.createElement('i');
  particle.style.cssText='left:'+((i*43)%100)+'%;top:'+((i*71)%100)+'%;animation-delay:-'+(i*.83)+'s';
  $('.dust').append(particle)
 }
 const reveal=new IntersectionObserver(entries=>{
  for(const e of entries)if(e.isIntersecting){
   reveal.unobserve(e.target);
   if(!motion.matches)e.target.animate([{opacity:0,transform:'perspective(1000px) translate3d(0,45px,-44px) rotateX(10deg)'},{opacity:1,transform:'none'}],{duration:780,easing:'cubic-bezier(.16,.65,.22,1)'})
  }
 },{rootMargin:'0px 0px 45px'});
 document.querySelectorAll('.family>*,.pairing>*,.plans article,#estimate .split>*,#menu .menuhead').forEach(el=>reveal.observe(el));
 if($('#items')){
  const observeItems=()=>[...$('#items').children].forEach(el=>reveal.observe(el));
  new MutationObserver(observeItems).observe($('#items'),{childList:true});observeItems();
 }
}
const planner=$('#event');
if(planner){
 function update(){
  const meal=planner.querySelector('input[type=radio]:checked'),n=$('#guests').valueAsNumber;
  const sum=n*Number(meal.value),delivery=$('#deliver').checked;
  const error=!$('#guests').validity.valid?'Enter a whole number of guests, at least one.':meal.value==='15'&&n<10?'Platters require at least 10 guests.':sum<150?'Add guests to meet the $150 minimum.':'';
  const fee=delivery&&sum<250?20:0;
  $('#total').textContent=error?'—':'$'+(sum+fee).toLocaleString('en-US');
  $('#explain').textContent=error||(delivery?'$'+sum+' for lunch + $'+fee+' delivery.':'Pickup at the café.');
  const email=$('#email');
  email.style.display=error?'none':'flex';
  email.href='mailto:support@suenoscafe.com?subject=Catering%20inquiry&body='+encodeURIComponent(['Hello Sueños Café,','Could you confirm availability and pricing for my event?',meal.parentElement.querySelector('strong').textContent+' for '+n+' guests',delivery?'Delivery':'Pickup','Estimated total before tax: $'+(sum+fee),'Date and time: ','Location: ','Name and phone: ','Dietary needs and coffee requests: '].join('\n'));
 }
 planner.onsubmit=e=>e.preventDefault();
 document.addEventListener('input',update);
 update();
}
