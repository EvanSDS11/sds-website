import { Link } from 'react-router-dom'
import { useLocale } from '../LocaleContext'
import { Logo } from './Logo'
import { ICON_FACEBOOK, ICON_TWITTER, ICON_LINKEDIN, ISO_27001, LOGO_YELLOW_WHITE } from '../assets'

const SOLUTIONS = [
  ['SDS Management',             '/us/'],
  ['DirectSDS — Distribution',   '/us/sds-distribution/'],
  ['ExactSDS — Authoring',       '/us/sds-authoring/'],
  ['Chemical Inventory',         '/us/chemical-inventory-management/'],
  ['EHS Software',               '/us/ehs-software/'],
  ['Risk Assessment',            '/us/risk-assessment/'],
]
const FREE_TOOLS = [
  ['SDS Search (17M+)',          '/us/search/'],
  ['Free SDS Management',        '/us/free-sds-management-software/'],
  ['Secondary Container Labels', '/us/create-secondary-container-label/'],
  ['Transport Label Generator',  '/us/transport-label-generator/'],
]
const COMPANY = [
  ['About Us',        '/us/about-us/'],
  ['Our Team',        '/us/team/'],
  ['Contact Us',      '/us/contact-us/'],
  ['Certifications',  '/us/certifications/'],
  ['Partner Program', '/us/about-us/'],
  ['API',             '/us/features/'],
]
const RESOURCES = [
  ['SDS Articles',        '/us/sds-management-articles/'],
  ['Chemical & HSE News', '/us/chemical-hse-news/'],
  ['Content Library',     '/us/content-library/'],
  ['Customer Stories',    '/us/customer-stories/'],
  ['FAQ',                 '/us/faq/'],
]

const linkHover = { color:'#fff' }
const linkBase  = { color:'var(--text-on-dark-muted)', fontSize:14, textDecoration:'none', display:'block', padding:'4px 0', transition:'color var(--dur-fast)' }

