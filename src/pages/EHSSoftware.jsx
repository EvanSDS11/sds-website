import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { SectionLabel, ProductHero, FeatureIconCard, PageCTA } from '../components/PageShell'
import { CustomerLogoCarousel } from '../components/CustomerLogos'
import { ImageCard } from '../components/ImageCard'

/* Real sdsmanager.com image URLs from manifest */
const MODULES = [
  { icon:'🚨', iconBg:'rgba(255,255,255,.95)',
    title:'Incident Reporting & Management',
    desc:'Report, investigate, track, and resolve every incident, near miss, and hazard from mobile or desktop.',
    img:'https://sdsmanager.com/images/ehs/overview/incident-management.webp',
    to:'/us/ehs-software/incident-management-software/' },
  { icon:'⚠️', iconBg:'rgba(255,255,255,.95)',
    title:'Risk Management',
    desc:'Systematic hazard identification, risk assessment, and control management connected to your SDS library.',
    img:'https://sdsmanager.com/images/ehs/overview/risk-management.webp',
    to:'/us/ehs-software/risk-management-software/' },
  { icon:'📋', iconBg:'rgba(255,255,255,.95)',
    title:'Audit & Inspection',
    desc:'Mobile checklists, automated corrective actions, and real-time compliance dashboards for EHS teams.',
    img:'https://sdsmanager.com/images/ehs/overview/inspection.webp',
    to:'/us/ehs-software/audit-inspection-software/' },
]

const WHY_CARDS = [
  { icon:'🔗', iconBg:'#e0e7ff', title:'One shared data layer',
    desc:'Incidents feed risk registers. Audits trigger corrective actions. Risk assessments schedule inspections. Zero duplicate entry.' },
  { icon:'📱', iconBg:'#ccfbf1', title:'Mobile-first, offline-capable',
    desc:'Every EHS module works on iOS and Android, with full offline sync for field teams without reliable connectivity.' },
  { icon:'🏭', iconBg:'#fef3c7', title:'Built for industry',
    desc:'Configurable workflows for manufacturing, construction, chemicals, healthcare, oil & gas, and more.' },
  { icon:'🔒', iconBg:'#dbeafe', title:'ISO-certified security',
    desc:'ISO 27001, 27017, 27018, and 9001 certified. Your EHS data is protected by enterprise-grade security controls.' },
  { icon:'⚡', iconBg:'#fef9c3', title:'5–7 day migration',
    desc:'Our team migrates your existing EHS data from VelocityEHS, Sevron, HSI, or any other vendor — free, in under a week.' },
  { icon:'🌍', iconBg:'#d1fae5', title:'Global compliance',
    desc:'Regulatory frameworks for OSHA, ISO 45001, RIDDOR, EU OHSAS, and more — configured for your region.' },
]

const INDUSTRIES = [
  ['🏗️','Construction'],['🏭','Manufacturing'],['🏥','Healthcare'],
  ['🚛','Transportation'],['🛢️','Oil & Gas'],['🧪','Chemicals'],
  ['⚡','Energy'],['💊','Pharmaceuticals'],
]

const FAQS = [
  { q:'What is EHS software?',
    a:'EHS (Environmental, Health & Safety) software helps organizations manage workplace safety compliance, incident reporting, risk assessments, audits, and regulatory reporting in one integrated platform.' },
  { q:'Does SDS Manager EHS integrate with our SDS library?',
    a:'Yes. All EHS modules share a single data layer with your SDS library. Risk assessments pull directly from SDS hazard data. Incidents automatically reference the relevant SDS. Audits can include chemical storage compliance checks.' },
  { q:'How quickly can we go live?',
    a:'Most customers are live within 5–7 business days. Our team handles data migration from your existing system at no charge.' },
  { q:'What regulations does SDS Manager EHS support?',
    a:'OSHA (29 CFR 1910/1926), ISO 45001, RIDDOR, EU OHSAS 18001, and 50+ country-specific frameworks. The platform is configurable for any industry and regulatory jurisdiction.' },
]

