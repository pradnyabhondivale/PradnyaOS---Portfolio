import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { PROJECTS } from '../../data/portfolio'

const CATS  = ['All', 'AI', 'Web', 'Android']
const SORTS = ['Latest', 'Complexity']

function Detail({ p, onBack }) {
  return (
    <motion.div key="detail" initial={{ opacity:0, x:20 }} animate={{ opacity:1, x:0 }} exit={{ opacity:0, x:-20 }}
      style={{ flex:1, overflowY:'auto', padding:'1.25rem' }}>
      <button onClick={onBack} data-h
        style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:11, color:'rgba(255,255,255,.4)', background:'transparent', border:'1px solid rgba(255,255,255,.08)', padding:'4px 10px', cursor:'pointer', borderRadius:4, marginBottom:'1rem' }}>
        ← Back
      </button>

      {/* Header */}
      <div style={{ display:'flex', alignItems:'flex-start', gap:12, marginBottom:16 }}>
        <span style={{ fontSize:38 }}>{p.emoji}</span>
        <div style={{ flex:1 }}>
          <div style={{ display:'flex', alignItems:'center', gap:8, flexWrap:'wrap' }}>
            <span style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:18, fontWeight:700, color:'#fff' }}>{p.name}</span>
            <span style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:10, padding:'2px 7px', borderRadius:3, background:`${p.color}20`, color:p.color, border:`1px solid ${p.color}35` }}>{p.status}</span>
            <span style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:10, color:'rgba(255,255,255,.3)', padding:'2px 7px', border:'1px solid rgba(255,255,255,.1)', borderRadius:3 }}>{'★'.repeat(p.complexity)}</span>
          </div>
          <div style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:11, color:p.color, marginTop:3 }}>{p.sub}</div>
        </div>
      </div>

      {/* Details */}
      {[
        { l:'🔍 Problem', t: p.problem },
        { l:'📋 Description', t: p.desc },
        { l:'🎯 Impact', t: p.impact },
      ].map(s => (
        <div key={s.l} style={{ marginBottom:14 }}>
          <div style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:10, color:'rgba(255,255,255,.3)', letterSpacing:'.15em', marginBottom:5 }}>{s.l}</div>
          <p style={{ fontFamily:'Inter,sans-serif', fontSize:13, color:'rgba(221,226,238,.65)', lineHeight:1.65 }}>{s.t}</p>
        </div>
      ))}

      {/* Decision Engine — Why this stack */}
      <div style={{ marginBottom:14, padding:12, background:'rgba(96,165,250,.06)', border:'1px solid rgba(96,165,250,.15)', borderRadius:8 }}>
        <div style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:10, color:'rgba(96,165,250,.7)', letterSpacing:'.15em', marginBottom:6 }}>🧠 WHY THIS TECH STACK?</div>
        <p style={{ fontFamily:'Inter,sans-serif', fontSize:12.5, color:'rgba(221,226,238,.55)', lineHeight:1.7 }}>{p.whyStack}</p>
      </div>

      {/* Stack tags */}
      <div style={{ marginBottom:14 }}>
        <div style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:10, color:'rgba(255,255,255,.3)', letterSpacing:'.15em', marginBottom:8 }}>⚡ STACK</div>
        <div style={{ display:'flex', flexWrap:'wrap', gap:6 }}>
          {p.stack.map(t => (
            <span key={t} style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:11, padding:'3px 9px', background:`${p.color}12`, border:`1px solid ${p.color}28`, color:`${p.color}cc`, borderRadius:4 }}>{t}</span>
          ))}
        </div>
      </div>

      {/* GitHub link */}
      <a href={p.repo} target="_blank" rel="noopener" data-h
        style={{ display:'block', textAlign:'center', fontFamily:"'JetBrains Mono',monospace", fontSize:12, fontWeight:700, color:'#0a0a0f', padding:'10px', background:'linear-gradient(135deg,#4ade80,#60a5fa)', borderRadius:6, textDecoration:'none', marginTop:14 }}>
        🐙 View on GitHub →
      </a>
    </motion.div>
  )
}