export default function Footer() {
  const { t, code } = useLocale()
  return (
    <footer style={{ background:'var(--navy-900)', color:'#fff' }}>
      <div style={{ width:'100%', maxWidth:'var(--container-max)', margin:'0 auto', padding:'64px var(--gutter) 32px' }}>

        {/* Main grid */}
        <div style={{ display:'grid', gridTemplateColumns:'1.6fr 1fr 1fr 1fr 1fr', gap:36, marginBottom:48 }} className="footer-main-grid">

          {/* Brand col */}
          <div>
            {/* Real logo image on dark background */}
            <img src={LOGO_YELLOW_WHITE} alt="SDS Manager" height={42} style={{ height:42, width:'auto', marginBottom:18 }}
              onError={e => { e.target.style.display='none' }} />
            <p style={{ color:'var(--text-on-dark-muted)', fontSize:14, lineHeight:1.65, marginBottom:20, maxWidth:270 }}>
              {t('footer_desc')}
            </p>
            {/* Social icons — real uploaded files */}
            <div style={{ display:'flex', gap:12, marginBottom:20 }}>
              {[
                { src:ICON_FACEBOOK, label:'Facebook',  href:'https://www.facebook.com/sdsmanager' },
                { src:ICON_TWITTER,  label:'Twitter',   href:'https://twitter.com/sdsmanager' },
                { src:ICON_LINKEDIN, label:'LinkedIn',  href:'https://www.linkedin.com/company/sdsmanager' },
              ].map(s => (
                <a key={s.label} href={s.href} target="_blank" rel="noreferrer"
                  style={{ width:36, height:36, borderRadius:8, background:'rgba(255,255,255,.1)', display:'grid', placeItems:'center', border:'1px solid rgba(255,255,255,.15)', transition:'background var(--dur-fast)' }}
                  onMouseEnter={e => e.currentTarget.style.background='rgba(255,255,255,.2)'}
                  onMouseLeave={e => e.currentTarget.style.background='rgba(255,255,255,.1)'}>
                  <img src={s.src} alt={s.label} width={18} height={18} style={{ width:18, height:18, objectFit:'contain', filter:'brightness(10)' }} />
                </a>
              ))}
            </div>
            {/* ISO badges */}
            <div style={{ display:'flex', gap:8, flexWrap:'wrap' }}>
              {['ISO 27001','ISO 27017','ISO 27018','ISO 9001'].map(b => (
                <span key={b} style={{ fontSize:11, fontWeight:700, color:'rgba(255,255,255,.7)', border:'1px solid rgba(255,255,255,.2)', borderRadius:'var(--radius-pill)', padding:'4px 10px', display:'inline-flex', alignItems:'center', gap:5 }}>
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                  {b}
                </span>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {[
            { title:t('footer_solutions'),   links:SOLUTIONS },
            { title:t('footer_free_tools'),  links:FREE_TOOLS },
            { title:t('footer_resources'),   links:RESOURCES },
            { title:t('footer_company'),     links:COMPANY },
          ].map(col => (
            <div key={col.title}>
              <h4 style={{ color:'#fff', fontSize:14, fontWeight:700, marginBottom:14, fontFamily:'var(--font-display)', letterSpacing:'0.02em' }}>{col.title}</h4>
              {col.links.map(([label, to]) => (
                <Link key={label} to={to} style={linkBase}
                  onMouseEnter={e => e.currentTarget.style.color='#fff'}
                  onMouseLeave={e => e.currentTarget.style.color='var(--text-on-dark-muted)'}>
                  {label}
                </Link>
              ))}
            </div>
          ))}
        </div>

        {/* Contact row */}
        <div style={{ borderTop:'1px solid var(--border-on-dark)', paddingTop:24, paddingBottom:16, display:'flex', gap:32, flexWrap:'wrap' }}>
          <div style={{ fontSize:13.5, color:'var(--text-on-dark-muted)', display:'flex', alignItems:'center', gap:8 }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{flexShrink:0}}><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
            <strong style={{ color:'#fff' }}>SDS Manager Inc.</strong> · 1151 Walker Rd #425, Dover, DE 19904, United States
          </div>
          <div style={{ fontSize:13.5, color:'var(--text-on-dark-muted)', display:'flex', alignItems:'center', gap:8 }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{flexShrink:0}}><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.14 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.05 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21 17z"/></svg>
            <a href="tel:+12523709657" style={{ color:'#fff', textDecoration:'none' }}>+1 252 370 9657</a>
          </div>
          <div style={{ fontSize:13.5, color:'var(--text-on-dark-muted)', display:'flex', alignItems:'center', gap:8 }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{flexShrink:0}}><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
            <a href="mailto:info@sdsmanager.com" style={{ color:'#fff', textDecoration:'none' }}>info@sdsmanager.com</a>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{ borderTop:'1px solid var(--border-on-dark)', paddingTop:20, display:'flex', justifyContent:'space-between', alignItems:'center', flexWrap:'wrap', gap:12 }}>
          <div style={{ display:'flex', gap:20, flexWrap:'wrap' }}>
            {[
              ['Privacy Policy',             'https://sdsmanager.com/us/privacy-policy/'],
              ['Terms & Conditions',          'https://sdsmanager.com/us/terms-and-conditions/'],
              ['Certifications',              '/us/certifications/'],
              ['Service Fulfillment Policy',  'https://sdsmanager.com/us/service-fulfillment-policy/'],
            ].map(([label, href]) => {
              const isExt = href.startsWith('http')
              return isExt
                ? <a key={label} href={href} target="_blank" rel="noreferrer"
                    style={{ color:'var(--text-on-dark-muted)', fontSize:13, textDecoration:'none' }}
                    onMouseEnter={e => e.currentTarget.style.color='#fff'}
                    onMouseLeave={e => e.currentTarget.style.color='var(--text-on-dark-muted)'}>{label}</a>
                : <Link key={label} to={href}
                    style={{ color:'var(--text-on-dark-muted)', fontSize:13, textDecoration:'none' }}
                    onMouseEnter={e => e.currentTarget.style.color='#fff'}
                    onMouseLeave={e => e.currentTarget.style.color='var(--text-on-dark-muted)'}>{label}</Link>
            })}
          </div>
          <span style={{ color:'var(--text-on-dark-muted)', fontSize:13 }}>©2026 SDS Manager Inc. {t('footer_desc').includes('2026') ? '' : ''} {t('footer_rights')}</span>
        </div>
      </div>

      <style>{`
        .footer-main-grid { grid-template-columns: 1.6fr 1fr 1fr 1fr 1fr; }
        @media(max-width:1024px){ .footer-main-grid { grid-template-columns: 1fr 1fr 1fr; } .footer-main-grid > div:first-child { grid-column: 1 / -1; } }
        @media(max-width:640px){ .footer-main-grid { grid-template-columns: 1fr 1fr; } }
        @media(max-width:400px){ .footer-main-grid { grid-template-columns: 1fr; } }
      `}</style>
    </footer>
  )
}
