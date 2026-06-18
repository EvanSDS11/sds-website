import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { IMG_PFAS_MAP, IMG_PFAS_ARTICLE_HERO, IMG_PFAS_1, IMG_PFAS_4, ICON_LINKEDIN, ICON_TWITTER, ICON_FACEBOOK } from '../assets'

export default function PFASArticle() {
  return (
    <>
      <Helmet>
        <title>PFAS in Safety Data Sheets: REACH Compliance Analysis | SDS Manager</title>
        <meta name="description" content="An analysis of PFAS substances documented across 43 countries in Safety Data Sheets, with focus on REACH compliance obligations." />
      </Helmet>
      <div style={{ maxWidth:820, margin:'0 auto', padding:'80px var(--gutter) 100px' }}>
        {/* Breadcrumb */}
        <div style={{ display:'flex', gap:8, fontSize:13, color:'var(--text-muted)', marginBottom:24 }}>
          <Link to="/us/" style={{ color:'var(--blue-600)', textDecoration:'none' }}>Home</Link>
          <span>/</span>
          <Link to="/us/chemical-hse-news/" style={{ color:'var(--blue-600)', textDecoration:'none' }}>Chemical & HSE News</Link>
          <span>/</span>
          <span>PFAS in Safety Data Sheets</span>
        </div>

        {/* Category tag */}
        <span style={{ background:'var(--blue-100)', color:'var(--blue-700)', fontSize:12, fontWeight:700, borderRadius:'var(--radius-pill)', padding:'4px 12px', letterSpacing:'0.04em', textTransform:'uppercase' }}>REACH Compliance</span>

        <h1 style={{ fontFamily:'var(--font-display)', fontSize:'clamp(1.75rem,4vw,2.5rem)', fontWeight:800, color:'var(--navy-800)', letterSpacing:'-0.02em', margin:'20px 0 16px', lineHeight:1.2 }}>
          PFAS in Safety Data Sheets: A Compliance Challenge Across 43 Countries
        </h1>

        {/* Author + date */}
        <div style={{ display:'flex', alignItems:'center', gap:14, marginBottom:32, paddingBottom:24, borderBottom:'1px solid var(--border-subtle)' }}>
          <div style={{ width:44, height:44, borderRadius:999, background:'var(--blue-600)', display:'grid', placeItems:'center', color:'#fff', fontWeight:700, fontSize:15, fontFamily:'var(--font-display)' }}>SM</div>
          <div>
            <div style={{ fontWeight:700, color:'var(--navy-800)', fontSize:15 }}>SDS Manager Editorial Team</div>
            <div style={{ fontSize:13, color:'var(--text-muted)' }}>June 2026 · 8 min read</div>
          </div>
          {/* Social share */}
          <div style={{ marginLeft:'auto', display:'flex', gap:10 }}>
            {[
              { src:ICON_LINKEDIN, href:'https://www.linkedin.com/company/sdsmanager', label:'LinkedIn' },
              { src:ICON_TWITTER,  href:'https://twitter.com/sdsmanager',              label:'Twitter' },
              { src:ICON_FACEBOOK, href:'https://www.facebook.com/sdsmanager',         label:'Facebook' },
            ].map(s => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer"
                style={{ width:36, height:36, borderRadius:8, background:'var(--gray-100)', display:'grid', placeItems:'center', border:'1px solid var(--border-subtle)', transition:'background var(--dur-fast)' }}
                onMouseEnter={e => e.currentTarget.style.background='var(--blue-100)'}
                onMouseLeave={e => e.currentTarget.style.background='var(--gray-100)'}>
                <img src={s.src} alt={s.label} width={17} height={17} style={{ width:17, height:17, objectFit:'contain' }} />
              </a>
            ))}
          </div>
        </div>

        {/* Hero image — real CMS image from manifest */}
        <img src={IMG_PFAS_ARTICLE_HERO} alt="PFAS compliance analysis"
          style={{ width:'100%', borderRadius:'var(--radius-xl)', marginBottom:36, objectFit:'cover', maxHeight:400 }}
          onError={e => e.target.style.display='none'} />

        {/* Article body */}
        <div style={{ fontSize:17, lineHeight:1.8, color:'var(--text-body)' }}>
          <p style={{ marginBottom:20 }}>
            Per- and polyfluoroalkyl substances (PFAS) represent one of the most pressing chemical compliance challenges facing safety managers today. Our analysis of Safety Data Sheets across <strong>43 countries</strong> reveals the scale of this challenge — and what organizations need to do to stay compliant under REACH and emerging global frameworks.
          </p>

          <h2 style={{ fontFamily:'var(--font-display)', fontSize:'1.5rem', fontWeight:800, color:'var(--navy-800)', margin:'32px 0 14px', letterSpacing:'-0.01em' }}>
            A Compliance Challenge Across 43 Countries
          </h2>

          {/* The uploaded PFAS world map image */}
          <figure style={{ margin:'28px 0' }}>
            <img src="/pfas-world-map.png" alt="PFAS compliance challenge across 43 countries — world map showing document volumes"
              style={{ width:'100%', borderRadius:'var(--radius-lg)', border:'1px solid var(--border-subtle)', boxShadow:'var(--shadow-md)' }} />
            <figcaption style={{ fontSize:12.5, color:'var(--text-muted)', marginTop:10, textAlign:'center' }}>
              Source: PFAS infographic world map PAS document volume, single-color gradient.
            </figcaption>
          </figure>

          <p style={{ marginBottom:20 }}>
            The United States leads with <strong>9,805 PFAS-related SDS documents</strong>, followed by Norway (1,629), Vietnam (680), Canada (376), and Australia (312). The wide geographic spread confirms that PFAS exposure is a global compliance issue — not a regional one.
          </p>

          {/* Supporting CMS image 1 */}
          {IMG_PFAS_1 && (
            <img src={IMG_PFAS_1} alt="PFAS analysis chart 1"
              style={{ width:'100%', borderRadius:'var(--radius-lg)', margin:'28px 0', objectFit:'cover' }}
              onError={e => e.target.style.display='none'} />
          )}

          <h2 style={{ fontFamily:'var(--font-display)', fontSize:'1.5rem', fontWeight:800, color:'var(--navy-800)', margin:'32px 0 14px', letterSpacing:'-0.01em' }}>
            REACH Obligations for PFAS
          </h2>
          <p style={{ marginBottom:20 }}>
            Under REACH, PFAS substances appearing on the SVHC Candidate List must be communicated throughout the supply chain whenever they exceed 0.1% w/w in articles. Safety Data Sheets are the primary mechanism for this communication — and they must be accurate, up to date, and compliant with the latest GHS revision.
          </p>
          <p style={{ marginBottom:20 }}>
            SDS Manager automatically cross-references your chemical library against the ECHA Candidate List, flagging any PFAS substances that may trigger new disclosure obligations. Our platform tracks over <strong>17 million Safety Data Sheets</strong> and updates them as regulations change.
          </p>

          {/* Supporting CMS image 4 */}
          {IMG_PFAS_4 && (
            <img src={IMG_PFAS_4} alt="PFAS compliance data"
              style={{ width:'100%', borderRadius:'var(--radius-lg)', margin:'28px 0', objectFit:'cover' }}
              onError={e => e.target.style.display='none'} />
          )}

          <h2 style={{ fontFamily:'var(--font-display)', fontSize:'1.5rem', fontWeight:800, color:'var(--navy-800)', margin:'32px 0 14px', letterSpacing:'-0.01em' }}>
            What Safety Managers Should Do Now
          </h2>
          <ul style={{ paddingLeft:20, marginBottom:24, display:'flex', flexDirection:'column', gap:10 }}>
            {['Audit your SDS library for PFAS-containing substances using CAS number cross-referencing','Check every PFAS substance against the current ECHA Candidate List','Ensure SDS Section 15 (Regulatory information) is updated with current REACH status','Implement automatic revision monitoring so SDS changes propagate instantly','Train workers on PFAS hazards as documented in SDS Sections 2, 7, and 8'].map(item => (
              <li key={item} style={{ display:'flex', gap:10, alignItems:'flex-start' }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--teal-600)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink:0, marginTop:3 }}><path d="M20 6 9 17l-5-5"/></svg>
                {item}
              </li>
            ))}
          </ul>

          {/* CTA box */}
          <div style={{ background:'var(--blue-50)', border:'1px solid var(--blue-200)', borderRadius:'var(--radius-xl)', padding:32, margin:'36px 0', textAlign:'center' }}>
            <h3 style={{ fontFamily:'var(--font-display)', fontWeight:800, color:'var(--navy-800)', fontSize:'1.25rem', marginBottom:12 }}>Check your PFAS exposure right now</h3>
            <p style={{ color:'var(--text-muted)', marginBottom:20, fontSize:15 }}>SDS Manager cross-references your library against ECHA restricted substance lists automatically.</p>
            <Link to="/us/signup/" className="btn btn-primary btn-lg">Start Free Trial</Link>
          </div>
        </div>

        {/* Tags */}
        <div style={{ display:'flex', gap:8, flexWrap:'wrap', marginTop:40, paddingTop:28, borderTop:'1px solid var(--border-subtle)' }}>
          {['PFAS','REACH','GHS','Chemical Compliance','Safety Data Sheets','ECHA','EU Regulation'].map(t => (
            <span key={t} style={{ fontSize:12.5, fontWeight:600, color:'var(--blue-600)', background:'var(--blue-50)', borderRadius:'var(--radius-pill)', padding:'4px 12px', border:'1px solid var(--blue-200)' }}>{t}</span>
          ))}
        </div>
      </div>
    </>
  )
}
