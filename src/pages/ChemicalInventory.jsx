import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { CustomerLogoCarousel } from '../components/CustomerLogos'
import { SectionLabel, PageCTA, PageFAQ } from '../components/PageShell'
import { ImageCard } from '../components/ImageCard'

/* Images matching screenshots 2 & 3 exactly */
const CAPABILITIES = [
  {
    icon:'📦', iconBg:'#fff',
    title:'Container Tracking',
    desc:'Track every container across all your sites — quantities, locations, and hazard classes in real time.',
    img:'https://images.unsplash.com/photo-1553413077-190dd305871c?w=600&h=360&fit=crop&auto=format',
  },
  {
    icon:'🏷️', iconBg:'#fff',
    title:'Label Generation',
    desc:'Generate GHS secondary container labels and DOT transport labels in one click.',
    img:'https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=600&h=360&fit=crop&auto=format',
  },
  {
    icon:'⚠️', iconBg:'#fef9c3',
    title:'Restricted Substances',
    desc:'Automatically check chemicals against REACH, SVHC, Prop 65 and other regulatory lists.',
    img:'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&h=360&fit=crop&auto=format',
  },
  {
    icon:'📊', iconBg:'#fff',
    title:'Inventory Reports',
    desc:'Export inventory reports for OSHA, EPA TRI, and internal audits in PDF or Excel.',
    img:'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=360&fit=crop&auto=format',
  },
  {
    icon:'📱', iconBg:'#fff',
    title:'Barcode Scanning',
    desc:'Record arrivals, usage, and disposal instantly using barcode scanning on your mobile device.',
    img:'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&h=360&fit=crop&auto=format',
  },
  {
    icon:'🔗', iconBg:'#fef9c3',
    title:'SDS Integration',
    desc:'Every chemical links directly to its current Safety Data Sheet — sourced from our 18M+ database.',
    img:'https://images.unsplash.com/photo-1632516643720-287d0e9e8c47?w=600&h=360&fit=crop&auto=format',
  },
]

const FAQS = [
  {q:'What is chemical inventory management software?',a:'Chemical inventory management software tracks every hazardous chemical in your workplace — what it is, where it is, how much is on hand, and who is responsible for it. It connects each chemical to its Safety Data Sheet and checks the inventory against REACH, SVHC, California Prop 65, and other regulatory lists.'},
  {q:'Does SDS Manager integrate with our ERP system?',a:'Yes. SDS Manager supports ERP integration via API. Import your product list from your ERP in XLS/CSV format with ERP IDs mapped to SDS records. Export your SDS library back to your ERP with permanent SDS links for each product.'},
  {q:'How does barcode scanning work for chemical tracking?',a:'The SDS Manager mobile app (iOS and Android) scans product barcodes. Once a barcode is linked to an SDS in your library, scanning records arrivals, usage, and disposal events with the date, quantity, and user — building a complete chemical usage log.'},
  {q:'Can I check my inventory against REACH restricted substance lists?',a:'Yes. SDS Manager extracts CAS and EC numbers from Section 3 of each SDS and cross-references them against REACH SVHC, ECHA Candidate List, California Prop 65, ZDHC, and other restriction lists. Generate a compliance report showing which SDSs contain restricted substances.'},
]

