import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CREATIVE } from '../../data/portfolio'

const ART_TABS = [
  { id: 'all',        label: 'All',         icon: '🖼️', color: '#f472b6' },
  { id: 'photograph', label: 'Photography', icon: '📷', color: '#60a5fa' },
  { id: 'painting',   label: 'Paintings',   icon: '🎨', color: '#c084fc' },
  { id: 'drawing',    label: 'Drawings',    icon: '✏️', color: '#fbbf24' },
]

const MAIN_TABS = [
  { id: 'writing', label: 'Writing',      icon: '✍️' },
  { id: 'art',     label: 'Art & Photos', icon: '🎨' },
]

/* ── Image Lightbox for poem photos ── */
function ImageLightbox({ src, title, onClose }) {
  return (
    <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}
      onClick={onClose}
      style={{
        position:'fixed', inset:0, zIndex:9999,
        background:'rgba(0,0,0,.95)', backdropFilter:'blur(28px)',
        display:'flex', alignItems:'center', justifyContent:'center',
        padding:'2rem',
      }}>
      <motion.div initial={{ scale:0.85, y:20 }} animate={{ scale:1, y:0 }}
        exit={{ scale:0.85 }}
        onClick={e => e.stopPropagation()}
        style={{ maxWidth:520, width:'100%', textAlign:'center' }}>
        <img src={src} alt={title}
          style={{
            maxWidth:'100%', maxHeight:'75vh', objectFit:'contain',
            borderRadius:12, border:'1px solid rgba(255,255,255,.12)',
            boxShadow:'0 24px 60px rgba(0,0,0,.7)',
          }} />
        <div style={{ marginTop:12, fontFamily:"'JetBrains Mono',monospace",
          fontSize:11, color:'rgba(255,255,255,.35)' }}>
          {title} · click outside to close
        </div>
      </motion.div>
    </motion.div>
  )
}

/* ── Poem card with handwritten photo ── */
function PoemCard({ poem, index, onImageClick }) {
  const [expanded, setExpanded] = useState(false)
  const lines = poem.text.split('\n')
  const preview = lines.slice(0, 4).join('\n')
  const hasMore = lines.length > 4

  return (
    <motion.div
      initial={{ opacity:0, y:16 }}
      animate={{ opacity:1, y:0 }}
      transition={{ delay: index * 0.07 }}
      style={{
        background:'rgba(255,255,255,.025)',
        border:`1px solid ${expanded ? poem.color + '40' : 'rgba(255,255,255,.07)'}`,
        borderRadius:12,
        borderLeft:`3px solid ${poem.color}`,
        overflow:'hidden',
        transition:'border-color .2s',
      }}>

      {/* ── Handwritten image thumbnail ── */}
      {poem.image && (
        <motion.div
          onClick={() => onImageClick(poem.image, poem.title)}
          whileHover={{ scale:1.01 }}
          whileTap={{ scale:0.99 }}
          data-h
          style={{
            cursor:'pointer', position:'relative',
            height:200, overflow:'hidden',
            borderBottom:`1px solid rgba(255,255,255,.06)`,
          }}>
          <img src={poem.image} alt={poem.title}
            style={{ width:'100%', height:'100%', objectFit:'cover',
              objectPosition:'center top', display:'block',
              filter:'brightness(0.92) contrast(1.05)',
            }} />
          {/* overlay hint */}
          <div style={{
            position:'absolute', inset:0,
            background:'linear-gradient(to bottom, transparent 50%, rgba(0,0,0,.7) 100%)',
            display:'flex', alignItems:'flex-end', padding:'10px 12px',
          }}>
            <span style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:9,
              color:'rgba(255,255,255,.5)', letterSpacing:'.08em' }}>
              🔍 tap to enlarge
            </span>
          </div>
        </motion.div>
      )}

      {/* ── Card body ── */}
      <div style={{ padding:'14px 16px' }}>
        {/* header */}
        <div style={{ display:'flex', alignItems:'flex-start',
          justifyContent:'space-between', gap:10, marginBottom:10 }}>
          <div>
            <div style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:13,
              fontWeight:700, color:'#fff', marginBottom:3 }}>{poem.title}</div>
            {poem.occasion && (
              <div style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:9,
                color: poem.color + 'cc', letterSpacing:'.06em' }}>{poem.occasion}</div>
            )}
          </div>
          <div style={{ display:'flex', gap:5, flexShrink:0, alignItems:'center' }}>
            {poem.lang && (
              <span style={{ padding:'2px 8px', borderRadius:20,
                background: poem.color + '15',
                border:`1px solid ${poem.color}35`,
                fontFamily:"'JetBrains Mono',monospace", fontSize:9,
                color: poem.color }}>
                {poem.lang}
              </span>
            )}
            <span style={{ fontSize:17 }}>{poem.mood || '✍️'}</span>
          </div>
        </div>

        {/* poem text */}
        <div style={{
          fontFamily:"'JetBrains Mono',monospace", fontSize:12.5,
          lineHeight:2, color:'rgba(221,226,238,.75)',
          whiteSpace:'pre-line',
          borderTop:`1px solid rgba(255,255,255,.05)`,
          paddingTop:10, position:'relative', overflow:'hidden',
        }}>
          <AnimatePresence initial={false}>
            <motion.div
              key={expanded ? 'full' : 'preview'}
              initial={{ opacity:0 }} animate={{ opacity:1 }}
              exit={{ opacity:0 }} transition={{ duration:.18 }}>
              {expanded ? poem.text : preview}
            </motion.div>
          </AnimatePresence>

          {!expanded && hasMore && (
            <div style={{
              position:'absolute', bottom:0, left:0, right:0, height:32,
              background:'linear-gradient(transparent, rgba(10,10,15,.97))',
              pointerEvents:'none',
            }} />
          )}
        </div>

        {/* expand button */}
        {hasMore && (
          <motion.button
            onClick={() => setExpanded(e => !e)}
            whileTap={{ scale:.97 }}
            data-h
            style={{
              marginTop:10, width:'100%', padding:'7px',
              background: expanded ? 'rgba(255,255,255,.04)' : poem.color + '10',
              border:`1px solid ${expanded ? 'rgba(255,255,255,.08)' : poem.color + '30'}`,
              borderRadius:7, cursor:'pointer',
              fontFamily:"'JetBrains Mono',monospace", fontSize:10,
              color: expanded ? 'rgba(255,255,255,.3)' : poem.color,
              transition:'all .2s',
            }}>
            {expanded ? '↑ Show less' : '↓ Read full poem'}
          </motion.button>
        )}
      </div>
    </motion.div>
  )
}

