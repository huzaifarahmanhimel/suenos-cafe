(() => {
  const track = document.querySelector('#valley')
  const stage = track.querySelector('.valley-stage')
  const finish = track.querySelector('.valley-finish')
  const copy = track.querySelector('.valley-copy')
  const place = track.querySelector('.valley-place')
  const header = document.querySelector('header')
  const reduce = matchMedia('(prefers-reduced-motion: reduce)')
  const ease = n => {
    const x = Math.max(0, Math.min(1,n))
    return x*x*(3-2*x)
  }
  let items, w, h, frame, x=0, y=0, tx=0, ty=0
  function measure() {
    w = stage.clientWidth
    h = stage.clientHeight
    items = [...track.querySelectorAll('.float-item')].map(el => ({
      el, dx:w/2-el.offsetLeft, dy:h/2-el.offsetTop,
      angle:parseFloat(getComputedStyle(el).getPropertyValue('--r')),
      height:el.offsetWidth*760/448
    }))
    queue()
  }
  function paint() {
    frame = 0
    const rect = track.getBoundingClientRect()
    const p = reduce.matches ? 0 : -rect.top/Math.max(1,rect.height-h)
    header.classList.toggle('sunlit',rect.top<45 && rect.bottom>55 && p<.49)
    if(rect.bottom<0 || rect.top>innerHeight) return
    const enter = reduce.matches ? 0 : ease(rect.top/h)
    const focus = ease((p-.14)/.71)
    const leave = ease((p-.11)/.45)
    const reveal = ease((p-.52)/.36)
    const fade = ease((p-.12)/.23)
    stage.style.setProperty('--dark',ease((p-.28)/.42))
    copy.style.opacity = place.style.opacity = 1-fade
    copy.style.transform = 'translateY('+fade*32+'px)'
    copy.inert = fade>.7
    finish.style.opacity = reveal
    finish.inert = reveal<.7
    x += (tx-x)*.12
    y += (ty-y)*.12
    items.forEach(({el,dx,dy,angle,height},i) => {
      const hero = i===2
      const depth = reduce.matches ? 0 : (1-focus)*(i>3?32:14)
      const offset = hero ? focus : -leave*.85
      const target = w<=780 && h>500 ? Math.min(h*.36,w*.65) : Math.min(h*.54,w*.42)
      const scale = hero ? 1+(target/height-1)*focus : 1+leave*.25
      const spin = hero ? angle*(1-focus) : angle*(1+leave*2)
      const tilt = hero ? Math.sin(focus*Math.PI)*19 : 0
      el.style.opacity = hero ? 1 : 1-leave
      el.style.transform = 'translate3d('+(dx*(offset-enter*.23)+x*depth)+'px,'+(dy*offset+enter*h*(i%3)*.085+y*depth)+'px,0) rotateZ('+spin+'deg) rotateY('+tilt+'deg) scale('+scale+')'
    })
    if(Math.abs(tx-x)+Math.abs(ty-y)>.002) queue()
  }
  function queue(){ if(!frame) frame=requestAnimationFrame(paint) }
  stage.addEventListener('pointermove',e=>{
    if(e.pointerType!=='mouse'||reduce.matches) return
    tx=e.clientX/w-.5
    ty=e.clientY/h-.5
    queue()
  })
  stage.addEventListener('pointerleave',()=>{tx=ty=0;queue()})
  addEventListener('scroll',queue,{passive:true})
  addEventListener('resize',measure)
  reduce.addEventListener('change',measure)
  new ResizeObserver(measure).observe(stage)
  measure()
})()
