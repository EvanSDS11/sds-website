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
      <div style={{ maxWidth:'var(--container-max)', margin:'0 auto', padding:'64px var(--gutter) 32px' }}>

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
                <span key={b} style={{ fontSize:11, fontWeight:700, color:'rgba(255,255,255,.7)', border:'1px solid rgba(255,255,255,.2)', borderRadius:'var(--radius-pill)', padding:'4px 10px' }}>
                  🔒 {b}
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
          <div style={{ fontSize:13.5, color:'var(--text-on-dark-muted)' }}>
            📍 <strong style={{ color:'#fff' }}>SDS Manager Inc.</strong> · 1151 Walker Rd #425, Dover, DE 19904, United States
          </div>
          <div style={{ fontSize:13.5, color:'var(--text-on-dark-muted)' }}>
            📞 <a href="tel:+12523709657" style={{ color:'#fff', textDecoration:'none' }}>+1 252 370 9657</a>
          </div>
          <div style={{ fontSize:13.5, color:'var(--text-on-dark-muted)' }}>
            ✉️ <a href="mailto:info@sdsmanager.com" style={{ color:'#fff', textDecoration:'none' }}>info@sdsmanager.com</a>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{ borderTop:'1px solid var(--border-on-dark)', paddingTop:20, display:'flex', justifyContent:'space-between', alignItems:'center', flexWrap:'wrap', gap:12 }}>
          <div style={{ display:'flex', gap:20, flexWrap:'wrap' }}>
            {['Privacy Policy','Terms & Conditions','Certifications','Service Fulfillment Policy'].map(l => (
              <span key={l} style={{ color:'var(--text-on-dark-muted)', fontSize:13, cursor:'pointer' }}
                onMouseEnter={e => e.currentTarget.style.color='#fff'}
                onMouseLeave={e => e.currentTarget.style.color='var(--text-on-dark-muted)'}>{l}</span>
            ))}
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
