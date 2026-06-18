import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'

/* ── All real data from sds_deep_extracted_data.json ────────────── */
const CATEGORIES = [
  { id:'all',  label:'All Categories',               icon:'📚', count:50 },
  { id:'wsc',  label:'Workplace Safety Compliance',  icon:'🦺', count:12, url:'https://sdsmanager.com/us/content-library/workplace-safety-compliance/' },
  { id:'csh',  label:'Chemical Safety & Handling',   icon:'⚗️', count:12, url:'https://sdsmanager.com/us/content-library/chemical-safety-handling/' },
  { id:'hrm',  label:'Hazard & Risk Management',     icon:'⚠️', count:12, url:'https://sdsmanager.com/us/content-library/hazard-risk-management/' },
  { id:'er',   label:'Emergency Response',           icon:'🚨', count:4,  url:'https://sdsmanager.com/us/content-library/emergency-response/' },
  { id:'std',  label:'Safety Training & Documentation', icon:'📋', count:9, url:'https://sdsmanager.com/us/content-library/safety-training-documentation/' },
  { id:'aic',  label:'Audit & Inspection Checklists',icon:'✅', count:5,  url:'https://sdsmanager.com/us/content-library/audit-inspection-checklists/' },
  { id:'iss',  label:'Industry-Specific Safety',     icon:'🏭', count:5,  url:'https://sdsmanager.com/us/content-library/industry-specific-safety/' },
]

