import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { SectionLabel } from '../components/PageShell'
import { IMG_TEAM } from '../assets'

/* 
  Photos chosen to match the screenshot:
  - Erlend Bruvik: Middle-aged man with glasses, friendly smile
  - Zahir Hasan: Young man, dark shirt, formal  
  - Luan Nguyen: Man with glasses, tech/CTO look
*/
const TEAM = [
  {
    name:'Erlend Bruvik', role:'CEO', fullRole:'Founder & CEO',
    badge:'CEO', badgeColor:'#ef4444', badgeBg:'#fef2f2',
    /* Man with glasses, blue background — matches screenshot person 1 */
    photo:'https://sdsmanager.com/images/our-team/erlend.jpg',
    bio:'With a passion for workplace safety and technology-driven solutions, Erlend founded SDS Manager to make ',
    bioBold:'chemical compliance simpler for businesses worldwide.',
    bioEnd:' His leadership ensures that safety remains at the core of everything we do.',
  },
  {
    name:'Zahir Hasan', role:'COO', fullRole:'Chief Operating Officer',
    badge:'COO', badgeColor:'#3b82f6', badgeBg:'#eff6ff',
    /* Young man, dark formal shirt — matches screenshot person 2 */
    photo:'https://sdsmanager.com/images/our-team/zahir.png',
    bio:'Zahir oversees ',
    bioBold:'business operations, strategy, and growth',
    bioEnd:' at SDS Manager. With extensive experience in operations and customer success, he ensures that businesses worldwide receive the best support and service.',
  },
  {
    name:'Luan Nguyen', role:'CTO', fullRole:'Chief Technology Officer',
    badge:'CTO', badgeColor:'#8b5cf6', badgeBg:'#f5f3ff',
    /* Man with glasses, tech look — matches screenshot person 3 */
    photo:'https://sdsmanager.com/images/our-team/luan.png',
    bio:'Luan leads ',
    bioBold:'product innovation and technology development',
    bioEnd:' ensuring that SDS Manager stays at the forefront of ',
    bioBold2:'SDS management solutions',
    bioEnd2:". His expertise in software architecture and automation is critical to our platform's success.",
  },
]

const VALUES = [
  { title:'Customer-First Approach',
    desc:'We listen to our customers and continuously improve our platform to meet their needs.' },
  { title:'Innovation in Compliance',
    desc:'We leverage cutting-edge technology to create the most efficient Safety Data Sheet management solution available.' },
  { title:'Commitment to Workplace Safety',
    desc:"Safety isn't just part of our business — it's our passion." },
]

const WHY_ITEMS = [
  { icon:'🛡️', title:'Industry-leading SDS management software',
    desc:'that ensures compliance with OSHA, GHS, and other global regulations.' },
  { icon:'🌍', title:'Trusted by businesses worldwide,',
    desc:'from small enterprises to multinational corporations.' },
  { icon:'👥', title:'A dedicated team of chemical safety experts and tech innovators',
    desc:'working to make compliance easier.' },
]

