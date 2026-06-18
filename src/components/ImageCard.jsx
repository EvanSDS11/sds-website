import { Link } from 'react-router-dom'

/* ─────────────────────────────────────────────────────────────────────
   ImageCard — universal card with full-bleed photo header
   Matches screenshots 2 & 3 exactly:
   • Full-bleed photo
   • White rounded-square icon badge, bottom-left of photo
   • Title + desc below
   Used on ALL pages sitewide
───────────────────────────────────────────────────────────────────── */

export function ImageCard({ icon, iconBg, title, desc, img, imgAlt, children, to }) {
  const inner = (
    <div style={{
      background:'#fff', borderRadius:20, overflow:'hidden',
      border:'1px solid var(--border-subtle)', boxShadow:'var(--shadow-card)',
      transition:'transform 0.22s ease, box-shadow 0.22s ease',
      display:'flex', flexDirection:'column', height:'100%',
    }}
      onMouseEnter={e=>{e.currentTarget.style.transform='translateY(-4px)';e.currentTarget.style.boxShadow='0 16px 48px rgba(15,31,61,.13)'}}
      onMouseLeave={e=>{e.currentTarget.style.transform='none';e.currentTarget.style.boxShadow='var(--shadow-card)'}}>
      {/* Image area */}
      <div style={{ position:'relative', overflow:'hidden', background:'var(--blue-50)', flexShrink:0 }}>
        {img ? (
          <img src={img} alt={imgAlt||title}
            style={{ width:'100%', aspectRatio:'16/9.5', objectFit:'cover', display:'block' }}
            loading="lazy"
            onError={e=>{
              e.target.style.display='none'
              e.target.parentElement.style.minHeight='160px'
              e.target.parentElement.style.background='linear-gradient(135deg,var(--blue-50),var(--blue-100))'
            }} />
        ) : (
          <div style={{ aspectRatio:'16/9.5', background:'linear-gradient(135deg,var(--blue-50),var(--blue-100))' }}/>
        )}
        {/* Icon badge bottom-left — exactly matches screenshots */}
        {icon && (
          <div style={{
            position:'absolute', bottom:12, left:14,
            width:44, height:44, borderRadius:12,
            background: iconBg||'rgba(255,255,255,.96)',
            display:'grid', placeItems:'center',
            fontSize:22, boxShadow:'0 2px 10px rgba(0,0,0,.18)',
          }}>{icon}</div>
        )}
      </div>
      {/* Text */}
      <div style={{ padding:'16px 20px 22px', flex:1, display:'flex', flexDirection:'column' }}>
        <h3 style={{ fontFamily:'var(--font-display)', fontSize:16, fontWeight:700, color:'var(--navy-800)', marginBottom:8, lineHeight:1.3 }}>{title}</h3>
        <p style={{ fontSize:13.5, color:'var(--text-muted)', lineHeight:1.65, margin:0, flex:1 }}>{desc}</p>
        {children}
      </div>
    </div>
  )

  if (to) {
    return (
      <Link to={to} style={{ textDecoration:'none', display:'flex', flexDirection:'column', height:'100%' }}>
        {inner}
      </Link>
    )
  }
  return inner
}

/* SimpleCard — icon-only, no photo (EHS WHY cards matching Image 2) */
export function SimpleCard({ icon, iconBg, title, desc }) {
  return (
    <div style={{
      background:'#fff', borderRadius:20, padding:28,
      border:'1px solid var(--border-subtle)', boxShadow:'var(--shadow-card)',
      transition:'transform 0.22s ease, box-shadow 0.22s ease',
    }}
      onMouseEnter={e=>{e.currentTarget.style.transform='translateY(-4px)';e.currentTarget.style.boxShadow='0 12px 40px rgba(15,31,61,.12)'}}
      onMouseLeave={e=>{e.currentTarget.style.transform='none';e.currentTarget.style.boxShadow='var(--shadow-card)'}}>
      <div style={{ width:52, height:52, borderRadius:14, background:iconBg||'var(--blue-50)', display:'grid', placeItems:'center', fontSize:26, marginBottom:16, border:'1px solid rgba(0,0,0,.06)' }}>{icon}</div>
      <h3 style={{ fontFamily:'var(--font-display)', fontSize:16.5, fontWeight:700, color:'var(--navy-800)', marginBottom:8, lineHeight:1.3 }}>{title}</h3>
      <p style={{ fontSize:13.5, color:'var(--text-muted)', lineHeight:1.65, margin:0 }}>{desc}</p>
    </div>
  )
}
