import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { ImageCard } from '../components/ImageCard'
import { StatBar, TestimonialCard, CTASection, Accordion } from '../components/UI'
import { useLocale } from '../LocaleContext'
import { PricingCard } from '../components/UI'
import { CustomerLogoCarousel } from '../components/CustomerLogos'
import { BarcodeScanCard } from '../components/BarcodeSVG'

/* ══════════════════════════════════════════════════════════
   DEMO MODAL
══════════════════════════════════════════════════════════ */
const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December']
const DAYS = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun']

function CalendarStep({ onSelect }) {
  const today = new Date()
  const [year, setYear] = useState(today.getFullYear())
  const [month, setMonth] = useState(today.getMonth())
  const startOffset = (new Date(year, month, 1).getDay() + 6) % 7
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const cells = [...Array(startOffset).fill(null), ...Array.from({length:daysInMonth},(_,i)=>i+1)]
  const isPast = d => { if (!d) return true; const dt=new Date(year,month,d); dt.setHours(0,0,0,0); const t=new Date(); t.setHours(0,0,0,0); return dt<t }
  const prevMonth = () => month===0?(setMonth(11),setYear(y=>y-1)):setMonth(m=>m-1)
  const nextMonth = () => month===11?(setMonth(0),setYear(y=>y+1)):setMonth(m=>m+1)
  return (
    <div style={{flex:1}}>
      <h3 style={{fontFamily:'var(--font-display)',fontSize:20,fontWeight:700,color:'var(--navy-800)',marginBottom:20}}>Select a Date &amp; Time</h3>
      <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:16}}>
        <button onClick={prevMonth} style={{background:'none',border:'none',cursor:'pointer',fontSize:20,color:'var(--blue-600)',padding:'4px 10px'}}>‹</button>
        <span style={{fontWeight:700,color:'var(--navy-800)',fontSize:15}}>{MONTHS[month]} {year}</span>
        <button onClick={nextMonth} style={{background:'none',border:'none',cursor:'pointer',fontSize:20,color:'var(--blue-600)',padding:'4px 10px'}}>›</button>
      </div>
      <div style={{display:'grid',gridTemplateColumns:'repeat(7,1fr)',gap:2,marginBottom:4}}>
        {DAYS.map(d=><div key={d} style={{textAlign:'center',fontSize:11,fontWeight:600,color:'var(--text-muted)',padding:'4px 0'}}>{d}</div>)}
      </div>
      <div style={{display:'grid',gridTemplateColumns:'repeat(7,1fr)',gap:3}}>
        {cells.map((d,i)=>{
          const past=isPast(d)
          return <button key={i} disabled={!d||past} onClick={()=>d&&!past&&onSelect({year,month,day:d})}
            style={{aspectRatio:'1',borderRadius:999,border:'none',cursor:d&&!past?'pointer':'default',background:d&&!past?'var(--blue-50)':'transparent',color:!d||past?'var(--gray-300)':'var(--blue-600)',fontWeight:d&&!past?600:400,fontSize:13,transition:'all var(--dur-fast)',fontFamily:'var(--font-body)'}}
            onMouseEnter={e=>{if(d&&!past){e.currentTarget.style.background='var(--blue-600)';e.currentTarget.style.color='#fff'}}}
            onMouseLeave={e=>{if(d&&!past){e.currentTarget.style.background='var(--blue-50)';e.currentTarget.style.color='var(--blue-600)'}}}
          >{d||''}</button>
        })}
      </div>
      <div style={{marginTop:20,display:'flex',alignItems:'center',gap:8,fontSize:13,color:'var(--text-muted)'}}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
        <span style={{fontWeight:600}}>Time zone</span>
        <span style={{color:'var(--blue-600)'}}>Asia/Dhaka (UTC+6) ▾</span>
      </div>
    </div>
  )
}

