import { useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function DraggableWindow({ win, onClose, onFocus, onMove, onResize, children, accentColor }) {
  const drag = useRef(false)
  const resizing = useRef(false)
  const o = useRef({})

  useEffect(() => {
    const mm = e => {
      if (drag.current) {
        onMove(win.id, Math.max(0, o.current.wx + e.clientX - o.current.mx), Math.max(48, o.current.wy + e.clientY - o.current.my))
      }
      if (resizing.current) {
        onResize(win.id, Math.max(300, o.current.ww + e.clientX - o.current.mx), Math.max(200, o.current.wh + e.clientY - o.current.my))
      }
    }
    const mu = () => { drag.current = false; resizing.current = false }
    window.addEventListener('mousemove', mm)
    window.addEventListener('mouseup', mu)
    return () => { window.removeEventListener('mousemove', mm); window.removeEventListener('mouseup', mu) }
  }, [win.id, onMove, onResize])

  const startDrag = e => {
    if (e.target.closest('.tb-dot')) return
    drag.current = true
    o.current = { mx: e.clientX, my: e.clientY, wx: win.x, wy: win.y }
    onFocus(win.id)
    e.preventDefault()
  }

  const startResize = e => {
    resizing.current = true
    o.current = { mx: e.clientX, my: e.clientY, ww: win.w, wh: win.h }
    e.preventDefault(); e.stopPropagation()
  }

  const accent = accentColor || 'rgba(74,222,128,.12)'

  return (
    <AnimatePresence>
      {!win.minimized && (
        <motion.div
          key={win.id}
          initial={{ opacity: 0, scale: .88, y: 18, filter: 'blur(6px)' }}
          animate={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
          exit={{ opacity: 0, scale: .88, y: 12, filter: 'blur(4px)' }}
          transition={{ type: 'spring', stiffness: 380, damping: 28 }}
          className="os-win"
          style={{ left: win.x, top: win.y, width: win.w, height: win.h, zIndex: win.z, '--accent': accent }}
          onMouseDown={() => onFocus(win.id)}
        >
          <div className="win-tb" onMouseDown={startDrag}>
            <div className="tb-dot cls" onClick={e=>{e.stopPropagation();onClose(win.id)}} data-h title="Close"/>
            <div className="tb-dot min" data-h title="Minimise"/>
            <div className="tb-dot max" data-h title="Maximise"/>
            <div className="win-title">{win.title}</div>
          </div>
          <div className="win-body">{children}</div>
          <div className="resize-handle" onMouseDown={startResize}/>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
