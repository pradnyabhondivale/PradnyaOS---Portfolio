import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { SKILL_NODES, SKILL_EDGES } from '../../data/portfolio'

export default function BrainWindow() {
  const [hov, setHov] = useState(null)
  const [sel, setSel] = useState(null)
  const node = sel && SKILL_NODES.find(n => n.id === sel)

  return (
    <div style={{flex:1,display:'flex',flexDirection:'column',overflow:'hidden'}}>
      <div style={{padding:'8px 1.25rem',borderBottom:'1px solid rgba(255,255,255,.06)',flexShrink:0,display:'flex',gap:'1rem',alignItems:'center',flexWrap:'wrap'}}>
        <span style={{fontFamily:"'JetBrains Mono',monospace",fontSize:10,color:'rgba(255,255,255,.3)'}}>Click nodes · Connected skills glow</span>
        {[{c:'#60a5fa',l:'Languages'},{c:'#38bdf8',l:'Frontend'},{c:'#4ade80',l:'Backend'},{c:'#c084fc',l:'AI/Tools'}].map(c=>(
          <div key={c.l} style={{display:'flex',alignItems:'center',gap:5}}>
            <div style={{width:8,height:8,borderRadius:'50%',background:c.c}}/>
            <span style={{fontFamily:"'JetBrains Mono',monospace",fontSize:10,color:'rgba(255,255,255,.3)'}}>{c.l}</span>
          </div>
        ))}
      </div>
      <div style={{flex:1,position:'relative',overflow:'hidden'}}>
        <svg width="100%" height="100%" viewBox="0 0 680 560" style={{display:'block'}}>
          {SKILL_EDGES.map(([a,b],i)=>{
            const na=SKILL_NODES.find(n=>n.id===a), nb=SKILL_NODES.find(n=>n.id===b)
            if(!na||!nb) return null
            const active=hov===a||hov===b||sel===a||sel===b
            return <motion.line key={i} x1={na.x} y1={na.y} x2={nb.x} y2={nb.y}
              animate={{stroke:active?'rgba(255,255,255,.4)':'rgba(255,255,255,.07)',strokeWidth:active?1.8:.8}}
              transition={{duration:.2}}/>
          })}
          {SKILL_NODES.map(n=>{
            const active=hov===n.id||sel===n.id
            return (
              <g key={n.id} style={{cursor:'pointer'}}
                onMouseEnter={()=>setHov(n.id)} onMouseLeave={()=>setHov(null)}
                onClick={()=>setSel(sel===n.id?null:n.id)}>
                {active&&<circle cx={n.x} cy={n.y} r={n.r+10} fill={`${n.color}12`}/>}
                <motion.circle cx={n.x} cy={n.y}
                  animate={{r:active?n.r+2:n.r, fill:active?`${n.color}35`:`${n.color}18`, strokeWidth:active?2:1}}
                  stroke={n.color} transition={{duration:.2}}/>
                <motion.text x={n.x} y={n.y-2} textAnchor="middle" dominantBaseline="middle"
                  animate={{fill:active?n.color:'rgba(255,255,255,.7)',fontSize:active?12:10}}
                  style={{fontFamily:"'JetBrains Mono',monospace",fontWeight:active?700:400,transition:'all .2s'}}>
                  {n.name}
                </motion.text>
                <text x={n.x} y={n.y+12} textAnchor="middle" fill={n.color}
                  style={{fontFamily:"'JetBrains Mono',monospace",fontSize:9,opacity:.8}}>{n.level}%</text>
              </g>
            )
          })}
        </svg>
        <AnimatePresence>
          {node&&(
            <motion.div initial={{opacity:0,scale:.9}} animate={{opacity:1,scale:1}} exit={{opacity:0,scale:.9}}
              style={{position:'absolute',top:12,right:12,width:180,background:'rgba(10,10,15,.96)',border:`1px solid ${node.color}35`,borderRadius:10,padding:'14px',backdropFilter:'blur(20px)'}}>
              <div style={{fontFamily:"'JetBrains Mono',monospace",fontWeight:700,color:node.color,marginBottom:8,fontSize:14}}>{node.name}</div>
              <div className="sbar" style={{marginBottom:6}}>
                <motion.div className="sbar-fill" initial={{width:0}} animate={{width:`${node.level}%`}}
                  transition={{duration:1}} style={{background:node.color}}/>
              </div>
              <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:11,color:'rgba(255,255,255,.5)'}}>{node.level}% proficiency</div>
              <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:10,color:'rgba(255,255,255,.3)',marginTop:4,textTransform:'capitalize'}}>{node.cat}</div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
