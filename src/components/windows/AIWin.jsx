import { useState, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { AI_KB } from '../../data/portfolio'

const QUICK=[
  {l:'Projects 📁',q:'show projects'},{l:'Skills 💡',q:'tech skills'},
  {l:'TryOnX 👗',q:'tell me about tryonx'},{l:'VJTI 🎓',q:'about vjti'},
  {l:'Diploma 🏆',q:'diploma achievement'},{l:'Internship 🐍',q:'internship story'},
  {l:'Contact 📡',q:'how to contact'},{l:'Fun 🎉',q:'fun facts'},
]

const MOODS={idle:'😊',thinking:'🤔',talking:'💬',happy:'😄',excited:'🤩'}

function reply(t) {
  const l=t.toLowerCase()
  if(l.includes('project')||l.includes('built')||l.includes('mission'))return AI_KB.projects[0]
  if(l.includes('skill')||l.includes('tech')||l.includes('stack'))return AI_KB.skills[0]
  if(l.includes('tryonx')||l.includes('try on')||l.includes('flagship'))return AI_KB.tryonx[0]
  if(l.includes('vjti')||l.includes('college')||l.includes('university'))return AI_KB.vjti[0]
  if(l.includes('diploma')||l.includes('topper')||l.includes('97'))return AI_KB.diploma[0]
  if(l.includes('intern')||l.includes('v2v')||l.includes('edtech'))return AI_KB.intern[0]
  if(l.includes('contact')||l.includes('email')||l.includes('reach')||l.includes('phone'))return AI_KB.contact[0]
  if(l.includes('goal')||l.includes('future')||l.includes('plan'))return AI_KB.goals[0]
  if(l.includes('fun')||l.includes('fact')||l.includes('cool')||l.includes('interest'))return AI_KB.fun[0]
  if(l.includes('easter')||l.includes('secret')||l.includes('egg'))return AI_KB.easter[0]
  if(l.includes('hi')||l.includes('hello')||l.includes('hey')||l.includes('what'))return AI_KB.hi[Math.floor(Math.random()*3)]
  return AI_KB.default[Math.floor(Math.random()*3)]
}

export default function AIWin() {
  const [msgs,setMsgs]=useState([{r:'bot',t:AI_KB.hi[0]}])
  const [inp,setInp]=useState('')
  const [mood,setMood]=useState('idle')
  const [typing,setTyping]=useState(false)
  const endRef=useRef(null)

  useEffect(()=>{endRef.current?.scrollIntoView({behavior:'smooth'})},[msgs])

  const send=text=>{
    const m=text||inp.trim(); if(!m) return
    setInp(''); setMsgs(p=>[...p,{r:'user',t:m}])
    setMood('thinking'); setTyping(true)
    setTimeout(()=>{
      setMsgs(p=>[...p,{r:'bot',t:reply(m)}])
      setMood('happy'); setTyping(false)
      setTimeout(()=>setMood('idle'),2500)
    },700+Math.random()*500)
  }

  return (
    <div style={{flex:1,display:'flex',flexDirection:'column',overflow:'hidden',height:'100%'}}>
      {/* Avatar header */}
      <div style={{padding:'14px 16px 10px',borderBottom:'1px solid rgba(255,255,255,.06)',flexShrink:0}}>
        <div style={{display:'flex',alignItems:'center',gap:'14px',marginBottom:'12px'}}>
          <div className="float-anim" style={{position:'relative',flexShrink:0}}>
            <div style={{width:52,height:52,borderRadius:'50%',display:'flex',alignItems:'center',justifyContent:'center',fontSize:26,background:'linear-gradient(135deg,rgba(74,222,128,.18),rgba(196,132,252,.18))',border:'1px solid rgba(74,222,128,.28)'}}>
              {MOODS[mood]}
            </div>
            <div style={{position:'absolute',inset:-5,borderRadius:'50%',border:'1px solid rgba(74,222,128,.18)',animation:'pulse 2.5s ease-in-out infinite'}}/>
          </div>
          <div style={{flex:1}}>
            <div style={{fontFamily:"'JetBrains Mono',monospace",fontWeight:700,fontSize:14,color:'#4ade80',marginBottom:2}}>Pradnya AI 🤖</div>
            <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:10,color:'rgba(255,255,255,.35)',display:'flex',alignItems:'center',gap:5}}>
              <span style={{width:6,height:6,borderRadius:'50%',background:typing?'#fbbf24':'#4ade80',display:'inline-block',animation:'pulse 1.5s ease-in-out infinite'}}/>
              {typing?'typing a response...':'online · digital twin active'}
            </div>
          </div>
          <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:10,color:'rgba(255,255,255,.2)',textAlign:'right'}}>
            <div>mood: {mood}</div>
          </div>
        </div>
        {/* Quick prompts */}
        <div style={{display:'flex',flexWrap:'wrap',gap:5}}>
          {QUICK.map(q=>(
            <button key={q.l} onClick={()=>send(q.q)} data-h
              style={{fontFamily:"'JetBrains Mono',monospace",fontSize:10,padding:'3px 9px',background:'rgba(255,255,255,.04)',border:'1px solid rgba(255,255,255,.09)',color:'rgba(255,255,255,.5)',borderRadius:5,cursor:'pointer',transition:'all .15s'}}
              onMouseEnter={e=>{e.target.style.borderColor='rgba(74,222,128,.38)';e.target.style.color='#4ade80'}}
              onMouseLeave={e=>{e.target.style.borderColor='rgba(255,255,255,.09)';e.target.style.color='rgba(255,255,255,.5)'}}>
              {q.l}
            </button>
          ))}
        </div>
      </div>

      {/* Messages */}
      <div style={{flex:1,overflowY:'auto',padding:'12px 14px',display:'flex',flexDirection:'column',gap:'8px'}}>
        {msgs.map((m,i)=>(
          <motion.div key={i} initial={{opacity:0,y:6}} animate={{opacity:1,y:0}}
            className={`msg ${m.r}`} style={{userSelect:'text'}}>
            {m.r==='bot'&&<span style={{marginRight:6}}>🤖</span>}{m.t}
          </motion.div>
        ))}
        {typing&&(
          <div className="msg bot" style={{alignSelf:'flex-start'}}>
            🤖 {[0,1,2].map(d=><span key={d} style={{display:'inline-block',width:7,height:7,borderRadius:'50%',background:'rgba(74,222,128,.6)',margin:'0 2px',animation:`blink .9s ${d*.18}s ease-in-out infinite`}}/>)}
          </div>
        )}
        <div ref={endRef}/>
      </div>

      {/* Input */}
      <div style={{display:'flex',borderTop:'1px solid rgba(255,255,255,.06)',flexShrink:0}}>
        <input value={inp} onChange={e=>setInp(e.target.value)} onKeyDown={e=>e.key==='Enter'&&send()}
          className="os-inp" data-h
          style={{borderRadius:0,border:'none',borderRight:'1px solid rgba(255,255,255,.06)'}}
          placeholder="Ask me anything about Pradnya..."/>
        <button onClick={()=>send()} data-h
          style={{padding:'0 18px',background:'linear-gradient(135deg,#4ade80,#60a5fa)',color:'#060609',fontFamily:"'JetBrains Mono',monospace",fontWeight:700,fontSize:14,border:'none',cursor:'pointer',flexShrink:0,transition:'opacity .15s'}}
          onMouseEnter={e=>e.target.style.opacity='.85'} onMouseLeave={e=>e.target.style.opacity='1'}>
          →
        </button>
      </div>
    </div>
  )
}
