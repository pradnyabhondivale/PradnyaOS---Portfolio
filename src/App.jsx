import { useState, useEffect, useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Cursor from './components/ui/Cursor'
import Window from './components/os/Window'
import HomeWindow from './components/windows/HomeWindow'
import AIWindow from './components/windows/AIWindow'
import ProjectsWindow from './components/windows/ProjectsWindow'
import BrainWindow from './components/windows/BrainWindow'
import TerminalWindow from './components/windows/TerminalWindow'
import TimelineWindow from './components/windows/TimelineWindow'
import AwardsWindow from './components/windows/AwardsWindow'
import ContactWindow from './components/windows/ContactWindow'
import ResumeWindow from './components/windows/ResumeWindow'
import SkillsWin from './components/windows/SkillsWin'
import { useWindows } from './hooks/useWindows'
import { APPS } from './data/portfolio'

const KONAMI = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a']

/* ── Boot Screen ── */
function BootScreen({ onDone }) {
  const [pct, setPct] = useState(0)
  const [msgI, setMsgI] = useState(0)
  const msgs = [
    'PradnyaOS v5.0 booting...',
    'Loading neural interface...',
    'Calibrating Pradnya AI...',
    'Mounting projects/...',
    'Loading resume.pdf...',
    'Boot complete ✓',
  ]
  useEffect(() => {
    let i = 0
    const t = setInterval(() => {
      i++
      setPct(Math.min(i * 5, 100))
      setMsgI(Math.min(Math.floor(i / 4), msgs.length - 1))
      if (i >= 20) { clearInterval(t); setTimeout(onDone, 500) }
    }, 60)
    return () => clearInterval(t)
  }, [])

  return (
    <motion.div exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.5 }}
      style={{ position:'fixed', inset:0, background:'#0a0a0f', zIndex:99999, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center' }}>
      <motion.div initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.5 }}
        style={{ textAlign: 'center' }}>
        <div style={{ fontSize: 68, marginBottom: '1.5rem' }}>💻</div>
        <div style={{ fontFamily:"'JetBrains Mono',monospace", fontSize: 22, fontWeight: 700, color: '#4ade80', letterSpacing: '.06em', marginBottom: 6 }}>
          PradnyaOS v5.0
        </div>
        <div style={{ fontFamily:"'JetBrains Mono',monospace", fontSize: 12, color: 'rgba(255,255,255,.3)', marginBottom: '2rem' }}>
          Digital Twin Portfolio · Pradnya Bhondivale
        </div>
        <div style={{ width: 220, height: 2, background: 'rgba(255,255,255,.07)', borderRadius: 1, margin: '0 auto 12px', overflow: 'hidden' }}>
          <motion.div animate={{ width: `${pct}%` }} transition={{ duration: 0.08 }}
            style={{ height: '100%', background: 'linear-gradient(90deg,#4ade80,#60a5fa)', borderRadius: 1 }} />
        </div>
        <div style={{ fontFamily:"'JetBrains Mono',monospace", fontSize: 11, color: 'rgba(74,222,128,.7)', minHeight: 18 }}>
          {msgs[msgI]}
        </div>
      </motion.div>
    </motion.div>
  )
}

/* ── Dev Mode Overlay ── */
function DevModeOverlay({ onClose }) {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="devmode-overlay" onClick={onClose}>
      <motion.div initial={{ scale: 0.88, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.88 }}
        className="devmode-panel" onClick={e => e.stopPropagation()}>
        <div style={{ fontFamily:"'JetBrains Mono',monospace", color: '#4ade80', fontSize: 16, fontWeight: 700, marginBottom: '1rem' }}>🔓 DEV MODE</div>
        <pre style={{ fontFamily:"'JetBrains Mono',monospace", fontSize: 12, color: 'rgba(74,222,128,.8)', lineHeight: 1.75, whiteSpace: 'pre-wrap' }}>
{`OS:           PradnyaOS 5.0
BUILT WITH:   React 18 + Framer Motion + Vite
RENDER:       60fps, GPU-composited
WINDOWS:      Draggable, zIndex managed
AI:           Context-aware intent NLP
EASTER EGGS:  8+ hidden
KONAMI CODE:  ↑↑↓↓←→←→BA
DEV TOGGLE:   Shift + D
TERMINAL TAB: autocomplete enabled

// Made by Pradnya Bhondivale
// VJTI Mumbai · B.Tech CSE · 2025`}
        </pre>
        <button onClick={onClose} data-h
          style={{ marginTop: '1rem', width: '100%', padding: '8px', background: 'rgba(74,222,128,.1)', border: '1px solid rgba(74,222,128,.3)', color: '#4ade80', fontFamily:"'JetBrains Mono',monospace", fontSize: 12, borderRadius: 6, cursor: 'pointer' }}>
          CLOSE [Shift+D]
        </button>
      </motion.div>
    </motion.div>
  )
}

