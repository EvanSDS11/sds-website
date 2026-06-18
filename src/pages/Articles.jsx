import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'

/* All 13 articles from sds_deep_extracted_data.json */
const ARTICLES = [
  { slug:'sds-validation-manual-vs-ai', cat:'SDS Management', date:'Jun 04, 2026',
    img:'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=560&h=315&fit=crop',
    title:'SDS Validation: What It Is & How AI Fixes It',
    excerpt:"OSHA cited 2,888 HazCom violations in FY2024. Learn what SDS validation covers and how AI in SDS Manager fixes what manual processes miss." },
  { slug:'how-long-must-a-safety-data-sheet-be-kept', cat:'SDS Compliance', date:'Apr 03, 2026',
    img:'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=560&h=315&fit=crop',
    title:'How Long Must a Safety Data Sheet Be Kept',
    excerpt:"The legal requirement for how long to keep a safety data sheet explained — what OSHA's 30-year rule actually covers, and your practical compliance options." },
  { slug:'ehs-compliance-trends-beyond-regulation-to-business-resilience', cat:'EHS Trends', date:'Mar 27, 2026',
    img:'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=560&h=315&fit=crop',
    title:'EHS Compliance Trends 2026: Beyond Regulation to Business Resilience',
    excerpt:"EHS compliance 2026: from paperwork to resilience. Learn how targeted enforcement, AI governance, and PFAS deadlines reshape safety strategy." },
  { slug:'ppe-for-head-protection-hard-hats', cat:'PPE & Safety', date:'Mar 10, 2026',
    img:'https://images.unsplash.com/photo-1504148455328-c376907d081c?w=560&h=315&fit=crop',
    title:'PPE for Head Protection: Hard Hats',
    excerpt:"Protect your workers and maintain OSHA compliance. Everything you need to know about hard hats including ANSI classes and replacement schedules." },
  { slug:'handling-damaged-or-defective-ppe', cat:'PPE & Safety', date:'Feb 22, 2026',
    img:'https://images.unsplash.com/photo-1530026405186-ed1f139313f8?w=560&h=315&fit=crop',
    title:'Handling Damaged or Defective PPE: A Guide to Inspection and Replacement',
    excerpt:"Discover what to do if PPE is damaged. Covers identifying defective gear, legal replacement requirements, and the 4-step STOP protocol." },
  { slug:'osha-violation-types-fines-penalties', cat:'OSHA Compliance', date:'Feb 08, 2026',
    img:'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=560&h=315&fit=crop',
    title:'OSHA Violation Types, Fines & Penalties (2026 Guide)',
    excerpt:"Understand all 6 types of OSHA violations, from de minimis to willful. Includes 2026 penalty tables, employer rights, and compliance tips." },
  { slug:'proper-ppe-for-welding', cat:'PPE & Safety', date:'Jan 28, 2026',
    img:'https://images.unsplash.com/photo-1621905251918-48416bd8575a?w=560&h=315&fit=crop',
    title:'Selecting Proper PPE for Welding: A Guide to Industry Standards',
    excerpt:"How to select the right welding PPE — from respiratory protection to face shields — aligned with OSHA and ANSI standards." },
  { slug:'acetic-acid-uses-dangers-safe-handling-tips', cat:'Chemical Guide', date:'Jan 14, 2026',
    img:'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=560&h=315&fit=crop',
    title:'Acetic Acid: Uses, Dangers & Safe Handling Tips',
    excerpt:"A comprehensive guide to acetic acid safety — chemical properties, OSHA PEL, GHS hazard classification, PPE requirements, and first aid procedures." },
  { slug:'what-are-hexanes-dangers-of-hexane', cat:'Chemical Guide', date:'Dec 18, 2025',
    img:'https://images.unsplash.com/photo-1564325724739-bae0bd08762c?w=560&h=315&fit=crop',
    title:'Hexane: Properties, Dangers, and Safe Handling Guide',
    excerpt:"Everything safety managers need to know about hexane — physical properties, health hazards, OSHA STEL limits, and engineering controls." },
  { slug:'sodium-hypochlorite-safety-handling-common-uses', cat:'Chemical Guide', date:'Dec 05, 2025',
    img:'https://images.unsplash.com/photo-1576086213369-97a306d36557?w=560&h=315&fit=crop',
    title:'Sodium Hypochlorite (Bleach): Safety, Handling & Common Uses',
    excerpt:"Bleach contains one of the most widely used hazardous chemicals in the world. Learn the real risks, safe handling, and what never to mix it with." },
  { slug:'how-to-improve-warehouse-safety', cat:'Workplace Safety', date:'Nov 18, 2025',
    img:'https://images.unsplash.com/photo-1553413077-190dd305871c?w=560&h=315&fit=crop',
    title:'How to Improve Warehouse Safety in 2026',
    excerpt:"12 practical strategies for warehouse safety improvement — from chemical management and forklift traffic to lighting, ergonomics, and audit trails." },
  { slug:'osha-recordkeeping-guide-to-forms-300-300a-301', cat:'OSHA Compliance', date:'Nov 03, 2025',
    img:'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=560&h=315&fit=crop',
    title:'OSHA Recordkeeping: A Guide to Forms 300, 300A, and 301',
    excerpt:"What OSHA Forms 300, 300A, and 301 are, when to complete them, how to use the data to find trends, and how to avoid the most common recording errors." },
  { slug:'process-hazard-analysis-osha-requirements', cat:'Chemical Safety', date:'Jun 11, 2026',
    img:'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=560&h=315&fit=crop',
    title:'Process Hazard Analysis: Types, Methods, and OSHA Requirements',
    excerpt:"A compliance requirement under OSHA's PSM standard — who must conduct a PHA, what it must include, and how revalidation and recordkeeping requirements work." },
]

