import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { SectionLabel } from '../components/PageShell'
import { SimpleCard, ImageCard } from '../components/ImageCard'
import { CustomerLogoCarousel } from '../components/CustomerLogos'

/* Free plan feature cards — with images matching the screenshot */
const FREE_FEATURES = [
  {
    icon:'⚡', iconBg:'#fff',
    title:'Effortless Setup',
    desc:'No technical knowledge needed. Add SDSs by searching our 17M+ database, scanning barcodes, or uploading your own files.',
    img:'https://images.unsplash.com/photo-1537432376769-00f5c2f4c8d2?w=600&h=340&fit=crop',
  },
  {
    icon:'📦', iconBg:'#fff',
    title:'Up to 200 SDSs',
    desc:'Manage a library of up to 200 Safety Data Sheets — completely free, forever. No time limit.',
    img:'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600&h=340&fit=crop',
  },
  {
    icon:'📲', iconBg:'#fff',
    title:'Electronic SDS Binder',
    desc:'Generate a digital SDS binder your employees can access on any device. Share via QR code or direct link.',
    img:'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&h=340&fit=crop',
  },
  {
    icon:'👥', iconBg:'#fff',
    title:'Employee Access',
    desc:'All employees get instant access to SDSs via QR codes, direct links, or the SDS App — no login needed.',
    img:'https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=340&fit=crop',
  },
]

const PAID_FEATURES = [
  {
    icon:'🔔', iconBg:'#dbeafe',
    title:'Automatic SDS Updates',
    desc:'Get alerted automatically when newer versions of your SDSs become available from suppliers. Revision alerts and one-click upgrades.',
    img:'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=600&h=340&fit=crop',
  },
  {
    icon:'📊', iconBg:'#d1fae5',
    title:'Chemical Compliance Dashboard',
    desc:'See compliance status at a glance: revision alerts, restricted substance checks (REACH, SVHC), document approvals, and supplier responses.',
    img:'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=340&fit=crop',
  },
  {
    icon:'🏷️', iconBg:'#fef3c7',
    title:'Secondary Container & NFPA Labels',
    desc:'One-click generation of GHS secondary container labels, NFPA, and HMIS labels for any chemical in your library.',
    img:'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=600&h=340&fit=crop',
  },
  {
    icon:'📳', iconBg:'#ede9fe',
    title:'Barcode Scanning',
    desc:'Access SDSs by scanning product barcodes. Essential for warehouse and production floor environments.',
    img:'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&h=340&fit=crop',
  },
  {
    icon:'🧪', iconBg:'#d1fae5',
    title:'Chemical Risk Assessments',
    desc:'Build detailed risk assessments per chemical with hazard explanations, PPE guidance, and control measures.',
    img:'https://images.unsplash.com/photo-1576086213369-97a306d36557?w=600&h=340&fit=crop',
  },
  {
    icon:'📈', iconBg:'#fef9c3',
    title:'Reports & Compliance Tracking',
    desc:'Generate audit-ready reports. Track regulatory thresholds and prepare for OSHA and EPA inspections.',
    img:'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&h=340&fit=crop',
  },
]

const COMPARE = [
  { feature:'SDS library', free:'Up to 200 SDSs', paid:'Unlimited' },
  { feature:'Employee QR code access', free:'✓', paid:'✓' },
  { feature:'Electronic SDS Binder', free:'✓', paid:'✓' },
  { feature:'Mobile app (iOS & Android)', free:'✓', paid:'✓' },
  { feature:'SDS database search', free:'✓', paid:'✓' },
  { feature:'Automatic SDS revision alerts', free:'✗', paid:'✓' },
  { feature:'Compliance dashboard (REACH, SVHC)', free:'✗', paid:'✓' },
  { feature:'Secondary container labels', free:'✗', paid:'✓' },
  { feature:'Chemical risk assessments', free:'✗', paid:'✓' },
  { feature:'Barcode scanning', free:'✗', paid:'✓' },
  { feature:'Multiple locations', free:'✗', paid:'✓' },
  { feature:'Usage & disposal tracking', free:'✗', paid:'✓' },
  { feature:'EPA / OSHA compliance reports', free:'✗', paid:'✓' },
  { feature:'SDS authoring (ExactSDS)', free:'✗', paid:'Add-on' },
]

