import { motion } from 'framer-motion'
import { ACHIEVEMENTS } from '../../data/portfolio'
export default function VaultWin() {
  return (
    <div style={{flex:1,overflowY:'auto',padding:'14px'}}>
      <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:10,color:'rgba(255,255,255,.22)',letterSpacing:'.2em',marginBottom:'1rem'}}>// ACHIEVEMENT VAULT — ALL UNLOCKED</div>
      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(200px,1fr))',gap:10}}>
        {ACHIEVEMENTS.map((a,i)=>(
          <motion.div key={i} className="badge" initial={{opacity:0,y:12,rotate:-1}} whileInView={{opacity:1,y:0,rotate:0}}
            viewport={{once:true}} transition={{delay:i*.07,type:'spring',stiffness:180}}
            whileHover={{y:-5,rotate:.5}} style={{'--bc':a.color,borderColor:`${a.color}18`}}>
            <div style={{fontSize:34,marginBottom:'8px'}}>{a.icon}</div>
            <div style={{fontFamily:"'JetBrains Mono',monospace",fontWeight:700,fontSize:12,color:'#fff',marginBottom:3}}>{a.title}</div>
            <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:10,color:a.color,marginBottom:4}}>{a.org} · {a.yr}</div>
            <div style={{fontFamily:'Inter,sans-serif',fontSize:11,color:'rgba(221,226,238,.38)',lineHeight:1.5}}>{a.detail}</div>
          </motion.div>
        ))}
      </div>
      {/* Stats row */}
      <div style={{marginTop:'1.25rem',display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:'10px'}}>
        {[{n:'6',l:'Achievements'},{ n:'3',l:'Committees'},{ n:'97%',l:'Diploma Score'}].map(s=>(
          <div key={s.l} style={{textAlign:'center',padding:'12px',background:'rgba(255,255,255,.02)',border:'1px solid rgba(255,255,255,.06)',borderRadius:8}}>
            <div style={{fontFamily:"'JetBrains Mono',monospace",fontWeight:700,fontSize:22,color:'#fbbf24'}}>{s.n}</div>
            <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:10,color:'rgba(255,255,255,.3)',marginTop:3}}>{s.l}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