/* All docs built from real scraped data */
const DOCS = [
  /* ── Safety Training & Documentation ─── */
  { cat:'std', date:'Jun 12, 2026', type:'Excel Tracker',
    title:'EHS Training Matrix Tracker',
    desc:'A single source of truth for managing workplace training records and ensuring employees possess the knowledge and skills required to perform their jobs safely.',
    img:'https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=340&fit=crop',
    url:'https://sdsmanager.com/us/content-library/safety-training-documentation/ehs-training-matrix-tracker/' },
  { cat:'std', date:'Jun 08, 2026', type:'PDF Guide',
    title:'Chemical Quality Assurance (QA) Training Guide',
    desc:'Covers the full scope of chemical QA: the standards that govern it, the testing methods that underpin it, and the documentation that proves it.',
    img:'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=600&h=340&fit=crop',
    url:'https://sdsmanager.com/us/content-library/safety-training-documentation/chemical-quality-assurance-qa-training-guide/' },
  { cat:'std', date:'May 18, 2026', type:'PDF Guideline',
    title:'Warehouse Safety Guideline and Checklist',
    desc:'Whether you manage a distribution center, manufacturing warehouse, or logistics hub, this warehouse safety guide will help your team reduce risks and strengthen operational efficiency.',
    img:'https://images.unsplash.com/photo-1553413077-190dd305871c?w=600&h=340&fit=crop',
    url:'https://sdsmanager.com/us/content-library/safety-training-documentation/warehouse-safety-guideline-and-checklist/' },
  { cat:'std', date:'May 12, 2026', type:'PDF Guide',
    title:'OSHA Regulatory Compliance Training',
    desc:'The set of required worker education topics built into 29 CFR Part 1910 standards, telling employers what to teach, who must attend, and how often.',
    img:'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=600&h=340&fit=crop',
    url:'https://sdsmanager.com/us/content-library/safety-training-documentation/osha-regulatory-compliance-training/' },
  { cat:'std', date:'May 08, 2026', type:'PDF Guide',
    title:'PPE Training Guide',
    desc:'Walks safety managers, supervisors, and workers through the essentials of PPE compliance — types of PPE, donning and doffing, care, maintenance, and disposal protocols.',
    img:'https://images.unsplash.com/photo-1530026405186-ed1f139313f8?w=600&h=340&fit=crop',
    url:'https://sdsmanager.com/us/content-library/safety-training-documentation/ppe-training-guide/' },
  { cat:'std', date:'Apr 10, 2026', type:'Word Template',
    title:'Safety Incentive Program Template',
    desc:'A structured, practical framework to design, implement, and manage effective safety incentive initiatives across your organization.',
    img:'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=600&h=340&fit=crop',
    url:'https://sdsmanager.com/us/content-library/safety-training-documentation/' },
  { cat:'std', date:'Jan 09, 2026', type:'PDF Guide',
    title:'OSHA First Aid Training & Standards',
    desc:"Explains OSHA's first aid requirements, employer responsibilities, training expectations, and when first aid and CPR training are mandatory.",
    img:'https://images.unsplash.com/photo-1603398938378-e54eab446dde?w=600&h=340&fit=crop',
    url:'https://sdsmanager.com/us/content-library/safety-training-documentation/' },
  { cat:'std', date:'Sep 24, 2025', type:'PowerPoint',
    title:'Chemical Laboratory Safety Powerpoint',
    desc:'Free Chemical Lab Safety PowerPoint covering hazards, PPE, emergency actions, and waste management — ready to present to your workforce.',
    img:'https://images.unsplash.com/photo-1554475901-4538ddfbccc2?w=600&h=340&fit=crop',
    url:'https://sdsmanager.com/us/content-library/safety-training-documentation/' },
  { cat:'std', date:'Sep 24, 2025', type:'PowerPoint',
    title:'Hazard Communication Training PPT',
    desc:'Free Hazard Communication training PPT covering GHS labels, SDS use, pictograms, hazards, PPE, and emergency steps — ready to present to your workforce.',
    img:'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=340&fit=crop',
    url:'https://sdsmanager.com/us/content-library/safety-training-documentation/' },

  /* ── Hazard & Risk Management ────────── */
  { cat:'hrm', date:'Jun 08, 2026', type:'PDF Template',
    title:'NFPA 70e Electrical Safety Program Template',
    desc:'A documented set of policies, procedures, and controls required under NFPA 70E — protecting workers from arc flash, electric shock, and electrocution.',
    img:'https://images.unsplash.com/photo-1621905251918-48416bd8575a?w=600&h=340&fit=crop',
    url:'https://sdsmanager.com/us/content-library/hazard-risk-management/nfpa-70e-electrical-safety-program-template/' },
  { cat:'hrm', date:'Jun 01, 2026', type:'PDF Template',
    title:'Field Safety Corrective Action (FSCA) Template',
    desc:'A ready-to-use framework for documenting and communicating corrective actions across regulated industries including medical devices, chemicals, and pharmaceuticals.',
    img:'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&h=340&fit=crop',
    url:'https://sdsmanager.com/us/content-library/hazard-risk-management/field-safety-corrective-action-fsca-template/' },
  { cat:'hrm', date:'Jun 08, 2026', type:'PDF Guideline',
    title:'Hazardous Material Handling and Storage Guideline',
    desc:'Establishes safe procedures for managing chemicals and dangerous substances throughout their lifecycle — receiving, labeling, handling, storing, transporting, and disposal.',
    img:'https://images.unsplash.com/photo-1574169208507-84376144848b?w=600&h=340&fit=crop',
    url:'https://sdsmanager.com/us/content-library/hazard-risk-management/hazardous-material-handling-and-storage-guideline/' },
  { cat:'hrm', date:'May 22, 2026', type:'Word Template',
    title:'Corrective Action Plan Template',
    desc:'Used to investigate and resolve nonconformances — identifies the root cause and sets out the steps to fix the problem and stop it from recurring.',
    img:'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=340&fit=crop',
    url:'https://sdsmanager.com/us/content-library/hazard-risk-management/corrective-action-plan-template/' },
  { cat:'hrm', date:'Apr 24, 2026', type:'PDF Template',
    title:'Plan-Do-Check-Act (PDCA) Template',
    desc:"A repeatable framework to identify hazards, implement controls, measure results, and drive improvement — free PDCA action plan template.",
    img:'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=600&h=340&fit=crop',
    url:'https://sdsmanager.com/us/content-library/hazard-risk-management/' },
  { cat:'hrm', date:'Mar 18, 2026', type:'Word Template',
    title:'Construction Risk Assessment Template',
    desc:'A structured and consistent way to identify hazards, evaluate risks, and implement effective control measures on construction sites.',
    img:'https://images.unsplash.com/photo-1504148455328-c376907d081c?w=600&h=340&fit=crop',
    url:'https://sdsmanager.com/us/content-library/hazard-risk-management/' },
  { cat:'hrm', date:'Mar 16, 2026', type:'Excel Template',
    title:'Risk Assessment Matrix Template',
    desc:'A color-coded 5x5 grid that scores risks by Likelihood and Impact, producing a score from 1 to 25 — the industry standard risk matrix format.',
    img:'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=340&fit=crop',
    url:'https://sdsmanager.com/us/content-library/hazard-risk-management/' },
  { cat:'hrm', date:'Jan 28, 2026', type:'PDF Template',
    title:'Job Hazard Analysis (JHA) Form - Template',
    desc:'Helps identify workplace hazards, assess risks, and implement control measures. Supports OSHA-aligned safety planning across multiple industries.',
    img:'https://images.unsplash.com/photo-1607863680198-23d4b2565df0?w=600&h=340&fit=crop',
    url:'https://sdsmanager.com/us/content-library/hazard-risk-management/' },

  /* ── Workplace Safety Compliance ─────── */
  { cat:'wsc', date:'May 29, 2026', type:'PDF Guide',
    title:'OSHA Respiratory Protection Standard: A Simplified Guide',
    desc:"Covers how employers select, provide, fit-test, maintain, and train workers to use respirators wherever airborne hazards can't be fully controlled.",
    img:'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600&h=340&fit=crop',
    url:'https://sdsmanager.com/us/content-library/workplace-safety-compliance/osha-respiratory-protection-standard/' },
  { cat:'wsc', date:'May 05, 2026', type:'PDF Form',
    title:'Equipment Disposal Form',
    desc:'Ensures every item removed from active use is properly documented, approved, and handled in accordance with internal policies and environmental standards.',
    img:'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=340&fit=crop',
    url:'https://sdsmanager.com/us/content-library/workplace-safety-compliance/equipment-disposal-form/' },
  { cat:'wsc', date:'Apr 20, 2026', type:'Word Template',
    title:'HSE Management System Template',
    desc:'A structured framework organizations use to manage workplace HSE performance, integrating policies, procedures, and controls to identify hazards and meet legal obligations.',
    img:'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=600&h=340&fit=crop',
    url:'https://sdsmanager.com/us/content-library/workplace-safety-compliance/' },
  { cat:'wsc', date:'Apr 03, 2026', type:'Word Template',
    title:'Occupational Health Risk Assessment Template',
    desc:'Helps employers identify workplace hazards, evaluate their risks, and implement control measures to protect workers from occupational health impacts.',
    img:'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&h=340&fit=crop',
    url:'https://sdsmanager.com/us/content-library/workplace-safety-compliance/' },
  { cat:'wsc', date:'Mar 27, 2026', type:'Word Template',
    title:'Health and Safety Risk Assessment Template',
    desc:'A simple, structured document that helps organizations systematically identify workplace hazards, assess risks, and implement effective control measures.',
    img:'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=600&h=340&fit=crop',
    url:'https://sdsmanager.com/us/content-library/workplace-safety-compliance/' },
  { cat:'wsc', date:'Mar 09, 2026', type:'Excel Checklist',
    title:'ISO 31000 Risk Management Checklist',
    desc:'A self-assessment tool that helps organizations identify, evaluate, and close gaps in their risk management practices against the ISO 31000 standard.',
    img:'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=600&h=340&fit=crop',
    url:'https://sdsmanager.com/us/content-library/workplace-safety-compliance/' },
  { cat:'wsc', date:'Mar 06, 2026', type:'PDF Template',
    title:'Fire Safety Risk Assessment Template',
    desc:'Provides a clear, structured approach to identifying fire hazards, assessing people at risk, and implementing effective fire prevention and protection measures.',
    img:'https://images.unsplash.com/photo-1578328819058-b69f3a3b0f6b?w=600&h=340&fit=crop',
    url:'https://sdsmanager.com/us/content-library/workplace-safety-compliance/' },
  { cat:'wsc', date:'Feb 17, 2026', type:'Word Template',
    title:'Workplace Stress Risk Assessment Checklist',
    desc:"Helps employers identify what could cause harm to employees' mental health and find ways to reduce those risks across all job pressures and working conditions.",
    img:'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&h=340&fit=crop',
    url:'https://sdsmanager.com/us/content-library/workplace-safety-compliance/' },

  /* ── Chemical Safety & Handling ──────── */
  { cat:'csh', date:'Apr 17, 2026', type:'PDF Form',
    title:'Hazardous Chemical Waste Disposal Form',
    desc:'A formal record that captures essential information about hazardous waste, enabling safe collection, transportation, treatment, and disposal in compliance with EPA regulations.',
    img:'https://images.unsplash.com/photo-1564325724739-bae0bd08762c?w=600&h=340&fit=crop',
    url:'https://sdsmanager.com/us/content-library/chemical-safety-handling/' },
  { cat:'csh', date:'Apr 01, 2026', type:'Word Template',
    title:'Manual Handling Risk Assessment Template',
    desc:'Helps organisations systematically identify hazardous manual handling tasks, assess the level of risk, and implement effective control measures to protect workers.',
    img:'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&h=340&fit=crop',
    url:'https://sdsmanager.com/us/content-library/chemical-safety-handling/' },
  { cat:'csh', date:'Jan 28, 2026', type:'Excel Template',
    title:'Flammable Chemical List Template Under GHS Classification',
    desc:'An editable, downloadable template to help maintain a safer workplace — explains what flammable chemicals are and how they are classified under GHS.',
    img:'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=600&h=340&fit=crop',
    url:'https://sdsmanager.com/us/content-library/chemical-safety-handling/' },
  { cat:'csh', date:'Jan 28, 2026', type:'PDF Assessment',
    title:'Chemical Storage Risk Assessment',
    desc:'A comprehensive risk assessment designed to identify hazards associated with the storage, handling, movement, and use of hazardous chemicals.',
    img:'https://images.unsplash.com/photo-1576086213369-97a306d36557?w=600&h=340&fit=crop',
    url:'https://sdsmanager.com/us/content-library/chemical-safety-handling/' },
  { cat:'csh', date:'Dec 12, 2025', type:'PDF Procedure',
    title:'Chemical Spill Response Procedure and Safety Guidelines',
    desc:'Outlines what a chemical spill procedure is, why it is important, and the step-by-step actions required to effectively manage both minor and major spills.',
    img:'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=600&h=340&fit=crop',
    url:'https://sdsmanager.com/us/content-library/chemical-safety-handling/' },
  { cat:'csh', date:'Nov 28, 2025', type:'PDF Template',
    title:'Chemical Hygiene Plan Template - Editable PDF',
    desc:'Easy-to-use Chemical Hygiene Plan (CHP) template providing clear guidance and compliance-ready content to help you build a safe lab environment.',
    img:'https://images.unsplash.com/photo-1631563019676-dade57bd4a09?w=600&h=340&fit=crop',
    url:'https://sdsmanager.com/us/content-library/chemical-safety-handling/' },
  { cat:'csh', date:'Nov 14, 2025', type:'Excel Template',
    title:'Chemical Inventory Template - Editable PDF',
    desc:'Record and monitor all hazardous and non-hazardous chemicals, including quantities, CAS numbers, manufacturers, and GHS Hazard Classifications.',
    img:'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=340&fit=crop',
    url:'https://sdsmanager.com/us/content-library/chemical-safety-handling/' },
  { cat:'csh', date:'Jul 24, 2025', type:'PDF Template',
    title:'Safety Data Sheet (SDS) Template',
    desc:'Ensure every chemical in your workplace is documented correctly with this editable SDS template following internationally recognized GHS formatting.',
    img:'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=600&h=340&fit=crop',
    url:'https://sdsmanager.com/us/content-library/chemical-safety-handling/' },

  /* ── Emergency Response ───────────────── */
  { cat:'er', date:'Mar 03, 2026', type:'Word Template',
    title:'Emergency Action Plan (EAP) Template',
    desc:'Designed for organisations handling chemicals and hazardous materials — step-by-step emergency procedures, evacuation guidance, and chemical incident response aligned with SDS requirements.',
    img:'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&h=340&fit=crop',
    url:'https://sdsmanager.com/us/content-library/emergency-response/' },
  { cat:'er', date:'Feb 27, 2026', type:'Word Template',
    title:'Crisis Response Plan Template',
    desc:"A ready-to-use framework that helps organizations prepare for, respond to, and recover from unexpected events that could disrupt operations or threaten employee safety.",
    img:'https://images.unsplash.com/photo-1612831455359-970e23a1e4e9?w=600&h=340&fit=crop',
    url:'https://sdsmanager.com/us/content-library/emergency-response/' },
  { cat:'er', date:'Nov 03, 2025', type:'PDF Template',
    title:'Incident Report – Full Investigation Template',
    desc:'A comprehensive incident investigation guide to help you collect evidence, uncover root causes, and create a full-scale incident report from scene documentation to corrective actions.',
    img:'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&h=340&fit=crop',
    url:'https://sdsmanager.com/us/content-library/emergency-response/' },
  { cat:'er', date:'Oct 24, 2025', type:'PDF Form',
    title:'First Response Incident Report Template',
    desc:'Helps document workplace incidents quickly and accurately — a structured format for recording key details, immediate actions, and follow-up measures.',
    img:'https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=600&h=340&fit=crop',
    url:'https://sdsmanager.com/us/content-library/emergency-response/' },

  /* ── Audit & Inspection Checklists ────── */
  { cat:'aic', date:'May 05, 2026', type:'Excel Template',
    title:'Health and Safety Management Systems Audit Template',
    desc:"A structured review of an organization's safety policies, procedures, controls, and records to determine how well the system identifies, manages, and minimizes workplace hazards.",
    img:'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=600&h=340&fit=crop',
    url:'https://sdsmanager.com/us/content-library/audit-inspection-checklists/health-and-safety-management-systems-audit-template/' },
  { cat:'aic', date:'Apr 13, 2026', type:'Excel Checklist',
    title:'EHS Audit Checklist',
    desc:'Acts as a safety auditing tool to review how well an organization meets environmental, health, and safety requirements across all major regulatory areas.',
    img:'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=340&fit=crop',
    url:'https://sdsmanager.com/us/content-library/audit-inspection-checklists/' },
  { cat:'aic', date:'Feb 27, 2026', type:'Excel Template',
    title:'ISO 27001 Internal Audit Template',
    desc:'A globally harmonized checklist aligned with ISO/IEC 27001:2022 designed to simplify the internal audit process for organizations of all sizes.',
    img:'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=600&h=340&fit=crop',
    url:'https://sdsmanager.com/us/content-library/audit-inspection-checklists/' },
  { cat:'aic', date:'Jan 23, 2026', type:'Excel Checklist',
    title:'Warehouse Safety Audit Checklist',
    desc:'Supports organizations in evaluating safety practices and compliance in warehouse environments — consistent monitoring and documented inspections.',
    img:'https://images.unsplash.com/photo-1553413077-190dd305871c?w=600&h=340&fit=crop',
    url:'https://sdsmanager.com/us/content-library/audit-inspection-checklists/' },
  { cat:'aic', date:'Aug 21, 2025', type:'Excel Toolkit',
    title:'OSHA Compliance Checklist Toolkit',
    desc:'Walks you through safety, recordkeeping, PPE, HazCom, and more so you can spot gaps, assign actions, and document compliance in one place.',
    img:'https://images.unsplash.com/photo-1607863680198-23d4b2565df0?w=600&h=340&fit=crop',
    url:'https://sdsmanager.com/us/content-library/audit-inspection-checklists/' },

  /* ── Industry-Specific Safety ─────────── */
  { cat:'iss', date:'Apr 27, 2026', type:'PDF Checklist',
    title:'Retail Health and Safety Checklist',
    desc:'Covers key safety requirements for retail environments including chemical storage, emergency exits, ergonomics, and customer-facing hazards.',
    img:'https://images.unsplash.com/photo-1526178613658-3f1622045557?w=600&h=340&fit=crop',
    url:'https://sdsmanager.com/us/content-library/industry-specific-safety/' },
  { cat:'iss', date:'Apr 06, 2026', type:'PDF Template',
    title:'HACCP Plan Monitoring Template',
    desc:'A food management system that identifies and controls potential hazards in food production from the raw materials stage through to consumption.',
    img:'https://images.unsplash.com/photo-1574181611642-58be68d20b04?w=600&h=340&fit=crop',
    url:'https://sdsmanager.com/us/content-library/industry-specific-safety/' },
  { cat:'iss', date:'Mar 30, 2026', type:'PDF Template',
    title:'Risk Assessment Method Statement (RAMS) Template',
    desc:'A two-part safety document — the risk assessment identifies hazards and controls needed; the method statement outlines how the work will be carried out safely.',
    img:'https://images.unsplash.com/photo-1504148455328-c376907d081c?w=600&h=340&fit=crop',
    url:'https://sdsmanager.com/us/content-library/industry-specific-safety/' },
  { cat:'iss', date:'Feb 06, 2026', type:'PDF Checklist',
    title:'OSHA Construction Site Safety Checklist',
    desc:'A structured document used to identify hazards and verify that equipment, environments, and work procedures meet federal safety standards on construction sites.',
    img:'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&h=340&fit=crop',
    url:'https://sdsmanager.com/us/content-library/industry-specific-safety/' },
  { cat:'iss', date:'Nov 07, 2025', type:'PDF Guide',
    title:'List of Harmful Chemicals in Food - PDF',
    desc:'Lists common toxic chemicals found in foods and packaging, explaining their sources, potential effects on human health, and how they are regulated across different regions.',
    img:'https://images.unsplash.com/photo-1574169208507-84376144848b?w=600&h=340&fit=crop',
    url:'https://sdsmanager.com/us/content-library/industry-specific-safety/' },
]

