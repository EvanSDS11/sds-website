import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { CustomerLogoCarousel } from '../components/CustomerLogos'
import { SectionLabel, PageCTA, PageFAQ, RelatedModules } from '../components/PageShell'
import { ImageCard } from '../components/ImageCard'

/* ── Image-rich feature card ────────────────────────────────────── */
function FeatureImgCard({ icon, bg, iconBg, title, desc, img }) {
  return (
    <div style={{ background:'#fff', borderRadius:20, overflow:'hidden', border:'1px solid var(--border-subtle)', boxShadow:'var(--shadow-card)', transition:'all var(--dur-base)', display:'flex', flexDirection:'column' }}
      onMouseEnter={e=>{e.currentTarget.style.transform='translateY(-4px)';e.currentTarget.style.boxShadow='var(--shadow-lg)'}}
      onMouseLeave={e=>{e.currentTarget.style.transform='none';e.currentTarget.style.boxShadow='var(--shadow-card)'}}>
      {/* Image header */}
      <div style={{ height:160, background:bg||'linear-gradient(135deg,#eff6ff,#dbeafe)', display:'flex', alignItems:'center', justifyContent:'center', position:'relative', overflow:'hidden' }}>
        {img ? (
          <img src={img} alt={title} style={{ width:'100%', height:'100%', objectFit:'cover' }} loading="lazy" onError={e=>{e.target.style.display='none'}} />
        ) : (
          <div style={{ width:72, height:72, borderRadius:18, background:iconBg||'rgba(255,255,255,.9)', display:'grid', placeItems:'center', fontSize:32, boxShadow:'0 4px 20px rgba(0,0,0,.1)' }}>{icon}</div>
        )}
        {!img && <div style={{ position:'absolute', inset:0, background:`linear-gradient(135deg,${bg||'#eff6ff'},transparent)`, opacity:.6 }}/>}
      </div>
      {/* Content */}
      <div style={{ padding:'20px 22px 24px' }}>
        {!img && <div style={{ width:40,height:40,borderRadius:12,background:iconBg||'var(--blue-100)',display:'grid',placeItems:'center',fontSize:20,marginBottom:14 }}>{icon}</div>}
        <h3 style={{ fontFamily:'var(--font-display)', fontSize:16.5, fontWeight:700, color:'var(--navy-800)', marginBottom:8, lineHeight:1.35 }}>{title}</h3>
        <p style={{ fontSize:14, color:'var(--text-muted)', lineHeight:1.65, margin:0 }}>{desc}</p>
      </div>
    </div>
  )
}

/* ── Stat strip ─────────────────────────────────────────────────── */
function StatStrip({ stats }) {
  return (
    <div style={{ background:'#fff', borderTop:'1px solid var(--border-subtle)', borderBottom:'1px solid var(--border-subtle)' }}>
      <div style={{ maxWidth:'var(--container-max)', margin:'0 auto', padding:'0 var(--gutter)', display:'grid', gridTemplateColumns:`repeat(${stats.length},1fr)` }} className="stat-strip">
        {stats.map(([val,label],i)=>(
          <div key={i} style={{ textAlign:'center', padding:'28px 16px', borderRight:i<stats.length-1?'1px solid var(--border-subtle)':'none' }}>
            <div style={{ fontFamily:'var(--font-display)', fontWeight:800, fontSize:'clamp(1.75rem,3vw,2.5rem)', color:'var(--navy-800)', letterSpacing:'-0.03em', lineHeight:1 }}>{val}</div>
            <div style={{ fontSize:13.5, color:'var(--text-muted)', marginTop:5, fontWeight:500 }}>{label}</div>
          </div>
        ))}
      </div>
      <style>{`@media(max-width:768px){.stat-strip{grid-template-columns:repeat(3,1fr)!important}}`}</style>
    </div>
  )
}

