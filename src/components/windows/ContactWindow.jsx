import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ME } from '../../data/portfolio'

// ─────────────────────────────────────────────
//  HOW TO ACTIVATE REAL EMAIL SENDING
//  (takes ~5 minutes, completely free)
//
//  OPTION A — Web3Forms (EASIEST — no account setup needed):
//  1. Go to https://web3forms.com
//  2. Enter YOUR email → click "Create Access Key"
//  3. Copy the key and paste it below as WEB3_KEY
//  4. Done! Emails arrive in your inbox instantly.
//
//  OPTION B — EmailJS (if you prefer):
//  1. Sign up free at https://www.emailjs.com
//  2. Add Email Service (Gmail) → note the Service ID
//  3. Create Email Template with variables:
//       {{from_name}}, {{from_email}}, {{subject}}, {{message}}
//     → note the Template ID
//  4. Account → API Keys → note your Public Key
//  5. Paste all three below and set USE_EMAILJS = true
// ─────────────────────────────────────────────

// ── Web3Forms (easiest) ──────────────────────
const WEB3_KEY = 'YOUR_WEB3FORMS_ACCESS_KEY'   // ← paste here

// ── EmailJS (alternative) ───────────────────
const USE_EMAILJS = true
const EJS_SERVICE  = 'service_q3iv9ue'
const EJS_TEMPLATE = 'template_oqoxsfr'
const EJS_KEY      = 'Yf0CdHTK4-huTXd36'

const CONFIGURED_WEB3 = WEB3_KEY !== 'YOUR_WEB3FORMS_ACCESS_KEY'
const CONFIGURED_EJS  = EJS_SERVICE !== 'YOUR_SERVICE_ID'

const LINKS = [
  { i:'✉️', l:'Personal Email',  v: ME.email,            h:`mailto:${ME.email}`,        c:'#4ade80' },
  { i:'🎓', l:'College Email',   v: ME.collegeEmail,     h:`mailto:${ME.collegeEmail}`, c:'#60a5fa' },
  { i:'📞', l:'Phone',           v: ME.phone,            h:`tel:${ME.phone}`,           c:'#fbbf24' },
  { i:'🐙', l:'GitHub',          v:'pradnyabhondivale',  h: ME.github,                  c:'#e2e8ef' },
  { i:'💼', l:'LinkedIn',        v:'pradnya-bhondivale', h: ME.linkedin,                c:'#38bdf8' },
  { i:'🧩', l:'LeetCode',        v: ME.leetcodeHandle,  h: ME.leetcode,                c:'#f97316' },
]

/* ── small labelled input ── */
function Field({ label, name, type='text', value, onChange, required, rows }) {
  const [focused, setFocused] = useState(false)
  const Tag = rows ? 'textarea' : 'input'
  return (
    <div style={{ marginBottom: 10, position: 'relative' }}>
      <label style={{
        display: 'block', marginBottom: 4,
        fontFamily: "'JetBrains Mono',monospace", fontSize: 10,
        color: focused ? '#4ade80' : 'rgba(255,255,255,.28)',
        letterSpacing: '.1em', transition: 'color .2s',
      }}>
        {label}{required && <span style={{ color:'#f43f5e', marginLeft:2 }}>*</span>}
      </label>
      <Tag
        name={name} type={type} value={value} onChange={onChange}
        required={required} rows={rows}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={{
          width: '100%', boxSizing: 'border-box',
          padding: '9px 11px',
          background: focused ? 'rgba(74,222,128,.04)' : 'rgba(255,255,255,.03)',
          border: `1px solid ${focused ? 'rgba(74,222,128,.4)' : 'rgba(255,255,255,.08)'}`,
          borderRadius: 7, outline: 'none',
          fontFamily: "'JetBrains Mono',monospace", fontSize: 12,
          color: 'rgba(221,226,238,.85)',
          resize: rows ? 'vertical' : undefined,
          transition: 'border-color .2s, background .2s',
        }}
      />
    </div>
  )
}

