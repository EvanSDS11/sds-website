import { useState, useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Logo } from './Logo'
import { useLocale } from '../LocaleContext'

/* ─── Design tokens ────────────────────────────────────────────────── */
const DROP_SHADOW = '0 20px 25px -5px rgba(0,0,0,.08), 0 8px 10px -6px rgba(0,0,0,.05), 0 0 0 1px rgba(0,0,0,.05)'
const DROP_RADIUS = 16
const ITEM_RADIUS = 10
const HOVER_BG    = '#f0f7ff'
const TRANSITION  = 'background 160ms ease, color 160ms ease'

/* ─── Icon library (stroke-based, feather style) ───────────────────── */
const I = {
  shield:    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
  alert:     <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>,
  clipboard: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/><rect x="9" y="3" width="6" height="4" rx="1"/><path d="M9 12l2 2 4-4"/></svg>,
  risk:      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>,
  file:      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>,
  inventory: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>,
  send:      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>,
  edit:      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4z"/></svg>,
  search:    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>,
  gift:      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 12 20 22 4 22 4 12"/><rect x="2" y="7" width="20" height="5"/><path d="M12 22V7"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/></svg>,
  tag:       <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/></svg>,
  truck:     <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>,
  users:     <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
  info:      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>,
  mail:      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>,
  award:     <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/></svg>,
  book:      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>,
  news:      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 0-1.414 1.414A2 2 0 0 0 4 22z"/><path d="M4 14H2v4a2 2 0 0 0 2 2z"/><line x1="8" y1="6" x2="16" y2="6"/><line x1="8" y1="10" x2="16" y2="10"/><line x1="8" y1="14" x2="12" y2="14"/></svg>,
  library:   <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>,
  star:      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>,
  help:      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>,
}

/* ─── Nav data ─────────────────────────────────────────────────────── */
const SOLUTIONS = [
  {
    category: 'EHS',
    color: '#e8f0fe',
    accent: 'var(--blue-600)',
    items: [
      { icon: I.shield,    title: 'EHS Overview',        desc: 'Connected EHS platform',             to: '/us/ehs-software/' },
      { icon: I.alert,     title: 'Incident Management', desc: 'Report and resolve every incident',  to: '/us/ehs-software/incident-management-software/' },
      { icon: I.clipboard, title: 'Audit & Inspection',  desc: 'Mobile checklists, auto CAPA',       to: '/us/ehs-software/audit-inspection-software/' },
      { icon: I.risk,      title: 'Risk Management',     desc: 'Identify and control hazards',       to: '/us/ehs-software/risk-management-software/' },
    ],
  },
  {
    category: 'Chemical Management',
    color: '#e8f5e9',
    accent: '#2e7d32',
    items: [
      { icon: I.file,      title: 'SDS Management',          desc: 'Centralised always-current library', to: '/us/' },
      { icon: I.inventory, title: 'Chemical Inventory',      desc: 'Track every container, every site',  to: '/us/chemical-inventory-management/' },
      { icon: I.send,      title: 'DirectSDS Distribution',  desc: 'Automated SDS delivery to customers',to: '/us/sds-distribution/' },
      { icon: I.edit,      title: 'ExactSDS Authoring',      desc: 'AI-powered SDS creation',            to: '/us/sds-authoring/' },
    ],
  },
]

const FREE_TOOLS = [
  { icon: I.search, title: 'SDS Search',                desc: '17M+ Safety Data Sheets at your fingertips', to: '/us/search/' },
  { icon: I.gift,   title: 'Free SDS Management',       desc: 'Up to 200 SDS, free forever',                to: '/us/free-sds-management-software/' },
  { icon: I.tag,    title: 'Secondary Container Labels', desc: 'GHS label generator',                        to: '/us/create-secondary-container-label/' },
  { icon: I.truck,  title: 'Transport Label Generator',  desc: 'GHS-compliant shipping labels',              to: '/us/transport-label-generator/' },
]

const ABOUT_LINKS = [
  { icon: I.info,  title: 'About Us',       desc: 'Our mission and story',                to: '/us/about-us/' },
  { icon: I.users, title: 'Our Team',       desc: 'Meet the people behind SDS Manager',  to: '/us/team/' },
  { icon: I.mail,  title: 'Contact Us',     desc: 'Get in touch with our team',          to: '/us/contact-us/' },
  { icon: I.award, title: 'Certifications', desc: 'Our compliance credentials',          to: '/us/certifications/' },
]