function DetailsStep({ date, onBack }) {
  const [form, setForm] = useState({name:'',email:'',phone:'+880',sdsCount:'',notes:'',zoom:false})
  const [done, setDone] = useState(false)
  const up=(k,v)=>setForm(p=>({...p,[k]:v}))
  const inputS={width:'100%',height:44,padding:'0 14px',border:'1.5px solid var(--border-default)',borderRadius:'var(--radius-md)',fontFamily:'var(--font-body)',fontSize:14,color:'var(--text-strong)',outline:'none'}
  if (done) return (
    <div style={{display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',minHeight:400,textAlign:'center',gap:16}}>
      <div style={{width:72,height:72,borderRadius:999,background:'var(--success-bg)',display:'grid',placeItems:'center'}}>
        <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="var(--success)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
      </div>
      <h3 style={{fontFamily:'var(--font-display)',fontSize:22,fontWeight:800,color:'var(--navy-800)'}}>Demo scheduled!</h3>
      <p style={{color:'var(--text-muted)',fontSize:15}}>Check your email for a confirmation with the meeting link.</p>
    </div>
  )
  return (
    <div style={{overflowY:'auto',maxHeight:'68vh',paddingRight:4}}>
      <button onClick={onBack} style={{background:'var(--gray-100)',border:'none',borderRadius:999,width:36,height:36,cursor:'pointer',fontSize:18,color:'var(--blue-600)',display:'flex',alignItems:'center',justifyContent:'center',marginBottom:16}}>←</button>
      <h3 style={{fontFamily:'var(--font-display)',fontSize:20,fontWeight:700,color:'var(--navy-800)',marginBottom:6}}>Enter Details</h3>
      {date&&<p style={{fontSize:13,color:'var(--text-muted)',marginBottom:20}}>{MONTHS[date.month]} {date.day}, {date.year} · 30 min · Asia/Dhaka</p>}
      <div style={{display:'flex',flexDirection:'column',gap:14}}>
        {[['Name *','name','text','Your full name'],['Email *','email','email','you@company.com']].map(([label,key,type,ph])=>(
          <div key={key}>
            <label style={{fontSize:13,fontWeight:600,color:'var(--text-strong)',display:'block',marginBottom:5}}>{label}</label>
            <input type={type} style={inputS} value={form[key]} onChange={e=>up(key,e.target.value)} placeholder={ph}
              onFocus={e=>e.target.style.borderColor='var(--blue-500)'} onBlur={e=>e.target.style.borderColor='var(--border-default)'} />
          </div>
        ))}
        <button style={{width:'fit-content',background:'transparent',border:'1.5px solid var(--blue-600)',color:'var(--blue-600)',borderRadius:'var(--radius-pill)',padding:'6px 16px',cursor:'pointer',fontSize:13,fontWeight:600}}>+ Add guests</button>
        <div>
          <label style={{fontSize:13,fontWeight:600,color:'var(--text-strong)',display:'block',marginBottom:5}}>Phone *</label>
          <input style={inputS} value={form.phone} onChange={e=>up('phone',e.target.value)}
            onFocus={e=>e.target.style.borderColor='var(--blue-500)'} onBlur={e=>e.target.style.borderColor='var(--border-default)'} />
        </div>
        <div>
          <label style={{fontSize:13,fontWeight:600,color:'var(--text-strong)',display:'block',marginBottom:10}}>Approximately how many SDS will you need to manage? *</label>
          {['Less than 100 SDS','100-300 SDS','300-1000 SDS','Above 1000 SDS','I have no idea'].map(opt=>(
            <label key={opt} style={{display:'flex',alignItems:'center',gap:10,fontSize:13,color:'var(--text-body)',marginBottom:8,cursor:'pointer'}}>
              <input type="radio" name="sdsCount" value={opt} checked={form.sdsCount===opt} onChange={()=>up('sdsCount',opt)} style={{accentColor:'var(--blue-600)',width:16,height:16}} /> {opt}
            </label>
          ))}
          <input style={{...inputS,marginTop:4}} placeholder="Other" />
        </div>
        <div>
          <label style={{fontSize:13,fontWeight:600,color:'var(--text-strong)',display:'block',marginBottom:5}}>Please share anything that will help prepare for our meeting.</label>
          <textarea style={{...inputS,height:80,padding:'10px 14px',resize:'vertical'}} value={form.notes} onChange={e=>up('notes',e.target.value)} />
        </div>
        <label style={{display:'flex',alignItems:'flex-start',gap:10,fontSize:13,color:'var(--text-body)',cursor:'pointer'}}>
          <input type="checkbox" checked={form.zoom} onChange={e=>up('zoom',e.target.checked)} style={{marginTop:2,accentColor:'var(--blue-600)'}} />
          By default we use Teams. Check this option if you prefer Zoom instead.
        </label>
        <p style={{fontSize:12,color:'var(--text-muted)',lineHeight:1.5}}>By proceeding, you confirm that you have read and agree to Calendly's Invitee Terms and Privacy Notice.</p>
        <button onClick={()=>setDone(true)} style={{height:48,width:'100%',borderRadius:'var(--radius-pill)',border:'none',cursor:'pointer',fontFamily:'var(--font-body)',fontSize:15,fontWeight:700,background:'var(--blue-600)',color:'#fff',transition:'background var(--dur-base)'}}
          onMouseEnter={e=>e.currentTarget.style.background='var(--blue-700)'}
          onMouseLeave={e=>e.currentTarget.style.background='var(--blue-600)'}>
          Schedule Event
        </button>
      </div>
    </div>
  )
}

function DemoModal({ onClose }) {
  const [step, setStep] = useState('calendar')
  const [date, setDate] = useState(null)
  const handleDate = d=>{ setDate(d); setStep('details') }
  return (
    <div style={{position:'fixed',inset:0,zIndex:'var(--z-modal)',display:'flex',alignItems:'center',justifyContent:'center',padding:16}}
      onClick={e=>e.target===e.currentTarget&&onClose()}>
      <div style={{position:'absolute',inset:0,background:'rgba(15,31,61,.55)',backdropFilter:'blur(4px)'}} onClick={onClose}/>
      <div style={{position:'relative',background:'#fff',borderRadius:'var(--radius-2xl)',boxShadow:'var(--shadow-xl)',display:'grid',gridTemplateColumns:'260px 1fr',width:'100%',maxWidth:740,maxHeight:'92vh',overflow:'hidden'}}>
        {/* Left */}
        <div style={{background:'var(--gray-25)',borderRight:'1px solid var(--border-subtle)',padding:'32px 24px',display:'flex',flexDirection:'column',gap:18}}>
          <div style={{display:'flex',justifyContent:'center'}}>
            <img src="/logo-full-yellow-white.png" alt="SDS Manager" height={40} style={{height:40,width:'auto',filter:'invert(1) brightness(.3) sepia(1) hue-rotate(200deg)'}} onError={e=>e.target.style.display='none'} />
          </div>
          <div>
            <h2 style={{fontFamily:'var(--font-display)',fontSize:19,fontWeight:800,color:'var(--navy-800)',marginBottom:10}}>SDS Manager Demo</h2>
            <p style={{fontSize:13.5,color:'var(--text-muted)',display:'flex',alignItems:'center',gap:6,marginBottom:6}}>30 min</p>
            {date&&step==='details'&&<p style={{fontSize:13,color:'var(--text-muted)',marginBottom:4}}>{MONTHS[date.month]} {date.day}, {date.year}</p>}
            {date&&step==='details'&&<p style={{fontSize:13,color:'var(--text-muted)'}}>Asia/Dhaka</p>}
            <p style={{fontSize:13,color:'var(--text-muted)',lineHeight:1.65,marginTop:12}}>Let's have a quick video call to discuss how SDS Manager can help you manage your Safety Data Sheets.</p>
          </div>
          <div style={{borderTop:'1px solid var(--border-subtle)',paddingTop:14,display:'flex',gap:16,fontSize:12}}>
            <a href="https://sdsmanager.com/us/privacy-policy/" target="_blank" rel="noreferrer" style={{color:'var(--blue-600)'}}>Privacy Policy</a>
            <a href="https://sdsmanager.com/us/terms-and-conditions/" target="_blank" rel="noreferrer" style={{color:'var(--blue-600)'}}>Terms</a>
          </div>
        </div>
        {/* Right */}
        <div style={{padding:'32px 28px',position:'relative',overflowY:'auto'}}>
          <button onClick={onClose} style={{position:'absolute',top:14,right:16,background:'none',border:'none',cursor:'pointer',fontSize:24,color:'var(--text-faint)',lineHeight:1}}>×</button>
          {step==='calendar'?<CalendarStep onSelect={handleDate}/>:<DetailsStep date={date} onBack={()=>setStep('calendar')} />}
        </div>
      </div>
    </div>
  )
}

/* ══════════════════════════════════════════════════════════
   PRODUCT APP MOCKUP
══════════════════════════════════════════════════════════ */
function ProductApp() {
  const nav=[['Dashboard',false],['SDS Library',true],['Inventory',false],['Risk',false],['Labels',false]]
  const kpis=[
    {label:'Total SDS',val:'2,418',sub:'+126 this month',bg:'var(--blue-50)'},
    {label:'Up to date',val:'98%',sub:'Auto-synced',bg:'var(--teal-100)'},
    {label:'Locations',val:'18',sub:'4 sites added',bg:'var(--blue-50)'},
    {label:'Action needed',val:'7',sub:'Review revisions',bg:'var(--yellow-100)'},
  ]
  const recent=[['Acetone','67-64-1',['H225','H319']],['Sodium Hydroxide','1310-73-2',['H314']],['Isopropyl Alcohol','67-63-0',['H225']],['Toluene','108-88-3',['H304']]]
  return (
    <div style={{display:'flex',height:'100%',background:'var(--gray-50)',fontFamily:'var(--font-body)'}}>
      <div style={{width:152,background:'var(--navy-800)',padding:'12px 8px',display:'flex',flexDirection:'column',gap:2,flexShrink:0}}>
        <div style={{display:'flex',alignItems:'center',gap:6,padding:'2px 6px 10px'}}>
          <div style={{width:18,height:18,borderRadius:5,background:'var(--blue-600)',display:'grid',placeItems:'center',fontSize:10,color:'#fff',fontWeight:800}}>✓</div>
          <span style={{color:'#fff',fontWeight:800,fontSize:10,fontFamily:'var(--font-display)'}}>SDS Manager</span>
        </div>
        {nav.map(([l,on])=><div key={l} style={{padding:'6px 8px',borderRadius:6,fontSize:10.5,fontWeight:on?700:400,color:on?'#fff':'rgba(255,255,255,.6)',background:on?'var(--blue-600)':'transparent'}}>{l}</div>)}
        <div style={{marginTop:'auto',display:'flex',alignItems:'center',gap:6,padding:'6px 8px',borderRadius:6,background:'rgba(255,255,255,.06)'}}>
          <div style={{width:20,height:20,borderRadius:999,background:'var(--teal-600)',color:'#fff',display:'grid',placeItems:'center',fontSize:8,fontWeight:700}}>JR</div>
          <div><div style={{color:'#fff',fontSize:9.5,fontWeight:600}}>Jordan R.</div><div style={{color:'rgba(255,255,255,.5)',fontSize:8}}>Safety Mgr</div></div>
        </div>
      </div>
      <div style={{flex:1,display:'flex',flexDirection:'column',overflow:'hidden'}}>
        <div style={{display:'flex',alignItems:'center',gap:8,padding:'8px 12px',background:'#fff',borderBottom:'1px solid var(--border-subtle)'}}>
          <div style={{flex:1,maxWidth:230,display:'flex',alignItems:'center',gap:6,background:'var(--gray-100)',borderRadius:6,padding:'5px 9px'}}>
            <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="var(--text-faint)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            <span style={{fontSize:9.5,color:'var(--text-faint)'}}>Search 18M+ Safety Data Sheets...</span>
          </div>
          <span style={{marginLeft:'auto',fontSize:9,fontWeight:600,color:'var(--text-muted)',border:'1px solid var(--border-subtle)',borderRadius:999,padding:'2px 7px'}}>US</span>
        </div>
        <div style={{padding:11,overflow:'hidden'}}>
          <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:9}}>
            <div>
              <div style={{fontFamily:'var(--font-display)',fontWeight:800,fontSize:12,color:'var(--navy-800)'}}>Good morning, Jordan</div>
              <div style={{fontSize:9.5,color:'var(--text-muted)'}}>Library is inspection-ready · synced 2 min ago</div>
            </div>
            <div style={{background:'var(--blue-600)',color:'#fff',fontSize:9.5,fontWeight:600,padding:'5px 9px',borderRadius:999}}>+ Add SDS</div>
          </div>
          <div style={{display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:6,marginBottom:7}}>
            {kpis.map(k=><div key={k.label} style={{background:'#fff',border:'1px solid var(--border-subtle)',borderRadius:8,padding:'7px 8px'}}>
              <div style={{fontSize:8.5,color:'var(--text-muted)',fontWeight:600,marginBottom:2}}>{k.label}</div>
              <div style={{fontFamily:'var(--font-display)',fontWeight:800,fontSize:15,color:'var(--navy-800)',lineHeight:1}}>{k.val}</div>
              <div style={{fontSize:8,color:'var(--text-faint)',marginTop:2}}>{k.sub}</div>
            </div>)}
          </div>
          <div style={{display:'grid',gridTemplateColumns:'1.5fr 1fr',gap:6}}>
            <div style={{background:'#fff',border:'1px solid var(--border-subtle)',borderRadius:8,overflow:'hidden'}}>
              <div style={{display:'flex',justifyContent:'space-between',padding:'6px 9px',borderBottom:'1px solid var(--gray-100)'}}>
                <span style={{fontSize:9.5,fontWeight:700,color:'var(--navy-800)'}}>Recent SDS</span>
                <span style={{fontSize:8.5,color:'var(--blue-600)',fontWeight:600}}>View all</span>
              </div>
              {recent.map((r,i)=><div key={i} style={{display:'grid',gridTemplateColumns:'1.5fr 1fr auto',alignItems:'center',gap:4,padding:'5px 9px',borderBottom:i<3?'1px solid var(--gray-100)':'none'}}>
                <span style={{fontSize:9.5,fontWeight:600,color:'var(--navy-800)',overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}}>{r[0]}</span>
                <span style={{fontSize:8,fontFamily:'var(--font-mono)',color:'var(--text-muted)'}}>{r[1]}</span>
                <span style={{display:'flex',gap:2}}>{r[2].map(h=><span key={h} style={{fontSize:7,fontWeight:700,color:'var(--danger)',background:'var(--danger-bg)',borderRadius:2,padding:'1px 3px'}}>{h}</span>)}</span>
              </div>)}
            </div>
            <div style={{display:'flex',flexDirection:'column',gap:6}}>
              <div style={{background:'#fff',border:'1px solid var(--border-subtle)',borderRadius:8,padding:'8px 9px'}}>
                <div style={{fontSize:9.5,fontWeight:700,color:'var(--navy-800)',marginBottom:6}}>Compliance</div>
                {[['Dover Plant',98,'var(--teal-600)'],['Austin Lab',92,'var(--blue-600)'],['Reno DC',76,'var(--yellow-500)']].map(([s,p,c])=><div key={s} style={{marginBottom:4}}>
                  <div style={{display:'flex',justifyContent:'space-between',fontSize:8,color:'var(--text-muted)',marginBottom:1}}><span>{s}</span><span style={{fontWeight:700,color:'var(--navy-800)'}}>{p}%</span></div>
                  <div style={{height:3,borderRadius:999,background:'var(--gray-100)'}}><div style={{width:p+'%',height:'100%',borderRadius:999,background:c}}/></div>
                </div>)}
              </div>
              <div style={{background:'linear-gradient(135deg,var(--blue-600),var(--navy-800))',borderRadius:8,padding:'8px 9px',color:'#fff'}}>
                <div style={{fontSize:9.5,fontWeight:700,marginBottom:2}}>AI Assistant</div>
                <div style={{fontSize:8.5,color:'rgba(255,255,255,.8)',lineHeight:1.4}}>"What PPE for Acetone?"</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function LaptopVisual() {
  return (
    <div style={{width:'100%',maxWidth:880,margin:'0 auto',filter:'drop-shadow(0 40px 60px rgba(15,31,61,0.28))'}}>
      <div style={{background:'linear-gradient(180deg,#2a2f3a,#1a1d26)',borderRadius:'16px 16px 6px 6px',padding:'11px 11px 12px'}}>
        <div style={{position:'relative',borderRadius:7,overflow:'hidden',background:'#fff',aspectRatio:'16/10'}}>
          <div style={{position:'absolute',top:5,left:'50%',transform:'translateX(-50%)',width:6,height:6,borderRadius:999,background:'#3a3f4b',zIndex:2}}/>
          <div style={{position:'absolute',inset:0}}><ProductApp /></div>
        </div>
      </div>
      <div style={{height:14,width:'112%',marginLeft:'-6%',background:'linear-gradient(180deg,#d4d8e0,#aab1be)',borderRadius:'0 0 12px 12px',boxShadow:'inset 0 2px 3px rgba(255,255,255,0.5)'}}>
        <div style={{margin:'0 auto',width:110,height:8,background:'#9aa1ae',borderRadius:'0 0 8px 8px'}}/>
      </div>
    </div>
  )
}

/* ══════════════════════════════════════════════════════════
   VIDEO SECTION
══════════════════════════════════════════════════════════ */
function VideoSection() {
  const [playing, setPlaying] = useState(false)
  return (
    <section style={{background:'#fff',padding:'80px 0'}}>
      <div className="container">
        <div style={{textAlign:'center',marginBottom:44}}>
          <p className="ds-overline" style={{marginBottom:12}}>MSDS System</p>
          <h2 style={{fontFamily:'var(--font-display)',fontSize:'clamp(1.75rem,3.5vw,2.5rem)',fontWeight:800,color:'var(--navy-800)',letterSpacing:'-0.02em'}}>Watch how SDS Manager works</h2>
        </div>
        <div style={{position:'relative',borderRadius:'var(--radius-2xl)',overflow:'hidden',boxShadow:'var(--shadow-xl)',maxWidth:900,margin:'0 auto'}}>
          {!playing ? (
            <div style={{position:'relative',cursor:'pointer',aspectRatio:'16/9',background:'linear-gradient(135deg,#7c7fff,#a78bfa)'}} onClick={()=>setPlaying(true)}>
              <div style={{position:'absolute',left:48,top:'50%',transform:'translateY(-50%)',color:'#fff'}}>
                <div style={{fontFamily:'var(--font-display)',fontSize:'clamp(1.5rem,3vw,2.5rem)',fontWeight:800,lineHeight:1.15,marginBottom:12}}>4 minute<br/>introduction video</div>
                <div style={{fontSize:13,opacity:.75}}>www.sdsmanager.com</div>
              </div>
              <div style={{position:'absolute',right:40,top:'50%',transform:'translateY(-50%)',width:'40%',background:'#fff',borderRadius:10,overflow:'hidden',boxShadow:'0 20px 60px rgba(0,0,0,.28)',aspectRatio:'4/3'}}>
                <div style={{background:'var(--blue-600)',padding:'7px 10px',display:'flex',gap:4,alignItems:'center'}}>
                  {['#ef4444','#f59e0b','#22c55e'].map(c=><div key={c} style={{width:7,height:7,borderRadius:999,background:c}}/>)}
                </div>
                <div style={{padding:10}}>
                  <div style={{fontFamily:'var(--font-display)',fontSize:8,fontWeight:700,color:'var(--navy-800)',marginBottom:6}}>Welcome to SDS Manager!</div>
                  {['SDS I have access to: 43','Locations I have access to: 7/7','Outdated Safety Data Sheets: 1/43','Risk Assessed Products: 0/13'].map(item=>(
                    <div key={item} style={{display:'flex',justifyContent:'space-between',padding:'3px 6px',background:'var(--gray-50)',borderRadius:4,marginBottom:3,fontSize:7,color:'var(--navy-800)'}}><span>{item.split(':')[0]}</span><span style={{fontWeight:700,color:'var(--blue-600)'}}>{item.split(':')[1]}</span></div>
                  ))}
                </div>
              </div>
              <div style={{position:'absolute',left:'50%',top:'50%',transform:'translate(-50%,-50%)',width:68,height:68,borderRadius:999,background:'rgba(15,31,61,.85)',display:'flex',alignItems:'center',justifyContent:'center',boxShadow:'0 8px 32px rgba(0,0,0,.4)'}}>
                <svg width="26" height="26" viewBox="0 0 24 24" fill="#fff"><polygon points="5 3 19 12 5 21 5 3"/></svg>
              </div>
            </div>
          ) : (
            <div style={{position:'relative',paddingBottom:'56.25%',height:0}}>
              <iframe src="https://www.youtube.com/embed/wQnDf-74ysY?autoplay=1&rel=0" title="How SDS Manager Works"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen
                style={{position:'absolute',inset:0,width:'100%',height:'100%',border:'none'}} />
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

/* ══════════════════════════════════════════════════════════
   WEBINARS
══════════════════════════════════════════════════════════ */
const WEBINARS = [
  {tag:'Weekly',title:'Webinar: Getting Started with SDS Manager',date:'Jun 25, 2026',time:'11:00 AM EST',link:'https://sdsmanager.com/us/'},
  {tag:'Monthly',title:'Advanced Chemical Inventory & Compliance Tips',date:'Jul 8, 2026',time:'2:00 PM EST',link:'https://sdsmanager.com/us/'},
  {tag:'Monthly',title:'DirectSDS for eCommerce -- Live Demo',date:'Jul 15, 2026',time:'1:00 PM EST',link:'https://sdsmanager.com/us/'},
]
function WebinarsSection() {
  return (
    <section style={{background:'linear-gradient(135deg,#e8eaff,#dde0ff)',padding:'72px 0'}}>
      <div className="container">
        <h2 style={{textAlign:'center',fontFamily:'var(--font-display)',fontSize:'clamp(1.75rem,3.5vw,2.25rem)',fontWeight:800,color:'var(--navy-800)',letterSpacing:'-0.02em',marginBottom:40}}>Upcoming Webinars</h2>
        <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(260px,1fr))',gap:20,maxWidth:900,margin:'0 auto'}}>
          {WEBINARS.map((w,i)=>(
            <div key={i} style={{background:'#fff',borderRadius:'var(--radius-xl)',padding:26,boxShadow:'var(--shadow-md)',display:'flex',flexDirection:'column',gap:12}}>
              <span style={{display:'inline-flex',alignSelf:'flex-start',background:'var(--blue-600)',color:'#fff',fontSize:11,fontWeight:700,borderRadius:'var(--radius-pill)',padding:'3px 11px',letterSpacing:'.04em'}}>{w.tag}</span>
              <h3 style={{fontFamily:'var(--font-display)',fontSize:15.5,fontWeight:700,color:'var(--navy-800)',lineHeight:1.4}}>{w.title}</h3>
              <div style={{fontSize:13,color:'var(--text-muted)',display:'flex',alignItems:'center',gap:6}}>
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                  {w.date} · {w.time}
                </div>
              <a href={w.link} target="_blank" rel="noreferrer" style={{display:'inline-flex',alignItems:'center',gap:6,color:'var(--blue-600)',fontSize:14,fontWeight:600,textDecoration:'none',marginTop:'auto'}}>
                Register Now <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ══════════════════════════════════════════════════════════
   HOW IT WORKS -- barcode image + expanded accordion (Image 1)
══════════════════════════════════════════════════════════ */
const HOW_ITEMS = [
  {q:'Build Your SDS Library: Import Yourself or Let Us Help',a:'Upload your existing SDS files, import from our 18M+ database by product name or CAS number, or let our team build your entire library for free. Most customers are live within 5-7 business days.'},
  {q:'QR Code Posters: One-Click Access to Safety Information',a:'Print unique QR code posters for each location. Employees simply scan the code to instantly view all SDSs for that site -- no login needed, works on any smartphone.'},
  {q:'Barcode: Access SDS by Scanning Product Barcode',a:'Workers scan any product barcode with their phone camera. SDS Manager instantly retrieves and displays the correct Safety Data Sheet -- even offline with the mobile app.'},
  {q:'NFPA Labels: One click Generation of Secondary container labels',a:'Generate GHS-compliant secondary container labels with the correct NFPA diamond, hazard pictograms, and signal words in a single click from any SDS in your library.'},
  {q:'SDS App: iOS & Android App',a:'The SDS Manager app gives every worker full offline access to your SDS library. Available free on the App Store and Google Play for iOS and Android devices.'},
  {q:'Chemical Risk Assessment: Voice-Assisted',a:'Create detailed chemical risk assessments with our voice-assisted tool. Specify required PPE, first aid measures, and control procedures linked directly to your SDS data.'},
  {q:'EPA Reporting: Track Hazardous Chemicals, Their Usage, and Disposal',a:'Automatically track chemical usage and disposal for EPA Tier I/II reporting and OSHA 300 log compliance. Export audit-ready reports in PDF or Excel format.'},
  {q:'Transport Label',a:'Generate UN/GHS-compliant transport labels for hazardous goods shipping. Supports DOT, ADR, IATA, and IMDG regulations for domestic and international shipments.'},
  {q:'PPE Approval',a:'Define and enforce required Personal Protective Equipment for each chemical and task. Workers receive clear PPE requirements before starting any chemical-handling procedure.'},
  {q:'Disposal Classification',a:'Classify chemical waste according to EPA, RCRA, and local environmental regulations. Generate compliant waste labels and disposal documentation automatically.'},
  {q:'SDS Quality Validation',a:'AI-powered validation checks all 16 SDS sections against GHS Rev 7 and OSHA HazCom 2025 requirements, flagging incomplete or non-compliant information before an inspection.'},
  {q:'SDS Compliance',a:'Monitor your entire SDS library for compliance with REACH, WHMIS, EU CLP, and other global regulations. Get automatic alerts when substances are added to restricted lists.'},
  {q:'Tasks Management',a:'Assign safety tasks with chemical-specific instructions to team members. Track completion, get read receipts, and maintain a full audit trail of all safety activities.'},
  {q:'Chemical Usage Log',a:'Automatically log chemical usage amounts, dates, locations, and responsible parties. Use the data for waste disposal, exposure tracking, and regulatory reporting.'},
  {q:'AI Chatbot',a:'Ask any question about chemicals in your library in plain language. The AI chatbot retrieves answers directly from your SDSs and displays section references for verification.'},
]

function HowItWorksSection() {
  return (
    <section style={{background:'#fff',padding:'80px 0'}}>
      <div className="container">
        <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:64,alignItems:'flex-start'}} className="how-grid">
          {/* Left: barcode scan visual (Image 1 shows barcode scanner beside the accordion) */}
          <div style={{position:'sticky',top:'calc(var(--nav-h) + 24px)'}}>
            <div style={{borderRadius:'var(--radius-xl)',overflow:'hidden',boxShadow:'var(--shadow-lg)',background:'linear-gradient(135deg,var(--blue-50),#e0eeff)',minHeight:420,padding:24,display:'flex',flexDirection:'column',gap:20}}>
              <BarcodeScanCard />
            </div>
            {/* Guarantee banner (bottom of Image 1) */}
            <div style={{marginTop:20,background:'var(--yellow-100)',border:'1px solid var(--yellow-400)',borderRadius:'var(--radius-lg)',padding:'14px 18px',fontSize:13.5,lineHeight:1.6,color:'var(--gray-800)'}}>
              <strong>Our Guarantee:</strong> Our SDS System covers every function you need for complete{' '}
              <a href="/us/chemical-inventory-management/" style={{color:'var(--blue-600)',fontWeight:600}}>Chemical Hazard management</a>{' '}and{' '}
              <a href="/us/features/" style={{color:'var(--blue-600)',fontWeight:600}}>Chemical Data Management system</a>{' '}-- Nothing is missing
            </div>
          </div>
          {/* Right: accordion */}
          <div>
            <p className="ds-overline" style={{marginBottom:12}}>Chemical Management Software Made Easy</p>
            <h2 style={{fontFamily:'var(--font-display)',fontSize:'clamp(1.5rem,3vw,2rem)',fontWeight:800,color:'var(--navy-800)',letterSpacing:'-0.02em',marginBottom:28}}>
              How Safety Data Sheet (SDS) Management works
            </h2>
            <Accordion items={HOW_ITEMS} />
          </div>
        </div>
      </div>
      <style>{`@media(max-width:900px){.how-grid{grid-template-columns:1fr!important;gap:40px!important}}`}</style>
    </section>
  )
}

/* ══════════════════════════════════════════════════════════
   FREE MIGRATION SECTION (Image 2)
══════════════════════════════════════════════════════════ */
function MigrationSection() {
  const steps = [
    'Share a link to your SDS library with us',
    'Our team will migrate your SDSs, including location structures, to your new SDS Manager account within 5-7 business days.',
    "You'll receive an email confirmation with login details to access your SDS Manager account",
    'If you\'re satisfied, start your subscription. If not, we\'ll part ways as friends -- no hard feelings!',
  ]
  const benefitIcons = [
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--blue-600)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>,
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--blue-600)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/></svg>,
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--blue-600)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>,
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--blue-600)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
  ]
  const benefits = [
    {text:'Minimum 50% savings guaranteed'},
    {text:'Free migration of your SDS from your current vendor including location structure'},
    {text:'Free Training'},
    {text:'Join hundreds of customers who have already made the switch'},
  ]
  return (
    <section style={{background:'#fff',padding:'80px 0'}}>
      <div className="container">
        <div style={{textAlign:'center',marginBottom:52}}>
          <h2 style={{fontFamily:'var(--font-display)',fontSize:'clamp(1.75rem,3.5vw,2.25rem)',fontWeight:800,color:'var(--navy-800)',letterSpacing:'-0.02em',marginBottom:10}}>
            Free Migration from VelocityEHS, Sevron, HSI or Other Vendors
          </h2>
          <p style={{fontSize:16,color:'var(--blue-600)',fontWeight:600}}>Try free for 30 days after migration -- no commitment.</p>
        </div>
        <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:64,alignItems:'center'}} className="migration-grid">
          {/* Left: benefit cards stacked like Image 2 */}
          <div style={{position:'relative'}}>
            <div style={{background:'var(--yellow-400)',borderRadius:'var(--radius-2xl)',padding:'28px 20px 28px 20px',display:'flex',flexDirection:'column',gap:14}}>
              {benefits.map((b,i)=>(
                <div key={i} style={{background:'#fff',borderRadius:'var(--radius-lg)',padding:'14px 18px',display:'flex',alignItems:'center',gap:14,boxShadow:'var(--shadow-sm)',marginLeft:i%2===0?0:28,transition:'transform var(--dur-base)'}}>
                  <div style={{width:40,height:40,borderRadius:10,background: i===0?'var(--blue-100)':i===1?'#fce4e4':i===2?'var(--yellow-100)':'var(--blue-50)',display:'grid',placeItems:'center',flexShrink:0}}>{benefitIcons[i]}</div>
                  <span style={{fontSize:14,fontWeight:600,color:'var(--navy-800)',lineHeight:1.4}}>{b.text}</span>
                </div>
              ))}
            </div>
          </div>
          {/* Right: numbered steps */}
          <div>
            <div style={{display:'flex',flexDirection:'column',gap:20,marginBottom:36}}>
              {steps.map((s,i)=>(
                <div key={i} style={{display:'flex',gap:16,alignItems:'flex-start'}}>
                  <div style={{width:32,height:32,borderRadius:999,background:'var(--blue-600)',color:'#fff',display:'grid',placeItems:'center',fontFamily:'var(--font-display)',fontWeight:800,fontSize:14,flexShrink:0}}>{i+1}</div>
                  <p style={{fontSize:15,color:'var(--text-body)',lineHeight:1.65,paddingTop:4}}>{s}</p>
                </div>
              ))}
            </div>
            <Link to="/us/signup/" style={{display:'inline-flex',alignItems:'center',height:52,padding:'0 28px',borderRadius:'var(--radius-pill)',background:'var(--blue-600)',color:'#fff',fontWeight:700,fontSize:16,textDecoration:'none',fontFamily:'var(--font-body)',transition:'background var(--dur-base)'}}
              onMouseEnter={e=>e.currentTarget.style.background='var(--blue-700)'}
              onMouseLeave={e=>e.currentTarget.style.background='var(--blue-600)'}>
              Start Your Free Migration Now
            </Link>
          </div>
        </div>
      </div>
      <style>{`@media(max-width:900px){.migration-grid{grid-template-columns:1fr!important;gap:40px!important}}`}</style>
    </section>
  )
}

/* ══════════════════════════════════════════════════════════
   LET'S GET STARTED SECTION (Image 2 bottom)
══════════════════════════════════════════════════════════ */
function GetStartedSection({ onDemo }) {
  return (
    <section style={{background:'var(--gray-50)',padding:'72px 0'}}>
      <div className="container">
        <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:64,alignItems:'center'}} className="getstarted-grid">
          <div>
            <h2 style={{fontFamily:'var(--font-display)',fontSize:'clamp(2rem,4vw,2.75rem)',fontWeight:800,color:'var(--navy-800)',letterSpacing:'-0.02em',marginBottom:16}}>Let's get started!</h2>
            <p style={{fontSize:17,color:'var(--text-muted)',lineHeight:1.65,marginBottom:28}}>Join 10,000+ safety managers who trust SDS Manager for their chemical compliance. No credit card required -- your 30-day free trial starts immediately.</p>
            <div style={{display:'flex',gap:14,flexWrap:'wrap'}}>
              <Link to="/us/signup/" className="btn btn-primary btn-lg">Start Free Trial</Link>
              <button onClick={onDemo} className="btn btn-secondary btn-lg">Schedule a Demo</button>
            </div>
          </div>
          <div style={{background:'#fff',borderRadius:'var(--radius-2xl)',padding:32,boxShadow:'var(--shadow-lg)',border:'1px solid var(--border-subtle)'}}>
            <h3 style={{fontFamily:'var(--font-display)',fontSize:20,fontWeight:800,color:'var(--navy-800)',marginBottom:8}}>I'm looking for SDS Software</h3>
            <p style={{fontSize:15,color:'var(--text-muted)',marginBottom:24,lineHeight:1.6}}>Let's schedule a 15-minute chat to discuss what SDS Manager can do for you.</p>
            <div style={{display:'flex',flexDirection:'column',gap:12}}>
              {[['Work email','email','you@company.com'],['Company name','text','Your company']].map(([label,type,ph])=>(
                <div key={label}>
                  <label style={{fontSize:13,fontWeight:600,color:'var(--text-strong)',display:'block',marginBottom:5}}>{label}</label>
                  <input type={type} placeholder={ph} style={{width:'100%',height:44,padding:'0 14px',border:'1.5px solid var(--border-default)',borderRadius:'var(--radius-md)',fontFamily:'var(--font-body)',fontSize:14,outline:'none'}}
                    onFocus={e=>e.target.style.borderColor='var(--blue-500)'} onBlur={e=>e.target.style.borderColor='var(--border-default)'} />
                </div>
              ))}
              <button onClick={onDemo} style={{height:48,width:'100%',borderRadius:'var(--radius-pill)',border:'none',cursor:'pointer',fontFamily:'var(--font-body)',fontSize:15,fontWeight:700,background:'var(--blue-600)',color:'#fff',marginTop:4,transition:'background var(--dur-base)'}}
                onMouseEnter={e=>e.currentTarget.style.background='var(--blue-700)'}
                onMouseLeave={e=>e.currentTarget.style.background='var(--blue-600)'}>
                Schedule a 15-min Chat
              </button>
            </div>
          </div>
        </div>
      </div>
      <style>{`@media(max-width:900px){.getstarted-grid{grid-template-columns:1fr!important;gap:36px!important}}`}</style>
    </section>
  )
}