/* ── Art card ── */
function ArtCard({ art, index, onClick }) {
  const [hov, setHov] = useState(false)
  const tab = ART_TABS.find(t => t.id === art.category) || ART_TABS[1]
  return (
    <motion.div
      initial={{ opacity:0, y:14 }} animate={{ opacity:1, y:0 }}
      transition={{ delay: index * 0.05 }}
      whileHover={{ scale:1.03, y:-3 }} whileTap={{ scale:.97 }}
      onClick={() => onClick(art)}
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      data-h
      style={{
        cursor:'pointer', borderRadius:10, overflow:'hidden', aspectRatio:'4/3',
        position:'relative',
        border:`1px solid ${hov ? tab.color+'50' : 'rgba(255,255,255,.07)'}`,
        background:'rgba(255,255,255,.03)',
        transition:'border-color .2s, box-shadow .2s',
        boxShadow: hov ? `0 6px 20px ${tab.color}15` : 'none',
      }}>
      {art.file ? (
        <img src={art.file} alt={art.title}
          style={{ width:'100%', height:'100%', objectFit:'cover', display:'block' }} />
      ) : (
        <div style={{
          width:'100%', height:'100%', display:'flex', flexDirection:'column',
          alignItems:'center', justifyContent:'center', gap:8,
          background:`linear-gradient(135deg,${tab.color}08,${tab.color}03)`,
        }}>
          <div style={{ fontSize:32 }}>{tab.icon}</div>
          <div style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:10,
            color:'rgba(255,255,255,.22)', textAlign:'center', padding:'0 10px' }}>
            {art.title}
          </div>
          <div style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:9,
            color: tab.color+'70' }}>Add to public/art/</div>
        </div>
      )}
      <div style={{
        position:'absolute', top:7, left:7, padding:'2px 7px', borderRadius:20,
        background:'rgba(0,0,0,.65)', backdropFilter:'blur(6px)',
        border:`1px solid ${tab.color}40`,
        fontFamily:"'JetBrains Mono',monospace", fontSize:8, color: tab.color,
      }}>
        {tab.icon} {tab.label}
      </div>
    </motion.div>
  )
}

