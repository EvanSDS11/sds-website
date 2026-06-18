import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { CustomerLogoCarousel } from '../components/CustomerLogos'
import { SectionLabel, PageCTA, PageFAQ } from '../components/PageShell'
import { ImageCard } from '../components/ImageCard'

/* ── Card matching Image 3 style ────────────────────────────────── */
function DirectCard({ icon, iconBg, gradFrom, gradTo, title, desc, img }) {
  return (
    <div style={{ background:'#fff', borderRadius:20, overflow:'hidden', border:'1px solid var(--border-subtle)', boxShadow:'var(--shadow-card)', transition:'all var(--dur-base)' }}
      onMouseEnter={e=>{e.currentTarget.style.transform='translateY(-4px)';e.currentTarget.style.boxShadow='var(--shadow-lg)'}}
      onMouseLeave={e=>{e.currentTarget.style.transform='none';e.currentTarget.style.boxShadow='var(--shadow-card)'}}>
      <div style={{ height:150, background:`linear-gradient(135deg,${gradFrom},${gradTo})`, display:'flex', alignItems:'center', justifyContent:'center', position:'relative', overflow:'hidden' }}>
        {img && <img src={img} alt={title} style={{ width:'100%',height:'100%',objectFit:'cover',opacity:.8 }} loading="lazy" onError={e=>e.target.style.display='none'} />}
        <div style={{ position:'absolute', bottom:14, left:18, width:46, height:46, borderRadius:13, background:iconBg, display:'grid', placeItems:'center', fontSize:21, boxShadow:'0 4px 16px rgba(0,0,0,.15)' }}>{icon}</div>
      </div>
      <div style={{ padding:'18px 20px 22px' }}>
        <h3 style={{ fontFamily:'var(--font-display)', fontSize:16, fontWeight:700, color:'var(--navy-800)', marginBottom:8, lineHeight:1.3 }}>{title}</h3>
        <p style={{ fontSize:13.5, color:'var(--text-muted)', lineHeight:1.65, margin:0 }}>{desc}</p>
      </div>
    </div>
  )
}

const WHAT_DOES = [
  { icon:'⚡', iconBg:'#fef9c3', gradFrom:'#fef9c3', gradTo:'#fde68a',
    img:'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=600&h=300&fit=crop',
    title:'Automatically Sends SDSs to Customers',
    desc:'When someone buys a regulated product from you, DirectSDS emails the correct SDS to that customer automatically. Triggered at shipment/order time from your ERP or ecommerce system.' },
  { icon:'🔄', iconBg:'rgba(255,255,255,.9)', gradFrom:'#dbeafe', gradTo:'#bfdbfe',
    img:'https://images.unsplash.com/photo-1607863680198-23d4b2565df0?w=600&h=300&fit=crop',
    title:'Automatic Update Subscription',
    desc:"After the first SDS is sent, DirectSDS keeps that customer on an update list. If the SDS is revised, they automatically receive the latest version — no manual work required." },
  { icon:'📥', iconBg:'rgba(255,255,255,.9)', gradFrom:'#d1fae5', gradTo:'#a7f3d0',
    img:'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&h=300&fit=crop',
    title:'Supplier SDS Inbound Inbox',
    desc:'Suppliers email updated SDSs to your dedicated inbox. DirectSDS auto-detects revisions, updates your library, and notifies all subscribed customers automatically.' },
]

const HOW_IT_WORKS = [
  { icon:'🏭', iconBg:'#dbeafe', gradFrom:'#eff6ff', gradTo:'#dbeafe',
    img:'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=300&fit=crop',
    title:'SDS Library Migration',
    desc:'Connect your existing product catalog. DirectSDS maps each SKU to the correct SDS from our 18M+ database. Gaps are flagged for review.' },
  { icon:'🛒', iconBg:'#ccfbf1', gradFrom:'#f0fdfa', gradTo:'#ccfbf1',
    img:'https://images.unsplash.com/photo-1526178613658-3f1622045557?w=600&h=300&fit=crop',
    title:'E-commerce & Catalog Sync',
    desc:'Integrate with Shopify, WooCommerce, Magento, or any platform via API. Display GHS hazard information and permanent SDS links on your product pages.' },
  { icon:'📬', iconBg:'#fef3c7', gradFrom:'#fffbeb', gradTo:'#fde68a',
    img:'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=600&h=300&fit=crop',
    title:'Supplier SDS Updates (Inbound Inbox)',
    desc:'Suppliers send revised SDSs to your DirectSDS inbox. Auto-detection updates your library and re-notifies all customers who have the previous version.' },
]