/* ══════════════════════════════════════════════════════════
   SDS SOFTWARE SOLUTIONS
══════════════════════════════════════════════════════════ */
function AppSS({ type }) {
  if (type==='sds') return (
    <div style={{background:'#fff',borderRadius:8,overflow:'hidden',border:'1px solid var(--border-subtle)',fontSize:10}}>
      <div style={{background:'var(--blue-600)',padding:'6px 10px',display:'flex',alignItems:'center',gap:5}}>
        {['#ef4444','#f59e0b','#22c55e'].map(c=><div key={c} style={{width:7,height:7,borderRadius:999,background:c}}/>)}
      </div>
      <div style={{display:'flex',height:200}}>
        <div style={{width:110,background:'var(--gray-50)',borderRight:'1px solid var(--border-subtle)',padding:8}}>
          {['Dashboard','All my SDSs','My locations','Manage SDS Library','Global SDS Search','SDS compliance'].map(item=>(
            <div key={item} style={{padding:'3px 5px',fontSize:8.5,color:item==='SDS compliance'?'var(--blue-600)':'var(--text-muted)',fontWeight:item==='SDS compliance'?700:400,borderRadius:3,marginBottom:2,background:item==='SDS compliance'?'var(--blue-50)':'transparent'}}>{item}</div>
          ))}
        </div>
        <div style={{flex:1,padding:10}}>
          <div style={{fontSize:8.5,fontWeight:700,color:'var(--navy-800)',marginBottom:7}}>Outdated Safety Data Sheets</div>
          <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:5,marginBottom:7}}>
            {[['2/1540','Outdated SDS'],['522/1107','Risk Assessed'],['4/12','Job Procedures'],['71/71','SDS Approved']].map(([v,l])=>(
              <div key={l} style={{background:'var(--gray-50)',borderRadius:5,padding:'5px 7px'}}>
                <div style={{fontFamily:'var(--font-display)',fontWeight:800,fontSize:12,color:'var(--navy-800)'}}>{v}</div>
                <div style={{fontSize:7.5,color:'var(--text-muted)'}}>{l}</div>
              </div>
            ))}
          </div>
          {[['REACH Authorization','OK','teal'],['ECHA Candidate','Attention','warning'],['REACH restricted','Approval','warning']].map(([l,s,t])=>(
            <div key={l} style={{display:'flex',justifyContent:'space-between',padding:'2px 5px',fontSize:7.5,borderBottom:'1px solid var(--gray-100)'}}>
              <span>{l}</span>
              <span style={{fontWeight:700,color:t==='teal'?'var(--success)':'var(--warning)',background:t==='teal'?'var(--success-bg)':'var(--warning-bg)',borderRadius:2,padding:'1px 4px'}}>{s}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
  return (
    <div style={{background:'#fff',borderRadius:8,overflow:'hidden',border:'1px solid var(--border-subtle)',fontSize:10}}>
      <div style={{background:'var(--gray-50)',padding:'6px 10px',display:'flex',alignItems:'center',gap:5,borderBottom:'1px solid var(--border-subtle)'}}>
        {['#ef4444','#f59e0b','#22c55e'].map(c=><div key={c} style={{width:7,height:7,borderRadius:999,background:c}}/>)}
        <div style={{marginLeft:'auto',display:'flex',gap:8,fontSize:8}}>
          <span style={{color:'var(--blue-600)',fontWeight:700,borderBottom:'1.5px solid var(--blue-600)'}}>Dashboard</span>
          <span style={{color:'var(--text-muted)'}}>Library</span>
        </div>
      </div>
      <div style={{padding:12,height:200}}>
        <div style={{fontSize:8.5,fontWeight:700,color:'var(--navy-800)',marginBottom:3}}>Authoring</div>
        <div style={{fontSize:10,fontWeight:800,color:'var(--blue-600)',marginBottom:8}}>Section 3: Ingredient Details</div>
        <div style={{display:'grid',gridTemplateColumns:'130px 1fr',gap:6}}>
          <div>{['1. Product Details','2. Dashboard','3. Ingredient Details','5. Physical Properties','14. Transport Info'].map((s,i)=>(
            <div key={s} style={{padding:'3px 5px',fontSize:7.5,color:i===2?'#fff':'var(--text-muted)',fontWeight:i===2?700:400,borderRadius:3,marginBottom:2,background:i===2?'var(--blue-600)':'transparent'}}>{s}</div>
          ))}</div>
          <div>
            <div style={{fontSize:8.5,fontWeight:700,color:'var(--navy-800)',marginBottom:5}}>Chemical List</div>
            {[['67-84-1','50','40-50'],['(eg.57-56-1)','eg.20','eg.1-4']].map(([cas,pct,disp],i)=>(
              <div key={i} style={{display:'grid',gridTemplateColumns:'1fr 1fr 1fr',gap:3,marginBottom:3,padding:'3px 5px',background:'var(--gray-50)',borderRadius:3,fontSize:7.5}}>
                <span style={{color:'var(--text-muted)'}}>{cas}</span>
                <span style={{color:'var(--navy-800)',fontWeight:600}}>{pct}</span>
                <span style={{color:'var(--text-muted)'}}>{disp}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
function SoftwareSolutions() {
  const sols=[
    {type:'sds',title:'SDS Manager -- SDS Management, Compliance & Employee Access',desc:'SDS Manager simplifies safety data sheet compliance with an easy platform for storing, organizing, and accessing Safety Data Sheets.',link:'/us/features/'},
    {type:'exactsds',title:'ExactSDS -- SDS Authoring, Creation & Translation',desc:'ExactSDS automates compliant SDS authoring across 50+ countries. Quickly generate GHS-aligned Safety Data Sheets with built-in translation and up-to-date regulatory support.',link:'/us/sds-authoring/'},
  ]
  return (
    <section style={{background:'var(--gray-50)',padding:'80px 0'}}>
      <div className="container">
        <h2 style={{textAlign:'center',fontFamily:'var(--font-display)',fontSize:'clamp(1.75rem,3.5vw,2.25rem)',fontWeight:800,color:'var(--navy-800)',letterSpacing:'-0.02em',marginBottom:52}}>SDS Software Solutions</h2>
        <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:40}} className="solutions-grid">
          {sols.map(s=>(
            <div key={s.type}>
              <div style={{background:'linear-gradient(180deg,#e5e7eb,#d1d5db)',borderRadius:'12px 12px 0 0',padding:'10px 10px 0',boxShadow:'var(--shadow-lg)'}}>
                <div style={{background:'#fff',borderRadius:'6px 6px 0 0',overflow:'hidden'}}><AppSS type={s.type}/></div>
              </div>
              <div style={{height:12,width:'110%',marginLeft:'-5%',background:'linear-gradient(180deg,#d1d5db,#9ca3af)',borderRadius:'0 0 10px 10px',marginBottom:20}}/>
              <h3 style={{fontFamily:'var(--font-display)',fontSize:17,fontWeight:700,color:'var(--blue-600)',marginBottom:10,lineHeight:1.35}}>{s.title}</h3>
              <p style={{fontSize:14,color:'var(--text-muted)',lineHeight:1.65,marginBottom:12}}>{s.desc}</p>
              <Link to={s.link} style={{display:'inline-flex',alignItems:'center',gap:6,color:'var(--blue-600)',fontWeight:600,fontSize:14,textDecoration:'none'}}>Learn more <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg></Link>
            </div>
          ))}
        </div>
        <style>{`@media(max-width:768px){.solutions-grid{grid-template-columns:1fr!important}}`}</style>
      </div>
    </section>
  )
}

/* ══════════════════════════════════════════════════════════
   FEATURES GRID
══════════════════════════════════════════════════════════ */
const FEAT_ICONS = {
  library: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--blue-600)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>,
  update: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--teal-600)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/></svg>,
  qr: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--yellow-600)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>,
  globe: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--blue-600)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>,
  check: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--teal-600)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>,
  ai: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--navy-800)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>,
}
const FEATURES=[
  {icon:FEAT_ICONS.library,iconBg:'#dbeafe',img:'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600&h=340&fit=crop',title:'Centralized SDS Library',desc:'Every Safety Data Sheet in one searchable place — organized by location and always current.',to:'/us/search/'},
  {icon:FEAT_ICONS.update,iconBg:'#d1fae5',img:'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=600&h=340&fit=crop',title:'Always Up to Date',desc:'We automatically keep your safety data sheets current so you\'re always inspection-ready.',to:'/us/'},
  {icon:FEAT_ICONS.qr,iconBg:'#fef3c7',img:'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&h=340&fit=crop',title:'Instant QR Access',desc:'Employees reach the right SDS through intranet links, QR posters, or the mobile app.',to:'/us/risk-assessment/'},
  {icon:FEAT_ICONS.globe,iconBg:'#dbeafe',img:'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&h=340&fit=crop',title:'40 Languages',desc:'Give every worker SDS access in their own language across 50+ countries worldwide.',to:'/us/features/'},
  {icon:FEAT_ICONS.check,iconBg:'#d1fae5',img:'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&h=340&fit=crop',title:'OSHA HazCom Compliant',desc:'Stay aligned with HazCom 2025, GHS Rev 7 and REACH with built-in validation tools.',to:'/us/certifications/'},
  {icon:FEAT_ICONS.ai,iconBg:'#fef9c3',img:'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=600&h=340&fit=crop',title:'SDS AI Assistant',desc:'Ask questions about any chemical and get instant, sourced answers from your library.',to:'/us/features/'},
]
const TONES={blue:'var(--blue-100)',teal:'var(--teal-100)',yellow:'var(--yellow-100)'}
function FeatCard({img,tone,title,desc,to}) {
  return (
    <Link to={to} style={{textDecoration:'none',display:'block'}}>
      <div className="card" style={{borderRadius:'var(--radius-lg)',padding:24,height:'100%'}}>
        <div style={{width:56,height:56,borderRadius:'var(--radius-md)',background:TONES[tone]||TONES.blue,overflow:'hidden',marginBottom:16,flexShrink:0}}>
          <img src={img} alt={title} style={{width:'100%',height:'100%',objectFit:'cover'}} loading="lazy" />
        </div>
        <h3 style={{fontFamily:'var(--font-display)',fontSize:'var(--fs-body)',fontWeight:'var(--fw-bold)',color:'var(--text-strong)',marginBottom:8}}>{title}</h3>
        <p style={{fontSize:'var(--fs-body-sm)',lineHeight:'var(--lh-body)',color:'var(--text-muted)',margin:0}}>{desc}</p>
      </div>
    </Link>
  )
}

