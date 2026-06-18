import { Helmet } from 'react-helmet-async'
import { ProductHero, SectionLabel, PageCTA, RelatedModules, PageFAQ } from '../components/PageShell'
import { ImageCard } from '../components/ImageCard'

const CORE_FEATURES = [
  { icon:'⚠️', iconBg:'#fef9c3',
    img:'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&h=340&fit=crop',
    title:'Hazard Identification & Risk Assessment',
    desc:'Systematic hazard identification with configurable risk matrices. ALARP controls, hierarchy of controls, and residual risk scoring built in.' },
  { icon:'📊', iconBg:'rgba(255,255,255,.95)',
    img:'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=340&fit=crop',
    title:'Bowtie & Control Management',
    desc:'Visual Bowtie diagrams link threats and consequences to preventive and mitigating controls. Monitor control effectiveness in real time.' },
  { icon:'📱', iconBg:'rgba(255,255,255,.95)',
    img:'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&h=340&fit=crop',
    title:'Frontline Risk Assessments',
    desc:'Workers complete risk assessments on mobile before starting tasks. Job Hazard Analysis (JHA) templates pre-populated from your SDS library.' },
  { icon:'📋', iconBg:'rgba(255,255,255,.95)',
    img:'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=600&h=340&fit=crop',
    title:'Risk Register & Reporting',
    desc:'Live risk register with filters by site, department, rating, and owner. Export audit-ready reports for ISO 45001 and regulatory inspections.' },
]

const WHY_CARDS = [
  { icon:'⚡', iconBg:'#fef9c3',
    img:'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=600&h=340&fit=crop',
    title:'Proactive hazard control',
    desc:'Identify and mitigate risks before they become incidents. Automated scoring and threshold alerts enable intervention at the earliest signal.' },
  { icon:'🔄', iconBg:'#d1fae5',
    img:'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=600&h=340&fit=crop',
    title:'Always-current risk register',
    desc:'No more stale spreadsheets. The register updates automatically as incidents, assessments, and controls change across the organization.' },
  { icon:'👥', iconBg:'#dbeafe',
    img:'https://images.unsplash.com/photo-1530026405186-ed1f139313f8?w=600&h=340&fit=crop',
    title:'Frontline risk ownership',
    desc:'Risk assessment tools put risk decisions in the hands of workers at the point of work, where hazards actually exist.' },
  { icon:'🔗', iconBg:'#ede9fe',
    img:'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=600&h=340&fit=crop',
    title:'Connected risk ecosystem',
    desc:'Risk data flows into audit scheduling, training priorities, compliance tracking, and incident investigation automatically.' },
  { icon:'📈', iconBg:'#dbeafe',
    img:'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=600&h=340&fit=crop',
    title:'Data-driven prioritization',
    desc:"Heat maps, trend analytics, and benchmarking help leadership allocate safety resources where they'll have the greatest impact." },
  { icon:'📄', iconBg:'#ccfbf1',
    img:'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&h=340&fit=crop',
    title:'Regulatory confidence',
    desc:'ISO-aligned frameworks, full audit trails, and exportable reports satisfy regulatory inspectors and board governance requirements.' },
]

const FAQS = [
  { q:'How does risk management connect to SDS data?', a:'Every chemical in your SDS library is available as an input to risk assessments. Hazard classifications, GHS pictograms, exposure limits, and PPE requirements from SDS Sections 2, 7, and 8 are pre-populated into your assessment templates — eliminating manual data entry and ensuring accuracy.' },
  { q:'What risk matrix formats are supported?', a:'5×5 likelihood/consequence matrices (default), 3×3, and fully custom matrices with configurable risk tolerance thresholds. Risk ratings are color-coded (Extreme/High/Medium/Low) and drive automated escalation rules.' },
  { q:'Does it support Job Hazard Analysis (JHA)?', a:'Yes. JHA templates are pre-populated with SDS hazard data for every chemical in the task. Workers complete the assessment on mobile before starting work. Completed JHAs are stored with a full audit trail including digital signatures.' },
]

const RELATED = [
  { icon:'▲', title:'Incident Reporting & Management', sub:'Capture and investigate every safety event.', to:'/us/ehs-software/incident-management-software/' },
  { icon:'📋', title:'Audit & Inspection', sub:'Digitize audits with mobile checklists.', to:'/us/ehs-software/audit-inspection-software/' },
  { icon:'🛡️', title:'EHS Overview', sub:'Complete health, safety & compliance.', to:'/us/ehs-software/' },
]

export default function RiskManagement() {
  return (
    <>
      <Helmet>
        <title>Risk Management Software | SDS Manager EHS | US</title>
        <meta name="description" content="Systematic chemical risk assessments, live risk register, and Bowtie diagrams — all connected to your SDS library. ISO 45001 aligned." />
      </Helmet>

      <ProductHero
        breadcrumb="EHS / Risk Management"
        h1="Risk management powered by your SDS data."
        desc="Identify hazards, run risk assessments pre-populated from SDS data, and maintain a live risk register — all in one connected platform."
        ctas={[{label:'Start Free Trial',to:'/us/signup/'},{label:'Book a Demo',to:'/us/contact-us/',cls:'btn-secondary'}]}
        trust={['SDS-linked assessments','Live risk register','ISO 45001 aligned']}
        img="https://sdsmanager.com/images/ehs/risk.webp"
      />

      <section style={{ background:'var(--gray-50)', padding:'80px var(--gutter)' }}>
        <div className="container">
          <SectionLabel>Core Features</SectionLabel>
          <h2 style={{ fontFamily:'var(--font-display)', fontSize:'clamp(1.875rem,3.5vw,2.25rem)', fontWeight:800, color:'var(--navy-800)', textAlign:'center', marginBottom:48 }}>
            Risk assessment built for chemical environments.
          </h2>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:20 }} className="feat-4">
            {CORE_FEATURES.map(f => <ImageCard key={f.title} {...f} />)}
          </div>
        </div>
        <style>{`@media(max-width:1024px){.feat-4{grid-template-columns:repeat(2,1fr)!important}}@media(max-width:540px){.feat-4{grid-template-columns:1fr!important}}`}</style>
      </section>

      <section style={{ background:'#fff', padding:'80px var(--gutter)' }}>
        <div className="container">
          <SectionLabel>Why Choose SDS Manager</SectionLabel>
          <h2 style={{ fontFamily:'var(--font-display)', fontSize:'2rem', fontWeight:800, color:'var(--navy-800)', textAlign:'center', marginBottom:48 }}>
            The risk platform built for EHS teams.
          </h2>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:20 }} className="why-3">
            {WHY_CARDS.map(f => <ImageCard key={f.title} {...f} />)}
          </div>
        </div>
        <style>{`@media(max-width:900px){.why-3{grid-template-columns:repeat(2,1fr)!important}}@media(max-width:540px){.why-3{grid-template-columns:1fr!important}}`}</style>
      </section>

      <PageFAQ items={FAQS} />
      <RelatedModules modules={RELATED} />
      <PageCTA title="Put risk management in every worker's hands." desc="SDS-connected risk assessments, live registers, and automated reporting." cta="Start Free Trial" ctaTo="/us/signup/" ghost="Book a Demo" ghostTo="/us/contact-us/" />
    </>
  )
}
