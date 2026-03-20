import { useState } from 'react'
import { motion } from 'framer-motion'
import { ME, EDUCATION, EXPERIENCE, PROJECTS, SKILLS, ACHIEVEMENTS, INTERESTS } from '../../data/portfolio'

/* ─── Section heading ─── */
function Heading({ text, color = '#4ade80' }) {
  return (
    <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:14, marginTop:22 }}>
      <div style={{ height:1, width:18, background:color, opacity:.7 }}/>
      <span style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:10, letterSpacing:'.22em', color, opacity:.85 }}>{text}</span>
      <div style={{ flex:1, height:1, background:`linear-gradient(to right,${color}40,transparent)` }}/>
    </div>
  )
}

/* ─── Skill bar ─── */
function SkillBar({ name, level, color }) {
  return (
    <div style={{ marginBottom:10 }}>
      <div style={{ display:'flex', justifyContent:'space-between', marginBottom:4 }}>
        <span style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:11, color:'rgba(221,226,238,.75)' }}>{name}</span>
        <span style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:10, color }}>{level}%</span>
      </div>
      <div className="sbar">
        <motion.div className="sbar-fill"
          initial={{ width:0 }} whileInView={{ width:`${level}%` }}
          viewport={{ once:true }} transition={{ duration:1.2, ease:[.4,0,.2,1] }}
          style={{ background:`linear-gradient(90deg,${color}aa,${color})` }}/>

        {/* INTERESTS */}
        {tab === 'interests' && (
          <motion.div initial={{ opacity:0, y:8 }} animate={{ opacity:1, y:0 }}>
            <Heading text="INTERESTS & PASSIONS" color="#f472b6"/>
            <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(220px,1fr))', gap:10, marginBottom:24 }}>
              {INTERESTS.map((item, i) => (
                <motion.div key={i} initial={{ opacity:0, scale:.95 }} animate={{ opacity:1, scale:1 }} transition={{ delay:i*.06 }}
                  style={{ padding:'14px', background:'rgba(255,255,255,.03)', border:'1px solid rgba(255,255,255,.07)', borderRadius:10 }}>
                  <div style={{ fontSize:28, marginBottom:8 }}>{item.icon}</div>
                  <div style={{ fontFamily:"'JetBrains Mono',monospace", fontWeight:700, fontSize:12, color:'#fff', marginBottom:6 }}>{item.title}</div>
                  <p style={{ fontFamily:'Inter,sans-serif', fontSize:11.5, color:'rgba(221,226,238,.5)', lineHeight:1.6 }}>{item.detail}</p>
                </motion.div>
              ))}
            </div>
            <Heading text="SOFT SKILLS" color="#fbbf24"/>
            <div style={{ display:'flex', flexWrap:'wrap', gap:6 }}>
              {['Leadership','Teamwork','Communication','Time Management','Analytical Thinking','Public Relations'].map(s => (
                <span key={s} style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:10, padding:'4px 10px', background:'rgba(251,191,36,.07)', border:'1px solid rgba(251,191,36,.2)', color:'rgba(251,191,36,.75)', borderRadius:4 }}>{s}</span>
              ))}
            </div>
          </motion.div>
        )}

      </div>
    </div>
  )
}

