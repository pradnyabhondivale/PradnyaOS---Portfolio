import { useEffect, useRef } from 'react'
export default function Cursor() {
  const dot=useRef(null),ring=useRef(null),pos=useRef({x:0,y:0}),rp=useRef({x:0,y:0}),raf=useRef(null)
  useEffect(()=>{
    const m=e=>{
      pos.current={x:e.clientX,y:e.clientY}
      if(dot.current){dot.current.style.left=e.clientX+'px';dot.current.style.top=e.clientY+'px'}
      const el=document.elementFromPoint(e.clientX,e.clientY)
      ring.current?.classList.toggle('on',!!el?.closest('button,a,[data-h],input,textarea,select'))
    }
    const t=()=>{
      rp.current.x+=(pos.current.x-rp.current.x)*.1
      rp.current.y+=(pos.current.y-rp.current.y)*.1
      if(ring.current){ring.current.style.left=rp.current.x+'px';ring.current.style.top=rp.current.y+'px'}
      raf.current=requestAnimationFrame(t)
    }
    window.addEventListener('mousemove',m,{passive:true})
    raf.current=requestAnimationFrame(t)
    return()=>{window.removeEventListener('mousemove',m);cancelAnimationFrame(raf.current)}
  },[])
  return(<><div ref={dot} className="cur-dot"/><div ref={ring} className="cur-ring"/></>)
}
