const art=$('.picture');
if(!motion.matches){
 art.onpointermove=e=>{
  if(e.pointerType!=='mouse')return;
  const r=art.getBoundingClientRect();
  [...art.children].forEach((el,i)=>{
   const d=8*(i+1);
   el.style.translate=(.5-(e.clientX-r.left)/r.width)*d+'px '+(.5-(e.clientY-r.top)/r.height)*d+'px';
  });
 };
 art.onpointerleave=()=>[...art.children].forEach(el=>el.style.translate='0px 0px');
 const observer=new IntersectionObserver(entries=>entries.forEach(e=>{
  if(e.isIntersecting){e.target.classList.add('arrive');observer.unobserve(e.target)}
 }));
 document.querySelectorAll('.wrap,article').forEach(el=>observer.observe(el));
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
