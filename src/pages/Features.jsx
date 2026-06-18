import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { SectionLabel } from '../components/PageShell'
import { ImageCard } from '../components/ImageCard'
import { CustomerLogoCarousel } from '../components/CustomerLogos'

const SDS_FEATURES = [
  { icon:'🔍', iconBg:'#dbeafe', img:'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&h=340&fit=crop', title:'Search SDS Database', desc:'Find any of 18M+ SDSs by product, supplier, CAS#, barcode, or ingredient. Pick the right SDS and add it instantly.' },
  { icon:'📷', iconBg:'#d1fae5', img:'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&h=340&fit=crop', title:'Scan Barcodes', desc:'Point your phone at a product barcode. SDS Manager identifies the product and shows matching SDSs from our database.' },
  { icon:'📄', iconBg:'#fef3c7', img:'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600&h=340&fit=crop', title:'Scan Paper Binders', desc:'Digitize your existing paper SDS binders. Our AI extracts data and matches products to the correct digital SDS.' },
  { icon:'📋', iconBg:'#ede9fe', img:'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=600&h=340&fit=crop', title:'Import Product List', desc:'Upload a CSV with your product list. We match each product to the right SDS and build your library automatically.' },
  { icon:'📁', iconBg:'#d1fae5', img:'https://images.unsplash.com/photo-1607863680198-23d4b2565df0?w=600&h=340&fit=crop', title:'Import SDS Files', desc:'Already have SDS PDFs? Upload them individually or as a ZIP. We extract data and link them to your products.' },
]
const MANAGE_FEATURES = [
  { icon:'🗺️', iconBg:'#dbeafe', img:'https://images.unsplash.com/photo-1553413077-190dd305871c?w=600&h=340&fit=crop', title:'Location Management', desc:'Create a location hierarchy matching your sites. Assign specific SDSs to each location for precise compliance.' },
  { icon:'📊', iconBg:'#d1fae5', img:'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=340&fit=crop', title:'Compliance Dashboard', desc:'See your library health at a glance. Track outdated SDSs, restricted substances, pending approvals, and AI quality scores.' },
  { icon:'🔔', iconBg:'#fef3c7', img:'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=600&h=340&fit=crop', title:'SDS Update Alerts', desc:'Receive instant alerts when newer revisions of your SDSs become available. Review and upgrade with one click.' },
  { icon:'🧪', iconBg:'#ede9fe', img:'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=600&h=340&fit=crop', title:'Restricted Substances', desc:'Automatically check your chemicals against REACH, SVHC, California Prop 65, and other restricted substance lists.' },
  { icon:'📝', iconBg:'#d1fae5', img:'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&h=340&fit=crop', title:'Risk Assessments', desc:'Build detailed risk assessments per chemical. Specify PPE, control measures, and attach to job procedures.' },
  { icon:'👷', iconBg:'#fef9c3', img:'https://images.unsplash.com/photo-1530026405186-ed1f139313f8?w=600&h=340&fit=crop', title:'Job Hazard Analysis', desc:'Create OSHA/COSHH/REACH compliant job procedures. Assign to workers and collect electronic read receipts.' },
  { icon:'📦', iconBg:'#ccfbf1', img:'https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?w=600&h=340&fit=crop', title:'Chemical Inventory', desc:'Track containers, quantities, and movements across all locations. Record arrivals, usage, and disposal with barcode scanning.' },
  { icon:'🏷️', iconBg:'#dbeafe', img:'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=600&h=340&fit=crop', title:'Label Generation', desc:'One-click GHS secondary container labels and DOT transport labels. Supports Dymo, Avery, Brady, and all standard sizes.' },
  { icon:'🤖', iconBg:'#fef3c7', img:'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=600&h=340&fit=crop', title:'AI Quality Validation', desc:'Gemini AI checks all 16 SDS sections against HazCom 2025, GHS Rev 7, and REACH — returning Pass/Conditional/Fail.' },
  { icon:'📈', iconBg:'#d1fae5', img:'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=600&h=340&fit=crop', title:'Reports & Analytics', desc:'Generate compliance reports for OSHA, EPA TRI reporting, and internal audits. Export as PDF or Excel.' },
  { icon:'🔗', iconBg:'#dbeafe', img:'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=600&h=340&fit=crop', title:'API Access', desc:'Integrate SDS data into your ERP, WMS, or ecommerce platform via our REST API. Supports webhooks.' },
  { icon:'🌐', iconBg:'#d1fae5', img:'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&h=340&fit=crop', title:'Multilingual Support', desc:'Translate SDSs into 39 languages. Perfect for global operations and multilingual workforces.' },
]
const ACCESS_FEATURES = [
  { icon:'📱', iconBg:'#dbeafe', img:'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&h=340&fit=crop', title:'SDS App (iOS & Android)', desc:'Native app for iOS and Android. Caches your full library for offline access in areas without connectivity.' },
  { icon:'🔢', iconBg:'#d1fae5', img:'https://images.unsplash.com/photo-1579389083395-4507e98b5e67?w=600&h=340&fit=crop', title:'QR Code Posters', desc:'Generate unique QR code posters for each location. Post them anywhere — employees scan to access all location SDSs.' },
  { icon:'🌐', iconBg:'#fef3c7', img:'https://images.unsplash.com/photo-1531973576160-7125cd663d86?w=600&h=340&fit=crop', title:'Intranet Access', desc:'Embed SDS access directly in your company intranet. Share a URL and employees can browse your library instantly.' },
  { icon:'🔒', iconBg:'#ede9fe', img:'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=600&h=340&fit=crop', title:'Offline Access', desc:'The SDS app caches your library locally. Workers in labs, warehouses, and remote sites always have safety information.' },
]

