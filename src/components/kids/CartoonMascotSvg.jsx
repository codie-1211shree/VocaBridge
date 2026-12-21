import React from 'react'

export default function CartoonMascotSvg({ mascotId = 'sparky', size = 96, animate = true }) {
  const animClass = animate ? 'mascot-bob' : ''

  switch (mascotId) {
    case 'sparky':
      // Cute friendly red dragon with small wings, horns, and happy smile
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 120 120"
          className={animClass}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Wings */}
          <path d="M22 65 C10 45, 15 25, 38 45 Z" fill="#FFA8A8" stroke="#232946" strokeWidth="3" />
          <path d="M98 65 C110 45, 105 25, 82 45 Z" fill="#FFA8A8" stroke="#232946" strokeWidth="3" />
          
          {/* Body */}
          <ellipse cx="60" cy="74" rx="36" ry="34" fill="#FF6B6B" stroke="#232946" strokeWidth="3.5" />
          {/* Belly */}
          <ellipse cx="60" cy="80" rx="22" ry="22" fill="#FFE3E3" stroke="#232946" strokeWidth="2.5" />
          {/* Belly stripes */}
          <path d="M48 76 Q60 82 72 76" stroke="#FFA8A8" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M49 84 Q60 90 71 84" stroke="#FFA8A8" strokeWidth="2.5" strokeLinecap="round" />

          {/* Horns */}
          <polygon points="40,32 30,14 48,26" fill="#FCC419" stroke="#232946" strokeWidth="3" strokeLinejoin="round" />
          <polygon points="80,32 90,14 72,26" fill="#FCC419" stroke="#232946" strokeWidth="3" strokeLinejoin="round" />

          {/* Head */}
          <circle cx="60" cy="46" r="32" fill="#FF6B6B" stroke="#232946" strokeWidth="3.5" />

          {/* Cheeks */}
          <ellipse cx="40" cy="54" rx="5" ry="3.5" fill="#FFA8A8" opacity="0.9" />
          <ellipse cx="80" cy="54" rx="5" ry="3.5" fill="#FFA8A8" opacity="0.9" />

          {/* Eyes */}
          <ellipse cx="48" cy="44" rx="6" ry="8" fill="#232946" />
          <circle cx="46" cy="41" r="2.5" fill="#FFFFFF" />
          <ellipse cx="72" cy="44" rx="6" ry="8" fill="#232946" />
          <circle cx="70" cy="41" r="2.5" fill="#FFFFFF" />

          {/* Snout & Smile */}
          <ellipse cx="60" cy="56" rx="14" ry="9" fill="#FFE3E3" stroke="#232946" strokeWidth="2" />
          <circle cx="56" cy="54" r="1.5" fill="#232946" />
          <circle cx="64" cy="54" r="1.5" fill="#232946" />
          <path d="M55 58 Q60 63 65 58" stroke="#232946" strokeWidth="2" strokeLinecap="round" />

          {/* Little Flame Pouch Sparkle */}
          <circle cx="60" cy="22" r="3" fill="#FFD43B" />
        </svg>
      )

    case 'pip':
      // Cute baby blue penguin with earmuffs / winter hat vibe
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 120 120"
          className={animClass}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Feet */}
          <ellipse cx="46" cy="106" rx="10" ry="6" fill="#FFA94D" stroke="#232946" strokeWidth="3" />
          <ellipse cx="74" cy="106" rx="10" ry="6" fill="#FFA94D" stroke="#232946" strokeWidth="3" />

          {/* Flippers */}
          <ellipse cx="22" cy="72" rx="8" ry="18" transform="rotate(25 22 72)" fill="#1971C2" stroke="#232946" strokeWidth="3" />
          <ellipse cx="98" cy="72" rx="8" ry="18" transform="rotate(-25 98 72)" fill="#1971C2" stroke="#232946" strokeWidth="3" />

          {/* Main Body */}
          <ellipse cx="60" cy="66" rx="36" ry="40" fill="#339AF0" stroke="#232946" strokeWidth="3.5" />
          {/* White Belly */}
          <ellipse cx="60" cy="72" rx="24" ry="30" fill="#FFFFFF" stroke="#232946" strokeWidth="2.5" />

          {/* Cheeks */}
          <circle cx="38" cy="56" r="4" fill="#FFD8A8" opacity="0.9" />
          <circle cx="82" cy="56" r="4" fill="#FFD8A8" opacity="0.9" />

          {/* Big Cartoon Eyes */}
          <ellipse cx="46" cy="46" rx="7" ry="9" fill="#232946" />
          <circle cx="44" cy="43" r="3" fill="#FFFFFF" />
          <ellipse cx="74" cy="46" rx="7" ry="9" fill="#232946" />
          <circle cx="72" cy="43" r="3" fill="#FFFFFF" />

          {/* Orange Beak */}
          <path d="M54 54 L66 54 L60 64 Z" fill="#FF922B" stroke="#232946" strokeWidth="2.5" strokeLinejoin="round" />

          {/* Beanie Hat */}
          <path d="M34 32 C34 16, 86 16, 86 32 Z" fill="#FF6B6B" stroke="#232946" strokeWidth="3" />
          <rect x="30" y="30" width="60" height="10" rx="5" fill="#FCC419" stroke="#232946" strokeWidth="2.5" />
          <circle cx="60" cy="14" r="7" fill="#FFFFFF" stroke="#232946" strokeWidth="2.5" />
        </svg>
      )

    case 'luna':
      // Cute purple bunny with long floppy ears & flower
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 120 120"
          className={animClass}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Bunny Ears */}
          <g>
            <ellipse cx="42" cy="30" rx="10" ry="26" transform="rotate(-15 42 30)" fill="#CC5DE8" stroke="#232946" strokeWidth="3.5" />
            <ellipse cx="42" cy="30" rx="5" ry="18" transform="rotate(-15 42 30)" fill="#F3D9FA" />

            <ellipse cx="78" cy="30" rx="10" ry="26" transform="rotate(15 78 30)" fill="#CC5DE8" stroke="#232946" strokeWidth="3.5" />
            <ellipse cx="78" cy="30" rx="5" ry="18" transform="rotate(15 78 30)" fill="#F3D9FA" />
          </g>

          {/* Body */}
          <ellipse cx="60" cy="85" rx="32" ry="26" fill="#CC5DE8" stroke="#232946" strokeWidth="3.5" />
          <ellipse cx="60" cy="88" rx="18" ry="16" fill="#F3D9FA" stroke="#232946" strokeWidth="2" />

          {/* Head */}
          <circle cx="60" cy="60" r="28" fill="#DA77F2" stroke="#232946" strokeWidth="3.5" />

          {/* Flower on ear */}
          <circle cx="75" cy="42" r="5" fill="#FCC419" stroke="#232946" strokeWidth="2" />
          <circle cx="71" cy="40" r="3.5" fill="#FF8787" />
          <circle cx="79" cy="40" r="3.5" fill="#FF8787" />
          <circle cx="75" cy="36" r="3.5" fill="#FF8787" />

          {/* Big Anime Eyes */}
          <ellipse cx="48" cy="58" rx="6" ry="8" fill="#232946" />
          <circle cx="46" cy="55" r="2.5" fill="#FFFFFF" />
          <ellipse cx="72" cy="58" rx="6" ry="8" fill="#232946" />
          <circle cx="70" cy="55" r="2.5" fill="#FFFFFF" />

          {/* Cheeks */}
          <ellipse cx="40" cy="66" rx="5" ry="3" fill="#FF8787" opacity="0.8" />
          <ellipse cx="80" cy="66" rx="5" ry="3" fill="#FF8787" opacity="0.8" />

          {/* Nose & Mouth */}
          <polygon points="60,65 57,63 63,63" fill="#FF6B6B" stroke="#232946" strokeWidth="1.5" />
          <path d="M57 66 Q60 69 63 66" stroke="#232946" strokeWidth="2" strokeLinecap="round" />
        </svg>
      )

    case 'cosmo':
      // Friendly green robot with antenna, glowing screen, and dial
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 120 120"
          className={animClass}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Antenna */}
          <line x1="60" y1="30" x2="60" y2="14" stroke="#232946" strokeWidth="4" strokeLinecap="round" />
          <circle cx="60" cy="12" r="6" fill="#FCC419" stroke="#232946" strokeWidth="3" />

          {/* Robot Ears / Bolts */}
          <rect x="22" y="44" width="8" height="14" rx="3" fill="#63E6BE" stroke="#232946" strokeWidth="2.5" />
          <rect x="90" y="44" width="8" height="14" rx="3" fill="#63E6BE" stroke="#232946" strokeWidth="2.5" />

          {/* Robot Head */}
          <rect x="28" y="28" width="64" height="48" rx="14" fill="#20C997" stroke="#232946" strokeWidth="3.5" />

          {/* Screen Visor */}
          <rect x="36" y="36" width="48" height="32" rx="8" fill="#12B886" stroke="#232946" strokeWidth="2.5" />

          {/* Pixel / Digital Eyes */}
          <circle cx="48" cy="50" r="5" fill="#FFFFFF" />
          <circle cx="49" cy="49" r="2" fill="#232946" />
          <circle cx="72" cy="50" r="5" fill="#FFFFFF" />
          <circle cx="73" cy="49" r="2" fill="#232946" />

          {/* Robot Smile */}
          <path d="M52 61 Q60 66 68 61" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />

          {/* Body */}
          <rect x="34" y="80" width="52" height="32" rx="10" fill="#38D9A9" stroke="#232946" strokeWidth="3.5" />
          {/* Chest Gauge */}
          <circle cx="60" cy="94" r="7" fill="#FCC419" stroke="#232946" strokeWidth="2" />
          <line x1="60" y1="94" x2="64" y2="90" stroke="#232946" strokeWidth="2" strokeLinecap="round" />
        </svg>
      )

    case 'leo':
    default:
      // Cute friendly Lion Cub with golden mane and crown
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 120 120"
          className={animClass}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Big Fluffy Mane */}
          <circle cx="60" cy="54" r="38" fill="#F59F00" stroke="#232946" strokeWidth="3.5" />
          <circle cx="36" cy="30" r="12" fill="#F59F00" stroke="#232946" strokeWidth="3" />
          <circle cx="84" cy="30" r="12" fill="#F59F00" stroke="#232946" strokeWidth="3" />

          {/* Ears */}
          <circle cx="36" cy="30" r="6" fill="#FFE066" />
          <circle cx="84" cy="30" r="6" fill="#FFE066" />

          {/* Body */}
          <ellipse cx="60" cy="88" rx="30" ry="24" fill="#FCC419" stroke="#232946" strokeWidth="3.5" />
          <ellipse cx="60" cy="90" rx="18" ry="16" fill="#FFF3BF" stroke="#232946" strokeWidth="2" />

          {/* Head Face */}
          <circle cx="60" cy="54" r="26" fill="#FFE066" stroke="#232946" strokeWidth="3" />

          {/* Eyes */}
          <ellipse cx="50" cy="50" rx="5" ry="7" fill="#232946" />
          <circle cx="48" cy="48" r="2" fill="#FFFFFF" />
          <ellipse cx="70" cy="50" rx="5" ry="7" fill="#232946" />
          <circle cx="68" cy="48" r="2" fill="#FFFFFF" />

          {/* Cheeks */}
          <ellipse cx="42" cy="58" rx="4" ry="2.5" fill="#FFA8A8" />
          <ellipse cx="78" cy="58" rx="4" ry="2.5" fill="#FFA8A8" />

          {/* Snout & Whiskers */}
          <ellipse cx="60" cy="59" rx="10" ry="7" fill="#FFF3BF" stroke="#232946" strokeWidth="1.5" />
          <polygon points="60,56 57,54 63,54" fill="#E8590C" />
          <path d="M57 60 Q60 63 63 60" stroke="#232946" strokeWidth="2" strokeLinecap="round" />

          {/* Crown */}
          <polygon points="50,26 55,20 60,24 65,20 70,26" fill="#FFD43B" stroke="#232946" strokeWidth="2" />
        </svg>
      )
  }
}
