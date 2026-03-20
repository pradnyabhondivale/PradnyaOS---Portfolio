import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { PROJECTS } from '../../data/portfolio'

const FILTERS = ['All','Python','Flutter','Android','AI','Flask','Java']

export default function ProjectsWin() {
  const [sel,setSel]=useState(null)
  const [filter,setFilter]=useState('All')
  const shown = filter==='All' ? PROJECTS : PROJECTS.filter(p=>p.stack.some(s=>s.toLowerCase().includes(filter.toLowerCase())))

  if (sel) return (
    <motion.div key="detail" initial={{opacity:0,x:20}} animate={{opacity:1,x:0}} style={{flex:1,overflowY:'auto',padding:'16px',userSelect:'text'}}>
      <button onClick={()=>setSel(null)} data-h style={{fontFamily:"'JetBrains Mono',monospace",fontSize:11,color:'rgba(255,255,255,.4)',background:'transparent',border:'1px solid rgba(255,255,255,.1)',padding:'4px 12px',cursor:'pointer',borderRadius:5,marginBottom:'14px'}}>← Back</button>
      <div style={{display:'flex',alignItems:'flex-start',gap:'14px',marginBottom:'16px'}}>
        <span style={{fontSize:42}}>{sel.icon}</span>
        <div style={{flex:1}}>
          <div style={{display:'flex',alignItems:'center',gap:'10px',flexWrap:'wrap',marginBottom:4}}>
            <span style={{fontFamily:"'JetBrains Mono',monospace",fontWeight:700,fontSize:20,color:'#fff'}}>{sel.name}</span>
            <span style={{fontFamily:"'JetBrains Mono',monospace",fontSize:10,padding:'2px 8px',borderRadius:4,background:`${sel.color}18`,color:sel.color,border:`1px solid ${sel.color}30`}}>{sel.status}</span>
            <span style={{fontFamily:"'JetBrains Mono',monospace",fontSize:10,color:'rgba(255,255,255,.3)'}}>{sel.yr}</span>
          </div>
          <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:11,color:`${sel.color}80`}}>{sel.tag}</div>
        </div>
      </div>
      {[{l:'📋 Description',t:sel.desc},{l:'💬 The Story',t:sel.story},{l:'🎯 Impact',t:sel.impact}].map(s=>(
        <div key={s.l} style={{marginBottom:'14px',padding:'12px',background:'rgba(255,255,255,.025)',borderRadius:8,border:'1px solid rgba(255,255,255,.06)'}}>
          <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:10,color:'rgba(255,255,255,.3)',letterSpacing:'.12em',marginBottom:'6px'}}>{s.l}</div>
          <p style={{fontFamily:'Inter,sans-serif',fontSize:13,color:'rgba(221,226,238,.7)',lineHeight:1.7}}>{s.t}</p>
        </div>
      ))}
      <div style={{marginBottom:'14px'}}>
        <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:10,color:'rgba(255,255,255,.3)',letterSpacing:'.12em',marginBottom:'8px'}}>⚡ TECH STACK</div>
        <div style={{display:'flex',flexWrap:'wrap',gap:6}}>
          {sel.stack.map(t=><span key={t} style={{fontFamily:"'JetBrains Mono',monospace",fontSize:11,padding:'4px 10px',borderRadius:5,background:`${sel.color}10`,color:`${sel.color}cc`,border:`1px solid ${sel.color}22`}}>{t}</span>)}
        </div>
      </div>
      <a href={sel.repo} target="_blank" rel="noopener" data-h
        style={{display:'block',textAlign:'center',fontFamily:"'JetBrains Mono',monospace",fontWeight:700,fontSize:13,color:'#060609',padding:'12px',background:`linear-gradient(135deg,${sel.color},#60a5fa)`,borderRadius:8,textDecoration:'none'}}>
        🐙 View on GitHub →
      </a>
    </motion.div>
  )

  return (
    <div style={{flex:1,display:'flex',flexDirection:'column',overflow:'hidden'}}>
      <div style={{padding:'10px 14px',borderBottom:'1px solid rgba(255,255,255,.06)',display:'flex',gap:5,flexWrap:'wrap',flexShrink:0}}>
        {FILTERS.map(f=>(
          <button key={f} onClick={()=>setFilter(f)} data-h
            style={{fontFamily:"'JetBrains Mono',monospace",fontSize:10,padding:'3px 10px',borderRadius:5,cursor:'pointer',transition:'all .15s',background:filter===f?'#4ade80':'rgba(255,255,255,.04)',color:filter===f?'#060609':'rgba(255,255,255,.4)',border:filter===f?'none':'1px solid rgba(255,255,255,.08)',fontWeight:filter===f?700:400}}>
            {f}
          </button>
        ))}
        <span style={{marginLeft:'auto',fontFamily:"'JetBrains Mono',monospace",fontSize:10,color:'rgba(255,255,255,.25)',alignSelf:'center'}}>{shown.length} projects</span>
      </div>
      <div style={{flex:1,overflowY:'auto',padding:'14px'}}>
        <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(220px,1fr))',gap:'10px'}}>
          {shown.map((p,i)=>(
            <motion.div key={p.id} className="pcard" onClick={()=>setSel(p)} data-h
              initial={{opacity:0,y:14}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.05}}
              style={{borderLeftWidth:3,borderLeftStyle:'solid',borderLeftColor:p.color}}>
              <div style={{display:'flex',alignItems:'center',gap:'10px',marginBottom:'10px'}}>
                <span style={{fontSize:26}}>{p.icon}</span>
                <div>
                  <div style={{fontFamily:"'JetBrains Mono',monospace",fontWeight:700,fontSize:13,color:'#fff'}}>{p.name}</div>
                  <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:10,color:p.color,marginTop:1}}>{p.tag}</div>
                </div>
              </div>
              <p style={{fontFamily:'Inter,sans-serif',fontSize:12,color:'rgba(221,226,238,.5)',lineHeight:1.6,marginBottom:'10px'}}>{p.desc.slice(0,90)}...</p>
              <div style={{display:'flex',flexWrap:'wrap',gap:4}}>
                {p.stack.slice(0,3).map(t=><span key={t} style={{fontFamily:"'JetBrains Mono',monospace",fontSize:10,padding:'1px 6px',borderRadius:3,background:`${p.color}0e`,color:`${p.color}99`,border:`1px solid ${p.color}1a`}}>{t}</span>)}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
