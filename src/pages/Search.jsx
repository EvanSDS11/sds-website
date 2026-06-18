import { ImageCard } from '../components/ImageCard'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { SearchBar, SectionHeader, FeatureCard, StatBar } from '../components/UI'

const MOCK_RESULTS = [
  { id: 1, name: 'Acetone', supplier: 'Sigma-Aldrich Inc.', cas: '67-64-1', rev: '2024-03-15', lang: 'EN', region: 'US', hazards: ['🔥', '💀', '⚠️'], signal: 'Danger' },
  { id: 2, name: 'Acetone (Lab Grade)', supplier: 'Fisher Scientific', cas: '67-64-1', rev: '2024-01-10', lang: 'EN', region: 'US', hazards: ['🔥', '⚠️'], signal: 'Danger' },
  { id: 3, name: 'Ethanol 96%', supplier: 'Merck KGaA', cas: '64-17-5', rev: '2023-11-20', lang: 'EN', region: 'US', hazards: ['🔥'], signal: 'Danger' },
  { id: 4, name: 'Acetyl Chloride', supplier: 'Thermo Fisher Scientific', cas: '75-36-5', rev: '2024-02-08', lang: 'EN', region: 'US', hazards: ['💀', '🧪', '⚠️', '🔥'], signal: 'Danger' },
  { id: 5, name: 'Isopropanol 70%', supplier: 'VWR Chemicals', cas: '67-63-0', rev: '2024-04-01', lang: 'EN', region: 'US', hazards: ['🔥', '⚠️'], signal: 'Danger' },
  { id: 6, name: 'Hydrochloric Acid 37%', supplier: 'Sigma-Aldrich', cas: '7647-01-0', rev: '2024-01-22', lang: 'EN', region: 'US', hazards: ['💀', '🧪', '⚠️'], signal: 'Danger' },
  { id: 7, name: 'Sodium Hydroxide', supplier: 'Merck', cas: '1310-73-2', rev: '2023-09-15', lang: 'EN', region: 'US', hazards: ['🧪', '⚠️'], signal: 'Danger' },
  { id: 8, name: 'Methanol', supplier: 'Fisher Scientific', cas: '67-56-1', rev: '2024-03-20', lang: 'EN', region: 'US', hazards: ['🔥', '💀', '⚠️'], signal: 'Danger' },
  { id: 9, name: 'Toluene', supplier: 'VWR Chemicals', cas: '108-88-3', rev: '2024-02-14', lang: 'EN', region: 'US', hazards: ['🔥', '⚠️', '🌿'], signal: 'Danger' },
  { id: 10, name: 'Hydrogen Peroxide 30%', supplier: 'Sigma-Aldrich', cas: '7722-84-1', rev: '2023-12-05', lang: 'EN', region: 'US', hazards: ['🔥', '🧪', '⚠️'], signal: 'Warning' },
]

const FILTERS = ['Language: English', 'Region: US', 'Database: Global', 'Min Revision: All']

