import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { ICON_SEARCH, IMG_PFAS_ARTICLE_HERO } from '../assets'

const NEWS = [
  {
    slug: 'pfas-in-safety-data-sheets-reach-compliance-analysis',
    tag: 'REACH Compliance',
    tagColor: 'var(--blue-600)',
    title: 'PFAS in Safety Data Sheets: A Compliance Challenge Across 43 Countries',
    excerpt: 'Our analysis of PFAS substances across 43 countries reveals the scale of the compliance challenge. The US alone has 9,805 PFAS-related SDS documents under REACH obligations.',
    date: 'June 2026',
    readTime: '8 min read',
    img: '/pfas-world-map.png',
  },
  {
    slug: 'sds-manager-ai-sds-validation',
    tag: 'Product Update',
    tagColor: 'var(--teal-600)',
    title: 'SDS Manager AI Validation — Check All 16 SDS Sections in Minutes',
    excerpt: 'Our new AI-powered SDS validation tool checks all 16 sections of your Safety Data Sheets against GHS Rev 7 and OSHA HazCom 2025 requirements automatically.',
    date: 'May 2026',
    readTime: '5 min read',
    img: 'https://cms.sdsmanager.com/media/images/dark.2e16d0ba.fill-1200x675.jpg',
  },
  {
    slug: 'ghs-rev-7-whats-new',
    tag: 'Regulatory Update',
    tagColor: 'var(--warning)',
    title: "GHS Revision 7 — What's New and How It Affects Your SDS Library",
    excerpt: 'GHS Rev 7 introduces new hazard categories, revised label elements, and updated SDS section requirements. Here is everything safety managers need to know.',
    date: 'April 2026',
    readTime: '7 min read',
    img: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=600&h=340&fit=crop&auto=format',
  },
  {
    slug: 'osha-hazcom-2025-compliance',
    tag: 'OSHA',
    tagColor: 'var(--danger)',
    title: 'OSHA HazCom 2025: New Deadlines, New Requirements',
    excerpt: "OSHA's HazCom 2025 rule aligns with GHS Rev 7 and introduces new requirements for SDS authors, chemical distributors, and end users.",
    date: 'March 2026',
    readTime: '6 min read',
    img: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=600&h=340&fit=crop&auto=format',
  },
  {
    slug: 'reach-svhc-update-2026',
    tag: 'REACH',
    tagColor: 'var(--blue-600)',
    title: 'REACH SVHC Update — 12 New Substances Added to Candidate List',
    excerpt: 'ECHA added 12 new Substances of Very High Concern to the Candidate List. Check if any appear in your SDS library and update Section 15 accordingly.',
    date: 'February 2026',
    readTime: '4 min read',
    img: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=600&h=340&fit=crop&auto=format',
  },
  {
    slug: 'chemical-inventory-best-practices',
    tag: 'Best Practice',
    tagColor: 'var(--success)',
    title: '10 Best Practices for Chemical Inventory Management in 2026',
    excerpt: 'From barcode scanning to real-time location tracking, these proven strategies help safety managers maintain accurate, audit-ready chemical inventories.',
    date: 'January 2026',
    readTime: '9 min read',
    img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=340&fit=crop&auto=format',
  },
]