/* type → colors */
const TYPE_BG = {
  'Excel Tracker':'#d1fae5','Excel Template':'#d1fae5','Excel Checklist':'#d1fae5','Excel Toolkit':'#d1fae5',
  'PDF Guide':'#dbeafe','PDF Template':'#dbeafe','PDF Guideline':'#dbeafe','PDF Form':'#f3f4f6',
  'PDF Procedure':'#fee2e2','PDF Assessment':'#dbeafe','PDF Checklist':'#dbeafe',
  'Word Template':'#ede9fe','PowerPoint':'#fef3c7',
}
const TYPE_FG = {
  'Excel Tracker':'#065f46','Excel Template':'#065f46','Excel Checklist':'#065f46','Excel Toolkit':'#065f46',
  'PDF Guide':'#1e40af','PDF Template':'#1e40af','PDF Guideline':'#1e40af','PDF Form':'#374151',
  'PDF Procedure':'#991b1b','PDF Assessment':'#1e40af','PDF Checklist':'#1e40af',
  'Word Template':'#5b21b6','PowerPoint':'#92400e',
}

export default function ContentLibrary() {
  const [activeCat, setActiveCat] = useState('all')
  const [search, setSearch] = useState('')

  const filtered = DOCS.filter(d => {
    const matchCat = activeCat === 'all' || d.cat === activeCat
    const q = search.toLowerCase()
    const matchSearch = !q || d.title.toLowerCase().includes(q) || d.desc.toLowerCase().includes(q) || d.type.toLowerCase().includes(q)
    return matchCat && matchSearch
  })

  return (
    <>
      <Helmet>
        <title>SDS Management & Chemical Safety Document Library | US</title>
        <meta name="description" content="Free templates, checklists, guides, and forms for SDS management, chemical safety, OSHA compliance, and EHS training. Downloaded by safety managers in 150+ countries." />
      </Helmet>

      {/* Hero matching screenshot exactly */}
      <div style={{ background:'linear-gradient(180deg,#f0f4ff 0%,#fff 100%)', padding:'60px var(--gutter) 32px', borderBottom:'1px solid var(--border-subtle)' }}>
        <h1 style={{ fontFamily:'var(--font-display)', fontSize:'clamp(1.5rem,3vw,2rem)', fontWeight:800, color:'var(--navy-800)', textAlign:'center', marginBottom:20, letterSpacing:'-0.015em' }}>
          SDS Management & Chemical Safety Document Library
        </h1>
        {/* Search bar matching screenshot */}
        <div style={{ maxWidth:660, margin:'0 auto', display:'flex', alignItems:'center', gap:8, background:'#fff', border:'1.5px solid var(--border-default)', borderRadius:'var(--radius-md)', padding:'6px 6px 6px 14px', boxShadow:'var(--shadow-sm)' }}>
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="var(--gray-400)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink:0 }}><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
          <input value={search} onChange={e=>setSearch(e.target.value)}
            placeholder="Search templates, checklists, guides…"
            style={{ flex:1, border:'none', outline:'none', fontSize:14.5, background:'transparent', color:'var(--text-body)' }} />
          <button style={{ width:32, height:32, borderRadius:6, background:'var(--gray-100)', border:'1px solid var(--border-subtle)', display:'grid', placeItems:'center', cursor:'pointer' }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--gray-500)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="4" y1="6" x2="20" y2="6"/><line x1="8" y1="12" x2="16" y2="12"/><line x1="11" y1="18" x2="13" y2="18"/></svg>
          </button>
        </div>
      </div>

      {/* Body */}
      <div style={{ display:'grid', gridTemplateColumns:'200px 1fr', maxWidth:'var(--container-max)', margin:'0 auto', padding:'24px var(--gutter) 80px', gap:28 }} className="cl-layout">

        {/* Sidebar — exactly matches screenshot */}
        <aside>
          <div style={{ position:'sticky', top:'calc(var(--nav-h) + 16px)', background:'#fff', border:'1px solid var(--border-subtle)', borderRadius:'var(--radius-lg)', overflow:'hidden', boxShadow:'var(--shadow-sm)' }}>
            <div style={{ padding:'11px 14px', borderBottom:'1px solid var(--border-subtle)', fontSize:13, fontWeight:700, color:'var(--navy-800)', background:'var(--gray-50)' }}>Categories</div>
            {CATEGORIES.map(cat => (
              <button key={cat.id} onClick={()=>setActiveCat(cat.id)}
                style={{ width:'100%', textAlign:'left', padding:'9px 14px', fontSize:13, fontWeight:activeCat===cat.id?600:400, background:activeCat===cat.id?'var(--blue-100)':'transparent', color:activeCat===cat.id?'var(--blue-700)':'var(--text-body)', border:'none', cursor:'pointer', fontFamily:'var(--font-body)', borderLeft:`3px solid ${activeCat===cat.id?'var(--blue-600)':'transparent'}`, transition:'all var(--dur-fast)', display:'block' }}>
                {cat.label}
              </button>
            ))}
          </div>
        </aside>

        {/* Cards grid — matching screenshot 3-col layout */}
        <main>
          {/* Category description */}
          {activeCat !== 'all' && (
            <div style={{ marginBottom:20, padding:'12px 16px', background:'var(--blue-50)', borderRadius:'var(--radius-md)', fontSize:14, color:'var(--text-muted)', borderLeft:'3px solid var(--blue-600)' }}>
              {CATEGORIES.find(c=>c.id===activeCat)?.desc || `Showing ${filtered.length} documents in ${CATEGORIES.find(c=>c.id===activeCat)?.label}`}
            </div>
          )}

          {filtered.length === 0 ? (
            <div style={{ textAlign:'center', padding:'60px 20px', color:'var(--text-muted)' }}>
              <div style={{ fontSize:40, marginBottom:12 }}>🔍</div>
              <p style={{ fontSize:16 }}>No documents match "{search}". Try a different search term.</p>
            </div>
          ) : (
            <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:0 }} className="cl-grid">
              {filtered.map((doc, i) => (
                <a key={i} href={doc.url} target="_blank" rel="noreferrer" style={{ textDecoration:'none', display:'flex', flexDirection:'column', borderBottom:'1px solid var(--border-subtle)', borderRight:'1px solid var(--border-subtle)' }}
                  onMouseEnter={e=>e.currentTarget.style.background='var(--gray-25)'}
                  onMouseLeave={e=>e.currentTarget.style.background='#fff'}>
                  {/* Image — full bleed like screenshot */}
                  <div style={{ position:'relative', overflow:'hidden', background:'var(--gray-50)' }}>
                    <img src={doc.img} alt={doc.title}
                      style={{ width:'100%', aspectRatio:'16/9', objectFit:'cover', display:'block' }}
                      loading="lazy"
                      onError={e=>{e.target.parentElement.style.background='var(--blue-50)';e.target.style.display='none';e.target.parentElement.style.minHeight='180px'}} />
                    {/* SDS Manager badge — top left like screenshot */}
                    <div style={{ position:'absolute', top:10, left:10, background:'rgba(255,255,255,.95)', borderRadius:6, padding:'4px 8px', display:'flex', alignItems:'center', gap:5, boxShadow:'0 1px 4px rgba(0,0,0,.15)' }}>
                      <svg width="13" height="13" viewBox="0 0 56 56" fill="none"><g transform="translate(28 22) rotate(45)"><rect x="-15" y="-15" width="13" height="13" rx="3" fill="#0F1F3D"/><rect x="2" y="-15" width="13" height="13" rx="3" fill="#F5A623"/><rect x="-15" y="2" width="13" height="13" rx="3" fill="#2756C5"/><rect x="2" y="2" width="13" height="13" rx="3" fill="#00B4A6"/></g><path d="M14 40 L24 50 L44 28" stroke="#2756C5" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/></svg>
                      <span style={{ fontSize:8, fontWeight:800, color:'var(--navy-800)', letterSpacing:'0.04em' }}>SDS MANAGER</span>
                    </div>
                    {/* File type badge — bottom right */}
                    <div style={{ position:'absolute', bottom:8, right:8, background:TYPE_BG[doc.type]||'#f3f4f6', color:TYPE_FG[doc.type]||'#374151', fontSize:10, fontWeight:700, borderRadius:'var(--radius-sm)', padding:'2px 8px' }}>
                      {doc.type}
                    </div>
                  </div>
                  {/* Text body */}
                  <div style={{ padding:'12px 16px 16px', flex:1, display:'flex', flexDirection:'column' }}>
                    <h3 style={{ fontFamily:'var(--font-display)', fontSize:14.5, fontWeight:700, color:'var(--navy-800)', lineHeight:1.35, margin:'0 0 8px' }}>{doc.title}</h3>
                    <p style={{ fontSize:12.5, color:'var(--text-muted)', lineHeight:1.6, flex:1, margin:0 }}>{doc.desc}</p>
                    <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginTop:12, paddingTop:10, borderTop:'1px solid var(--gray-100)' }}>
                      <span style={{ fontSize:11.5, color:'var(--text-faint)' }}>{doc.date}</span>
                      <span style={{ fontSize:12.5, color:'var(--blue-600)', fontWeight:600, display:'inline-flex', alignItems:'center', gap:3 }}>
                        Read More
                        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                      </span>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          )}
        </main>
      </div>

      {/* CTA — matches screenshot blue banner */}
      <div style={{ background:'var(--blue-600)', padding:'28px var(--gutter)', display:'flex', alignItems:'center', justifyContent:'space-between', flexWrap:'wrap', gap:16 }}>
        <div>
          <p style={{ color:'#fff', fontFamily:'var(--font-display)', fontWeight:700, fontSize:18, margin:0 }}>Ready to get started?</p>
          <p style={{ color:'rgba(255,255,255,.8)', fontSize:14, margin:'4px 0 0' }}>Schedule a demo today!</p>
        </div>
        <Link to="/us/contact-us/" style={{ background:'var(--yellow-500)', color:'var(--navy-800)', fontWeight:700, fontSize:14, padding:'10px 24px', borderRadius:'var(--radius-pill)', textDecoration:'none', whiteSpace:'nowrap' }}>
          Schedule a Demo
        </Link>
      </div>

      <style>{`
        @media(max-width:900px){.cl-layout{grid-template-columns:1fr!important}.cl-grid{grid-template-columns:repeat(2,1fr)!important}}
        @media(max-width:540px){.cl-grid{grid-template-columns:1fr!important}}
        .cl-grid a:nth-child(3n){border-right:none}
      `}</style>
    </>
  )
}
