import { Link } from 'react-router-dom'
import { IMG_RISK_HERO } from '../assets'
import { Helmet } from 'react-helmet-async'
import { SectionHeader, FeatureRow, CTASection, TestimonialCard } from '../components/UI'

export default function RiskAssessment() {
  return (
    <>
      <Helmet>
        <title>Everything You Need for Chemical Safety — In One Platform | US</title>
        <meta name="description" content="Perform risk assessments, manage procedures, and give teams mobile access to always up-to-date SDSs." />
      </Helmet>
      <section className="hero-dark" style={{ padding: '108px 24px 80px', textAlign: 'center' }}>
        <div style={{ position: 'relative', zIndex: 1, maxWidth: 700, margin: '0 auto' }}>
          <h1 className="hero-dark-title display">Everything You Need for Chemical Safety — In One Platform</h1>
          <p style={{ color: 'rgba(255,255,255,.75)', fontSize: 17, marginBottom: 32, lineHeight: 1.75 }}>Perform risk assessments, manage procedures, and give teams mobile access to always up-to-date SDSs.</p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/us/signup/" className="btn btn-primary btn-lg">Start Free Trial</Link>
            <Link to="/us/contact-us/" className="btn btn-outline-white btn-lg">Schedule a Demo</Link>
          </div>
          <div style={{ display: 'flex', gap: 20, justifyContent: 'center', marginTop: 24, fontSize: 13, color: 'rgba(255,255,255,.55)', flexWrap: 'wrap' }}>
            {['Unilever','Airgas','DeLonghi','Thule','DHL'].map(b => <span key={b} className="trust-pill">{b}</span>)}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <FeatureRow eyebrow="SDS Management" title="Complete SDS access from anywhere" desc="Store sheets by location, assign site admins, and generate unique QR codes. Employees can view SDSs on any device — even offline — via QR, intranet, or the SDS App. All sheets stay automatically updated." list={['Store SDSs organized by location','Generate unique QR codes per location','Access via app, browser, QR, or intranet','Works fully offline on mobile devices','Automatic revision monitoring & update alerts','AI quality validation on all sheets']} cta="Search the SDS Database" ctaTo="/us/search/"
            visual={<div style={{ padding: 8 }}>{[['QR Poster — Storage Room A','✓ 24 SDSs accessible'],['QR Poster — Lab B','✓ 12 SDSs accessible'],['QR Poster — Warehouse','✓ 58 SDSs accessible'],['QR Poster — Reception','✓ 8 SDSs accessible']].map(([name,status],i)=><div key={i} style={{display:'flex',justifyContent:'space-between',padding:'11px 14px',background:'white',borderRadius:8,marginBottom:8,border:'1px solid var(--gray-100)',fontSize:13}}><span style={{fontWeight:600,color:'var(--navy-800)'}}>{name}</span><span style={{color:'var(--teal-600)',fontWeight:600,fontSize:12}}>{status}</span></div>)}</div>}
          />
          <FeatureRow reverse eyebrow="Risk Assessment" title="Identify hazards and create risk assessments in one place" desc="SDS Manager checks your chemical inventory against regulatory restricted lists. It then helps you build detailed risk assessments explaining hazards, required PPE, and control measures employees need to work safely." list={['Check chemicals against REACH, SVHC, and restricted lists','Build GHS-aligned risk assessments per chemical','Specify required PPE and control measures','Track hazard categories: Explosive, Flammable, Toxic, Environmental','Link risk assessments to specific job procedures']} cta="Learn More" ctaTo="/us/features/"
            visual={<div style={{ textAlign: 'center', padding: 16, fontSize: 64 }}>🛡️</div>}
          />
          <FeatureRow eyebrow="Job Hazard Analysis" title="Create job procedures that protect your team" desc="SDS Manager lets you create job procedures following OSHA, REACH, and COSHH standards. Document tasks involving hazardous chemicals or other risks — assign to employees and collect electronic read receipts." list={['OSHA, REACH, and COSHH compliant procedures','Document chemical and non-chemical hazards','Assign procedures to specific workers or teams','Collect electronic read receipts and confirmations','Voice-assisted risk assessment on mobile']} cta="Start Free Trial" ctaTo="/us/signup/"
            visual={<div style={{ textAlign: 'center', padding: 16, fontSize: 64 }}>📋</div>}
          />
        </div>
      </section>
      <section className="section section-gray">
        <div className="container" style={{ maxWidth: 700 }}>
          <div style={{ textAlign: 'center', marginBottom: 40 }}>
            <span className="eyebrow section-label">Customer Story</span>
            <h2 className="section-title">Geneva Nitrogen's Journey to Safety &amp; Efficiency</h2>
          </div>
          <TestimonialCard quote="I love SDS Manager! The QR codes that I was able to post around the facility to expedite finding SDSs is the greatest thing you have done for companies! I would absolutely recommend SDS Manager to other companies! It is so easy to use, and it really is a no-brainer if you manage SDSs for your company!" name="Michael Chappell" role="QEHS&S Manager at Geneva Nitrogen" color="#00B4A6" />
          <div style={{ textAlign: 'center', marginTop: 20 }}>
            <Link to="/us/customer-stories/geneva-nitrogen-takes-safety-to-new-heights-with-sds-manager/" className="btn btn-outline">Read the full customer story →</Link>
          </div>
        </div>
      </section>
      <CTASection title="Start your safety improvement journey." desc="Go paperless, boost productivity, reduce risks, and save time on audits with SDS Manager." primary="Start Free Trial" secondary="Schedule a Demo" />
    </>
  )
}
