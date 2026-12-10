import React from 'react'

const Navbar = () => {
  return (
    <nav className=''>
     <svg className='h-15' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 380 80" width="304" height="64" role="img" aria-label="Linkmaster" color="#0F172A">
  <defs>
    <mask id="lm-cut">
      <rect width="80" height="80" fill="#fff"/>
      <path d="M20 58 L20 24 L40 46 L60 24 L60 58"
            fill="none" stroke="#000" stroke-width="7"
            stroke-linecap="round" stroke-linejoin="round"/>
      <g fill="#000">
        <circle cx="20" cy="24" r="7.5"/>
        <circle cx="40" cy="46" r="7.5"/>
        <circle cx="60" cy="24" r="7.5"/>
      </g>
    </mask>
  </defs>

  <rect width="80" height="80" rx="22" fill="currentColor" mask="url(#lm-cut)"/>

  <text x="98" y="54" font-family="Inter, 'Helvetica Neue', Arial, sans-serif"
        font-size="40" letter-spacing="-1" fill="currentColor">
    <tspan font-weight="800">Link</tspan><tspan font-weight="400">master</tspan>
  </text>
</svg>
    </nav>
  )
}

export default Navbar 