import { motion } from 'framer-motion'
import { TIMELINE } from '../../data/portfolio'
export default function TimelineWindow() {
  return (
    <div style={{flex:1,overflowY:'auto',padding:'1.25rem'}}>
      <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:10,color:'rgba(255,255,255,.25)',letterSpacing:'.2em',marginBottom:'1.5rem'}}>
        // EVOLUTION TRACKER — LEVEL UP JOURNEY
      </div>
      <div style={{position:'relative'}}>
        <div style={{position:'absolute',left:'50%',top:0,bottom:0,width:1,background:'linear-gradient(180deg,#4ade80,#8b5cf6,transparent)',transform:'translateX(-50%)'}}/>
        <div style={{display:'flex',flexDirection:'column',gap:'1.5rem'}}>
          {TIMELINE.map((t,i)=>(
            <motion.div key={i} initial={{opacity:0,x:t.level%2===0?-20:20}} whileInView={{opacity:1,x:0}} viewport={{once:true}} transition={{delay:i*.1}}
              style={{display:'flex',justifyContent:t.level%2===0?'flex-start':'flex-end',position:'relative'}}>
              <div style={{position:'absolute',left:'50%',top:'50%',transform:'translate(-50%,-50%)',width:14,height:14,borderRadius:'50%',background:t.color,boxShadow:`0 0 14px ${t.color}70`,zIndex:2,border:'2px solid #0a0a0f'}}/>
              <div style={{width:'44%',background:'rgba(255,255,255,.03)',border:`1px solid ${t.color}22`,borderRadius:10,padding:'1rem',transition:'all .2s'}}
                onMouseEnter={e=>{e.currentTarget.style.borderColor=`${t.color}50`;e.currentTarget.style.transform='translateY(-2px)'}}
                onMouseLeave={e=>{e.currentTarget.style.borderColor=`${t.color}22`;e.currentTarget.style.transform='none'}}>
                <div style={{display:'flex',alignItems:'center',gap:8,marginBottom:6}}>
                  <span style={{fontSize:20}}>{t.icon}</span>
                  <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:10,color:t.color,padding:'1px 6px',background:`${t.color}15`,borderRadius:3}}>LEVEL {t.level}</div>
                </div>
                <div style={{fontFamily:"'JetBrains Mono',monospace",fontWeight:700,fontSize:12,color:'#fff',marginBottom:3}}>{t.title}</div>
                <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:10,color:t.color,marginBottom:4}}>{t.year}</div>
                <p style={{fontFamily:'Inter,sans-serif',fontSize:11.5,color:'rgba(221,226,238,.45)',lineHeight:1.5}}>{t.detail}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
