if(location.hash==='#menu')location.replace('/classic/menu/');
for(let i=0;i<24;i++){
 $('#rays').innerHTML+='<path d="M0 -24V-'+(i%2?32:38)+'" transform="rotate('+15*i+')"/>';
 }
$('#tape').innerHTML='<span>'+['Coffee','Matcha','Schiacciata','Gelato','Dolci','Bibite'].map(x=>x+'<b>✳</b>').join('').repeat(4)+'</span>';

const scene=$('.scene');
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
scene.onpointermove=e=>{
 if(motion.matches||e.pointerType==='touch')return;
 const r=scene.getBoundingClientRect();
 scene.style.setProperty('--x',(e.clientX/r.width-.5)*30+'px');
 scene.style.setProperty('--y',((e.clientY-r.y)/r.height-.5)*23+'px');
}
scene.onpointerleave=()=>{scene.style.setProperty('--x','0px');scene.style.setProperty('--y','0px')};

// Pin one composition. The same cup stays in front of both scenes.
const track=$('.journey'), green=$('.c2'), blend=$('.blend');
const exits=[['.c0',-18,-55],['.c1',-28,-95],['.c3',26,-80],['.intro',-7,-48],['.place',3,-35],['.b1',-10,-25],['.b2',-12,-37],['.b3',8,-27],['.b4',11,-16]].map(([q,x,y])=>[$(q),x,y]);
const ease=t=>{t=Math.max(0,Math.min(t,1));return t*t*(3-2*t)};
let target=0,progress=0,frame=0,last=0,run=1;
function paint(t){
 const a=ease(t/.92), reveal=ease((t-.36)/.61), exit=ease(t/.69);
 green.style.setProperty('--travel',a);
 for(const [el,x,y] of exits){
  el.style.translate=x*exit+'vw '+y*exit+'svh';
  el.style.opacity=1-ease((t-.08)/.48);
  el.style.visibility=t>=.57?'hidden':'visible';
 }
 blend.style.opacity=reveal;
 blend.inert=reveal<.45;
 blend.style.visibility=reveal>0?'visible':'hidden';
 blend.style.transform='translateY('+(1-reveal)*34+'%)';
 scene.style.setProperty('--warm',reveal);
}
function tick(now){
 const dt=Math.max(1,Math.min(60,now-last));last=now;
 progress+=(target-progress)*(1-Math.exp(-dt/65));
 if(Math.abs(target-progress)<.0003)progress=target;
 paint(progress);
 frame=progress===target?0:requestAnimationFrame(tick);
}
function sync(immediate=false){
 if(motion.matches)return;
 const y=-track.getBoundingClientRect().top;
 target=Math.max(0,Math.min(1,y/run));
 if(immediate||y>run+innerHeight||y<0){progress=target;paint(progress)}
 if(!frame&&target!==progress){last=performance.now();frame=requestAnimationFrame(tick)}
}
function measure(){
 cancelAnimationFrame(frame);frame=0;
 run=Math.max(1,track.offsetHeight-$('.top').offsetHeight);
 if(motion.matches){paint(0);return}
 sync(true)
}
window.addEventListener('scroll',()=>sync(),{passive:true});
window.addEventListener('resize',measure);
window.addEventListener('pageshow',measure);
motion.addEventListener('change',measure);measure();

// Tie the three entrances to viewport position so scrolling back retraces them.
const signatures=[...document.querySelectorAll('.signature')];
let scheduled=false;
function renderSignatures(){
 scheduled=false;
 const h=innerHeight,stacked=innerWidth<=740;
 const positions=signatures.map(el=>el.getBoundingClientRect().top);
 signatures.forEach((el,i)=>{
  const delay=stacked?0:i*.058;
  const shown=motion.matches?1:ease((1-positions[i]/h-delay)/.43);
  el.style.setProperty('--rest',1-shown);
  el.style.opacity=.12+.88*shown;
 });
}
function scheduleSignatures(){
 if(!scheduled){scheduled=true;requestAnimationFrame(renderSignatures)}
}
for(const event of ['scroll','resize','pageshow','load'])window.addEventListener(event,scheduleSignatures,{passive:true});
motion.addEventListener('change',scheduleSignatures);
renderSignatures();