export default function ChemicalInventory() {
  return (
    <>
      <Helmet>
        <title>Chemical Inventory Management Software | SDS Manager | US</title>
        <meta name="description" content="Track containers and quantities across your whole organization. Spot restricted substances before an inspector does. Connected to 18M+ Safety Data Sheets." />
      </Helmet>

      {/* Hero */}
      <div style={{ background:'linear-gradient(180deg,#f0f4ff 0%,#fff 100%)', padding:'88px var(--gutter) 72px' }}>
        <div style={{ maxWidth:680, margin:'0 auto', textAlign:'center' }}>
          <div className="ds-overline" style={{ marginBottom:16, display:'block' }}>Chemical Inventory</div>
          <h1 style={{ fontFamily:'var(--font-display)', fontSize:'clamp(2rem,5vw,3.5rem)', fontWeight:800, color:'var(--navy-800)', lineHeight:1.05, letterSpacing:'-0.03em', marginBottom:20 }}>
            Know every chemical, at every site
          </h1>
          <p style={{ fontSize:18, color:'var(--text-muted)', lineHeight:1.65, marginBottom:36, maxWidth:520, margin:'0 auto 36px' }}>
            Track containers and quantities across your whole organization.<br/>Spot restricted substances before an inspector does.
          </p>
          <div style={{ display:'flex', gap:14, justifyContent:'center', flexWrap:'wrap' }}>
            <Link to="/us/signup/" className="btn btn-primary btn-lg">Start Free Trial</Link>
            <Link to="/us/contact-us/" className="btn btn-secondary btn-lg">Book a Demo</Link>
          </div>
        </div>
      </div>

      {/* Hero dashboard screenshot */}
      <div style={{ background:'var(--gray-50)', padding:'0 var(--gutter) 64px' }}>
        <div className="container" style={{ maxWidth:960 }}>
          <div style={{ borderRadius:20, overflow:'hidden', boxShadow:'var(--shadow-xl)', marginTop:-32 }}>
            <img
              src="https://sdsmanager.com/images/chemical-management/chemical-inventory/chemical-inventory.png"
              alt="Chemical inventory management dashboard"
              style={{ width:'100%', display:'block' }}
              onError={e => {
                e.target.src='https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&h=500&fit=crop'
              }}
            />
          </div>
        </div>
      </div>

      {/* ── Core capabilities — IMAGE CARDS matching screenshots 2 & 3 ── */}
      <section style={{ background:'var(--gray-50)', padding:'0 var(--gutter) 80px' }}>
        <div className="container">
          {/* Section label with decorative lines matching screenshot */}
          <div style={{ display:'flex', alignItems:'center', justifyContent:'center', gap:16, marginBottom:20 }}>
            <div style={{ height:2, width:40, background:'var(--blue-600)' }}/>
            <span style={{ fontSize:12, fontWeight:700, letterSpacing:'0.12em', textTransform:'uppercase', color:'var(--blue-600)' }}>CORE CAPABILITIES</span>
            <div style={{ height:2, width:40, background:'var(--blue-600)' }}/>
          </div>
          <h2 style={{ fontFamily:'var(--font-display)', fontSize:'clamp(2rem,4vw,3rem)', fontWeight:800, color:'var(--navy-800)', textAlign:'center', marginBottom:48, letterSpacing:'-0.025em', lineHeight:1.1 }}>
            Complete chemical lifecycle management
          </h2>

          {/* 3-column grid — matches screenshots exactly */}
          <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:24 }} className="cap-grid">
            {CAPABILITIES.map(c => <ImageCard key={c.title} {...c} />)}
          </div>
        </div>
        <style>{`@media(max-width:900px){.cap-grid{grid-template-columns:repeat(2,1fr)!important}}@media(max-width:540px){.cap-grid{grid-template-columns:1fr!important}}`}</style>
      </section>

      {/* Feature rows */}
      <section style={{ background:'#fff', padding:'80px var(--gutter)' }}>
        <div className="container">
          {[
            {
              eyebrow:'Real-Time Visibility',
              title:'Every chemical, every container, every site',
              desc:'SDS Manager tracks inventory at the container level — quantities, locations, hazard classes, and usage history — in real time. No spreadsheets. No clipboards. Full visibility from any device.',
              bullets:['Location-based organization by site, department, or storage area','Real-time quantity tracking with low-stock alerts','Usage and disposal event logging with full audit trail','Hazardous product alerts for REACH, SVHC, and Prop 65'],
              img:'https://sdsmanager.com/images/chemical-management/chemical-inventory/chemical-inventory-management.webp',
              imgFallback:'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=680&h=460&fit=crop',
            },
            {
              eyebrow:'Regulatory Compliance',
              title:'Spot restricted substances before an inspector',
              desc:'Every chemical in your inventory is automatically cross-referenced against REACH SVHC, ECHA Candidate List, California Prop 65, ZDHC, and other global restriction lists. Generate audit-ready compliance reports in one click.',
              bullets:['REACH SVHC and Candidate List screening','California Prop 65 and ZDHC cross-reference','Export compliance reports for OSHA and EPA TRI','Automatic alerts when new substances are added to restriction lists'],
              img:'https://images.unsplash.com/photo-1576086213369-97a306d36557?w=680&h=460&fit=crop',
              imgFallback:null,
            },
          ].map((r,i) => (
            <div key={r.title} style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:56, alignItems:'center', padding:'48px 0', borderTop:i>0?'1px solid var(--border-subtle)':'none', direction:i%2?'rtl':'ltr' }} className="feat-row">
              <div style={{ direction:'ltr' }}>
                <p className="ds-overline" style={{ marginBottom:12 }}>{r.eyebrow}</p>
                <h3 style={{ fontFamily:'var(--font-display)', fontSize:'clamp(1.5rem,3vw,2rem)', fontWeight:800, color:'var(--navy-800)', marginBottom:16, lineHeight:1.2 }}>{r.title}</h3>
                <p style={{ fontSize:16.5, color:'var(--text-muted)', lineHeight:1.72, marginBottom:24 }}>{r.desc}</p>
                {r.bullets.map(b => (
                  <div key={b} style={{ display:'flex', gap:10, alignItems:'flex-start', marginBottom:10 }}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--blue-600)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink:0, marginTop:2 }}><path d="M20 6 9 17l-5-5"/></svg>
                    <span style={{ fontSize:15.5, color:'var(--text-body)' }}>{b}</span>
                  </div>
                ))}
                <Link to="/us/signup/" className="btn btn-primary" style={{ marginTop:22 }}>Start Free Trial →</Link>
              </div>
              <div style={{ direction:'ltr', borderRadius:20, overflow:'hidden', boxShadow:'var(--shadow-xl)', aspectRatio:'3/2' }}>
                <img src={r.img} alt={r.title} style={{ width:'100%',height:'100%',objectFit:'cover',display:'block' }} loading="lazy"
                  onError={e => {
                    if (r.imgFallback) { e.target.src = r.imgFallback }
                    else { e.target.parentElement.style.background='linear-gradient(135deg,var(--blue-100),var(--blue-200))'; e.target.style.display='none' }
                  }} />
              </div>
            </div>
          ))}
          <style>{`@media(max-width:1024px){.feat-row{grid-template-columns:1fr!important;direction:ltr!important}}`}</style>
        </div>
      </section>

      <section style={{ background:'var(--gray-50)', padding:'56px var(--gutter)' }}>
        <div className="container"><CustomerLogoCarousel label="Trusted by 10,000+ safety managers worldwide" /></div>
      </section>

      <PageFAQ items={FAQS} />
      <PageCTA title="Take control of your chemical inventory." desc="Start free — know every chemical, every container, every site. No credit card required." cta="Start Free Trial" ctaTo="/us/signup/" ghost="Book a Demo" ghostTo="/us/contact-us/" />
    </>
  )
}