const TESTIMONIALS=[
  {quote:'SDS Manager transformed how our safety and regulatory teams work -- efficiency and compliance went up across every plant.',name:'Andrew Smigiel',role:'Plastipak'},
  {quote:'Migrating 4,000 SDS took an afternoon. Our employees now find any sheet by scanning a QR code on the wall.',name:'Michael Chappell',role:'Geneva Nitrogen'},
  {quote:'The automatic revision alerts alone are worth it. We are never caught with an outdated safety data sheet again.',name:'Henderson Watson',role:'NHCS'},
]
const PRICING=[
  {name:'Free',price:'$ 0',period:'/month',description:'Perfect for getting started',features:['Up to 200 SDSs','SDS database search (17M+)','Mobile app access','Employee QR access'],ctaLabel:'Start for Free'},
  {name:'Basic',price:'$ 39',period:'/month',description:'For growing teams',features:['Up to 500 SDSs','All Free features','Automatic SDS update alerts','Compliance dashboard','Secondary container labels'],ctaLabel:'Start 30-Day Trial'},
  {name:'Premium',price:'$ 89',period:'/month',description:'Full-featured multi-site',features:['Unlimited SDSs','All Basic features','Chemical inventory tracking','Risk assessments & JHA','Multi-location management'],ctaLabel:'Start 30-Day Trial',recommended:true,recommendedLabel:'Most Popular'},
  {name:'Enterprise',price:'Custom',period:'',description:'Tailored for global orgs',features:['All Premium features','SDS authoring (ExactSDS)','DirectSDS distribution','Dedicated account manager'],ctaLabel:'Contact Sales',ctaVariant:'accent'},
]
const FAQS=[
  {q:'Can SDS Manager help me set up my library?',a:'Yes -- our onboarding team sources your SDSs and builds your library for free. Share your product list and we handle everything within 5-7 business days.'},
  {q:'How do employees access the SDS software?',a:'Employees access SDSs via QR code posters, an intranet link, or the SDS Manager mobile app for iOS and Android. No employee login or account is required.'},
  {q:'Can I access SDSs offline?',a:'Yes. The SDS Manager app caches your library for offline access, so workers always have the safety information they need -- even without internet connectivity.'},
  {q:'Does SDS Manager comply with OSHA HazCom?',a:"Absolutely. SDS Manager meets OSHA's Hazard Communication Standard (29 CFR 1910.1200) and supports GHS, EU CLP, WHMIS, REACH, and other global frameworks."},
  {q:'How is pricing calculated?',a:'Pricing is based solely on the number of SDSs in your library. There are no per-user fees or hidden charges. Our free plan supports up to 200 SDSs forever.'},
]

