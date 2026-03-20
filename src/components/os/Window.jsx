import { useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Window({ win, onClose, onFocus, onMove, children }) {
  const dragging  = useRef(false)
  const origin    = useRef({ mx: 0, my: 0, wx: 0, wy: 0 })

  const startDrag = e => {
    // Don't drag if clicking a control element
    if (e.target.closest('.win-dot, button, input, textarea, select, a, [data-h]')) return
    dragging.current = true
    origin.current = { mx: e.clientX, my: e.clientY, wx: win.x, wy: win.y }
    onFocus(win.id)
    e.preventDefault()
  }

  useEffect(() => {
    const onMouseMove = e => {
      if (!dragging.current) return
      const x = Math.max(0, origin.current.wx + e.clientX - origin.current.mx)
      const y = Math.max(50, origin.current.wy + e.clientY - origin.current.my)
      onMove(win.id, x, y)
    }
    const onMouseUp = () => { dragging.current = false }

    window.addEventListener('mousemove', onMouseMove)
    window.addEventListener('mouseup',   onMouseUp)
    return () => {
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('mouseup',   onMouseUp)
    }
  }, [win.id, onMove])

  return (
    <AnimatePresence>
      {!win.minimized && (
        <motion.div
          key={win.id}
          initial={{ opacity: 0, scale: 0.88, y: 24 }}
          animate={{ opacity: 1, scale: 1,    y: 0  }}
          exit={{    opacity: 0, scale: 0.88,  y: 24 }}
          transition={{ type: 'spring', stiffness: 360, damping: 30 }}
          className="os-win"
          style={{
            position: 'absolute',
            left:   win.x,
            top:    win.y,
            width:  win.w,
            height: win.h,
            zIndex: win.z,
          }}
          onMouseDown={() => onFocus(win.id)}
        >
          {/* Title bar — drag handle */}
          <div className="win-bar" onMouseDown={startDrag}>
            <div className="win-dot x" onMouseDown={e => e.stopPropagation()} onClick={() => onClose(win.id)} data-h />
            <div className="win-dot m" onMouseDown={e => e.stopPropagation()} data-h />
            <div className="win-dot z" onMouseDown={e => e.stopPropagation()} data-h />
            <div className="win-title-label">{win.title}</div>
          </div>

          {/* Content */}
          <div style={{ flex: 1, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
            {children}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
