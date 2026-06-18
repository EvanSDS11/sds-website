import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { ImageCard } from '../components/ImageCard'
import { SectionLabel } from '../components/PageShell'

const MOCK_RESULTS = [
  { name:'Acetylene (dissolved)', supplier:'Airgas Inc.', signal:'Danger', un:'UN1001', hazClass:'2.1', rev:'2024-01-15', hazards:['🔥','💥'] },
  { name:'Acetone', supplier:'Sigma-Aldrich Inc.', signal:'Danger', un:'UN1090', hazClass:'3', rev:'2024-03-15', hazards:['🔥','⚠️'] },
  { name:'Hydrochloric Acid', supplier:'VWR Chemicals', signal:'Danger', un:'UN1789', hazClass:'8', rev:'2023-11-20', hazards:['💀','⚠️'] },
  { name:'Ethanol 70%', supplier:'VWR Chemicals', signal:'Danger', un:'UN1170', hazClass:'3', rev:'2024-01-08', hazards:['🔥','⚠️'] },
  { name:'Ammonium Nitrate', supplier:'Yara International', signal:'Danger', un:'UN1942', hazClass:'5.1', rev:'2023-09-01', hazards:['💥','🔥'] },
]

const HOW_CARDS = [
  { icon:'🔍', iconBg:'#fff',
    title:'Search for your product',
    desc:'Our database has 17M+ SDS in 29 languages. All transport data is sourced from Section 14 of the SDS — UN number, hazard class, and packing group.',
    img:'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&h=340&fit=crop' },
  { icon:'🖨️', iconBg:'#fff',
    title:'Click the "Print Label" icon',
    desc:'The GHS-compliant transport label is generated fully automatically. UN number, hazard class, and proper shipping name are extracted from the SDS.',
    img:'https://images.unsplash.com/photo-1607863680198-23d4b2565df0?w=600&h=340&fit=crop' },
  { icon:'📦', iconBg:'#fef9c3',
    title:'Select size and customize',
    desc:'Choose your label size (A4 down to 26×27mm). Add your company logo for branded, professional transport labels.',
    img:'https://images.unsplash.com/photo-1553413077-190dd305871c?w=600&h=340&fit=crop' },
]

const WHY_CARDS = [
  { icon:'🚛', iconBg:'#dbeafe',
    title:'DOT & GHS Compliant',
    desc:'Made to support US hazardous material shipping label rules under 49 CFR (HMR). Recognized by carriers, inspectors, and regulatory authorities.',
    img:'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&h=340&fit=crop' },
  { icon:'⚡', iconBg:'#d1fae5',
    title:'Zero Typing Required',
    desc:'Automatically extracts UN number, hazard class, packing group, and proper shipping name from SDS Section 14.',
    img:'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&h=340&fit=crop' },
  { icon:'✈️', iconBg:'#fef3c7',
    title:'Air, Highway & Rail',
    desc:'Labels for all transport modes. Correct hazard class labels generated for highway (DOT), air (IATA), and rail transport.',
    img:'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=600&h=340&fit=crop' },
  { icon:'🆓', iconBg:'#d1fae5',
    title:'Free Without Signup',
    desc:'Generate GHS-compliant transport label PDFs without creating an account. Add your company logo for branded labels.',
    img:'https://images.unsplash.com/photo-1531973576160-7125cd663d86?w=600&h=340&fit=crop' },
]