export default function EHSSoftware() {
  return (
    <>
      <Helmet>
        <title>EHS Software — Incident, Risk & Audit Management | SDS Manager | US</title>
        <meta name="description" content="Connected EHS platform for incident management, risk assessment, and audit & inspection. Built on one shared data layer with your SDS library." />
      </Helmet>

      {/* Hero */}
      <div style={{ background:'linear-gradient(135deg,var(--blue-50) 0%,#f0f4ff 60%,#fff 100%)', padding:'88px var(--gutter) 72px' }}>
        <div style={{ maxWidth:800, margin:'0 auto', textAlign:'center' }}>
          <div className="ds-overline" style={{ marginBottom:16, display:'block' }}>EHS Software</div>
          <h1 style={{ fontFamily:'var(--font-display)', fontSize:'clamp(2rem,4.5vw,3.25rem)', fontWeight:800, color:'var(--navy-800)', lineHeight:1.08, letterSpacing:'-0.025em', marginBottom:20 }}>
            EHS software built around your chemical safety data.
          </h1>
          <p style={{ fontSize:17.5, color:'var(--text-muted)', lineHeight:1.7, maxWidth:600, margin:'0 auto 32px' }}>
            Incident management, risk assessment, and audit & inspection — all connected to your SDS library. One platform, zero duplicate entry.
          </p>
          <div style={{ display:'flex', gap:14, justifyContent:'center', flexWrap:'wrap', marginBottom:24 }}>
            <Link to="/us/signup/" className="btn btn-primary btn-lg">Start Free Trial</Link>
            <Link to="/us/contact-us/" className="btn btn-secondary btn-lg">Book a Demo</Link>
          </div>
          <div style={{ display:'flex', gap:20, justifyContent:'center', flexWrap:'wrap' }}>
            {['Free 5–7 day migration','No per-user fees','ISO 27001 certified'].map(t => (
              <span key={t} style={{ display:'inline-flex', alignItems:'center', gap:6, fontSize:13.5, color:'var(--text-muted)', fontWeight:500 }}>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="var(--teal-600)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Hero product image */}
      <div style={{ background:'var(--gray-50)', padding:'0 var(--gutter) 64px' }}>
        <div className="container" style={{ maxWidth:960 }}>
          <div style={{ borderRadius:20, overflow:'hidden', boxShadow:'var(--shadow-xl)', marginTop:-32 }}>
            <img
              src="https://sdsmanager.com/images/ehs/overview.webp"
              alt="EHS Software Overview"
              style={{ width:'100%', display:'block' }}
              onError={e => {
                e.target.src = 'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=1200&h=500&fit=crop'
              }}
            />
          </div>
        </div>
      </div>

      {/* EHS Modules — IMAGE cards with real sdsmanager.com images */}
      <section style={{ background:'var(--gray-50)', padding:'0 var(--gutter) 80px' }}>
        <div className="container">
          <SectionLabel>EHS Modules</SectionLabel>
          <h2 style={{ fontFamily:'var(--font-display)', fontSize:'clamp(1.875rem,3.5vw,2.5rem)', fontWeight:800, color:'var(--navy-800)', textAlign:'center', marginBottom:48, letterSpacing:'-0.02em' }}>Three modules. One connected platform.</h2>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:24 }} className="mod-3">
            {MODULES.map(m => (
              <Link key={m.title} to={m.to} style={{ textDecoration:'none', display:'flex', flexDirection:'column' }}>
                <ImageCard {...m} />
              </Link>
            ))}
          </div>
        </div>
        <style>{`@media(max-width:900px){.mod-3{grid-template-columns:1fr!important}}`}</style>
      </section>

      {/* WHY cards — matching Image 2 from screenshots */}
      <section style={{ background:'#fff', padding:'80px var(--gutter)' }}>
        <div className="container">
          <div style={{ display:'flex', alignItems:'center', justifyContent:'center', gap:16, marginBottom:20 }}>
            <div style={{ height:2, width:40, background:'var(--blue-600)' }}/>
            <span style={{ fontSize:12, fontWeight:700, letterSpacing:'0.12em', textTransform:'uppercase', color:'var(--blue-600)' }}>WHY SDS MANAGER EHS?</span>
            <div style={{ height:2, width:40, background:'var(--blue-600)' }}/>
          </div>
          <h2 style={{ fontFamily:'var(--font-display)', fontSize:'clamp(1.875rem,3.5vw,2.75rem)', fontWeight:800, color:'var(--navy-800)', textAlign:'center', marginBottom:52, letterSpacing:'-0.025em' }}>
            The platform built for EHS teams.
          </h2>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:20 }} className="why-3">
            {WHY_CARDS.map(c => <FeatureIconCard key={c.title} {...c} />)}
          </div>
        </div>
        <style>{`@media(max-width:900px){.why-3{grid-template-columns:repeat(2,1fr)!important}}@media(max-width:540px){.why-3{grid-template-columns:1fr!important}}`}</style>
      </section>

      {/* Industries */}
      <section style={{ background:'var(--gray-50)', padding:'56px var(--gutter)' }}>
        <div className="container" style={{ textAlign:'center' }}>
          <SectionLabel>Industries We Serve</SectionLabel>
          <h2 style={{ fontFamily:'var(--font-display)', fontSize:'1.75rem', fontWeight:800, color:'var(--navy-800)', marginBottom:32 }}>Built for every high-risk industry</h2>
          <div style={{ display:'flex', flexWrap:'wrap', gap:12, justifyContent:'center' }}>
            {INDUSTRIES.map(([icon, label]) => (
              <div key={label} style={{ display:'flex', alignItems:'center', gap:8, border:'1px solid var(--border-subtle)', borderRadius:'var(--radius-pill)', padding:'10px 20px', background:'#fff', fontSize:15, fontWeight:600, color:'var(--navy-800)', boxShadow:'var(--shadow-sm)' }}>
                <span>{icon}</span> {label}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Customer logos */}
      <section style={{ background:'#fff', padding:'56px var(--gutter)' }}>
        <div className="container">
          <CustomerLogoCarousel label="Trusted by 10,000+ EHS managers worldwide" />
        </div>
      </section>

      {/* FAQ */}
      <section style={{ background:'var(--gray-50)', padding:'64px var(--gutter)' }}>
        <div className="container" style={{ maxWidth:760 }}>
          <h2 style={{ fontFamily:'var(--font-display)', fontSize:'1.75rem', fontWeight:800, color:'var(--navy-800)', textAlign:'center', marginBottom:32 }}>Frequently Asked Questions</h2>
          {FAQS.map((faq, i) => (
            <div key={i} style={{ borderBottom:'1px solid var(--border-subtle)', padding:'18px 0' }}>
              <div style={{ fontWeight:700, fontSize:16, color:'var(--navy-800)', marginBottom:8 }}>{faq.q}</div>
              <div style={{ fontSize:15, color:'var(--text-muted)', lineHeight:1.7 }}>{faq.a}</div>
            </div>
          ))}
        </div>
      </section>

      <PageCTA
        title="The EHS platform your team will actually use."
        desc="Start with any module. Add more as you grow. Always connected to your SDS library."
        cta="Start Free Trial"
        ctaTo="/us/signup/"
        ghost="Book a Demo"
        ghostTo="/us/contact-us/"
      />
    </>
  )
}
