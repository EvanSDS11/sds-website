// Scrolling customer logo carousel using real manifest URLs
import { ALL_CUSTOMER_LOGOS } from '../assets'

export function CustomerLogoCarousel({ label = 'Trusted by 10,000+ safety managers worldwide' }) {
  const doubled = [...ALL_CUSTOMER_LOGOS, ...ALL_CUSTOMER_LOGOS]
  return (
    <div>
      {label && (
        <p style={{ textAlign:'center', fontSize:12.5, fontWeight:700, letterSpacing:'0.1em', textTransform:'uppercase', color:'var(--text-faint)', marginBottom:28 }}>{label}</p>
      )}
      <div style={{ overflow:'hidden', position:'relative' }}>
        <div style={{ display:'flex', gap:32, alignItems:'center', animation:'logoScroll 28s linear infinite', width:'max-content' }}>
          {doubled.map((logo, i) => (
            <div key={i} style={{ flexShrink:0, height:44, display:'flex', alignItems:'center' }}>
              <img src={logo.src} alt={logo.name} style={{ height:36, width:'auto', maxWidth:120, objectFit:'contain', filter:'grayscale(1)', opacity:.7, transition:'opacity var(--dur-base)' }}
                onMouseEnter={e => { e.target.style.filter='grayscale(0)'; e.target.style.opacity='1' }}
                onMouseLeave={e => { e.target.style.filter='grayscale(1)'; e.target.style.opacity='.7' }}
                onError={e => { e.target.parentElement.style.display='none' }} />
            </div>
          ))}
        </div>
      </div>
      <style>{`
        @keyframes logoScroll {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @media(prefers-reduced-motion:reduce) {
          div[style*="logoScroll"] { animation:none; flex-wrap:wrap; }
        }
      `}</style>
    </div>
  )
}

// Static logo grid (for inner pages)
export function CustomerLogoGrid() {
  return (
    <div style={{ display:'flex', flexWrap:'wrap', gap:20, alignItems:'center', justifyContent:'center' }}>
      {ALL_CUSTOMER_LOGOS.map(logo => (
        <img key={logo.name} src={logo.src} alt={logo.name}
          style={{ height:32, width:'auto', maxWidth:110, objectFit:'contain', filter:'grayscale(1)', opacity:.65 }}
          onError={e => { e.target.parentElement.style.display='none' }} />
      ))}
    </div>
  )
}
