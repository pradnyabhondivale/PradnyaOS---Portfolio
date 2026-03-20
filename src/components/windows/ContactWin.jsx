import { useState } from 'react'
import { motion } from 'framer-motion'
import { ME } from '../../data/portfolio'

/* ───────────────────────────────────────────────────────────
   EmailJS Setup:
   1. Sign up free → https://www.emailjs.com
   2. Add Gmail service → copy SERVICE_ID
   3. Create template:  From Name={{from_name}}, Reply To={{from_email}}, Subject={{subject}}, Body={{message}}
      → copy TEMPLATE_ID
   4. Account → API Keys → copy PUBLIC_KEY
   5. Replace the 3 constants below
   6. The form will send real emails to pradnyaa.2007@gmail.com
─────────────────────────────────────────────────────────── */
const SVC='YOUR_SERVICE_ID', TMPL='YOUR_TEMPLATE_ID', KEY='YOUR_PUBLIC_KEY'

const LINKS=[
  {i:'✉️',l:'Email',v:ME.email,h:`mailto:${ME.email}`,c:'#4ade80'},
  {i:'📞',l:'Phone',v:ME.phone,h:`tel:${ME.phone}`,c:'#fbbf24'},
  {i:'🐙',l:'GitHub',v:'pradnyabhondivale',h:ME.github,c:'#e2e8f0'},
  {i:'💼',l:'LinkedIn',v:'pradnya-bhondivale',h:ME.linkedin,c:'#60a5fa'},
]

