const welcome=$('.opening');
function openWelcome(){
 if(welcome.open)return;
 welcome.classList.remove('leaving');
 welcome.showModal();
}
function enterCafe(){
 if(welcome.classList.contains('leaving'))return;
 try{sessionStorage.setItem('suenosEntered','yes')}catch{}
 const finish=()=>{
  welcome.close();
  welcome.classList.remove('leaving');
  $('.brand').focus({preventScroll:true});
 };
 welcome.classList.add('leaving');
 if(motion.matches)finish();
 else setTimeout(finish,1150);
}
$('#enter').onclick=enterCafe;
welcome.oncancel=e=>{e.preventDefault();enterCafe()};
$('#replay').onclick=()=>{
 openWelcome();
 window.scrollTo({top:0,behavior:'instant'});
};
let entered=false;
try{entered=sessionStorage.getItem('suenosEntered')==='yes'}catch{}
if(location.hash==='#intro'||(!entered&&!location.hash))openWelcome();
const bound=x=>Math.max(0,Math.min(1,x));
function smooth(x){x=bound(x);return x*x*(3-2*x)}
const scenes=[...document.querySelectorAll('.roll')].map(el=>({
 section:el,shot:el.querySelector('.shot'),title:el.querySelector('.title'),room:el.querySelector('.room'),shadow:el.querySelector('.shadow')
}));
const reveals=[...document.querySelectorAll('.selection a,.feature>div:not(.cups),.feature>img,.cups img')];
const mug=$('#ceramic'),layers=[...document.querySelectorAll('.stack img')];
function render(){
 const h=innerHeight;
 $('header').classList.toggle('dark',scrollY>h*.8);
 for(const [i,{section,shot,title,room,shadow}] of scenes.entries()){
  const r=section.getBoundingClientRect();
  if(r.bottom<0||r.top>h)continue;
  const t=motion.matches?0:bound(-r.top/Math.max(1,r.height-shot.offsetHeight));
  const a=smooth(t/.45),b=smooth((t-.24)/.76);
  shot.style.setProperty('--fade',motion.matches?0:Math.max(.44*smooth((t-.78)/.22),.72*smooth(r.top/h)));
  title.style.opacity=1-a;title.style.translate='0 '+15*a+'vh';
  room.style.scale=1.02+.21*t;
  if(i===0){
   const turn=smooth((t-.09)/.79);
   mug.dataset.turn=turn;mug.dispatchEvent(new Event('turn'));
   $('.object').style.transform='translateY('+(-10*turn)+'svh) scale('+(1+.27*a+2.3*b**3)+')';
   $('.vapor').style.opacity=1-b*1.4;
   const look=smooth((turn-.17)/.55);
   const foam=$('.overhead');
   foam.style.opacity=look;
   foam.style.transform='translateY('+(-15*(1-look))+'%) scale(.59,'+(.12+.47*look)+')';
   if(!mug.parentElement.classList.contains('ready')){
    $('.backup').style.opacity=1-look;
    $('.stamp').style.opacity=.91*(1-look);
   }else $('.backup').style.removeProperty('opacity');
   shadow.style.opacity=1-a;
   $('.scroll').style.opacity=1-a;
  }else if(i===1){
   const lift=Math.sin(Math.PI*smooth(t/.91));
   for(const [n,l] of layers.entries()){
    l.style.transform='translateY('+(-lift*(3-n)*51)+'%) rotate('+lift*(n%2?3:-4)+'deg)';
   }
   $('.stack').style.transform='translateY('+21*lift+'%) scale('+(1+.13*b-.18*lift)+')';
  }else{
   $('.scoop').style.transform='translateY('+(-8*b)+'%) scale('+(1+.55*b)+') rotate('+(b*6)+'deg)';
  }
 }
 for(const [i,el] of reveals.entries()){
  const p=motion.matches?1:smooth((h-el.getBoundingClientRect().top+60-((i%4)*15))/(h*.42));
  el.style.opacity=.08+.92*p;el.style.transform='translateY('+(1-p)*60+'px) rotate('+((i%2?1:-1)*(1-p)*5)+'deg)';
 }
}
let raf;
function schedule(){if(!raf)raf=requestAnimationFrame(()=>{raf=0;render()})}
for(const e of ['scroll','resize','pageshow','load'])window.addEventListener(e,schedule,{passive:true});
motion.addEventListener('change',schedule);render();