const CAT_COLORS = {
  'SDS Management':'var(--blue-600)', 'SDS Compliance':'var(--blue-600)',
  'EHS Trends':'var(--teal-600)', 'PPE & Safety':'var(--warning)',
  'OSHA Compliance':'var(--danger)', 'Chemical Guide':'var(--navy-600)',
  'Workplace Safety':'var(--teal-600)', 'Chemical Safety':'var(--navy-600)',
}
const CAT_BG = {
  'SDS Management':'var(--blue-100)', 'SDS Compliance':'var(--blue-100)',
  'EHS Trends':'var(--teal-100)', 'PPE & Safety':'var(--yellow-100)',
  'OSHA Compliance':'var(--danger-bg)', 'Chemical Guide':'var(--blue-50)',
  'Workplace Safety':'var(--teal-100)', 'Chemical Safety':'var(--blue-50)',
}

export default function Articles() {
  return (
    <>
      <Helmet>
        <title>SDS Management & Workplace Safety Articles | SDS Manager</title>
        <meta name="description" content="Expert articles on SDS management, OSHA compliance, chemical safety, PPE, and EHS best practices from the SDS Manager editorial team." />
      </Helmet>

      {/* Hero */}
      <div style={{ background:'linear-gradient(180deg,var(--blue-50) 0%,#fff 70%)', padding:'72px var(--gutter) 32px' }}>
        <div className="container" style={{ textAlign:'center', maxWidth:640 }}>
          <p className="ds-overline" style={{ marginBottom:12 }}>SDS Manager Blog</p>
          <h1 style={{ fontFamily:'var(--font-display)', fontSize:'clamp(1.875rem,4vw,2.625rem)', fontWeight:800, color:'var(--navy-800)', marginBottom:14, letterSpacing:'-0.02em', lineHeight:1.15 }}>
            SDS Management and Workplace Safety Articles
          </h1>
          <p style={{ fontSize:17, color:'var(--text-muted)', lineHeight:1.65 }}>Expert guides on SDS compliance, OSHA regulations, chemical safety, and EHS best practices.</p>
        </div>

        {/* Search bar */}
        <div style={{ maxWidth:560, margin:'28px auto 0', display:'flex', alignItems:'center', gap:8, background:'#fff', border:'1.5px solid var(--border-subtle)', borderRadius:'var(--radius-lg)', padding:'8px 8px 8px 16px', boxShadow:'var(--shadow-sm)' }}>
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="var(--gray-400)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink:0 }}><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
          <input placeholder="Search articles…" style={{ flex:1, border:'none', outline:'none', fontSize:15, background:'transparent', color:'var(--text-body)' }} />
          <button style={{ background:'var(--gray-100)', border:'1px solid var(--border-subtle)', borderRadius:'var(--radius-md)', padding:'7px 12px', cursor:'pointer', display:'flex', alignItems:'center', gap:6, fontSize:13, fontWeight:600, color:'var(--text-muted)', fontFamily:'var(--font-body)' }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" y1="6" x2="20" y2="6"/><line x1="8" y1="12" x2="16" y2="12"/><line x1="11" y1="18" x2="13" y2="18"/></svg>
            Filter
          </button>
        </div>
      </div>

      {/* Grid */}
      <section style={{ background:'#fff', padding:'40px var(--gutter) 80px' }}>
        <div className="container">
          <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:28 }} className="articles-grid">
            {ARTICLES.map(article => (
              <Link key={article.slug}
                to={`/us/sds-management-articles/${article.slug}`}
                style={{ textDecoration:'none', display:'flex', flexDirection:'column' }}>
                <article
                  style={{ display:'flex', flexDirection:'column', height:'100%', borderRadius:'var(--radius-xl)', overflow:'hidden', border:'1px solid var(--border-subtle)', background:'#fff', boxShadow:'var(--shadow-card)', transition:'all var(--dur-base)', cursor:'pointer' }}
                  onMouseEnter={e=>{ e.currentTarget.style.transform='translateY(-4px)'; e.currentTarget.style.boxShadow='var(--shadow-lg)' }}
                  onMouseLeave={e=>{ e.currentTarget.style.transform='none'; e.currentTarget.style.boxShadow='var(--shadow-card)' }}>

                  {/* Image with SDS Manager badge overlay */}
                  <div style={{ position:'relative', overflow:'hidden' }}>
                    <img src={article.img} alt={article.title}
                      style={{ width:'100%', aspectRatio:'16/9', objectFit:'cover', display:'block', transition:'transform 0.4s' }}
                      loading="lazy"
                      onMouseEnter={e=>e.target.style.transform='scale(1.04)'}
                      onMouseLeave={e=>e.target.style.transform='scale(1)'}
                      onError={e=>{ e.target.parentElement.style.background='var(--blue-50)'; e.target.style.display='none'; e.target.parentElement.style.minHeight='180px' }} />
                    {/* SDS Manager badge — top left, matches screenshot */}
                    <div style={{ position:'absolute', top:10, left:10, background:'rgba(255,255,255,.95)', borderRadius:8, padding:'5px 9px', display:'flex', alignItems:'center', gap:6, boxShadow:'0 2px 8px rgba(0,0,0,.12)' }}>
                      <svg width="14" height="14" viewBox="0 0 56 56" fill="none"><g transform="translate(28 22) rotate(45)"><rect x="-15" y="-15" width="13" height="13" rx="3" fill="#0F1F3D"/><rect x="2" y="-15" width="13" height="13" rx="3" fill="#F5A623"/><rect x="-15" y="2" width="13" height="13" rx="3" fill="#2756C5"/><rect x="2" y="2" width="13" height="13" rx="3" fill="#00B4A6"/></g><path d="M14 40 L24 50 L44 28" stroke="#2756C5" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/></svg>
                      <span style={{ fontSize:8.5, fontWeight:800, color:'var(--navy-800)', letterSpacing:'0.05em', lineHeight:1 }}>SDS MANAGER</span>
                    </div>
                    {/* Category on image bottom */}
                    <div style={{ position:'absolute', bottom:0, left:0, right:0, background:'linear-gradient(to top, rgba(10,21,41,.72), transparent)', padding:'24px 14px 10px' }}>
                      <span style={{ display:'inline-block', background:CAT_COLORS[article.cat]||'var(--blue-600)', color:'#fff', fontSize:10.5, fontWeight:700, borderRadius:'var(--radius-pill)', padding:'3px 10px', letterSpacing:'0.05em', textTransform:'uppercase' }}>{article.cat}</span>
                    </div>
                  </div>

                  {/* Body */}
                  <div style={{ padding:'18px 18px 20px', flex:1, display:'flex', flexDirection:'column', gap:10 }}>
                    <h2 style={{ fontFamily:'var(--font-display)', fontSize:16.5, fontWeight:700, color:'var(--navy-800)', lineHeight:1.35, margin:0 }}>{article.title}</h2>
                    <p style={{ fontSize:13.5, color:'var(--text-muted)', lineHeight:1.65, flex:1, margin:0 }}>{article.excerpt}</p>
                    <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', paddingTop:12, borderTop:'1px solid var(--border-subtle)', marginTop:'auto' }}>
                      <span style={{ fontSize:12, color:'var(--text-faint)' }}>{article.date}</span>
                      <span style={{ fontSize:13.5, color:'var(--blue-600)', fontWeight:600, display:'inline-flex', alignItems:'center', gap:4, transition:'gap var(--dur-fast)' }}>
                        Read More
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                      </span>
                    </div>
                  </div>
                </article>
              </Link>
            ))}
          </div>
          <style>{`@media(max-width:900px){.articles-grid{grid-template-columns:repeat(2,1fr)!important}}@media(max-width:540px){.articles-grid{grid-template-columns:1fr!important}}`}</style>

          {/* Load more */}
          <div style={{ textAlign:'center', marginTop:48 }}>
            <button className="btn btn-secondary btn-lg">Load more articles</button>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ background:'var(--blue-600)', padding:'64px var(--gutter)', textAlign:'center' }}>
        <h2 style={{ fontFamily:'var(--font-display)', fontSize:'2rem', fontWeight:800, color:'#fff', marginBottom:14 }}>Ready to get started?</h2>
        <p style={{ fontSize:17, color:'rgba(255,255,255,.82)', marginBottom:28, maxWidth:480, margin:'0 auto 28px' }}>Join 10,000+ safety managers who trust SDS Manager for chemical compliance.</p>
        <Link to="/us/signup/" className="btn btn-white btn-lg">Start Free Trial</Link>
      </section>
    </>
  )
}
