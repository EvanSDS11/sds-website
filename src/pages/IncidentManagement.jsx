import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { ImageCard } from '../components/ImageCard'
import { ProductHero, SectionLabel, FeatureIconCard, PageCTA, RelatedModules, PageFAQ, IndustryPills } from '../components/PageShell'
import { Accordion } from '../components/UI'

/* Incident dashboard mockup matching PDF page 2 */
function IncidentDashboard() {
  const incidents = [
    {id:'INC-2026-0018',title:'Solvent spill — drum transfer area',site:'Manchester Works',type:'Env. release',sev:'S3',sevColor:'var(--warning)',status:'IN INVESTIGATION',statusColor:'var(--blue-600)'},
    {id:'INC-2026-0019',title:'Missing safety glasses — visitor escort',site:'Glass House',type:'Observation',sev:'S5',sevColor:'var(--gray-300)',status:'CLOSED',statusColor:'var(--success)'},
    {id:'INC-2026-0020',title:'Bruised shin — palletizer reload',site:'Glass House',type:'Injury',sev:'S3',sevColor:'var(--warning)',status:'CLOSED',statusColor:'var(--success)'},
    {id:'INC-2026-0009',title:'Forklift near-miss in Bay 3',site:'Glass House',type:'Near-miss',sev:'S4',sevColor:'var(--yellow-500)',status:'OPEN',statusColor:'var(--gray-400)'},
    {id:'INC-2026-0010',title:'Hand laceration on packaging line',site:'Glass House',type:'Injury',sev:'S3',sevColor:'var(--warning)',status:'OPEN',statusColor:'var(--gray-400)'},
    {id:'INC-2026-0015',title:'Slip on wet floor — fractured wrist',site:'Glass House',type:'Injury',sev:'S2',sevColor:'var(--danger)',status:'PENDING OSHA REVIEW',statusColor:'var(--danger)'},
  ]
  return (
    <div style={{ background:'#fff', borderRadius:'var(--radius-xl)', overflow:'hidden', border:'1px solid var(--border-subtle)', boxShadow:'var(--shadow-xl)' }}>
      {/* Topbar */}
      <div style={{ background:'var(--navy-800)', padding:'10px 16px', display:'flex', alignItems:'center', gap:10 }}>
        <div style={{ display:'flex', gap:5 }}>{['#ef4444','#f59e0b','#22c55e'].map(c=><div key={c} style={{ width:10,height:10,borderRadius:999,background:c }}/>)}</div>
        <div style={{ flex:1, display:'flex', alignItems:'center', gap:8 }}>
          <span style={{ fontSize:11, color:'rgba(255,255,255,.5)', fontFamily:'var(--font-mono)' }}>sdsmanager.com/us/incidents</span>
        </div>
      </div>
      {/* App chrome */}
      <div style={{ display:'flex', height:340 }}>
        {/* Sidebar */}
        <div style={{ width:52, background:'var(--gray-50)', borderRight:'1px solid var(--border-subtle)', display:'flex', flexDirection:'column', alignItems:'center', padding:'12px 0', gap:8 }}>
          {['⬛','▲','📋','✅','⚠️','🔍','📊','📄','✔️'].map((icon,i)=>(
            <div key={i} style={{ width:34,height:34,borderRadius:8,display:'grid',placeItems:'center',fontSize:14,background:i===1?'var(--blue-100)':'transparent',color:i===1?'var(--blue-600)':'var(--gray-400)' }}>{icon}</div>
          ))}
        </div>
        {/* Main */}
        <div style={{ flex:1, overflow:'auto' }}>
          <div style={{ padding:'12px 14px', borderBottom:'1px solid var(--border-subtle)', display:'flex', alignItems:'center', justifyContent:'space-between' }}>
            <div style={{ display:'flex', alignItems:'center', gap:8 }}>
              <span style={{ fontSize:18 }}>▲</span>
              <span style={{ fontFamily:'var(--font-display)', fontWeight:700, fontSize:15, color:'var(--navy-800)' }}>Incidents</span>
            </div>
            <div style={{ background:'var(--blue-600)', color:'#fff', fontSize:11, fontWeight:700, padding:'5px 12px', borderRadius:'var(--radius-pill)', cursor:'pointer' }}>+ Report incident</div>
          </div>
          {/* Stats row */}
          <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', borderBottom:'1px solid var(--border-subtle)' }}>
            {[['14','ALL',''],['9','OPEN','var(--yellow-500)'],['3','INVESTIGATING','var(--blue-600)'],['2','CLOSED','var(--success)']].map(([n,l,c])=>(
              <div key={l} style={{ padding:'10px 14px', borderRight:'1px solid var(--border-subtle)', textAlign:'center' }}>
                <div style={{ fontFamily:'var(--font-display)', fontWeight:800, fontSize:20, color:c||'var(--navy-800)' }}>{n}</div>
                <div style={{ fontSize:9.5, color:'var(--text-muted)', fontWeight:600, letterSpacing:'0.06em' }}>{l}</div>
              </div>
            ))}
          </div>
          {/* Table */}
          <table style={{ width:'100%', borderCollapse:'collapse', fontSize:11.5 }}>
            <thead>
              <tr style={{ background:'var(--gray-50)' }}>
                {['ID','TITLE','TYPE','SEVERITY','STATUS',''].map(h=><th key={h} style={{ padding:'7px 10px', textAlign:'left', fontSize:9.5, fontWeight:700, letterSpacing:'0.07em', color:'var(--text-muted)', borderBottom:'2px solid var(--border-subtle)', whiteSpace:'nowrap' }}>{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {incidents.map(inc=>(
                <tr key={inc.id} style={{ borderBottom:'1px solid var(--gray-50)' }}>
                  <td style={{ padding:'7px 10px', color:'var(--blue-600)', fontWeight:600, fontFamily:'var(--font-mono)', fontSize:10, whiteSpace:'nowrap' }}>{inc.id}</td>
                  <td style={{ padding:'7px 10px' }}>
                    <div style={{ fontWeight:600, color:'var(--navy-800)', fontSize:11 }}>{inc.title}</div>
                    <div style={{ fontSize:9.5, color:'var(--text-faint)' }}>{inc.site}</div>
                  </td>
                  <td style={{ padding:'7px 10px', color:'var(--text-muted)', fontSize:11 }}>{inc.type}</td>
                  <td style={{ padding:'7px 10px' }}><span style={{ fontSize:10, fontWeight:700, background:inc.sevColor+'22', color:inc.sevColor, borderRadius:4, padding:'2px 7px' }}>{inc.sev}</span></td>
                  <td style={{ padding:'7px 10px' }}><span style={{ fontSize:9.5, fontWeight:700, color:inc.statusColor }}>● {inc.status}</span></td>
                  <td style={{ padding:'7px 10px', color:'var(--text-faint)' }}>⋮</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

const SLIDES = [
  {
    icon:'📋', tag:'Incident & Hazard Reporting',
    title:'Incident & Hazard Reporting',
    desc:'Capture any event — injuries, near misses, hazards, environmental releases — instantly from mobile or desktop. Configurable forms adapt to your incident types.',
    features:['Mobile-first forms with offline sync','Anonymous reporting option','Voice-to-text field entry','Photo & video evidence upload','Auto-escalation by severity','Multi-language support'],
    img:'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&h=400&fit=crop',
  },
  {
    icon:'🔍', tag:'Investigation',
    title:'Investigation & Root Cause Analysis',
    desc:'Give investigators structured workflows to move from initial facts to root cause to corrective action using 5 Why, Fishbone, Bowtie, and Fault Tree methodologies.',
    features:['5 Why, Fishbone, Bowtie, Fault Tree','Witness statement & interview logging','Timeline reconstruction','Centralized photo/video/document evidence','Assignment, delegation, due-date tracking','Findings auto-link to CAPA'],
    img:'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&h=400&fit=crop',
  },
  {
    icon:'📊', tag:'Analytics',
    title:'Incident Tracking, Dashboards & Analytics',
    desc:'Real-time dashboards that show trends by location, department, incident type, severity, and time period. Eliminate manual report compilation with automated stakeholder delivery.',
    features:['Real-time dashboards with drill-down','Leading and lagging indicator monitoring','Open/overdue/closed views with aging','Multi-site benchmarking','Trends by site, type, severity, and time','Exportable reports for regulators and the board','Scheduled reports for stakeholders'],
    img:'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop',
  },
]

const WHY_CARDS = [
  {icon:'⚡',iconBg:'#fef9c3',img:'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=600&h=340&fit=crop',title:'Faster Incident Response',desc:'Mobile reporting and auto-escalation cut time-to-first-response from days to minutes.'},
  {icon:'👥',iconBg:'#dbeafe',img:'https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=340&fit=crop',title:'Higher Reporting Participation',desc:'Easy mobile forms, anonymous reporting, and multi-language support remove barriers.'},
  {icon:'🔄',iconBg:'#d1fae5',img:'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=600&h=340&fit=crop',title:'Fewer Recurring Incidents',desc:'Structured investigation and root cause analysis address systemic causes, not just symptoms.'},
  {icon:'📁',iconBg:'#ede9fe',img:'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=600&h=340&fit=crop',title:'Audit-Ready Documentation',desc:'Full audit trail from report to resolution satisfies OSHA, ISO 45001, and RIDDOR inspectors.'},
  {icon:'📊',iconBg:'#dbeafe',img:'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=340&fit=crop',title:'Data-Driven Safety Decisions',desc:'Real-time dashboards turn incident data into strategic safety intelligence.'},
  {icon:'🔗',iconBg:'#ccfbf1',img:'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=600&h=340&fit=crop',title:'Connected Safety Ecosystem',desc:'Incidents flow into risk registers, audit schedules, training plans, and compliance workflows.'},
]

const INDUSTRIES = [['🏗️','Construction'],['🏭','Manufacturing'],['🏥','Healthcare'],['🚛','Transportation'],['🛢️','Oil & Gas'],['🧪','Chemicals'],['⚡','Energy'],['💊','Pharmaceuticals']]

const FAQS = [
  {q:'What is incident reporting software?',a:'Incident reporting software is a digital tool that enables organizations to capture, classify, investigate, and resolve workplace safety events — from injuries and near-misses to hazardous conditions. It replaces paper-based reporting with structured digital workflows, automated escalation, and real-time tracking.'},
  {q:'What is the best incident management software?',a:'The best solution depends on your industry, scale, and integration needs. SDS Manager is purpose-built for EHS teams, connecting incident reporting to risk management, audit & inspection, training, and compliance in a single platform.'},
  {q:'How does incident tracking improve workplace safety?',a:'Incident tracking makes safety data visible and actionable. Real-time dashboards surface trends, automated alerts escalate high-severity events, root cause tools address systemic causes, and corrective action tracking ensures preventive measures are implemented and verified.'},
  {q:'Does SDS Manager support near-miss and hazard reporting?',a:'Yes. SDS Manager includes dedicated near-miss reporting with mobile-first forms, anonymous submission, and configurable hazard categories — tracked alongside recordable incidents in a unified system.'},
  {q:'Is SDS Manager\'s incident reporting cloud-based?',a:'Yes. Fully cloud-based with no on-premise installation. Includes a mobile app with offline sync, accessible from any browser. Deployment takes days, not months.'},
  {q:'How does it integrate with other EHS modules?',a:'Investigation findings auto-generate corrective actions through built-in CAPA workflows. Incident trends feed Risk Management reassessments. Audit schedules adjust based on incident hotspots. Every module shares a single data layer — no duplicate entry, no silos.'},
]

import React, { useState } from 'react'

export default function IncidentManagement() {
  const [slide, setSlide] = useState(0)
  const s = SLIDES[slide]

  return (
    <>
      <Helmet>
        <title>Incident Management Software | EHS & Safety | SDS Manager | US</title>
        <meta name="description" content="Report, investigate, track, and resolve workplace incidents from one centralized system. Cloud SaaS, iOS & Android, offline sync." />
      </Helmet>

      <ProductHero
        breadcrumb="SDS Manager EHS · Incident Reporting & Management"
        h1="Incident reporting that captures every event"
        h1accent="and resolves every cause"
        desc="Report, investigate, track, and resolve workplace incidents, hazards, near misses, and environmental events from one centralized system."
        ctas={[{label:'Request a Demo', to:'/us/contact-us/', cls:'btn-secondary'},{label:'Start Free Trial', to:'/us/signup/'}]}
        trust={['Cloud SaaS · iOS & Android','Offline sync','5–7 day migration']}
        img="https://sdsmanager.com/images/ehs/incidents.webp"
      />

      {/* Live dashboard mockup */}
      <section style={{ background:'var(--gray-50)', padding:'64px var(--gutter)' }}>
        <div className="container">
          <IncidentDashboard />
        </div>
      </section>

      {/* Core capabilities — slide carousel */}
      <section style={{ background:'#fff', padding:'80px var(--gutter)' }}>
        <div className="container">
          <SectionLabel>Core Capabilities</SectionLabel>
          <h2 style={{ fontFamily:'var(--font-display)', fontSize:'clamp(1.75rem,3.5vw,2.25rem)', fontWeight:800, color:'var(--navy-800)', textAlign:'center', marginBottom:8, letterSpacing:'-0.02em' }}>
            One platform for incident reporting, investigation, and response.
          </h2>
          <p style={{ textAlign:'center', fontSize:17, color:'var(--text-muted)', marginBottom:48, maxWidth:620, margin:'0 auto 48px', lineHeight:1.65 }}>
            Our online incident reporting software centralizes the entire incident lifecycle — from initial report submission to investigation, corrective action, compliance tracking, and closure.
          </p>

          {/* Slide tabs */}
          <div style={{ display:'flex', justifyContent:'center', gap:8, marginBottom:32, flexWrap:'wrap' }}>
            {SLIDES.map((sl,i)=>(
              <button key={i} onClick={()=>setSlide(i)}
                style={{ padding:'8px 18px', borderRadius:'var(--radius-pill)', border:'1.5px solid', borderColor:i===slide?'var(--blue-600)':'var(--border-subtle)', background:i===slide?'var(--blue-600)':'#fff', color:i===slide?'#fff':'var(--text-muted)', fontSize:13.5, fontWeight:600, cursor:'pointer', fontFamily:'var(--font-body)', transition:'all var(--dur-base)' }}>
                {sl.icon} {sl.tag}
              </button>
            ))}
          </div>

          {/* Slide content */}
          <div style={{ background:'var(--gray-50)', borderRadius:'var(--radius-2xl)', padding:36, border:'1px solid var(--border-subtle)' }}>
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:40, alignItems:'center' }} className="slide-grid">
              <div>
                <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:14 }}>
                  <div style={{ width:36, height:36, borderRadius:'var(--radius-sm)', background:'var(--blue-50)', display:'grid', placeItems:'center', fontSize:18 }}>{s.icon}</div>
                  <span style={{ fontSize:11, fontWeight:700, letterSpacing:'0.1em', textTransform:'uppercase', color:'var(--blue-600)' }}>— {s.tag}</span>
                </div>
                <h3 style={{ fontFamily:'var(--font-display)', fontSize:22, fontWeight:800, color:'var(--navy-800)', marginBottom:12 }}>{s.title}</h3>
                <p style={{ fontSize:14.5, color:'var(--text-muted)', lineHeight:1.7, marginBottom:20 }}>{s.desc}</p>
                <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'8px 16px' }}>
                  {s.features.map(f=>(
                    <div key={f} style={{ display:'flex', alignItems:'flex-start', gap:8 }}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--blue-600)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink:0, marginTop:3 }}><path d="M20 6 9 17l-5-5"/></svg>
                      <span style={{ fontSize:13, color:'var(--gray-700)', lineHeight:1.4 }}>{f}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div style={{ borderRadius:'var(--radius-xl)', overflow:'hidden', aspectRatio:'4/3', boxShadow:'var(--shadow-lg)' }}>
                <img src={s.img} alt={s.title} style={{ width:'100%', height:'100%', objectFit:'cover' }} loading="lazy" />
              </div>
            </div>
          </div>
        </div>
        <style>{`@media(max-width:900px){.slide-grid{grid-template-columns:1fr!important}}`}</style>
      </section>

      {/* Why SDS Manager EHS */}
      <section style={{ background:'var(--gray-50)', padding:'80px var(--gutter)' }}>
        <div className="container">
          <SectionLabel>Why SDS Manager EHS?</SectionLabel>
          <h2 style={{ fontFamily:'var(--font-display)', fontSize:'clamp(1.75rem,3.5vw,2.25rem)', fontWeight:800, color:'var(--navy-800)', textAlign:'center', marginBottom:48, letterSpacing:'-0.02em' }}>
            From reporting to resolution to measurable safety outcomes.
          </h2>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:20 }} className="why-grid">
            {WHY_CARDS.map(c=><FeatureIconCard key={c.title} {...c} />)}
          </div>
          <style>{`@media(max-width:900px){.why-grid{grid-template-columns:repeat(2,1fr)!important}}@media(max-width:540px){.why-grid{grid-template-columns:1fr!important}}`}</style>
        </div>
      </section>

      {/* Industries */}
      <section style={{ background:'#fff', padding:'72px var(--gutter)' }}>
        <div className="container">
          <SectionLabel>Industries</SectionLabel>
          <h2 style={{ fontFamily:'var(--font-display)', fontSize:'clamp(1.75rem,3.5vw,2.25rem)', fontWeight:800, color:'var(--navy-800)', textAlign:'center', marginBottom:12, letterSpacing:'-0.02em' }}>
            Incident management built for your industry.
          </h2>
          <p style={{ textAlign:'center', fontSize:16, color:'var(--text-muted)', marginBottom:40 }}>Configurable workflows for industry-specific incidents and compliance requirements.</p>
          <IndustryPills industries={INDUSTRIES} />
        </div>
      </section>

      <PageCTA eyebrow="Ready to Act?" title="Stop chasing paper. Start preventing incidents." desc="See how SDS Manager gives your team the tools to report faster, investigate deeper, and resolve smarter." cta="Request Your Demo" ctaTo="/us/contact-us/" ghost="Start Free Trial" ghostTo="/us/signup/" />

      <RelatedModules modules={[
        {icon:'⚠️',title:'Risk Management',sub:'Identify hazards, assess risks, implement controls.',to:'/us/ehs-software/risk-management-software/'},
        {icon:'📋',title:'Audit & Inspection',sub:'Digitize audits with mobile checklists and scheduling.',to:'/us/ehs-software/audit-inspection-software/'},
        {icon:'🛡️',title:'EHS Overview',sub:'Complete health, safety & compliance in one platform.',to:'/us/ehs-software/'},
      ]} />

      <PageFAQ items={FAQS} />
    </>
  )
}
