import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { CTASection } from '../components/UI'

const STORIES = [
  { slug: 'plastipak-transforms-safety-compliance-with-sds-manager', company: 'Plastipak', industry: 'Sustainable Packaging', title: 'Journey To Safety & Sustainability With SDS Manager', excerpt: 'Plastipak, a global leader in sustainable plastic packaging and recycling, chose SDS Manager to increase the efficiency and compliance of its safety and regulatory teams.', result: '40+ locations managed from one platform', color: '#2756C5', initials: 'PL' },
  { slug: 'geneva-nitrogen-takes-safety-to-new-heights-with-sds-manager', company: 'Geneva Nitrogen', industry: 'Chemical Manufacturing', title: 'Journey to Safety & Efficiency with SDS Manager', excerpt: "Geneva Nitrogen, a leading manufacturer of Anhydrous Ammonia, streamlines Safety Data Sheet management with SDS Manager across its worldwide sites.", result: 'QR codes deployed across entire facility', color: '#00B4A6', initials: 'GN' },
]

const ALL_TESTIMONIALS = [
  { name: 'Andrew Smigiel', role: 'HSE Manager', company: 'Plastipak', quote: 'SDS Manager has been a game-changer. It significantly improved our ability to manage and distribute SDS information efficiently.', color: '#2756C5' },
  { name: 'Michael Chappell', role: 'QEHS&S Manager', company: 'Geneva Nitrogen', quote: 'I love SDS Manager! The QR codes I was able to post around the facility to expedite finding SDSs is the greatest thing you have done for companies!', color: '#00B4A6' },
  { name: 'Henderson Watson', role: 'Safety Director', company: 'NHCS', quote: 'SDS Manager is working great! I like that I can download an SDS binder and upload it for clients to view.', color: '#F5A623' },
]

export default function CustomerStories() {
  return (
    <>
      <Helmet>
        <title>Customer Stories | SDS Manager | US</title>
        <meta name="description" content="Discover how safety teams around the world use SDS Manager to simplify compliance, protect workers, and save time." />
      </Helmet>

      <div className="page-hero">
        <span className="eyebrow-pill" style={{ marginBottom: 16, display: 'inline-flex' }}>Customer Stories</span>
        <h1 className="page-hero-title">Real results from real safety teams</h1>
        <p className="page-hero-desc">See how organizations around the world use SDS Manager to simplify compliance, protect their workers, and take back time.</p>
      </div>

      <section className="section">
        <div className="container">
          <div style={{ display: 'grid', gap: 24 }}>
            {STORIES.map(story => (
              <div key={story.slug} className="card" style={{ padding: 40, display: 'grid', gridTemplateColumns: 'auto 1fr auto', gap: 32, alignItems: 'center' }}>
                <div style={{ width: 72, height: 72, borderRadius: 16, background: story.color, color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 22, fontWeight: 800, flexShrink: 0 }}>{story.initials}</div>
                <div>
                  <div style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.06em', color: 'var(--gray-400)', marginBottom: 6 }}>{story.industry}</div>
                  <h2 style={{ fontSize: 20, fontWeight: 800, color: 'var(--navy-800)', marginBottom: 8, lineHeight: 1.3 }}>{story.company}: {story.title}</h2>
                  <p style={{ fontSize: 14, color: 'var(--text-muted)', lineHeight: 1.7, marginBottom: 12 }}>{story.excerpt}</p>
                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(0,180,166,.08)', border: '1px solid rgba(0,180,166,.18)', borderRadius: 8, padding: '5px 12px', fontSize: 13, color: 'var(--teal-600)', fontWeight: 600 }}>
                    ✓ {story.result}
                  </div>
                </div>
                <Link to={`/us/customer-stories/${story.slug}/`} className="btn btn-primary" style={{ flexShrink: 0 }}>Read Story →</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-gray">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <span className="eyebrow section-label">What Our Customers Say</span>
            <h2 className="section-title">Trusted by safety managers worldwide</h2>
          </div>
          <div className="grid-3">
            {ALL_TESTIMONIALS.map(t => (
              <div className="testimonial-card" key={t.name}>
                <div className="testimonial-stars">★★★★★</div>
                <p className="testimonial-quote">"{t.quote}"</p>
                <div className="testimonial-author">
                  <div className="testimonial-avatar" style={{ background: t.color }}>{t.name[0]}</div>
                  <div>
                    <div className="testimonial-name">{t.name}</div>
                    <div className="testimonial-role">{t.role}, {t.company}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection title="Ready to write your own success story?" desc="Join 10,000+ safety managers who trust SDS Manager. 30-day free trial — no credit card required." primary="Start Free Trial" secondary="Book a Demo" />
    </>
  )
}
