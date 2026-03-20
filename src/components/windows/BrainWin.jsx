import { useState, useRef, useEffect } from 'react'
import { SKILL_NODES, SKILL_EDGES } from '../../data/portfolio'

const CAT_COLORS={lang:'#60a5fa',frontend:'#f472b6',backend:'#4ade80',ai:'#c084fc',tools:'#fbbf24'}

export default function BrainWin() {
  const [hov,setHov]=useState(null)
  const [sel,setSel]=useState(null)
  const svgRef=useRef(null)
  const node=sel?SKILL_NODES.find(n=>n.id===sel):null

  return (
    <div style={{flex:1,display:'flex',flexDirection:'column',overflow:'hidden'}}>
      {/* Legend */}
      <div style={{padding:'8px 14px',borderBottom:'1px solid rgba(255,255,255,.06)',display:'flex',alignItems:'center',gap:'14px',flexWrap:'wrap',flexShrink:0}}>
        <span style={{fontFamily:"'JetBrains Mono',monospace",fontSize:10,color:'rgba(255,255,255,.28)'}}>Neural Skill Map — click nodes</span>
        {Object.entries(CAT_COLORS).map(([cat,c])=>(
          <div key={cat} style={{display:'flex',alignItems:'center',gap:5}}>
            <div style={{width:8,height:8,borderRadius:'50%',background:c,boxShadow:`0 0 6px ${c}88`}}/>
            <span style={{fontFamily:"'JetBrains Mono',monospace",fontSize:10,color:'rgba(255,255,255,.38)',textTransform:'capitalize'}}>{cat}</span>
          </div>
        ))}
      </div>
      <div style={{flex:1,position:'relative',overflow:'hidden'}}>
        <svg ref={svgRef} width="100%" height="100%" viewBox="0 0 640 530">
          {/* Background grid */}
          <defs>
            <pattern id="grid" width="28" height="28" patternUnits="userSpaceOnUse">
              <path d="M 28 0 L 0 0 0 28" fill="none" stroke="rgba(255,255,255,.03)" strokeWidth="0.5"/>
            </pattern>
          </defs>
          <rect width="640" height="530" fill="url(#grid)"/>
          {/* Edges */}
          {SKILL_EDGES.map(([a,b],i)=>{
            const na=SKILL_NODES.find(n=>n.id===a),nb=SKILL_NODES.find(n=>n.id===b)
            if(!na||!nb)return null
            const active=hov===a||hov===b||sel===a||sel===b
            return <line key={i} x1={na.x} y1={na.y} x2={nb.x} y2={nb.y}
              stroke={active?`${CAT_COLORS[na.cat]}60`:'rgba(255,255,255,.05)'}
              strokeWidth={active?1.5:.7}
              style={{transition:'stroke .25s,stroke-width .25s'}}/>
          })}
          {/* Nodes */}
          {SKILL_NODES.map(n=>{
            const active=hov===n.id||sel===n.id
            const c=CAT_COLORS[n.cat]||'#fff'
            return (
              <g key={n.id} style={{cursor:'pointer'}}
                onMouseEnter={()=>setHov(n.id)} onMouseLeave={()=>setHov(null)}
                onClick={()=>setSel(sel===n.id?null:n.id)}>
                {active&&<circle cx={n.x} cy={n.y} r={n.r+10} fill={`${c}10`}/>}
                <circle cx={n.x} cy={n.y} r={n.r}
                  fill={`${c}${active?'28':'12'}`}
                  stroke={c} strokeWidth={active?2:1}
                  style={{transition:'all .22s',filter:active?`drop-shadow(0 0 6px ${c})`:'none'}}/>
                <text x={n.x} y={n.y-1} textAnchor="middle" dominantBaseline="middle"
                  fill={active?c:'rgba(255,255,255,.72)'}
                  style={{fontFamily:"'JetBrains Mono',monospace",fontSize:active?11.5:10,fontWeight:active?700:400,transition:'all .22s',pointerEvents:'none'}}>
                  {n.name}
                </text>
                <text x={n.x} y={n.y+13} textAnchor="middle"
                  fill={c} opacity={active?.9:.55}
                  style={{fontFamily:"'JetBrains Mono',monospace",fontSize:9,pointerEvents:'none'}}>
                  {n.level}%
                </text>
              </g>
            )
          })}
        </svg>
        {/* Detail panel */}
        {node&&(
          <div style={{position:'absolute',top:12,right:12,width:180,background:'rgba(10,10,18,.95)',border:`1px solid ${CAT_COLORS[node.cat]}30`,borderRadius:10,padding:'14px',backdropFilter:'blur(20px)',boxShadow:`0 8px 32px rgba(0,0,0,.5),0 0 20px ${CAT_COLORS[node.cat]}15`}}>
            <div style={{fontFamily:"'JetBrains Mono',monospace",fontWeight:700,fontSize:14,color:CAT_COLORS[node.cat],marginBottom:'8px'}}>{node.name}</div>
            <div className="sbar" style={{marginBottom:'6px'}}>
              <div className="sbar-fill" style={{background:CAT_COLORS[node.cat],width:`${node.level}%`}}/>
            </div>
            <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:11,color:'rgba(255,255,255,.5)',marginBottom:4}}>{node.level}% proficiency</div>
            <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:10,color:'rgba(255,255,255,.28)',textTransform:'capitalize'}}>{node.cat} layer</div>
            <button onClick={()=>setSel(null)} style={{marginTop:'10px',width:'100%',background:'transparent',border:'1px solid rgba(255,255,255,.1)',color:'rgba(255,255,255,.35)',fontFamily:"'JetBrains Mono',monospace",fontSize:10,padding:'4px',cursor:'pointer',borderRadius:4}}>dismiss</button>
          </div>
        )}
      </div>
    </div>
  )
}
