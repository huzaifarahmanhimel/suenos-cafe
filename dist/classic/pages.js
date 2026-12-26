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
