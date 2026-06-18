import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'

const TRUST = [
  {icon:'🛡️',text:'OSHA HazCom & GHS compliant out of the box'},
  {icon:'🗄️',text:'18M+ Safety Data Sheets ready to import'},
  {icon:'👥',text:'Trusted by 10,000+ safety managers'},
  {icon:'✅',text:'ISO 27001, 27017, 27018 & 9001 certified'},
  {icon:'🚀',text:'Free SDS library setup by our team'},
  {icon:'💳',text:'No credit card required for 30-day trial'},
]

export default function Signup() {
  const [step, setStep] = useState(1)
  const [done, setDone] = useState(false)
  const [form, setForm] = useState({email:'',name:'',password:'',company:'',size:'1–50',sds:'Up to 200',industry:'Manufacturing',role:'Safety Manager'})
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()
  const up = (k,v) => setForm(p=>({...p,[k]:v}))

  const validate1 = () => {
    const e = {}
    if (!form.email || !form.email.includes('@')) e.email = 'Valid email required'
    if (!form.name || form.name.trim().length < 2) e.name = 'Full name required'
    if (form.password.length < 8) e.password = 'At least 8 characters'
    setErrors(e); return !Object.keys(e).length
  }
  const handleNext = () => { if (validate1()) setStep(2) }
  const handleSubmit = async e => {
    e.preventDefault()
    setLoading(true)
    await new Promise(r=>setTimeout(r,1400))
    setLoading(false)
    setDone(true)
  }

  const inputS = (err) => ({ width:'100%', height:48, padding:'0 16px', fontFamily:'var(--font-body)', fontSize:15, color:'var(--text-strong)', background:'#fff', border:`1.5px solid ${err?'var(--danger)':'var(--border-default)'}`, borderRadius:'var(--radius-md)', outline:'none', transition:'all var(--dur-base)' })
  const focus = e => e.target.style.borderColor='var(--blue-500)'
  const blur  = (err,e) => e.target.style.borderColor = err?'var(--danger)':'var(--border-default)'

  return (
    <>
      <Helmet>
        <title>Start Your Free 30-Day Trial | SDS Manager</title>
        <meta name="description" content="30 days full access. No credit card required. No commitment to purchase. Start your SDS Manager trial today." />
      </Helmet>

      <div style={{ display:'grid', gridTemplateColumns:'1fr 1.1fr', minHeight:'100vh' }} className="signup-layout">
        {/* Left dark panel */}
        <div style={{ background:'linear-gradient(160deg,var(--navy-800),var(--navy-900))', padding:'48px 52px', display:'flex', flexDirection:'column', justifyContent:'space-between' }} className="signup-left">
          <Link to="/us/" style={{ display:'flex', alignItems:'center', gap:12, textDecoration:'none', marginBottom:48 }}>
            <img src="/logo-full-yellow-white.png" alt="SDS Manager" height={38} style={{ height:38, width:'auto' }} onError={e=>e.target.style.display='none'} />
          </Link>
          <div style={{ flex:1 }}>
            <h2 style={{ color:'#fff', fontFamily:'var(--font-display)', fontSize:'clamp(1.6rem,3vw,2.25rem)', fontWeight:800, lineHeight:1.15, letterSpacing:'-0.02em', marginBottom:32 }}>
              Start managing chemical safety in minutes.
            </h2>
            <div style={{ display:'flex', flexDirection:'column', gap:18 }}>
              {TRUST.map(({icon,text})=>(
                <div key={text} style={{ display:'flex', gap:14, alignItems:'center' }}>
                  <div style={{ width:40, height:40, borderRadius:10, background:'rgba(255,255,255,.08)', display:'grid', placeItems:'center', flexShrink:0, fontSize:20, border:'1px solid rgba(255,255,255,.12)' }}>{icon}</div>
                  <span style={{ fontSize:15.5, color:'rgba(255,255,255,.88)', lineHeight:1.45 }}>{text}</span>
                </div>
              ))}
            </div>
            {/* QR code visual */}
            <div style={{ marginTop:36, borderRadius:'var(--radius-xl)', overflow:'hidden', border:'1px solid rgba(255,255,255,.1)' }}>
              <img src="https://sdsmanager.com/images/home-v4/qr-code/background/us/horizontal.webp" alt="QR Code access" style={{ width:'100%', display:'block' }} onError={e=>e.target.style.display='none'} />
            </div>
          </div>
          {/* Testimonial */}
          <div style={{ background:'rgba(255,255,255,.06)', borderRadius:'var(--radius-xl)', padding:'18px 22px', border:'1px solid rgba(255,255,255,.1)', marginTop:32 }}>
            <div style={{ display:'flex', gap:3, marginBottom:8 }}>
              {[0,1,2,3,4].map(s=><svg key={s} width="14" height="14" viewBox="0 0 24 24" fill="var(--yellow-500)"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>)}
            </div>
            <p style={{ fontSize:14, color:'rgba(255,255,255,.85)', lineHeight:1.55, marginBottom:10 }}>"Migrating 4,000 SDS took an afternoon. Our employees now find any sheet by scanning a QR code."</p>
            <div style={{ fontSize:12.5, color:'rgba(255,255,255,.5)' }}>Michael Chappell — Geneva Nitrogen</div>
          </div>
        </div>

        {/* Right form */}
        <div style={{ background:'#fff', padding:'48px 52px', display:'flex', alignItems:'center', justifyContent:'center' }}>
          <div style={{ width:'100%', maxWidth:460 }}>
            {done ? (
              <div style={{ textAlign:'center' }}>
                <div style={{ width:80, height:80, borderRadius:999, background:'var(--success-bg)', display:'grid', placeItems:'center', margin:'0 auto 24px' }}>
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="var(--success)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
                </div>
                <h1 style={{ fontFamily:'var(--font-display)', fontSize:'2rem', fontWeight:800, color:'var(--navy-800)', marginBottom:12 }}>You are all set!</h1>
                <p style={{ fontSize:16, color:'var(--text-muted)', marginBottom:10, lineHeight:1.65 }}>Check your inbox to verify your email. Your 30-day free trial has started.</p>
                <p style={{ fontSize:14, color:'var(--text-faint)', marginBottom:32 }}>No credit card required. No commitment to purchase.</p>
                <a href="https://inventory.sdsmanager.com" className="btn btn-primary btn-lg" style={{ width:'100%', justifyContent:'center' }}>Go to Dashboard →</a>
              </div>
            ) : (
              <>
                {/* Step indicator */}
                <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:32 }}>
                  {[1,2].map((n,i)=>(
                    <div key={n} style={{ display:'flex', alignItems:'center', gap:10 }}>
                      <div style={{ width:32, height:32, borderRadius:999, display:'grid', placeItems:'center', fontWeight:700, fontSize:14, background:step>=n?'var(--blue-600)':'var(--gray-200)', color:step>=n?'#fff':'var(--text-muted)' }}>
                        {step>n?<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5"/></svg>:n}
                      </div>
                      {i===0 && <div style={{ flex:1, height:2, width:40, background:step>1?'var(--blue-600)':'var(--gray-200)', transition:'background var(--dur-base)' }}/>}
                    </div>
                  ))}
                  <span style={{ fontSize:13, color:'var(--text-muted)', marginLeft:8 }}>Step {step} of 2</span>
                </div>

                <h1 style={{ fontFamily:'var(--font-display)', fontSize:'1.875rem', fontWeight:800, color:'var(--navy-800)', letterSpacing:'-0.02em', marginBottom:6 }}>
                  {step===1?'Create your free account':'Tell us about your company'}
                </h1>
                <p style={{ fontSize:15, color:'var(--text-muted)', marginBottom:28 }}>
                  {step===1?'30 days full access. No credit card required.':'We will tailor your SDS library setup to your needs.'}
                </p>

                {step===1 ? (
                  <div style={{ display:'flex', flexDirection:'column', gap:18 }}>
                    {[['Work email *','email','email','you@company.com'],['Full name *','name','text','Jordan Rivera']].map(([label,key,type,ph])=>(
                      <div key={key}>
                        <label style={{ display:'block', fontSize:13, fontWeight:600, color:'var(--text-strong)', marginBottom:6 }}>{label}</label>
                        <input type={type} style={inputS(errors[key])} value={form[key]} onChange={e=>up(key,e.target.value)} placeholder={ph} onFocus={focus} onBlur={e=>blur(errors[key],e)} />
                        {errors[key] && <span style={{ fontSize:12, color:'var(--danger)', marginTop:4, display:'block' }}>{errors[key]}</span>}
                      </div>
                    ))}
                    <div>
                      <label style={{ display:'block', fontSize:13, fontWeight:600, color:'var(--text-strong)', marginBottom:6 }}>Password *</label>
                      <input type="password" style={inputS(errors.password)} value={form.password} onChange={e=>up('password',e.target.value)} placeholder="Min. 8 characters" onFocus={focus} onBlur={e=>blur(errors.password,e)} />
                      {errors.password ? <span style={{ fontSize:12, color:'var(--danger)', marginTop:4, display:'block' }}>{errors.password}</span>
                        : <span style={{ fontSize:12, color:'var(--text-muted)', marginTop:4, display:'block' }}>At least 8 characters</span>}
                    </div>
                    <button onClick={handleNext} style={{ height:52, width:'100%', borderRadius:'var(--radius-pill)', border:'none', cursor:'pointer', fontFamily:'var(--font-body)', fontSize:16, fontWeight:700, background:'var(--blue-600)', color:'#fff', marginTop:4 }}
                      onMouseEnter={e=>e.currentTarget.style.background='var(--blue-700)'}
                      onMouseLeave={e=>e.currentTarget.style.background='var(--blue-600)'}>
                      Continue →
                    </button>
                    <p style={{ textAlign:'center', fontSize:14, color:'var(--text-muted)' }}>
                      Already have an account? <a href="https://inventory.sdsmanager.com" style={{ fontWeight:700, color:'var(--blue-600)', textDecoration:'none' }}>Sign in</a>
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} style={{ display:'flex', flexDirection:'column', gap:16 }}>
                    <div>
                      <label style={{ display:'block', fontSize:13, fontWeight:600, color:'var(--text-strong)', marginBottom:6 }}>Company name *</label>
                      <input required style={inputS()} value={form.company} onChange={e=>up('company',e.target.value)} placeholder="Acme Manufacturing" onFocus={focus} onBlur={e=>blur(false,e)} />
                    </div>
                    <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:12 }}>
                      {[['Your role','role',['Safety Manager','EHS Director','Operations Manager','Lab Manager','Other']],['Company size','size',['1–50','51–200','201–1,000','1,000+']]].map(([label,key,opts])=>(
                        <div key={key}>
                          <label style={{ display:'block', fontSize:13, fontWeight:600, color:'var(--text-strong)', marginBottom:6 }}>{label}</label>
                          <select style={{ ...inputS(), appearance:'none' }} value={form[key]} onChange={e=>up(key,e.target.value)} onFocus={focus} onBlur={e=>blur(false,e)}>
                            {opts.map(o=><option key={o}>{o}</option>)}
                          </select>
                        </div>
                      ))}
                    </div>
                    <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:12 }}>
                      {[['SDSs in library','sds',['Up to 200','200–1,000','1,000–4,000','4,000+']],['Industry','industry',['Manufacturing','Distribution & retail','Laboratory / R&D','Construction','Healthcare','Oil & Gas','Chemicals','Other']]].map(([label,key,opts])=>(
                        <div key={key}>
                          <label style={{ display:'block', fontSize:13, fontWeight:600, color:'var(--text-strong)', marginBottom:6 }}>{label}</label>
                          <select style={{ ...inputS(), appearance:'none' }} value={form[key]} onChange={e=>up(key,e.target.value)} onFocus={focus} onBlur={e=>blur(false,e)}>
                            {opts.map(o=><option key={o}>{o}</option>)}
                          </select>
                        </div>
                      ))}
                    </div>
                    <label style={{ display:'flex', alignItems:'flex-start', gap:10, fontSize:14, color:'var(--text-body)', cursor:'pointer' }}>
                      <input type="checkbox" required style={{ marginTop:3, accentColor:'var(--blue-600)', width:16, height:16 }} />
                      I agree to the Terms of Service and Privacy Policy.
                    </label>
                    <div style={{ display:'flex', gap:12, marginTop:4 }}>
                      <button type="button" onClick={()=>setStep(1)} style={{ height:52, flex:1, borderRadius:'var(--radius-pill)', border:'1.5px solid var(--border-default)', cursor:'pointer', fontFamily:'var(--font-body)', fontSize:16, fontWeight:600, background:'transparent', color:'var(--text-body)' }}>← Back</button>
                      <button type="submit" disabled={loading} style={{ height:52, flex:2, borderRadius:'var(--radius-pill)', border:'none', cursor:loading?'default':'pointer', fontFamily:'var(--font-body)', fontSize:16, fontWeight:700, background:loading?'var(--blue-400)':'var(--blue-600)', color:'#fff', display:'flex', alignItems:'center', justifyContent:'center', gap:10 }}>
                        {loading?<><span style={{ width:18, height:18, borderRadius:999, border:'2.5px solid rgba(255,255,255,.3)', borderTopColor:'#fff', animation:'spin 1s linear infinite' }}/> Creating account…</>:'Start free trial'}
                      </button>
                    </div>
                    <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
                  </form>
                )}
              </>
            )}
          </div>
        </div>
      </div>
      <style>{`
        .signup-layout { min-height:100vh; }
        @media(max-width:900px){.signup-layout{grid-template-columns:1fr!important}.signup-left{display:none!important}}
      `}</style>
    </>
  )
}