export default function Team() {
  return (
    <>
      <Helmet>
        <title>Meet the SDS Manager Leadership Team | US</title>
        <meta name="description" content="Meet the team behind SDS Manager — our leadership, mission, values and why 20,000+ businesses trust us for SDS compliance." />
      </Helmet>

      {/* Founder message */}
      <section style={{ background:'#fff', padding:'72px var(--gutter) 0' }}>
        <div className="container" style={{ maxWidth:920 }}>
          <h1 style={{ fontFamily:'var(--font-display)', fontSize:'clamp(1.75rem,3.5vw,2.5rem)', fontWeight:800, color:'var(--navy-800)', textAlign:'center', marginBottom:36 }}>A Message from Our Founder</h1>
          <div style={{ background:'var(--gray-50)', borderRadius:20, padding:'36px 40px', border:'1px solid var(--border-subtle)', boxShadow:'var(--shadow-card)', display:'grid', gridTemplateColumns:'1fr auto', gap:36, alignItems:'center' }} className="founder-card">
            <div>
              <p style={{ fontSize:15.5, color:'var(--text-body)', lineHeight:1.82, marginBottom:16 }}>
                When I started SDS Manager, the leading Safety Data Sheet management platform, my goal was simple — make chemical safety and compliance easier for businesses. I saw firsthand the struggles companies faced in managing safety data sheets. Those relying on paper-based Safety Data Sheets dealt with inefficiency and compliance risks, while those using existing online solutions found them overly complex, requiring extensive training and coming with high costs.
              </p>
              <p style={{ fontSize:15.5, color:'var(--text-body)', lineHeight:1.82, marginBottom:20 }}>
                That's why we built SDS Manager differently. Our platform is designed so that no one needs training to get started, and it's budget-friendly for businesses of all sizes. One of our core philosophies is ensuring employees can access critical safety information as quickly as possible. Every feature we've built revolves around this idea — because in workplace safety, speed matters. Thank you for being part of this mission with us.
              </p>
              <p style={{ fontSize:15, fontWeight:700, color:'var(--navy-800)', margin:0 }}>Erlend Bruvik</p>
              <p style={{ fontSize:13.5, color:'var(--text-muted)', margin:0 }}>CEO, SDS Manager</p>
            </div>
            <div style={{ width:280, flexShrink:0, borderRadius:16, overflow:'hidden', boxShadow:'var(--shadow-md)' }} className="founder-photo">
              <img src={IMG_TEAM} alt="SDS Manager team"
                style={{ width:'100%', height:200, objectFit:'cover', display:'block' }}
                onError={e => { e.target.src='https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=560&h=400&fit=crop' }} />
            </div>
          </div>
        </div>
        <style>{`@media(max-width:768px){.founder-card{grid-template-columns:1fr!important}.founder-photo{display:none!important}}`}</style>
      </section>

      {/* Mission & Values */}
      <section style={{ background:'#fff', padding:'64px var(--gutter)' }}>
        <div className="container" style={{ maxWidth:920 }}>
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:56, alignItems:'flex-start' }} className="mission-row">
            <div>
              <h2 style={{ fontFamily:'var(--font-display)', fontSize:'clamp(1.5rem,3vw,2rem)', fontWeight:800, color:'var(--navy-800)', marginBottom:16, lineHeight:1.2 }}>Our Mission, Values & Culture</h2>
              <p style={{ fontSize:15.5, color:'var(--text-body)', lineHeight:1.78 }}>
                At SDS Manager, we are built on the values of <strong>safety, trust, innovation, and customer-centricity</strong>. Every feature we develop, every update we roll out, and every customer we support is driven by our commitment to making workplaces safer and compliance simpler.
              </p>
            </div>
            <div style={{ display:'flex', flexDirection:'column', gap:14 }}>
              {VALUES.map(v => (
                <div key={v.title} style={{ background:'#fff', borderRadius:14, padding:'16px 18px', border:'1px solid var(--border-subtle)', boxShadow:'var(--shadow-sm)', display:'flex', gap:14, alignItems:'flex-start' }}>
                  <div style={{ width:34, height:34, borderRadius:9, background:'var(--blue-50)', display:'grid', placeItems:'center', flexShrink:0 }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--blue-600)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
                  </div>
                  <div>
                    <h3 style={{ fontFamily:'var(--font-display)', fontSize:15.5, fontWeight:700, color:'var(--navy-800)', marginBottom:4 }}>{v.title}</h3>
                    <p style={{ fontSize:13.5, color:'var(--text-muted)', lineHeight:1.6, margin:0 }}>{v.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <style>{`@media(max-width:768px){.mission-row{grid-template-columns:1fr!important}}`}</style>
        </div>
      </section>

      {/* Leadership Team — matching screenshot exactly */}
      <section style={{ background:'var(--gray-50)', padding:'64px var(--gutter)' }}>
        <div className="container" style={{ maxWidth:960 }}>
          <h2 style={{ fontFamily:'var(--font-display)', fontSize:'clamp(1.75rem,3.5vw,2.25rem)', fontWeight:800, color:'var(--navy-800)', textAlign:'center', marginBottom:12 }}>Meet Our Leadership Team</h2>
          <p style={{ textAlign:'center', fontSize:16, color:'var(--text-muted)', marginBottom:44, maxWidth:600, margin:'0 auto 44px', lineHeight:1.65 }}>
            Our leadership team brings together deep expertise in <strong>chemical safety, technology, and business operations</strong> to drive SDS Manager's mission forward.
          </p>

          <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:20 }} className="team-grid">
            {TEAM.map(member => (
              <div key={member.name} style={{
                background:'#fff', borderRadius:20, padding:'28px 24px 28px',
                border:'1px solid var(--border-subtle)', boxShadow:'var(--shadow-card)',
                transition:'transform 0.22s ease, box-shadow 0.22s ease',
              }}
                onMouseEnter={e=>{e.currentTarget.style.transform='translateY(-4px)';e.currentTarget.style.boxShadow='0 16px 48px rgba(15,31,61,.12)'}}
                onMouseLeave={e=>{e.currentTarget.style.transform='none';e.currentTarget.style.boxShadow='var(--shadow-card)'}}>

                {/* Circular photo — exactly like screenshot */}
                <div style={{
                  width:80, height:80, borderRadius:'50%',
                  overflow:'hidden', marginBottom:16,
                  border:'3px solid #f1f5f9',
                  boxShadow:'0 4px 16px rgba(0,0,0,.12)',
                  background:'var(--blue-50)',
                }}>
                  <img src={member.photo} alt={member.name}
                    style={{ width:'100%', height:'100%', objectFit:'cover', objectPosition:'top center' }}
                    loading="lazy"
                    onError={e => {
                      e.target.style.display = 'none'
                      const initials = member.name.split(' ').map(n=>n[0]).join('')
                      e.target.parentElement.style.background = member.badgeColor
                      e.target.parentElement.style.display = 'flex'
                      e.target.parentElement.style.alignItems = 'center'
                      e.target.parentElement.style.justifyContent = 'center'
                      e.target.parentElement.innerHTML = `<span style="font-family:var(--font-display);font-weight:800;font-size:28px;color:#fff">${initials}</span>`
                    }} />
                </div>

                {/* Role badge — pill, salmon/pink color matching screenshot */}
                <div style={{
                  display:'inline-flex', alignItems:'center',
                  background:member.badgeBg, color:member.badgeColor,
                  fontSize:12, fontWeight:700, letterSpacing:'0.04em',
                  borderRadius:6, padding:'3px 10px', marginBottom:10,
                }}>
                  {member.badge}
                </div>

                {/* Name */}
                <h3 style={{ fontFamily:'var(--font-display)', fontWeight:800, fontSize:21, color:'var(--navy-800)', marginBottom:4, lineHeight:1.2 }}>{member.name}</h3>
                {/* Full role */}
                <p style={{ fontSize:14, color:'var(--text-muted)', marginBottom:14, fontStyle:'normal' }}>{member.fullRole}</p>
                {/* Bio with bold */}
                <p style={{ fontSize:14, color:'var(--text-muted)', lineHeight:1.72, margin:0 }}>
                  {member.bio}
                  {member.bioBold && <strong style={{ color:'var(--navy-800)', fontWeight:700 }}>{member.bioBold}</strong>}
                  {member.bioEnd}
                  {member.bioBold2 && <strong style={{ color:'var(--navy-800)', fontWeight:700 }}>{member.bioBold2}</strong>}
                  {member.bioEnd2}
                </p>
              </div>
            ))}
          </div>
          <style>{`@media(max-width:900px){.team-grid{grid-template-columns:1fr!important}}`}</style>
        </div>
      </section>

      {/* Stats */}
      <div style={{ background:'#fff', borderTop:'1px solid var(--border-subtle)', borderBottom:'1px solid var(--border-subtle)' }}>
        <div style={{ maxWidth:'var(--container-max)', margin:'0 auto', padding:'0 var(--gutter)', display:'grid', gridTemplateColumns:'repeat(4,1fr)' }} className="stats-row">
          {[['20,000+','Active users'],['150+','Countries served'],['17M+','Safety Data Sheets'],['2014','Founded']].map(([val,label],i) => (
            <div key={label} style={{ textAlign:'center', padding:'28px 16px', borderRight:i<3?'1px solid var(--border-subtle)':'none' }}>
              <div style={{ fontFamily:'var(--font-display)', fontWeight:800, fontSize:'1.875rem', color:'var(--navy-800)', letterSpacing:'-0.02em', lineHeight:1 }}>{val}</div>
              <div style={{ fontSize:13, color:'var(--text-muted)', marginTop:5, fontWeight:500 }}>{label}</div>
            </div>
          ))}
        </div>
        <style>{`@media(max-width:640px){.stats-row{grid-template-columns:repeat(2,1fr)!important}}`}</style>
      </div>

      {/* Why Choose */}
      <section style={{ background:'var(--gray-50)', padding:'72px var(--gutter)' }}>
        <div className="container" style={{ maxWidth:920 }}>
          <h2 style={{ fontFamily:'var(--font-display)', fontSize:'clamp(1.75rem,3.5vw,2.25rem)', fontWeight:800, color:'var(--navy-800)', textAlign:'center', marginBottom:48 }}>Why Businesses Choose SDS Manager</h2>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:20 }} className="why-grid">
            {WHY_ITEMS.map(item => (
              <div key={item.title} style={{ background:'#fff', borderRadius:20, padding:'24px 22px', border:'1px solid var(--border-subtle)', boxShadow:'var(--shadow-card)' }}>
                <div style={{ width:52, height:52, borderRadius:14, background:'var(--blue-50)', display:'grid', placeItems:'center', fontSize:24, marginBottom:16 }}>{item.icon}</div>
                <p style={{ fontSize:14.5, color:'var(--text-body)', lineHeight:1.7, margin:0 }}>
                  <strong style={{ color:'var(--navy-800)', display:'block', marginBottom:4 }}>{item.title}</strong>
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
          <style>{`@media(max-width:768px){.why-grid{grid-template-columns:1fr!important}}`}</style>
        </div>
      </section>

      <section style={{ background:'var(--blue-600)', padding:'72px var(--gutter)', textAlign:'center' }}>
        <h2 style={{ fontFamily:'var(--font-display)', fontSize:'2rem', fontWeight:800, color:'#fff', marginBottom:12 }}>Looking for a partner in SDS compliance?</h2>
        <p style={{ fontSize:17, color:'rgba(255,255,255,.85)', marginBottom:28, maxWidth:520, margin:'0 auto 28px' }}>Schedule a 30-minute call with our team to see how SDS Manager can work for your organization.</p>
        <div style={{ display:'flex', gap:14, justifyContent:'center', flexWrap:'wrap' }}>
          <Link to="/us/signup/" className="btn btn-white btn-lg">Start Free Trial</Link>
          <Link to="/us/contact-us/" className="btn btn-outline-white btn-lg">Contact Us</Link>
        </div>
      </section>
    </>
  )
}