export default function FreeSDS() {
  return (
    <>
      <Helmet>
        <title>Free Safety Data Sheet Management Software — Up to 200 SDSs | US</title>
        <meta name="description" content="Free MSDS management for up to 200 SDSs. Manage your SDS library online at zero cost. Create Electronic SDS Binder. Stay Inspection Ready." />
      </Helmet>

      {/* Hero */}
      <div style={{ background:'linear-gradient(180deg,#ecfeff 0%,#fff 80%)', padding:'88px var(--gutter) 64px' }}>
        <div style={{ maxWidth:700, margin:'0 auto', textAlign:'center' }}>
          <div style={{ display:'inline-flex', alignItems:'center', gap:8, background:'rgba(0,180,166,.1)', border:'1px solid rgba(0,180,166,.25)', borderRadius:'var(--radius-pill)', padding:'5px 16px', marginBottom:20, fontSize:12.5, fontWeight:700, letterSpacing:'0.08em', textTransform:'uppercase', color:'var(--teal-600)' }}>
            100% Free SDS Management Software
          </div>
          <h1 style={{ fontFamily:'var(--font-display)', fontSize:'clamp(2rem,4.5vw,3rem)', fontWeight:800, color:'var(--navy-800)', lineHeight:1.1, letterSpacing:'-0.025em', marginBottom:20 }}>
            Manage Up to 200 Safety Data Sheets Online at Zero Cost
          </h1>
          <p style={{ fontSize:17.5, color:'var(--text-muted)', lineHeight:1.7, maxWidth:560, margin:'0 auto 32px' }}>
            Effortless setup and maintenance: Simplified SDS Management with a compliant Electronic SDS Binder for your employees to access.
          </p>
          <Link to="/us/signup/" className="btn btn-primary btn-lg" style={{ marginBottom:24 }}>Sign Up for Free Version</Link>

          {/* Customer logos inline matching screenshot */}
          <div style={{ display:'flex', gap:24, justifyContent:'center', alignItems:'center', flexWrap:'wrap', marginTop:12 }}>
            {['Unilever','DeLonghi','Thule','DHL'].map(b => (
              <span key={b} style={{ fontSize:15, fontWeight:600, color:'var(--text-muted)', letterSpacing:'-0.01em' }}>{b}</span>
            ))}
          </div>
        </div>
      </div>

      {/* How it works — 4 IMAGE cards matching screenshot */}
      <section style={{ background:'var(--gray-50)', padding:'72px var(--gutter)' }}>
        <div className="container">
          <SectionLabel>Free Plan Includes</SectionLabel>
          <h2 style={{ fontFamily:'var(--font-display)', fontSize:'clamp(1.75rem,3.5vw,2.5rem)', fontWeight:800, color:'var(--navy-800)', textAlign:'center', marginBottom:12, letterSpacing:'-0.02em' }}>
            How SDS Manager Free Version Works
          </h2>
          <p style={{ textAlign:'center', fontSize:16.5, color:'var(--text-muted)', maxWidth:580, margin:'0 auto 48px', lineHeight:1.7 }}>
            While our paid plans provide extensive functionality, the free version offers a cost-effective SDS solution — especially if you're transitioning from a paper-based system.
          </p>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:20 }} className="free-grid">
            {FREE_FEATURES.map(f => <ImageCard key={f.title} {...f} />)}
          </div>
        </div>
        <style>{`@media(max-width:1024px){.free-grid{grid-template-columns:repeat(2,1fr)!important}}@media(max-width:540px){.free-grid{grid-template-columns:1fr!important}}`}</style>
      </section>

      {/* What's missing section — IMAGE cards */}
      <section style={{ background:'#fff', padding:'80px var(--gutter)' }}>
        <div className="container">
          <SectionLabel>Why Choose a Paid Plan</SectionLabel>
          <h2 style={{ fontFamily:'var(--font-display)', fontSize:'clamp(1.75rem,3.5vw,2.5rem)', fontWeight:800, color:'var(--navy-800)', textAlign:'center', marginBottom:12, letterSpacing:'-0.02em' }}>
            What is missing in the Free Version?
          </h2>
          <p style={{ textAlign:'center', fontSize:16.5, color:'var(--text-muted)', maxWidth:540, margin:'0 auto 48px', lineHeight:1.7 }}>
            By choosing the FREE version you miss these features — available in paid plans starting at $39/month:
          </p>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:24 }} className="paid-grid">
            {PAID_FEATURES.map(f => <ImageCard key={f.title} {...f} />)}
          </div>
          <div style={{ textAlign:'center', marginTop:44 }}>
            <Link to="/us/pricing/" className="btn btn-primary btn-lg">See Full Pricing</Link>
            <p style={{ marginTop:12, fontSize:13.5, color:'var(--text-muted)' }}>Start with a 30-day free trial of the full platform. Switch back to Free after if you prefer.</p>
          </div>
        </div>
        <style>{`@media(max-width:900px){.paid-grid{grid-template-columns:repeat(2,1fr)!important}}@media(max-width:540px){.paid-grid{grid-template-columns:1fr!important}}`}</style>
      </section>

      {/* Comparison table */}
      <section style={{ background:'var(--gray-50)', padding:'80px var(--gutter)' }}>
        <div className="container" style={{ maxWidth:760 }}>
          <SectionLabel>Feature Comparison</SectionLabel>
          <h2 style={{ fontFamily:'var(--font-display)', fontSize:'2rem', fontWeight:800, color:'var(--navy-800)', textAlign:'center', marginBottom:40 }}>Free vs. Paid — side by side</h2>
          <div style={{ background:'#fff', borderRadius:20, border:'1px solid var(--border-subtle)', overflow:'hidden', boxShadow:'var(--shadow-card)' }}>
            {/* Header */}
            <div style={{ display:'grid', gridTemplateColumns:'1fr 120px 140px', background:'var(--navy-800)', padding:'14px 24px' }}>
              <div style={{ fontSize:13, fontWeight:700, color:'rgba(255,255,255,.6)', letterSpacing:'0.06em' }}>FEATURE</div>
              <div style={{ fontSize:13, fontWeight:700, color:'rgba(255,255,255,.8)', textAlign:'center' }}>FREE</div>
              <div style={{ fontSize:13, fontWeight:700, color:'var(--yellow-400)', textAlign:'center' }}>PAID (from $39)</div>
            </div>
            {COMPARE.map((row,i) => (
              <div key={row.feature} style={{ display:'grid', gridTemplateColumns:'1fr 120px 140px', padding:'13px 24px', background:i%2?'var(--gray-25)':'#fff', borderBottom:'1px solid var(--border-subtle)', alignItems:'center' }}>
                <span style={{ fontSize:14.5, color:'var(--navy-800)', fontWeight:500 }}>{row.feature}</span>
                <span style={{ textAlign:'center', fontSize:14, color:row.free==='✗'?'var(--gray-300)':row.free==='✓'?'var(--success)':'var(--text-muted)', fontWeight:600 }}>{row.free}</span>
                <span style={{ textAlign:'center', fontSize:14, color:row.paid==='✗'?'var(--gray-300)':row.paid==='✓'?'var(--blue-600)':'var(--warning)', fontWeight:700 }}>{row.paid}</span>
              </div>
            ))}
          </div>
          <div style={{ textAlign:'center', marginTop:32 }}>
            <Link to="/us/signup/" className="btn btn-primary btn-lg">Get Started Free</Link>
          </div>
        </div>
      </section>

      <section style={{ background:'#fff', padding:'56px var(--gutter)' }}>
        <div className="container"><CustomerLogoCarousel label="Trusted by 10,000+ safety managers worldwide" /></div>
      </section>

      {/* CTA */}
      <section style={{ background:'var(--blue-600)', padding:'72px var(--gutter)', textAlign:'center' }}>
        <h2 style={{ fontFamily:'var(--font-display)', fontSize:'2rem', fontWeight:800, color:'#fff', marginBottom:14 }}>Start managing your SDSs for free today</h2>
        <p style={{ fontSize:17, color:'rgba(255,255,255,.82)', marginBottom:28, maxWidth:480, margin:'0 auto 28px' }}>No credit card required. Up to 200 SDSs, forever free.</p>
        <div style={{ display:'flex', gap:14, justifyContent:'center', flexWrap:'wrap' }}>
          <Link to="/us/signup/" className="btn btn-white btn-lg">Sign Up for Free Version</Link>
          <Link to="/us/pricing/" className="btn btn-outline-white btn-lg">See Paid Plans</Link>
        </div>
      </section>
    </>
  )
}