/* ── Art lightbox ── */
function ArtLightbox({ art, onClose }) {
  const tab = ART_TABS.find(t => t.id === art.category) || ART_TABS[1]
  return (
    <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}
      onClick={onClose}
      style={{
        position:'fixed', inset:0, zIndex:9999,
        background:'rgba(0,0,0,.93)', backdropFilter:'blur(24px)',
        display:'flex', alignItems:'center', justifyContent:'center', padding:'2rem',
      }}>
      <motion.div initial={{ scale:.85, y:20 }} animate={{ scale:1, y:0 }}
        exit={{ scale:.85 }} onClick={e => e.stopPropagation()}
        style={{ maxWidth:760, width:'100%', textAlign:'center' }}>
        {art.file
          ? <img src={art.file} alt={art.title}
              style={{ maxWidth:'100%', maxHeight:'65vh', objectFit:'contain',
                borderRadius:10, border:`1px solid ${tab.color}30` }} />
          : <div style={{ padding:'4rem', background:'rgba(255,255,255,.03)',
              borderRadius:12, border:`1px solid ${tab.color}25` }}>
              <div style={{ fontSize:52, marginBottom:12 }}>{tab.icon}</div>
              <p style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:11,
                color:'rgba(255,255,255,.32)' }}>
                Add image to <code style={{ color:tab.color }}>public/art/</code>
              </p>
            </div>
        }
        <div style={{ marginTop:10, fontFamily:"'JetBrains Mono',monospace",
          fontSize:11, color:'rgba(255,255,255,.3)' }}>
          {art.title} · click outside to close
        </div>
      </motion.div>
    </motion.div>
  )
}

