import { useState, useCallback } from 'react'

let Z = 100

// Each app gets a deterministic starting position so they spread naturally
const DEFAULT_POSITIONS = {
  home:     { x: 120, y: 80,  w: 700, h: 500 },
  about:    { x: 860, y: 90,  w: 380, h: 480 },
  projects: { x: 200, y: 120, w: 680, h: 500 },
  skills:   { x: 320, y: 100, w: 600, h: 480 },
  brain:    { x: 160, y: 90,  w: 740, h: 520 },
  terminal: { x: 280, y: 140, w: 640, h: 400 },
  timeline: { x: 240, y: 100, w: 620, h: 500 },
  awards:   { x: 300, y: 110, w: 660, h: 480 },
  contact:  { x: 260, y: 120, w: 680, h: 500 },
  resume:   { x: 180, y: 80,  w: 720, h: 540 },
  creative: { x: 220, y: 90,  w: 700, h: 520 },
}

function clamp(val, min, max) {
  return Math.max(min, Math.min(max, val))
}

export function useWindows() {
  const [windows, setWindows] = useState([])

  const open = useCallback((app) => {
    setWindows(prev => {
      // If already open, just bring to front and unminimize
      const exists = prev.find(w => w.id === app.id)
      if (exists) {
        return prev.map(w =>
          w.id === app.id ? { ...w, minimized: false, z: ++Z } : w
        )
      }

      const isMobile = window.innerWidth < 768
      const vw = window.innerWidth
      const vh = window.innerHeight

      if (isMobile) {
        return [...prev, {
          id: app.id, title: `${app.icon} ${app.label}`, icon: app.icon,
          x: 0, y: 50,
          w: vw, h: vh - 50,
          minimized: false, z: ++Z,
        }]
      }

      // Use the app's natural position, then offset by how many
      // windows are already open (so they cascade visibly)
      const base = DEFAULT_POSITIONS[app.id] || { x: 100, y: 80, w: 620, h: 480 }
      const openCount = prev.filter(w => !w.minimized).length
      const cascade = openCount * 30   // each new window shifts 30px right+down

      // Clamp so window stays on screen
      const maxX = vw - base.w
      const maxY = vh - base.h - 50   // 50 for taskbar
      const x = clamp(base.x + cascade, 0, Math.max(0, maxX))
      const y = clamp(base.y + cascade, 60, Math.max(60, maxY))

      return [...prev, {
        id: app.id, title: `${app.icon} ${app.label}`, icon: app.icon,
        x, y, w: base.w, h: base.h,
        minimized: false, z: ++Z,
      }]
    })
  }, [])

  const close     = useCallback(id => setWindows(p => p.filter(w => w.id !== id)), [])
  const focus     = useCallback(id => setWindows(p => p.map(w => w.id === id ? { ...w, z: ++Z } : w)), [])
  const move      = useCallback((id, x, y) => setWindows(p => p.map(w => w.id === id ? { ...w, x, y } : w)), [])
  const toggleMin = useCallback(id => setWindows(p => p.map(w => w.id === id ? { ...w, minimized: !w.minimized } : w)), [])

  return { windows, open, close, focus, move, toggleMin }
}
