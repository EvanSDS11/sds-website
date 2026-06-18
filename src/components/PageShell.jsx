import { Link } from 'react-router-dom'

/* ── Reusable section label ───────────────────────────────────────── */
export function SectionLabel({ children, color = 'var(--blue-600)' }) {
  return (
    <div style={{ display:'flex', alignItems:'center', gap:10, justifyContent:'center', marginBottom:16 }}>
      <div style={{ height:1.5, width:32, background:color }}/>
      <span style={{ fontSize:12, fontWeight:700, letterSpacing:'0.12em', textTransform:'uppercase', color }}>{children}</span>
      <div style={{ height:1.5, width:32, background:color }}/>
    </div>
  )
}

/* ── Big hero for EHS / product pages ────────────────────────────── */
export function ProductHero({ breadcrumb, h1, h1accent, desc, ctas = [], trust = [], img, dark = false }) {
  const bg = dark
    ? 'linear-gradient(135deg,#0a1529 0%,#0f1f3d 60%,#16294f 100%)'
    : 'radial-gradient(110% 80% at 50% 0%, var(--blue-100) 0%, var(--blue-50) 30%, #fff 70%)'
  const textColor = dark ? '#fff' : 'var(--navy-800)'
  const subColor  = dark ? 'rgba(255,255,255,.75)' : 'var(--text-muted)'
  return (
    <div style={{ background:bg, paddingTop:72, paddingBottom:64, paddingLeft:'var(--gutter)', paddingRight:'var(--gutter)' }}>
      <div style={{ maxWidth:'var(--container-max)', margin:'0 auto' }}>
        {/* Breadcrumb pill */}
        {breadcrumb && (
          <div style={{ display:'inline-flex', alignItems:'center', gap:6, border:`1px solid ${dark?'rgba(255,255,255,.2)':'var(--border-subtle)'}`, borderRadius:'var(--radius-pill)', padding:'5px 14px', marginBottom:28, fontSize:11.5, fontWeight:700, letterSpacing:'0.08em', textTransform:'uppercase', color:dark?'rgba(255,255,255,.7)':'var(--blue-600)' }}>
            {breadcrumb}
          </div>
        )}
        <div style={{ display:'grid', gridTemplateColumns:img?'1fr 1fr':'1fr', gap:64, alignItems:'center' }} className="hero-split">
          <div>
            <h1 style={{ fontFamily:'var(--font-display)', fontSize:'clamp(2rem,4.5vw,3.25rem)', fontWeight:800, lineHeight:1.08, letterSpacing:'-0.025em', color:textColor, marginBottom:20 }}>
              {h1}{h1accent && <span style={{ color:'var(--blue-500)' }}> {h1accent}</span>}
            </h1>
            {desc && <p style={{ fontSize:'clamp(1rem,1.5vw,1.2rem)', lineHeight:1.65, color:subColor, marginBottom:28, maxWidth:560 }}>{desc}</p>}
            {ctas.length > 0 && (
              <div style={{ display:'flex', gap:12, flexWrap:'wrap', marginBottom:24 }}>
                {ctas.map((c,i) => (
                  <Link key={i} to={c.to} className={`btn ${c.cls||'btn-primary'} btn-lg`}>{c.label}</Link>
                ))}
              </div>
            )}
            {trust.length > 0 && (
              <div style={{ display:'flex', gap:20, flexWrap:'wrap' }}>
                {trust.map(t => (
                  <span key={t} style={{ display:'inline-flex', alignItems:'center', gap:7, fontSize:13.5, color:dark?'rgba(255,255,255,.6)':subColor, fontWeight:500 }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={dark?'rgba(255,255,255,.6)':'var(--teal-600)'} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
                    {t}
                  </span>
                ))}
              </div>
            )}
          </div>
          {img && (
            <div style={{ borderRadius:'var(--radius-xl)', overflow:'hidden', boxShadow:'var(--shadow-xl)', aspectRatio:'16/10' }}>
              <img src={img} alt="" style={{ width:'100%', height:'100%', objectFit:'cover' }} loading="lazy"
                onError={e => { e.target.parentElement.style.background='linear-gradient(135deg,var(--blue-600),var(--navy-800))'; e.target.style.display='none' }} />
            </div>
          )}
        </div>
      </div>
      <style>{`@media(max-width:900px){.hero-split{grid-template-columns:1fr!important}}`}</style>
    </div>
  )
}

/* ── Feature card with icon — SimpleCard style ─────────────────── */
export function FeatureIconCard({ icon, iconBg, title, desc, img, accent = false }) {
  if (img) {
    // With image — use ImageCard layout
    return (
      <div style={{ background:'#fff', borderRadius:20, overflow:'hidden', border:'1px solid var(--border-subtle)', boxShadow:'var(--shadow-card)', transition:'transform 0.22s ease, box-shadow 0.22s ease', display:'flex', flexDirection:'column' }}
        onMouseEnter={e=>{e.currentTarget.style.transform='translateY(-4px)';e.currentTarget.style.boxShadow='0 16px 48px rgba(15,31,61,.13)'}}
        onMouseLeave={e=>{e.currentTarget.style.transform='none';e.currentTarget.style.boxShadow='var(--shadow-card)'}}>
        <div style={{ position:'relative', overflow:'hidden', background:'var(--blue-50)', flexShrink:0 }}>
          <img src={img} alt={title} style={{ width:'100%', aspectRatio:'16/9.5', objectFit:'cover', display:'block' }} loading="lazy"
            onError={e=>{e.target.style.display='none';e.target.parentElement.style.minHeight='160px';e.target.parentElement.style.background='linear-gradient(135deg,var(--blue-50),var(--blue-100))'}} />
          {icon && <div style={{ position:'absolute', bottom:12, left:14, width:44, height:44, borderRadius:12, background:iconBg||'rgba(255,255,255,.96)', display:'grid', placeItems:'center', fontSize:22, boxShadow:'0 2px 10px rgba(0,0,0,.18)' }}>{icon}</div>}
        </div>
        <div style={{ padding:'16px 20px 22px', flex:1 }}>
          <h3 style={{ fontFamily:'var(--font-display)', fontSize:16, fontWeight:700, color:'var(--navy-800)', marginBottom:8, lineHeight:1.3 }}>{title}</h3>
          <p style={{ fontSize:13.5, color:'var(--text-muted)', lineHeight:1.65, margin:0 }}>{desc}</p>
        </div>
      </div>
    )
  }
  // Without image — icon-only SimpleCard
  return (
    <div style={{ background:'#fff', borderRadius:20, padding:28, border:'1px solid var(--border-subtle)', boxShadow:'var(--shadow-card)', transition:'transform 0.22s ease, box-shadow 0.22s ease' }}
      onMouseEnter={e=>{e.currentTarget.style.transform='translateY(-4px)';e.currentTarget.style.boxShadow='0 12px 40px rgba(15,31,61,.12)'}}
      onMouseLeave={e=>{e.currentTarget.style.transform='none';e.currentTarget.style.boxShadow='var(--shadow-card)'}}>
      <div style={{ width:52, height:52, borderRadius:14, background:iconBg||'var(--blue-50)', display:'grid', placeItems:'center', fontSize:26, marginBottom:16, border:'1px solid rgba(0,0,0,.06)' }}>{icon}</div>
      <h3 style={{ fontFamily:'var(--font-display)', fontSize:16.5, fontWeight:700, color:'var(--navy-800)', marginBottom:8, lineHeight:1.3 }}>{title}</h3>
      <p style={{ fontSize:13.5, color:'var(--text-muted)', lineHeight:1.65, margin:0 }}>{desc}</p>
    </div>
  )
}

/* ── Sliding feature card (Image 1 — with nav arrows) ────────────── */
export function FeatureSlider({ slides }) {
  const [idx, setIdx] = React.useState(0)
  const s = slides[idx]
  return (
    <div style={{ background:'var(--gray-50)', borderRadius:'var(--radius-2xl)', padding:'36px', border:'1px solid var(--border-subtle)', position:'relative' }}>
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:32, alignItems:'center' }} className="slider-inner">
        <div>
          <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:14 }}>
            <div style={{ width:36, height:36, borderRadius:'var(--radius-sm)', background:'var(--blue-50)', display:'grid', placeItems:'center', border:'1px solid var(--blue-100)', fontSize:18 }}>{s.icon}</div>
            <span style={{ fontSize:11, fontWeight:700, letterSpacing:'0.1em', textTransform:'uppercase', color:'var(--blue-600)' }}>— {s.tag}</span>
          </div>
          <h3 style={{ fontFamily:'var(--font-display)', fontSize:22, fontWeight:800, color:'var(--navy-800)', marginBottom:12, lineHeight:1.3 }}>{s.title}</h3>
          <p style={{ fontSize:14.5, color:'var(--text-muted)', lineHeight:1.7, marginBottom:20 }}>{s.desc}</p>
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'8px 16px' }}>
            {s.features.map(f => (
              <div key={f} style={{ display:'flex', alignItems:'flex-start', gap:8 }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--blue-600)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink:0, marginTop:2 }}><path d="M20 6 9 17l-5-5"/></svg>
                <span style={{ fontSize:13.5, color:'var(--gray-700)', lineHeight:1.4 }}>{f}</span>
              </div>
            ))}
          </div>
        </div>
        <div style={{ borderRadius:'var(--radius-xl)', overflow:'hidden', aspectRatio:'4/3', boxShadow:'var(--shadow-lg)' }}>
          <img src={s.img} alt={s.title} style={{ width:'100%', height:'100%', objectFit:'cover' }} loading="lazy"
            onError={e => { e.target.parentElement.style.background='linear-gradient(135deg,var(--blue-600),var(--navy-800))'; e.target.style.display='none' }} />
        </div>
      </div>
      {/* Nav arrows */}
      {slides.length > 1 && <>
        <button onClick={() => setIdx(i => (i-1+slides.length)%slides.length)}
          style={{ position:'absolute', left:-16, top:'50%', transform:'translateY(-50%)', width:36, height:36, borderRadius:999, background:'#fff', border:'1px solid var(--border-subtle)', boxShadow:'var(--shadow-md)', cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center', fontSize:16 }}>‹</button>
        <button onClick={() => setIdx(i => (i+1)%slides.length)}
          style={{ position:'absolute', right:-16, top:'50%', transform:'translateY(-50%)', width:36, height:36, borderRadius:999, background:'#fff', border:'1px solid var(--border-subtle)', boxShadow:'var(--shadow-md)', cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center', fontSize:16 }}>›</button>
        {/* Dots */}
        <div style={{ display:'flex', gap:6, justifyContent:'center', marginTop:20 }}>
          {slides.map((_,i) => <div key={i} onClick={() => setIdx(i)} style={{ width:8, height:8, borderRadius:999, cursor:'pointer', background:i===idx?'var(--blue-600)':'var(--gray-300)' }}/>)}
        </div>
      </>}
      <style>{`@media(max-width:900px){.slider-inner{grid-template-columns:1fr!important}}`}</style>
    </div>
  )
}

/* ── Industry pills ───────────────────────────────────────────────── */
export function IndustryPills({ industries }) {
  return (
    <div style={{ display:'flex', flexWrap:'wrap', gap:12, justifyContent:'center' }}>
      {industries.map(([icon, label]) => (
        <div key={label} style={{ display:'flex', alignItems:'center', gap:8, border:'1px solid var(--border-subtle)', borderRadius:'var(--radius-pill)', padding:'10px 20px', background:'#fff', boxShadow:'var(--shadow-xs)', fontSize:15, fontWeight:600, color:'var(--navy-800)' }}>
          <span>{icon}</span> {label}
        </div>
      ))}
    </div>
  )
}

/* ── CTA band (product pages) ────────────────────────────────────── */
export function PageCTA({ eyebrow, title, desc, cta, ctaTo = '/us/signup/', ghost, ghostTo }) {
  return (
    <section style={{ textAlign:'center', padding:'80px var(--gutter)', background:'linear-gradient(135deg, var(--navy-800), var(--navy-900))' }}>
      {eyebrow && <SectionLabel color="rgba(255,255,255,.5)">{eyebrow}</SectionLabel>}
      <h2 style={{ fontFamily:'var(--font-display)', fontSize:'clamp(1.75rem,4vw,2.5rem)', fontWeight:800, color:'#fff', letterSpacing:'-0.02em', margin:'0 auto 16px', maxWidth:640, lineHeight:1.2 }}>{title}</h2>
      {desc && <p style={{ fontSize:17, color:'rgba(255,255,255,.75)', marginBottom:32, maxWidth:520, margin:'0 auto 32px', lineHeight:1.65 }}>{desc}</p>}
      <div style={{ display:'flex', gap:14, justifyContent:'center', flexWrap:'wrap' }}>
        <Link to={ctaTo} className="btn btn-accent btn-lg">{cta}</Link>
        {ghost && <Link to={ghostTo||'/us/contact-us/'} className="btn btn-outline-white btn-lg">{ghost}</Link>}
      </div>
    </section>
  )
}

/* ── Related modules ─────────────────────────────────────────────── */
export function RelatedModules({ modules }) {
  return (
    <section style={{ background:'var(--gray-50)', padding:'72px var(--gutter)' }}>
      <div className="container">
        <div style={{ textAlign:'center', marginBottom:40 }}>
          <SectionLabel>The Platform</SectionLabel>
          <h2 style={{ fontFamily:'var(--font-display)', fontSize:'2rem', fontWeight:800, color:'var(--navy-800)' }}>Explore other EHS modules</h2>
          <p style={{ color:'var(--text-muted)', marginTop:12, fontSize:16 }}>One shared data layer — zero duplicate entry.</p>
        </div>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(220px,1fr))', gap:20 }}>
          {modules.map(m => (
            <Link key={m.title} to={m.to} style={{ textDecoration:'none' }}>
              <div style={{ background:'#fff', border:'1px solid var(--border-subtle)', borderRadius:'var(--radius-xl)', padding:24, boxShadow:'var(--shadow-card)', transition:'all var(--dur-base)' }}
                onMouseEnter={e => { e.currentTarget.style.boxShadow='var(--shadow-lg)'; e.currentTarget.style.transform='translateY(-2px)' }}
                onMouseLeave={e => { e.currentTarget.style.boxShadow='var(--shadow-card)'; e.currentTarget.style.transform='none' }}>
                <div style={{ fontSize:28, marginBottom:12 }}>{m.icon}</div>
                <div style={{ fontFamily:'var(--font-display)', fontWeight:700, color:'var(--navy-800)', fontSize:16, marginBottom:6 }}>{m.title}</div>
                <div style={{ fontSize:11.5, fontWeight:700, letterSpacing:'0.08em', textTransform:'uppercase', color:'var(--blue-600)', marginBottom:12 }}>{m.sub}</div>
                <div style={{ display:'inline-flex', alignItems:'center', gap:5, color:'var(--blue-600)', fontWeight:600, fontSize:13.5 }}>Learn more <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg></div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ── Page FAQ ─────────────────────────────────────────────────────── */
import React, { useState } from 'react'
export function PageFAQ({ items }) {
  const [open, setOpen] = useState(0)
  return (
    <section style={{ background:'#fff', padding:'80px var(--gutter)' }}>
      <div className="container" style={{ maxWidth:'var(--container-narrow)' }}>
        <SectionLabel>FAQ</SectionLabel>
        <h2 style={{ fontFamily:'var(--font-display)', fontSize:'2rem', fontWeight:800, color:'var(--navy-800)', textAlign:'center', marginBottom:40 }}>Frequently asked questions</h2>
        <div style={{ display:'flex', flexDirection:'column', gap:0 }}>
          {items.map((item, i) => (
            <div key={i} style={{ borderBottom:'1px solid var(--border-subtle)', overflow:'hidden' }}>
              <button onClick={() => setOpen(open===i?-1:i)}
                style={{ width:'100%', display:'flex', justifyContent:'space-between', alignItems:'center', padding:'22px 0', background:'none', border:'none', cursor:'pointer', textAlign:'left', gap:16 }}>
                <span style={{ fontFamily:'var(--font-body)', fontSize:16, fontWeight:600, color:'var(--navy-800)', lineHeight:1.4 }}>{item.q}</span>
                <span style={{ fontSize:22, color:'var(--blue-600)', flexShrink:0, transition:'transform var(--dur-base)', transform:open===i?'rotate(45deg)':'none' }}>+</span>
              </button>
              {open === i && <p style={{ fontSize:15, color:'var(--text-muted)', lineHeight:1.7, paddingBottom:22 }}>{item.a}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
