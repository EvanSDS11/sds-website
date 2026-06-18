import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { SearchBar, StatBar } from '../components/UI'

const MOCK_RESULTS = [
  { id:1,  name:'Acetone',               supplier:'Sigma-Aldrich Inc.',        cas:'67-64-1',    rev:'2024-03-15', lang:'EN', region:'US', signal:'Danger' },
  { id:2,  name:'Acetone (Lab Grade)',    supplier:'Fisher Scientific',         cas:'67-64-1',    rev:'2024-01-10', lang:'EN', region:'US', signal:'Danger' },
  { id:3,  name:'Ethanol 96%',           supplier:'Merck KGaA',                cas:'64-17-5',    rev:'2023-11-20', lang:'EN', region:'US', signal:'Danger' },
  { id:4,  name:'Acetyl Chloride',       supplier:'Thermo Fisher Scientific',  cas:'75-36-5',    rev:'2024-02-08', lang:'EN', region:'US', signal:'Danger' },
  { id:5,  name:'Isopropanol 70%',       supplier:'VWR Chemicals',             cas:'67-63-0',    rev:'2024-04-01', lang:'EN', region:'US', signal:'Danger' },
  { id:6,  name:'Hydrochloric Acid 37%', supplier:'Sigma-Aldrich',             cas:'7647-01-0',  rev:'2024-01-22', lang:'EN', region:'US', signal:'Danger' },
  { id:7,  name:'Sodium Hydroxide',      supplier:'Merck',                     cas:'1310-73-2',  rev:'2023-09-15', lang:'EN', region:'US', signal:'Danger' },
  { id:8,  name:'Methanol',              supplier:'Fisher Scientific',         cas:'67-56-1',    rev:'2024-03-20', lang:'EN', region:'US', signal:'Danger' },
  { id:9,  name:'Toluene',               supplier:'VWR Chemicals',             cas:'108-88-3',   rev:'2024-02-14', lang:'EN', region:'US', signal:'Danger' },
  { id:10, name:'Hydrogen Peroxide 30%', supplier:'Sigma-Aldrich',             cas:'7722-84-1',  rev:'2023-12-05', lang:'EN', region:'US', signal:'Warning'},
]

const FEATURES = [
  {
    title:'Build Your SDS Library',
    desc:'Import your existing SDS files, search our 18M+ database by product name or CAS number, or let our team build your entire library for free within 5–7 business days.',
    bullets:['Upload PDF or Excel product lists','Sourced & verified by our team','Live within 5–7 business days'],
    icon:<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--blue-600)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>,
    img:'https://images.unsplash.com/photo-1553413077-190dd305871c?w=700&h=420&fit=crop&q=80',
    color:'var(--blue-50)',
    accent:'var(--blue-600)',
  },
  {
    title:'QR Code Poster Access',
    desc:'Print unique QR code posters for each location. Employees scan the code to instantly view all SDSs for that site — no login needed, works on any smartphone.',
    bullets:['No employee account required','Works offline with mobile app','Per-location QR posters'],
    icon:<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--teal-600)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><path d="M14 14h.01M14 17h.01M17 14h.01M17 17h3v3h-3v-3z"/></svg>,
    img:'https://images.unsplash.com/photo-1579389083395-4507e98b5e67?w=700&h=420&fit=crop&q=80',
    color:'var(--teal-50)',
    accent:'var(--teal-600)',
  },
  {
    title:'Barcode Product Scanning',
    desc:'Workers scan any product barcode with their phone camera. SDS Manager instantly retrieves and displays the correct Safety Data Sheet — even offline.',
    bullets:['Any smartphone camera','Instant SDS retrieval','Full offline support'],
    icon:<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--yellow-600)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="6" x2="3" y2="18"/><line x1="7" y1="6" x2="7" y2="18"/><line x1="11" y1="6" x2="11" y2="18"/><line x1="15" y1="6" x2="15" y2="18"/><line x1="19" y1="6" x2="19" y2="18"/><line x1="1" y1="6" x2="1" y2="18"/><line x1="21" y1="6" x2="21" y2="18"/></svg>,
    img:'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=700&h=420&fit=crop&q=80',
    color:'var(--yellow-100)',
    accent:'var(--yellow-600)',
  },
  {
    title:'Automatic SDS Updates',
    desc:'We monitor supplier websites and automatically alert you when new SDS revisions are available — so your library is always current and compliant.',
    bullets:['Supplier revision monitoring','Automated compliance alerts','GHS Rev 7 & OSHA HazCom 2025'],
    icon:<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--blue-600)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/></svg>,
    img:'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=700&h=420&fit=crop&q=80',
    color:'var(--blue-50)',
    accent:'var(--blue-600)',
  },
]