const CORE_FEATURES = [
  { icon:'🤖', iconBg:'#dbeafe', bg:'linear-gradient(135deg,#eff6ff,#bfdbfe)',
    img:'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=600&h=320&fit=crop',
    title:'AI-Powered SDS Generator',
    desc:'AI trained on 17M+ SDS records automatically classifies hazards, generates precautionary statements, and populates all 16 SDS sections from a CAS number.' },
  { icon:'🌍', iconBg:'#d1fae5', bg:'linear-gradient(135deg,#ecfdf5,#a7f3d0)',
    img:'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&h=320&fit=crop',
    title:'Multilingual SDS Creation',
    desc:'Create SDSs in 39+ languages simultaneously from one form. Ideal for global manufacturers needing multi-country compliance.' },
  { icon:'📤', iconBg:'#fed7aa', bg:'linear-gradient(135deg,#fff7ed,#fed7aa)',
    img:'https://images.unsplash.com/photo-1607863680198-23d4b2565df0?w=600&h=320&fit=crop',
    title:'Import & Update Existing SDS',
    desc:'Upload existing SDS PDFs to extract content, edit data, and update to the latest regulatory version without recreating from scratch.' },
  { icon:'🏷️', iconBg:'#ede9fe', bg:'linear-gradient(135deg,#f5f3ff,#ddd6fe)',
    img:'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=600&h=320&fit=crop',
    title:'SDS Label Maker',
    desc:'Instantly generate GHS-compliant labels, pictograms, and hazard statements directly from your authoring dashboard.' },
  { icon:'🔄', iconBg:'#d1fae5', bg:'linear-gradient(135deg,#ecfdf5,#a7f3d0)',
    img:'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&h=320&fit=crop',
    title:'SDS Version Control',
    desc:'Track all revisions, manage changes, and create new SDS versions with a complete audit trail for regulatory compliance.' },
  { icon:'📚', iconBg:'#fef3c7', bg:'linear-gradient(135deg,#fffbeb,#fde68a)',
    img:'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=600&h=320&fit=crop',
    title:'Substance & Mixture Library',
    desc:'Access prebuilt libraries of approved substances and mixtures to reuse data, apply presets, and cut authoring time significantly.' },
]

const WHY_CARDS = [
  { icon:'🔬', iconBg:'#dbeafe', bg:'linear-gradient(135deg,#eff6ff,#bfdbfe)',
    img:'https://images.unsplash.com/photo-1576086213369-97a306d36557?w=600&h=320&fit=crop',
    title:'Access 122M+ Substances',
    desc:'One of the largest chemical databases available — ensuring accurate data and up-to-date classifications every time.' },
  { icon:'🎯', iconBg:'#d1fae5', bg:'linear-gradient(135deg,#ecfdf5,#a7f3d0)',
    img:'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=600&h=320&fit=crop',
    title:'AI Trained on Real Regulatory Data',
    desc:'Built on intelligence from real-world regulatory sources, enabling smarter and more reliable SDS authoring at scale.' },
  { icon:'🌐', iconBg:'#fed7aa', bg:'linear-gradient(135deg,#fff7ed,#fed7aa)',
    img:'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=600&h=320&fit=crop',
    title:'Designed for Global Compliance',
    desc:'Supports GHS, OSHA, EU CLP, WHMIS, REACH, SafeWork, and 50+ country-specific regulations.' },
  { icon:'🔒', iconBg:'#ede9fe', bg:'linear-gradient(135deg,#f5f3ff,#ddd6fe)',
    img:'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=600&h=320&fit=crop',
    title:'Secure, Scalable Platform',
    desc:'ISO 27001 certified cloud platform. Scales with your organization while meeting enterprise security standards.' },
]

const FAQS = [
  {q:'What is SDS authoring software?',a:'SDS authoring software is a tool that helps chemical manufacturers and importers create, edit, translate, and manage Safety Data Sheets (SDSs) according to GHS, OSHA HazCom, EU CLP, WHMIS, REACH, and other global regulations.'},
  {q:'How does AI SDS generation work?',a:'ExactSDS\'s AI is trained on 17M+ real-world SDS records. Enter a CAS number, select the target regulation and country, and the AI automatically classifies hazards, generates H/P statements, and populates all 16 SDS sections — ready for review and export in minutes.'},
  {q:'Can I create SDSs in multiple languages at once?',a:'Yes. ExactSDS creates SDSs in 39+ languages simultaneously from one form. Select all target countries and languages before generating — the AI produces regulation-specific versions for each market in one workflow.'},
  {q:'Can I import an existing SDS and update it?',a:'Yes. Upload an existing SDS PDF. ExactSDS extracts all 16 sections, maps the data to the authoring interface, and flags sections that do not meet current regulatory requirements. Edit and export without recreating from scratch.'},
]

