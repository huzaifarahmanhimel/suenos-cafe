(() => {
 const buttons = [...document.querySelectorAll('.billing button')]
 const plans = [...document.querySelectorAll('.plans article')].map(card => {
  const link = card.querySelector('a')
  const rate = card.querySelector('.rate')
  return {link, rate, panel:card.querySelector(".join-terms"), name: card.querySelector('h3').textContent, checkout:link.href,
   saving:card.querySelector('.saving'), month:+rate.dataset.month, year:+rate.dataset.year}
 })
 const dollars = amount => '$'+amount.toLocaleString('en-US')
 function billing(yearly){
  buttons.forEach((b,i)=>b.setAttribute('aria-pressed', String(Boolean(i)===yearly)))
  for (const {link,rate,panel,name,checkout,saving,month,year} of plans){
   rate.innerHTML='<span>'+dollars(yearly?year:month)+'</span> / '+(yearly?'year':'month')
   saving.textContent=yearly?'Save '+dollars(month*12-year)+' a year':'Yearly option · '+dollars(year)
   panel.querySelector('.join-price').textContent=dollars(yearly?year:month)+(yearly?' a year':' a month')
   panel.querySelector('strong').textContent=yearly?'You will be charged when you join,':'You will be charged today,'
   link.href=yearly?'https://suenoscafe.com/club/#reserve':checkout
   link.textContent=yearly?'Ask about '+name:'Join '+name
  }
  $('#terms').textContent=yearly?'Pay once for 12 months at the price of 10. Request yearly billing through the café’s membership form.':'Monthly plans renew automatically. Review the terms at checkout.'
 }
 buttons.forEach((button,i)=>button.onclick=()=>billing(i===1))
 if(buttons.length) billing(false)

 const form=$('#event')
 if(!form)return
 function update(){
  const meal=form.querySelector('input:checked')
  const quantity=$('#guests'), n=quantity.valueAsNumber
  const platter=meal.value==='15', name=meal.parentElement.querySelector('strong').textContent
  const sum=n*Number(meal.value), delivery=$('#deliver').checked
  const coffee=$('#brew'), email=$('#email')
  $('label[for=guests]').textContent=platter?'Number of guests':'Number of boxes'
  const error=!quantity.validity.valid?'Enter a positive whole number.':platter&&n<10?'Platters require at least 10 guests.':sum<150?'Choose at least '+Math.ceil(150/Number(meal.value))+' boxes to meet the $150 minimum.':''
  const fee=delivery&&sum<250?20:0
  const detail=n+' × '+dollars(+meal.value)+' = '+dollars(sum)+(delivery?' + '+dollars(fee)+' delivery':' · Café pickup')
  $('#total').textContent=error?'—':dollars(sum+fee)
  $('#explain').textContent=error||detail
  email.style.display=error?'none':'flex'
  if(error){email.removeAttribute('href');return}
  email.href='mailto:support@suenoscafe.com?subject=Catering%20inquiry&body='+encodeURIComponent([
   'Hello Sueños Café,','Could you confirm availability and pricing for my event?',
   name+' · '+n+(platter?' guests':' boxes'),detail,
   'Estimate before tax and coffee '+dollars(sum+fee),
   coffee.selectedIndex?'Please quote '+coffee.value+' separately.':'No coffee requested.',
   'Date and time: ','Location: ','Name and phone: ','Dietary needs: '].join('\n'))
 }
 form.onsubmit=e=>e.preventDefault()
 document.addEventListener('input',update)
 window.addEventListener('pageshow',update)
 update()
})()