function Section({ label, title, features }) {
  return (
    <section style={{ padding:'72px var(--gutter)', background:'var(--gray-50)' }}>
      <div className="container">
        <SectionLabel>{label}</SectionLabel>
        <h2 style={{ fontFamily:'var(--font-display)', fontSize:'clamp(1.75rem,3vw,2.25rem)', fontWeight:800, color:'var(--navy-800)', textAlign:'center', marginBottom:48 }}>{title}</h2>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:20 }} className="feat-grid">
          {features.map(f => <ImageCard key={f.title} {...f} />)}
        </div>
      </div>
      <style>{`.feat-grid{} @media(max-width:1100px){.feat-grid{grid-template-columns:repeat(3,1fr)!important}} @media(max-width:768px){.feat-grid{grid-template-columns:repeat(2,1fr)!important}} @media(max-width:480px){.feat-grid{grid-template-columns:1fr!important}}`}</style>
    </section>
  )
}

export default function Features() {
  return (
    <>
      <Helmet>
        <title>SDS Manager Features — Complete Platform Overview | US</title>
        <meta name="description" content="Every SDS Manager feature: SDS library, chemical inventory, EHS, AI validation, labels, risk assessments, reports, and more." />
      </Helmet>

      <div style={{ background:'linear-gradient(180deg,var(--blue-50),#fff)', padding:'80px var(--gutter) 64px', textAlign:'center' }}>
        <div className="ds-overline" style={{ marginBottom:14, display:'block' }}>Everything in One Platform</div>
        <h1 style={{ fontFamily:'var(--font-display)', fontSize:'clamp(2rem,4.5vw,3rem)', fontWeight:800, color:'var(--navy-800)', marginBottom:16, letterSpacing:'-0.025em' }}>
          Chemical management made easy
        </h1>
        <p style={{ fontSize:18, color:'var(--text-muted)', maxWidth:560, margin:'0 auto 32px', lineHeight:1.65 }}>
          Every tool your safety team needs — in one connected platform, powered by 17M+ Safety Data Sheets.
        </p>
        <div style={{ display:'flex', gap:14, justifyContent:'center', flexWrap:'wrap' }}>
          <Link to="/us/signup/" className="btn btn-primary btn-lg">Start Free Trial</Link>
          <Link to="/us/pricing/" className="btn btn-secondary btn-lg">View Pricing</Link>
        </div>
      </div>

      <Section label="Build Your Library" title="Add SDSs fast, any way you want." features={SDS_FEATURES} />
      <Section label="Manage & Comply" title="Stay compliant without the manual work." features={MANAGE_FEATURES} />
      <Section label="Employee Access" title="Every worker, every device, anywhere." features={ACCESS_FEATURES} />

      <section style={{ background:'#fff', padding:'56px var(--gutter)' }}>
        <div className="container">
          <CustomerLogoCarousel label="Trusted by 10,000+ safety managers worldwide" />
        </div>
      </section>

      <section style={{ background:'var(--blue-600)', padding:'72px var(--gutter)', textAlign:'center' }}>
        <h2 style={{ fontFamily:'var(--font-display)', fontSize:'2rem', fontWeight:800, color:'#fff', marginBottom:12 }}>Ready to try every feature free?</h2>
        <p style={{ fontSize:17, color:'rgba(255,255,255,.82)', marginBottom:28, maxWidth:480, margin:'0 auto 28px' }}>30-day free trial — no credit card required.</p>
        <Link to="/us/signup/" className="btn btn-white btn-lg">Start Free Trial</Link>
      </section>
    </>
  )
}
