import { useState, useRef, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { AI_INTENTS, ME } from '../../data/portfolio'

const MOODS = { idle:'😊', thinking:'🤔', talking:'💬', happy:'😄', excited:'🤩' }
const SUGGESTIONS = {
  projects: ["Want to explore TryOnX? It's my most complex AI project!","Try clicking a project card to see my reasoning behind the tech stack!"],
  skills:   ["Check the Skill Map 🧠 for a neural graph view of how my skills connect!","Notice how Python connects to Flask, OpenCV, AND TensorFlow in my skill graph?"],
  awards:   ["The Institute Topper trophy took 3 years of consistent work 🏆","Ask me about how I managed Class Rep + studies simultaneously!"],
  terminal: ["Try typing 'devmode' in the terminal for a secret mode 👀","Terminal commands: whoami, matrix, konami — all have surprises!"],
  default:  ["Need help exploring? I can guide you to what's most relevant!","Ask me anything — I know everything about Pradnya 😄"],
}

function getReply(text) {
  const t = text.toLowerCase()
  for (const [key, intent] of Object.entries(AI_INTENTS)) {
    if (key === 'default') continue
    if (intent.keys.some(k => t.includes(k))) {
      const r = intent.replies
      return r[Math.floor(Math.random() * r.length)]
    }
  }
  const d = AI_INTENTS.default.replies
  return d[Math.floor(Math.random() * d.length)]
}

const QUICK = [
  {label:'📁 Projects',q:'show projects'},{label:'💡 Skills',q:'what tech stack'},
  {label:'🏛️ VJTI',q:'about vjti'},{label:'🏆 Topper',q:'diploma topper'},
  {label:'💼 Internship',q:'internship history'},{label:'🎉 Fun fact',q:'fun fact'},
]

export default function AIWindow({ activeWindow }) {
  const [msgs, setMsgs] = useState([])
  const [input, setInput] = useState('')
  const [mood, setMood] = useState('idle')
  const [typing, setTyping] = useState(false)
  const [suggestion, setSuggestion] = useState(null)
  const bottomRef = useRef(null)
  const idleTimer = useRef(null)
  const initialized = useRef(false)

  // Greeting on mount
  useEffect(() => {
    if (initialized.current) return
    initialized.current = true
    setTimeout(() => {
      setMsgs([{ role:'bot', text: "Hi! 👋 I'm Pradnya's digital twin 🤖 Ask me about my 5 projects, skills, VJTI journey, or interests like hackathons & startups!" }])
    }, 300)
  }, [])

  // Context-aware suggestions based on active window
  useEffect(() => {
    if (!activeWindow || activeWindow === 'about') { setSuggestion(null); return }
    const list = SUGGESTIONS[activeWindow] || SUGGESTIONS.default
    setSuggestion(list[Math.floor(Math.random() * list.length)])
  }, [activeWindow])

  // Idle prompts
  useEffect(() => {
    clearTimeout(idleTimer.current)
    idleTimer.current = setTimeout(() => {
      if (msgs.length > 0 && msgs[msgs.length-1].role !== 'bot') return
      const idlePrompts = ["Still exploring? 👋 I can help navigate!","Psst — type 'devmode' in the terminal for a secret 🤫","Have you tried the neural Skill Map yet? 🧠"]
      addBot(idlePrompts[Math.floor(Math.random() * idlePrompts.length)])
    }, 45000)
    return () => clearTimeout(idleTimer.current)
  }, [msgs])

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior:'smooth' }) }, [msgs])

  const addBot = useCallback((text) => {
    setMsgs(p => [...p, { role:'bot', text }])
  }, [])

  const send = useCallback((text) => {
    const msg = text || input.trim()
    if (!msg) return
    setInput('')
    setMsgs(p => [...p, { role:'user', text: msg }])
    setMood('thinking')
    setTyping(true)
    const delay = 600 + Math.random() * 500
    setTimeout(() => {
      const reply = getReply(msg)
      setMsgs(p => [...p, { role:'bot', text: reply }])
      setMood('happy')
      setTyping(false)
      setTimeout(() => setMood('idle'), 3000)
    }, delay)
  }, [input])

  return (
    <div style={{flex:1,display:'flex',flexDirection:'column',overflow:'hidden'}}>
      {/* Avatar bar */}
      <div style={{padding:'1rem 1rem .7rem',borderBottom:'1px solid rgba(255,255,255,.06)',flexShrink:0}}>
        <div style={{display:'flex',alignItems:'center',gap:'10px',marginBottom:'10px'}}>
          <div className="float-a" style={{position:'relative',width:52,height:52,borderRadius:'50%',display:'flex',alignItems:'center',justifyContent:'center',fontSize:24,background:'linear-gradient(135deg,rgba(74,222,128,.2),rgba(196,132,252,.2))',border:'1px solid rgba(74,222,128,.25)'}}>
            {MOODS[mood]}
            <div className="pulse-ring-a" style={{position:'absolute',inset:-5,borderRadius:'50%',border:'1px solid rgba(74,222,128,.2)'}}/>
          </div>
          <div style={{flex:1}}>
            <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:13,fontWeight:700,color:'#4ade80'}}>Pradnya AI Clone 🤖</div>
            <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:10,color:'rgba(255,255,255,.35)',marginTop:2}}>
              {typing ? '● typing...' : `● online · ${mood}`}

            </div>
          </div>
        </div>
        {/* Context suggestion banner */}
        <AnimatePresence>
          {suggestion && (
            <motion.div initial={{opacity:0,y:-6}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-6}}
              style={{padding:'6px 10px',background:'rgba(74,222,128,.07)',border:'1px solid rgba(74,222,128,.18)',borderRadius:6,fontFamily:"'JetBrains Mono',monospace",fontSize:10,color:'rgba(74,222,128,.8)',cursor:'pointer',marginBottom:6}}
              onClick={()=>send(suggestion)} data-h>
              💡 {suggestion}
            </motion.div>
          )}
        </AnimatePresence>
        {/* Quick prompts */}
        <div style={{display:'flex',flexWrap:'wrap',gap:4}}>
          {QUICK.map(q=>(
            <button key={q.label} onClick={()=>send(q.q)} data-h
              style={{fontFamily:"'JetBrains Mono',monospace",fontSize:10,padding:'3px 8px',background:'rgba(255,255,255,.05)',border:'1px solid rgba(255,255,255,.1)',color:'rgba(255,255,255,.55)',borderRadius:4,cursor:'pointer',transition:'all .15s'}}
              onMouseEnter={e=>{e.target.style.borderColor='rgba(74,222,128,.4)';e.target.style.color='#4ade80'}}
              onMouseLeave={e=>{e.target.style.borderColor='rgba(255,255,255,.1)';e.target.style.color='rgba(255,255,255,.55)'}}>
              {q.label}
            </button>
          ))}
        </div>
      </div>

      {/* Messages */}
      <div style={{flex:1,overflowY:'auto',padding:'1rem',display:'flex',flexDirection:'column',gap:8}}>
        {msgs.map((m,i)=>(
          <motion.div key={i} initial={{opacity:0,y:5}} animate={{opacity:1,y:0}}
            className={`chat-bubble ${m.role}`}>
            {m.role==='bot'&&<span style={{marginRight:5}}>🤖</span>}{m.text}
          </motion.div>
        ))}
        {typing&&(
          <div className="chat-bubble bot" style={{alignSelf:'flex-start'}}>
            {[0,1,2].map(d=>(
              <span key={d} style={{display:'inline-block',width:6,height:6,borderRadius:'50%',background:'#4ade80',marginRight:3,animation:`blink .9s ${d*.2}s ease-in-out infinite`}}/>
            ))}
          </div>
        )}
        <div ref={bottomRef}/>
      </div>

      {/* Input */}
      <div style={{display:'flex',borderTop:'1px solid rgba(255,255,255,.06)',flexShrink:0}}>
        <input value={input} onChange={e=>setInput(e.target.value)} onKeyDown={e=>e.key==='Enter'&&send()}
          className="os-inp" style={{borderRadius:0,border:'none',borderRight:'1px solid rgba(255,255,255,.06)',marginBottom:0}}
          placeholder="Ask me anything about Pradnya..." data-h/>
        <button onClick={()=>send()} data-h
          style={{padding:'0 1rem',background:'linear-gradient(135deg,#4ade80,#60a5fa)',color:'#0a0a0f',fontFamily:"'JetBrains Mono',monospace",fontWeight:700,fontSize:14,border:'none',cursor:'pointer',flexShrink:0}}>
          →
        </button>
      </div>
    </div>
  )
}