const FAQS = [
  { q:'What is a transport label?',
    a:"A transport label (hazmat shipping label) is required on packages containing hazardous materials. It communicates the hazard class, UN number, and proper shipping name to carriers, inspectors, and emergency responders. Required under DOT 49 CFR and IATA regulations." },
  { q:'What information does the label include?',
    a:'Our transport labels include: UN number, proper shipping name, hazard class/division symbol, packing group (I, II, or III), required GHS hazard pictograms, net quantity, and emergency contact information — all extracted automatically from SDS Section 14.' },
  { q:'Does the tool support air, highway, and rail?',
    a:'Yes. Our transport label generator creates DOT-compliant labels for all modes of transport — highway (DOT 49 CFR), air (IATA DGR), and rail — based on Section 14 of the SDS. Select the transport mode when generating your label.' },
  { q:'What label sizes does the generator support?',
    a:'We support: A4 (1 per page), A5, A6, 4"×4" DOT placard, 4"×6", 26×27mm, and all standard Avery/Brady formats. Labels export as print-ready PDFs at the correct size and resolution.' },
  { q:'Does this replace shipping papers?',
    a:'No. Transport labels and shipping papers (bills of lading, air waybills, dangerous goods declarations) are both required for hazmat shipments. Our tool generates the physical labels — you still need to complete the required shipping documentation.' },
]

