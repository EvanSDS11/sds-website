import { useState, useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Logo } from './Logo'
import { useLocale } from '../LocaleContext'

const linkS = (on) => ({
  display:'inline-flex', alignItems:'center', gap:5,
  padding:'8px 13px', borderRadius:'var(--radius-pill)',
  fontSize:14.5, fontWeight:600, cursor:'pointer',
  color: on ? 'var(--blue-600)' : 'var(--text-strong)',
  background: on ? 'var(--blue-50)' : 'transparent',
  border:'none', fontFamily:'var(--font-body)', textDecoration:'none',
  whiteSpace:'nowrap', transition:'all var(--dur-fast)',
})

const NAV_ICONS = {
  shield:   <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--blue-600)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
  alert:    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--blue-600)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>,
  clipboard:<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--blue-600)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/><rect x="9" y="3" width="6" height="4" rx="1" ry="1"/><path d="M9 12l2 2 4-4"/></svg>,
  risk:     <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--blue-600)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>,
  file:     <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--blue-600)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>,
  inventory:<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--blue-600)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>,
  send:     <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--blue-600)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>,
  edit:     <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--blue-600)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>,
  search:   <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--blue-600)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>,
  gift:     <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--blue-600)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 12 20 22 4 22 4 12"/><rect x="2" y="7" width="20" height="5"/><path d="M12 22V7"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/></svg>,
  tag:      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--blue-600)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/></svg>,
  truck:    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--blue-600)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>,
}
const SOLUTIONS = {
  EHS:[
    {icon:NAV_ICONS.shield,   title:'EHS Overview',         desc:'Connected EHS platform.',            to:'/us/ehs-software/'},
    {icon:NAV_ICONS.alert,    title:'Incident Management',  desc:'Report and resolve every incident.', to:'/us/ehs-software/incident-management-software/'},
    {icon:NAV_ICONS.clipboard,title:'Audit & Inspection',   desc:'Mobile checklists, auto CAPA.',      to:'/us/ehs-software/audit-inspection-software/'},
    {icon:NAV_ICONS.risk,     title:'Risk Management',      desc:'Identify and control hazards.',       to:'/us/ehs-software/risk-management-software/'},
  ],
  'Chemical Management':[
    {icon:NAV_ICONS.file,     title:'SDS Management',       desc:'Centralised always-current library.', to:'/us/'},
    {icon:NAV_ICONS.inventory,title:'Chemical Inventory',   desc:'Track every container, every site.',  to:'/us/chemical-inventory-management/'},
    {icon:NAV_ICONS.send,     title:'DirectSDS Distribution',desc:'Automated SDS delivery.',            to:'/us/sds-distribution/'},
    {icon:NAV_ICONS.edit,     title:'ExactSDS Authoring',   desc:'AI-powered SDS creation.',            to:'/us/sds-authoring/'},
  ],
}
const FREE_TOOLS=[
  {icon:NAV_ICONS.search,title:'SDS Search',                desc:'17M+ Safety Data Sheets',            to:'/us/search/'},
  {icon:NAV_ICONS.gift,  title:'Free SDS Management',       desc:'Up to 200 SDS, free forever',        to:'/us/free-sds-management-software/'},
  {icon:NAV_ICONS.tag,   title:'Secondary Container Labels',desc:'GHS label generator',                to:'/us/create-secondary-container-label/'},
  {icon:NAV_ICONS.truck, title:'Transport Label Generator', desc:'GHS-compliant shipping labels',      to:'/us/transport-label-generator/'},
]
const ABOUT_LINKS=[
  {title:'About Us',to:'/us/about-us/'},
  {title:'Our Team',to:'/us/team/'},
  {title:'Contact Us',to:'/us/contact-us/'},
  {title:'Certifications',to:'/us/certifications/'},
]
const RESOURCE_LINKS=[
  {title:'SDS Management Articles',to:'/us/sds-management-articles/'},
  {title:'Chemical & HSE News',to:'/us/chemical-hse-news/'},
  {title:'Content Library',to:'/us/content-library/'},
  {title:'Customer Stories',to:'/us/customer-stories/'},
  {title:'FAQ',to:'/us/faq/'},
]

