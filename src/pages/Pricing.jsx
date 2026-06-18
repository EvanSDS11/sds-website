import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { Tabs, Accordion, CTASection } from '../components/UI'

/* ── Dynamic price tables (index = size selector index) ─────────────
   Each entry: [basicPrice, premiumPrice]  (null = N/A / Enterprise only)
   ──────────────────────────────────────────────────────────────────── */
const SDS_MGMT_PRICES = {
  //        Free   Basic    Premium
  0:  ['$0',  '$39',   '$89'],   // 100 SDS
  1:  ['$0',  '$49',   '$99'],   // 200
  2:  ['$0',  '$69',   '$129'],  // 400
  3:  ['$0',  '$89',   '$159'],  // 600
  4:  ['$0',  '$109',  '$189'],  // 800
  5:  ['$0',  '$129',  '$219'],  // 1,000
  6:  ['$0',  '$169',  '$279'],  // 1,500
  7:  ['$0',  '$199',  '$329'],  // 2,000
  8:  [null,  null,    null],    // 4,000+ → Enterprise
}

const SDS_DIST_PRICES = {
  0: ['$39',  '$59',  '$69'],
  1: ['$49',  '$79',  '$89'],
  2: ['$69',  '$99',  '$119'],
  3: ['$89',  '$119', '$149'],
  4: ['$109', '$149', '$179'],
  5: ['$129', '$169', '$199'],
  6: ['$179', '$229', '$269'],
  7: [null,   null,   null],
}

const SDS_AUTH_PRICES = {
  0: ['$199/SDS', '$1,499/yr', null],
  1: ['$199/SDS', '$1,799/yr', null],
  2: ['$199/SDS', '$2,299/yr', null],
  3: ['$199/SDS', '$2,799/yr', null],
  4: ['$199/SDS', '$3,499/yr', null],
  5: ['$199/SDS', '$4,999/yr', null],
  6: [null,       null,        null],
}

const ENTERPRISE_LABEL = 'Contact Sales'

function resolvePrice(rawPrice, dynamic) {
  if (dynamic === null) return { label: ENTERPRISE_LABEL, isEnterprise: true }
  if (dynamic !== undefined) return { label: dynamic, isEnterprise: false }
  return { label: rawPrice, isEnterprise: rawPrice === 'Custom' }
}