/* ── char counter badge ── */
function CharCounter({ value, max }) {
  const pct = value.length / max
  const col = pct > .9 ? '#f43f5e' : pct > .7 ? '#fbbf24' : '#4ade80'
  return (
    <span style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:9,
      color: col, float:'right', marginBottom: 4 }}>
      {value.length}/{max}
    </span>
  )
}

/* ── status banner ── */
function Banner({ status }) {
  const cfg = {
    sent:    { bg:'rgba(74,222,128,.08)',  border:'rgba(74,222,128,.25)',  c:'#4ade80',  icon:'✓', text:"Message sent! I'll reply soon 🚀" },
    error:   { bg:'rgba(244,63,94,.08)',   border:'rgba(244,63,94,.25)',   c:'#f43f5e',  icon:'✗', text:`Send failed — email me directly: ${ME.email}` },
    demo:    { bg:'rgba(96,165,250,.08)',  border:'rgba(96,165,250,.25)',  c:'#60a5fa',  icon:'ℹ', text:'Demo mode — add your Web3Forms key in ContactWindow.jsx (takes 2 min!)' },
  }
  const s = cfg[status]
  if (!s) return null
  return (
    <motion.div initial={{ opacity:0, y:6 }} animate={{ opacity:1, y:0 }}
      style={{ marginTop:10, padding:'10px 12px',
        background: s.bg, border:`1px solid ${s.border}`,
        borderRadius:7, fontFamily:"'JetBrains Mono',monospace",
        fontSize:11, color: s.c, display:'flex', gap:8, alignItems:'flex-start' }}>
      <span style={{ fontWeight:700, marginTop:1 }}>{s.icon}</span>
      <span>{s.text}</span>
    </motion.div>
  )
}

