import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { SectionLabel } from '../components/PageShell'
import { CustomerLogoGrid } from '../components/CustomerLogos'

const STATS = [
  {val:'17M+',label:'Safety Data Sheets'},
  {val:'20,000+',label:'Active Users'},
  {val:'150+',label:'Countries Served'},
  {val:'29',label:'Languages Supported'},
  {val:'50+',label:'Countries with Offices'},
]

const VALUES = [
  {icon:'🎯',title:'Customer-First Approach',desc:'Every feature we build starts with a real safety manager problem. We talk to customers weekly and ship improvements monthly.'},
  {icon:'💡',title:'Innovation in Compliance',desc:'We use AI, automation, and real-time data to make compliance effortless — so safety teams can focus on people, not paperwork.'},
  {icon:'🛡️',title:'Commitment to Workplace Safety',desc:'Our mission is to make workplaces safer through better access to safety information. Every SDS we serve potentially prevents harm.'},
]

const OFFICES = [
  {city:'Dover, DE',country:'United States',address:'1151 Walker Rd #425, Dover, DE 19904'},
  {city:'Oslo',country:'Norway',address:'Headquarters for European operations'},
  {city:'Ho Chi Minh City',country:'Vietnam',address:'Asia Pacific development hub'},
]

export default function AboutUs() {
  return (
    <>
      <Helmet>
        <title>About SDS Manager | ISO-Certified SDS & EHS Platform | US</title>
        <meta name="description" content="ISO certified SDS System vendor. Offices worldwide providing fully automated SDS Management system for companies of any sizes." />
      </Helmet>

      {/* Hero */}
      <div style={{ background:'linear-gradient(135deg,var(--navy-800),var(--navy-900))', padding:'96px var(--gutter) 72px', color:'#fff' }}>
        <div className="container" style={{ textAlign:'center' }}>
          <h1 style={{ fontFamily:'var(--font-display)', fontSize:'clamp(2.25rem,5vw,3.25rem)', fontWeight:800, color:'#fff', marginBottom:20, lineHeight:1.1, letterSpacing:'-0.025em' }}>Welcome to SDS Manager</h1>
          <p style={{ fontSize:18, color:'rgba(255,255,255,.8)', maxWidth:620, margin:'0 auto 36px', lineHeight:1.7 }}>
            We build the world's most trusted safety data sheet management platform — helping 20,000+ safety managers in 150+ countries keep their teams safe and their businesses compliant.
          </p>
          <div style={{ display:'flex', gap:14, justifyContent:'center', flexWrap:'wrap' }}>
            <Link to="/us/signup/" className="btn btn-accent btn-lg">Start Free Trial</Link>
            <Link to="/us/contact-us/" className="btn btn-outline-white btn-lg">Contact Us</Link>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div style={{ background:'#fff', borderBottom:'1px solid var(--border-subtle)' }}>
        <div className="container" style={{ padding:'40px var(--gutter)' }}>
          <div style={{ display:'grid', gridTemplateColumns:`repeat(${STATS.length},1fr)`, gap:20 }} className="stats-row">
            {STATS.map(s=>(
              <div key={s.label} style={{ textAlign:'center', padding:'20px 0' }}>
                <div style={{ fontFamily:'var(--font-display)', fontSize:'2.25rem', fontWeight:800, color:'var(--blue-600)', letterSpacing:'-0.02em', lineHeight:1 }}>{s.val}</div>
                <div style={{ fontSize:14, color:'var(--text-muted)', marginTop:6, fontWeight:500 }}>{s.label}</div>
              </div>
            ))}
          </div>
          <style>{`@media(max-width:768px){.stats-row{grid-template-columns:repeat(3,1fr)!important}}@media(max-width:480px){.stats-row{grid-template-columns:repeat(2,1fr)!important}}`}</style>
        </div>
      </div>

      {/* Mission */}
      <section style={{ background:'var(--gray-50)', padding:'80px var(--gutter)' }}>
        <div className="container">
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:64, alignItems:'center' }} className="mission-grid">
            <div>
              <SectionLabel>Our Mission, Values & Culture</SectionLabel>
              <h2 style={{ fontFamily:'var(--font-display)', fontSize:'clamp(1.75rem,3.5vw,2.25rem)', fontWeight:800, color:'var(--navy-800)', marginBottom:20, lineHeight:1.2 }}>
                One platform. The full safety lifecycle.
              </h2>
              <p style={{ fontSize:16, color:'var(--text-muted)', lineHeight:1.75, marginBottom:16 }}>
                SDS Manager started with a simple observation: safety managers were drowning in binders, email threads, and spreadsheets trying to manage Safety Data Sheets. We set out to fix that.
              </p>
              <p style={{ fontSize:16, color:'var(--text-muted)', lineHeight:1.75, marginBottom:24 }}>
                Today we serve over 20,000 safety managers across 150+ countries with a fully automated, ISO-certified platform that handles everything from SDS search and storage to chemical inventory, risk assessment, EHS management, and regulatory compliance.
              </p>
              <Link to="/us/team/" className="btn btn-primary">Meet the Team</Link>
            </div>
            <img src="https://sdsmanager.com/images/our-team/our-team.webp" alt="SDS Manager team" style={{ width:'100%', borderRadius:'var(--radius-xl)', boxShadow:'var(--shadow-lg)', aspectRatio:'4/3', objectFit:'cover' }} loading="lazy" onError={e=>{e.target.style.background='linear-gradient(135deg,var(--blue-100),var(--blue-50))';e.target.style.minHeight='300px'}} />
          </div>
          <style>{`@media(max-width:900px){.mission-grid{grid-template-columns:1fr!important}}`}</style>
        </div>
      </section>

      {/* Values */}
      <section style={{ background:'#fff', padding:'80px var(--gutter)' }}>
        <div className="container">
          <SectionLabel>Why Choose SDS Manager?</SectionLabel>
          <h2 style={{ fontFamily:'var(--font-display)', fontSize:'2rem', fontWeight:800, color:'var(--navy-800)', textAlign:'center', marginBottom:48 }}>Built by safety professionals, for safety professionals.</h2>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:24 }} className="values-grid">
            {VALUES.map(v=>(
              <div key={v.title} style={{ background:'var(--gray-50)', borderRadius:'var(--radius-xl)', padding:28, border:'1px solid var(--border-subtle)' }}>
                <div style={{ fontSize:32, marginBottom:16 }}>{v.icon}</div>
                <h3 style={{ fontFamily:'var(--font-display)', fontSize:18, fontWeight:700, color:'var(--navy-800)', marginBottom:10 }}>{v.title}</h3>
                <p style={{ fontSize:14.5, color:'var(--text-muted)', lineHeight:1.7 }}>{v.desc}</p>
              </div>
            ))}
          </div>
          <style>{`@media(max-width:768px){.values-grid{grid-template-columns:1fr!important}}`}</style>
        </div>
      </section>

      {/* ISO Certifications */}
      <section style={{ background:'var(--gray-50)', padding:'72px var(--gutter)' }}>
        <div className="container" style={{ textAlign:'center' }}>
          <SectionLabel>Security & Quality</SectionLabel>
          <h2 style={{ fontFamily:'var(--font-display)', fontSize:'1.875rem', fontWeight:800, color:'var(--navy-800)', marginBottom:12 }}>ISO-Certified for Enterprise Security</h2>
          <p style={{ fontSize:16, color:'var(--text-muted)', marginBottom:36, maxWidth:520, margin:'0 auto 36px' }}>SDS Manager holds four ISO certifications covering information security, cloud protection, and quality management.</p>
          <div style={{ display:'flex', gap:16, justifyContent:'center', flexWrap:'wrap', marginBottom:32 }}>
            {['ISO 27001','ISO 27017','ISO 27018','ISO 9001'].map(b=>(
              <div key={b} style={{ background:'#fff', border:'1px solid var(--border-subtle)', borderRadius:'var(--radius-lg)', padding:'16px 24px', boxShadow:'var(--shadow-card)', textAlign:'center' }}>
                <div style={{ fontSize:28, marginBottom:6 }}>🔒</div>
                <div style={{ fontFamily:'var(--font-display)', fontWeight:800, fontSize:15, color:'var(--navy-800)' }}>{b}</div>
              </div>
            ))}
          </div>
          <Link to="/us/certifications/" className="btn btn-secondary">View Certifications</Link>
        </div>
      </section>

      {/* Customer logos */}
      <section style={{ background:'#fff', padding:'72px var(--gutter)' }}>
        <div className="container">
          <SectionLabel>Our Customers</SectionLabel>
          <h2 style={{ fontFamily:'var(--font-display)', fontSize:'1.875rem', fontWeight:800, color:'var(--navy-800)', textAlign:'center', marginBottom:40 }}>Trusted by global industry leaders</h2>
          <CustomerLogoGrid />
        </div>
      </section>

      {/* Offices */}
      <section style={{ background:'var(--gray-50)', padding:'72px var(--gutter)' }}>
        <div className="container">
          <SectionLabel>Our Offices</SectionLabel>
          <h2 style={{ fontFamily:'var(--font-display)', fontSize:'1.875rem', fontWeight:800, color:'var(--navy-800)', textAlign:'center', marginBottom:40 }}>A global team, a single mission.</h2>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:20 }} className="offices-grid">
            {OFFICES.map(o=>(
              <div key={o.city} style={{ background:'#fff', borderRadius:'var(--radius-xl)', padding:28, border:'1px solid var(--border-subtle)', boxShadow:'var(--shadow-card)' }}>
                <div style={{ fontSize:28, marginBottom:12 }}>📍</div>
                <div style={{ fontFamily:'var(--font-display)', fontWeight:700, fontSize:18, color:'var(--navy-800)', marginBottom:4 }}>{o.city}</div>
                <div style={{ fontSize:13, color:'var(--blue-600)', fontWeight:600, marginBottom:8 }}>{o.country}</div>
                <div style={{ fontSize:13.5, color:'var(--text-muted)', lineHeight:1.6 }}>{o.address}</div>
              </div>
            ))}
          </div>
          <style>{`@media(max-width:768px){.offices-grid{grid-template-columns:1fr!important}}`}</style>
        </div>
      </section>

      {/* Resellers CTA */}
      <section style={{ background:'var(--blue-600)', padding:'64px var(--gutter)', textAlign:'center' }}>
        <h2 style={{ fontFamily:'var(--font-display)', fontSize:'1.875rem', fontWeight:800, color:'#fff', marginBottom:12 }}>Seeking Resellers</h2>
        <p style={{ fontSize:16, color:'rgba(255,255,255,.85)', marginBottom:28, maxWidth:480, margin:'0 auto 28px' }}>Join our global partner network and help safety managers in your region access world-class SDS compliance tools.</p>
        <Link to="/us/contact-us/" className="btn btn-white btn-lg">Become a Partner</Link>
      </section>
    </>
  )
}
