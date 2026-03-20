import { useState, useRef, useEffect } from 'react'
import { TERMINAL_DB, ME } from '../../data/portfolio'

const BOOT = `PradnyaOS v5.0 — Terminal Emulator
Copyright © 2025 Pradnya Bhondivale · VJTI Mumbai
Type 'help' for commands · ↑↓ for history · 🥚 easter eggs hidden

─────────────────────────────────────────────────────`

export default function TerminalWin({ onEaster }) {
  const [lines, setLines] = useState([{ t: BOOT, c: 'info' }])
  const [inp, setInp] = useState('')
  const [hist, setHist] = useState([])
  const [hi, setHi] = useState(-1)
  const inputRef = useRef(null)
  const endRef = useRef(null)

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }) }, [lines])
  useEffect(() => { inputRef.current?.focus() }, [])

  const run = cmd => {
    const c = cmd.trim()
    if (!c) return
    setHist(h => [c, ...h.slice(0, 49)])
    setHi(-1)
    const nl = [{ t: `pradnya@os:~$ ${c}`, c: 'cmd' }]
    const lower = c.toLowerCase()
    if (lower === 'clear') { setLines([]); return }
    const resp = TERMINAL_DB[lower] || TERMINAL_DB[c]
    if (resp) {
      if (resp === '__CLEAR__') { setLines([]); return }
      nl.push({ t: resp, c: 'ok' })
      const easterCmds = ['whoami','matrix','sudo make me a sandwich','ls -la secrets','cat .hidden','easter']
      if (easterCmds.includes(lower)) onEaster?.(lower)
    } else {
      nl.push({ t: `bash: ${c}: command not found\nTip: type 'help' to see all commands`, c: 'err' })
    }
    setLines(p => [...p, ...nl])
  }

  const onKey = e => {
    if (e.key === 'Enter') { run(inp); setInp('') }
    else if (e.key === 'ArrowUp') { const i = Math.min(hi+1, hist.length-1); setHi(i); setInp(hist[i]||'') }
    else if (e.key === 'ArrowDown') { const i = Math.max(hi-1,-1); setHi(i); setInp(i===-1?'':hist[i]) }
    else if (e.key === 'Tab') { e.preventDefault()
      const cmds = Object.keys(TERMINAL_DB).filter(k=>k.startsWith(inp)&&k!=='clear'&&k!=='__CLEAR__')
      if (cmds.length===1) setInp(cmds[0])
    }
  }

  const colors = { cmd:'#e2e8f0', err:'#f43f5e', info:'#60a5fa', ok:'#a3e635', muted:'rgba(255,255,255,.28)' }

  return (
    <div className="term" style={{flex:1,display:'flex',flexDirection:'column',overflow:'hidden'}} onClick={()=>inputRef.current?.focus()}>
      <div className="term-body" style={{flex:1,overflowY:'auto'}}>
        {lines.map((l,i)=>(
          <pre key={i} className="t-line" style={{color:colors[l.c]||'#a3e635',whiteSpace:'pre-wrap',wordBreak:'break-word',fontSize:'12px',lineHeight:1.7,fontFamily:"'JetBrains Mono',monospace"}}>
            {l.t}
          </pre>
        ))}
        <div style={{display:'flex',alignItems:'center',gap:'6px',marginTop:'2px'}}>
          <span className="t-prompt" style={{fontFamily:"'JetBrains Mono',monospace",fontSize:'12px',flexShrink:0}}>pradnya@os:~$</span>
          <input ref={inputRef} className="t-inp" value={inp} onChange={e=>setInp(e.target.value)} onKeyDown={onKey}
            style={{fontFamily:"'JetBrains Mono',monospace",fontSize:'12px',lineHeight:'1.7',flex:1,background:'transparent',border:'none',outline:'none',color:'#e2e8f0',caretColor:'#4ade80'}}
            spellCheck={false} autoComplete="off" autoCorrect="off" autoCapitalize="off"/>
        </div>
        <div ref={endRef}/>
      </div>
    </div>
  )
}