const RESOURCE_LINKS = [
  { icon: I.book,    title: 'SDS Management Articles', desc: 'Guides, how-tos, and best practices',  to: '/us/sds-management-articles/' },
  { icon: I.news,    title: 'Chemical & HSE News',     desc: 'Latest regulatory updates',            to: '/us/chemical-hse-news/' },
  { icon: I.library, title: 'Content Library',         desc: 'Templates, tools, and downloads',      to: '/us/content-library/' },
  { icon: I.star,    title: 'Customer Stories',        desc: 'How teams use SDS Manager',            to: '/us/customer-stories/' },
  { icon: I.help,    title: 'FAQ',                     desc: 'Common questions answered',            to: '/us/faq/' },
]

/* ─── Locale grid ───────────────────────────────────────────────────── */
function LocaleDropdown({ close }) {
  const { LOCALES, code, setCode } = useLocale()
  const sorted = [...LOCALES].sort((a, b) => a.code.localeCompare(b.code))
  const col = Math.ceil(sorted.length / 3)
  const cols = [sorted.slice(0, col), sorted.slice(col, col * 2), sorted.slice(col * 2)]
  return (
    <div style={{ padding: '16px 20px', width: 380 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '2px 6px' }}>
        {cols.map((c, ci) => (
          <div key={ci} style={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
            {c.map(locale => (
              <button key={locale.code} onClick={() => { setCode(locale.code); close() }}
                style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '7px 8px', borderRadius: 8, border: 'none', cursor: 'pointer', textAlign: 'left', fontFamily: 'var(--font-body)', background: locale.code === code ? '#f0f7ff' : 'transparent', transition: TRANSITION }}
                onMouseEnter={e => e.currentTarget.style.background = '#f8fafc'}
                onMouseLeave={e => e.currentTarget.style.background = locale.code === code ? '#f0f7ff' : 'transparent'}>
                <span style={{ fontSize: 18 }}>{locale.flag}</span>
                <span style={{ fontSize: 12.5, fontWeight: locale.code === code ? 700 : 500, color: locale.code === code ? 'var(--blue-600)' : 'var(--text-body)' }}>{locale.code.toUpperCase()}</span>
              </button>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

/* ─── Shared item row ───────────────────────────────────────────────── */
function NavItem({ icon, title, desc, to, iconBg = '#f0f7ff', iconColor = 'var(--blue-600)', close }) {
  return (
    <Link to={to} onClick={close} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 12px', borderRadius: ITEM_RADIUS, textDecoration: 'none', transition: TRANSITION, background: 'transparent' }}
      onMouseEnter={e => e.currentTarget.style.background = HOVER_BG}
      onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
      <div style={{ width: 36, height: 36, borderRadius: 9, background: iconBg, display: 'grid', placeItems: 'center', flexShrink: 0, color: iconColor }}>
        {icon}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
        <span style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--navy-800)', lineHeight: 1.3, whiteSpace: 'nowrap' }}>{title}</span>
        {desc && <span style={{ fontSize: 12, color: '#64748b', lineHeight: 1.4, whiteSpace: 'nowrap' }}>{desc}</span>}
      </div>
    </Link>
  )
}

/* ─── Solutions mega-panel ──────────────────────────────────────────── */
function SolutionsPanel({ close }) {
  return (
    <div style={{ display: 'flex', padding: '20px 8px 16px', gap: 4 }}>
      {SOLUTIONS.map((section, si) => (
        <div key={section.category} style={{ display: 'flex', gap: 0 }}>
          <div style={{ minWidth: 280, padding: '0 12px' }}>
            <div style={{ fontSize: 10.5, fontWeight: 800, letterSpacing: '.09em', textTransform: 'uppercase', color: '#94a3b8', paddingLeft: 12, marginBottom: 8 }}>
              {section.category}
            </div>
            {section.items.map(item => (
              <NavItem key={item.title} {...item} iconBg={section.color} iconColor={section.accent} close={close} />
            ))}
          </div>
          {si < SOLUTIONS.length - 1 && (
            <div style={{ width: 1, background: '#f1f5f9', margin: '4px 4px', alignSelf: 'stretch', flexShrink: 0 }} />
          )}
        </div>
      ))}
    </div>
  )
}

/* ─── Icon menu panel (Free Tools, About, Resources) ───────────────── */
function IconPanel({ items, close }) {
  return (
    <div style={{ padding: '16px 8px', minWidth: 300 }}>
      {items.map(item => (
        <NavItem key={item.title} {...item} close={close} />
      ))}
    </div>
  )
}

/* ─── Dropdown shell ────────────────────────────────────────────────── */
function Drop({ open, children, align = 'left' }) {
  if (!open) return null
  const pos = align === 'right' ? { right: 0 } : align === 'center' ? { left: '50%', transform: 'translateX(-50%)' } : { left: 0 }
  return (
    <div style={{ position: 'absolute', top: 'calc(100% + 10px)', ...pos, background: '#fff', borderRadius: DROP_RADIUS, boxShadow: DROP_SHADOW, zIndex: 'var(--z-dropdown)', animation: 'ddIn 140ms cubic-bezier(.16,1,.3,1)', transformOrigin: 'top center' }}>
      {children}
    </div>
  )
}

/* ─── Top-level nav trigger button ─────────────────────────────────── */
function NavTrigger({ label, active, onClick, onMouseEnter }) {
  return (
    <button onMouseEnter={onMouseEnter} onClick={onClick}
      style={{ display: 'inline-flex', alignItems: 'center', gap: 4, padding: '7px 12px', borderRadius: 8, border: 'none', cursor: 'pointer', fontFamily: 'var(--font-body)', fontSize: 14.5, fontWeight: 600, color: active ? 'var(--blue-600)' : 'var(--navy-800)', background: active ? '#f0f7ff' : 'transparent', transition: TRANSITION, whiteSpace: 'nowrap' }}
      onMouseLeave={e => { if (!active) { e.currentTarget.style.color = 'var(--navy-800)'; e.currentTarget.style.background = 'transparent' } }}>
      {label}
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" style={{ transition: 'transform 200ms ease', transform: active ? 'rotate(180deg)' : 'rotate(0deg)', flexShrink: 0, marginTop: 1 }}>
        <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    </button>
  )
}

/* ─── Main Navbar ───────────────────────────────────────────────────── */
export default function Navbar() {
  const [open, setOpen] = useState(null)
  const [mobile, setMobile] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const navRef = useRef()
  const location = useLocation()
  const { code, locale, t } = useLocale()

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 8)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])
  useEffect(() => { setOpen(null); setMobile(false) }, [location.pathname])
  useEffect(() => {
    const fn = e => { if (navRef.current && !navRef.current.contains(e.target)) setOpen(null) }
    document.addEventListener('mousedown', fn)
    return () => document.removeEventListener('mousedown', fn)
  }, [])

  const menus = [
    { id: 'sol',   label: t('nav_solutions'),  panel: <SolutionsPanel close={() => setOpen(null)} />, align: 'left' },
    { id: 'free',  label: t('nav_free_tools'), panel: <IconPanel items={FREE_TOOLS} close={() => setOpen(null)} />, align: 'left' },
    { id: 'about', label: t('nav_about'),      panel: <IconPanel items={ABOUT_LINKS} close={() => setOpen(null)} />, align: 'left' },
    { id: 'res',   label: t('nav_resources'),  panel: <IconPanel items={RESOURCE_LINKS} close={() => setOpen(null)} />, align: 'left' },
  ]

  return (
    <>
      <style>{`
        @keyframes ddIn { from { opacity:0; transform:translateY(-4px) scale(.98) } to { opacity:1; transform:translateY(0) scale(1) } }
        @media(max-width:960px){ .nav-desktop{display:none!important} .nav-mobile-btn{display:flex!important} }
      `}</style>

      <header ref={navRef} style={{ position: 'sticky', top: 0, zIndex: 'var(--z-sticky)', background: scrolled ? 'rgba(255,255,255,.97)' : 'rgba(255,255,255,.93)', backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)', borderBottom: scrolled ? '1px solid #e2e8f0' : '1px solid rgba(226,232,240,.6)', boxShadow: scrolled ? '0 1px 3px rgba(0,0,0,.06)' : 'none', transition: 'all 200ms ease' }}>
        <div style={{ width: '100%', maxWidth: 'var(--container-max)', margin: '0 auto', padding: '0 var(--gutter)', display: 'flex', alignItems: 'center', height: 'var(--nav-h)', gap: 4 }} onMouseLeave={() => setOpen(null)}>

          {/* Logo */}
          <Link to="/us/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', marginRight: 12, flexShrink: 0 }}>
            <Logo height={36} />
          </Link>

          {/* Desktop nav */}
          <nav style={{ display: 'flex', alignItems: 'center', gap: 2, flex: 1 }} className="nav-desktop">
            {menus.map(({ id, label, panel, align }) => (
              <div key={id} style={{ position: 'relative' }} onMouseEnter={() => setOpen(id)}>
                <NavTrigger label={label} active={open === id} />
                <Drop open={open === id} align={align}>{panel}</Drop>
              </div>
            ))}
            <Link to="/us/pricing/"
              style={{ display: 'inline-flex', alignItems: 'center', padding: '7px 12px', borderRadius: 8, fontSize: 14.5, fontWeight: 600, color: location.pathname.includes('/pricing') ? 'var(--blue-600)' : 'var(--navy-800)', background: location.pathname.includes('/pricing') ? '#f0f7ff' : 'transparent', textDecoration: 'none', transition: TRANSITION }}
              onMouseEnter={e => { e.currentTarget.style.background = '#f0f7ff'; e.currentTarget.style.color = 'var(--blue-600)' }}
              onMouseLeave={e => { if (!location.pathname.includes('/pricing')) { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--navy-800)' } }}>
              {t('nav_pricing')}
            </Link>
          </nav>

          {/* Right-side CTAs */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }} className="nav-desktop">
            <a href="https://inventory.sdsmanager.com" target="_blank" rel="noreferrer"
              style={{ padding: '0 16px', height: 38, borderRadius: 9, border: '1.5px solid #e2e8f0', background: 'transparent', fontSize: 14, fontWeight: 600, color: 'var(--navy-800)', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 5, textDecoration: 'none', fontFamily: 'var(--font-body)', transition: TRANSITION }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = '#cbd5e1'; e.currentTarget.style.background = '#f8fafc' }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = '#e2e8f0'; e.currentTarget.style.background = 'transparent' }}>
              {t('nav_sign_in')}
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none"><path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </a>
            <Link to="/us/signup/"
              style={{ padding: '0 18px', height: 38, borderRadius: 9, background: 'var(--blue-600)', color: '#fff', fontSize: 14, fontWeight: 700, display: 'inline-flex', alignItems: 'center', textDecoration: 'none', fontFamily: 'var(--font-body)', transition: 'background 160ms ease', letterSpacing: '.01em' }}
              onMouseEnter={e => e.currentTarget.style.background = 'var(--blue-700)'}
              onMouseLeave={e => e.currentTarget.style.background = 'var(--blue-600)'}>
              {t('nav_start_trial')}
            </Link>
            {/* Locale */}
            <div style={{ position: 'relative' }} onMouseEnter={() => setOpen('locale')}>
              <button style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '6px 10px', height: 38, borderRadius: 9, border: '1.5px solid #e2e8f0', background: open === 'locale' ? '#f8fafc' : 'transparent', cursor: 'pointer', fontFamily: 'var(--font-body)', fontSize: 13, fontWeight: 700, color: 'var(--navy-800)', transition: TRANSITION }}
                onMouseEnter={e => e.currentTarget.style.background = '#f8fafc'}
                onMouseLeave={e => { if (open !== 'locale') e.currentTarget.style.background = 'transparent' }}>
                {locale.flag} {code.toUpperCase()}
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" style={{ transition: 'transform 200ms', transform: open === 'locale' ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                  <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
              <Drop open={open === 'locale'} align="right"><LocaleDropdown close={() => setOpen(null)} /></Drop>
            </div>
          </div>

          {/* Mobile hamburger */}
          <button onClick={() => setMobile(true)} className="nav-mobile-btn"
            style={{ display: 'none', background: 'none', border: 'none', cursor: 'pointer', padding: 8 }}>
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none"><path d="M3 12h18M3 6h18M3 18h18" stroke="var(--navy-800)" strokeWidth="2" strokeLinecap="round"/></svg>
          </button>
        </div>
      </header>

      {/* Mobile overlay */}
      {mobile && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 'var(--z-overlay)', background: '#fff', display: 'flex', flexDirection: 'column', padding: 24, overflowY: 'auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 28 }}>
            <Logo height={34} />
            <button onClick={() => setMobile(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 8 }}>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none"><path d="M18 6L6 18M6 6l12 12" stroke="var(--navy-800)" strokeWidth="2" strokeLinecap="round"/></svg>
            </button>
          </div>
          {[{ l: 'Solutions', to: '/us/' }, { l: 'Free Tools', to: '/us/search/' }, { l: 'Pricing', to: '/us/pricing/' }, { l: 'About', to: '/us/about-us/' }, { l: 'Resources', to: '/us/sds-management-articles/' }].map(({ l, to }) => (
            <Link key={l} to={to} onClick={() => setMobile(false)}
              style={{ textAlign: 'left', padding: '16px 4px', fontSize: 20, fontWeight: 700, fontFamily: 'var(--font-display)', color: 'var(--navy-800)', textDecoration: 'none', borderBottom: '1px solid var(--border-subtle)', display: 'block' }}>{l}</Link>
          ))}
          <div style={{ marginTop: 24, display: 'flex', flexDirection: 'column', gap: 10 }}>
            <a href="https://inventory.sdsmanager.com" style={{ height: 50, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: 10, border: '1.5px solid #e2e8f0', fontWeight: 600, color: 'var(--text-strong)', textDecoration: 'none', fontSize: 16 }}>Sign In</a>
            <Link to="/us/signup/" onClick={() => setMobile(false)} style={{ height: 50, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: 10, background: 'var(--blue-600)', color: '#fff', fontWeight: 700, textDecoration: 'none', fontSize: 16 }}>{t('nav_start_trial')}</Link>
          </div>
        </div>
      )}
    </>
  )
}
