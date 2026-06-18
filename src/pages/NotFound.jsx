import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'

export default function NotFound() {
  return (
    <>
      <Helmet><title>Page Not Found | SDS Manager</title></Helmet>
      <div style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '80px 24px', textAlign: 'center' }}>
        <div>
          <div style={{ fontSize: 72, marginBottom: 16 }}>🔍</div>
          <h1 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 36, fontWeight: 800, color: 'var(--navy-800)', marginBottom: 12 }}>Page not found</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: 16, marginBottom: 32, maxWidth: 420, margin: '0 auto 32px', lineHeight: 1.7 }}>
            The page you're looking for doesn't exist or has been moved. Let's get you back on track.
          </p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/us/" className="btn btn-primary btn-lg">Go to Homepage</Link>
            <Link to="/us/search/" className="btn btn-outline btn-lg">Search SDS Database</Link>
          </div>
          <div style={{ marginTop: 48, display: 'flex', gap: 20, justifyContent: 'center', flexWrap: 'wrap' }}>
            {[['SDS Management', '/us/'],['Features', '/us/features/'],['Pricing', '/us/pricing/'],['Contact Us', '/us/contact-us/']].map(([l, to]) => (
              <Link key={l} to={to} style={{ color: 'var(--blue-600)', fontSize: 14, fontWeight: 600 }}>{l}</Link>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}
