import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'

const TRUST = [
  {icon:<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,.85)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,text:'OSHA HazCom & GHS compliant out of the box'},
  {icon:<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,.85)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>,text:'18M+ Safety Data Sheets ready to import'},
  {icon:<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,.85)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>,text:'Trusted by 10,000+ safety managers worldwide'},
  {icon:<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,.85)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>,text:'ISO 27001, 27017, 27018 & 9001 certified'},
  {icon:<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,.85)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>,text:'Free SDS library setup by our team'},
  {icon:<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,.85)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>,text:'No credit card required for 30-day trial'},
]

const STATS = [['10,000+','Safety Managers'],['18M+','SDS Documents'],['50+','Countries'],['39+','Languages']]

export default function Signup() {
  const [step, setStep]   = useState(1)
  const [done, setDone]   = useState(false)
  const [form, setForm]   = useState({email:'',name:'',password:'',company:'',size:'1–50',sds:'Up to 200',industry:'Manufacturing',role:'Safety Manager'})
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)

  const up = (k,v) => setForm(p=>({...p,[k]:v}))

  const validate1 = () => {
    const e = {}
    if (!form.email || !form.email.includes('@')) e.email = 'Valid email required'
    if (!form.name || form.name.trim().length < 2) e.name = 'Full name required'
    if (form.password.length < 8) e.password = 'At least 8 characters'
    setErrors(e); return !Object.keys(e).length
  }
  const handleNext   = () => { if (validate1()) setStep(2) }
  const handleSubmit = async e => {
    e.preventDefault(); setLoading(true)
    await new Promise(r => setTimeout(r, 1400))
    setLoading(false); setDone(true)
  }

  const inputS = err => ({ width:'100%', height:48, padding:'0 16px', fontFamily:'var(--font-body)', fontSize:15, color:'var(--text-strong)', background:'#fff', border:`1.5px solid ${err?'var(--danger)':'var(--border-default)'}`, borderRadius:'var(--radius-md)', outline:'none', transition:'border-color var(--dur-fast)' })
  const focus = e => e.target.style.borderColor='var(--blue-500)'
  const blur  = (err,e) => e.target.style.borderColor = err?'var(--danger)':'var(--border-default)'

  return (
    <>
      <Helmet>
        <title>Start Your Free 30-Day Trial | SDS Manager</title>
        <meta name="description" content="30 days full access. No credit card required. No commitment to purchase. Start your SDS Manager trial today." />
      </Helmet>

      <div style={{ display:'grid', gridTemplateColumns:'48% 52%', minHeight:'100vh', width:'100%' }} className="signup-grid">

        {/* ── Left dark panel ───────────────────────────────────── */}
        <div style={{ background:'linear-gradient(160deg,var(--navy-900) 0%,#0d2347 60%,var(--navy-800) 100%)', padding:'52px 60px', display:'flex', flexDirection:'column', overflowY:'auto' }} className="signup-left">

          {/* Logo */}
          <Link to="/us/" style={{ display:'inline-flex', alignItems:'center', gap:12, textDecoration:'none', marginBottom:52, flexShrink:0 }}>
            <img src="/logo-full-yellow-white.png" alt="SDS Manager" height={40} style={{ height:40, width:'auto' }}
              onError={e=>{e.target.style.display='none'}} />
          </Link>

          {/* Headline */}
          <div style={{ marginBottom:40 }}>
            <p style={{ fontSize:12.5, fontWeight:800, letterSpacing:'.1em', color:'var(--teal-400)', textTransform:'uppercase', marginBottom:14 }}>Free 30-Day Trial — No Card Required</p>
            <h1 style={{ fontFamily:'var(--font-display)', fontSize:'clamp(1.75rem,2.5vw,2.5rem)', fontWeight:800, color:'#fff', lineHeight:1.15, letterSpacing:'-0.025em', marginBottom:16 }}>
              Start managing chemical safety in minutes.
            </h1>
            <p style={{ fontSize:15.5, color:'rgba(255,255,255,.65)', lineHeight:1.65 }}>
              Join 10,000+ safety managers who use SDS Manager to stay OSHA-compliant, keep SDSs current, and give their teams instant access from any device.
            </p>
          </div>

          {/* Trust list */}
          <div style={{ display:'flex', flexDirection:'column', gap:14, marginBottom:44 }}>
            {TRUST.map(({icon,text})=>(
              <div key={text} style={{ display:'flex', gap:14, alignItems:'center' }}>
                <div style={{ width:38, height:38, borderRadius:9, background:'rgba(255,255,255,.08)', border:'1px solid rgba(255,255,255,.12)', display:'grid', placeItems:'center', flexShrink:0 }}>{icon}</div>
                <span style={{ fontSize:14.5, color:'rgba(255,255,255,.82)', lineHeight:1.45 }}>{text}</span>
              </div>
            ))}
          </div>

          {/* Stats row */}
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:12, marginBottom:40 }}>
            {STATS.map(([n,l])=>(
              <div key={l} style={{ background:'rgba(255,255,255,.06)', border:'1px solid rgba(255,255,255,.1)', borderRadius:'var(--radius-lg)', padding:'18px 20px' }}>
                <div style={{ fontFamily:'var(--font-display)', fontSize:'1.6rem', fontWeight:800, color:'#fff', lineHeight:1 }}>{n}</div>
                <div style={{ fontSize:12.5, color:'rgba(255,255,255,.5)', marginTop:5 }}>{l}</div>
              </div>
            ))}
          </div>

          {/* Testimonial */}
          <div style={{ background:'rgba(255,255,255,.06)', borderRadius:'var(--radius-xl)', padding:'22px 26px', border:'1px solid rgba(255,255,255,.1)' }}>
            <div style={{ display:'flex', gap:3, marginBottom:10 }}>
              {[0,1,2,3,4].map(s=>(
                <svg key={s} width="14" height="14" viewBox="0 0 24 24" fill="var(--yellow-400)">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                </svg>
              ))}
            </div>
            <p style={{ fontSize:14.5, color:'rgba(255,255,255,.85)', lineHeight:1.6, marginBottom:12, fontStyle:'italic' }}>
              "Migrating 4,000 SDS took an afternoon. Our employees now find any sheet by scanning a QR code on the wall."
            </p>
            <div style={{ display:'flex', alignItems:'center', gap:10 }}>
              <div style={{ width:36, height:36, borderRadius:999, background:'linear-gradient(135deg,var(--blue-500),var(--teal-600))', display:'grid', placeItems:'center', fontFamily:'var(--font-display)', fontWeight:800, fontSize:14, color:'#fff' }}>M</div>
              <div>
                <div style={{ fontSize:13.5, fontWeight:700, color:'#fff' }}>Michael Chappell</div>
                <div style={{ fontSize:12, color:'rgba(255,255,255,.45)' }}>Safety Manager, Geneva Nitrogen</div>
              </div>
            </div>
          </div>

          {/* QR visual */}
          <div style={{ marginTop:32, borderRadius:'var(--radius-xl)', overflow:'hidden', border:'1px solid rgba(255,255,255,.1)' }}>
            <img src="https://sdsmanager.com/images/home-v4/qr-code/background/us/horizontal.webp"
              alt="QR Code employee access" style={{ width:'100%', display:'block' }}
              onError={e=>{e.target.style.display='none'}} />
          </div>

          {/* Bottom legal */}
          <div style={{ marginTop:32, paddingTop:20, borderTop:'1px solid rgba(255,255,255,.08)', display:'flex', gap:16, flexWrap:'wrap' }}>
            {[['Privacy Policy','https://sdsmanager.com/us/privacy-policy/'],['Terms','https://sdsmanager.com/us/terms-and-conditions/'],['Security','https://sdsmanager.com/us/certifications/']].map(([l,h])=>(
              <a key={l} href={h} target="_blank" rel="noreferrer" style={{ fontSize:12.5, color:'rgba(255,255,255,.4)', textDecoration:'none' }}
                onMouseEnter={e=>e.currentTarget.style.color='rgba(255,255,255,.7)'}
                onMouseLeave={e=>e.currentTarget.style.color='rgba(255,255,255,.4)'}>{l}</a>
            ))}
          </div>
        </div>

        {/* ── Right form panel ──────────────────────────────────── */}
        <div style={{ background:'#f7f9fc', display:'flex', alignItems:'center', justifyContent:'center', padding:'52px 7%', overflowY:'auto' }}>
          <div style={{ width:'100%', maxWidth:520 }}>

            {done ? (
              /* ── Success state ──────────────────────────────── */
              <div style={{ textAlign:'center', padding:'16px 0' }}>
                <div style={{ width:80, height:80, borderRadius:999, background:'var(--success-bg)', display:'grid', placeItems:'center', margin:'0 auto 24px' }}>
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="var(--success)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
                </div>
                <h2 style={{ fontFamily:'var(--font-display)', fontSize:'2rem', fontWeight:800, color:'var(--navy-800)', marginBottom:12 }}>You are all set!</h2>
                <p style={{ fontSize:16, color:'var(--text-muted)', marginBottom:8, lineHeight:1.65 }}>Check your inbox to verify your email. Your 30-day free trial has started.</p>
                <p style={{ fontSize:14, color:'var(--text-faint)', marginBottom:32 }}>No credit card required. No commitment to purchase.</p>
                <a href="https://inventory.sdsmanager.com" className="btn btn-primary btn-lg" style={{ width:'100%', justifyContent:'center', display:'flex' }}>Go to Dashboard →</a>
              </div>
            ) : (
              <>
                {/* Step indicator */}
                <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:36 }}>
                  {[1,2].map((n,i)=>(
                    <div key={n} style={{ display:'flex', alignItems:'center', gap:10 }}>
                      <div style={{ width:32, height:32, borderRadius:999, display:'grid', placeItems:'center', fontWeight:700, fontSize:14, background:step>=n?'var(--blue-600)':'var(--gray-200)', color:step>=n?'#fff':'var(--text-muted)', transition:'background var(--dur-base)' }}>
                        {step>n
                          ? <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
                          : n}
                      </div>
                      {i===0 && <div style={{ height:2, width:48, background:step>1?'var(--blue-600)':'var(--gray-200)', borderRadius:2, transition:'background var(--dur-base)' }}/>}
                    </div>
                  ))}
                  <span style={{ fontSize:13, color:'var(--text-muted)', marginLeft:4 }}>Step {step} of 2</span>
                </div>

                <h2 style={{ fontFamily:'var(--font-display)', fontSize:'1.875rem', fontWeight:800, color:'var(--navy-800)', letterSpacing:'-0.02em', marginBottom:6 }}>
                  {step===1 ? 'Create your free account' : 'Tell us about your company'}
                </h2>
                <p style={{ fontSize:15, color:'var(--text-muted)', marginBottom:30, lineHeight:1.55 }}>
                  {step===1 ? '30 days full access. No credit card required.' : 'We will tailor your SDS library setup to your needs.'}
                </p>

                {step===1 ? (
                  <div style={{ display:'flex', flexDirection:'column', gap:20 }}>
                    {[['Work email *','email','email','you@company.com'],['Full name *','name','text','Jordan Rivera']].map(([label,key,type,ph])=>(
                      <div key={key}>
                        <label style={{ display:'block', fontSize:13, fontWeight:600, color:'var(--text-strong)', marginBottom:7 }}>{label}</label>
                        <input type={type} style={inputS(errors[key])} value={form[key]} onChange={e=>up(key,e.target.value)} placeholder={ph} onFocus={focus} onBlur={e=>blur(errors[key],e)} />
                        {errors[key] && <span style={{ fontSize:12, color:'var(--danger)', marginTop:5, display:'block' }}>{errors[key]}</span>}
                      </div>
                    ))}
                    <div>
                      <label style={{ display:'block', fontSize:13, fontWeight:600, color:'var(--text-strong)', marginBottom:7 }}>Password *</label>
                      <input type="password" style={inputS(errors.password)} value={form.password} onChange={e=>up('password',e.target.value)} placeholder="Min. 8 characters" onFocus={focus} onBlur={e=>blur(errors.password,e)} />
                      {errors.password
                        ? <span style={{ fontSize:12, color:'var(--danger)', marginTop:5, display:'block' }}>{errors.password}</span>
                        : <span style={{ fontSize:12, color:'var(--text-muted)', marginTop:5, display:'block' }}>At least 8 characters</span>}
                    </div>
                    <button onClick={handleNext} style={{ height:52, width:'100%', borderRadius:'var(--radius-pill)', border:'none', cursor:'pointer', fontFamily:'var(--font-body)', fontSize:16, fontWeight:700, background:'var(--blue-600)', color:'#fff', transition:'background var(--dur-base)' }}
                      onMouseEnter={e=>e.currentTarget.style.background='var(--blue-700)'}
                      onMouseLeave={e=>e.currentTarget.style.background='var(--blue-600)'}>
                      Continue →
                    </button>
                    <p style={{ textAlign:'center', fontSize:14, color:'var(--text-muted)' }}>
                      Already have an account?{' '}
                      <a href="https://inventory.sdsmanager.com" style={{ fontWeight:700, color:'var(--blue-600)', textDecoration:'none' }}>Sign in</a>
                    </p>
                    {/* Security note */}
                    <div style={{ display:'flex', alignItems:'center', justifyContent:'center', gap:6, fontSize:12.5, color:'var(--text-faint)', borderTop:'1px solid var(--border-subtle)', paddingTop:16 }}>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                      256-bit SSL encryption · ISO 27001 certified
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} style={{ display:'flex', flexDirection:'column', gap:18 }}>
                    <div>
                      <label style={{ display:'block', fontSize:13, fontWeight:600, color:'var(--text-strong)', marginBottom:7 }}>Company name *</label>
                      <input required style={inputS()} value={form.company} onChange={e=>up('company',e.target.value)} placeholder="Acme Manufacturing" onFocus={focus} onBlur={e=>blur(false,e)} />
                    </div>
                    <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:14 }}>
                      {[['Your role','role',['Safety Manager','EHS Director','Operations Manager','Lab Manager','Other']],['Company size','size',['1–50','51–200','201–1,000','1,000+']]].map(([label,key,opts])=>(
                        <div key={key}>
                          <label style={{ display:'block', fontSize:13, fontWeight:600, color:'var(--text-strong)', marginBottom:7 }}>{label}</label>
                          <select style={{ ...inputS(), appearance:'none', cursor:'pointer' }} value={form[key]} onChange={e=>up(key,e.target.value)} onFocus={focus} onBlur={e=>blur(false,e)}>
                            {opts.map(o=><option key={o}>{o}</option>)}
                          </select>
                        </div>
                      ))}
                    </div>
                    <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:14 }}>
                      {[['SDSs in library','sds',['Up to 200','200–1,000','1,000–4,000','4,000+']],['Industry','industry',['Manufacturing','Distribution & retail','Laboratory / R&D','Construction','Healthcare','Oil & Gas','Chemicals','Other']]].map(([label,key,opts])=>(
                        <div key={key}>
                          <label style={{ display:'block', fontSize:13, fontWeight:600, color:'var(--text-strong)', marginBottom:7 }}>{label}</label>
                          <select style={{ ...inputS(), appearance:'none', cursor:'pointer' }} value={form[key]} onChange={e=>up(key,e.target.value)} onFocus={focus} onBlur={e=>blur(false,e)}>
                            {opts.map(o=><option key={o}>{o}</option>)}
                          </select>
                        </div>
                      ))}
                    </div>
                    <label style={{ display:'flex', alignItems:'flex-start', gap:10, fontSize:14, color:'var(--text-body)', cursor:'pointer', lineHeight:1.5 }}>
                      <input type="checkbox" required style={{ marginTop:3, accentColor:'var(--blue-600)', width:16, height:16, flexShrink:0 }} />
                      I agree to the <a href="https://sdsmanager.com/us/terms-and-conditions/" target="_blank" rel="noreferrer" style={{ color:'var(--blue-600)', fontWeight:600, textDecoration:'none' }}>Terms of Service</a> and <a href="https://sdsmanager.com/us/privacy-policy/" target="_blank" rel="noreferrer" style={{ color:'var(--blue-600)', fontWeight:600, textDecoration:'none' }}>Privacy Policy</a>.
                    </label>
                    <div style={{ display:'flex', gap:12, marginTop:4 }}>
                      <button type="button" onClick={()=>setStep(1)} style={{ height:52, flex:1, borderRadius:'var(--radius-pill)', border:'1.5px solid var(--border-default)', cursor:'pointer', fontFamily:'var(--font-body)', fontSize:15, fontWeight:600, background:'transparent', color:'var(--text-body)', transition:'border-color var(--dur-fast)' }}
                        onMouseEnter={e=>e.currentTarget.style.borderColor='var(--gray-400)'}
                        onMouseLeave={e=>e.currentTarget.style.borderColor='var(--border-default)'}>
                        ← Back
                      </button>
                      <button type="submit" disabled={loading} style={{ height:52, flex:2, borderRadius:'var(--radius-pill)', border:'none', cursor:loading?'default':'pointer', fontFamily:'var(--font-body)', fontSize:16, fontWeight:700, background:loading?'var(--blue-400)':'var(--blue-600)', color:'#fff', display:'flex', alignItems:'center', justifyContent:'center', gap:10, transition:'background var(--dur-base)' }}>
                        {loading
                          ? <><span style={{ width:18, height:18, borderRadius:999, border:'2.5px solid rgba(255,255,255,.3)', borderTopColor:'#fff', animation:'signup-spin 0.9s linear infinite', display:'inline-block' }}/> Creating account…</>
                          : 'Start free trial'}
                      </button>
                    </div>
                    <style>{`@keyframes signup-spin{to{transform:rotate(360deg)}}`}</style>
                  </form>
                )}
              </>
            )}
          </div>
        </div>
      </div>

      <style>{`
        .signup-grid { min-height:100vh; }
        @media(max-width:960px){.signup-grid{grid-template-columns:1fr!important}.signup-left{display:none!important}}
      `}</style>
    </>
  )
}
