import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'

export default function ContactUs() {
  const [form, setForm] = useState({name:'',email:'',company:'',phone:'',sds:'',message:'',type:'general'})
  const [submitted, setSubmitted] = useState(false)
  const [sending, setSending] = useState(false)
  const up = (k,v) => setForm(p=>({...p,[k]:v}))

  const handleSubmit = async e => {
    e.preventDefault()
    setSending(true)
    await new Promise(r=>setTimeout(r,1200))
    setSending(false)
    setSubmitted(true)
  }

  const inputS = { width:'100%', height:48, padding:'0 16px', border:'1.5px solid var(--border-default)', borderRadius:'var(--radius-md)', fontFamily:'var(--font-body)', fontSize:15, color:'var(--text-strong)', outline:'none', transition:'border-color var(--dur-base), box-shadow var(--dur-base)' }
  const focus = e => { e.target.style.borderColor='var(--blue-500)'; e.target.style.boxShadow='var(--shadow-focus)' }
  const blur  = e => { e.target.style.borderColor='var(--border-default)'; e.target.style.boxShadow='none' }

  return (
    <>
      <Helmet>
        <title>Contact SDS Manager | Get Help, Demo & Support | US</title>
        <meta name="description" content="Contact the SDS Manager team for quick support. Whether you need help getting started, have questions about your account, or want to learn more." />
      </Helmet>

      {/* Hero */}
      <div style={{ background:'linear-gradient(180deg,var(--blue-50),#fff 70%)', padding:'88px var(--gutter) 64px', textAlign:'center' }}>
        <h1 style={{ fontFamily:'var(--font-display)', fontSize:'clamp(2rem,4.5vw,3rem)', fontWeight:800, color:'var(--navy-800)', marginBottom:16, letterSpacing:'-0.025em' }}>Give us a shout</h1>
        <p style={{ fontSize:18, color:'var(--text-muted)', maxWidth:520, margin:'0 auto', lineHeight:1.65 }}>We typically respond within 2 hours during business hours. No bots, no tickets — a real safety expert will reply.</p>
      </div>

      <section style={{ background:'#fff', padding:'0 var(--gutter) 80px' }}>
        <div className="container">
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1.5fr', gap:56 }} className="contact-grid">

            {/* Left — info */}
            <div>
              <h2 style={{ fontFamily:'var(--font-display)', fontSize:'1.5rem', fontWeight:800, color:'var(--navy-800)', marginBottom:24 }}>Get Your Free Trial Today</h2>
              {[
                {icon:'📞',label:'Phone',val:'+1 252 370 9657',href:'tel:+12523709657'},
                {icon:'✉️',label:'Email',val:'info@sdsmanager.com',href:'mailto:info@sdsmanager.com'},
                {icon:'🕐',label:'Response Time',val:'Within 2 hours (business hours)',href:null},
              ].map(c=>(
                <div key={c.label} style={{ display:'flex', gap:14, alignItems:'flex-start', marginBottom:20, padding:'16px', background:'var(--gray-50)', borderRadius:'var(--radius-lg)', border:'1px solid var(--border-subtle)' }}>
                  <div style={{ width:40, height:40, borderRadius:10, background:'var(--blue-100)', display:'grid', placeItems:'center', fontSize:20, flexShrink:0 }}>{c.icon}</div>
                  <div>
                    <div style={{ fontSize:12, fontWeight:700, letterSpacing:'0.06em', textTransform:'uppercase', color:'var(--text-muted)', marginBottom:3 }}>{c.label}</div>
                    {c.href ? <a href={c.href} style={{ fontSize:15, fontWeight:600, color:'var(--blue-600)', textDecoration:'none' }}>{c.val}</a>
                             : <span style={{ fontSize:15, color:'var(--text-body)' }}>{c.val}</span>}
                  </div>
                </div>
              ))}

              {/* Offices */}
              <div style={{ marginTop:32, padding:20, background:'var(--navy-800)', borderRadius:'var(--radius-xl)' }}>
                <div style={{ fontSize:13, fontWeight:700, letterSpacing:'0.08em', textTransform:'uppercase', color:'rgba(255,255,255,.5)', marginBottom:14 }}>Our Addresses</div>
                {[
                  {city:'United States (HQ)',addr:'1151 Walker Rd #425, Dover, DE 19904'},
                  {city:'Norway',addr:'Oslo, Norway — European headquarters'},
                  {city:'Vietnam',addr:'Ho Chi Minh City — Asia Pacific hub'},
                ].map(o=>(
                  <div key={o.city} style={{ marginBottom:14, paddingBottom:14, borderBottom:'1px solid rgba(255,255,255,.1)' }}>
                    <div style={{ fontWeight:700, color:'#fff', fontSize:14, marginBottom:3 }}>{o.city}</div>
                    <div style={{ fontSize:13, color:'rgba(255,255,255,.6)' }}>{o.addr}</div>
                  </div>
                ))}
              </div>

              {/* Quick links */}
              <div style={{ marginTop:24 }}>
                <div style={{ fontSize:13, fontWeight:700, color:'var(--text-muted)', marginBottom:12 }}>QUICK LINKS</div>
                {[['Start 30-day free trial','/us/signup/'],['View pricing','/us/pricing/'],['Read documentation','/us/features/'],['FAQ','/us/faq/']].map(([l,to])=>(
                  <Link key={l} to={to} style={{ display:'flex', alignItems:'center', gap:8, padding:'9px 0', fontSize:14.5, color:'var(--blue-600)', fontWeight:600, textDecoration:'none', borderBottom:'1px solid var(--border-subtle)' }}>
                    {l} <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                  </Link>
                ))}
              </div>
            </div>

            {/* Right — form */}
            <div style={{ background:'var(--gray-50)', borderRadius:'var(--radius-2xl)', padding:36, border:'1px solid var(--border-subtle)' }}>
              {submitted ? (
                <div style={{ textAlign:'center', padding:'40px 0' }}>
                  <div style={{ width:72, height:72, borderRadius:999, background:'var(--success-bg)', display:'grid', placeItems:'center', margin:'0 auto 20px' }}>
                    <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="var(--success)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
                  </div>
                  <h3 style={{ fontFamily:'var(--font-display)', fontSize:22, fontWeight:800, color:'var(--navy-800)', marginBottom:10 }}>Message sent!</h3>
                  <p style={{ fontSize:15, color:'var(--text-muted)', lineHeight:1.65, marginBottom:24 }}>A safety expert from our team will reply within 2 business hours. Check your email for confirmation.</p>
                  <Link to="/us/" className="btn btn-primary">Back to Home</Link>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <h3 style={{ fontFamily:'var(--font-display)', fontSize:20, fontWeight:800, color:'var(--navy-800)', marginBottom:6 }}>Send us a message</h3>
                  <p style={{ fontSize:14, color:'var(--text-muted)', marginBottom:24 }}>Fill in the form and we will get back to you right away.</p>

                  {/* Contact type */}
                  <div style={{ display:'flex', gap:8, marginBottom:20, flexWrap:'wrap' }}>
                    {[['general','General inquiry'],['demo','Request demo'],['support','Support'],['sales','Sales']].map(([v,l])=>(
                      <button key={v} type="button" onClick={()=>up('type',v)}
                        style={{ padding:'7px 14px', borderRadius:'var(--radius-pill)', border:'1.5px solid', borderColor:form.type===v?'var(--blue-600)':'var(--border-default)', background:form.type===v?'var(--blue-600)':'#fff', color:form.type===v?'#fff':'var(--text-muted)', fontSize:13, fontWeight:600, cursor:'pointer', fontFamily:'var(--font-body)' }}>
                        {l}
                      </button>
                    ))}
                  </div>

                  <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:14, marginBottom:14 }}>
                    <div>
                      <label style={{ display:'block', fontSize:13, fontWeight:600, color:'var(--text-strong)', marginBottom:6 }}>Full name *</label>
                      <input required style={inputS} value={form.name} onChange={e=>up('name',e.target.value)} placeholder="Jordan Rivera" onFocus={focus} onBlur={blur} />
                    </div>
                    <div>
                      <label style={{ display:'block', fontSize:13, fontWeight:600, color:'var(--text-strong)', marginBottom:6 }}>Work email *</label>
                      <input required type="email" style={inputS} value={form.email} onChange={e=>up('email',e.target.value)} placeholder="you@company.com" onFocus={focus} onBlur={blur} />
                    </div>
                  </div>
                  <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:14, marginBottom:14 }}>
                    <div>
                      <label style={{ display:'block', fontSize:13, fontWeight:600, color:'var(--text-strong)', marginBottom:6 }}>Company</label>
                      <input style={inputS} value={form.company} onChange={e=>up('company',e.target.value)} placeholder="Acme Corp" onFocus={focus} onBlur={blur} />
                    </div>
                    <div>
                      <label style={{ display:'block', fontSize:13, fontWeight:600, color:'var(--text-strong)', marginBottom:6 }}>Phone</label>
                      <input style={inputS} value={form.phone} onChange={e=>up('phone',e.target.value)} placeholder="+1 (555) 000-0000" onFocus={focus} onBlur={blur} />
                    </div>
                  </div>
                  <div style={{ marginBottom:14 }}>
                    <label style={{ display:'block', fontSize:13, fontWeight:600, color:'var(--text-strong)', marginBottom:6 }}>SDSs in your library</label>
                    <select style={{ ...inputS, appearance:'none', cursor:'pointer' }} value={form.sds} onChange={e=>up('sds',e.target.value)} onFocus={focus} onBlur={blur}>
                      <option value="">Select range…</option>
                      {['Up to 200','200–1,000','1,000–4,000','4,000+','Not sure yet'].map(o=><option key={o}>{o}</option>)}
                    </select>
                  </div>
                  <div style={{ marginBottom:20 }}>
                    <label style={{ display:'block', fontSize:13, fontWeight:600, color:'var(--text-strong)', marginBottom:6 }}>Message *</label>
                    <textarea required style={{ ...inputS, height:120, padding:'12px 16px', resize:'vertical' }} value={form.message} onChange={e=>up('message',e.target.value)} placeholder="Tell us about your safety data sheet needs…" onFocus={focus} onBlur={blur} />
                  </div>
                  <button type="submit" disabled={sending} style={{ width:'100%', height:52, borderRadius:'var(--radius-pill)', border:'none', cursor:sending?'default':'pointer', fontFamily:'var(--font-body)', fontSize:16, fontWeight:700, background:sending?'var(--blue-400)':'var(--blue-600)', color:'#fff', transition:'background var(--dur-base)', display:'flex', alignItems:'center', justifyContent:'center', gap:10 }}>
                    {sending ? <>
                      <span style={{ width:18, height:18, borderRadius:999, border:'2.5px solid rgba(255,255,255,.3)', borderTopColor:'#fff', animation:'spin 1s linear infinite' }}/>
                      Sending…
                    </> : 'Send Message'}
                  </button>
                  <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
                </form>
              )}
            </div>
          </div>
        </div>
        <style>{`@media(max-width:900px){.contact-grid{grid-template-columns:1fr!important}}`}</style>
      </section>
    </>
  )
}
