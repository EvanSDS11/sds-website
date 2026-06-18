// Realistic barcode SVG component matching the product label scan image
export function BarcodeSVG({ value = "014760001593", style }) {
  // Generate barcode bars from value characters
  const bars = []
  const seed = value.split('').reduce((a,c) => a + c.charCodeAt(0), 0)
  
  // EAN-style pattern: guard + data + check + guard
  const patterns = {
    '0': [3,2,1,1], '1': [2,2,2,1], '2': [2,1,2,2], '3': [1,4,1,1],
    '4': [1,1,3,2], '5': [1,2,3,1], '6': [1,1,1,4], '7': [1,3,1,2],
    '8': [1,2,1,3], '9': [3,1,1,2]
  }
  
  let x = 10
  const barHeight = 120
  const quietZone = 10

  // Left guard bars
  bars.push(<rect key="g1" x={x} y={4} width={2} height={barHeight + 12} fill="#000" />)
  x += 3
  bars.push(<rect key="g2" x={x} y={4} width={1} height={barHeight + 12} fill="#000" />)
  x += 4

  // Data bars for each digit
  value.split('').forEach((digit, di) => {
    const pat = patterns[digit] || [2,1,2,1]
    pat.forEach((w, pi) => {
      if (pi % 2 === 0) {
        bars.push(<rect key={`d${di}-${pi}`} x={x} y={4} width={w * 2} height={barHeight} fill="#000" />)
      }
      x += w * 2 + 1
    })
    if (di === 5) {
      // Center guard
      bars.push(<rect key="cg1" x={x} y={4} width={1} height={barHeight + 12} fill="#000" />)
      x += 3
      bars.push(<rect key="cg2" x={x} y={4} width={1} height={barHeight + 12} fill="#000" />)
      x += 3
    }
  })

  // Right guard
  bars.push(<rect key="rg1" x={x} y={4} width={1} height={barHeight + 12} fill="#000" />)
  x += 3
  bars.push(<rect key="rg2" x={x} y={4} width={2} height={barHeight + 12} fill="#000" />)
  x += 4

  const totalW = x + quietZone

  return (
    <svg
      viewBox={`0 0 ${totalW} ${barHeight + 32}`}
      xmlns="http://www.w3.org/2000/svg"
      style={{ background:'#fff', borderRadius:4, ...style }}
      role="img"
      aria-label={`Barcode: ${value}`}
    >
      <rect width={totalW} height={barHeight + 32} fill="white" />
      {bars}
      {/* Human-readable number below bars */}
      <text x={totalW / 2} y={barHeight + 24} textAnchor="middle" fontFamily="monospace" fontSize="11" letterSpacing="3" fill="#111">
        {value}
      </text>
    </svg>
  )
}

// Phone scanning a barcode — visual card used in How It Works
export function BarcodeScanCard() {
  return (
    <div style={{ position:'relative', width:'100%', height:'100%', display:'flex', alignItems:'center', justifyContent:'center' }}>
      {/* Background: product label image */}
      <div style={{ position:'absolute', inset:0, borderRadius:'var(--radius-xl)', overflow:'hidden', background:'linear-gradient(135deg,#e8f4fd,#c8e8f5)' }}>
        {/* Label background pattern */}
        <div style={{ position:'absolute', inset:0, display:'flex', alignItems:'center', justifyContent:'center', opacity:.15 }}>
          <div style={{ fontSize:48, color:'var(--blue-600)' }}>⚗️</div>
        </div>
        {/* Real barcode image from manifest if available */}
        <img
          src="https://sdsmanager.com/images/search-v2/barcode-scan-icon.webp"
          alt="Barcode scan"
          style={{ position:'absolute', top:16, right:16, width:48, height:48, objectFit:'contain' }}
          onError={e => e.target.style.display='none'}
        />
      </div>

      {/* Floating product label card */}
      <div style={{ position:'relative', zIndex:1, background:'#fff', borderRadius:12, padding:'14px 18px', boxShadow:'0 12px 40px rgba(15,31,61,.18)', width:'72%', margin:'0 auto 40px' }}>
        {/* Label header */}
        <div style={{ background:'linear-gradient(90deg,var(--blue-600),#4f6fcc)', borderRadius:8, padding:'8px 12px', marginBottom:10, display:'flex', justifyContent:'space-between', alignItems:'center' }}>
          <span style={{ color:'#fff', fontSize:11, fontWeight:700, letterSpacing:'.04em' }}>SAFETY DATA SHEET</span>
          <span style={{ color:'rgba(255,255,255,.8)', fontSize:10 }}>GHS / OSHA</span>
        </div>
        {/* Product info */}
        <div style={{ fontSize:11, marginBottom:8 }}>
          <div style={{ fontWeight:700, color:'var(--navy-800)', fontSize:13, marginBottom:3 }}>Isopropyl Alcohol 70%</div>
          <div style={{ color:'var(--text-muted)', marginBottom:6 }}>CAS: 67-63-0 · UN1219</div>
          <div style={{ display:'flex', gap:6, marginBottom:8 }}>
            {['🔥 Flammable','👁️ Eye Irrit.','💨 Vapor'].map(h => (
              <span key={h} style={{ fontSize:9, fontWeight:600, color:'var(--danger)', background:'var(--danger-bg)', borderRadius:3, padding:'2px 5px' }}>{h}</span>
            ))}
          </div>
          <div style={{ fontSize:9.5, color:'var(--text-muted)', lineHeight:1.5, borderTop:'1px solid var(--gray-100)', paddingTop:6 }}>
            <strong>FIRST AID:</strong> If in eyes: Hold eye open and rinse slowly for 15–20 minutes. Remove contact lenses.
          </div>
        </div>
        {/* Actual SVG barcode */}
        <div style={{ marginTop:8 }}>
          <BarcodeSVG value="014760001593" style={{ width:'100%', height:'auto', maxHeight:72 }} />
        </div>
      </div>

      {/* Floating phone frame scanning the barcode */}
      <div style={{ position:'absolute', bottom:16, right:'10%', zIndex:2 }}>
        <div style={{ width:68, height:110, background:'var(--navy-800)', borderRadius:14, padding:5, boxShadow:'0 8px 28px rgba(15,31,61,.35)' }}>
          <div style={{ width:'100%', height:'100%', background:'#000', borderRadius:10, overflow:'hidden', position:'relative' }}>
            {/* Camera viewfinder lines */}
            <div style={{ position:'absolute', inset:8, border:'2px solid rgba(255,180,0,.7)', borderRadius:4 }}/>
            <div style={{ position:'absolute', left:'50%', top:8, bottom:8, width:1, background:'rgba(255,0,0,.6)', transform:'translateX(-50%)' }}/>
            {/* Scan line animation */}
            <div style={{ position:'absolute', left:8, right:8, height:2, background:'rgba(255,100,0,.8)', top:'45%', boxShadow:'0 0 6px rgba(255,100,0,.9)', animation:'scanLine 2s ease-in-out infinite' }}/>
          </div>
        </div>
        <div style={{ textAlign:'center', fontSize:9, color:'var(--text-muted)', marginTop:4, fontWeight:600 }}>SCANNING</div>
      </div>

      <style>{`@keyframes scanLine { 0%,100%{top:20%} 50%{top:75%} }`}</style>
    </div>
  )
}
