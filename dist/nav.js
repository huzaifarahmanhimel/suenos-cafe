const $=s=>document.querySelector(s), motion=matchMedia('(prefers-reduced-motion:reduce)');
$('#burger').onclick=()=>$('#burger').setAttribute('aria-expanded',$('nav').classList.toggle('open'));
$('nav').onclick=()=>{$('nav').classList.remove('open');$('#burger').setAttribute('aria-expanded','false')};
