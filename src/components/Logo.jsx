import { LOGO_LIGHT_220, LOGO_LIGHT_110, LOGO_YELLOW_WHITE } from '../assets'

// Real hosted logo from sdsmanager.com
export function Logo({ variant = 'color', height = 40, style }) {
  const src = variant === 'white' ? LOGO_YELLOW_WHITE : LOGO_LIGHT_220
  // fallback to SVG mark if image fails
  return (
    <img
      src={src}
      alt="SDS Manager"
      height={height}
      style={{ height, width:'auto', display:'block', ...style }}
      onError={e => {
        // fallback inline SVG data URI
        e.target.style.display = 'none'
        e.target.nextSibling && (e.target.nextSibling.style.display = 'flex')
      }}
    />
  )
}

// Inline SVG fallback mark used internally in modals/small spaces
export function LogoMark({ size = 36, white = false }) {
  const sq1   = white ? '#ffffff' : '#0F1F3D'
  const sq3   = white ? '#6a90e2' : '#2756C5'
  const check = white ? '#ffffff' : '#2756C5'
  return (
    <svg width={size} height={size} viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg">
      <g transform="translate(28 22) rotate(45)">
        <rect x="-15" y="-15" width="13" height="13" rx="3" fill={sq1}/>
        <rect x="2"   y="-15" width="13" height="13" rx="3" fill="#F5A623"/>
        <rect x="-15" y="2"   width="13" height="13" rx="3" fill={sq3}/>
        <rect x="2"   y="2"   width="13" height="13" rx="3" fill="#00B4A6"/>
      </g>
      <path d="M14 40 L24 50 L44 28" stroke={check} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )
}