export default function Search() {
  const [query, setQuery] = useState('')
  const [searched, setSearched] = useState(false)
  const [added, setAdded] = useState(new Set())

  const results = MOCK_RESULTS.filter(r =>
    !query ||
    r.name.toLowerCase().includes(query.toLowerCase()) ||
    r.supplier.toLowerCase().includes(query.toLowerCase()) ||
    r.cas.includes(query)
  )

  const handleSearch = () => setSearched(true)
  const handleAdd = (id) => setAdded(prev => new Set([...prev, id]))

  return (
    <>
      <Helmet>
        <title>SDS Database | 17 million+ | SDS Sheets Online | MSDS Search | US</title>
        <meta name="description" content="Subscribe to updates for new Safety Data Sheet versions at SDS Manager. Scan barcodes, search our database, download PDFs." />
      </Helmet>

      {/* Hero search */}
      <section className="hero-dark" style={{ padding: '108px 24px 72px', textAlign: 'center' }}>
        <div style={{ position: 'relative', zIndex: 1, maxWidth: 760, margin: '0 auto' }}>
          <div className="eyebrow-pill white" style={{ margin: '0 auto 20px', display: 'inline-flex' }}>18M+ Safety Data Sheets</div>
          <h1 className="hero-dark-title display" style={{ fontSize: 'clamp(32px,5vw,48px)', marginBottom: 16 }}>
            Safety Data Sheet (SDS) Search
          </h1>
          <p style={{ color: 'rgba(255,255,255,.72)', fontSize: 16, marginBottom: 28, lineHeight: 1.7 }}>
            Search from a database of 17M+ safety data sheets. Find your product, pick the right SDS, and it's added to your library instantly.
          </p>
          <div style={{ maxWidth: 680, margin: '0 auto 16px' }}>
            <SearchBar
              value={query}
              onChange={setQuery}
              onSearch={handleSearch}
              placeholder="Search by Product, Supplier, CAS#, UFI#, EU No."
            />
          </div>
          <div style={{ display: 'flex', gap: 8, justifyContent: 'center', flexWrap: 'wrap', marginTop: 12 }}>
            {FILTERS.map(f => (
              <span key={f} style={{ background: 'rgba(255,255,255,.1)', border: '1px solid rgba(255,255,255,.18)', borderRadius: 6, padding: '4px 12px', fontSize: 12, color: 'rgba(255,255,255,.75)', fontWeight: 500 }}>{f}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Results / landing */}
      <section className="section">
        <div className="container">
          {searched ? (
            <>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20, flexWrap: 'wrap', gap: 12 }}>
                <div style={{ fontSize: 14, color: 'var(--text-muted)' }}>
                  <strong style={{ color: 'var(--navy-800)' }}>{results.length}</strong> results{query ? ` for "${query}"` : ''}
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button className="btn btn-ghost btn-sm">🔍 Barcode Search</button>
                  <button className="btn btn-ghost btn-sm">📷 Scan Paper Binder</button>
                  <button className="btn btn-ghost btn-sm">📋 Import Product List</button>
                </div>
              </div>
              <div className="table-wrap">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Product Name</th>
                      <th>Supplier</th>
                      <th>CAS No.</th>
                      <th>Revision Date</th>
                      <th>Signal Word</th>
                      <th>Hazards</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {results.map(r => (
                      <tr key={r.id}>
                        <td>
                          <div style={{ fontWeight: 600, color: 'var(--navy-800)' }}>{r.name}</div>
                          <div style={{ fontSize: 12, color: 'var(--gray-400)' }}>{r.lang} · {r.region}</div>
                        </td>
                        <td style={{ fontSize: 13 }}>{r.supplier}</td>
                        <td><span className="tag tag-gray" style={{ fontFamily: 'monospace' }}>{r.cas}</span></td>
                        <td style={{ fontSize: 13 }}>{r.rev}</td>
                        <td><span className={`tag ${r.signal === 'Danger' ? 'tag-red' : 'tag-orange'}`}>{r.signal}</span></td>
                        <td style={{ fontSize: 18, letterSpacing: 4 }}>{r.hazards.join('')}</td>
                        <td>
                          <div style={{ display: 'flex', gap: 6 }}>
                            <button className="btn btn-ghost btn-sm">View PDF</button>
                            {added.has(r.id) ? (
                              <button className="btn btn-sm" style={{ background: 'var(--gray-50)', color: 'var(--teal-600)', border: '1px solid var(--teal-600)', borderRadius: 8 }}>✓ Added</button>
                            ) : (
                              <button className="btn btn-primary btn-sm" onClick={() => handleAdd(r.id)}>+ Add to Library</button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                    {results.length === 0 && (
                      <tr>
                        <td colSpan={7} style={{ textAlign: 'center', padding: '40px', color: 'var(--gray-400)' }}>
                          No results found for "{query}". Try a different product name or CAS number.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
              <div style={{ marginTop: 24, padding: 20, background: 'var(--gray-50)', borderRadius: 12, display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
                <div style={{ fontSize: 14, color: 'var(--gray-600)', flex: 1 }}>
                  <strong>Can't find your SDS?</strong> Upload your own PDF files, import a product list CSV, or request sourcing from our team.
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button className="btn btn-outline btn-sm">Upload SDS Files</button>
                  <Link to="/us/signup/" className="btn btn-primary btn-sm">Start Free Trial</Link>
                </div>
              </div>
            </>
          ) : (
            <>
              {/* Landing state */}
              <SectionHeader eyebrow="Take Control of Chemical Safety" title="All-in-One SDS Management Platform" desc="With instant access to 17M+ safety data sheets, build a digital SDS library, stay up to date automatically, and give your team easy access." />
              <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:20, marginTop:48 }}>
                {[
                  { icon: '🏗️', iconBg:'#dbeafe', img:'https://images.unsplash.com/photo-1553413077-190dd305871c?w=600&h=340&fit=crop', title: 'Build Your SDS Library', desc: 'Import yourself or let our team help. We source and set up your entire library for free.' },
                  { icon: '📳', iconBg:'#d1fae5', img:'https://images.unsplash.com/photo-1579389083395-4507e98b5e67?w=600&h=340&fit=crop', title: 'QR Code Posters', desc: 'One-click access to safety information. Post QR codes around your facility for instant employee access.' },
                  { icon: '📊', iconBg:'#fef3c7', img:'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&h=340&fit=crop', title: 'Barcode Scanning', desc: 'Scan product barcodes to instantly access the matching SDS — no typing required.' },
                  { icon: '🔔', iconBg:'#ede9fe', img:'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=600&h=340&fit=crop', title: 'Automatic SDS Updates', desc: 'Get alerted whenever new revisions of your SDSs become available from suppliers.' },
                ].map(f => <ImageCard key={f.title} {...f} />)}
              </div>
              <div style={{ textAlign: 'center', marginTop: 40 }}>
                <p style={{ fontSize: 14, color: 'var(--text-muted)', marginBottom: 16 }}>Ready to manage your SDSs properly?</p>
                <Link to="/us/signup/" className="btn btn-primary btn-lg">Start Free Trial — 30 Days</Link>
              </div>
            </>
          )}
        </div>
      </section>

      <StatBar stats={[['17M+','SDS in Database'],['29','Languages Available'],['18M+','Records Updated Daily'],['100%','Automated Library Build']]} />
    </>
  )
}