/* ══════════════════════════════════════════════ */
export default function CreativeWindow() {
  const [mainTab,   setMainTab]   = useState('writing')
  const [artFilter, setArtFilter] = useState('all')
  const [artLbox,   setArtLbox]   = useState(null)
  const [poemImg,   setPoemImg]   = useState(null) // { src, title }

  const artworks = CREATIVE.artworks || []
  const poems    = CREATIVE.poems    || []
  const filteredArt = artFilter === 'all'
    ? artworks
    : artworks.filter(a => a.category === artFilter)

  return (
    <div style={{ flex:1, overflowY:'auto', padding:'1.25rem' }}>

      {/* ── Header ── */}
      <div style={{ marginBottom:'1rem' }}>
        <div style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:10,
          color:'rgba(244,114,182,.5)', letterSpacing:'.22em', marginBottom:4 }}>
          // BEYOND CODE
        </div>
        <h2 style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:20,
          fontWeight:700, color:'#fff', margin:'0 0 8px' }}>
          {CREATIVE.title} 🎨
        </h2>
        <p style={{ fontFamily:'Inter,sans-serif', fontSize:12.5,
          color:'rgba(221,226,238,.48)', lineHeight:1.7, maxWidth:560, margin:0,
          padding:'9px 14px', background:'rgba(244,114,182,.04)',
          borderLeft:'3px solid rgba(244,114,182,.35)',
          borderRadius:'0 6px 6px 0' }}>
          {CREATIVE.tagline}
        </p>
      </div>

      {/* ── Connections ── */}
      <div style={{ marginBottom:'1rem' }}>
        <div style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:10,
          color:'rgba(255,255,255,.22)', letterSpacing:'.2em', marginBottom:8 }}>
          // HOW CREATIVITY SHAPES MY WORK
        </div>
        <div style={{ display:'flex', flexDirection:'column', gap:6 }}>
          {CREATIVE.connection.map((item, i) => (
            <motion.div key={i}
              initial={{ opacity:0, x:-10 }} animate={{ opacity:1, x:0 }}
              transition={{ delay: i * 0.08 }}
              style={{ display:'flex', alignItems:'center', gap:11, padding:'8px 12px',
                background:'rgba(255,255,255,.025)',
                border:'1px solid rgba(255,255,255,.07)', borderRadius:9 }}>
              <span style={{ fontSize:18, flexShrink:0 }}>{item.icon}</span>
              <div style={{ flex:1, minWidth:0 }}>
                <div style={{ display:'flex', alignItems:'center', gap:6,
                  marginBottom:2, flexWrap:'wrap' }}>
                  <span style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:11,
                    fontWeight:700, color:'#f472b6' }}>{item.hobby}</span>
                  <span style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:10,
                    color:'rgba(255,255,255,.2)' }}>→</span>
                  <span style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:11,
                    color:'#4ade80' }}>{item.skill}</span>
                </div>
                <p style={{ fontFamily:'Inter,sans-serif', fontSize:11,
                  color:'rgba(221,226,238,.36)', lineHeight:1.5, margin:0 }}>
                  {item.detail}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* ── Main tab switcher ── */}
      <div style={{ display:'flex', gap:3, marginBottom:14,
        background:'rgba(255,255,255,.03)', border:'1px solid rgba(255,255,255,.07)',
        borderRadius:10, padding:3, width:'fit-content' }}>
        {MAIN_TABS.map(t => (
          <motion.button key={t.id} onClick={() => setMainTab(t.id)}
            whileTap={{ scale:.96 }} data-h
            style={{
              padding:'6px 16px', borderRadius:8,
              background: mainTab === t.id ? 'rgba(244,114,182,.12)' : 'transparent',
              border: mainTab === t.id ? '1px solid rgba(244,114,182,.3)' : '1px solid transparent',
              color: mainTab === t.id ? '#f472b6' : 'rgba(255,255,255,.35)',
              fontFamily:"'JetBrains Mono',monospace", fontSize:11,
              cursor:'pointer', transition:'all .18s',
              display:'flex', alignItems:'center', gap:6,
            }}>
            <span>{t.icon}</span><span>{t.label}</span>
          </motion.button>
        ))}
      </div>

      <AnimatePresence mode="wait">

        {/* ── WRITING TAB ── */}
        {mainTab === 'writing' && (
          <motion.div key="writing"
            initial={{ opacity:0, y:6 }} animate={{ opacity:1, y:0 }}
            exit={{ opacity:0 }} transition={{ duration:.15 }}>
            <div style={{ display:'grid',
              gridTemplateColumns:'repeat(auto-fill,minmax(280px,1fr))',
              gap:14 }}>
              {poems.map((poem, i) => (
                <PoemCard key={poem.id} poem={poem} index={i}
                  onImageClick={(src, title) => setPoemImg({ src, title })} />
              ))}
            </div>
          </motion.div>
        )}

        {/* ── ART TAB ── */}
        {mainTab === 'art' && (
          <motion.div key="art"
            initial={{ opacity:0, y:6 }} animate={{ opacity:1, y:0 }}
            exit={{ opacity:0 }} transition={{ duration:.15 }}>

            {/* sub-filter pills */}
            <div style={{ display:'flex', gap:5, marginBottom:10, flexWrap:'wrap' }}>
              {ART_TABS.map(tab => {
                const count = tab.id === 'all' ? artworks.length
                  : artworks.filter(a => a.category === tab.id).length
                const on = artFilter === tab.id
                return (
                  <motion.button key={tab.id} onClick={() => setArtFilter(tab.id)}
                    whileTap={{ scale:.94 }} data-h
                    style={{
                      padding:'4px 11px', borderRadius:20,
                      border:`1px solid ${on ? tab.color+'55' : 'rgba(255,255,255,.08)'}`,
                      background: on ? tab.color+'12' : 'transparent',
                      color: on ? tab.color : 'rgba(255,255,255,.32)',
                      fontFamily:"'JetBrains Mono',monospace", fontSize:10,
                      cursor:'pointer', transition:'all .15s',
                      display:'flex', alignItems:'center', gap:5,
                    }}>
                    <span>{tab.icon}</span><span>{tab.label}</span>
                    <span style={{ padding:'0 5px', borderRadius:10,
                      background: on ? tab.color+'20' : 'rgba(255,255,255,.06)',
                      color: on ? tab.color : 'rgba(255,255,255,.25)', fontSize:9 }}>
                      {count}
                    </span>
                  </motion.button>
                )
              })}
            </div>

            {artworks.length === 0 ? (
              <div style={{ padding:'3rem', textAlign:'center' }}>
                <div style={{ fontSize:44, marginBottom:12 }}>🎨</div>
                <div style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:12,
                  color:'rgba(255,255,255,.22)', marginBottom:8 }}>
                  Paintings coming soon
                </div>
                <div style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:10,
                  color:'rgba(244,114,182,.4)', lineHeight:1.8 }}>
                  Share your painting photos here in chat<br/>and I'll embed them instantly ✨
                </div>
              </div>
            ) : (
              <div style={{ display:'grid',
                gridTemplateColumns:'repeat(auto-fill,minmax(150px,1fr))',
                gap:10 }}>
                {filteredArt.map((art, i) => (
                  <ArtCard key={art.id} art={art} index={i} onClick={setArtLbox} />
                ))}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Lightboxes ── */}
      <AnimatePresence>
        {poemImg && (
          <ImageLightbox key="plb" src={poemImg.src} title={poemImg.title}
            onClose={() => setPoemImg(null)} />
        )}
        {artLbox && (
          <ArtLightbox key="alb" art={artLbox} onClose={() => setArtLbox(null)} />
        )}
      </AnimatePresence>
    </div>
  )
}