const PRICING = {
  'SDS Management': {
    title: 'Sensational features, sensible prices',
    sub: 'Select how many Safety Data Sheets you need in your library',
    sizes: ['100','200','400','600','800','1,000','1,500','2,000','4,000+'],
    priceTable: SDS_MGMT_PRICES,
    tiers: [
      { name:'Free', basePrice:'$0', period:'/month', priceIdx:0,
        features:['200 SDS included','Mobile access for all users','GHS labels included','Upload your own SDS'],
        ctaLabel:'Start for Free' },
      { name:'Basic', basePrice:'$39', period:'/month', priceIdx:1,
        features:[{label:'Everything in Free, plus:',bold:true},'Access SDS library by QR code','Automatic alerts for new revisions','Organize SDS by location','Assistance building your initial library'],
        ctaLabel:'Start Free Trial' },
      { name:'Premium', basePrice:'$89', period:'/month', priceIdx:2, recommended:true, recommendedLabel:'Recommended',
        features:[{label:'Everything in Basic, plus:',bold:true},'App for offline access (iOS/Android)','SDS AI Assistant (30 conv./month)','Unlimited SDS in library','Risk assessment tools'],
        ctaLabel:'Start Free Trial' },
      { name:'Enterprise', basePrice:'Custom', period:'', priceIdx:null, ctaLabel:'Contact Sales', ctaVariant:'accent',
        features:['Unlimited SDS & sites','Dedicated account manager','Custom compliance reporting','Reports & XLS export','SDS AI Assistant (no limits)'] },
    ],
  },
  'SDS Authoring': {
    title: 'Choose your perfect plan for SDS Authoring',
    sub: 'Select how many SDSs you need to author per year',
    sizes: ['15','30','50','70','100','200','300+'],
    priceTable: SDS_AUTH_PRICES,
    tiers: [
      { name:'Pay As You Go', basePrice:'$199', period:'/SDS', priceIdx:0,
        features:['Create SDSs from any chemical mixture','AI-generated hazard classifications','Up-to-date GHS classifications','One-time SDS editing for revisions'],
        ctaLabel:'Start Free Trial' },
      { name:'Standard', basePrice:'$1,499', period:'/year', priceIdx:1, recommended:true, recommendedLabel:'Most Popular',
        features:[{label:'Everything in Pay As You Go, plus:',bold:true},'Centralized SDS library','Editable SDSs for future revisions','Multi-language translations','Company branding (logos, colors)'],
        ctaLabel:'Start Free Trial' },
      { name:'Enterprise', basePrice:'Custom', period:'', priceIdx:null, ctaLabel:'Contact Sales', ctaVariant:'accent',
        features:[{label:'Everything in Standard, plus:',bold:true},'Bulk SDS generation','Automated SDS distribution','Dedicated account manager','Training & implementation support'] },
    ],
  },
  'SDS Distribution': {
    title: 'DirectSDS — automated SDS distribution to your customers',
    sub: 'Select how many Safety Data Sheets you need to distribute',
    sizes: ['100','200','400','600','800','1,000','2,000','4,000+'],
    priceTable: SDS_DIST_PRICES,
    tiers: [
      { name:'Basic', basePrice:'$39', period:'/month', priceIdx:0,
        features:[{label:'Suitable for B2C sales',bold:true},'Simple SDS database management','Quick drag-and-drop import','Website-embedded SDS search','Permanent SDS links for products'],
        ctaLabel:'Start Free Trial' },
      { name:'Premium', basePrice:'$59', period:'/month', priceIdx:1, recommended:true,
        features:[{label:'Optimized for B2B workflows',bold:true},'Auto-email SDSs from your ERP','Map product SKUs to SDS files','Customers auto-subscribed to updates','GHS pictograms on product pages'],
        ctaLabel:'Start Free Trial' },
      { name:'Pro', basePrice:'$69', period:'/month', priceIdx:2,
        features:[{label:'High-frequency SDS updates',bold:true},'Dedicated supplier submission email','Automatic import of incoming SDS','QR posters for warehouse access','Direct SDS links on sales orders'],
        ctaLabel:'Start Free Trial' },
    ],
  },
  EHS: {
    title: 'Choose your perfect plan for EHS',
    sub: 'Flat rate per employee per month. No setup fees. 30-day free trial.',
    sizes: null,
    priceTable: null,
    tiers: [
      { name:'Basic', basePrice:'$9.99', period:'/employee/mo', priceIdx:null,
        features:['All 3 EHS modules: incident, risk, audit','Mobile checklists with offline support','Risk matrix & compliance scoring','Free SDS Chemical Inventory integration'],
        ctaLabel:'Start free trial' },
      { name:'Pro', basePrice:'$12.99', period:'/employee/mo', priceIdx:null, recommended:true, recommendedLabel:'Most Popular',
        features:[{label:'Everything in Basic, plus:',bold:true},'Priority onboarding & support','Advanced API access','Inspection workflows & audit packs'],
        ctaLabel:'Start free trial' },
      { name:'Enterprise', basePrice:'Custom', period:'', priceIdx:null, ctaLabel:'Contact Sales', ctaVariant:'accent',
        features:['Everything in Pro, no employee cap','Custom regulatory mapping by region','Dedicated CSM, custom SLA, SOC2 packs','Full chemical-safety suite bundled'] },
    ],
  },
}

const FAQS = [
  { q:'How much does it cost to use SDS Manager?', a:'Pricing is based solely on the number of Safety Data Sheets in your library. Start free with up to 200 SDS, then move to Basic, Premium, or Enterprise as your library grows.' },
  { q:'Can I change the number of SDS in my plan after I start?', a:'Yes — you can upgrade or downgrade at any time. Your price always reflects the size of your current library.' },
  { q:'Are there any cancellation fees or lock-up periods?', a:'None. There are no lock-up periods and no cancellation fees — cancel whenever you like.' },
  { q:'Will SDS files added during the free trial be kept if I upgrade?', a:'Absolutely. Everything you build during your 30-day trial carries over to your paid subscription.' },
  { q:'Can SDS Manager help me set up my system?', a:'Yes. Our team will build your initial SDS library for you as part of free setup — just send us your chemical list.' },
]