export default function ContactWin() {
  const [form,setForm]=useState({from_name:'',from_email:'',subject:'',message:''})
  const [st,setSt]=useState('idle')
  const upd=e=>setForm(p=>({...p,[e.target.name]:e.target.value}))

  const submit=async e=>{
    e.preventDefault()
    if(!form.from_name||!form.from_email||!form.message)return
    if(SVC==='YOUR_SERVICE_ID'){setSt('sending');setTimeout(()=>setSt('demo'),1200);return}
    setSt('sending')
    try{
      const{default:ejs}=await import('@emailjs/browser')
      await ejs.send(SVC,TMPL,{...form,reply_to:form.from_email},KEY)
      setSt('sent');setForm({from_name:'',from_email:'',subject:'',message:''})
    }catch{setSt('error')}
  }

  return (
    <div style={{flex:1,overflowY:'auto',padding:'14px'}}>
      <div style={{display:'grid',gridTemplateColumns:'minmax(0,1fr) minmax(0,1.4fr)',gap:'1.25rem'}}>
        {/* Links */}
        <div>
          <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:10,color:'rgba(255,255,255,.22)',letterSpacing:'.2em',marginBottom:'12px'}}>// REACH ME</div>
          {LINKS.map(l=>(
            <a key={l.l} href={l.h} target="_blank" rel="noopener" data-h
              style={{display:'flex',alignItems:'center',gap:'10px',padding:'10px 12px',marginBottom:6,background:'rgba(255,255,255,.025)',border:'1px solid rgba(255,255,255,.07)',borderRadius:8,textDecoration:'none',transition:'all .18s'}}
              onMouseEnter={e=>{e.currentTarget.style.borderColor=`${l.c}40`;e.currentTarget.style.transform='translateX(3px)'}}
              onMouseLeave={e=>{e.currentTarget.style.borderColor='rgba(255,255,255,.07)';e.currentTarget.style.transform='none'}}>
              <span style={{fontSize:18,width:28,textAlign:'center'}}>{l.i}</span>
              <div style={{flex:1,minWidth:0}}>
                <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:10,color:'rgba(255,255,255,.28)'}}>{l.l}</div>
                <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:11,fontWeight:700,color:l.c,overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}}>{l.v}</div>
              </div>
              <span style={{color:'rgba(255,255,255,.2)',fontSize:12}}>→</span>
            </a>
          ))}
          <div style={{marginTop:'12px',padding:'12px',background:'rgba(74,222,128,.04)',border:'1px solid rgba(74,222,128,.12)',borderRadius:8}}>
            <div style={{display:'flex',alignItems:'center',gap:6,marginBottom:8}}>
              <div style={{width:6,height:6,borderRadius:'50%',background:'#4ade80',animation:'pulse 2s ease-in-out infinite'}}/>
              <span style={{fontFamily:"'JetBrains Mono',monospace",fontSize:10,color:'#4ade80',letterSpacing:'.1em'}}>AVAILABILITY</span>
            </div>
            {[['Internship 2026','✅ Actively looking'],['Remote/Part-time','✅ Open'],['Open Source','✅ Always down']].map(([k,v])=>(
              <div key={k} style={{display:'flex',justifyContent:'space-between',fontFamily:"'JetBrains Mono',monospace",fontSize:10,padding:'5px 0',borderBottom:'1px solid rgba(255,255,255,.04)'}}>
                <span style={{color:'rgba(255,255,255,.35)'}}>{k}</span>
                <span style={{color:'rgba(255,255,255,.6)'}}>{v}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Form */}
        <div>
          <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:10,color:'rgba(255,255,255,.22)',letterSpacing:'.2em',marginBottom:'12px'}}>// SEND MESSAGE</div>
          <form onSubmit={submit} style={{display:'flex',flexDirection:'column',gap:'8px'}}>
            <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'8px'}}>
              {[{n:'from_name',p:'Your name *'},{n:'from_email',p:'Email *',t:'email'}].map(f=>(
                <div key={f.n}>
                  <label style={{fontFamily:"'JetBrains Mono',monospace",fontSize:10,color:'rgba(255,255,255,.25)',display:'block',marginBottom:4}}>{f.p}</label>
                  <input name={f.n} type={f.t||'text'} value={form[f.n]} onChange={upd}
                    placeholder={f.p.replace(' *','')} required={f.p.includes('*')} className="os-inp" data-h
                    style={{padding:'8px 11px'}}/>
                </div>
              ))}
            </div>
            <div>
              <label style={{fontFamily:"'JetBrains Mono',monospace",fontSize:10,color:'rgba(255,255,255,.25)',display:'block',marginBottom:4}}>Subject</label>
              <input name="subject" value={form.subject} onChange={upd} placeholder="Internship / Collab / Hi" className="os-inp" data-h style={{padding:'8px 11px'}}/>
            </div>
            <div>
              <label style={{fontFamily:"'JetBrains Mono',monospace",fontSize:10,color:'rgba(255,255,255,.25)',display:'block',marginBottom:4}}>Message *</label>
              <textarea name="message" value={form.message} onChange={upd}
                placeholder={"Hey Pradnya,\n\nI saw your portfolio and wanted to..."}
                required rows={4} className="os-inp" data-h style={{resize:'vertical',padding:'8px 11px'}}/>
            </div>
            <button type="submit" disabled={st==='sending'} data-h
              style={{padding:'10px',background:'linear-gradient(135deg,#4ade80,#60a5fa)',color:'#060609',fontFamily:"'JetBrains Mono',monospace",fontWeight:700,fontSize:13,border:'none',borderRadius:7,cursor:'pointer',opacity:st==='sending'?.6:1,display:'flex',alignItems:'center',justifyContent:'center',gap:8}}>
              {st==='sending'?<><span style={{width:14,height:14,border:'2px solid rgba(0,0,0,.3)',borderTopColor:'#060609',borderRadius:'50%',animation:'spin .8s linear infinite'}}/>SENDING...</>:'→ SEND MESSAGE'}
            </button>
            {st==='sent'&&<motion.div initial={{opacity:0,y:4}} animate={{opacity:1,y:0}} style={{padding:'8px',background:'rgba(74,222,128,.08)',border:'1px solid rgba(74,222,128,.2)',borderRadius:6,fontFamily:"'JetBrains Mono',monospace",fontSize:11,color:'#4ade80',textAlign:'center'}}>✓ Sent! Pradnya will reply soon 🚀</motion.div>}
            {st==='demo'&&<motion.div initial={{opacity:0,y:4}} animate={{opacity:1,y:0}} style={{padding:'8px',background:'rgba(96,165,250,.08)',border:'1px solid rgba(96,165,250,.2)',borderRadius:6,fontFamily:"'JetBrains Mono',monospace",fontSize:11,color:'#60a5fa',textAlign:'center'}}>✓ Demo mode — configure EmailJS to send real emails</motion.div>}
            {st==='error'&&<div style={{padding:'8px',background:'rgba(244,63,94,.08)',border:'1px solid rgba(244,63,94,.2)',borderRadius:6,fontFamily:"'JetBrains Mono',monospace",fontSize:11,color:'#f43f5e',textAlign:'center'}}>✗ Error — email directly: {ME.email}</div>}
            {SVC==='YOUR_SERVICE_ID'&&<div style={{padding:'8px',background:'rgba(245,158,11,.05)',border:'1px solid rgba(245,158,11,.15)',borderRadius:6,fontFamily:"'JetBrains Mono',monospace",fontSize:10,color:'rgba(245,158,11,.7)',lineHeight:1.6}}>⚙️ To activate: configure EmailJS at emailjs.com and replace SVC/TMPL/KEY in ContactWin.jsx</div>}
          </form>
        </div>
      </div>
    </div>
  )
}