export default function TransportLabels() {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState([])
  const [searched, setSearched] = useState(false)
  const [openFaq, setOpenFaq] = useState(null)

  const handleSearch = () => {
    setSearched(true)
    const q = query.toLowerCase()
    setResults(q ? MOCK_RESULTS.filter(r => r.name.toLowerCase().includes(q) || r.supplier.toLowerCase().includes(q) || r.un.toLowerCase().includes(q)) : MOCK_RESULTS)
  }

  return (
    <>
      <Helmet>
        <title>Free GHS-Compliant Transport Label Generator | DOT HazMat Labels | US</title>
        <meta name="description" content="Generate fully GHS and DOT-compliant transport labels for hazardous materials. Search 17M+ SDS or upload your own. Create printable PDF shipping labels instantly. Free." />
      </Helmet>

      {/* ── Hero ─────────────────────────────────────────────────── */}
      <div style={{ background:'linear-gradient(135deg,#0a1529 0%,var(--navy-800) 100%)', padding:'80px var(--gutter) 64px' }}>
        <div style={{ maxWidth:780, margin:'0 auto', textAlign:'center' }}>
          <div style={{ display:'inline-flex', alignItems:'center', gap:8, background:'rgba(255,255,255,.1)', border:'1px solid rgba(255,255,255,.2)', borderRadius:'var(--radius-pill)', padding:'6px 18px', marginBottom:20, fontSize:12.5, fontWeight:700, letterSpacing:'0.08em', color:'rgba(255,255,255,.9)', textTransform:'uppercase' }}>
            100% Free · DOT & GHS Compliant
          </div>
          <h1 style={{ fontFamily:'var(--font-display)', fontSize:'clamp(1.875rem,4vw,2.875rem)', fontWeight:800, color:'#fff', lineHeight:1.1, letterSpacing:'-0.025em', marginBottom:16 }}>
            Free GHS-Compliant Transport Label Generator
          </h1>
          <p style={{ fontSize:17, color:'rgba(255,255,255,.75)', lineHeight:1.72, maxWidth:620, margin:'0 auto 8px' }}>
            Browse our database of 17M+ Safety Data Sheets and click the Print icon to generate a GHS-compliant hazardous material transport label in seconds.
          </p>
          <p style={{ fontSize:14, color:'rgba(255,255,255,.5)', marginBottom:32 }}>
            Fully aligned with U.S. Department of Transportation (DOT) 49 CFR package marking & labeling rules.
          </p>
          {/* Search bar */}
          <div style={{ maxWidth:660, margin:'0 auto', display:'flex', gap:0, background:'rgba(255,255,255,.12)', border:'1.5px solid rgba(255,255,255,.25)', borderRadius:'var(--radius-pill)', overflow:'hidden', backdropFilter:'blur(8px)' }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,.6)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink:0, marginLeft:20, alignSelf:'center' }}><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
            <input value={query} onChange={e=>setQuery(e.target.value)} onKeyDown={e=>e.key==='Enter'&&handleSearch()}
              placeholder="Search by Product, Supplier, CAS#, UN Number…"
              style={{ flex:1, border:'none', outline:'none', fontSize:15, background:'transparent', color:'#fff', padding:'15px 14px' }} />
            <button onClick={handleSearch}
              style={{ background:'var(--blue-600)', border:'none', color:'#fff', padding:'0 28px', cursor:'pointer', fontSize:14.5, fontWeight:700, fontFamily:'var(--font-body)', transition:'background 0.15s', flexShrink:0 }}
              onMouseEnter={e=>e.currentTarget.style.background='var(--blue-700)'}
              onMouseLeave={e=>e.currentTarget.style.background='var(--blue-600)'}>
              Search
            </button>
          </div>
          <div style={{ display:'flex', gap:10, justifyContent:'center', marginTop:16, flexWrap:'wrap' }}>
            {['Language: English ▾','All Regions ▾'].map(f=>(
              <span key={f} style={{ background:'rgba(255,255,255,.1)', border:'1px solid rgba(255,255,255,.2)', borderRadius:8, padding:'6px 14px', fontSize:13, color:'rgba(255,255,255,.78)', cursor:'pointer' }}>{f}</span>
            ))}
          </div>
        </div>
      </div>

      {/* ── Results or content ───────────────────────────────────── */}
      {searched ? (
        <section style={{ background:'var(--gray-50)', padding:'56px var(--gutter)' }}>
          <div className="container">
            <div style={{ marginBottom:16, fontSize:14.5, color:'var(--text-muted)', fontWeight:500 }}>{results.length} result{results.length!==1?'s':''}{query?` for "${query}"`:''}</div>
            <div style={{ background:'#fff', borderRadius:16, border:'1px solid var(--border-subtle)', overflow:'hidden', boxShadow:'var(--shadow-card)' }}>
              <table style={{ width:'100%', borderCollapse:'collapse' }}>
                <thead>
                  <tr style={{ background:'var(--gray-50)' }}>
                    {['Product','Supplier','UN#','Hazard Class','Signal','Hazards','Actions'].map(h=>(
                      <th key={h} style={{ padding:'12px 16px', textAlign:'left', fontSize:12.5, fontWeight:700, color:'var(--text-muted)', letterSpacing:'0.05em', textTransform:'uppercase', borderBottom:'1px solid var(--border-subtle)' }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {results.map((r,i)=>(
                    <tr key={i} style={{ borderBottom:'1px solid var(--border-subtle)' }}>
                      <td style={{ padding:'14px 16px', fontWeight:600, color:'var(--navy-800)', fontSize:15 }}>{r.name}</td>
                      <td style={{ padding:'14px 16px', fontSize:13.5, color:'var(--text-muted)' }}>{r.supplier}</td>
                      <td style={{ padding:'14px 16px', fontSize:13, color:'var(--navy-800)', fontWeight:700 }}>{r.un}</td>
                      <td style={{ padding:'14px 16px' }}>
                        <span style={{ display:'inline-flex', alignItems:'center', gap:4, fontSize:12.5, fontWeight:700, borderRadius:'var(--radius-pill)', padding:'4px 10px', background:'var(--blue-100)', color:'var(--blue-700)' }}>Class {r.hazClass}</span>
                      </td>
                      <td style={{ padding:'14px 16px' }}>
                        <span style={{ display:'inline-flex', alignItems:'center', gap:4, fontSize:12.5, fontWeight:700, borderRadius:'var(--radius-pill)', padding:'4px 10px', background:'var(--danger-bg)', color:'var(--danger)' }}>{r.signal}</span>
                      </td>
                      <td style={{ padding:'14px 16px', fontSize:20, letterSpacing:3 }}>{r.hazards.join('')}</td>
                      <td style={{ padding:'14px 16px' }}>
                        <div style={{ display:'flex', gap:8 }}>
                          <button style={{ padding:'6px 12px', borderRadius:8, border:'1px solid var(--border-default)', background:'#fff', fontSize:13, fontWeight:600, cursor:'pointer', fontFamily:'var(--font-body)' }}>View SDS</button>
                          <button style={{ padding:'6px 14px', borderRadius:8, border:'none', background:'var(--blue-600)', color:'#fff', fontSize:13, fontWeight:700, cursor:'pointer', fontFamily:'var(--font-body)', display:'flex', alignItems:'center', gap:5 }}>🚚 Print Label</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {results.length===0 && <tr><td colSpan={7} style={{ padding:'48px', textAlign:'center', color:'var(--text-muted)', fontSize:16 }}>No results for "{query}" — try product name or UN number.</td></tr>}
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
          {/* ── What are transport labels ────────────────────────── */}
          <section style={{ background:'#fff', padding:'80px var(--gutter)' }}>
            <div className="container">
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:56, alignItems:'center' }} className="info-row">
                <div style={{ borderRadius:20, overflow:'hidden', boxShadow:'var(--shadow-xl)', aspectRatio:'4/3', background:'var(--gray-50)' }}>
                  <img
                    src="https://images.unsplash.com/photo-1578328819058-b69f3a3b0f6b?w=680&h=520&fit=crop"
                    alt="Transport label on shipping package"
                    style={{ width:'100%', height:'100%', objectFit:'cover', display:'block' }}
                    onError={e=>{
                      e.target.style.display='none'
                      // Show label mockup
                      e.target.parentElement.innerHTML=`
                        <div style="padding:28px;display:flex;align-items:center;justify-content:center;height:100%">
                          <div style="background:#fff;border:3px solid #dc2626;border-radius:12px;padding:20px;width:220px;text-align:center;font-family:Arial,sans-serif;">
                            <div style="font-size:48px;margin-bottom:8px">🔴</div>
                            <div style="font-size:24px;font-weight:900;color:#dc2626;margin-bottom:4px">DANGER</div>
                            <div style="font-size:16px;font-weight:800;color:#0f172a;margin-bottom:8px">Acetylene</div>
                            <div style="font-size:12px;color:#374151;margin-bottom:8px">UN1001 · Class 2.1</div>
                            <div style="background:#dc2626;color:#fff;font-size:14px;font-weight:800;padding:6px;border-radius:6px">FLAMMABLE GAS</div>
                          </div>
                        </div>`
                    }}
                  />
                </div>
                <div>
                  <h2 style={{ fontFamily:'var(--font-display)', fontSize:'clamp(1.5rem,3vw,2.125rem)', fontWeight:800, color:'var(--navy-800)', marginBottom:16, lineHeight:1.2 }}>
                    All you need to know about transport labels
                  </h2>
                  <p style={{ fontSize:16.5, color:'var(--text-muted)', lineHeight:1.78, marginBottom:16 }}>
                    When shipping hazardous materials, transport labels are a must. Using US DOT and GHS-compliant transport labels ensures clear communication about the contents, handling requirements, and any special precautions during transit.
                  </p>
                  <p style={{ fontSize:16.5, color:'var(--text-muted)', lineHeight:1.78, marginBottom:24 }}>
                    This not only supports 49 CFR (HMR) acceptance by carriers and inspectors, but also promotes a safer supply chain — from your warehouse to delivery. With our free tool, generate accurate hazardous material shipping labels instantly.
                  </p>
                  <div style={{ display:'flex', flexDirection:'column', gap:10, marginBottom:24 }}>
                    {['All transport data sourced from SDS Section 14','UN number, hazard class, and packing group auto-extracted','Supports DOT (highway), IATA (air), and rail transport','Company logo support for branded professional labels'].map(b=>(
                      <div key={b} style={{ display:'flex', gap:10, alignItems:'center' }}>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--blue-600)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink:0 }}><path d="M20 6 9 17l-5-5"/></svg>
                        <span style={{ fontSize:15, color:'var(--text-body)' }}>{b}</span>
                      </div>
                    ))}
                  </div>
                  <p style={{ fontSize:13.5, color:'var(--blue-600)', fontWeight:600, cursor:'pointer' }}>Click the image to see an example of a 4"×6" label →</p>
                </div>
              </div>
              <style>{`@media(max-width:900px){.info-row{grid-template-columns:1fr!important}}`}</style>
            </div>
          </section>

          {/* ── How it works — 3 IMAGE cards ─────────────────────── */}
          <section style={{ background:'var(--gray-50)', padding:'80px var(--gutter)' }}>
            <div className="container">
              <SectionLabel>How It Works</SectionLabel>
              <h2 style={{ fontFamily:'var(--font-display)', fontSize:'clamp(1.75rem,3.5vw,2.25rem)', fontWeight:800, color:'var(--navy-800)', textAlign:'center', marginBottom:12 }}>How the Free GHS Compliant Transport Label Maker Works</h2>
              <p style={{ textAlign:'center', fontSize:16, color:'var(--text-muted)', maxWidth:520, margin:'0 auto 48px', lineHeight:1.65 }}>Generate a DOT-compliant transport label in 3 simple steps</p>
              <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:24 }} className="how-3">
                {HOW_CARDS.map((c,i) => (
                  <div key={c.title} style={{ position:'relative' }}>
                    <div style={{ position:'absolute', top:-14, left:20, zIndex:2, width:28, height:28, borderRadius:999, background:'var(--blue-600)', display:'grid', placeItems:'center', color:'#fff', fontSize:13, fontWeight:800, boxShadow:'0 2px 8px rgba(39,86,197,.4)' }}>{i+1}</div>
                    <ImageCard {...c} />
                  </div>
                ))}
              </div>

              {/* Step-by-step with mockup UI — matching Image 4 */}
              <div style={{ display:'flex', flexDirection:'column', gap:48, marginTop:72 }}>
                {[
                  { num:1, text:'To print a transport label, find the Safety Data Sheet for the product you need by searching our library.',
                    mockup: (
                      <div style={{ background:'#fff', borderRadius:16, padding:20, border:'1px solid var(--border-subtle)', boxShadow:'var(--shadow-md)', maxWidth:420 }}>
                        <div style={{ display:'flex', gap:8, marginBottom:14 }}>
                          <div style={{ flex:1, display:'flex', alignItems:'center', gap:8, background:'var(--gray-50)', borderRadius:10, padding:'8px 14px', border:'1px solid var(--border-subtle)' }}>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--gray-400)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
                            <span style={{ fontSize:13, color:'var(--gray-400)' }}>Search by Product, Supplier, CAS#, UFI#, EU No.</span>
                          </div>
                        </div>
                        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:10, marginBottom:14 }}>
                          <div style={{ background:'var(--gray-50)', borderRadius:8, padding:'8px 12px', border:'1px solid var(--border-subtle)', display:'flex', alignItems:'center', justifyContent:'space-between' }}>
                            <span style={{ fontSize:13 }}>English</span><span>▾</span>
                          </div>
                          <div style={{ background:'var(--gray-50)', borderRadius:8, padding:'8px 12px', border:'1px solid var(--border-subtle)', display:'flex', alignItems:'center', justifyContent:'space-between' }}>
                            <span style={{ fontSize:13 }}>All Regions</span><span>▾</span>
                          </div>
                        </div>
                        <button style={{ width:'100%', padding:'10px', borderRadius:10, border:'none', background:'var(--blue-600)', color:'#fff', fontSize:14, fontWeight:700, cursor:'pointer', fontFamily:'var(--font-body)' }}>Search</button>
                      </div>
                    )
                  },
                  { num:2, text:'Alternatively, you can upload your own SDS files. The upload field is shown after you have started a search.',
                    mockup: (
                      <div style={{ background:'#fff', borderRadius:16, padding:24, border:'2px dashed var(--border-default)', boxShadow:'var(--shadow-sm)', maxWidth:420, textAlign:'center' }}>
                        <div style={{ fontSize:32, marginBottom:10 }}>📂</div>
                        <p style={{ fontSize:15, fontWeight:600, color:'var(--navy-800)', marginBottom:4 }}>Drop your PDF, ZIP or RAR files here or</p>
                        <button style={{ padding:'10px 24px', borderRadius:10, border:'none', background:'var(--blue-600)', color:'#fff', fontSize:14, fontWeight:700, cursor:'pointer', fontFamily:'var(--font-body)', marginTop:8 }}>Browse File</button>
                        <p style={{ fontSize:12, color:'var(--text-muted)', marginTop:10 }}>Up to 20 files, max 5 MB each</p>
                      </div>
                    )
                  },
                ].map(step => (
                  <div key={step.num} style={{ display:'grid', gridTemplateColumns:'40px 1fr 1fr', gap:24, alignItems:'center' }} className="step-row">
                    <div style={{ width:40, height:40, borderRadius:999, background:'var(--blue-600)', display:'grid', placeItems:'center', color:'#fff', fontSize:16, fontWeight:800, flexShrink:0 }}>{step.num}</div>
                    <p style={{ fontSize:16, color:'var(--text-body)', lineHeight:1.7, margin:0 }}>{step.text}</p>
                    <div style={{ display:'flex', justifyContent:'flex-end' }}>{step.mockup}</div>
                  </div>
                ))}
                <style>{`@media(max-width:900px){.step-row{grid-template-columns:40px 1fr!important}.step-row>div:last-child{display:none}}`}</style>
              </div>
            </div>
            <style>{`@media(max-width:900px){.how-3{grid-template-columns:1fr!important}}`}</style>
          </section>

          {/* ── Why use — 4 IMAGE cards ───────────────────────────── */}
          <section style={{ background:'#fff', padding:'80px var(--gutter)' }}>
            <div className="container">
              <SectionLabel>Features</SectionLabel>
              <h2 style={{ fontFamily:'var(--font-display)', fontSize:'2rem', fontWeight:800, color:'var(--navy-800)', textAlign:'center', marginBottom:48 }}>Why use our Transport Label Generator</h2>
              <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:20 }} className="why-4">
                {WHY_CARDS.map(c => <ImageCard key={c.title} {...c} />)}
              </div>
            </div>
            <style>{`@media(max-width:1024px){.why-4{grid-template-columns:repeat(2,1fr)!important}}@media(max-width:540px){.why-4{grid-template-columns:1fr!important}}`}</style>
          </section>
        </>
      )}

      {/* ── FAQ ─────────────────────────────────────────────────── */}
      <section style={{ background:'var(--gray-50)', padding:'72px var(--gutter)' }}>
        <div className="container" style={{ maxWidth:780 }}>
          <SectionLabel>FAQ</SectionLabel>
          <h2 style={{ fontFamily:'var(--font-display)', fontSize:'1.75rem', fontWeight:800, color:'var(--navy-800)', textAlign:'center', marginBottom:36 }}>About Transport Labels</h2>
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
      <section style={{ background:'linear-gradient(135deg,#0a1529,var(--navy-800))', padding:'72px var(--gutter)', textAlign:'center' }}>
        <h2 style={{ fontFamily:'var(--font-display)', fontSize:'2rem', fontWeight:800, color:'#fff', marginBottom:12 }}>Stay Safe. Stay Compliant.</h2>
        <p style={{ fontSize:17, color:'rgba(255,255,255,.82)', marginBottom:28, maxWidth:520, margin:'0 auto 28px', lineHeight:1.65 }}>Every shipment is a responsibility. Use SDS Manager's free DOT and GHS-compliant transport label generator.</p>
        <div style={{ display:'flex', gap:14, justifyContent:'center', flexWrap:'wrap' }}>
          <Link to="/us/signup/" className="btn btn-white btn-lg">Start Free Trial</Link>
          <Link to="/us/features/" className="btn btn-outline-white btn-lg">See All Features</Link>
        </div>
      </section>
    </>
  )
}