export default function News() {
  return (
    <>
      <Helmet>
        <title>Chemical & HSE News | SDS Manager</title>
        <meta name="description" content="Stay current with chemical safety regulations, REACH updates, OSHA compliance news, and SDS management best practices." />
      </Helmet>

      <div className="inner-hero">
        <p className="ds-overline" style={{ marginBottom:12 }}>Chemical & HSE News</p>
        <h1 className="inner-hero-title">Chemical Safety & Compliance News</h1>
        <p className="inner-hero-desc">Stay current with REACH, GHS, OSHA HazCom, and global chemical compliance developments.</p>
      </div>

      <section style={{ background:'#fff', padding:'64px var(--gutter)' }}>
        <div className="container">
          {/* Search */}
          <div style={{ display:'flex', alignItems:'center', gap:10, background:'var(--gray-50)', border:'1.5px solid var(--border-default)', borderRadius:'var(--radius-lg)', padding:'10px 16px', maxWidth:560, marginBottom:48 }}>
            <img src={ICON_SEARCH} alt="Search" width={18} height={18} style={{ opacity:.5 }} onError={e => e.target.style.display='none'} />
            <input style={{ flex:1, border:'none', outline:'none', fontSize:15, background:'transparent', color:'var(--text-body)' }} placeholder="Search news and articles…" />
          </div>

          {/* Featured article — PFAS */}
          <Link to="/us/chemical-hse-news/pfas-in-safety-data-sheets-reach-compliance-analysis" style={{ textDecoration:'none', display:'block', marginBottom:48 }}>
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:40, background:'var(--gray-50)', borderRadius:'var(--radius-2xl)', overflow:'hidden', border:'1px solid var(--border-subtle)', transition:'box-shadow var(--dur-base)' }}
              onMouseEnter={e => e.currentTarget.style.boxShadow='var(--shadow-lg)'}
              onMouseLeave={e => e.currentTarget.style.boxShadow='none'}
              className="featured-article">
              <img src="/pfas-world-map.png" alt="PFAS compliance world map"
                style={{ width:'100%', height:280, objectFit:'contain', background:'#fff', padding:20 }}
                onError={e => { e.target.style.background='var(--blue-50)'; e.target.style.objectFit='cover' }} />
              <div style={{ padding:'36px 36px 36px 0', display:'flex', flexDirection:'column', justifyContent:'center' }}>
                <span style={{ display:'inline-flex', alignSelf:'flex-start', background:'var(--blue-100)', color:'var(--blue-700)', fontSize:11.5, fontWeight:700, borderRadius:'var(--radius-pill)', padding:'4px 12px', marginBottom:16, letterSpacing:'0.04em', textTransform:'uppercase' }}>REACH Compliance · Featured</span>
                <h2 style={{ fontFamily:'var(--font-display)', fontSize:'1.5rem', fontWeight:800, color:'var(--navy-800)', lineHeight:1.3, marginBottom:14 }}>
                  PFAS in Safety Data Sheets: A Compliance Challenge Across 43 Countries
                </h2>
                <p style={{ fontSize:15, color:'var(--text-muted)', lineHeight:1.65, marginBottom:20 }}>
                  Our analysis of PFAS substances across 43 countries — the US alone has 9,805 PFAS-related SDS documents under REACH obligations.
                </p>
                <span style={{ color:'var(--blue-600)', fontWeight:600, fontSize:14 }}>Read the full analysis →</span>
              </div>
            </div>
          </Link>
          <style>{`@media(max-width:768px){.featured-article{grid-template-columns:1fr!important}}`}</style>

          {/* News grid */}
          <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:24 }} className="news-grid">
            {NEWS.map(n => (
              <Link key={n.slug} to={`/us/chemical-hse-news/${n.slug}`} style={{ textDecoration:'none', display:'flex', flexDirection:'column', borderRadius:'var(--radius-xl)', overflow:'hidden', border:'1px solid var(--border-subtle)', background:'#fff', boxShadow:'var(--shadow-card)', transition:'box-shadow var(--dur-base)' }}
                onMouseEnter={e => e.currentTarget.style.boxShadow='var(--shadow-lg)'}
                onMouseLeave={e => e.currentTarget.style.boxShadow='var(--shadow-card)'}>
                <img src={n.img} alt={n.title} style={{ width:'100%', height:180, objectFit:'cover' }} loading="lazy"
                  onError={e => { e.target.style.background='var(--blue-50)'; e.target.style.minHeight='180px' }} />
                <div style={{ padding:20, flex:1, display:'flex', flexDirection:'column', gap:10 }}>
                  <span style={{ display:'inline-flex', alignSelf:'flex-start', background: n.tagColor==='var(--blue-600)'?'var(--blue-100)':n.tagColor==='var(--teal-600)'?'var(--teal-100)':'var(--warning-bg)', color:n.tagColor, fontSize:11, fontWeight:700, borderRadius:'var(--radius-pill)', padding:'3px 10px', textTransform:'uppercase', letterSpacing:'0.04em' }}>{n.tag}</span>
                  <h3 style={{ fontFamily:'var(--font-display)', fontSize:16, fontWeight:700, color:'var(--navy-800)', lineHeight:1.35, margin:0 }}>{n.title}</h3>
                  <p style={{ fontSize:13.5, color:'var(--text-muted)', lineHeight:1.6, margin:0, flex:1 }}>{n.excerpt}</p>
                  <div style={{ display:'flex', justifyContent:'space-between', fontSize:12, color:'var(--text-faint)', paddingTop:8, borderTop:'1px solid var(--border-subtle)' }}>
                    <span>{n.date}</span><span>{n.readTime}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
          <style>{`@media(max-width:900px){.news-grid{grid-template-columns:repeat(2,1fr)!important}}@media(max-width:540px){.news-grid{grid-template-columns:1fr!important}}`}</style>
        </div>
      </section>
    </>
  )
}
