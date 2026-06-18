import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { CTASection } from '../components/UI'

export default function CustomerStoryGeneva() {
  return (
    <>
      <Helmet>
        <title>Customer Story: Geneva Nitrogen Takes Safety to New Heights with SDS Manager | US</title>
        <meta name="description" content="Explore how Geneva Nitrogen, a leading manufacturer of Anhydrous Ammonia, streamlines Safety Data Sheet management with SDS Manager across its worldwide sites." />
      </Helmet>

      <div style={{ background: 'linear-gradient(135deg, #005F5A 0%, #008A80 100%)', padding: '108px 24px 64px', color: 'white' }}>
        <div className="container" style={{ maxWidth: 820 }}>
          <Link to="/us/customer-stories/" style={{ color: 'rgba(255,255,255,.55)', fontSize: 14, display: 'inline-flex', alignItems: 'center', gap: 6, marginBottom: 28, fontWeight: 600 }}>← Customer Stories</Link>
          <div style={{ display: 'flex', gap: 8, marginBottom: 20 }}>
            <span style={{ background: 'rgba(255,255,255,.12)', border: '1px solid rgba(255,255,255,.2)', borderRadius: 6, padding: '4px 12px', fontSize: 12, fontWeight: 600, color: 'rgba(255,255,255,.8)' }}>Chemical Manufacturing</span>
          </div>
          <h1 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 'clamp(28px,4vw,44px)', fontWeight: 800, lineHeight: 1.15, marginBottom: 20 }}>Journey to Safety &amp; Efficiency with SDS Manager</h1>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 20, marginTop: 32 }}>
            {[['Multi-site','facility coverage'],['QR codes','across all areas'],['Offline','mobile access']].map(([num, label]) => (
              <div key={label} style={{ background: 'rgba(255,255,255,.07)', border: '1px solid rgba(255,255,255,.12)', borderRadius: 12, padding: 20, textAlign: 'center' }}>
                <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 22, fontWeight: 800, color: 'white' }}>{num}</div>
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
              <h2 style={{ fontSize: 22, fontWeight: 800, color: 'var(--navy-800)', marginBottom: 16 }}>What did Geneva Nitrogen achieve with SDS Manager?</h2>
              <p style={{ color: 'var(--gray-600)', lineHeight: 1.85, marginBottom: 20, fontSize: 16 }}>Geneva Nitrogen, a leading manufacturer of Anhydrous Ammonia, streamlines Safety Data Sheet management with SDS Manager across its worldwide sites. As a chemical manufacturer working with hazardous substances, Geneva Nitrogen needed a system that could keep up with their rigorous safety requirements.</p>

              <h3 style={{ fontSize: 18, fontWeight: 700, color: 'var(--navy-800)', margin: '28px 0 12px' }}>The Challenge</h3>
              <p style={{ color: 'var(--gray-600)', lineHeight: 1.85, marginBottom: 20 }}>Managing SDSs for Anhydrous Ammonia and related chemicals across multiple sites required constant vigilance. The previous system relied on printed SDS binders that were frequently out of date, and workers in the facility couldn't always locate the right SDS quickly in an emergency situation.</p>

              <h3 style={{ fontSize: 18, fontWeight: 700, color: 'var(--navy-800)', margin: '28px 0 12px' }}>The Solution</h3>
              <p style={{ color: 'var(--gray-600)', lineHeight: 1.85, marginBottom: 20 }}>After implementing SDS Manager, Geneva Nitrogen deployed QR code posters throughout every area of their facility. Workers can now scan any poster and get instant access to the complete SDS for every chemical in that area — in seconds, on any smartphone.</p>
              <p style={{ color: 'var(--gray-600)', lineHeight: 1.85, marginBottom: 28 }}>The automatic SDS update system means Geneva Nitrogen no longer has to manually track when suppliers issue new revisions. The compliance dashboard alerts the safety team immediately when updates are available, and the new version can be distributed to all locations with one click.</p>

              <div style={{ background: 'rgba(0,180,166,.04)', border: '1px solid rgba(0,180,166,.15)', borderRadius: 14, padding: 28 }}>
                <div style={{ fontSize: 18, fontStyle: 'italic', color: 'var(--text-body)', lineHeight: 1.75, marginBottom: 16 }}>"I love SDS Manager! The QR codes that I was able to post around the facility to expedite finding SDSs is the greatest thing you have done for companies! I would absolutely recommend SDS Manager to other companies! It is so easy to use, and it really is a no-brainer if you manage SDSs for your company!"</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{ width: 44, height: 44, borderRadius: '50%', background: '#00B4A6', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 16 }}>M</div>
                  <div>
                    <div style={{ fontWeight: 700, color: 'var(--navy-800)' }}>Michael Chappell</div>
                    <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>QEHS&S Manager, Geneva Nitrogen</div>
                  </div>
                </div>
              </div>
            </article>

            <div style={{ position: 'sticky', top: 88 }}>
              <div className="card" style={{ marginBottom: 16 }}>
                <h4 style={{ fontSize: 14, fontWeight: 700, color: 'var(--gray-400)', textTransform: 'uppercase', letterSpacing: '.06em', marginBottom: 14 }}>About Geneva Nitrogen</h4>
                {[['Industry','Chemical Manufacturing'],['Product','Anhydrous Ammonia'],['Operations','Worldwide sites'],['Focus','QEHS compliance']].map(([k, v]) => (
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

      <CTASection title="Ready to get started?" desc="Join Geneva Nitrogen and 10,000+ other safety teams who trust SDS Manager." primary="Start Free Trial" secondary="Read More Customer Stories" secondaryTo="/us/customer-stories/" />
    </>
  )
}
