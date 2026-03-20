import { motion } from 'framer-motion'
import { ME, STATS, APPS } from '../../data/portfolio'

export default function HomeWindow({ onOpen }) {
  const PRIORITY = ['about','projects','skills','timeline','awards','creative']
  const quickApps = PRIORITY.map(id => APPS.find(a => a.id === id)).filter(Boolean)

  return (
    <div style={{ flex:1, overflowY:'auto', padding:'1.25rem' }}>

      {/* Profile card */}
      <div style={{ marginBottom:'1.5rem' }}>
        <div style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:10, color:'rgba(255,255,255,.25)', letterSpacing:'.2em', marginBottom:8 }}>
          // PRADNYAOS — DASHBOARD
        </div>
        <div style={{ display:'flex', alignItems:'center', gap:14, padding:'1rem', background:'linear-gradient(135deg,rgba(74,222,128,.06),rgba(96,165,250,.04))', border:'1px solid rgba(74,222,128,.15)', borderRadius:10 }}>
          <div className="float-a" style={{ fontSize:42, flexShrink:0 }}>🤖</div>
          <div style={{ flex:1, minWidth:0 }}>
            <div style={{ fontFamily:"'JetBrains Mono',monospace", fontWeight:700, fontSize:15, color:'#fff' }}>Pradnya Bhondivale</div>
            <div style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:11, color:'rgba(74,222,128,.7)', marginTop:3 }}>
              B.Tech CSE · VJTI Mumbai · Diploma Topper 97.06% 🏆
            </div>
            <div style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:10, color:'rgba(255,255,255,.3)', marginTop:2 }}>
              ● open to internships
            </div>
          </div>
          {/* CTA buttons */}
          <div style={{ display:'flex', flexDirection:'column', gap:6, flexShrink:0 }}>
            <button onClick={() => onOpen('resume')} data-h
              style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:11, padding:'6px 14px', background:'rgba(244,114,182,.12)', border:'1px solid rgba(244,114,182,.3)', color:'#f472b6', borderRadius:6, cursor:'pointer', transition:'all .2s' }}
              onMouseEnter={e => { e.currentTarget.style.background = 'rgba(244,114,182,.22)' }}
              onMouseLeave={e => { e.currentTarget.style.background = 'rgba(244,114,182,.12)' }}>
              📄 View Resume
            </button>
            <button onClick={() => onOpen('contact')} data-h
              style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:11, padding:'6px 14px', background:'linear-gradient(135deg,#4ade80,#60a5fa)', border:'none', color:'#0a0a0f', fontWeight:700, borderRadius:6, cursor:'pointer', whiteSpace:'nowrap' }}>
              Hire Me →
            </button>
          </div>
        </div>
      </div>

      {/* Live Stats */}
      <div style={{ marginBottom:'1.5rem' }}>
        <div style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:10, color:'rgba(255,255,255,.25)', letterSpacing:'.2em', marginBottom:10 }}>
          // LIVE STATS
        </div>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:8 }}>
          {STATS.map((s, i) => (
            <motion.div key={s.label} initial={{ opacity:0, y:10 }} animate={{ opacity:1, y:0 }} transition={{ delay: i * 0.05 }}
              style={{ background:'rgba(255,255,255,.03)', border:'1px solid rgba(255,255,255,.07)', borderRadius:8, padding:'12px', textAlign:'center', position:'relative', overflow:'hidden' }}>
              <div style={{ position:'absolute', top:0, left:0, right:0, height:2, background:s.color, opacity:.5 }} />
              <div style={{ fontSize:20, marginBottom:4 }}>{s.icon}</div>
              <div style={{ fontFamily:"'JetBrains Mono',monospace", fontWeight:700, fontSize:18, color:s.color }}>{s.value}</div>
              <div style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:9, color:'rgba(255,255,255,.3)', marginTop:2, letterSpacing:'.05em' }}>{s.label}</div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Quick Launch */}
      <div style={{ marginBottom:'1.5rem' }}>
        <div style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:10, color:'rgba(255,255,255,.25)', letterSpacing:'.2em', marginBottom:10 }}>
          // QUICK LAUNCH
        </div>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(100px,1fr))', gap:8 }}>
          {quickApps.map(app => (
            <motion.button key={app.id} onClick={() => onOpen(app.id)} data-h
              whileHover={{ scale:1.03, y:-2 }} whileTap={{ scale:.97 }}
              style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:6, padding:'14px 8px', background:`${app.color}08`, border:`1px solid ${app.color}20`, borderRadius:10, cursor:'pointer', transition:'all .2s' }}>
              <span style={{ fontSize:22 }}>{app.icon}</span>
              <span style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:10, color:app.color, fontWeight:600 }}>{app.label}</span>
              <span style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:9, color:'rgba(255,255,255,.25)' }}>{app.desc}</span>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Bottom CTAs */}
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:8 }}>
        {[
          { icon:'💼', label:'Hire Me',  sub:'Open to internships', color:'#4ade80', action:() => onOpen('contact') },
          { icon:'📄', label:'Resume',   sub:'View my CV',          color:'#f472b6', action:() => onOpen('resume') },
          { icon:'📡', label:'Contact',  sub:'Get in touch',        color:'#34d399', action:() => onOpen('contact') },
        ].map(c => (
          <button key={c.label} onClick={c.action} data-h
            style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:4, padding:'12px 8px', background:`${c.color}08`, border:`1px solid ${c.color}25`, borderRadius:8, cursor:'pointer', transition:'all .2s' }}
            onMouseEnter={e => e.currentTarget.style.background = `${c.color}15`}
            onMouseLeave={e => e.currentTarget.style.background = `${c.color}08`}>
            <span style={{ fontSize:20 }}>{c.icon}</span>
            <span style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:11, fontWeight:700, color:c.color }}>{c.label}</span>
            <span style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:9, color:'rgba(255,255,255,.3)' }}>{c.sub}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
