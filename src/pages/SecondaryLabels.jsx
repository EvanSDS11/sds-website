import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { ImageCard } from '../components/ImageCard'
import { SectionLabel } from '../components/PageShell'

const MOCK_RESULTS = [
  { name:'Acetone', supplier:'Sigma-Aldrich Inc.', signal:'Danger', rev:'2024-03-15', hazards:['🔥','💀','⚠️'], cas:'67-64-1' },
  { name:'FJC R134A Stop Leak', supplier:'FJC', signal:'Danger', rev:'2023-01-03', hazards:['💀','⚠️','🔥'], cas:'811-97-2' },
  { name:'AATREX Liquid 480', supplier:'Syngenta Canada Inc.', signal:'Warning', rev:'2022-10-15', hazards:['⚠️','🌿'], cas:'1912-24-9' },
  { name:'Ethanol 70%', supplier:'VWR Chemicals', signal:'Danger', rev:'2024-01-08', hazards:['🔥','⚠️'], cas:'64-17-5' },
  { name:'Isopropanol 99%', supplier:'Avantor', signal:'Danger', rev:'2023-11-22', hazards:['🔥','⚠️'], cas:'67-63-0' },
]

const HOW_CARDS = [
  { icon:'🔍', iconBg:'#fff',
    title:'Search for your product',
    desc:'Our database has 17M+ SDS in 29 languages. Search by product name, CAS#, supplier, UFI#, or EU No.',
    img:'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&h=340&fit=crop' },
  { icon:'🖨️', iconBg:'#fff',
    title:'Click the "Print Label" icon',
    desc:'The Secondary Container Label is generated 100% automatically from the SDS data. Zero typing needed.',
    img:'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=600&h=340&fit=crop' },
  { icon:'📐', iconBg:'#fef9c3',
    title:'Select the label size',
    desc:'Labels are generated as PDF files. Choose from all standard Avery, Brady, Dymo, and A-series sizes.',
    img:'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=340&fit=crop' },
]

const WHY_CARDS = [
  { icon:'✅', iconBg:'#d1fae5',
    title:'OSHA & GHS-Compliant',
    desc:'Meets all OSHA HCS 2012 and GHS requirements for secondary containers. All 6 required elements included automatically.',
    img:'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&h=340&fit=crop' },
  { icon:'⚡', iconBg:'#dbeafe',
    title:'Zero Typing Required',
    desc:'Pictograms, PPE icons, signal word, hazard statements and precautionary statements are extracted automatically from the SDS.',
    img:'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&h=340&fit=crop' },
  { icon:'🖨️', iconBg:'#fff',
    title:'All Standard Label Sizes',
    desc:'Supports Dymo, Avery (5163, 5164, 5165, 5262), Brady, and A4/A5/A6/A7 formats. Print-ready PDF every time.',
    img:'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=600&h=340&fit=crop' },
  { icon:'🆓', iconBg:'#d1fae5',
    title:'100% Free, No Account',
    desc:'Available to everyone at no cost. No signup required. Works for any chemical in the 17M+ SDS database.',
    img:'https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=340&fit=crop' },
]

const FAQS = [
  { q:'What is a secondary container label?',
    a:'A secondary container label is required when chemicals are transferred from their original manufacturer container to a smaller or different container. OSHA requires these labels to identify the chemical and its hazards under 29 CFR 1910.1200(f).' },
  { q:'What are the 6 required elements?',
    a:'OSHA secondary container labels must include: (1) Product identifier, (2) Hazard pictograms, (3) Signal word (Danger or Warning), (4) Hazard statements, (5) Precautionary statements, and (6) Name and contact information of the chemical manufacturer, importer, or responsible party.' },
  { q:'Are all secondary containers required to be labeled?',
    a:'Yes, with one exception: containers used and emptied within a single work shift by the employee who transferred the chemical, if the chemical is not left unattended. All other secondary containers must be fully labeled.' },
  { q:'What label sizes does the generator support?',
    a:'We support all standard formats: A4, A5, A6, A7, 4"×6" (1 per page), Avery 5163/5164/5165/5262, Brady B-7593, Dymo 30252/30256/30321, DuraLabel, and more. Labels export as print-ready PDFs.' },
  { q:'Is the tool compliant with Cal/OSHA and WHMIS?',
    a:'Yes. Our label generator meets OSHA HCS 2012, Cal/OSHA, and WHMIS 2015 requirements. Labels include all required GHS elements and are recognized by regulators across North America.' },
]

