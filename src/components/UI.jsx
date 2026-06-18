import { useState } from 'react'
import { Link } from 'react-router-dom'

/* ── DS Accordion ────────────────────────────────────────────────── */
export function Accordion({ items = [] }) {
  const [open, setOpen] = useState(new Set())
  const toggle = i => {
    setOpen(prev => { const n = new Set(); if (!prev.has(i)) n.add(i); return n })
  }
  return (
    <div className="accordion">
      {items.map((item, i) => {
        const isOpen = open.has(i)
        return (
          <div key={i} className="accordion-item">
            <button className="accordion-btn" onClick={() => toggle(i)}>
              <span>{item.q}</span>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className={`accordion-chevron${isOpen?' open':''}`}>
                <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            <div className="accordion-body" style={{ maxHeight: isOpen ? 400 : 0 }}>
              <div className="accordion-body-inner">{item.a}</div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

/* ── DS Tabs ────────────────────────────────────────────────────── */
export function Tabs({ tabs = [], value, onChange, size = 'md' }) {
  return (
    <div className="tabs">
      {tabs.map(t => {
        const v = t.value ?? t; const label = t.label ?? t
        const isActive = v === value
        return (
          <button key={v} className={`tab-btn ${isActive?'active':'inactive'}${size==='sm'?' sm':''}`} onClick={() => onChange && onChange(v)}>
            {t.icon && <span>{t.icon}</span>}{label}
          </button>
        )
      })}
    </div>
  )
}

/* ── Section header ──────────────────────────────────────────────── */
export function SectionHeader({ eyebrow, title, desc, center = true, white = false }) {
  return (
    <div className={center ? 'text-center' : ''} style={{ marginBottom: 12 }}>
      {eyebrow && <p className="ds-overline section-label" style={white?{color:'rgba(255,255,255,.7)'}:{}}>{eyebrow}</p>}
      <h2 className={`section-title${white?' white':''}`}>{title}</h2>
      {desc && <p className={`section-desc${white?' white':''}`}>{desc}</p>}
    </div>
  )
}

/* ── DS FeatureCard — matches DS components/marketing/FeatureCard ── */
export function FeatureCard({ icon, title, description, desc, tone = 'blue', to }) {
  const body = description || desc
  const card = (
    <div className="card" style={{ borderRadius:'var(--radius-lg)', padding:28 }}>
      {icon && (
        <div className={`feature-icon-tile ${tone}`} style={{ fontSize:22 }}>{icon}</div>
      )}
      <h3 style={{ fontFamily:'var(--font-display)', fontSize:'var(--fs-body)', fontWeight:'var(--fw-bold)', color:'var(--text-strong)', marginBottom:8 }}>{title}</h3>
      {body && <p style={{ fontSize:'var(--fs-body-sm)', lineHeight:'var(--lh-body)', color:'var(--text-muted)', margin:0 }}>{body}</p>}
    </div>
  )
  return to ? <Link to={to} style={{ textDecoration:'none', display:'block' }}>{card}</Link> : card
}

/* ── DS StatBar — matches components/marketing/StatBar ──────────── */
export function StatBar({ stats }) {
  const rawStats = stats || [
    { value:'18M+', label:'Safety Data Sheets' },
    { value:'10,000+', label:'Safety Managers' },
    { value:'50+', label:'Countries' },
    { value:'40', label:'Languages' },
  ]
  const items = rawStats.map(s => Array.isArray(s) ? { value: s[0], label: s[1] } : s)
  return (
    <div className="stat-bar" style={{ gridTemplateColumns:`repeat(${items.length},1fr)` }}>
      {items.map((s, i) => (
        <div key={i} className="stat-item">
          <div className="stat-num">{s.value}</div>
          <div className="stat-label">{s.label}</div>
        </div>
      ))}
    </div>
  )
}

/* ── DS PricingCard ──────────────────────────────────────────────── */
export function PricingCard({ name, price, period='/month', description, features=[], ctaLabel='Start Free Trial', ctaVariant, onCta, recommended=false, recommendedLabel='Recommended' }) {
  return (
    <div style={{ position:'relative', display:'flex' }}>
      {recommended && <div className="pricing-badge">{recommendedLabel}</div>}
      <div className={`pricing-card${recommended?' recommended':''}`}>
        <h3 className={`pricing-name${recommended?' accent':''}`}>{name}</h3>
        <div className="pricing-price-row">
          <span className="pricing-price-val">{price}</span>
          {period && <span className="pricing-price-period">{period}</span>}
        </div>
        {description && <p className="pricing-desc">{description}</p>}
        <button className={`pricing-cta${ctaVariant==='accent'?' accent':''}`} onClick={onCta}>{ctaLabel}</button>
        <div className="pricing-features">
          {features.map((f, i) => (
            <div key={i} className="pricing-feature-item">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="pricing-feature-check"><path d="M20 6 9 17l-5-5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
              <span style={{ fontSize:'var(--fs-body-sm)', lineHeight:1.45, color:'var(--text-body)', fontWeight: typeof f==='object' && f.bold ? 'var(--fw-semibold)' : 'var(--fw-regular)' }}>
                {typeof f==='object' ? f.label : f}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ── Logo strip ──────────────────────────────────────────────────── */
export function LogoStrip({ logos = ['Porsche','DeLonghi','Unilever','Thule','DHL','Airgas','Plastipak'], label }) {
  return (
    <div>
      {label && <p style={{ textAlign:'center', fontSize:13, fontWeight:700, letterSpacing:'0.1em', textTransform:'uppercase', color:'var(--text-faint)', marginBottom:32 }}>{label}</p>}
      <div className="logo-strip">
        {logos.map(b => <span key={b} className="logo-strip-name">{b}</span>)}
      </div>
    </div>
  )
}

/* ── Testimonial card ────────────────────────────────────────────── */
export function TestimonialCard({ quote, name, role }) {
  return (
    <div className="testimonial-card">
      <div className="testimonial-stars">
        {[0,1,2,3,4].map(s => (
          <svg key={s} width="18" height="18" viewBox="0 0 24 24" fill="var(--yellow-500)"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
        ))}
      </div>
      <p className="testimonial-quote">"{quote}"</p>
      <div style={{ display:'flex', alignItems:'center', gap:12 }}>
        <div className="testimonial-avatar">{name.split(' ').map(n=>n[0]).join('')}</div>
        <div>
          <div style={{ fontWeight:'var(--fw-bold)', color:'var(--navy-800)', fontSize:15 }}>{name}</div>
          <div style={{ fontSize:13.5, color:'var(--text-muted)' }}>{role}</div>
        </div>
      </div>
    </div>
  )
}

/* ── Search bar ──────────────────────────────────────────────────── */
export function SearchBar({ value, onChange, onSearch, placeholder = 'Search by product, supplier, CAS#, UFI#...', autoFocus }) {
  return (
    <div className="search-bar">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--gray-400)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink:0 }}>
        <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
      </svg>
      <input type="text" placeholder={placeholder} value={value} onChange={e => onChange(e.target.value)} onKeyDown={e => e.key==='Enter' && onSearch?.()} autoFocus={autoFocus} />
      {onSearch && <button className="btn btn-primary btn-sm" onClick={onSearch}>Search</button>}
    </div>
  )
}

/* ── CTA Band — matches DS ui_kit Home CTA ───────────────────────── */
export function CTASection({ title, desc, primary='Start Free Trial', primaryTo='/us/signup/', secondary, secondaryTo='/us/contact-us/' }) {
  return (
    <div className="cta-band">
      <div className="cta-band-inner">
        <div>
          <h2 className="cta-band-title">{title}</h2>
          {desc && <p className="cta-band-desc">{desc}</p>}
        </div>
        <div style={{ display:'flex', gap:14, flexWrap:'wrap' }}>
          <Link to={primaryTo} className="btn btn-white btn-lg">{primary}</Link>
          {secondary && <Link to={secondaryTo} className="btn btn-accent btn-lg">{secondary}</Link>}
        </div>
      </div>
    </div>
  )
}

/* ── Page Hero (inner pages) ─────────────────────────────────────── */
export function PageHero({ eyebrow, title, desc, ctas, children }) {
  return (
    <div className="inner-hero">
      {eyebrow && <p className="ds-overline" style={{ marginBottom:12 }}>{eyebrow}</p>}
      <h1 className="inner-hero-title">{title}</h1>
      {desc && <p className="inner-hero-desc">{desc}</p>}
      {ctas && (
        <div style={{ display:'flex', gap:12, justifyContent:'center', flexWrap:'wrap' }}>
          {ctas.map((c, i) => <Link key={i} to={c.to} className={`btn ${c.cls||'btn-primary'} btn-lg`}>{c.label}</Link>)}
        </div>
      )}
      {children}
    </div>
  )
}

/* ── Feature row ─────────────────────────────────────────────────── */
export function FeatureRow({ eyebrow, title, desc, list, cta, ctaTo, visual, reverse, children }) {
  return (
    <div className={`feature-row${reverse?' reverse':''}`}>
      <div>
        {eyebrow && <p className="feature-eyebrow">{eyebrow}</p>}
        <h3 className="feature-title">{title}</h3>
        {desc && <p className="feature-desc">{desc}</p>}
        {list && (
          <ul className="feature-list">
            {list.map((item, i) => (
              <li key={i}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="feature-list-check"><path d="M20 6 9 17l-5-5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}
        {cta && <Link to={ctaTo||'/us/signup/'} className="btn btn-primary" style={{ marginTop:22 }}>{cta}</Link>}
        {children}
      </div>
      <div className="feature-visual">{visual}</div>
    </div>
  )
}

/* ── Mini dashboard visual ───────────────────────────────────────── */
export function DashVisual({ rows }) {
  return (
    <div style={{ padding:8 }}>
      {rows.map((row, i) => (
        <div key={i} style={{ display:'flex', justifyContent:'space-between', alignItems:'center', padding:'11px 16px', background:'var(--white)', borderRadius:'var(--radius-md)', marginBottom:8, border:'1px solid var(--border-subtle)', fontSize:'var(--fs-caption)', boxShadow:'var(--shadow-xs)' }}>
          <div>
            <div style={{ fontWeight:'var(--fw-semibold)', color:'var(--text-strong)' }}>{row.name}</div>
            {row.sub && <div style={{ color:'var(--text-muted)', fontSize:'var(--fs-overline)', marginTop:2 }}>{row.sub}</div>}
          </div>
          <span className={`badge badge-${row.status}`}>{row.label}</span>
        </div>
      ))}
    </div>
  )
}

/* ── Steps ───────────────────────────────────────────────────────── */
export function Steps({ items }) {
  return (
    <div className="steps">
      {items.map((s, i) => (
        <div key={i} className="step">
          <div className="step-num">{i+1}</div>
          <div className="step-title">{s.title}</div>
          <div className="step-desc">{s.desc}</div>
        </div>
      ))}
    </div>
  )
}