export default function ResumeWindow() {
  const [tab, setTab] = useState('about') // about | skills | projects | education | awards

  const TABS = [
    { id:'about',     icon:'👤', label:'About'     },
    { id:'education', icon:'🎓', label:'Education'  },
    { id:'skills',    icon:'💡', label:'Skills'     },
    { id:'projects',  icon:'📁', label:'Projects'   },
    { id:'awards',    icon:'🏆', label:'Awards'     },
    { id:'interests', icon:'❤️',  label:'Interests'  },
  ]

  const catColors = {
    Languages:'#60a5fa', Frontend:'#f472b6', Backend:'#4ade80', 'AI & Tools':'#c084fc',
  }

  return (
    <div style={{ flex:1, display:'flex', flexDirection:'column', overflow:'hidden' }}>

      {/* ── Resume header ── */}
      <div style={{
        padding:'1.25rem 1.5rem 1rem',
        borderBottom:'1px solid rgba(255,255,255,.06)',
        flexShrink:0,
        background:'linear-gradient(135deg,rgba(74,222,128,.05),rgba(96,165,250,.04))',
      }}>
        <div style={{ display:'flex', alignItems:'flex-start', gap:14 }}>
          {/* Avatar */}
          <div className="float-a" style={{
            width:56, height:56, borderRadius:'50%', flexShrink:0,
            display:'flex', alignItems:'center', justifyContent:'center',
            fontSize:26, background:'linear-gradient(135deg,rgba(74,222,128,.25),rgba(96,165,250,.2))',
            border:'1.5px solid rgba(74,222,128,.35)',
          }}>🤖</div>

          <div style={{ flex:1 }}>
            <h1 style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:20, fontWeight:700, color:'#fff', margin:0, letterSpacing:'-.01em' }}>
              {ME.name}
            </h1>
            <div style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:11, color:'rgba(74,222,128,.8)', marginTop:3 }}>
              {ME.title}
            </div>
            {/* Contact line */}
            <div style={{ display:'flex', flexWrap:'wrap', gap:'10px', marginTop:8 }}>
              {[
                { i:'✉️', v:ME.email,        h:`mailto:${ME.email}` },
                { i:'🎓', v:ME.collegeEmail,  h:`mailto:${ME.collegeEmail}` },
                { i:'📞', v:ME.phone,          h:`tel:${ME.phone}` },
                { i:'🐙', v:'GitHub',          h:ME.github },
                { i:'💼', v:'LinkedIn',        h:ME.linkedin },
                { i:'🧩', v:'LeetCode',        h:ME.leetcode },
              ].map(l => (
                <a key={l.v} href={l.h} target="_blank" rel="noopener" data-h
                  style={{ display:'flex', alignItems:'center', gap:4, fontFamily:"'JetBrains Mono',monospace", fontSize:9.5, color:'rgba(255,255,255,.4)', textDecoration:'none', transition:'color .15s' }}
                  onMouseEnter={e => e.currentTarget.style.color = '#4ade80'}
                  onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,.4)'}>
                  <span style={{ fontSize:11 }}>{l.i}</span>{l.v}
                </a>
              ))}
            </div>
          </div>

          {/* Status badge */}
          <div style={{
            flexShrink:0, padding:'5px 10px', border:'1px solid rgba(74,222,128,.3)',
            background:'rgba(74,222,128,.07)', borderRadius:6,
            fontFamily:"'JetBrains Mono',monospace", fontSize:9, color:'#4ade80',
            display:'flex', alignItems:'center', gap:5,
          }}>
            <div style={{ width:6, height:6, borderRadius:'50%', background:'#4ade80', animation:'blink .9s ease-in-out infinite' }}/>
            open to internships
          </div>
        </div>
      </div>

      {/* ── Tab bar ── */}
      <div style={{
        display:'flex', gap:2, padding:'0 1rem',
        borderBottom:'1px solid rgba(255,255,255,.06)',
        flexShrink:0, background:'rgba(255,255,255,.01)',
      }}>
        {TABS.map(t => (
          <button key={t.id} onClick={() => setTab(t.id)} data-h
            style={{
              fontFamily:"'JetBrains Mono',monospace", fontSize:10, padding:'9px 12px',
              background:'transparent', border:'none', cursor:'pointer',
              display:'flex', alignItems:'center', gap:5, transition:'all .15s',
              color:     tab === t.id ? '#4ade80' : 'rgba(255,255,255,.35)',
              borderBottom: tab === t.id ? '2px solid #4ade80' : '2px solid transparent',
              marginBottom: '-1px',
            }}>
            <span style={{ fontSize:13 }}>{t.icon}</span>{t.label}
          </button>
        ))}
      </div>

      {/* ── Tab content ── */}
      <div style={{ flex:1, overflowY:'auto', padding:'1rem 1.5rem' }}>

        {/* ABOUT */}
        {tab === 'about' && (
          <motion.div initial={{ opacity:0, y:8 }} animate={{ opacity:1, y:0 }}>
            <Heading text="SUMMARY"/>
            <p style={{ fontFamily:'Inter,sans-serif', fontSize:13, color:'rgba(221,226,238,.6)', lineHeight:1.75 }}>
              Motivated B.Tech Computer Engineering student at VJTI Mumbai with a strong foundation in
              programming, software development, and problem-solving. Experienced in designing and
              implementing application-based solutions through academic projects and internship exposure.
              Demonstrates leadership, analytical thinking, and effective team collaboration, with proven
              academic excellence as an Institute Topper and experience as a Class Representative.
            </p>

            <Heading text="QUICK STATS" color="#60a5fa"/>
            <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:8 }}>
              {[
                { v:'7.52',    l:'B.Tech CGPA',       c:'#4ade80' },
                { v:'97.06%',  l:'Diploma Score',     c:'#fbbf24' },
                { v:'6',       l:'Projects Shipped',  c:'#60a5fa' },
                { v:'14+',     l:'Technologies',      c:'#c084fc' },
                { v:'1',       l:'Internship',        c:'#f97316' },
                { v:'3',       l:'Committees',        c:'#f472b6' },
              ].map(s => (
                <div key={s.l} style={{ padding:'10px', background:'rgba(255,255,255,.03)', border:`1px solid ${s.c}18`, borderRadius:8, textAlign:'center' }}>
                  <div style={{ fontFamily:"'JetBrains Mono',monospace", fontWeight:700, fontSize:17, color:s.c }}>{s.v}</div>
                  <div style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:9, color:'rgba(255,255,255,.3)', marginTop:3 }}>{s.l}</div>
                </div>
              ))}
            </div>

            <Heading text="EXTRA-CURRICULAR" color="#f472b6"/>
            <div style={{ display:'flex', flexDirection:'column', gap:8 }}>
              {[
                { i:'🎨', t:'Technovanza Committee', s:'Member — Design and Fine Arts' },
                { i:'📢', t:'Rangwardhan Committee', s:'Member — Public Relations' },
                { i:'🌱', t:'Inheritance Mentorship Program', s:'Mentee — VJTI Mumbai' },
              ].map(e => (
                <div key={e.t} style={{ display:'flex', alignItems:'center', gap:10, padding:'8px 12px', background:'rgba(255,255,255,.02)', border:'1px solid rgba(255,255,255,.06)', borderRadius:7 }}>
                  <span style={{ fontSize:20 }}>{e.i}</span>
                  <div>
                    <div style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:11, fontWeight:600, color:'#fff' }}>{e.t}</div>
                    <div style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:10, color:'rgba(255,255,255,.35)', marginTop:2 }}>{e.s}</div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* EDUCATION */}
        {tab === 'education' && (
          <motion.div initial={{ opacity:0, y:8 }} animate={{ opacity:1, y:0 }}>
            <Heading text="EDUCATION TIMELINE"/>
            <div style={{ position:'relative' }}>
              <div style={{ position:'absolute', left:10, top:0, bottom:0, width:1, background:'linear-gradient(180deg,#4ade80,#8b5cf6,transparent)' }}/>
              <div style={{ display:'flex', flexDirection:'column', gap:16, paddingLeft:28 }}>
                {EDUCATION.map((e, i) => (
                  <motion.div key={i} initial={{ opacity:0, x:-10 }} animate={{ opacity:1, x:0 }} transition={{ delay:i*.1 }}
                    style={{ padding:'12px 14px', background:`${e.accent}06`, border:`1px solid ${e.accent}22`, borderRadius:9, position:'relative' }}>
                    <div style={{ position:'absolute', left:-22, top:16, width:13, height:13, borderRadius:'50%', background:e.accent, border:'2px solid #0a0a0f', boxShadow:`0 0 12px ${e.accent}60` }}/>
                    <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', flexWrap:'wrap', gap:6 }}>
                      <div>
                        <div style={{ fontFamily:"'JetBrains Mono',monospace", fontWeight:700, fontSize:13, color:'#fff' }}>{e.degree}</div>
                        <div style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:11, color:'rgba(255,255,255,.5)', marginTop:3 }}>{e.inst}</div>
                        <div style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:10, color:'rgba(255,255,255,.3)', marginTop:4 }}>{e.detail}</div>
                      </div>
                      <div style={{ textAlign:'right' }}>
                        <div style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:10, color:e.accent }}>{e.year}</div>
                        <div style={{ fontSize:22, marginTop:4 }}>{e.icon}</div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <Heading text="EXPERIENCE" color="#f97316"/>
            {EXPERIENCE.map((ex, i) => (
              <div key={i} style={{ padding:'12px 14px', background:`${ex.accent}06`, border:`1px solid ${ex.accent}22`, borderRadius:9 }}>
                <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:10 }}>
                  <div>
                    <div style={{ fontFamily:"'JetBrains Mono',monospace", fontWeight:700, fontSize:13, color:'#fff' }}>{ex.role}</div>
                    <div style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:11, color:'rgba(255,255,255,.45)', marginTop:2 }}>{ex.company}</div>
                  </div>
                  <div style={{ textAlign:'right' }}>
                    <div style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:10, color:ex.accent }}>{ex.period}</div>
                    <div style={{ fontSize:20, marginTop:4 }}>{ex.icon}</div>
                  </div>
                </div>
                <ul style={{ paddingLeft:0, listStyle:'none', display:'flex', flexDirection:'column', gap:5 }}>
                  {ex.bullets.map((b, j) => (
                    <li key={j} style={{ display:'flex', gap:8, fontFamily:'Inter,sans-serif', fontSize:12, color:'rgba(221,226,238,.55)', lineHeight:1.55 }}>
                      <span style={{ color:`${ex.accent}70`, flexShrink:0, marginTop:1 }}>▸</span>{b}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </motion.div>
        )}

        {/* SKILLS */}
        {tab === 'skills' && (
          <motion.div initial={{ opacity:0, y:8 }} animate={{ opacity:1, y:0 }}>
            {Object.entries(SKILLS).map(([cat, items]) => (
              <div key={cat}>
                <Heading text={cat.toUpperCase()} color={catColors[cat] || '#4ade80'}/>
                <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'0 24px' }}>
                  {items.map(s => <SkillBar key={s.n} name={s.n} level={s.v} color={catColors[cat] || '#4ade80'}/>)}
                </div>
              </div>
            ))}

            <Heading text="SOFT SKILLS" color="#fbbf24"/>
            <div style={{ display:'flex', flexWrap:'wrap', gap:6 }}>
              {['Leadership','Teamwork','Communication','Time Management','Analytical Thinking','Public Relations','Design Eye'].map(s => (
                <span key={s} style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:10, padding:'4px 10px', background:'rgba(251,191,36,.07)', border:'1px solid rgba(251,191,36,.2)', color:'rgba(251,191,36,.7)', borderRadius:4 }}>
                  {s}
                </span>
              ))}
            </div>
          </motion.div>
        )}

        {/* PROJECTS */}
        {tab === 'projects' && (
          <motion.div initial={{ opacity:0, y:8 }} animate={{ opacity:1, y:0 }}>
            <Heading text="PROJECTS"/>
            <div style={{ display:'flex', flexDirection:'column', gap:12 }}>
              {PROJECTS.map((p, i) => (
                <motion.div key={p.id} initial={{ opacity:0, y:8 }} animate={{ opacity:1, y:0 }} transition={{ delay:i*.06 }}
                  style={{ padding:'12px 14px', background:`${p.color}05`, border:`1px solid ${p.color}20`, borderRadius:9 }}>
                  <div style={{ display:'flex', alignItems:'flex-start', justifyContent:'space-between', gap:10, marginBottom:8 }}>
                    <div style={{ display:'flex', alignItems:'center', gap:10 }}>
                      <span style={{ fontSize:22 }}>{p.emoji}</span>
                      <div>
                        <div style={{ fontFamily:"'JetBrains Mono',monospace", fontWeight:700, fontSize:13, color:'#fff' }}>{p.name}</div>
                        <div style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:10, color:p.color, marginTop:2 }}>{p.sub}</div>
                      </div>
                    </div>
                    <span style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:9, padding:'2px 7px', background:`${p.color}18`, color:p.color, borderRadius:3, border:`1px solid ${p.color}30`, flexShrink:0 }}>{p.status}</span>
                  </div>
                  <p style={{ fontFamily:'Inter,sans-serif', fontSize:12, color:'rgba(221,226,238,.5)', lineHeight:1.6, marginBottom:8 }}>{p.desc}</p>
                  <div style={{ display:'flex', flexWrap:'wrap', gap:5, marginBottom:6 }}>
                    {p.stack.map(t => (
                      <span key={t} style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:9.5, padding:'2px 7px', background:`${p.color}0e`, color:`${p.color}bb`, border:`1px solid ${p.color}22`, borderRadius:3 }}>{t}</span>
                    ))}
                  </div>
                  <div style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:10, color:'rgba(255,255,255,.28)' }}>↳ {p.impact}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* AWARDS */}
        {tab === 'awards' && (
          <motion.div initial={{ opacity:0, y:8 }} animate={{ opacity:1, y:0 }}>
            <Heading text="ACHIEVEMENTS & CERTIFICATIONS"/>
            <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(200px,1fr))', gap:10 }}>
              {ACHIEVEMENTS.map((a, i) => (
                <motion.div key={i} initial={{ opacity:0, scale:.95 }} animate={{ opacity:1, scale:1 }} transition={{ delay:i*.06 }}
                  style={{ padding:'12px', background:`${a.color}06`, border:`1px solid ${a.color}22`, borderRadius:9, position:'relative', overflow:'hidden' }}>
                  <div style={{ position:'absolute', top:0, left:0, right:0, height:2, background:a.color, opacity:.6 }}/>
                  <div style={{ fontSize:28, marginBottom:8 }}>{a.icon}</div>
                  <div style={{ fontFamily:"'JetBrains Mono',monospace", fontWeight:700, fontSize:12, color:'#fff', marginBottom:4 }}>{a.title}</div>
                  <div style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:10, color:a.color, marginBottom:4 }}>{a.org} · {a.year}</div>
                  <div style={{ fontFamily:'Inter,sans-serif', fontSize:11, color:'rgba(221,226,238,.38)', lineHeight:1.5 }}>{a.detail}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}


        {/* INTERESTS */}
        {tab === 'interests' && (
          <motion.div initial={{ opacity:0, y:8 }} animate={{ opacity:1, y:0 }}>
            <Heading text="INTERESTS & PASSIONS" color="#f472b6"/>
            <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(220px,1fr))', gap:10, marginBottom:24 }}>
              {INTERESTS.map((item, i) => (
                <motion.div key={i} initial={{ opacity:0, scale:.95 }} animate={{ opacity:1, scale:1 }} transition={{ delay:i*.06 }}
                  style={{ padding:'14px', background:'rgba(255,255,255,.03)', border:'1px solid rgba(255,255,255,.07)', borderRadius:10 }}>
                  <div style={{ fontSize:28, marginBottom:8 }}>{item.icon}</div>
                  <div style={{ fontFamily:"'JetBrains Mono',monospace", fontWeight:700, fontSize:12, color:'#fff', marginBottom:6 }}>{item.title}</div>
                  <p style={{ fontFamily:'Inter,sans-serif', fontSize:11.5, color:'rgba(221,226,238,.5)', lineHeight:1.6 }}>{item.detail}</p>
                </motion.div>
              ))}
            </div>
            <Heading text="SOFT SKILLS" color="#fbbf24"/>
            <div style={{ display:'flex', flexWrap:'wrap', gap:6 }}>
              {['Leadership','Teamwork','Communication','Time Management','Analytical Thinking','Public Relations'].map(s => (
                <span key={s} style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:10, padding:'4px 10px', background:'rgba(251,191,36,.07)', border:'1px solid rgba(251,191,36,.2)', color:'rgba(251,191,36,.75)', borderRadius:4 }}>{s}</span>
              ))}
            </div>
          </motion.div>
        )}

      </div>
    </div>
  )
}
