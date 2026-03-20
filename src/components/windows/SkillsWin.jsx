import { useRef, useEffect, useState } from 'react'
import { SKILL_NODES } from '../../data/portfolio'

const CATS={
  Languages:   {ids:['cpp','py','java','js'],color:'#60a5fa'},
  Frontend:    {ids:['flutter','html','xml'],color:'#f472b6'},
  Backend:     {ids:['flask','sql','android','git'],color:'#4ade80'},
  'AI & Tools':{ids:['cv','tf','vsc'],color:'#c084fc'},
}

function Bar({n,color}) {
  const ref=useRef(null);const[go,setGo]=useState(false)
  useEffect(()=>{
    const o=new IntersectionObserver(([e])=>{if(e.isIntersecting)setGo(true)},{threshold:.5})
    if(ref.current)o.observe(ref.current);return()=>o.disconnect()
  },[])
  return (
    <div ref={ref} style={{marginBottom:12}}>
      <div style={{display:'flex',justifyContent:'space-between',marginBottom:5}}>
        <span style={{fontFamily:"'JetBrains Mono',monospace",fontSize:12,color:'rgba(221,226,238,.78)'}}>{n.name}</span>
        <span style={{fontFamily:"'JetBrains Mono',monospace",fontSize:11,color}}>{n.level}%</span>
      </div>
      <div className="sbar">
        <div className="sbar-fill" style={{background:`linear-gradient(90deg,${color}99,${color})`,width:go?`${n.level}%`:0}}/>
      </div>
    </div>
  )
}

export default function SkillsWin() {
  return (
    <div style={{flex:1,overflowY:'auto',padding:'14px'}}>
      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(230px,1fr))',gap:'10px'}}>
        {Object.entries(CATS).map(([cat,{ids,color}])=>{
          const items=ids.map(id=>SKILL_NODES.find(n=>n.id===id)).filter(Boolean)
          return (
            <div key={cat} style={{background:'rgba(255,255,255,.025)',border:'1px solid rgba(255,255,255,.07)',borderRadius:10,padding:'14px',borderTopColor:color,borderTopWidth:2}}>
              <div style={{display:'flex',alignItems:'center',gap:8,marginBottom:14}}>
                <span style={{fontFamily:"'JetBrains Mono',monospace",fontWeight:700,fontSize:12,color:'#fff'}}>{cat}</span>
                <div style={{flex:1,height:1,background:`linear-gradient(90deg,${color}30,transparent)`}}/>
              </div>
              {items.map(n=><Bar key={n.id} n={n} color={color}/>)}
            </div>
          )
        })}
      </div>
    </div>
  )
}
