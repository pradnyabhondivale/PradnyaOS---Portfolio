import { useState, useRef, useEffect } from 'react'
import { TERMINAL_CMDS } from '../../data/portfolio'

const BOOT = `PradnyaOS v5.0 — Enhanced Terminal
Built with React · Framer Motion · Vite
Inspired by Linux · Designed for impact
Type 'help' for all commands.
─────────────────────────────────────────`

export default function TerminalWindow({ onDevMode, onEasterEgg }) {
  const [lines, setLines] = useState([{ text: BOOT, type: 'info' }])
  const [input, setInput] = useState('')
  const [hist, setHist] = useState([])
  const [hi, setHi] = useState(-1)
  const inputRef = useRef(null)
  const bottomRef = useRef(null)

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }) }, [lines])
  useEffect(() => { inputRef.current?.focus() }, [])

  const exec = (raw) => {
    const cmd = raw.trim()
    const lower = cmd.toLowerCase()
    setHist(h => [lower, ...h.slice(0,49)])
    setHi(-1)
    if (!cmd) return

    const add = (text, type='ok') => setLines(p => [...p, { text: `pradnya@os:~$ ${cmd}`, type:'cmd' }, { text, type }])

    if (lower === 'clear') { setLines([]); return }
    if (lower === 'devmode') { add('🔓 Dev mode toggled — check overlay!'); onDevMode?.(); onEasterEgg?.(); return }
    if (lower === 'konami') { add(TERMINAL_CMDS.konami); onEasterEgg?.(); return }
    if (lower === 'matrix') { add(TERMINAL_CMDS.matrix, 'info'); onEasterEgg?.(); return }
    if (lower === 'whoami') { add(TERMINAL_CMDS.whoami, 'info'); onEasterEgg?.(); return }
    if (lower === 'sudo') { add(TERMINAL_CMDS.sudo, 'err'); return }
    if (lower === 'sudo make me a sandwich') { add(TERMINAL_CMDS['sudo make me a sandwich']); onEasterEgg?.(); return }
    if (lower === 'ls -la secrets') { add(TERMINAL_CMDS['ls -la secrets'], 'dim'); onEasterEgg?.(); return }
    if (lower === 'cat .hidden') { add(TERMINAL_CMDS['cat .hidden'], 'dim'); onEasterEgg?.(); return }
    if (lower === 'easter') { add(TERMINAL_CMDS.easter, 'info'); return }

    const resp = TERMINAL_CMDS[lower]
    if (resp) { add(resp) }
    else { add(`bash: ${cmd}: command not found. Type 'help'.`, 'err') }
  }

  const onKey = e => {
    if (e.key === 'Enter') { exec(input); setInput('') }
    else if (e.key === 'ArrowUp') { const i=Math.min(hi+1,hist.length-1); setHi(i); setInput(hist[i]||'') }
    else if (e.key === 'ArrowDown') { const i=Math.max(hi-1,-1); setHi(i); setInput(i===-1?'':hist[i]) }
    else if (e.key === 'Tab') { e.preventDefault(); const keys=Object.keys(TERMINAL_CMDS); const match=keys.find(k=>k.startsWith(input)); if(match)setInput(match) }
  }

  return (
    <div className="term" style={{flex:1,display:'flex',flexDirection:'column',overflow:'hidden'}} onClick={()=>inputRef.current?.focus()}>
      <div className="term-body" style={{flex:1,overflowY:'auto'}}>
        {lines.map((l,i)=>(
          <pre key={i} className={`term-line ${l.type||''}`}>{l.text}</pre>
        ))}
        <div style={{display:'flex',alignItems:'center',gap:6,marginTop:2}}>
          <span className="term-prompt">pradnya@os:~$</span>
          <input ref={inputRef} className="term-input" value={input}
            onChange={e=>setInput(e.target.value)} onKeyDown={onKey}
            spellCheck={false} autoComplete="off" autoCapitalize="off"/>
        </div>
        <div ref={bottomRef}/>
      </div>
    </div>
  )
}