/* ── Confetti ── */
function Confetti({ onDone }) {
  useEffect(() => { setTimeout(onDone, 1800) }, [])
  const items = Array.from({ length: 24 }, (_, i) => ({
    id: i, x: Math.random() * 100, delay: Math.random() * 0.5,
    e: ['🎉','🏆','⭐','🚀','💡','🎓','🥚','🎮'][i % 8],
  }))
  return (
    <div style={{ position:'fixed', inset:0, pointerEvents:'none', zIndex:9999, overflow:'hidden' }}>
      {items.map(p => (
        <div key={p.id} style={{ position:'absolute', left:`${p.x}%`, top:'10%', fontSize:18, animation:`confetti-drop .9s ${p.delay}s ease-in forwards` }}>
          {p.e}
        </div>
      ))}
    </div>
  )
}

/* ── Clock ── */
function Clock({ onEaster }) {
  const [t, setT] = useState(new Date())
  const [clicks, setClicks] = useState(0)
  const [tip, setTip] = useState(false)
  useEffect(() => { const i = setInterval(() => setT(new Date()), 1000); return () => clearInterval(i) }, [])
  const click = () => {
    const n = clicks + 1; setClicks(n)
    if (n >= 3) { setTip(true); setClicks(0); onEaster?.(); setTimeout(() => setTip(false), 3000) }
  }
  const p = n => String(n).padStart(2, '0')
  return (
    <div data-h onClick={click} style={{ cursor:'pointer', position:'relative', padding:'4px 6px' }}>
      <span style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:11, color:'rgba(255,255,255,.35)' }}>
        {p(t.getHours())}:{p(t.getMinutes())}:{p(t.getSeconds())}
      </span>
      <AnimatePresence>
        {tip && (
          <motion.div initial={{ opacity:0, y:6 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0 }}
            style={{ position:'absolute', top:'calc(100% + 4px)', right:0, background:'#0a0a0f', border:'1px solid rgba(74,222,128,.3)', padding:'5px 10px', borderRadius:6, whiteSpace:'nowrap', fontFamily:"'JetBrains Mono',monospace", fontSize:10, color:'#4ade80', zIndex:100 }}>
            🥚 Clock Easter egg found!
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

/* ── Window content map ── */
const WIN_MAP = {
  home:     p => <HomeWindow {...p} />,
  skills:   p => <SkillsWin {...p} />,
  about:    p => <AIWindow {...p} />,
  projects: p => <ProjectsWindow {...p} />,
  brain:    p => <BrainWindow {...p} />,
  terminal: p => <TerminalWindow {...p} />,
  timeline: p => <TimelineWindow {...p} />,
  awards:   p => <AwardsWindow {...p} />,
  contact:  p => <ContactWindow {...p} />,
  resume:   p => <ResumeWindow {...p} />,
}

/* ── Main App ── */
export default function App() {
  const [booting, setBooting]   = useState(true)
  const [devMode, setDevMode]   = useState(false)
  const [confetti, setConfetti] = useState(false)
  const [activeWin, setActiveWin] = useState(null)
  const { windows, open, close, focus, move, toggleMin } = useWindows()
  const konamiSeq = useRef([])

  /* Konami + Shift+D */
  useEffect(() => {
    const kd = e => {
      if (e.shiftKey && e.key === 'D') { setDevMode(d => !d); return }
      konamiSeq.current = [...konamiSeq.current, e.key].slice(-10)
      if (JSON.stringify(konamiSeq.current) === JSON.stringify(KONAMI)) {
        setConfetti(true)
        setDevMode(true)
        konamiSeq.current = []
      }
    }
    window.addEventListener('keydown', kd)
    return () => window.removeEventListener('keydown', kd)
  }, [])

  const openApp = useCallback(appId => {
    const app = APPS.find(a => a.id === appId)
    if (app) { open(app); setActiveWin(appId); focus(appId) }
  }, [open, focus])

  /* After boot — open Home + About automatically */
  const handleBootDone = () => {
    setBooting(false)
    setTimeout(() => openApp('home'), 300)
    setTimeout(() => openApp('about'), 600)
  }

  const sharedProps = {
    activeWindow: activeWin,
    onOpen: openApp,
    onDevMode: () => setDevMode(true),
    onEasterEgg: () => setConfetti(true),
  }

  return (
    <>
      <Cursor />
      <div className="scanln" />

      <AnimatePresence>
        {booting   && <BootScreen key="boot" onDone={handleBootDone} />}
        {devMode   && <DevModeOverlay key="dev" onClose={() => setDevMode(false)} />}
        {confetti  && <Confetti key="conf" onDone={() => setConfetti(false)} />}
      </AnimatePresence>

      {!booting && (
        <div style={{ display:'flex', flexDirection:'column', height:'100vh', position:'relative' }}>
          <div className="wallpaper" />
          {/* Rich desktop background */}
          <div className="wallpaper-extras">
            <div className="bg-aurora" />
            <div className="bg-stars" />
            <div className="bg-orb bg-orb-1" />
            <div className="bg-orb bg-orb-2" />
            <div className="bg-orb bg-orb-3" />
            <div className="bg-orb bg-orb-4" />
            <div className="bg-streak" />
            <div className="bg-vignette" />
            <div className="bg-horizon" />
          </div>

          {/* ── Taskbar ── */}
          <div className="taskbar" style={{ zIndex: 20 }}>
            <div className="tb-logo">PradnyaOS</div>
            <div style={{ width:1, height:18, background:'rgba(255,255,255,.08)' }} />

            {/* Open window indicators */}
            <div style={{ display:'flex', gap:4, flex:1, overflow:'hidden' }}>
              {windows.map(w => (
                <button key={w.id} onClick={() => toggleMin(w.id)} data-h
                  className="tb-win-btn"
                  style={{
                    background:   w.minimized ? 'rgba(255,255,255,.04)' : 'rgba(74,222,128,.08)',
                    borderColor:  w.minimized ? 'rgba(255,255,255,.08)' : 'rgba(74,222,128,.25)',
                    color:        w.minimized ? 'rgba(255,255,255,.4)'  : '#4ade80',
                    maxWidth: 100, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap',
                  }}>
                  {w.icon}
                  <span style={{ fontSize:9, overflow:'hidden', textOverflow:'ellipsis' }}>
                    {w.title.replace(w.icon + ' ', '')}
                  </span>
                </button>
              ))}
            </div>

            <Clock onEaster={() => setConfetti(true)} />

            <button onClick={() => setDevMode(d => !d)} data-h
              style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:9, padding:'2px 7px',
                background: devMode ? 'rgba(74,222,128,.12)' : 'transparent',
                border: '1px solid rgba(255,255,255,.08)',
                color: devMode ? '#4ade80' : 'rgba(255,255,255,.3)',
                borderRadius: 4, cursor:'pointer' }}>
              DEV
            </button>
          </div>

          {/* ── Desktop ── */}
          <div className="desktop" style={{ flex:1, position:'relative', overflow:'hidden' }}>

            {/* Desktop icons — left column */}
            <div style={{ display:'flex', flexDirection:'column', padding:'0 0 120px' }}>
              <div style={{ display:'grid', gridTemplateColumns:'repeat(2,72px)', gap:6 }}>
                {APPS.map(app => (
                  <motion.div key={app.id} onClick={() => openApp(app.id)} data-h
                    whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.94 }}
                    style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:5, padding:'10px 6px', cursor:'pointer', borderRadius:10, transition:'background .15s' }}
                    onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,.05)'}
                    onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                    <div style={{ fontSize:28, filter:'drop-shadow(0 2px 6px rgba(0,0,0,.5))' }}>{app.icon}</div>
                    <span style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:9, color:'rgba(255,255,255,.7)', textAlign:'center', lineHeight:1.3 }}>
                      {app.label}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Draggable windows */}
            {windows.map(win => {
              const Content = WIN_MAP[win.id]
              if (!Content) return null
              return (
                <Window key={win.id} win={win} onClose={close} onFocus={id => { focus(id); setActiveWin(id) }} onMove={move}>
                  {Content(sharedProps)}
                </Window>
              )
            })}
          </div>

          {/* ── Dock ── */}
          <div className="dock" style={{ position:'absolute', bottom:'1rem', left:'50%', transform:'translateX(-50%)', zIndex:10 }}>
            {APPS.map(app => (
              <div key={app.id}
                className={`dock-icon ${windows.some(w => w.id === app.id && !w.minimized) ? 'open' : ''}`}
                onClick={() => openApp(app.id)} data-h
                style={{ borderColor: windows.some(w => w.id === app.id) ? `${app.color}30` : 'transparent' }}>
                {app.icon}
                <div className="dock-tip">{app.label}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  )
}