function Card({ p, onClick, i }) {
  return (
    <motion.div layout key={p.id} initial={{ opacity:0, scale:.95 }} animate={{ opacity:1, scale:1 }} exit={{ opacity:0, scale:.95 }}
      className="proj-card" onClick={() => onClick(p)} data-h>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:8 }}>
        <span style={{ fontSize:26 }}>{p.emoji}</span>
        <div style={{ display:'flex', flexDirection:'column', alignItems:'flex-end', gap:4 }}>
          <span style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:9, padding:'1px 6px', background:`${p.color}20`, color:p.color, borderRadius:3 }}>{p.status}</span>
          <span style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:9, color:'rgba(255,255,255,.3)' }}>{'★'.repeat(p.complexity)}</span>
        </div>
      </div>
      <div style={{ fontFamily:"'JetBrains Mono',monospace", fontWeight:700, fontSize:13, color:'#fff', marginBottom:2 }}>{p.name}</div>
      <div style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:10, color:p.color, marginBottom:8 }}>{p.sub}</div>
      <p style={{ fontFamily:'Inter,sans-serif', fontSize:11.5, color:'rgba(221,226,238,.45)', lineHeight:1.55, marginBottom:8 }}>{p.desc.slice(0, 85)}...</p>
      <div style={{ display:'flex', flexWrap:'wrap', gap:4 }}>
        {p.stack.slice(0, 3).map(t => (
          <span key={t} style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:9, padding:'1px 5px', background:`${p.color}10`, color:`${p.color}99`, border:`1px solid ${p.color}1a`, borderRadius:3 }}>{t}</span>
        ))}
      </div>
    </motion.div>
  )
}

export default function ProjectsWindow() {
  const [filter, setFilter] = useState('All')
  const [sort,   setSort]   = useState('Latest')
  const [sel,    setSel]    = useState(null)

  const shown = PROJECTS
    .filter(p => filter === 'All' || p.category === filter)
    .sort((a, b) => sort === 'Complexity' ? b.complexity - a.complexity : b.year - a.year)

  return (
    <div style={{ flex:1, overflow:'hidden', display:'flex', flexDirection:'column' }}>
      <AnimatePresence mode="wait">
        {sel ? (
          <Detail key="detail" p={sel} onBack={() => setSel(null)} />
        ) : (
          <motion.div key="list" initial={{ opacity:0 }} animate={{ opacity:1 }} style={{ flex:1, overflow:'hidden', display:'flex', flexDirection:'column' }}>
            {/* Filter / sort bar */}
            <div style={{ padding:'10px 1.25rem', borderBottom:'1px solid rgba(255,255,255,.06)', display:'flex', gap:6, flexWrap:'wrap', alignItems:'center', flexShrink:0 }}>
              <div style={{ display:'flex', gap:4, marginRight:8 }}>
                {CATS.map(c => (
                  <button key={c} onClick={() => setFilter(c)} data-h
                    style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:10, padding:'3px 9px', borderRadius:4, cursor:'pointer', transition:'all .15s',
                      background: filter === c ? '#60a5fa' : 'rgba(255,255,255,.04)',
                      color:      filter === c ? '#0a0a0f' : 'rgba(255,255,255,.4)',
                      border:     filter === c ? 'none' : '1px solid rgba(255,255,255,.08)',
                      fontWeight: filter === c ? 700 : 400 }}>
                    {c}
                  </button>
                ))}
              </div>
              <div style={{ height:14, width:1, background:'rgba(255,255,255,.08)' }} />
              <div style={{ display:'flex', gap:4 }}>
                {SORTS.map(s => (
                  <button key={s} onClick={() => setSort(s)} data-h
                    style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:10, padding:'3px 9px', borderRadius:4, cursor:'pointer', transition:'all .15s',
                      background: sort === s ? 'rgba(196,132,252,.2)' : 'rgba(255,255,255,.04)',
                      color:      sort === s ? '#c084fc' : 'rgba(255,255,255,.4)',
                      border:     sort === s ? '1px solid rgba(196,132,252,.35)' : '1px solid rgba(255,255,255,.08)' }}>
                    {s}
                  </button>
                ))}
              </div>
              <span style={{ marginLeft:'auto', fontFamily:"'JetBrains Mono',monospace", fontSize:10, color:'rgba(255,255,255,.2)' }}>
                {shown.length} missions
              </span>
            </div>

            {/* Project grid */}
            <div style={{ flex:1, overflowY:'auto', padding:'1rem' }}>
              <motion.div layout style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(220px,1fr))', gap:10 }}>
                <AnimatePresence>
                  {shown.map((p, i) => (
                    <motion.div key={p.id} layout>
                      <Card p={p} onClick={setSel} i={i} />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