const BENEFITS = [
  { icon:'✅', bg:'#ecfdf5', title:'OSHA HazCom Compliant', desc:'Meet 29 CFR 1910.1200 distribution requirements automatically for every product you sell.' },
  { icon:'⏱️', bg:'#eff6ff', title:'Zero Manual Work', desc:'Once configured, DirectSDS runs entirely in the background. No staff time needed for SDS distribution.' },
  { icon:'📈', bg:'#fff7ed', title:'Customer Satisfaction', desc:'Customers receive SDSs at exactly the right time — at shipment — with automatic updates as regulations change.' },
  { icon:'🔒', bg:'#f5f3ff', title:'Audit-Ready Records', desc:'Full log of every SDS sent, to whom, and when. Exportable for regulatory inspections.' },
]

const FAQS = [
  {q:'What is DirectSDS?',a:"DirectSDS is SDS Manager's automated SDS distribution service for chemical distributors and eCommerce sellers. It automatically emails the correct, current SDS to customers at the time of purchase and keeps them updated whenever the SDS is revised — meeting OSHA HazCom distribution requirements."},
  {q:'How does DirectSDS integrate with our ecommerce platform?',a:'DirectSDS connects via API or webhook. When an order is placed, your system sends the customer email, product SKU, and order number to DirectSDS. DirectSDS looks up the SDS, emails it to the customer, and logs the transaction. Compatible with Shopify, WooCommerce, Magento, SAP, and custom ERP systems.'},
  {q:'What happens when a supplier revises an SDS?',a:'If DirectSDS detects a new version of an SDS (via our Inbound Inbox or automatic supplier monitoring), it updates your library and automatically re-notifies all customers who received the previous version — so your distribution records always reflect the current regulatory version.'},
  {q:'Can DirectSDS display GHS hazard data on our product pages?',a:'Yes. The DirectSDS API returns structured GHS/CLP data for each product including hazard pictograms, signal word, H statements, P statements, and PPE icons. This data can be displayed on your product pages to provide compliant pre-sale hazard communication.'},
]