export default function SDSAuthoring() {
  return (
    <>
      <Helmet>
        <title>SDS Authoring Software | AI Safety Data Sheet Creator | US</title>
        <meta name="description" content="Create Safety Data Sheets 10× faster with AI SDS authoring software. Generate, edit, translate, and manage SDS documents in one platform. 50+ countries." />
      </Helmet>

      {/* ── Hero (matches Image 1 exactly) ─────────────────────────── */}
      <div style={{ background:'linear-gradient(180deg,var(--gray-50) 0%,#fff 100%)', padding:'80px var(--gutter) 64px' }}>
        <div style={{ maxWidth:720, margin:'0 auto', textAlign:'center' }}>
          <div className="ds-overline" style={{ marginBottom:16, display:'block' }}>SDS Authoring Software</div>
          <h1 style={{ fontFamily:'var(--font-display)', fontSize:'clamp(2rem,4.5vw,3rem)', fontWeight:800, color:'var(--navy-800)', lineHeight:1.1, letterSpacing:'-0.025em', marginBottom:20 }}>
            AI-Powered Safety Data Sheet Creator for<br/>Global Compliance
          </h1>
          <p style={{ fontSize:17.5, color:'var(--text-muted)', lineHeight:1.7, maxWidth:580, margin:'0 auto 32px' }}>
            Create accurate, regulation-ready Safety Data Sheets in minutes. Just enter your CAS number, select your regulation, and let AI do the rest.
          </p>
          <div style={{ display:'flex', gap:14, justifyContent:'center', flexWrap:'wrap' }}>
            <Link to="/us/signup/" className="btn btn-primary btn-lg">Start Free Trial</Link>
            <Link to="/us/contact-us/" className="btn btn-secondary btn-lg">Book a Demo</Link>
          </div>
        </div>
      </div>

      {/* ── Stats strip (matches Image 1) ─────────────────────────── */}
      <StatStrip stats={[['10×','Faster SDS Creation'],['80%','Less Authoring Time'],['122M+','Substance Database'],['39+','Languages'],['50+','Countries/Regulations']]} />

      {/* ── Core features grid ─────────────────────────────────────── */}
      <section style={{ background:'var(--gray-50)', padding:'80px var(--gutter)' }}>
        <div className="container">
          <SectionLabel>ExactSDS</SectionLabel>
          <h2 style={{ fontFamily:'var(--font-display)', fontSize:'clamp(1.875rem,3.5vw,2.5rem)', fontWeight:800, color:'var(--navy-800)', textAlign:'center', marginBottom:10, letterSpacing:'-0.02em' }}>All-in-One SDS Authoring Solution</h2>
          <p style={{ textAlign:'center', fontSize:17, color:'var(--text-muted)', maxWidth:540, margin:'0 auto 48px', lineHeight:1.65 }}>Just enter your CAS number, select the applicable regulation, and let AI handle the rest — streamlining SDS creation from start to finish.</p>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:20 }} className="feat-3">
            {CORE_FEATURES.map(f => <FeatureImgCard key={f.title} {...f} />)}
          </div>
        </div>
        <style>{`@media(max-width:900px){.feat-3{grid-template-columns:repeat(2,1fr)!important}}@media(max-width:540px){.feat-3{grid-template-columns:1fr!important}}`}</style>
      </section>

      {/* ── Feature rows with real images ─────────────────────────── */}
      <section style={{ background:'#fff', padding:'80px var(--gutter)' }}>
        <div className="container">
          {[
            { eyebrow:'AI Technology', title:'From CAS number to compliant SDS in minutes', desc:'Our AI is trained on 17M+ real-world SDS records from 800+ companies. It automatically classifies hazards according to GHS Rev 7, OSHA HazCom 2025, EU CLP, and 50+ other regulations — eliminating hours of manual research.', bullets:['Auto-populate all 16 SDS sections','GHS hazard classification from CAS','Regulation-specific H/P statements','Cross-check against 122M+ substances'], img:'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=680&h=460&fit=crop' },
            { eyebrow:'Global Compliance', title:'One form. 39+ languages. Every regulation.', desc:'ExactSDS generates fully regulation-compliant SDSs for 50+ countries simultaneously. Select all target markets before generating and receive country-specific versions — each with the correct regulatory references, signal words, and formatting requirements.', bullets:['GHS, OSHA HazCom, EU CLP, WHMIS','REACH SVHC and restriction checks','Automatic regulatory updates','Country-specific label formatting'], img:'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=680&h=460&fit=crop' },
          ].map((r,i)=>(
            <div key={r.title} style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:56, alignItems:'center', padding:'40px 0', borderTop:i>0?'1px solid var(--border-subtle)':'none', direction:i%2?'rtl':'ltr' }} className="feat-row">
              <div style={{ direction:'ltr' }}>
                <p className="ds-overline" style={{ marginBottom:12 }}>{r.eyebrow}</p>
                <h3 style={{ fontFamily:'var(--font-display)', fontSize:'clamp(1.5rem,3vw,2rem)', fontWeight:800, color:'var(--navy-800)', marginBottom:16, lineHeight:1.2 }}>{r.title}</h3>
                <p style={{ fontSize:16.5, color:'var(--text-muted)', lineHeight:1.72, marginBottom:24 }}>{r.desc}</p>
                {r.bullets.map(b=>(
                  <div key={b} style={{ display:'flex', gap:10, alignItems:'center', marginBottom:10 }}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--blue-600)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink:0 }}><path d="M20 6 9 17l-5-5"/></svg>
                    <span style={{ fontSize:15.5, color:'var(--text-body)' }}>{b}</span>
                  </div>
                ))}
                <Link to="/us/signup/" className="btn btn-primary" style={{ marginTop:20 }}>Start Free Trial →</Link>
              </div>
              <div style={{ direction:'ltr', borderRadius:20, overflow:'hidden', boxShadow:'var(--shadow-xl)', aspectRatio:'3/2' }}>
                <img src={r.img} alt={r.title} style={{ width:'100%',height:'100%',objectFit:'cover',display:'block' }} loading="lazy" onError={e=>{e.target.parentElement.style.background='linear-gradient(135deg,var(--blue-100),var(--blue-200))';e.target.style.display='none'}} />
              </div>
            </div>
          ))}
          <style>{`@media(max-width:1024px){.feat-row{grid-template-columns:1fr!important;direction:ltr!important}}`}</style>
        </div>
      </section>

      {/* ── Why Choose cards ───────────────────────────────────────── */}
      <section style={{ background:'var(--gray-50)', padding:'80px var(--gutter)' }}>
        <div className="container">
          <SectionLabel>Why Choose ExactSDS</SectionLabel>
          <h2 style={{ fontFamily:'var(--font-display)', fontSize:'clamp(1.875rem,3.5vw,2.25rem)', fontWeight:800, color:'var(--navy-800)', textAlign:'center', marginBottom:48, letterSpacing:'-0.02em' }}>Built for global compliance at scale</h2>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:20 }} className="feat-4">
            {WHY_CARDS.map(f=><FeatureImgCard key={f.title} {...f}/>)}
          </div>
        </div>
        <style>{`@media(max-width:1024px){.feat-4{grid-template-columns:repeat(2,1fr)!important}}@media(max-width:540px){.feat-4{grid-template-columns:1fr!important}}`}</style>
      </section>

      {/* ── Pricing ─────────────────────────────────────────────────── */}
      <section style={{ background:'#fff', padding:'80px var(--gutter)' }}>
        <div className="container">
          <SectionLabel>Pricing</SectionLabel>
          <h2 style={{ fontFamily:'var(--font-display)', fontSize:'2rem', fontWeight:800, color:'var(--navy-800)', textAlign:'center', marginBottom:48 }}>SDS Authoring Pricing Plans</h2>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:24 }} className="price-3">
            {[
              { tier:'Pay As You Go', price:'$199', unit:'/SDS', desc:'Perfect for occasional SDS creation', badge:null,
                features:['Create SDSs from any mixture','AI hazard classifications','GHS regulatory checks','Centralized SDS library','One-time editing'] },
              { tier:'Basic Standard', price:'$1,499', unit:'/year', desc:'For regular authoring — 15 SDSs included', badge:'Most Popular',
                features:['Everything in PAYG','Multi-language translations','Version control','Company branding','Substance & mixture library','Unlimited revisions'] },
              { tier:'Enterprise', price:'Custom', unit:'', desc:'For 300+ SDSs with full automation', badge:null,
                features:['Everything in Standard','Bulk SDS generation','Automated distribution','Dedicated account manager','Custom compliance reporting'] },
            ].map(p=>(
              <div key={p.tier} style={{ background:p.badge?'linear-gradient(135deg,var(--blue-600),var(--navy-800))':'#fff', borderRadius:20, padding:'28px 26px', border:`2px solid ${p.badge?'transparent':'var(--border-subtle)'}`, boxShadow:p.badge?'var(--shadow-xl)':'var(--shadow-card)', position:'relative' }}>
                {p.badge && <span style={{ position:'absolute', top:-12, left:'50%', transform:'translateX(-50%)', background:'var(--yellow-500)', color:'var(--navy-800)', fontSize:11.5, fontWeight:800, borderRadius:'var(--radius-pill)', padding:'4px 14px', whiteSpace:'nowrap', letterSpacing:'0.04em' }}>{p.badge}</span>}
                <div style={{ fontFamily:'var(--font-display)', fontWeight:800, fontSize:18, color:p.badge?'rgba(255,255,255,.8)':'var(--text-muted)', marginBottom:6 }}>{p.tier}</div>
                <div style={{ display:'flex', alignItems:'baseline', gap:4, marginBottom:6 }}>
                  <span style={{ fontFamily:'var(--font-display)', fontWeight:800, fontSize:'2.25rem', color:p.badge?'#fff':'var(--navy-800)', letterSpacing:'-0.03em', lineHeight:1 }}>{p.price}</span>
                  {p.unit && <span style={{ fontSize:14, color:p.badge?'rgba(255,255,255,.65)':'var(--text-muted)' }}>{p.unit}</span>}
                </div>
                <p style={{ fontSize:14, color:p.badge?'rgba(255,255,255,.7)':'var(--text-muted)', marginBottom:22, lineHeight:1.55 }}>{p.desc}</p>
                <div style={{ display:'flex', flexDirection:'column', gap:9, marginBottom:24 }}>
                  {p.features.map(f=>(
                    <div key={f} style={{ display:'flex', gap:9, alignItems:'center' }}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={p.badge?'rgba(255,255,255,.7)':'var(--teal-600)'} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink:0 }}><path d="M20 6 9 17l-5-5"/></svg>
                      <span style={{ fontSize:14, color:p.badge?'rgba(255,255,255,.85)':'var(--text-body)' }}>{f}</span>
                    </div>
                  ))}
                </div>
                <Link to="/us/signup/" style={{ display:'flex', alignItems:'center', justifyContent:'center', height:48, borderRadius:'var(--radius-pill)', border:p.badge?'none':'2px solid var(--border-default)', background:p.badge?'rgba(255,255,255,.15)':'transparent', color:p.badge?'#fff':'var(--text-strong)', fontWeight:700, fontSize:15, textDecoration:'none', fontFamily:'var(--font-body)', transition:'all var(--dur-base)' }}
                  onMouseEnter={e=>{e.currentTarget.style.background=p.badge?'rgba(255,255,255,.25)':'var(--gray-100)'}}
                  onMouseLeave={e=>{e.currentTarget.style.background=p.badge?'rgba(255,255,255,.15)':'transparent'}}>
                  {p.price==='Custom'?'Contact Sales':'Get Started'}
                </Link>
              </div>
            ))}
          </div>
          <style>{`@media(max-width:768px){.price-3{grid-template-columns:1fr!important}}`}</style>
        </div>
      </section>

      {/* Logos */}
      <section style={{ background:'var(--gray-50)', padding:'56px var(--gutter)' }}>
        <div className="container"><CustomerLogoCarousel label="Used by global chemical manufacturers in 50+ countries" /></div>
      </section>

      <PageFAQ items={FAQS} />

      <PageCTA title="Create your first AI-generated SDS today." desc="Start free — no credit card, no commitment. Your first SDS in under 5 minutes." cta="Start Free Trial" ctaTo="/us/signup/" ghost="Book a Demo" ghostTo="/us/contact-us/" />
    </>
  )
}