const CHECK = <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5"/></svg>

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
        <meta name="description" content="Search 17M+ Safety Data Sheets by product name, manufacturer, CAS number, or ingredient. Free SDS search tool by SDS Manager." />
      </Helmet>

      {/* ── Hero ────────────────────────────────────────────────────── */}
      <section style={{ width:'100%', background:'linear-gradient(160deg,var(--navy-900) 0%,var(--navy-700) 100%)', padding:'96px 0 72px', textAlign:'center' }}>
        <div style={{ maxWidth:'var(--container-max)', margin:'0 auto', padding:'0 var(--gutter)' }}>
          <span style={{ display:'inline-flex', alignItems:'center', gap:6, background:'rgba(255,255,255,.1)', border:'1px solid rgba(255,255,255,.18)', borderRadius:'var(--radius-pill)', padding:'5px 14px', fontSize:12.5, fontWeight:700, color:'rgba(255,255,255,.85)', letterSpacing:'.06em', textTransform:'uppercase', marginBottom:20 }}>
            18M+ Safety Data Sheets
          </span>
          <h1 style={{ fontFamily:'var(--font-display)', fontSize:'clamp(2rem,4.5vw,3.25rem)', fontWeight:800, color:'#fff', letterSpacing:'-0.025em', lineHeight:1.1, marginBottom:18 }}>
            Safety Data Sheet (SDS) Search
          </h1>
          <p style={{ fontSize:'clamp(15px,1.5vw,17px)', color:'rgba(255,255,255,.72)', lineHeight:1.7, maxWidth:620, margin:'0 auto 36px' }}>
            Search across 17 million+ indexed SDS documents by product name, manufacturer, CAS number, UFI number, or ingredient.
          </p>
          <div style={{ maxWidth:700, margin:'0 auto 20px' }}>
            <SearchBar value={query} onChange={setQuery} onSearch={handleSearch} placeholder="Search by Product, Supplier, CAS#, UFI#, EU No." />
          </div>
          {/* Filter pills */}
          <div style={{ display:'flex', gap:8, justifyContent:'center', flexWrap:'wrap' }}>
            {['Language: English','Region: US','Database: Global','Min Revision: All'].map(f=>(
              <span key={f} style={{ background:'rgba(255,255,255,.08)', border:'1px solid rgba(255,255,255,.15)', borderRadius:6, padding:'4px 12px', fontSize:12, color:'rgba(255,255,255,.7)', fontWeight:500 }}>{f}</span>
            ))}
          </div>
          {/* Trust row */}
          <div style={{ display:'flex', gap:28, justifyContent:'center', flexWrap:'wrap', marginTop:32 }}>
            {['OSHA HazCom Compliant','GHS Rev 7 Aligned','17M+ Indexed Documents','39+ Languages'].map(t=>(
              <span key={t} style={{ display:'inline-flex', alignItems:'center', gap:6, fontSize:13, color:'rgba(255,255,255,.6)' }}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="var(--teal-400)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
                {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── Results / Landing ───────────────────────────────────────── */}
      <section style={{ width:'100%', background:'var(--gray-50)', padding:'0 0 80px' }}>
        <div style={{ maxWidth:'var(--container-max)', margin:'0 auto', padding:'0 var(--gutter)' }}>
          {searched ? (
            <div style={{ paddingTop:48 }}>
              <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:20, flexWrap:'wrap', gap:12 }}>
                <div style={{ fontSize:14, color:'var(--text-muted)' }}>
                  <strong style={{ color:'var(--navy-800)' }}>{results.length}</strong> results{query?` for "${query}"`:''}
                </div>
                <div style={{ display:'flex', gap:8 }}>
                  {[
                    [<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="6" x2="3" y2="18"/><line x1="7" y1="6" x2="7" y2="18"/><line x1="11" y1="6" x2="11" y2="18"/><line x1="15" y1="6" x2="15" y2="18"/><line x1="19" y1="6" x2="19" y2="18"/></svg>,'Barcode Search'],
                    [<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>,'Scan Paper Binder'],
                    [<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>,'Import Product List'],
                  ].map(([icon,label])=>(
                    <button key={label} className="btn btn-ghost btn-sm" style={{ display:'flex', alignItems:'center', gap:5 }}>{icon}{label}</button>
                  ))}
                </div>
              </div>
              <div className="table-wrap" style={{ background:'#fff' }}>
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Product Name</th>
                      <th>Supplier</th>
                      <th>CAS No.</th>
                      <th>Revision Date</th>
                      <th>Signal Word</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {results.map(r=>(
                      <tr key={r.id}>
                        <td>
                          <div style={{ fontWeight:600, color:'var(--navy-800)' }}>{r.name}</div>
                          <div style={{ fontSize:12, color:'var(--gray-400)' }}>{r.lang} · {r.region}</div>
                        </td>
                        <td style={{ fontSize:13 }}>{r.supplier}</td>
                        <td><span style={{ fontFamily:'var(--font-mono)', fontSize:12.5, background:'var(--gray-100)', color:'var(--gray-600)', borderRadius:4, padding:'2px 7px' }}>{r.cas}</span></td>
                        <td style={{ fontSize:13 }}>{r.rev}</td>
                        <td><span style={{ display:'inline-flex', alignItems:'center', borderRadius:6, padding:'2px 9px', fontSize:12, fontWeight:600, background:r.signal==='Danger'?'#fbe9e8':'#fef3df', color:r.signal==='Danger'?'var(--danger)':'var(--warning)' }}>{r.signal}</span></td>
                        <td>
                          <div style={{ display:'flex', gap:6 }}>
                            <button className="btn btn-ghost btn-sm">View PDF</button>
                            {added.has(r.id)
                              ? <button className="btn btn-sm" style={{ background:'var(--teal-50)', color:'var(--teal-700)', border:'1px solid var(--teal-300)', borderRadius:8, display:'flex', alignItems:'center', gap:4 }}>{CHECK} Added</button>
                              : <button className="btn btn-primary btn-sm" onClick={()=>handleAdd(r.id)}>+ Add to Library</button>
                            }
                          </div>
                        </td>
                      </tr>
                    ))}
                    {results.length===0 && (
                      <tr><td colSpan={6} style={{ textAlign:'center', padding:40, color:'var(--gray-400)' }}>No results for "{query}". Try a different product name or CAS number.</td></tr>
                    )}
                  </tbody>
                </table>
              </div>
              <div style={{ marginTop:24, padding:'20px 24px', background:'#fff', borderRadius:12, border:'1px solid var(--border-subtle)', display:'flex', gap:12, alignItems:'center', flexWrap:'wrap' }}>
                <div style={{ fontSize:14, color:'var(--gray-600)', flex:1 }}>
                  <strong>Can't find your SDS?</strong> Upload PDF files, import a product list CSV, or request sourcing from our team.
                </div>
                <div style={{ display:'flex', gap:8 }}>
                  <button className="btn btn-outline btn-sm">Upload SDS Files</button>
                  <Link to="/us/signup/" className="btn btn-primary btn-sm">Start Free Trial</Link>
                </div>
              </div>
            </div>
          ) : (
            /* ── Landing state ────────────────────────────────────── */
            <>
              {/* Stats strip */}
              <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:0, background:'#fff', borderRadius:'var(--radius-xl)', boxShadow:'var(--shadow-md)', border:'1px solid var(--border-subtle)', marginTop:-32, position:'relative', zIndex:2, overflow:'hidden' }}>
                {[['17M+','SDS documents indexed'],['39+','Languages supported'],['18M+','Records updated daily'],['100%','Automated library build']].map(([n,l],i)=>(
                  <div key={l} style={{ padding:'28px 24px', borderLeft:i>0?'1px solid var(--border-subtle)':'none', textAlign:'center' }}>
                    <div style={{ fontFamily:'var(--font-display)', fontSize:'clamp(1.6rem,2.5vw,2.25rem)', fontWeight:800, color:'var(--navy-800)', letterSpacing:'-0.02em', lineHeight:1 }}>{n}</div>
                    <div style={{ fontSize:13, color:'var(--text-muted)', marginTop:6, fontWeight:500 }}>{l}</div>
                  </div>
                ))}
              </div>

              {/* Platform intro */}
              <div style={{ textAlign:'center', paddingTop:72, paddingBottom:16, maxWidth:660, margin:'0 auto' }}>
                <p style={{ fontSize:12, fontWeight:800, letterSpacing:'.1em', color:'var(--blue-600)', textTransform:'uppercase', marginBottom:12 }}>Take Control of Chemical Safety</p>
                <h2 style={{ fontFamily:'var(--font-display)', fontSize:'clamp(1.75rem,3.5vw,2.5rem)', fontWeight:800, color:'var(--navy-800)', letterSpacing:'-0.025em', lineHeight:1.15, marginBottom:16 }}>All-in-One SDS Management Platform</h2>
                <p style={{ fontSize:16, color:'var(--text-muted)', lineHeight:1.7 }}>With instant access to 17M+ safety data sheets, build a digital SDS library, stay up to date automatically, and give your team easy access in 39+ languages.</p>
              </div>

              {/* 2×2 feature grid */}
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:24, marginTop:48 }} className="search-feat-grid">
                {FEATURES.map(f=>(
                  <div key={f.title} style={{ background:'#fff', borderRadius:'var(--radius-xl)', overflow:'hidden', border:'1px solid var(--border-subtle)', boxShadow:'var(--shadow-sm)', display:'flex', flexDirection:'column' }}>
                    <div style={{ height:220, overflow:'hidden', position:'relative' }}>
                      <img src={f.img} alt={f.title} style={{ width:'100%', height:'100%', objectFit:'cover', display:'block' }} onError={e=>{e.target.style.display='none'}} />
                      <div style={{ position:'absolute', inset:0, background:'linear-gradient(to bottom, rgba(0,0,0,0) 40%, rgba(15,31,61,.55) 100%)' }}/>
                    </div>
                    <div style={{ padding:'24px 28px 28px', flex:1, display:'flex', flexDirection:'column', gap:12 }}>
                      <div style={{ width:48, height:48, borderRadius:12, background:f.color, display:'grid', placeItems:'center' }}>{f.icon}</div>
                      <h3 style={{ fontFamily:'var(--font-display)', fontSize:18, fontWeight:800, color:'var(--navy-800)', lineHeight:1.3 }}>{f.title}</h3>
                      <p style={{ fontSize:14.5, color:'var(--text-muted)', lineHeight:1.65 }}>{f.desc}</p>
                      <ul style={{ listStyle:'none', display:'flex', flexDirection:'column', gap:8, marginTop:4 }}>
                        {f.bullets.map(b=>(
                          <li key={b} style={{ display:'flex', alignItems:'center', gap:8, fontSize:13.5, color:'var(--text-body)', fontWeight:500 }}>
                            <span style={{ color:f.accent, flexShrink:0 }}>{CHECK}</span>{b}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>

              {/* CTA row */}
              <div style={{ textAlign:'center', marginTop:48, paddingBottom:16 }}>
                <p style={{ fontSize:14, color:'var(--text-muted)', marginBottom:18 }}>Ready to manage your SDSs properly?</p>
                <div style={{ display:'flex', gap:14, justifyContent:'center', flexWrap:'wrap' }}>
                  <Link to="/us/signup/" className="btn btn-primary btn-lg">Start Free Trial — 30 Days</Link>
                  <a href="https://inventory.sdsmanager.com" target="_blank" rel="noreferrer" className="btn btn-secondary btn-lg">Sign In to Library</a>
                </div>
              </div>

              {/* How it works strip */}
              <div style={{ background:'linear-gradient(135deg,var(--navy-800),var(--navy-900))', borderRadius:'var(--radius-2xl)', padding:'48px 52px', marginTop:48, display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:32, alignItems:'start' }} className="search-how-grid">
                {[
                  {n:'01',title:'Search our database',desc:'Find your product by name, CAS number, manufacturer, or ingredient from 17M+ documents.'},
                  {n:'02',title:'Add to your library',desc:'One click adds the SDS to your account. We keep it updated automatically when revisions are released.'},
                  {n:'03',title:'Share with your team',desc:'Generate QR codes, share via app, or embed in your intranet. Employees always get the latest version.'},
                ].map(s=>(
                  <div key={s.n} style={{ display:'flex', gap:16, alignItems:'flex-start' }}>
                    <div style={{ fontFamily:'var(--font-display)', fontSize:36, fontWeight:800, color:'rgba(255,255,255,.12)', lineHeight:1, flexShrink:0 }}>{s.n}</div>
                    <div>
                      <div style={{ fontFamily:'var(--font-display)', fontSize:16, fontWeight:700, color:'#fff', marginBottom:8 }}>{s.title}</div>
                      <div style={{ fontSize:13.5, color:'rgba(255,255,255,.65)', lineHeight:1.6 }}>{s.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      <style>{`
        @media(max-width:900px){.search-feat-grid{grid-template-columns:1fr!important}.search-how-grid{grid-template-columns:1fr!important}}
      `}</style>
    </>
  )
}