/* ── 36-locale grid (Image 5) ─────────────────────────────────── */
function LocaleDropdown({ close }) {
  const { LOCALES, code, setCode } = useLocale()
  // Sort alphabetically by code
  const sorted = [...LOCALES].sort((a,b) => a.code.localeCompare(b.code))
  // Split into 3 columns
  const col = Math.ceil(sorted.length / 3)
  const cols = [sorted.slice(0,col), sorted.slice(col,col*2), sorted.slice(col*2)]

  return (
    <div style={{ padding:'20px 24px', width:400 }}>
      <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:'2px 8px' }}>
        {cols.map((c,ci) => (
          <div key={ci} style={{ display:'flex', flexDirection:'column', gap:1 }}>
            {c.map(locale => (
              <button key={locale.code}
                onClick={() => { setCode(locale.code); close() }}
                style={{ display:'flex', alignItems:'center', gap:8, padding:'7px 8px', borderRadius:8, border:'none', cursor:'pointer', textAlign:'left', fontFamily:'var(--font-body)', background:locale.code===code?'var(--blue-50)':'transparent', transition:'background var(--dur-fast)' }}
                onMouseEnter={e => e.currentTarget.style.background='var(--gray-50)'}
                onMouseLeave={e => e.currentTarget.style.background=locale.code===code?'var(--blue-50)':'transparent'}>
                <span style={{ fontSize:20 }}>{locale.flag}</span>
                <span style={{ fontSize:13, fontWeight:locale.code===code?700:500, color:locale.code===code?'var(--blue-600)':'var(--text-body)' }}>{locale.code.toUpperCase()}</span>
              </button>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

function MegaPanel({ close }) {
  const [active, setActive] = useState('EHS')
  return (
    <div style={{ display:'grid', gridTemplateColumns:'220px 1fr', gap:16, padding:18, minWidth:620 }}>
      <div style={{ display:'flex', flexDirection:'column', gap:5 }}>
        {Object.keys(SOLUTIONS).map(k=>(
          <button key={k} onMouseEnter={()=>setActive(k)}
            style={{ display:'flex', alignItems:'center', justifyContent:'space-between', gap:10, padding:'12px 13px', border:'none', borderRadius:10, cursor:'pointer', textAlign:'left', background:k===active?'var(--blue-600)':'var(--gray-50)', color:k===active?'#fff':'var(--text-strong)', fontFamily:'var(--font-body)', transition:'all var(--dur-base)', fontWeight:700, fontSize:14 }}>
            {k}
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none"><path d="M9 18l6-6-6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </button>
        ))}
      </div>
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'14px 20px' }}>
        {SOLUTIONS[active].map(s=>(
          <Link key={s.title} to={s.to} onClick={close} style={{ textDecoration:'none' }}>
            <div style={{ display:'flex', gap:10 }}
              onMouseEnter={e=>e.currentTarget.parentElement.style.background='var(--gray-50)'}
              onMouseLeave={e=>e.currentTarget.parentElement.style.background='transparent'}>
              <div style={{ width:34,height:34,borderRadius:9,background:'var(--blue-50)',display:'grid',placeItems:'center',flexShrink:0 }}>{s.icon}</div>
              <div>
                <div style={{ fontWeight:700,color:'var(--navy-800)',fontSize:13.5 }}>{s.title}</div>
                <div style={{ fontSize:12,color:'var(--text-muted)',lineHeight:1.4,marginTop:2 }}>{s.desc}</div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}

function SimpleMenu({ items, close }) {
  return (
    <div style={{ padding:14, display:'flex', flexDirection:'column', gap:2, minWidth:210 }}>
      {items.map(it=>(
        <Link key={it.title} to={it.to} onClick={close}
          style={{ display:'flex', alignItems:it.icon?'flex-start':'center', gap:9, padding:'9px 11px', borderRadius:9, textDecoration:'none' }}
          onMouseEnter={e=>e.currentTarget.style.background='var(--gray-50)'}
          onMouseLeave={e=>e.currentTarget.style.background='transparent'}>
          {it.icon && <div style={{ width:30,height:30,borderRadius:8,background:'var(--blue-50)',display:'grid',placeItems:'center',flexShrink:0 }}>{it.icon}</div>}
          <div>
            <div style={{ fontWeight:600,color:'var(--navy-800)',fontSize:13.5 }}>{it.title}</div>
            {it.desc && <div style={{ fontSize:12,color:'var(--text-muted)',marginTop:1 }}>{it.desc}</div>}
          </div>
        </Link>
      ))}
    </div>
  )
}

function TextMenu({ items, close }) {
  return (
    <div style={{ padding:14, display:'flex', flexDirection:'column', gap:2, minWidth:195 }}>
      {items.map(it=>(
        <Link key={it.title} to={it.to} onClick={close}
          style={{ padding:'9px 11px',borderRadius:9,fontWeight:600,color:'var(--navy-800)',fontSize:13.5,textDecoration:'none',display:'block' }}
          onMouseEnter={e=>e.currentTarget.style.background='var(--gray-50)'}
          onMouseLeave={e=>e.currentTarget.style.background='transparent'}>
          {it.title}
        </Link>
      ))}
    </div>
  )
}

function Drop({ open, children, right }) {
  if (!open) return null
  return (
    <div style={{ position:'absolute', top:'calc(100% + 9px)', [right?'right':'left']:'50%', transform:right?'none':'translateX(-50%)', background:'#fff', borderRadius:18, boxShadow:'var(--shadow-xl)', border:'1px solid var(--border-subtle)', zIndex:'var(--z-dropdown)', animation:'menuIn 140ms var(--ease-out)' }}>
      {children}
    </div>
  )
}

export default function Navbar() {
  const [open, setOpen] = useState(null)
  const [mobile, setMobile] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const navRef = useRef()
  const location = useLocation()
  const { code, locale, t } = useLocale()

  useEffect(() => { const fn=()=>setScrolled(window.scrollY>8); window.addEventListener('scroll',fn,{passive:true}); return ()=>window.removeEventListener('scroll',fn) }, [])
  useEffect(() => { setOpen(null); setMobile(false) }, [location.pathname])
  useEffect(() => { const fn=e=>{ if(navRef.current&&!navRef.current.contains(e.target)) setOpen(null) }; document.addEventListener('mousedown',fn); return ()=>document.removeEventListener('mousedown',fn) }, [])

  return (
    <>
      <style>{`@keyframes menuIn{from{opacity:0;transform:translateY(-6px)}to{opacity:1;transform:translateY(0)}}`}</style>
      <header ref={navRef} style={{ position:'sticky',top:0,zIndex:'var(--z-sticky)',background:'rgba(255,255,255,.93)',backdropFilter:'blur(16px)',WebkitBackdropFilter:'blur(16px)',borderBottom:'1px solid var(--border-subtle)',boxShadow:scrolled?'var(--shadow-sm)':'none',transition:'box-shadow var(--dur-base)' }}>
        <div style={{ width:'100%',maxWidth:'var(--container-max)',margin:'0 auto',padding:'0 var(--gutter)',display:'flex',alignItems:'center',height:'var(--nav-h)',gap:4 }} onMouseLeave={()=>setOpen(null)}>
          <Link to="/us/" style={{ textDecoration:'none',display:'flex',alignItems:'center',marginRight:10,flexShrink:0 }}>
            <Logo height={36} />
          </Link>

          <nav style={{ display:'flex',alignItems:'center',gap:1,flex:1 }} className="nav-desktop">
            {[['sol',t('nav_solutions'),<MegaPanel close={()=>setOpen(null)}/>],
              ['free',t('nav_free_tools'),<SimpleMenu items={FREE_TOOLS} close={()=>setOpen(null)}/>],
              ['about',t('nav_about'),<TextMenu items={ABOUT_LINKS} close={()=>setOpen(null)}/>],
              ['res',t('nav_resources'),<TextMenu items={RESOURCE_LINKS} close={()=>setOpen(null)}/>],
            ].map(([id,label,panel])=>(
              <div key={id} style={{ position:'relative' }} onMouseEnter={()=>setOpen(id)}>
                <button style={linkS(open===id)}>{label} <Chev open={open===id}/></button>
                <Drop open={open===id}>{panel}</Drop>
              </div>
            ))}
            <Link to="/us/pricing/" style={linkS(location.pathname.includes('/pricing'))}>{t('nav_pricing')}</Link>
          </nav>

          <div style={{ display:'flex',alignItems:'center',gap:8,flexShrink:0 }} className="nav-desktop">
            <a href="https://inventory.sdsmanager.com" target="_blank" rel="noreferrer"
              style={{ padding:'0 14px',height:36,borderRadius:'var(--radius-pill)',border:'1.5px solid var(--border-default)',background:'transparent',fontSize:14,fontWeight:600,color:'var(--text-strong)',cursor:'pointer',display:'inline-flex',alignItems:'center',textDecoration:'none',fontFamily:'var(--font-body)',gap:5 }}>
              {t('nav_sign_in')} <Chev/>
            </a>
            <Link to="/us/signup/"
              style={{ padding:'0 16px',height:36,borderRadius:'var(--radius-pill)',background:'var(--blue-600)',color:'#fff',fontSize:14,fontWeight:600,display:'inline-flex',alignItems:'center',textDecoration:'none',fontFamily:'var(--font-body)',transition:'background var(--dur-base)' }}
              onMouseEnter={e=>e.currentTarget.style.background='var(--blue-700)'}
              onMouseLeave={e=>e.currentTarget.style.background='var(--blue-600)'}>
              {t('nav_start_trial')}
            </Link>
            {/* Locale picker matching Image 5 */}
            <div style={{ position:'relative' }} onMouseEnter={()=>setOpen('locale')}>
              <button style={{ ...linkS(open==='locale'), padding:'0 10px', height:36, gap:6, fontSize:13.5, fontWeight:700 }}>
                {locale.flag} {code.toUpperCase()} <Chev open={open==='locale'}/>
              </button>
              <Drop open={open==='locale'} right><LocaleDropdown close={()=>setOpen(null)}/></Drop>
            </div>
          </div>

          <button onClick={()=>setMobile(true)} className="nav-mobile-btn"
            style={{ display:'none',background:'none',border:'none',cursor:'pointer',padding:8 }}>
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none"><path d="M3 12h18M3 6h18M3 18h18" stroke="var(--navy-800)" strokeWidth="2" strokeLinecap="round"/></svg>
          </button>
        </div>
        <style>{`@media(max-width:960px){.nav-desktop{display:none!important}.nav-mobile-btn{display:flex!important}}`}</style>
      </header>

      {mobile && (
        <div style={{ position:'fixed',inset:0,zIndex:'var(--z-overlay)',background:'#fff',display:'flex',flexDirection:'column',padding:24,overflowY:'auto' }}>
          <div style={{ display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:28 }}>
            <Logo height={34}/>
            <button onClick={()=>setMobile(false)} style={{ background:'none',border:'none',cursor:'pointer',padding:8 }}>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none"><path d="M18 6L6 18M6 6l12 12" stroke="var(--navy-800)" strokeWidth="2" strokeLinecap="round"/></svg>
            </button>
          </div>
          {[{l:'Solutions',to:'/us/'},{l:'Free Tools',to:'/us/search/'},{l:'Pricing',to:'/us/pricing/'},{l:'About',to:'/us/about-us/'},{l:'Resources',to:'/us/sds-management-articles/'}].map(({l,to})=>(
            <Link key={l} to={to} onClick={()=>setMobile(false)}
              style={{ textAlign:'left',padding:'16px 4px',fontSize:20,fontWeight:700,fontFamily:'var(--font-display)',color:'var(--navy-800)',textDecoration:'none',borderBottom:'1px solid var(--border-subtle)',display:'block' }}>{l}</Link>
          ))}
          <div style={{ marginTop:24,display:'flex',flexDirection:'column',gap:10 }}>
            <a href="https://inventory.sdsmanager.com" style={{ height:50,display:'flex',alignItems:'center',justifyContent:'center',borderRadius:'var(--radius-pill)',border:'1.5px solid var(--border-default)',fontWeight:600,color:'var(--text-strong)',textDecoration:'none',fontSize:16 }}>Sign In</a>
            <Link to="/us/signup/" onClick={()=>setMobile(false)} style={{ height:50,display:'flex',alignItems:'center',justifyContent:'center',borderRadius:'var(--radius-pill)',background:'var(--blue-600)',color:'#fff',fontWeight:600,textDecoration:'none',fontSize:16 }}>{t('nav_start_trial')}</Link>
          </div>
        </div>
      )}
    </>
  )
}

function Chev({ open }) {
  return <svg width="13" height="13" viewBox="0 0 24 24" fill="none" style={{ transform:open?'rotate(180deg)':'none',transition:'transform var(--dur-base)',flexShrink:0 }}><path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
}
