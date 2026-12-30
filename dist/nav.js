const $=s=>document.querySelector(s), motion=matchMedia('(prefers-reduced-motion:reduce)');
$('#burger').onclick=()=>$('#burger').setAttribute('aria-expanded',$('nav').classList.toggle('open'));
$('nav').onclick=()=>{$('nav').classList.remove('open');$('#burger').setAttribute('aria-expanded','false')};
;(()=>{
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('nav').classList.contains('open')){$('#burger').click();$('#burger').focus()}})
const form=$('#drop')
if(form)form.onsubmit=e=>{
 e.preventDefault()
 location.href='mailto:support@suenoscafe.com?subject=Sandwich%20Drop&body='+encodeURIComponent('My preference is '+form.elements.quantity.value+' × '+form.elements.sandwich.value+'.')
}
try{
 if(localStorage.getItem('suenos-notice'))return
 const el=document.createElement('div')
 el.className='prefs'
 el.innerHTML='No analytics cookies. <a href="/privacy/">Privacy</a><button aria-label="Dismiss notice">×</button>'
 el.querySelector('button').onclick=()=>{el.remove();try{localStorage.setItem('suenos-notice','seen')}catch{}}
 document.body.append(el)
}catch{}
})()
