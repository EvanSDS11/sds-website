import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { SectionLabel } from '../components/PageShell'

const CERTS = [
  {
    code:'ISO 27001',
    name:'Information Security Management',
    year:'Certified since 2021',
    color:'#1e40af', bg:'#eff6ff',
    /* Real sdsmanager.com certification badge */
    badge:'https://sdsmanager.com/images/certifications/ISO-9001-Certification.webp',
    /* Full certificate scan image — Unsplash stand-in */
    img:'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=400&fit=crop',
    desc:'The global standard for information security management systems. Ensures your SDS data is protected by rigorous security controls, risk management processes, and continuous improvement — covering all 114 security controls in 14 domains.',
    points:['Encryption of data in transit and at rest','Annual third-party security audits','Incident response and business continuity plans','Role-based access control across all systems'],
  },
  {
    code:'ISO 9001',
    name:'Quality Management System',
    year:'Certified since 2020',
    color:'#065f46', bg:'#ecfdf5',
    badge:'https://sdsmanager.com/images/certifications/ISO-9001-Certification.webp',
    img:'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&h=400&fit=crop',
    desc:'International standard for quality management systems. Confirms SDS Manager consistently delivers products and services that meet customer and regulatory requirements through a culture of continuous improvement.',
    points:['Documented quality procedures for all processes','Customer satisfaction measurement and action','Continual improvement across product and support','Regular management review and corrective actions'],
  },
  {
    code:'ISO 27017',
    name:'Cloud Security Controls',
    year:'Certified since 2022',
    color:'#7c3aed', bg:'#f5f3ff',
    badge:'https://sdsmanager.com/images/certifications/ISO-27017-Certification.webp',
    img:'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=600&h=400&fit=crop',
    desc:'Extends ISO 27001 specifically for cloud service providers. Ensures cloud-specific security controls protect your SDS library with additional guidance for virtual and cloud environments.',
    points:['Cloud-specific security controls beyond ISO 27001','Customer data isolation between tenants','Secure virtual infrastructure management','Responsibilities clearly defined between provider and customer'],
  },
  {
    code:'ISO 27018',
    name:'Protection of Personal Data in the Cloud',
    year:'Certified since 2022',
    color:'#b45309', bg:'#fffbeb',
    badge:'https://sdsmanager.com/images/certifications/ISO-27018-Certification.webp',
    img:'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop',
    desc:'Establishes controls for processing personally identifiable information (PII) in public cloud services. Ensures your team\'s data remains private, protected, and handled according to global privacy regulations.',
    points:['Explicit consent required for PII processing','Transparency about data use and storage location','Data portability and deletion upon request','Compliance with GDPR and global privacy laws'],
  },
]

