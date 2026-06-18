import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { Tabs, Accordion, CTASection, PricingCard } from '../components/UI'

const PRICING = {
  'SDS Management': {
    title: 'Sensational features, sensible prices',
    sub: 'Select how many Safety Data Sheets you need in your library',
    sizes: ['100','200','400','600','800','1,000','1,500','2,000','4,000+'],
    tiers: [
      { name:'Free', price:'$ 0', period:'/month', features:['200 SDS included','Mobile access for all users','GHS labels included','Upload your own SDS'], ctaLabel:'Start for Free' },
      { name:'Basic', price:'$ 39', period:'/month', features:[{label:'Everything in Free, plus:',bold:true},'Access SDS library by QR code','Automatic alerts for new revisions','Organize SDS by location','Assistance building your initial library'], ctaLabel:'Start Free Trial' },
      { name:'Premium', price:'$ 89', period:'/month', recommended:true, recommendedLabel:'Recommended', features:[{label:'Everything in Basic, plus:',bold:true},'App for offline access (iOS/Android)','SDS AI Assistant (30 conv./month)','Unlimited SDS in library','Risk assessment tools'], ctaLabel:'Start Free Trial' },
      { name:'Enterprise', price:'Custom', period:'', ctaLabel:'Contact Sales', ctaVariant:'accent', features:['Unlimited SDS & sites','Dedicated account manager','Custom compliance reporting','Reports & XLS export','SDS AI Assistant (no limits)'] },
    ],
  },
  'SDS Authoring': {
    title: 'Choose your perfect plan for SDS Authoring',
    sub: 'Number of SDSs',
    sizes: ['15','30','50','70','100','200','300'],
    tiers: [
      { name:'Pay As You Go', price:'$ 199', period:'/SDS', description:'Perfect for occasional SDS creation', features:['Create SDSs from any chemical mixture','AI-generated hazard classifications','Up-to-date GHS classifications','One-time SDS editing for revisions'], ctaLabel:'Start Free Trial' },
      { name:'Standard', price:'$ 1,499', period:'/year', recommended:true, recommendedLabel:'Most Popular', description:'Ideal for regular SDS authoring needs.', features:[{label:'Everything in Pay As You Go, plus:',bold:true},'Centralized SDS library','Editable SDSs for future revisions','Multi-language translations','Company branding (logos, colors)'], ctaLabel:'Start Free Trial' },
      { name:'Enterprise', price:'Custom', period:'', description:'For 300+ SDSs', ctaLabel:'Contact Sales', ctaVariant:'accent', features:[{label:'Everything in Standard, plus:',bold:true},'Bulk SDS generation','Automated SDS distribution','Dedicated account manager','Training & implementation support'] },
    ],
  },
  'SDS Distribution': {
    title: 'DirectSDS — automated SDS distribution to your customers',
    sub: 'Select how many Safety Data Sheets you need to manage',
    sizes: ['100','200','400','600','800','1,000','2,000','4,000+'],
    tiers: [
      { name:'Basic', price:'$ 39', period:'/month', features:[{label:'Suitable for B2C sales',bold:true},'Simple SDS database management','Quick drag-and-drop import','Website-embedded SDS search','Permanent SDS links for products'], ctaLabel:'Start Free Trial' },
      { name:'Premium', price:'$ 59', period:'/month', recommended:true, features:[{label:'Optimized for B2B workflows',bold:true},'Auto-email SDSs from your ERP','Map product SKUs to SDS files','Customers auto-subscribed to updates','GHS pictograms on product pages'], ctaLabel:'Start Free Trial' },
      { name:'Pro', price:'$ 69', period:'/month', features:[{label:'High-frequency SDS updates',bold:true},'Dedicated supplier submission email','Automatic import of incoming SDS','QR posters for warehouse access','Direct SDS links on sales orders'], ctaLabel:'Start Free Trial' },
    ],
  },
  EHS: {
    title: 'Choose your perfect plan for EHS',
    sub: 'Flat $9.99 per employee, per month. No setup fees. 30-day free trial without a credit card.',
    sizes: null,
    tiers: [
      { name:'Basic', price:'$ 9.99', period:'/employee/mo', description:'For teams up to 200 employees.', features:['All 3 EHS modules: incident, risk, audit','Mobile checklists with offline support','Risk matrix & compliance scoring','Free SDS Chemical Inventory integration'], ctaLabel:'Start free trial' },
      { name:'Pro', price:'$ 12.99', period:'/employee/mo', recommended:true, recommendedLabel:'Most Popular', description:'For growing teams wanting the full suite.', features:[{label:'Everything in Basic, plus:',bold:true},'Priority onboarding & support','Advanced API access','Inspection workflows & audit packs'], ctaLabel:'Start free trial' },
      { name:'Enterprise', price:'Custom', period:'', description:'For organizations with 200+ employees.', ctaLabel:'Contact Sales', ctaVariant:'accent', features:['Everything in Pro, no employee cap','Custom regulatory mapping by region','Dedicated CSM, custom SLA, SOC2 packs','Full chemical-safety suite bundled'] },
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

export default function Pricing() {
  const [solution, setSolution] = useState('SDS Management')
  const [sizeIdx, setSizeIdx] = useState(0)
  const navigate = useNavigate()
  const data = PRICING[solution]

  return (
    <>
      <Helmet>
        <title>Best Low-Cost SDS Management System — Pricing Plans | US</title>
        <meta name="description" content="Pay only for the MSDS in your SDS Library. No setup fee. 30-day free trial." />
      </Helmet>

      <div style={{ background:'linear-gradient(180deg,var(--blue-50),#fff 380px)', minHeight:'100vh' }}>
        <div style={{ maxWidth:'var(--container-max)', margin:'0 auto', padding:'48px var(--gutter) 80px' }}>

          {/* Migration banner */}
          <div style={{ display:'flex', alignItems:'center', justifyContent:'center', gap:12, background:'var(--navy-800)', color:'#fff', borderRadius:14, padding:'14px 22px', marginBottom:40, flexWrap:'wrap' }}>
            <span style={{ fontSize:22 }}>📦</span>
            <span style={{ fontSize:15 }}><strong>Switching providers?</strong> We migrate your entire SDS library for free — most customers are live within a day.</span>
            <Link to="/us/signup/" className="btn btn-accent btn-sm">Get migrated</Link>
          </div>

          {/* Solution tabs — centered */}
          <div style={{ display:'flex', justifyContent:'center', marginBottom:36 }}>
            <Tabs tabs={Object.keys(PRICING)} value={solution} onChange={v => { setSolution(v); setSizeIdx(0) }} />
          </div>

          {/* Title */}
          <div style={{ textAlign:'center', maxWidth:720, margin:'0 auto 28px' }}>
            <h1 style={{ fontFamily:'var(--font-display)', fontSize:'2.6rem', fontWeight:800, color:'var(--navy-800)', letterSpacing:'-0.02em', marginBottom:14 }}>{data.title}</h1>
            <p style={{ fontSize:16.5, color:'var(--text-muted)' }}>{data.sub}</p>
          </div>

          {/* Size selector */}
          {data.sizes && (
            <div style={{ display:'flex', justifyContent:'center', gap:4, flexWrap:'wrap', marginBottom:32, padding:'8px 16px', background:'#fff', borderRadius:'var(--radius-pill)', border:'1px solid var(--border-subtle)', width:'fit-content', margin:'0 auto 32px' }}>
              {data.sizes.map((s, i) => (
                <button key={s} onClick={() => setSizeIdx(i)}
                  style={{ padding:'8px 16px', borderRadius:'var(--radius-pill)', border:'none', cursor:'pointer', fontSize:14, fontWeight: i===sizeIdx?700:500, background: i===sizeIdx?'var(--blue-600)':'transparent', color: i===sizeIdx?'#fff':'var(--text-muted)', transition:'all var(--dur-base)', fontFamily:'var(--font-body)' }}>
                  {s}
                </button>
              ))}
            </div>
          )}

          {/* Pricing cards */}
          <div style={{ display:'grid', gridTemplateColumns:`repeat(${data.tiers.length},1fr)`, gap:20, alignItems:'start' }} className="pricing-tier-grid">
            {data.tiers.map(t => <PricingCard key={t.name} {...t} onCta={() => navigate(t.ctaVariant==='accent'?'/us/contact-us/':'/us/signup/')} />)}
          </div>
          <style>{`@media(max-width:900px){.pricing-tier-grid{grid-template-columns:repeat(2,1fr)!important}}@media(max-width:540px){.pricing-tier-grid{grid-template-columns:1fr!important}}`}</style>

          {/* Footnote */}
          <p style={{ textAlign:'center', fontSize:13.5, color:'var(--text-muted)', marginTop:32, lineHeight:1.7 }}>
            Experience a 30-day free-trial with no need for a credit card. The trial concludes automatically after 30 days.<br/>
            A paid subscription will only commence if you choose to place an order.<br/>
            <em>Prices shown without tax</em>
          </p>
        </div>

        {/* FAQ */}
        <section style={{ background:'#fff', padding:'80px var(--gutter)' }}>
          <div style={{ maxWidth:'var(--container-narrow)', margin:'0 auto' }}>
            <h2 style={{ fontFamily:'var(--font-display)', fontSize:'2.25rem', fontWeight:800, color:'var(--navy-800)', letterSpacing:'-0.02em', textAlign:'center', marginBottom:48 }}>Frequently asked questions</h2>
            <Accordion items={FAQS} />
          </div>
        </section>

        {/* CTA */}
        <CTASection
          title="Unsure about choosing us?"
          desc="Contact us now for a demo — no strings attached"
          primary="Start Free Trial"
          secondary="Contact Us"
        />
      </div>
    </>
  )
}
