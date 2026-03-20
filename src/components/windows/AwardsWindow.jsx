import { motion } from 'framer-motion'
import { ACHIEVEMENTS } from '../../data/portfolio'
export default function AwardsWindow() {
  return (
    <div style={{flex:1,overflowY:'auto',padding:'1.25rem'}}>
      <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:10,color:'rgba(255,255,255,.25)',letterSpacing:'.2em',marginBottom:'1rem'}}>// ACHIEVEMENT VAULT — ALL UNLOCKED</div>
      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(180px,1fr))',gap:10}}>
        {ACHIEVEMENTS.map((a,i)=>(
          <motion.div key={i} className="badge-card" initial={{opacity:0,y:12}} whileInView={{opacity:1,y:0}} viewport={{once:true}}
            transition={{delay:i*.06}} style={{'--accent':a.color,borderColor:`${a.color}20`}}>
            <div style={{position:'absolute',top:0,left:0,right:0,height:2,background:a.color,opacity:.6}}/>
            <div style={{fontSize:30,marginBottom:8}}>{a.icon}</div>
            <div style={{fontFamily:"'JetBrains Mono',monospace",fontWeight:700,fontSize:12,color:'#fff',marginBottom:4}}>{a.title}</div>
            <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:10,color:a.color,marginBottom:4}}>{a.org} · {a.year}</div>
            <p style={{fontFamily:'Inter,sans-serif',fontSize:11,color:'rgba(221,226,238,.4)',lineHeight:1.5}}>{a.detail}</p>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