/* ══════════════════════════════════════════════════════════
   HOME PAGE
══════════════════════════════════════════════════════════ */
export default function Home() {
  const { t, code } = useLocale()
  const [demoOpen, setDemoOpen] = useState(false)
  return (
    <>
      <Helmet>
        <title>Safety Data Sheet Management System | Online MSDS software | US</title>
        <meta name="description" content="Guaranteed lowest price. OSHA Compliant. Always up-to-date SDS Database. Instant Employee access. Fully automated. 30-day free trial." />
      </Helmet>

      {/* Hero — two-column layout: text left, compliance panel right */}
      <section style={{position:'relative',paddingTop:72,paddingBottom:0,overflow:'hidden',
        background:'radial-gradient(ellipse 140% 80% at 60% -10%, #dbeafe 0%, #eff6ff 35%, #f8faff 60%, #ffffff 100%)'}}>

        {/* Global page texture — repeating dot grid at ultra-low opacity */}
        <div style={{position:'absolute',inset:0,pointerEvents:'none',zIndex:0,
          backgroundImage:`url("data:image/svg+xml,%3Csvg width='32' height='32' viewBox='0 0 32 32' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='2' cy='2' r='1.2' fill='%232563eb' fill-opacity='0.045'/%3E%3C/svg%3E")`,
          backgroundRepeat:'repeat'}}/>
        {/* Soft radial bloom top-right */}
        <div style={{position:'absolute',top:'-20%',right:'-10%',width:'55%',height:'120%',pointerEvents:'none',zIndex:0,
          background:'radial-gradient(ellipse at center, rgba(99,102,241,.07) 0%, transparent 70%)'}}/>

        <div style={{maxWidth:'var(--container-max)',margin:'0 auto',padding:'0 var(--gutter)',position:'relative',zIndex:1}}>
          <div style={{display:'grid',gridTemplateColumns:'1fr 440px',gap:56,alignItems:'center',paddingBottom:56}} className="hero-split-home">

            {/* Left column — text */}
            <div>
              <div style={{fontSize:12,fontWeight:800,letterSpacing:'0.12em',textTransform:'uppercase',color:'var(--blue-600)',marginBottom:14}}>CHEMICAL COMPLIANCE SOFTWARE</div>
              <h1 style={{fontSize:'clamp(2.25rem,4.5vw,3.5rem)',fontWeight:800,lineHeight:1.08,letterSpacing:'-0.025em',color:'var(--navy-800)',marginBottom:24,fontFamily:'var(--font-display)'}}>
                Easily Manage SDS &amp; Stay OSHA HazCom Compliant
              </h1>
              <div style={{display:'flex',flexDirection:'column',gap:16,marginBottom:28}}>
                {[
                  {bold:'Free Setup & Training:', rest:' We source your SDS and set up your online SDS library for free.'},
                  {bold:'Stay Up to Date:', rest:' We automatically keep your safety data sheets up to date.'},
                  {bold:'QR Code access:', rest:' Instant SDS access for employees through intranet links, QR code posters, or the SDS app for iOS/Android.'},
                ].map(item => (
                  <div key={item.bold} style={{display:'flex',gap:12,alignItems:'flex-start'}}>
                    <div style={{width:8,height:8,borderRadius:'50%',background:'var(--navy-800)',flexShrink:0,marginTop:8}}/>
                    <p style={{fontSize:17,lineHeight:1.65,color:'var(--text-body)',margin:0}}>
                      <strong style={{color:'var(--navy-800)'}}>{item.bold}</strong>{item.rest}
                    </p>
                  </div>
                ))}
              </div>
              <p style={{fontSize:14,color:'var(--blue-600)',marginBottom:24,lineHeight:1.5}}>
                The price is solely based on number of Safety Data Sheets in your library.
              </p>
              <div style={{display:'flex',gap:14,flexWrap:'wrap',marginBottom:16}}>
                <button onClick={()=>setDemoOpen(true)} className="btn btn-secondary btn-lg">Schedule a Demo</button>
                <Link to="/us/signup/" className="btn btn-primary btn-lg">Start Free Trial</Link>
              </div>
              <p style={{fontSize:14,color:'var(--blue-600)',fontWeight:500}}>30 day free trial. No credit card required.</p>
            </div>

            {/* Right column — glassmorphic compliance panel */}
            <div style={{
              borderRadius:24,padding:'28px 24px',
              background:'rgba(255,255,255,0.55)',
              backdropFilter:'blur(20px)',WebkitBackdropFilter:'blur(20px)',
              border:'1px solid rgba(255,255,255,0.8)',
              boxShadow:'0 20px 25px -5px rgba(37,99,235,.1), 0 8px 10px -6px rgba(37,99,235,.06), inset 0 1px 0 rgba(255,255,255,.9)'
            }}>
              <div style={{display:'flex',flexDirection:'column',gap:12}}>
                {[
                  {
                    icon:<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--blue-600)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>,
                    title:'17M+ Safety Data Sheets',
                    desc:"Search the world's largest SDS database — always current, always compliant.",
                    img:'https://images.unsplash.com/photo-1568992687947-868a62a9f521?w=320&h=120&fit=crop&q=60',
                  },
                  {
                    icon:<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--blue-600)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/></svg>,
                    title:'Automatic SDS Updates',
                    desc:'We monitor supplier websites and alert you when new revisions are available.',
                    img:'https://images.unsplash.com/photo-1518770660439-4636190af475?w=320&h=120&fit=crop&q=60',
                  },
                  {
                    icon:<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--blue-600)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>,
                    title:'Instant QR Code Access',
                    desc:'Employees scan a QR poster to access all SDSs — no login required.',
                    img:'https://images.unsplash.com/photo-1595079676339-1534801ad6cf?w=320&h=120&fit=crop&q=60',
                  },
                  {
                    icon:<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--blue-600)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>,
                    title:'39+ Languages',
                    desc:'Full SDS management in every language your workforce needs.',
                    img:'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=320&h=120&fit=crop&q=60',
                  },
                  {
                    icon:<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--blue-600)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>,
                    title:'OSHA HazCom 2025 Ready',
                    desc:'GHS Rev 7, REACH, and 50+ country regulations built in.',
                    img:'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=320&h=120&fit=crop&q=60',
                  },
                ].map(item => (
                  <div key={item.title} style={{
                    display:'flex',gap:14,alignItems:'center',padding:'14px 16px',
                    background:'rgba(255,255,255,0.82)',
                    borderRadius:14,
                    backdropFilter:'blur(10px)',WebkitBackdropFilter:'blur(10px)',
                    border:'1px solid rgba(255,255,255,0.9)',
                    boxShadow:'0 2px 8px rgba(37,99,235,.06)',
                    position:'relative',overflow:'hidden',
                    transition:'transform 180ms ease, box-shadow 180ms ease',
                  }}
                    onMouseEnter={e=>{e.currentTarget.style.transform='translateY(-1px)';e.currentTarget.style.boxShadow='0 6px 20px rgba(37,99,235,.12)'}}
                    onMouseLeave={e=>{e.currentTarget.style.transform='translateY(0)';e.currentTarget.style.boxShadow='0 2px 8px rgba(37,99,235,.06)'}}>
                    {/* Contextual photo — right side, fades to white on left */}
                    <div style={{
                      position:'absolute',right:0,top:0,bottom:0,width:'52%',pointerEvents:'none',
                      backgroundImage:`url("${item.img}")`,
                      backgroundSize:'cover',backgroundPosition:'center',
                    }}>
                      {/* Gradient mask: full white on left edge → transparent on right */}
                      <div style={{position:'absolute',inset:0,background:'linear-gradient(to right, rgba(255,255,255,1) 0%, rgba(255,255,255,0.6) 40%, rgba(255,255,255,0.08) 100%)'}}/>
                    </div>
                    <div style={{width:40,height:40,borderRadius:10,background:'linear-gradient(135deg,#eff6ff,#dbeafe)',display:'grid',placeItems:'center',flexShrink:0,boxShadow:'0 2px 8px rgba(37,99,235,.15)',position:'relative',zIndex:1}}>
                      {item.icon}
                    </div>
                    <div style={{position:'relative',zIndex:1}}>
                      <div style={{fontFamily:'var(--font-display)',fontWeight:700,fontSize:15,color:'var(--navy-800)',marginBottom:2}}>{item.title}</div>
                      <div style={{fontSize:12.5,color:'#64748b',lineHeight:1.5}}>{item.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <style>{'.hero-split-home{} @media(max-width:1024px){.hero-split-home{grid-template-columns:1fr!important}}'}</style>
        </div>
      </section>

      {/* Laptop visual below hero */}
      <section style={{background:'linear-gradient(180deg,var(--blue-50) 0%,#fff 100%)',paddingBottom:48}}>
        <div style={{maxWidth:'var(--container-max)',margin:'0 auto',padding:'0 var(--gutter)',paddingBottom:72}}>
          <LaptopVisual />
        </div>
      </section>

      {/* Stats */}
      <div style={{maxWidth:'var(--container-max)',margin:'-32px auto 8px',padding:'0 var(--gutter)',position:'relative',zIndex:2}}>
        <div className="stat-card"><StatBar /></div>
      </div>

      {/* Customer logos carousel */}
      <section style={{padding:'56px 0',background:'#fff'}}>
        <div className="container">
          <CustomerLogoCarousel label="Trusted by 10,000+ safety managers worldwide" />
        </div>
      </section>

      {/* Feature grid */}
      <section className="section section-gray">
        <div className="container">
          <div style={{textAlign:'center',maxWidth:660,margin:'0 auto 48px'}}>
            <p className="ds-overline" style={{marginBottom:12}}>Everything in one platform</p>
            <h2 style={{fontFamily:'var(--font-display)',fontSize:'2.5rem',fontWeight:800,color:'var(--navy-800)',letterSpacing:'-0.02em'}}>Chemical management made easy</h2>
          </div>
          <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:20}} className="feat-grid">
            {FEATURES.map(f=><ImageCard key={f.title} {...f} />)}
          </div>
          <style>{`@media(max-width:900px){.feat-grid{grid-template-columns:repeat(2,1fr)!important}}@media(max-width:540px){.feat-grid{grid-template-columns:1fr!important}}`}</style>
        </div>
      </section>

      {/* Feature rows */}
      <section className="section">
        <div className="container">
          {[
            {eyebrow:'Chemical Inventory',title:'Know every chemical, at every site',desc:'Track quantities, locations and hazard classes across your whole organization. Spot restricted substances before an inspector does.',bullets:['Location-based organization','Hazardous product alerts','Usage & disposal tracking'],to:'/us/chemical-inventory-management/',img:'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=600&h=400&fit=crop'},
            {eyebrow:'DirectSDS Distribution',title:'Automate SDS delivery to your customers',desc:'Map product SKUs to the right SDS and let DirectSDS email the current version automatically whenever it changes.',bullets:['Permanent SDS links for product pages','Auto-replacement of outdated versions','GHS pictograms on your store'],to:'/us/sds-distribution/',img:'https://images.unsplash.com/photo-1566438480900-0609be27a4be?w=600&h=400&fit=crop'},
          ].map((r,i)=>(
            <div key={r.title} style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:56,alignItems:'center',padding:'56px 0',borderTop:i>0?'1px solid var(--border-subtle)':'none',direction:i%2?'rtl':'ltr'}} className="feat-row">
              <div style={{direction:'ltr'}}>
                <p className="ds-overline" style={{marginBottom:12}}>{r.eyebrow}</p>
                <h3 style={{fontFamily:'var(--font-display)',fontSize:'clamp(1.5rem,3vw,2rem)',fontWeight:800,color:'var(--navy-800)',letterSpacing:'-0.02em',marginBottom:16}}>{r.title}</h3>
                <p style={{fontSize:17,lineHeight:1.65,color:'var(--text-muted)',marginBottom:22}}>{r.desc}</p>
                {r.bullets.map(b=><div key={b} style={{display:'flex',gap:10,alignItems:'center',marginBottom:10}}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--blue-600)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
                  <span style={{color:'var(--text-body)',fontSize:15.5}}>{b}</span>
                </div>)}
                <Link to={r.to} className="btn btn-primary" style={{marginTop:22}}>Learn more →</Link>
              </div>
              <div style={{direction:'ltr',borderRadius:20,overflow:'hidden',boxShadow:'var(--shadow-lg)',aspectRatio:'4/3'}}>
                <img src={r.img} alt={r.title} style={{width:'100%',height:'100%',objectFit:'cover',display:'block'}} loading="lazy" />
              </div>
            </div>
          ))}
          <style>{`@media(max-width:1024px){.feat-row{grid-template-columns:1fr!important;direction:ltr!important}}`}</style>
        </div>
      </section>

      {/* ── NEW SECTIONS ─────────────────────────────────────────── */}
      <VideoSection />
      <HowItWorksSection />
      <WebinarsSection />
      <SoftwareSolutions />
      <MigrationSection />
      <GetStartedSection onDemo={()=>setDemoOpen(true)} />

      {/* Testimonials */}
      <section className="section section-gray">
        <div className="container">
          <h2 style={{textAlign:'center',fontFamily:'var(--font-display)',fontSize:'2.5rem',fontWeight:800,color:'var(--navy-800)',letterSpacing:'-0.02em',marginBottom:48}}>Loved by safety teams</h2>
          <div className="grid-3">
            {TESTIMONIALS.map(t=><TestimonialCard key={t.name} {...t} />)}
          </div>
          <div style={{textAlign:'center',marginTop:32}}>
            <Link to="/us/customer-stories/" className="btn btn-secondary">Read all customer stories →</Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section section-gray">
        <div className="container" style={{maxWidth:'var(--container-narrow)'}}>
          <h2 style={{textAlign:'center',fontFamily:'var(--font-display)',fontSize:'2rem',fontWeight:800,color:'var(--navy-800)',letterSpacing:'-0.02em',marginBottom:40}}>Frequently asked questions</h2>
          <Accordion items={FAQS} />
        </div>
      </section>

      <CTASection title="Ready to get started?" desc="Start your free 30-day trial -- no credit card, no strings attached." primary="Start Free Trial" secondary="Contact Us" />

      {demoOpen && <DemoModal onClose={()=>setDemoOpen(false)} />}
    </>
  )
}