export default function DirectSDS() {
  return (
    <>
      <Helmet>
        <title>DirectSDS — Automated Safety Data Sheet Distribution | SDS Manager | US</title>
        <meta name="description" content="Automate SDS delivery to customers. DirectSDS emails the correct SDS at shipment and keeps customers updated automatically. OSHA HazCom compliant." />
      </Helmet>

      {/* ── Hero (matches Image 3) ─────────────────────────────────── */}
      <div style={{ background:'linear-gradient(180deg,var(--gray-50) 0%,#fff 100%)', padding:'80px var(--gutter) 64px' }}>
        <div style={{ maxWidth:680, margin:'0 auto', textAlign:'center' }}>
          <div className="ds-overline" style={{ marginBottom:16, display:'block' }}>OSHA HazCom Compliant</div>
          <h1 style={{ fontFamily:'var(--font-display)', fontSize:'clamp(2rem,4.5vw,3rem)', fontWeight:800, color:'var(--navy-800)', lineHeight:1.1, letterSpacing:'-0.025em', marginBottom:20 }}>
            Automated Safety Data Sheet<br/>Distribution to Customers
          </h1>
          <p style={{ fontSize:17.5, color:'var(--text-muted)', lineHeight:1.7, maxWidth:560, margin:'0 auto 32px' }}>
            Map product SKUs to the right SDS and let DirectSDS email the current version automatically whenever it changes — triggered straight from your ERP or ecommerce system.
          </p>
          <div style={{ display:'flex', gap:14, justifyContent:'center', flexWrap:'wrap' }}>
            <Link to="/us/contact-us/" className="btn btn-primary btn-lg">Book a Demo</Link>
            <Link to="/us/signup/" className="btn btn-secondary btn-lg">Start Free Trial</Link>
          </div>
        </div>
      </div>

      {/* ── Flow diagram ─────────────────────────────────────────────── */}
      <div style={{ background:'#fff', padding:'48px var(--gutter) 0' }}>
        <div className="container" style={{ maxWidth:900 }}>
          <div style={{ display:'flex', alignItems:'center', justifyContent:'center', gap:0, flexWrap:'wrap' }}>
            {[['🛒','Customer places order'],['→',null],['⚡','DirectSDS triggered'],['→',null],['📧','SDS emailed instantly'],['→',null],['🔄','Auto-updates forever']].map((step,i)=>(
              <div key={i} style={{ display:'flex', alignItems:'center' }}>
                {step[1] === null ? (
                  <span style={{ fontSize:22, color:'var(--gray-300)', padding:'0 8px' }}>{step[0]}</span>
                ) : (
                  <div style={{ textAlign:'center', padding:'16px 20px', background:'var(--gray-50)', borderRadius:14, border:'1px solid var(--border-subtle)', minWidth:130 }}>
                    <div style={{ fontSize:28, marginBottom:6 }}>{step[0]}</div>
                    <div style={{ fontSize:12, fontWeight:600, color:'var(--text-muted)', lineHeight:1.4 }}>{step[1]}</div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── What DirectSDS does (Image 3) ─────────────────────────── */}
      <section style={{ background:'var(--gray-50)', padding:'80px var(--gutter)' }}>
        <div className="container">
          <SectionLabel>What DirectSDS Does</SectionLabel>
          <h2 style={{ fontFamily:'var(--font-display)', fontSize:'clamp(1.875rem,3.5vw,2.5rem)', fontWeight:800, color:'var(--navy-800)', textAlign:'center', marginBottom:12, letterSpacing:'-0.02em' }}>What DirectSDS does</h2>
          <p style={{ textAlign:'center', fontSize:17, color:'var(--text-muted)', maxWidth:520, margin:'0 auto 48px', lineHeight:1.65 }}>Three capabilities that keep you OSHA-compliant automatically.</p>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:20 }} className="what-3">
            {WHAT_DOES.map(c=><DirectCard key={c.title} {...c}/>)}
          </div>
        </div>
        <style>{`@media(max-width:900px){.what-3{grid-template-columns:1fr!important}}`}</style>
      </section>

      {/* ── How it works ─────────────────────────────────────────────── */}
      <section style={{ background:'#fff', padding:'80px var(--gutter)' }}>
        <div className="container">
          <SectionLabel>How It Works</SectionLabel>
          <h2 style={{ fontFamily:'var(--font-display)', fontSize:'2rem', fontWeight:800, color:'var(--navy-800)', textAlign:'center', marginBottom:48 }}>Easy to launch today, effortless to maintain tomorrow.</h2>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:20 }} className="how-3">
            {HOW_IT_WORKS.map(c=><DirectCard key={c.title} {...c}/>)}
          </div>
        </div>
        <style>{`@media(max-width:900px){.how-3{grid-template-columns:1fr!important}}`}</style>
      </section>

      {/* ── Feature row ─────────────────────────────────────────────── */}
      <section style={{ background:'var(--gray-50)', padding:'80px var(--gutter)' }}>
        <div className="container">
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:56, alignItems:'center' }} className="feat-row">
            <div>
              <p className="ds-overline" style={{ marginBottom:12 }}>Turn SDS Distribution into a Background Process</p>
              <h3 style={{ fontFamily:'var(--font-display)', fontSize:'clamp(1.5rem,3vw,2rem)', fontWeight:800, color:'var(--navy-800)', marginBottom:16, lineHeight:1.2 }}>
                Zero manual work after setup.
              </h3>
              <p style={{ fontSize:16.5, color:'var(--text-muted)', lineHeight:1.72, marginBottom:24 }}>
                DirectSDS runs entirely in the background once configured. Your team stops managing spreadsheets, email threads, and manual SDS requests. Every customer receives the right SDS at the right time, every time.
              </p>
              {[
                'Permanent SDS links for every product page',
                'Auto-replacement when supplier revises an SDS',
                'GHS hazard pictograms on your storefront',
                'Full audit log: who received what, when',
                'Customer unsubscribe management',
                'OSHA 29 CFR 1910.1200 compliance documentation',
              ].map(b=>(
                <div key={b} style={{ display:'flex', gap:10, alignItems:'center', marginBottom:10 }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--blue-600)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink:0 }}><path d="M20 6 9 17l-5-5"/></svg>
                  <span style={{ fontSize:15, color:'var(--text-body)' }}>{b}</span>
                </div>
              ))}
              <Link to="/us/contact-us/" className="btn btn-primary" style={{ marginTop:22 }}>Book a Demo →</Link>
            </div>
            <div style={{ borderRadius:20, overflow:'hidden', boxShadow:'var(--shadow-xl)', aspectRatio:'3/2' }}>
              <img src="https://sdsmanager.com/images/sds-distribution/built-for.webp" alt="DirectSDS distribution" style={{ width:'100%',height:'100%',objectFit:'cover',display:'block' }} loading="lazy" onError={e=>{e.target.src='https://images.unsplash.com/photo-1526178613658-3f1622045557?w=680&h=460&fit=crop'}} />
            </div>
          </div>
          <style>{`@media(max-width:1024px){.feat-row{grid-template-columns:1fr!important}}`}</style>
        </div>
      </section>

      {/* ── Key benefits ─────────────────────────────────────────────── */}
      <section style={{ background:'#fff', padding:'80px var(--gutter)' }}>
        <div className="container">
          <SectionLabel>Key Benefits</SectionLabel>
          <h2 style={{ fontFamily:'var(--font-display)', fontSize:'2rem', fontWeight:800, color:'var(--navy-800)', textAlign:'center', marginBottom:48 }}>Turn SDS distribution into a background process</h2>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:20 }} className="ben-4">
            {BENEFITS.map(b=>(
              <div key={b.title} style={{ background:b.bg, borderRadius:18, padding:24, border:'1px solid rgba(0,0,0,.05)', transition:'all var(--dur-base)' }}
                onMouseEnter={e=>{e.currentTarget.style.transform='translateY(-3px)';e.currentTarget.style.boxShadow='var(--shadow-md)'}}
                onMouseLeave={e=>{e.currentTarget.style.transform='none';e.currentTarget.style.boxShadow='none'}}>
                <div style={{ fontSize:32, marginBottom:14 }}>{b.icon}</div>
                <h3 style={{ fontFamily:'var(--font-display)', fontSize:16, fontWeight:700, color:'var(--navy-800)', marginBottom:8 }}>{b.title}</h3>
                <p style={{ fontSize:14, color:'var(--text-muted)', lineHeight:1.65, margin:0 }}>{b.desc}</p>
              </div>
            ))}
          </div>
          <style>{`@media(max-width:900px){.ben-4{grid-template-columns:repeat(2,1fr)!important}}@media(max-width:540px){.ben-4{grid-template-columns:1fr!important}}`}</style>
        </div>
      </section>

      {/* Customer logos */}
      <section style={{ background:'var(--gray-50)', padding:'56px var(--gutter)' }}>
        <div className="container"><CustomerLogoCarousel label="Trusted by chemical distributors and eCommerce companies worldwide" /></div>
      </section>

      <PageFAQ items={FAQS} />
      <PageCTA title="Automate your SDS distribution today." desc="Stop managing SDS requests manually. Let DirectSDS handle it — automatically, at scale, always compliant." cta="Book a Demo" ctaTo="/us/contact-us/" ghost="Start Free Trial" ghostTo="/us/signup/" />
    </>
  )
}