const CHECK = (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
)

function DynamicPricingCard({ tier, sizeIdx, priceTable, onCta }) {
  const { name, basePrice, period, priceIdx, features, ctaLabel, ctaVariant, recommended, recommendedLabel } = tier

  // Resolve price: look up dynamic table, fall back to basePrice
  let displayPrice = basePrice
  let displayPeriod = period
  let isEnterprise = basePrice === 'Custom'

  if (priceTable && priceIdx !== null) {
    const row = priceTable[sizeIdx]
    if (row) {
      const val = row[priceIdx]
      if (val === null) {
        displayPrice = 'Contact Sales'
        displayPeriod = ''
        isEnterprise = true
      } else if (val !== undefined) {
        // val may contain period like '$199/SDS' or '$1,499/yr' or just '$39'
        if (val.includes('/')) {
          const parts = val.split('/')
          displayPrice = parts[0]
          displayPeriod = '/' + parts[1]
        } else {
          displayPrice = val
        }
      }
    }
  }

  const isAccent = ctaVariant === 'accent' || isEnterprise
  const effectiveCta = isEnterprise && ctaLabel !== 'Contact Sales' ? 'Contact Sales' : ctaLabel

  return (
    <div style={{ position:'relative', display:'flex', flex:1 }}>
      {recommended && (
        <div style={{ position:'absolute', top:-14, left:'50%', transform:'translateX(-50%)', background:'var(--yellow-500)', color:'var(--navy-900)', fontSize:11, fontWeight:800, letterSpacing:'.08em', textTransform:'uppercase', borderRadius:'var(--radius-pill)', padding:'4px 14px', whiteSpace:'nowrap', zIndex:2 }}>
          {recommendedLabel || 'Recommended'}
        </div>
      )}
      <div style={{ flex:1, background:'#fff', borderRadius:'var(--radius-2xl)', padding:'28px 26px 32px', border: recommended ? '2px solid var(--blue-600)' : '1px solid var(--border-subtle)', boxShadow: recommended ? 'var(--shadow-lg)' : 'var(--shadow-sm)', display:'flex', flexDirection:'column', gap:0, position:'relative', overflow:'hidden' }}>
        {/* Subtle background watermark */}
        <div style={{ position:'absolute', top:0, right:0, width:'60%', height:'100%', backgroundImage: recommended
          ? 'radial-gradient(circle at 80% 20%, rgba(39,86,197,0.06) 0%, transparent 65%)'
          : 'radial-gradient(circle at 80% 20%, rgba(107,120,150,0.04) 0%, transparent 65%)',
          pointerEvents:'none' }}/>

        <h3 style={{ fontFamily:'var(--font-display)', fontSize:17, fontWeight:700, color: recommended ? 'var(--blue-600)' : 'var(--navy-800)', marginBottom:12 }}>{name}</h3>

        {/* Price */}
        <div style={{ display:'flex', alignItems:'flex-end', gap:4, marginBottom:18 }}>
          <span style={{ fontFamily:'var(--font-display)', fontSize: displayPrice.length > 6 ? '2rem' : '2.5rem', fontWeight:800, color:'var(--navy-800)', letterSpacing:'-0.03em', lineHeight:1 }}>{displayPrice}</span>
          {displayPeriod && <span style={{ fontSize:14, color:'var(--text-muted)', fontWeight:500, paddingBottom:4 }}>{displayPeriod}</span>}
        </div>

        {/* CTA */}
        <button onClick={onCta} style={{ height:48, width:'100%', borderRadius:'var(--radius-pill)', border: isAccent ? 'none' : (recommended ? 'none' : '1.5px solid var(--border-default)'), cursor:'pointer', fontFamily:'var(--font-body)', fontSize:15, fontWeight:700, background: isAccent ? 'var(--yellow-500)' : (recommended ? 'var(--blue-600)' : '#fff'), color: isAccent ? 'var(--navy-900)' : (recommended ? '#fff' : 'var(--navy-800)'), transition:'all var(--dur-base)', marginBottom:22 }}
          onMouseEnter={e => { e.currentTarget.style.opacity='0.88' }}
          onMouseLeave={e => { e.currentTarget.style.opacity='1' }}>
          {effectiveCta}
        </button>

        {/* Divider */}
        <div style={{ height:1, background:'var(--border-subtle)', marginBottom:20 }}/>

        {/* Features */}
        <div style={{ display:'flex', flexDirection:'column', gap:12 }}>
          {features.map((f, i) => {
            const isBold = typeof f === 'object' && f.bold
            const label = typeof f === 'object' ? f.label : f
            return (
              <div key={i} style={{ display:'flex', alignItems:'flex-start', gap:10 }}>
                <span style={{ color: isBold ? 'transparent' : 'var(--blue-600)', flexShrink:0, marginTop:1 }}>
                  {isBold ? <span style={{ display:'inline-block', width:16 }}/> : CHECK}
                </span>
                <span style={{ fontSize:13.5, color: isBold ? 'var(--text-strong)' : 'var(--text-body)', fontWeight: isBold ? 700 : 400, lineHeight:1.45 }}>{label}</span>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

/* Feature highlight strip between tabs and cards */
const SOLUTION_FEATURES = {
  'SDS Management': [
    { icon:<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--blue-600)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>, label:'Free library setup' },
    { icon:<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--blue-600)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 4 23 10 17 10"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/><polyline points="1 20 1 14 7 14"/></svg>, label:'Auto SDS updates' },
    { icon:<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--blue-600)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><path d="M14 14h.01M14 17h.01M17 14h.01M17 17h3v3h-3v-3z"/></svg>, label:'QR code access' },
    { icon:<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--blue-600)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10z"/></svg>, label:'39+ languages' },
    { icon:<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--blue-600)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>, label:'OSHA HazCom 2025' },
  ],
  'SDS Authoring': [
    { icon:<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--blue-600)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4z"/></svg>, label:'AI-assisted authoring' },
    { icon:<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--blue-600)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10z"/></svg>, label:'50+ country formats' },
    { icon:<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--blue-600)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>, label:'GHS Rev 7 aligned' },
    { icon:<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--blue-600)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>, label:'Multi-language output' },
  ],
  'SDS Distribution': [
    { icon:<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--blue-600)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>, label:'Auto email delivery' },
    { icon:<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--blue-600)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 7H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2z"/><polyline points="16 21 12 17 8 21"/><polyline points="8 3 12 7 16 3"/></svg>, label:'ERP / SKU mapping' },
    { icon:<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--blue-600)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>, label:'Embedded SDS search' },
    { icon:<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--blue-600)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 4 23 10 17 10"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/><polyline points="1 20 1 14 7 14"/></svg>, label:'Auto-update customers' },
  ],
  EHS: [
    { icon:<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--blue-600)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/></svg>, label:'Incident management' },
    { icon:<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--blue-600)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/><rect x="9" y="3" width="6" height="4" rx="1"/><path d="M9 12l2 2 4-4"/></svg>, label:'Audit & inspection' },
    { icon:<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--blue-600)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>, label:'Risk assessment' },
    { icon:<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--blue-600)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>, label:'Mobile checklists' },
  ],
}