export default function SecondaryLabels() {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState([])
  const [searched, setSearched] = useState(false)
  const [openFaq, setOpenFaq] = useState(null)

  const handleSearch = () => {
    setSearched(true)
    const q = query.toLowerCase()
    setResults(q ? MOCK_RESULTS.filter(r => r.name.toLowerCase().includes(q) || r.supplier.toLowerCase().includes(q) || r.cas.includes(q)) : MOCK_RESULTS)
  }

  return (
    <>
      <Helmet>
        <title>Free GHS-Compliant Secondary Container Label Generator | US</title>
        <meta name="description" content="100% FREE — Search 17M+ SDS and generate OSHA/GHS-compliant Secondary Container Labels in seconds. No signup. All Avery, Brady, Dymo sizes." />
      </Helmet>

      {/* ── Hero ─────────────────────────────────────────────────── */}
      <div style={{ background:'linear-gradient(135deg,var(--navy-800) 0%,var(--navy-900) 100%)', padding:'80px var(--gutter) 64px' }}>
        <div style={{ maxWidth:780, margin:'0 auto', textAlign:'center' }}>
          <div style={{ display:'inline-flex', alignItems:'center', gap:8, background:'rgba(255,255,255,.1)', border:'1px solid rgba(255,255,255,.2)', borderRadius:'var(--radius-pill)', padding:'6px 18px', marginBottom:20, fontSize:12.5, fontWeight:700, letterSpacing:'0.08em', color:'rgba(255,255,255,.9)', textTransform:'uppercase' }}>
            100% Free · No Signup Required
          </div>
          <h1 style={{ fontFamily:'var(--font-display)', fontSize:'clamp(1.875rem,4vw,2.875rem)', fontWeight:800, color:'#fff', lineHeight:1.1, letterSpacing:'-0.025em', marginBottom:16 }}>
            Free GHS-Compliant Secondary Container Label Generator
          </h1>
          <p style={{ fontSize:17, color:'rgba(255,255,255,.75)', lineHeight:1.72, maxWidth:620, margin:'0 auto 32px' }}>
            Search our database of 17M+ Safety Data Sheets and click the Print icon to generate a GHS-compliant Secondary Container Label instantly. Fully automated — zero typing.
          </p>
          {/* Search bar */}
          <div style={{ maxWidth:660, margin:'0 auto', display:'flex', gap:0, background:'rgba(255,255,255,.12)', border:'1.5px solid rgba(255,255,255,.25)', borderRadius:'var(--radius-pill)', overflow:'hidden', backdropFilter:'blur(8px)' }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,.6)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink:0, marginLeft:20, alignSelf:'center' }}><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
            <input value={query} onChange={e=>setQuery(e.target.value)} onKeyDown={e=>e.key==='Enter'&&handleSearch()}
              placeholder="Search by Product, Supplier, CAS#, UFI#, EU No."
              style={{ flex:1, border:'none', outline:'none', fontSize:15, background:'transparent', color:'#fff', padding:'15px 14px' }} />
            <button onClick={handleSearch}
              style={{ background:'var(--blue-600)', border:'none', color:'#fff', padding:'0 28px', cursor:'pointer', fontSize:14.5, fontWeight:700, fontFamily:'var(--font-body)', transition:'background 0.15s', flexShrink:0 }}
              onMouseEnter={e=>e.currentTarget.style.background='var(--blue-700)'}
              onMouseLeave={e=>e.currentTarget.style.background='var(--blue-600)'}>
              Search
            </button>
          </div>
          {/* Filter pills */}
          <div style={{ display:'flex', gap:10, justifyContent:'center', marginTop:16, flexWrap:'wrap' }}>
            {['Language: English ▾','All Regions ▾'].map(f => (
              <span key={f} style={{ background:'rgba(255,255,255,.1)', border:'1px solid rgba(255,255,255,.2)', borderRadius:8, padding:'6px 14px', fontSize:13, color:'rgba(255,255,255,.78)', cursor:'pointer' }}>{f}</span>
            ))}
          </div>
        </div>
      </div>

      {/* ── Search results or How It Works ──────────────────────── */}
      {searched ? (
        <section style={{ background:'var(--gray-50)', padding:'56px var(--gutter)' }}>
          <div className="container">
            <div style={{ marginBottom:16, fontSize:14.5, color:'var(--text-muted)', fontWeight:500 }}>{results.length} result{results.length!==1?'s':''}{query?` for "${query}"`:''}</div>
            <div style={{ background:'#fff', borderRadius:16, border:'1px solid var(--border-subtle)', overflow:'hidden', boxShadow:'var(--shadow-card)' }}>
              <table style={{ width:'100%', borderCollapse:'collapse' }}>
                <thead>
                  <tr style={{ background:'var(--gray-50)' }}>
                    {['Product','Supplier','CAS#','Revision','Signal','Hazards','Actions'].map(h=>(
                      <th key={h} style={{ padding:'12px 16px', textAlign:'left', fontSize:12.5, fontWeight:700, color:'var(--text-muted)', letterSpacing:'0.05em', textTransform:'uppercase', borderBottom:'1px solid var(--border-subtle)' }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {results.map((r,i)=>(
                    <tr key={i} style={{ borderBottom:'1px solid var(--border-subtle)' }}>
                      <td style={{ padding:'14px 16px', fontWeight:600, color:'var(--navy-800)', fontSize:15 }}>{r.name}</td>
                      <td style={{ padding:'14px 16px', fontSize:13.5, color:'var(--text-muted)' }}>{r.supplier}</td>
                      <td style={{ padding:'14px 16px', fontSize:13, color:'var(--text-muted)', fontFamily:'monospace' }}>{r.cas}</td>
                      <td style={{ padding:'14px 16px', fontSize:13, color:'var(--text-muted)' }}>{r.rev}</td>
                      <td style={{ padding:'14px 16px' }}>
                        <span style={{ display:'inline-flex', alignItems:'center', gap:4, fontSize:12.5, fontWeight:700, borderRadius:'var(--radius-pill)', padding:'4px 10px', background:r.signal==='Danger'?'var(--danger-bg)':'var(--yellow-100)', color:r.signal==='Danger'?'var(--danger)':'var(--warning)' }}>{r.signal}</span>
                      </td>
                      <td style={{ padding:'14px 16px', fontSize:20, letterSpacing:3 }}>{r.hazards.join('')}</td>
                      <td style={{ padding:'14px 16px' }}>
                        <div style={{ display:'flex', gap:8 }}>
                          <button style={{ padding:'6px 12px', borderRadius:8, border:'1px solid var(--border-default)', background:'#fff', fontSize:13, fontWeight:600, cursor:'pointer', fontFamily:'var(--font-body)' }}>View SDS</button>
                          <button style={{ padding:'6px 14px', borderRadius:8, border:'none', background:'var(--blue-600)', color:'#fff', fontSize:13, fontWeight:700, cursor:'pointer', fontFamily:'var(--font-body)', display:'flex', alignItems:'center', gap:5 }}>🖨 Print Label</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {results.length===0 && <tr><td colSpan={7} style={{ padding:'48px', textAlign:'center', color:'var(--text-muted)', fontSize:16 }}>No results for "{query}" — try a different search term.</td></tr>}
                </tbody>
              </table>
            </div>
            <div style={{ marginTop:24, display:'flex', justifyContent:'center' }}>
              <button onClick={()=>{setSearched(false);setResults([])}} style={{ padding:'10px 24px', borderRadius:'var(--radius-pill)', border:'1.5px solid var(--border-default)', background:'#fff', fontWeight:600, fontSize:14, cursor:'pointer', fontFamily:'var(--font-body)' }}>← Back to tool</button>
            </div>
          </div>
        </section>
      ) : (
        <>
          {/* ── What is a Secondary Container Label ─────────────────── */}
          <section style={{ background:'#fff', padding:'80px var(--gutter)' }}>
            <div className="container">
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:56, alignItems:'center' }} className="info-row">
                <div>
                  <h2 style={{ fontFamily:'var(--font-display)', fontSize:'clamp(1.5rem,3vw,2.125rem)', fontWeight:800, color:'var(--navy-800)', marginBottom:16, lineHeight:1.2 }}>
                    All you need to know about Secondary Container Labels
                  </h2>
                  <p style={{ fontSize:16.5, color:'var(--text-muted)', lineHeight:1.78, marginBottom:16 }}>
                    When transferring chemicals from a primary container to a smaller one, secondary container labels are a must. Using GHS-compliant labels helps ensure clear communication about the contents, handling procedures, and safety precautions.
                  </p>
                  <p style={{ fontSize:16.5, color:'var(--text-muted)', lineHeight:1.78, marginBottom:24 }}>
                    This not only supports OSHA requirements under 29 CFR 1910.1200 but also promotes a safer work environment. With our tool, you can generate and print accurate secondary container labels instantly.
                  </p>
                  <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
                    {['Meets OSHA HCS 2012 and GHS requirements','All 6 required label elements populated automatically','Supports Avery, Brady, Dymo, and all standard sizes','QR code links directly to the Safety Data Sheet'].map(b=>(
                      <div key={b} style={{ display:'flex', gap:10, alignItems:'center' }}>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--blue-600)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink:0 }}><path d="M20 6 9 17l-5-5"/></svg>
                        <span style={{ fontSize:15, color:'var(--text-body)' }}>{b}</span>
                      </div>
                    ))}
                  </div>
                  <div style={{ marginTop:24, padding:'14px 18px', background:'var(--blue-50)', borderRadius:12, border:'1px solid var(--blue-200)', fontSize:13.5, color:'var(--blue-700)' }}>
                    💡 <strong>Each label includes a QR code</strong> that, when scanned, provides instant access to the Safety Data Sheet (SDS) for the chemical in the container.
                  </div>
                </div>
                {/* Label preview mockup */}
                <div style={{ borderRadius:20, overflow:'hidden', boxShadow:'var(--shadow-xl)', background:'var(--gray-50)', aspectRatio:'4/3', display:'flex', alignItems:'center', justifyContent:'center', padding:32 }}>
                  <img
                    src="https://sdsmanager.com/images/secondary-container-label/aatrex-secondary-container-label.png"
                    alt="Secondary container label example"
                    style={{ maxWidth:'100%', maxHeight:'100%', objectFit:'contain', borderRadius:12, boxShadow:'var(--shadow-md)' }}
                    onError={e=>{
                      e.target.style.display='none'
                      // Show a styled mockup label
                      e.target.parentElement.innerHTML=`
                        <div style="background:#fff;border:3px solid #1e40af;border-radius:12px;padding:20px;width:260px;font-family:Arial,sans-serif;">
                          <div style="font-size:11px;font-weight:700;color:#1e40af;margin-bottom:8px;letter-spacing:.05em">SECONDARY CONTAINER LABEL</div>
                          <div style="font-size:16px;font-weight:800;color:#0f172a;margin-bottom:8px">AATREX Liquid 480</div>
                          <div style="display:flex;gap:6px;margin-bottom:10px;">
                            <span style="font-size:24px">⚠️</span><span style="font-size:24px">☠️</span>
                          </div>
                          <div style="background:#fef2f2;border:1px solid #fecaca;padding:6px 10px;border-radius:6px;margin-bottom:8px">
                            <div style="font-size:13px;font-weight:800;color:#dc2626">⚠ WARNING</div>
                          </div>
                          <div style="font-size:10px;color:#374151;line-height:1.5;margin-bottom:10px">
                            H315: Causes skin irritation<br/>H400: Very toxic to aquatic life
                          </div>
                          <div style="display:flex;justify-content:space-between;align-items:center">
                            <div style="font-size:9px;color:#6b7280">Syngenta Canada Inc.</div>
                            <div style="width:48px;height:48px;background:repeating-linear-gradient(45deg,#000 0,#000 2px,transparent 0,transparent 4px);border-radius:4px;display:flex;align-items:center;justify-content:center;font-size:8px;color:#fff;font-weight:700;text-shadow:0 0 2px #000">QR</div>
                          </div>
                        </div>`
                    }}
                  />
                </div>
              </div>
              <style>{`@media(max-width:900px){.info-row{grid-template-columns:1fr!important}}`}</style>
            </div>
          </section>

          {/* ── How it works — 3 IMAGE cards ─────────────────────── */}
          <section style={{ background:'var(--gray-50)', padding:'80px var(--gutter)' }}>
            <div className="container">
              <SectionLabel>How It Works</SectionLabel>
              <h2 style={{ fontFamily:'var(--font-display)', fontSize:'clamp(1.75rem,3.5vw,2.25rem)', fontWeight:800, color:'var(--navy-800)', textAlign:'center', marginBottom:12 }}>How the Free GHS Label Maker Works</h2>
              <p style={{ textAlign:'center', fontSize:16, color:'var(--text-muted)', maxWidth:500, margin:'0 auto 48px', lineHeight:1.65 }}>Generate a compliant secondary container label in 3 steps — no account needed</p>
              <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:24 }} className="how-3">
                {HOW_CARDS.map((c,i) => (
                  <div key={c.title} style={{ position:'relative' }}>
                    {/* Step number */}
                    <div style={{ position:'absolute', top:-14, left:20, zIndex:2, width:28, height:28, borderRadius:999, background:'var(--blue-600)', display:'grid', placeItems:'center', color:'#fff', fontSize:13, fontWeight:800, boxShadow:'0 2px 8px rgba(39,86,197,.4)' }}>{i+1}</div>
                    <ImageCard {...c} />
                  </div>
                ))}
              </div>
            </div>
            <style>{`@media(max-width:900px){.how-3{grid-template-columns:1fr!important}}`}</style>
          </section>

          {/* ── Label size selector mockup ─────────────────────────── */}
          <section style={{ background:'#fff', padding:'80px var(--gutter)' }}>
            <div className="container">
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:56, alignItems:'center' }} className="size-row">
                <div>
                  <SectionLabel>Label Formats</SectionLabel>
                  <h3 style={{ fontFamily:'var(--font-display)', fontSize:'1.75rem', fontWeight:800, color:'var(--navy-800)', marginBottom:14, lineHeight:1.2 }}>Every standard label size</h3>
                  <p style={{ fontSize:16, color:'var(--text-muted)', lineHeight:1.72, marginBottom:20 }}>
                    Our label generator supports all standard Avery, Brady, Dymo, and European formats. Choose your size, download the PDF, and print on any standard printer.
                  </p>
                  <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:8 }}>
                    {['A4 (1 per page)','A5 (2 per page)','A6 (4 per page)','4"×6" – Avery 5164','2"×4" – Avery 5163','2"×2" – Avery 5265','Brady BM-3','Dymo 30252'].map(s=>(
                      <div key={s} style={{ padding:'8px 12px', borderRadius:8, border:'1px solid var(--border-subtle)', fontSize:13, color:'var(--text-body)', background:'var(--gray-25)', display:'flex', alignItems:'center', gap:6 }}>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--teal-600)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
                        {s}
                      </div>
                    ))}
                  </div>
                </div>
                {/* Print dialog mockup */}
                <div style={{ background:'var(--gray-50)', borderRadius:20, padding:24, border:'1px solid var(--border-subtle)', boxShadow:'var(--shadow-lg)' }}>
                  <div style={{ background:'var(--navy-800)', borderRadius:12, padding:'10px 16px', display:'flex', alignItems:'center', gap:8, marginBottom:16 }}>
                    <div style={{ display:'flex', gap:5 }}>{['#ef4444','#f59e0b','#22c55e'].map(c=><div key={c} style={{ width:10,height:10,borderRadius:999,background:c }}/>)}</div>
                    <span style={{ color:'rgba(255,255,255,.6)', fontSize:12 }}>Label Print Options</span>
                  </div>
                  <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
                    <div style={{ background:'#fff', borderRadius:10, padding:'12px 14px', border:'1px solid var(--border-subtle)' }}>
                      <div style={{ fontSize:11, fontWeight:700, color:'var(--text-muted)', letterSpacing:'.05em', marginBottom:5 }}>PRINT FORMAT</div>
                      <select style={{ width:'100%', padding:'7px 10px', borderRadius:8, border:'1px solid var(--border-default)', fontSize:14, fontFamily:'var(--font-body)' }}>
                        {['A4 (1 per page)','A5 (2 per page)','4×6" Avery 5164','2×4" Avery 5163','Dymo 30252'].map(s=><option key={s}>{s}</option>)}
                      </select>
                    </div>
                    <div style={{ background:'#fff', borderRadius:10, padding:'12px 14px', border:'1px solid var(--border-subtle)' }}>
                      <div style={{ fontSize:11, fontWeight:700, color:'var(--text-muted)', letterSpacing:'.05em', marginBottom:5 }}>HAZARD STATEMENTS</div>
                      <div style={{ display:'flex', gap:8 }}>
                        <div style={{ flex:1, padding:'7px 10px', borderRadius:8, border:'1px solid var(--blue-400)', background:'var(--blue-50)', fontSize:13, color:'var(--blue-700)', fontWeight:600 }}>Use standard description</div>
                        <button style={{ padding:'7px 14px', borderRadius:8, border:'none', background:'var(--blue-600)', color:'#fff', fontSize:13, fontWeight:700, cursor:'pointer', fontFamily:'var(--font-body)' }}>From PDF</button>
                      </div>
                    </div>
                    <button style={{ width:'100%', padding:'12px', borderRadius:10, border:'none', background:'var(--blue-600)', color:'#fff', fontSize:14.5, fontWeight:700, cursor:'pointer', fontFamily:'var(--font-body)' }}>🖨 Download PDF Label</button>
                  </div>
                </div>
              </div>
              <style>{`@media(max-width:900px){.size-row{grid-template-columns:1fr!important}}`}</style>
            </div>
          </section>

          {/* ── Why use our tool — 4 IMAGE cards ─────────────────── */}
          <section style={{ background:'var(--gray-50)', padding:'80px var(--gutter)' }}>
            <div className="container">
              <SectionLabel>Why Use Our Tool</SectionLabel>
              <h2 style={{ fontFamily:'var(--font-display)', fontSize:'2rem', fontWeight:800, color:'var(--navy-800)', textAlign:'center', marginBottom:48 }}>OSHA-compliant labels in seconds</h2>
              <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:20 }} className="why-4">
                {WHY_CARDS.map(c => <ImageCard key={c.title} {...c} />)}
              </div>
            </div>
            <style>{`@media(max-width:1024px){.why-4{grid-template-columns:repeat(2,1fr)!important}}@media(max-width:540px){.why-4{grid-template-columns:1fr!important}}`}</style>
          </section>
        </>
      )}

      {/* ── FAQ ─────────────────────────────────────────────────── */}
      <section style={{ background:'#fff', padding:'72px var(--gutter)' }}>
        <div className="container" style={{ maxWidth:780 }}>
          <SectionLabel>FAQ</SectionLabel>
          <h2 style={{ fontFamily:'var(--font-display)', fontSize:'1.75rem', fontWeight:800, color:'var(--navy-800)', textAlign:'center', marginBottom:36 }}>About Secondary Container Labels</h2>
          {FAQS.map((faq,i) => (
            <div key={i} style={{ borderBottom:'1px solid var(--border-subtle)' }}>
              <button onClick={()=>setOpenFaq(openFaq===i?null:i)}
                style={{ width:'100%', display:'flex', justifyContent:'space-between', alignItems:'center', padding:'18px 0', background:'none', border:'none', cursor:'pointer', textAlign:'left', gap:16 }}>
                <span style={{ fontFamily:'var(--font-body)', fontSize:15.5, fontWeight:600, color:'var(--navy-800)', lineHeight:1.4 }}>{faq.q}</span>
                <span style={{ fontSize:22, color:'var(--blue-600)', flexShrink:0, transition:'transform 0.2s', transform:openFaq===i?'rotate(45deg)':'none', lineHeight:1 }}>+</span>
              </button>
              {openFaq===i && <p style={{ fontSize:15.5, color:'var(--text-body)', lineHeight:1.78, paddingBottom:20, paddingRight:28 }}>{faq.a}</p>}
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{ background:'linear-gradient(135deg,var(--blue-600),var(--navy-800))', padding:'72px var(--gutter)', textAlign:'center' }}>
        <h2 style={{ fontFamily:'var(--font-display)', fontSize:'2rem', fontWeight:800, color:'#fff', marginBottom:12 }}>Need more than label generation?</h2>
        <p style={{ fontSize:17, color:'rgba(255,255,255,.82)', marginBottom:28, maxWidth:520, margin:'0 auto 28px', lineHeight:1.65 }}>SDS Manager's full platform includes SDS management, compliance dashboard, risk assessments, and more.</p>
        <div style={{ display:'flex', gap:14, justifyContent:'center', flexWrap:'wrap' }}>
          <Link to="/us/signup/" className="btn btn-white btn-lg">Start Free Trial</Link>
          <Link to="/us/features/" className="btn btn-outline-white btn-lg">See All Features</Link>
        </div>
      </section>
    </>
  )
}
