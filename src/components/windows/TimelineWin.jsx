import { motion } from 'framer-motion'
import { TIMELINE } from '../../data/portfolio'
export default function TimelineWin() {
  return (
    <div style={{flex:1,overflowY:'auto',padding:'14px 16px'}}>
      <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:10,color:'rgba(255,255,255,.22)',letterSpacing:'.2em',marginBottom:'1.5rem'}}>// TIME TRAVEL — PRADNYA'S JOURNEY</div>
      <div style={{position:'relative'}}>
        <div style={{position:'absolute',left:'50%',top:0,bottom:0,width:1,background:'linear-gradient(180deg,#4ade80,#8b5cf6,rgba(139,92,246,0))',transform:'translateX(-50%)'}}/>
        <div style={{display:'flex',flexDirection:'column',gap:'1.25rem'}}>
          {TIMELINE.map((t,i)=>(
            <motion.div key={i} initial={{opacity:0,x:t.side==='left'?-18:18}} whileInView={{opacity:1,x:0}} viewport={{once:true}} transition={{delay:i*.09,type:'spring',stiffness:180}}
              style={{display:'flex',justifyContent:t.side==='right'?'flex-end':'flex-start',position:'relative',paddingLeft:t.side==='left'?0:'50%',paddingRight:t.side==='right'?0:'50%',gap:'1rem'}}>
              {/* Center dot */}
              <div style={{position:'absolute',left:'50%',top:'50%',transform:'translate(-50%,-50%)',width:14,height:14,borderRadius:'50%',background:t.color,boxShadow:`0 0 14px ${t.color}80`,zIndex:2,border:'2px solid #060609'}}/>
              <div className="tcard" style={{width:'calc(100% - 20px)',borderLeftColor:t.color,borderLeftWidth:2,borderLeftStyle:'solid'}}>
                <div style={{display:'flex',alignItems:'flex-start',gap:8,marginBottom:4}}>
                  <span style={{fontSize:20}}>{t.icon}</span>
                  <div style={{flex:1}}>
                    <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:12,fontWeight:700,color:'#fff'}}>{t.title}</div>
                    <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:10,color:t.color,marginTop:2}}>{t.yr}</div>
                  </div>
                </div>
                <p style={{fontFamily:'Inter,sans-serif',fontSize:12,color:'rgba(221,226,238,.5)',lineHeight:1.55}}>{t.detail}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
