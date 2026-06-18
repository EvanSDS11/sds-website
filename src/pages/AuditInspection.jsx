import { Helmet } from 'react-helmet-async'
import { ProductHero, SectionLabel, PageCTA, RelatedModules, PageFAQ } from '../components/PageShell'
import { ImageCard } from '../components/ImageCard'

const CORE_FEATURES = [
  { icon:'📅', iconBg:'rgba(255,255,255,.95)',
    img:'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=600&h=340&fit=crop',
    title:'Audit Planning & Scheduling',
    desc:'Schedule recurring inspections by site, department, or asset. Auto-assign auditors, set frequencies, and get reminders so nothing slips through the gaps.' },
  { icon:'📱', iconBg:'rgba(255,255,255,.95)',
    img:'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&h=340&fit=crop',
    title:'Mobile Checklists & Offline Sync',
    desc:'Complete audits offline on iOS and Android. Checklists automatically sync when connectivity restores, with photo evidence, comments, and GPS tagging.' },
  { icon:'✅', iconBg:'rgba(255,255,255,.95)',
    img:'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&h=340&fit=crop',
    title:'Corrective Action Management',
    desc:'Findings automatically generate CAPA tasks assigned to responsible parties. Track completion, escalate overdue items, and close the loop with evidence upload.' },
  { icon:'📊', iconBg:'rgba(255,255,255,.95)',
    img:'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=340&fit=crop',
    title:'Analytics & Reporting',
    desc:'Real-time dashboards show inspection completion rates, open findings, repeat issues, and site benchmarking. Export audit reports for regulators instantly.' },
]

const WHY_CARDS = [
  { icon:'📋', iconBg:'#dbeafe',
    img:'https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?w=600&h=340&fit=crop',
    title:'Standardized inspections',
    desc:'Template library covers GHS, OSHA, ISO 45001, and custom inspection types. Every auditor, every time — consistent.' },
  { icon:'⚡', iconBg:'#fef9c3',
    img:'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=600&h=340&fit=crop',
    title:'Faster corrective action closure',
    desc:'Auto-assignment, deadline tracking, and escalation rules cut average corrective action time from weeks to days.' },
  { icon:'🏆', iconBg:'#d1fae5',
    img:'https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=340&fit=crop',
    title:'Proactive safety culture',
    desc:'Scheduled inspections, recognition, and near-miss reporting shift teams from reactive to proactive safety management.' },
  { icon:'📁', iconBg:'#ede9fe',
    img:'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=600&h=340&fit=crop',
    title:'Audit-ready compliance',
    desc:'Every inspection, finding, and corrective action is captured in an unalterable audit trail. Ready for OSHA, ISO, or RIDDOR inspection instantly.' },
  { icon:'📈', iconBg:'#dbeafe',
    img:'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=600&h=340&fit=crop',
    title:'Data-driven decisions',
    desc:'Trend analysis, repeat-finding reports, and site benchmarking surface systemic issues before they become incidents.' },
  { icon:'🔭', iconBg:'#fef3c7',
    img:'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=600&h=340&fit=crop',
    title:'Field-to-boardroom visibility',
    desc:'From frontline checklists to executive dashboards — leadership sees safety performance in real time, not next quarter.' },
]

const FAQS = [
  { q:'What is audit and inspection software?', a:'Audit and inspection software digitizes the entire inspection lifecycle: scheduling, mobile checklist completion, finding capture, CAPA management, and compliance reporting. It replaces paper clipboards and spreadsheets with a systematic, traceable workflow.' },
  { q:'Does the software work offline?', a:'Yes. All SDS Manager EHS modules work on iOS and Android with full offline sync. Inspectors complete checklists and capture photo evidence without connectivity. Data syncs automatically when the device reconnects.' },
  { q:'What inspection standards are supported?', a:'ISO 45001, OSHA (29 CFR 1910/1926), GHS, HACCP, ISO 14001, and custom standards. Templates are fully configurable for your industry and regulatory jurisdiction.' },
]

const RELATED = [
  { icon:'▲', title:'Incident Reporting & Management', sub:'Capture and investigate every safety event.', to:'/us/ehs-software/incident-management-software/' },
  { icon:'⚠️', title:'Risk Management', sub:'Identify hazards, assess risks, implement controls.', to:'/us/ehs-software/risk-management-software/' },
  { icon:'🛡️', title:'EHS Overview', sub:'Complete health, safety & compliance.', to:'/us/ehs-software/' },
]

export default function AuditInspection() {
  return (
    <>
      <Helmet>
        <title>Audit & Inspection Software | SDS Manager EHS | US</title>
        <meta name="description" content="Mobile EHS audit and inspection software with offline sync, automated CAPA, and real-time compliance dashboards. Built on your SDS library." />
      </Helmet>

      <ProductHero
        breadcrumb="EHS / Audit & Inspection"
        h1="Inspections that close the loop automatically."
        desc="Mobile checklists, offline sync, and automated corrective actions — with every finding connected to your SDS library and risk register."
        ctas={[{label:'Start Free Trial',to:'/us/signup/'},{label:'Book a Demo',to:'/us/contact-us/',cls:'btn-secondary'}]}
        trust={['Offline iOS & Android','Auto-CAPA assignment','ISO 45001 aligned']}
        img="https://sdsmanager.com/images/ehs/inspection.webp"
      />

      <section style={{ background:'var(--gray-50)', padding:'80px var(--gutter)' }}>
        <div className="container">
          <SectionLabel>Core Features</SectionLabel>
          <h2 style={{ fontFamily:'var(--font-display)', fontSize:'clamp(1.875rem,3.5vw,2.25rem)', fontWeight:800, color:'var(--navy-800)', textAlign:'center', marginBottom:48 }}>
            Everything your audit team needs.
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
          <h2 style={{ fontFamily:'var(--font-display)', fontSize:'clamp(1.875rem,3.5vw,2.25rem)', fontWeight:800, color:'var(--navy-800)', textAlign:'center', marginBottom:48 }}>
            Built for consistent, defensible audits.
          </h2>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:20 }} className="why-3">
            {WHY_CARDS.map(f => <ImageCard key={f.title} {...f} />)}
          </div>
        </div>
        <style>{`@media(max-width:900px){.why-3{grid-template-columns:repeat(2,1fr)!important}}@media(max-width:540px){.why-3{grid-template-columns:1fr!important}}`}</style>
      </section>

      <PageFAQ items={FAQS} />
      <RelatedModules modules={RELATED} />
      <PageCTA title="Start running better audits today." desc="Schedule, inspect, correct, and report — in one connected platform." cta="Start Free Trial" ctaTo="/us/signup/" ghost="Book a Demo" ghostTo="/us/contact-us/" />
    </>
  )
}
