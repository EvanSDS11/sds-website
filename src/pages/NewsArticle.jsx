import { useParams, Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { CTASection } from '../components/UI'

const ARTICLES = {
  'sds-manager-ai-sds-validation': {
    title: 'SDS Manager Releases AI-Powered SDS Validation',
    date: 'June 12, 2026', category: 'Product Update', readTime: '4 min read',
    h1: 'SDS Manager Releases AI-Powered SDS Validation',
    body: [
      { type: 'h2', text: 'What AI Validation Checks' },
      { type: 'p', text: "SDS Manager's AI Validation checks all 16 SDS sections against HazCom 2025, GHS Rev 7, and REACH simultaneously, returning Pass, Conditional, or Fail for every document in your library. The validation engine identifies missing fields, incorrect classifications, outdated precautionary statements, and regulatory mismatches — in seconds." },
      { type: 'h2', text: 'What the Results Look Like' },
      { type: 'p', text: "Each SDS receives a structured validation report broken down by section. Sections that pass are marked green. Sections flagged for review show specific issues — for example, 'Section 2.1: Missing GHS07 pictogram for acute oral toxicity Category 5' or 'Section 8.1: OEL value outdated, OSHA PEL revised in 2025.'" },
      { type: 'p', text: "The validation is triggered automatically when a new SDS is added to your library and can be run on demand on any existing document. Results feed directly into the Compliance Dashboard so you can prioritize review work across your entire library." },
      { type: 'h2', text: 'Why This Matters' },
      { type: 'p', text: "OSHA HazCom 2025 — aligning with GHS Rev 7 — is driving the most significant update to SDS requirements in a decade. Many suppliers are still distributing SDSs created under GHS Rev 3, and safety managers have no easy way to know which documents in their library are out of date. AI Validation gives safety managers clarity at scale." },
    ],
  },
  'global-workplace-chemical-risks-estimated-to-rise-by-about-67-percent-in-2026': {
    title: 'Global Workplace Chemical Risks Estimated to Rise by About 67% in 2026',
    date: 'May 28, 2026', category: 'Industry News', readTime: '6 min read',
    h1: 'Global Workplace Chemical Risks Estimated to Rise by About 67 Percent in 2026',
    body: [
      { type: 'h2', text: 'Chemical Hazards Remain a Significant Threat to Worker Health' },
      { type: 'p', text: 'Global workplace safety data shows chemical exposure risks persist and are projected to grow significantly over the coming years. New industrial chemicals, increased manufacturing output, and evolving regulatory landscapes are converging to create a more complex chemical safety environment for EHS teams worldwide.' },
      { type: 'h2', text: 'Millions of Workers Face Chemical Exposure Daily' },
      { type: 'p', text: 'The International Labour Organization estimates that more than 2 billion workers are exposed to hazardous chemicals in the workplace. Chemical-related occupational diseases account for a significant share of the estimated 1.9 million work-related deaths per year globally.' },
      { type: 'p', text: 'The 67% projected increase reflects expanding use of novel chemicals in manufacturing, increased use of chemical processes in previously low-exposure industries, and a growing workforce in developing regions where chemical safety infrastructure is still maturing.' },
      { type: 'h2', text: 'What Safety Managers Can Do Now' },
      { type: 'p', text: 'Maintaining an accurate, up-to-date SDS library is the foundation of chemical safety compliance. Organizations that centralize their SDS management, implement regular compliance audits, and ensure worker access to safety information are significantly better positioned to manage chemical risk — regardless of how the regulatory landscape shifts.' },
    ],
  },
  'osha-2026-record-fines-and-how-small-businesses-can-cut-them-by-80-percent': {
    title: 'OSHA 2026: Record Fines and How Small Businesses Can Cut Them by 80%',
    date: 'May 14, 2026', category: 'Compliance', readTime: '5 min read',
    h1: 'OSHA 2026: Record Fines and How Small Businesses Can Cut Them by 80 Percent',
    body: [
      { type: 'p', text: "OSHA penalties reached record levels in 2026, with willful violations now carrying fines of up to $165,514 per occurrence. For small businesses operating on tight margins, a single serious violation can be existential." },
      { type: 'h2', text: "How Small Businesses Can Reduce Fines" },
      { type: 'p', text: "The good news: OSHA's small business penalty reduction program can cut fines by up to 80% for businesses with 25 or fewer employees, and up to 60% for businesses with 26–100 employees — but only if you act quickly and demonstrate good faith compliance efforts." },
      { type: 'p', text: "Key steps include maintaining an up-to-date SDS library, documented hazard communication training, proper chemical labeling, and a written Hazard Communication Program. SDS Manager automates the SDS management portion of this compliance requirement." },
      { type: 'h2', text: "The Most Common HazCom Violations" },
      { type: 'p', text: "OSHA consistently lists Hazard Communication (HCS) among its top 10 most cited standards. Common violations include missing or outdated SDSs, unlabeled containers, lack of employee training documentation, and no written Hazard Communication Program." },
    ],
  },
}

export default function NewsArticle() {
  const { slug } = useParams()
  const article = ARTICLES[slug]

  if (!article) {
    return (
      <div style={{ textAlign: 'center', padding: '120px 24px' }}>
        <h1 style={{ fontSize: 24, color: 'var(--navy-800)', marginBottom: 16 }}>Article not found</h1>
        <Link to="/us/chemical-hse-news/" className="btn btn-primary">← Back to News</Link>
      </div>
    )
  }

  return (
    <>
      <Helmet>
        <title>{article.title} | SDS Manager | US</title>
      </Helmet>

      <div style={{ background: 'var(--gray-50)', borderBottom: '1px solid var(--gray-100)', padding: '108px 24px 48px', textAlign: 'center' }}>
        <div style={{ display: 'flex', gap: 8, justifyContent: 'center', marginBottom: 16 }}>
          <span className="tag tag-blue">{article.category}</span>
          <span className="tag tag-gray">{article.readTime}</span>
        </div>
        <h1 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 'clamp(24px,4vw,40px)', fontWeight: 800, color: 'var(--navy-800)', maxWidth: 760, margin: '0 auto 16px', lineHeight: 1.2 }}>{article.h1}</h1>
        <div style={{ fontSize: 14, color: 'var(--gray-400)' }}>🗓 {article.date} · SDS Manager Editorial Team</div>
      </div>

      <section className="section">
        <div className="container" style={{ maxWidth: 720 }}>
          <Link to="/us/chemical-hse-news/" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 14, color: 'var(--blue-600)', fontWeight: 600, marginBottom: 32 }}>← Back to Chemical & HSE News</Link>
          <article>
            {article.body.map((block, i) => {
              if (block.type === 'h2') return <h2 key={i} style={{ fontSize: 22, fontWeight: 800, color: 'var(--navy-800)', margin: '36px 0 14px', lineHeight: 1.3 }}>{block.text}</h2>
              if (block.type === 'p') return <p key={i} style={{ fontSize: 16, color: 'var(--gray-600)', lineHeight: 1.85, marginBottom: 18 }}>{block.text}</p>
              return null
            })}
          </article>

          <div style={{ background: 'rgba(39,86,197,.05)', border: '1px solid rgba(39,86,197,.12)', borderRadius: 14, padding: 28, marginTop: 48 }}>
            <h3 style={{ fontSize: 16, fontWeight: 700, color: 'var(--navy-800)', marginBottom: 10 }}>Stay ahead of chemical safety regulations</h3>
            <p style={{ fontSize: 14, color: 'var(--text-muted)', marginBottom: 16, lineHeight: 1.7 }}>SDS Manager automatically monitors your library for regulatory updates and alerts you when SDSs need attention. 30-day free trial — no credit card required.</p>
            <Link to="/us/signup/" className="btn btn-primary">Start Free Trial →</Link>
          </div>
        </div>
      </section>

      <CTASection title="Ready to take control of your chemical safety?" desc="Join 10,000+ safety managers who rely on SDS Manager for OSHA HazCom compliance." primary="Start Free Trial" secondary="Book a Demo" />
    </>
  )
}
