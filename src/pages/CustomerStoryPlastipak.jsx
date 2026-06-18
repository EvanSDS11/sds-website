import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { CTASection } from '../components/UI'

export default function CustomerStoryPlastipak() {
  return (
    <>
      <Helmet>
        <title>Plastipak Transforms Safety Compliance with SDS Manager | US</title>
        <meta name="description" content="Plastipak, a global leader in sustainable plastic packaging and recycling, chose SDS Manager as the ideal solution for safety and regulatory compliance." />
      </Helmet>

      <div style={{ background: 'linear-gradient(135deg, var(--navy-800)0%, #1A2F5A 100%)', padding: '108px 24px 64px', color: 'white' }}>
        <div className="container" style={{ maxWidth: 820 }}>
          <Link to="/us/customer-stories/" style={{ color: 'rgba(255,255,255,.55)', fontSize: 14, display: 'inline-flex', alignItems: 'center', gap: 6, marginBottom: 28, fontWeight: 600 }}>← Customer Stories</Link>
          <div style={{ display: 'flex', gap: 8, marginBottom: 20 }}>
            <span style={{ background: 'rgba(255,255,255,.12)', border: '1px solid rgba(255,255,255,.2)', borderRadius: 6, padding: '4px 12px', fontSize: 12, fontWeight: 600, color: 'rgba(255,255,255,.8)' }}>Sustainable Packaging</span>
            <span style={{ background: 'rgba(255,255,255,.12)', border: '1px solid rgba(255,255,255,.2)', borderRadius: 6, padding: '4px 12px', fontSize: 12, fontWeight: 600, color: 'rgba(255,255,255,.8)' }}>Manufacturing</span>
          </div>
          <h1 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 'clamp(28px,4vw,44px)', fontWeight: 800, lineHeight: 1.15, marginBottom: 20 }}>Journey To Safety &amp; Sustainability With SDS Manager</h1>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 20, marginTop: 32 }}>
            {[['40+','Locations managed'],['1,200+','SDSs centralized'],['100%','Employee mobile access']].map(([num, label]) => (
              <div key={label} style={{ background: 'rgba(255,255,255,.07)', border: '1px solid rgba(255,255,255,.12)', borderRadius: 12, padding: 20, textAlign: 'center' }}>
                <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 28, fontWeight: 800, color: 'white' }}>{num}</div>
                <div style={{ fontSize: 13, color: 'rgba(255,255,255,.55)', marginTop: 4 }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <section className="section">
        <div className="container" style={{ maxWidth: 820 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: 48, alignItems: 'start' }}>
            <article>
              <h2 style={{ fontSize: 22, fontWeight: 800, color: 'var(--navy-800)', marginBottom: 16 }}>What did Plastipak achieve with SDS Manager?</h2>
              <p style={{ color: 'var(--gray-600)', lineHeight: 1.85, marginBottom: 20, fontSize: 16 }}>Plastipak, a global leader in sustainable plastic packaging and recycling, has chosen SDS Manager as the ideal solution to increase the efficiency and compliance of its safety and regulatory teams.</p>
              <p style={{ color: 'var(--gray-600)', lineHeight: 1.85, marginBottom: 20 }}>Before SDS Manager, Plastipak's safety teams were managing SDSs across dozens of facilities using a combination of paper binders and shared network drives. Keeping those libraries current and ensuring every worker had access to the right SDS at the right time was a constant challenge — especially across multiple countries and regulatory jurisdictions.</p>

              <h3 style={{ fontSize: 18, fontWeight: 700, color: 'var(--navy-800)', margin: '28px 0 12px' }}>The Challenge</h3>
              <p style={{ color: 'var(--gray-600)', lineHeight: 1.85, marginBottom: 20 }}>With operations spanning more than 40 sites globally, Plastipak needed a centralized platform that could handle the complexity of multilingual SDS management, automatic regulatory updates, and instant employee access — without burdening site-level administrators.</p>

              <h3 style={{ fontSize: 18, fontWeight: 700, color: 'var(--navy-800)', margin: '28px 0 12px' }}>The Solution</h3>
              <p style={{ color: 'var(--gray-600)', lineHeight: 1.85, marginBottom: 20 }}>SDS Manager's team migrated Plastipak's entire SDS library — over 1,200 documents — in less than two weeks. The platform automatically organized SDSs by location, linked them to the correct products, and set up employee access via QR codes at each site. Within a month, every Plastipak facility had mobile SDS access up and running.</p>
              <p style={{ color: 'var(--gray-600)', lineHeight: 1.85, marginBottom: 20 }}>The compliance dashboard gave Plastipak's safety leadership team visibility across all sites for the first time — showing which locations had outdated SDSs, which chemicals appeared on restricted substance lists, and which documents had passed AI quality validation.</p>

              <h3 style={{ fontSize: 18, fontWeight: 700, color: 'var(--navy-800)', margin: '28px 0 12px' }}>The Results</h3>
              <div style={{ background: 'var(--gray-50)', borderRadius: 14, padding: 24, marginBottom: 28 }}>
                {['40+ global sites managed from a single dashboard','1,200+ SDSs migrated and centralized in under two weeks','Employee QR access deployed to every facility','Automatic regulatory update monitoring across all SDSs','100% reduction in manual SDS distribution effort'].map(item => (
                  <div key={item} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', padding: '8px 0', fontSize: 14, color: 'var(--text-body)', borderBottom: '1px solid var(--gray-100)' }}>
                    <span style={{ color: 'var(--teal-600)', fontWeight: 700, flexShrink: 0 }}>✓</span> {item}
                  </div>
                ))}
              </div>

              <div style={{ background: 'rgba(39,86,197,.04)', border: '1px solid rgba(39,86,197,.12)', borderRadius: 14, padding: 28 }}>
                <div style={{ fontSize: 18, fontStyle: 'italic', color: 'var(--text-body)', lineHeight: 1.75, marginBottom: 16 }}>"SDS Manager has been a game-changer. It significantly improved our ability to manage and distribute SDS information efficiently. The platform's powerful search functionality made it easy for employees to access what they need, when they need it."</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{ width: 44, height: 44, borderRadius: '50%', background: '#2756C5', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 16 }}>A</div>
                  <div>
                    <div style={{ fontWeight: 700, color: 'var(--navy-800)' }}>Andrew Smigiel</div>
                    <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>HSE Manager, Plastipak</div>
                  </div>
                </div>
              </div>
            </article>

            {/* Sidebar */}
            <div style={{ position: 'sticky', top: 88 }}>
              <div className="card" style={{ marginBottom: 16 }}>
                <h4 style={{ fontSize: 14, fontWeight: 700, color: 'var(--gray-400)', textTransform: 'uppercase', letterSpacing: '.06em', marginBottom: 14 }}>About Plastipak</h4>
                {[['Industry','Sustainable Packaging'],['Size','10,000+ employees'],['Locations','40+ global sites'],['HQ','Plymouth, Michigan']].map(([k, v]) => (
                  <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid var(--gray-50)', fontSize: 13 }}>
                    <span style={{ color: 'var(--text-muted)' }}>{k}</span>
                    <span style={{ fontWeight: 600, color: 'var(--navy-800)' }}>{v}</span>
                  </div>
                ))}
              </div>
              <Link to="/us/signup/" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', display: 'flex', marginBottom: 10 }}>Start Free Trial</Link>
              <Link to="/us/contact-us/" className="btn btn-outline" style={{ width: '100%', justifyContent: 'center', display: 'flex' }}>Book a Demo</Link>
            </div>
          </div>
        </div>
      </section>

      <CTASection title="Ready to get started?" desc="Join Plastipak and 10,000+ other safety teams who trust SDS Manager to keep their libraries compliant and their workers safe." primary="Start Free Trial" secondary="Read More Customer Stories" secondaryTo="/us/customer-stories/" />
    </>
  )
}
