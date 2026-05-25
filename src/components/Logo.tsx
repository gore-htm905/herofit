'use client'

interface LogoProps {
  size?: number
  showWordmark?: boolean
  className?: string
}

export default function Logo({ size = 40, showWordmark = true, className = '' }: LogoProps) {
  const diamondSize = size
  const fontSize = Math.round(size * 0.45)

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <svg
        width={diamondSize}
        height={diamondSize}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect
          x="2"
          y="2"
          width="44"
          height="44"
          rx="4"
          transform="rotate(45 24 24)"
          stroke="#5606CE"
          strokeWidth="2"
          fill="none"
        />
        <text
          x="14"
          y="23"
          fontFamily="Teko, sans-serif"
          fontSize="20"
          fontWeight="700"
          fill="#AFA9EC"
        >
          H
        </text>
        <line x1="14" y1="23" x2="38" y2="23" stroke="#84A031" strokeWidth="2" />
        <line x1="23" y1="12" x2="23" y2="36" stroke="#84A031" strokeWidth="2" />
      </svg>
      {showWordmark && (
        <div className="flex items-center gap-0">
          <span
            style={{ fontFamily: 'Teko, sans-serif', fontWeight: 700, fontSize: fontSize, color: '#AFA9EC' }}
          >
            HERO
          </span>
          <div className="w-[1px] h-[80%] bg-[#5606CE] opacity-40 mx-1.5" />
          <span
            style={{ fontFamily: 'Teko, sans-serif', fontWeight: 700, fontSize: fontSize, color: '#84A031' }}
          >
            FIT
          </span>
        </div>
      )}
    </div>
  )
}