export default function ContactWindow() {
  const [form, setForm] = useState({ from_name:'', from_email:'', subject:'', message:'' })
  const [status, setStatus] = useState('idle')   // idle | sending | sent | error | demo
  const upd = e => setForm(p => ({ ...p, [e.target.name]: e.target.value }))

  /* ── send via Web3Forms ── */
  const sendWeb3 = async () => {
    const res = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        access_key: WEB3_KEY,
        name: form.from_name,
        email: form.from_email,
        subject: form.subject || `Portfolio message from ${form.from_name}`,
        message: form.message,
      }),
    })
    const data = await res.json()
    if (!res.ok || !data.success) throw new Error(data.message || 'Web3Forms error')
  }

  /* ── send via EmailJS ── */
  const sendEJS = async () => {
    const { default: ejs } = await import('@emailjs/browser')
    await ejs.send(EJS_SERVICE, EJS_TEMPLATE, { ...form, reply_to: form.from_email }, EJS_KEY)
  }

  const submit = async e => {
    e.preventDefault()
    if (!form.from_name || !form.from_email || !form.message) return

    // Demo mode — neither service configured
    if (!CONFIGURED_WEB3 && !CONFIGURED_EJS) {
      setStatus('sending')
      await new Promise(r => setTimeout(r, 900))
      setStatus('demo')
      return
    }

    setStatus('sending')
    try {
      if (USE_EMAILJS && CONFIGURED_EJS) {
        await sendEJS()
      } else if (CONFIGURED_WEB3) {
        await sendWeb3()
      }
      setStatus('sent')
      setForm({ from_name:'', from_email:'', subject:'', message:'' })
    } catch (err) {
      console.error('Contact form error:', err)
      setStatus('error')
    }
  }

  const isLive = (CONFIGURED_WEB3 || (USE_EMAILJS && CONFIGURED_EJS))

  return (
    <div style={{ flex:1, overflowY:'auto', padding:'1.25rem' }}>

      {/* ── setup nudge (only shown when not configured) ── */}
      <AnimatePresence>
        {!isLive && (
          <motion.div initial={{ height:0, opacity:0 }} animate={{ height:'auto', opacity:1 }}
            style={{ marginBottom:14, padding:'10px 14px',
              background:'rgba(251,191,36,.04)', border:'1px dashed rgba(251,191,36,.2)',
              borderRadius:8, fontFamily:"'JetBrains Mono',monospace", fontSize:10,
              color:'rgba(251,191,36,.7)', lineHeight:1.7 }}>
            <span style={{ fontWeight:700, color:'#fbbf24' }}>⚡ ACTIVATE EMAIL: </span>
            Go to{' '}
            <a href="https://web3forms.com" target="_blank" rel="noopener"
              style={{ color:'#60a5fa', textDecoration:'underline' }}>web3forms.com</a>
            {' '}→ enter your email → get a free access key → paste it as{' '}
            <code style={{ color:'#4ade80' }}>WEB3_KEY</code> in ContactWindow.jsx. Takes 2 min.
          </motion.div>
        )}
      </AnimatePresence>

      <div style={{ display:'grid', gridTemplateColumns:'1fr 1.25fr', gap:'1.5rem' }}>

        {/* ── Left: links + availability ── */}
        <div>
          <div style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:10,
            color:'rgba(255,255,255,.22)', letterSpacing:'.2em', marginBottom:12 }}>
            // FIND ME
          </div>

          {LINKS.map(l => (
            <motion.a key={l.l} href={l.h} target="_blank" rel="noopener" data-h
              whileHover={{ x: 3 }}
              style={{ display:'flex', alignItems:'center', gap:10,
                padding:'9px 10px', marginBottom:6,
                background:'rgba(255,255,255,.025)',
                border:'1px solid rgba(255,255,255,.06)',
                borderRadius:8, textDecoration:'none', transition:'border-color .2s' }}
              onMouseEnter={e => e.currentTarget.style.borderColor = `${l.c}40`}
              onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,.06)'}>
              <span style={{ fontSize:16 }}>{l.i}</span>
              <div style={{ flex:1, minWidth:0 }}>
                <div style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:9,
                  color:'rgba(255,255,255,.28)' }}>{l.l}</div>
                <div style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:11,
                  fontWeight:700, color:l.c,
                  overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{l.v}</div>
              </div>
              <span style={{ fontSize:10, color:'rgba(255,255,255,.15)' }}>↗</span>
            </motion.a>
          ))}

          {/* availability */}
          <div style={{ marginTop:14, padding:12,
            background:'rgba(74,222,128,.04)',
            border:'1px solid rgba(74,222,128,.12)', borderRadius:8 }}>
            <div style={{ display:'flex', alignItems:'center', gap:6, marginBottom:10 }}>
              <div style={{ width:7, height:7, borderRadius:'50%', background:'#4ade80',
                animation:'blink .9s ease-in-out infinite' }} />
              <span style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:10,
                color:'#4ade80', letterSpacing:'.1em' }}>AVAILABILITY</span>
            </div>
            {[
              ['Summer Internship 2026', '✅ Open'],
              ['Remote / Part-time',     '✅ Open'],
              ['Open Source Collab',     '✅ Always'],
              ['Hackathon',     '✅ Always'],
            ].map(([k, v]) => (
              <div key={k} style={{ display:'flex', justifyContent:'space-between',
                fontFamily:"'JetBrains Mono',monospace", fontSize:10,
                padding:'5px 0', borderBottom:'1px solid rgba(255,255,255,.04)' }}>
                <span style={{ color:'rgba(255,255,255,.32)' }}>{k}</span>
                <span style={{ color:'rgba(255,255,255,.6)' }}>{v}</span>
              </div>
            ))}
          </div>
        </div>

        {/* ── Right: message form ── */}
        <div>
          <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:12 }}>
            <div style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:10,
              color:'rgba(255,255,255,.22)', letterSpacing:'.2em' }}>// MESSAGE</div>
            <div style={{ flex:1, height:1, background:'rgba(255,255,255,.05)' }} />
            {/* live / demo badge */}
            <div style={{ padding:'2px 8px', borderRadius:20,
              background: isLive ? 'rgba(74,222,128,.1)' : 'rgba(255,255,255,.04)',
              border: `1px solid ${isLive ? 'rgba(74,222,128,.3)' : 'rgba(255,255,255,.1)'}`,
              fontFamily:"'JetBrains Mono',monospace", fontSize:9,
              color: isLive ? '#4ade80' : 'rgba(255,255,255,.25)' }}>
              {isLive ? '● LIVE' : '○ DEMO'}
            </div>
          </div>

          <form onSubmit={submit}>
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'0 10px' }}>
              <Field label="Your name"  name="from_name"  value={form.from_name}  onChange={upd} required />
              <Field label="Your email" name="from_email" type="email" value={form.from_email} onChange={upd} required />
            </div>
            <Field label="Subject (optional)" name="subject" value={form.subject} onChange={upd} />

            <div style={{ marginBottom: 10 }}>
              <div style={{ overflow:'hidden' }}>
                <label style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:10,
                  color:'rgba(255,255,255,.28)', letterSpacing:'.1em',
                  display:'inline-block', marginBottom:4 }}>
                  Message<span style={{ color:'#f43f5e', marginLeft:2 }}>*</span>
                </label>
                <CharCounter value={form.message} max={1000} />
              </div>
              <textarea
                name="message" value={form.message}
                onChange={e => { if (e.target.value.length <= 1000) upd(e) }}
                placeholder="What's on your mind?" required rows={5}
                onFocus={e => { e.target.style.borderColor='rgba(74,222,128,.4)'; e.target.style.background='rgba(74,222,128,.04)' }}
                onBlur={e  => { e.target.style.borderColor='rgba(255,255,255,.08)'; e.target.style.background='rgba(255,255,255,.03)' }}
                style={{
                  width:'100%', boxSizing:'border-box', padding:'9px 11px',
                  background:'rgba(255,255,255,.03)',
                  border:'1px solid rgba(255,255,255,.08)',
                  borderRadius:7, outline:'none', resize:'vertical',
                  fontFamily:"'JetBrains Mono',monospace", fontSize:12,
                  color:'rgba(221,226,238,.85)', transition:'border-color .2s, background .2s',
                }}
              />
            </div>

            <motion.button
              type="submit"
              disabled={status === 'sending'}
              whileHover={{ scale: status === 'sending' ? 1 : 1.01 }}
              whileTap={{ scale: 0.98 }}
              data-h
              style={{
                width:'100%', padding:'11px',
                background: status === 'sending'
                  ? 'rgba(74,222,128,.3)'
                  : 'linear-gradient(135deg,#4ade80,#60a5fa)',
                color:'#0a0a0f',
                fontFamily:"'JetBrains Mono',monospace",
                fontWeight:700, fontSize:13,
                border:'none', borderRadius:7,
                cursor: status === 'sending' ? 'wait' : 'pointer',
                display:'flex', alignItems:'center', justifyContent:'center', gap:8,
                transition:'opacity .2s',
              }}>
              {status === 'sending' ? (
                <>
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 0.8, ease:'linear' }}
                    style={{ width:12, height:12, border:'2px solid #0a0a0f',
                      borderTopColor:'transparent', borderRadius:'50%' }}
                  />
                  SENDING...
                </>
              ) : (
                `→ SEND${isLive ? '' : ' (DEMO)'}`
              )}
            </motion.button>

            <AnimatePresence mode="wait">
              {status !== 'idle' && status !== 'sending' && (
                <Banner key={status} status={status} />
              )}
            </AnimatePresence>
          </form>
        </div>
      </div>
    </div>
  )
}