export default function Certifications() {
  return (
    <>
      <Helmet>
        <title>Certifications — ISO 27001, 9001, 27017, 27018 | SDS Manager</title>
        <meta name="description" content="SDS Manager holds ISO 27001, 27017, 27018 and 9001 certifications — ensuring enterprise-grade security and quality for your SDS library." />
      </Helmet>

      {/* Hero */}
      <div style={{ background:'linear-gradient(135deg,var(--navy-800),var(--navy-900))', padding:'88px var(--gutter) 72px', textAlign:'center', color:'#fff' }}>
        <SectionLabel color="rgba(255,255,255,.5)">Security & Quality</SectionLabel>
        <h1 style={{ fontFamily:'var(--font-display)', fontSize:'clamp(2rem,4.5vw,3rem)', fontWeight:800, color:'#fff', letterSpacing:'-0.025em', marginBottom:16, lineHeight:1.1 }}>
          Certified for Enterprise Security
        </h1>
        <p style={{ fontSize:18, color:'rgba(255,255,255,.75)', maxWidth:580, margin:'0 auto 36px', lineHeight:1.65 }}>
          SDS Manager holds four ISO certifications demonstrating our commitment to information security, cloud data protection, and quality management.
        </p>
        {/* Badge row */}
        <div style={{ display:'flex', gap:16, justifyContent:'center', flexWrap:'wrap' }}>
          {CERTS.map(c => (
            <div key={c.code} style={{ background:'rgba(255,255,255,.1)', border:'1px solid rgba(255,255,255,.2)', borderRadius:14, padding:'10px 20px', display:'flex', alignItems:'center', gap:10 }}>
              <div style={{ width:36, height:36, borderRadius:8, background:c.bg, display:'grid', placeItems:'center' }}>
                <img src={c.badge} alt={c.code} width={28} height={28} style={{ width:28, height:28, objectFit:'contain' }}
                  onError={e => { e.target.style.display='none'; e.target.parentElement.innerHTML=`<span style="font-size:20px">🔒</span>` }} />
              </div>
              <span style={{ color:'#fff', fontWeight:700, fontSize:15 }}>{c.code}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Cert cards */}
      <section style={{ background:'var(--gray-50)', padding:'80px var(--gutter)' }}>
        <div className="container">
          <div style={{ display:'grid', gridTemplateColumns:'repeat(2,1fr)', gap:24 }} className="cert-grid">
            {CERTS.map(cert => (
              <div key={cert.code} style={{ background:'#fff', borderRadius:20, overflow:'hidden', border:'1px solid var(--border-subtle)', boxShadow:'var(--shadow-card)' }}>
                {/* Image header */}
                <div style={{ position:'relative', height:180, overflow:'hidden' }}>
                  <img src={cert.img} alt={cert.name} style={{ width:'100%', height:'100%', objectFit:'cover' }} loading="lazy"
                    onError={e => { e.target.parentElement.style.background=cert.bg; e.target.style.display='none' }} />
                  {/* Color overlay for readability */}
                  <div style={{ position:'absolute', inset:0, background:`linear-gradient(135deg, ${cert.color}cc, ${cert.color}88)` }}/>
                  {/* Badge + code */}
                  <div style={{ position:'absolute', top:20, left:20, display:'flex', alignItems:'center', gap:12 }}>
                    <div style={{ width:56, height:56, borderRadius:14, background:'rgba(255,255,255,.95)', display:'grid', placeItems:'center', boxShadow:'0 4px 16px rgba(0,0,0,.2)' }}>
                      <img src={cert.badge} alt={cert.code} width={42} height={42} style={{ width:42, height:42, objectFit:'contain' }}
                        onError={e => { e.target.style.display='none'; e.target.parentElement.innerHTML=`<span style="font-size:28px">🔒</span>` }} />
                    </div>
                    <div>
                      <div style={{ fontFamily:'var(--font-display)', fontWeight:800, fontSize:20, color:'#fff' }}>{cert.code}</div>
                      <div style={{ fontSize:12.5, color:'rgba(255,255,255,.8)', fontWeight:600 }}>{cert.year}</div>
                    </div>
                  </div>
                </div>
                {/* Body */}
                <div style={{ padding:'24px 26px 28px' }}>
                  <h3 style={{ fontFamily:'var(--font-display)', fontWeight:800, fontSize:19, color:'var(--navy-800)', marginBottom:10 }}>{cert.name}</h3>
                  <p style={{ fontSize:14.5, color:'var(--text-muted)', lineHeight:1.7, marginBottom:18 }}>{cert.desc}</p>
                  <div style={{ display:'flex', flexDirection:'column', gap:8 }}>
                    {cert.points.map(pt => (
                      <div key={pt} style={{ display:'flex', gap:10, alignItems:'flex-start' }}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={cert.color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink:0, marginTop:2 }}><path d="M20 6 9 17l-5-5"/></svg>
                        <span style={{ fontSize:13.5, color:'var(--text-body)', lineHeight:1.5 }}>{pt}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <style>{`@media(max-width:768px){.cert-grid{grid-template-columns:1fr!important}}`}</style>
        </div>
      </section>

      {/* Trust section */}
      <section style={{ background:'#fff', padding:'72px var(--gutter)' }}>
        <div className="container" style={{ textAlign:'center' }}>
          <h2 style={{ fontFamily:'var(--font-display)', fontSize:'2rem', fontWeight:800, color:'var(--navy-800)', marginBottom:14 }}>Your data is safe with SDS Manager</h2>
          <p style={{ fontSize:16.5, color:'var(--text-muted)', maxWidth:560, margin:'0 auto 40px', lineHeight:1.65 }}>
            All plans include enterprise-grade security backed by four ISO certifications. Your chemical library is encrypted, backed up, and always available.
          </p>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:20, maxWidth:800, margin:'0 auto 40px' }} className="trust-grid">
            {[['99.9%','Uptime SLA'],['AES-256','Encryption'],['24/7','Monitoring'],['GDPR','Compliant']].map(([val,label]) => (
              <div key={label} style={{ textAlign:'center', padding:'24px 16px', background:'var(--gray-50)', borderRadius:16, border:'1px solid var(--border-subtle)' }}>
                <div style={{ fontFamily:'var(--font-display)', fontWeight:800, fontSize:'1.75rem', color:'var(--blue-600)', letterSpacing:'-0.02em' }}>{val}</div>
                <div style={{ fontSize:13, color:'var(--text-muted)', marginTop:5, fontWeight:500 }}>{label}</div>
              </div>
            ))}
          </div>
          <style>{`@media(max-width:640px){.trust-grid{grid-template-columns:repeat(2,1fr)!important}}`}</style>
          <Link to="/us/signup/" className="btn btn-primary btn-lg">Start Free Trial</Link>
        </div>
      </section>
    </>
  )
}