export default function Pricing() {
  const [solution, setSolution] = useState('SDS Management')
  const [sizeIdx, setSizeIdx]   = useState(0)
  const navigate = useNavigate()
  const data = PRICING[solution]
  const features = SOLUTION_FEATURES[solution] || []

  return (
    <>
      <Helmet>
        <title>Best Low-Cost SDS Management System — Pricing Plans | US</title>
        <meta name="description" content="Pay only for the MSDS in your SDS Library. No setup fee. 30-day free trial." />
      </Helmet>

      {/* ── Hero section ──────────────────────────────────────────── */}
      <section style={{ width:'100%', position:'relative', overflow:'hidden', background:'linear-gradient(180deg,var(--blue-50) 0%,#fff 100%)', padding:'72px 0 0' }}>
        {/* Subtle grid background watermark */}
        <div style={{ position:'absolute', inset:0, backgroundImage:'url("https://images.unsplash.com/photo-1568992687947-868a62a9f521?w=1600&q=20")', backgroundSize:'cover', backgroundPosition:'center', opacity:0.04, pointerEvents:'none' }}/>
        <div style={{ position:'absolute', inset:0, background:'linear-gradient(180deg,rgba(241,245,253,0.96) 0%,rgba(255,255,255,1) 100%)', pointerEvents:'none' }}/>

        <div style={{ maxWidth:'var(--container-max)', margin:'0 auto', padding:'0 var(--gutter)', position:'relative', zIndex:1 }}>

          {/* Migration banner */}
          <div style={{ display:'flex', alignItems:'center', justifyContent:'center', gap:12, background:'var(--navy-800)', color:'#fff', borderRadius:14, padding:'14px 24px', marginBottom:44, flexWrap:'wrap' }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--yellow-400)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>
            <span style={{ fontSize:15 }}><strong>Switching providers?</strong> We migrate your entire SDS library for free — most customers are live within a day.</span>
            <Link to="/us/signup/" className="btn btn-accent btn-sm">Get migrated free</Link>
          </div>

          {/* Solution tabs */}
          <div style={{ display:'flex', justifyContent:'center', marginBottom:40 }}>
            <Tabs tabs={Object.keys(PRICING)} value={solution} onChange={v => { setSolution(v); setSizeIdx(0) }} />
          </div>

          {/* Solution feature strip */}
          <div style={{ display:'flex', justifyContent:'center', gap:28, flexWrap:'wrap', marginBottom:44 }}>
            {features.map(f=>(
              <div key={f.label} style={{ display:'flex', alignItems:'center', gap:8, fontSize:13.5, color:'var(--text-body)', fontWeight:500 }}>
                {f.icon}
                {f.label}
              </div>
            ))}
          </div>

          {/* Headline */}
          <div style={{ textAlign:'center', maxWidth:700, margin:'0 auto 28px' }}>
            <h1 style={{ fontFamily:'var(--font-display)', fontSize:'clamp(2rem,4vw,2.75rem)', fontWeight:800, color:'var(--navy-800)', letterSpacing:'-0.025em', lineHeight:1.15, marginBottom:14 }}>{data.title}</h1>
            <p style={{ fontSize:16, color:'var(--text-muted)', lineHeight:1.6 }}>{data.sub}</p>
          </div>

          {/* ── Size selector ───────────────────────────────────── */}
          {data.sizes && (
            <div style={{ display:'flex', justifyContent:'center', marginBottom:40 }}>
              <div style={{ display:'flex', gap:3, flexWrap:'wrap', padding:'6px', background:'#fff', borderRadius:'var(--radius-pill)', border:'1px solid var(--border-subtle)', boxShadow:'var(--shadow-sm)' }}>
                {data.sizes.map((s, i) => {
                  const active = i === sizeIdx
                  return (
                    <button key={s} onClick={() => setSizeIdx(i)} style={{ padding:'8px 18px', borderRadius:'var(--radius-pill)', border:'none', cursor:'pointer', fontSize:14, fontWeight: active ? 700 : 500, background: active ? 'var(--blue-600)' : 'transparent', color: active ? '#fff' : 'var(--text-muted)', transition:'all 180ms ease', fontFamily:'var(--font-body)', letterSpacing: active ? '0' : 'normal' }}
                      onMouseEnter={e => { if (!active) e.currentTarget.style.background='var(--gray-100)' }}
                      onMouseLeave={e => { if (!active) e.currentTarget.style.background='transparent' }}>
                      {s}
                    </button>
                  )
                })}
              </div>
            </div>
          )}

          {/* ── Pricing cards grid ──────────────────────────────── */}
          <div style={{ display:'grid', gridTemplateColumns:`repeat(${data.tiers.length},1fr)`, gap:20, alignItems:'start', paddingBottom:16 }} className="pricing-tier-grid">
            {data.tiers.map(tier => (
              <DynamicPricingCard
                key={tier.name}
                tier={tier}
                sizeIdx={sizeIdx}
                priceTable={data.priceTable}
                onCta={() => navigate(tier.ctaVariant==='accent' ? '/us/contact-us/' : '/us/signup/')}
              />
            ))}
          </div>

          {/* Footnote */}
          <p style={{ textAlign:'center', fontSize:13, color:'var(--text-muted)', padding:'28px 0 64px', lineHeight:1.8 }}>
            Experience a 30-day free-trial with no need for a credit card. The trial concludes automatically after 30 days.<br/>
            A paid subscription will only commence if you choose to place an order.<br/>
            <em>Prices shown without tax</em>
          </p>
        </div>

        <style>{`
          @media(max-width:900px){.pricing-tier-grid{grid-template-columns:repeat(2,1fr)!important}}
          @media(max-width:540px){.pricing-tier-grid{grid-template-columns:1fr!important}}
        `}</style>
      </section>

      {/* ── Feature comparison strip ────────────────────────────── */}
      <section style={{ width:'100%', background:'var(--navy-800)', padding:'64px 0', position:'relative', overflow:'hidden' }}>
        <div style={{ position:'absolute', inset:0, backgroundImage:'url("https://images.unsplash.com/photo-1518770660439-4636190af475?w=1600&q=20")', backgroundSize:'cover', backgroundPosition:'center', opacity:0.07, pointerEvents:'none' }}/>
        <div style={{ maxWidth:'var(--container-max)', margin:'0 auto', padding:'0 var(--gutter)', position:'relative', zIndex:1 }}>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:32 }} className="compare-strip">
            {[
              { n:'10,000+', l:'Safety managers worldwide', icon:<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--teal-400)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg> },
              { n:'18M+',    l:'Safety Data Sheets indexed', icon:<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--teal-400)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg> },
              { n:'50+',     l:'Countries supported', icon:<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--teal-400)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10z"/></svg> },
              { n:'30 days', l:'Free trial, no card needed', icon:<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--teal-400)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg> },
            ].map(s=>(
              <div key={s.l} style={{ display:'flex', gap:16, alignItems:'flex-start' }}>
                <div style={{ width:44, height:44, borderRadius:12, background:'rgba(255,255,255,.08)', border:'1px solid rgba(255,255,255,.12)', display:'grid', placeItems:'center', flexShrink:0 }}>{s.icon}</div>
                <div>
                  <div style={{ fontFamily:'var(--font-display)', fontSize:'1.75rem', fontWeight:800, color:'#fff', lineHeight:1 }}>{s.n}</div>
                  <div style={{ fontSize:13, color:'rgba(255,255,255,.55)', marginTop:5 }}>{s.l}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <style>{`@media(max-width:900px){.compare-strip{grid-template-columns:1fr 1fr!important}}@media(max-width:540px){.compare-strip{grid-template-columns:1fr!important}}`}</style>
      </section>

      {/* ── FAQ ────────────────────────────────────────────────────── */}
      <section style={{ width:'100%', background:'#fff', padding:'80px 0' }}>
        <div style={{ maxWidth:'var(--container-narrow)', margin:'0 auto', padding:'0 var(--gutter)' }}>
          <h2 style={{ fontFamily:'var(--font-display)', fontSize:'clamp(1.75rem,3vw,2.25rem)', fontWeight:800, color:'var(--navy-800)', letterSpacing:'-0.02em', textAlign:'center', marginBottom:48 }}>Frequently asked questions</h2>
          <Accordion items={FAQS} />
        </div>
      </section>

      {/* ── CTA ────────────────────────────────────────────────────── */}
      <CTASection
        title="Unsure about choosing us?"
        desc="Contact us now for a demo — no strings attached"
        primary="Start Free Trial"
        secondary="Contact Us"
      />
    </>
  )
}
