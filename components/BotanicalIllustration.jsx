'use client';

// ─────────────────────────────────────────────────────────────────
//  BotanicalIllustration
//  Returns a contextual inline SVG based on species type.
//  kingdom: 'plant' | 'animal'
//  phenophase: string
//  commonName: string
// ─────────────────────────────────────────────────────────────────

function detectVariant(kingdom, phenophase, commonName) {
  const name = (commonName || '').toLowerCase();
  const phase = (phenophase || '').toLowerCase();

  if (kingdom === 'animal') {
    if (name.includes('butterfly') || name.includes('monarch') || name.includes('swallowtail')) return 'butterfly';
    if (name.includes('bird') || name.includes('warbler') || name.includes('robin') ||
        name.includes('sparrow') || name.includes('junco') || name.includes('blackbird') ||
        name.includes('owl') || name.includes('thrush')) return 'bird';
    return 'creature';
  }

  // Plants
  if (phase.includes('open flower') || phase.includes('flowering') || phase.includes('bloom')) return 'flower';
  if (phase.includes('colored') || phase.includes('falling')) return 'autumn';
  if (phase.includes('fruit')) return 'fruit';
  if (phase.includes('pollen') || phase.includes('flower bud')) return 'leaf';
  return 'leaf';
}

// ── SVG Illustrations ─────────────────────────────────────────────

function FlowerIllustration() {
  return (
    <svg viewBox="80 55 160 195" xmlns="http://www.w3.org/2000/svg" className="w-full h-full block" preserveAspectRatio="xMidYMid meet">
      <defs>
        <radialGradient id="petalGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#f0c4a8" />
          <stop offset="100%" stopColor="#c4927a" />
        </radialGradient>
        <radialGradient id="centerGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#f5d76e" />
          <stop offset="100%" stopColor="#c9932d" />
        </radialGradient>
      </defs>

      {/* Main stem */}
      <path d="M160 240 C160 200 155 180 158 160" stroke="#4a7c59" strokeWidth="3" fill="none" strokeLinecap="round"/>
      {/* Left leaf */}
      <path d="M158 185 C140 175 128 168 125 155 C138 158 150 165 158 185Z" fill="#5c8c6b" opacity="0.85"/>
      {/* Right leaf */}
      <path d="M158 200 C176 188 188 178 194 163 C181 168 168 178 158 200Z" fill="#4a7c59" opacity="0.85"/>

      {/* Outer petals — large */}
      {[0,45,90,135,180,225,270,315].map((angle, i) => (
        <ellipse
          key={i}
          cx={160 + Math.cos((angle * Math.PI) / 180) * 46}
          cy={130 + Math.sin((angle * Math.PI) / 180) * 46}
          rx="20" ry="32"
          transform={`rotate(${angle}, ${160 + Math.cos((angle * Math.PI) / 180) * 46}, ${130 + Math.sin((angle * Math.PI) / 180) * 46})`}
          fill="url(#petalGrad)"
          opacity="0.88"
        />
      ))}

      {/* Inner petals */}
      {[22,67,112,157,202,247,292,337].map((angle, i) => (
        <ellipse
          key={i}
          cx={160 + Math.cos((angle * Math.PI) / 180) * 32}
          cy={130 + Math.sin((angle * Math.PI) / 180) * 32}
          rx="13" ry="24"
          transform={`rotate(${angle}, ${160 + Math.cos((angle * Math.PI) / 180) * 32}, ${130 + Math.sin((angle * Math.PI) / 180) * 32})`}
          fill="#e8b09a"
          opacity="0.7"
        />
      ))}

      {/* Flower center */}
      <circle cx="160" cy="130" r="22" fill="url(#centerGrad)" />
      <circle cx="160" cy="130" r="16" fill="#c9932d" opacity="0.5" />
      {/* Pollen dots */}
      {[...Array(18)].map((_, i) => (
        <circle
          key={i}
          cx={160 + Math.cos((i * 20 * Math.PI) / 180) * 10}
          cy={130 + Math.sin((i * 20 * Math.PI) / 180) * 10}
          r="1.8"
          fill="#f5d76e"
        />
      ))}
      <circle cx="160" cy="130" r="5" fill="#e8c87a" />

      {/* Small detail leaves at base */}
      <path d="M148 218 C138 210 132 202 130 195 C140 196 147 205 148 218Z" fill="#5c8c6b" opacity="0.6"/>
      <path d="M172 222 C182 212 188 203 190 196 C180 198 173 208 172 222Z" fill="#4a7c59" opacity="0.6"/>

      {/* Tiny floating dots (pollen) */}
      <circle cx="110" cy="100" r="2" fill="#e8c87a" opacity="0.6"/>
      <circle cx="205" cy="90" r="1.5" fill="#e8c87a" opacity="0.5"/>
      <circle cx="220" cy="140" r="2.5" fill="#e8c87a" opacity="0.4"/>
      <circle cx="95" cy="155" r="1.8" fill="#e8c87a" opacity="0.5"/>
    </svg>
  );
}

function LeafIllustration() {
  return (
    <svg viewBox="40 30 180 220" xmlns="http://www.w3.org/2000/svg" className="w-full h-full block" preserveAspectRatio="xMidYMid meet">
      <defs>
        <linearGradient id="leafGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#7aad85" />
          <stop offset="100%" stopColor="#3d6b4a" />
        </linearGradient>
        <linearGradient id="leafGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#5c8c6b" />
          <stop offset="100%" stopColor="#2d5238" />
        </linearGradient>
      </defs>

      {/* Main branch */}
      <path d="M80 240 C100 210 120 195 145 175 C155 165 160 150 160 120" stroke="#5c3d1e" strokeWidth="4" fill="none" strokeLinecap="round"/>

      {/* Secondary branches */}
      <path d="M130 188 C120 175 108 168 95 162" stroke="#5c3d1e" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
      <path d="M148 172 C155 158 152 142 150 130" stroke="#5c3d1e" strokeWidth="2" fill="none" strokeLinecap="round"/>

      {/* Large maple-ish leaf — center */}
      <g transform="translate(160,80) rotate(-8)">
        <path d="M0-40 C10-35 20-20 18 0 C20 8 14 14 0 16 C-14 14 -20 8 -18 0 C-20-20 -10-35 0-40Z
                 M0-40 C-8-38 -22-28 -28-12 M0-40 C8-38 22-28 28-12"
          fill="url(#leafGrad1)" stroke="#2d5238" strokeWidth="0.5"/>
        <line x1="0" y1="-38" x2="0" y2="14" stroke="#2d5238" strokeWidth="1"/>
        <line x1="0" y1="-20" x2="-16" y2="-4" stroke="#2d5238" strokeWidth="0.7"/>
        <line x1="0" y1="-20" x2="16" y2="-4" stroke="#2d5238" strokeWidth="0.7"/>
        <line x1="0" y1="0" x2="-12" y2="10" stroke="#2d5238" strokeWidth="0.6"/>
        <line x1="0" y1="0" x2="12" y2="10" stroke="#2d5238" strokeWidth="0.6"/>
      </g>

      {/* Left branch leaf */}
      <g transform="translate(95,162) rotate(-40)">
        <path d="M0-28 C7-24 15-14 13 0 C14 6 10 10 0 11 C-10 10 -14 6 -13 0 C-15-14 -7-24 0-28Z"
          fill="url(#leafGrad2)" stroke="#2d5238" strokeWidth="0.5"/>
        <line x1="0" y1="-26" x2="0" y2="10" stroke="#2d5238" strokeWidth="0.8"/>
        <line x1="0" y1="-12" x2="-10" y2="-2" stroke="#2d5238" strokeWidth="0.5"/>
        <line x1="0" y1="-12" x2="10" y2="-2" stroke="#2d5238" strokeWidth="0.5"/>
      </g>

      {/* Upper right small leaf */}
      <g transform="translate(150,130) rotate(25)">
        <path d="M0-22 C6-18 12-10 10 2 C10 6 7 8 0 9 C-7 8 -10 6 -10 2 C-12-10 -6-18 0-22Z"
          fill="#6a9e78" stroke="#2d5238" strokeWidth="0.5"/>
        <line x1="0" y1="-20" x2="0" y2="8" stroke="#2d5238" strokeWidth="0.7"/>
      </g>

      {/* Small buds on branch ends */}
      <ellipse cx="160" cy="120" rx="5" ry="7" fill="#3d6b4a" />
      <ellipse cx="150" cy="130" rx="4" ry="6" fill="#4a7c59" />

      {/* Fallen leaf at base */}
      <g transform="translate(115,228) rotate(20)">
        <path d="M0-18 C5-15 10-8 8 2 C8 5 5 7 0 7 C-5 7 -8 5 -8 2 C-10-8 -5-15 0-18Z"
          fill="#5c8c6b" opacity="0.5"/>
      </g>

      {/* Light dapple dots */}
      <circle cx="200" cy="90" r="3" fill="#c9932d" opacity="0.2"/>
      <circle cx="240" cy="130" r="2" fill="#c9932d" opacity="0.15"/>
      <circle cx="85" cy="120" r="2.5" fill="#c9932d" opacity="0.18"/>
    </svg>
  );
}

function ButterflyIllustration() {
  return (
    <svg viewBox="35 48 250 165" xmlns="http://www.w3.org/2000/svg" className="w-full h-full block" preserveAspectRatio="xMidYMid meet">
      <defs>
        <linearGradient id="wingTopL" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#e8813a" />
          <stop offset="60%" stopColor="#c9601a" />
          <stop offset="100%" stopColor="#a04010" />
        </linearGradient>
        <linearGradient id="wingTopR" x1="100%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#e8813a" />
          <stop offset="60%" stopColor="#c9601a" />
          <stop offset="100%" stopColor="#a04010" />
        </linearGradient>
      </defs>

      {/* ── Upper wings ── */}
      {/* Left upper */}
      <path d="M160 125
               C155 110 138 80 110 68
               C88 58 68 62 58 72
               C45 85 50 108 62 120
               C75 134 100 138 130 132
               Z"
        fill="url(#wingTopL)" />
      {/* Right upper */}
      <path d="M160 125
               C165 110 182 80 210 68
               C232 58 252 62 262 72
               C275 85 270 108 258 120
               C245 134 220 138 190 132
               Z"
        fill="url(#wingTopR)" />

      {/* ── Lower wings ── */}
      <path d="M160 128
               C152 140 138 158 118 165
               C98 172 78 168 68 155
               C58 142 62 122 80 116
               C100 110 130 118 160 128Z"
        fill="#c9601a" opacity="0.9"/>
      <path d="M160 128
               C168 140 182 158 202 165
               C222 172 242 168 252 155
               C262 142 258 122 240 116
               C220 110 190 118 160 128Z"
        fill="#c9601a" opacity="0.9"/>

      {/* ── Wing details — black veins ── */}
      <path d="M160 125 C145 108 118 82 95 72" stroke="#1a1008" strokeWidth="1.2" fill="none"/>
      <path d="M160 125 C155 112 148 96 130 86" stroke="#1a1008" strokeWidth="0.8" fill="none"/>
      <path d="M160 125 C175 108 202 82 225 72" stroke="#1a1008" strokeWidth="1.2" fill="none"/>
      <path d="M160 125 C165 112 172 96 190 86" stroke="#1a1008" strokeWidth="0.8" fill="none"/>
      <path d="M160 128 C148 145 128 160 108 164" stroke="#1a1008" strokeWidth="1" fill="none"/>
      <path d="M160 128 C172 145 192 160 212 164" stroke="#1a1008" strokeWidth="1" fill="none"/>

      {/* ── Black border on wings ── */}
      <path d="M160 125 C155 110 138 80 110 68 C88 58 68 62 58 72 C45 85 50 108 62 120 C75 134 100 138 130 132 Z"
        fill="none" stroke="#1a1008" strokeWidth="10" opacity="0.35"/>
      <path d="M160 125 C165 110 182 80 210 68 C232 58 252 62 262 72 C275 85 270 108 258 120 C245 134 220 138 190 132 Z"
        fill="none" stroke="#1a1008" strokeWidth="10" opacity="0.35"/>

      {/* ── White spots on border ── */}
      {[[75,75],[95,65],[115,60],[135,62]].map(([x,y],i) => (
        <circle key={i} cx={x} cy={y} r="4" fill="white" opacity="0.8"/>
      ))}
      {[[245,75],[225,65],[205,60],[185,62]].map(([x,y],i) => (
        <circle key={i} cx={x} cy={y} r="4" fill="white" opacity="0.8"/>
      ))}
      {[[72,145],[78,160],[90,170]].map(([x,y],i) => (
        <circle key={i} cx={x} cy={y} r="3" fill="white" opacity="0.7"/>
      ))}
      {[[248,145],[242,160],[230,170]].map(([x,y],i) => (
        <circle key={i} cx={x} cy={y} r="3" fill="white" opacity="0.7"/>
      ))}

      {/* ── Body ── */}
      <ellipse cx="160" cy="130" rx="5" ry="30" fill="#1a1008"/>
      <ellipse cx="160" cy="105" rx="4" ry="6" fill="#2a2010"/>

      {/* ── Antennae ── */}
      <path d="M157 100 C150 85 140 75 135 68" stroke="#1a1008" strokeWidth="1.5" fill="none"/>
      <circle cx="135" cy="68" r="3.5" fill="#1a1008"/>
      <path d="M163 100 C170 85 180 75 185 68" stroke="#1a1008" strokeWidth="1.5" fill="none"/>
      <circle cx="185" cy="68" r="3.5" fill="#1a1008"/>

      {/* ── Milkweed flower sprig below ── */}
      <path d="M160 200 C160 195 158 188 155 182" stroke="#4a7c59" strokeWidth="2" fill="none"/>
      <circle cx="155" cy="182" r="8" fill="#c9932d" opacity="0.6"/>
      <circle cx="165" cy="178" r="6" fill="#c9932d" opacity="0.5"/>
      <circle cx="158" cy="174" r="5" fill="#e8c87a" opacity="0.6"/>
    </svg>
  );
}

function BirdIllustration() {
  return (
    <svg viewBox="40 100 280 110" xmlns="http://www.w3.org/2000/svg" className="w-full h-full block" preserveAspectRatio="xMidYMid meet">
      <defs>
        <linearGradient id="branchGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#6b4226"/>
          <stop offset="100%" stopColor="#8b5e3c"/>
        </linearGradient>
      </defs>

      {/* Branch */}
      <path d="M50 190 C90 185 130 180 200 178 C240 176 280 180 310 188"
        stroke="url(#branchGrad)" strokeWidth="10" fill="none" strokeLinecap="round"/>
      {/* Branch texture */}
      <path d="M50 192 C90 187 130 182 200 180" stroke="#5c3d1e" strokeWidth="1.5" fill="none" opacity="0.4"/>

      {/* Small twigs */}
      <path d="M120 181 C115 165 110 155 105 145" stroke="#6b4226" strokeWidth="3" fill="none"/>
      <path d="M105 145 C98 138 92 135 85 133" stroke="#6b4226" strokeWidth="2" fill="none"/>
      <path d="M105 145 C108 136 112 132 118 128" stroke="#6b4226" strokeWidth="2" fill="none"/>

      {/* Leaf buds */}
      <ellipse cx="85" cy="133" rx="6" ry="10" fill="#5c8c6b" transform="rotate(-30 85 133)"/>
      <ellipse cx="118" cy="128" rx="5" ry="8" fill="#4a7c59" transform="rotate(15 118 128)"/>
      <ellipse cx="105" cy="143" rx="4" ry="7" fill="#7aad85" transform="rotate(-5 105 143)"/>

      {/* ── Robin-style bird ── */}
      {/* Body */}
      <ellipse cx="200" cy="165" rx="28" ry="20" fill="#2a3a5a" />
      {/* Breast — orange-red */}
      <ellipse cx="200" cy="170" rx="20" ry="14" fill="#c9601a" />
      {/* Head */}
      <circle cx="228" cy="155" r="16" fill="#1a2a3a"/>
      {/* Eye */}
      <circle cx="234" cy="152" r="4" fill="#f5d76e"/>
      <circle cx="235" cy="151" r="2.5" fill="#1a1008"/>
      <circle cx="236" cy="150" r="0.8" fill="white"/>
      {/* Beak */}
      <path d="M242 153 L252 156 L242 159Z" fill="#c9932d"/>
      {/* Wing detail */}
      <path d="M178 158 C185 148 196 145 208 148" stroke="#4a6080" strokeWidth="2" fill="none"/>
      <path d="M175 163 C184 153 198 150 212 153" stroke="#3a5070" strokeWidth="1.5" fill="none"/>
      {/* Tail */}
      <path d="M172 165 C160 168 152 172 148 178" stroke="#1a2a3a" strokeWidth="8" strokeLinecap="round" fill="none"/>
      <path d="M172 170 C158 173 150 177 146 182" stroke="#2a3a5a" strokeWidth="5" strokeLinecap="round" fill="none"/>
      {/* Feet */}
      <path d="M195 184 L192 190 M192 190 L186 195 M192 190 L192 196 M192 190 L198 194"
        stroke="#8b5e3c" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
      <path d="M210 184 L207 190 M207 190 L201 195 M207 190 L207 196 M207 190 L213 194"
        stroke="#8b5e3c" strokeWidth="1.5" fill="none" strokeLinecap="round"/>

      {/* Musical notes floating */}
      <text x="248" y="138" fontSize="14" fill="#c9932d" opacity="0.6" fontFamily="serif">♪</text>
      <text x="262" y="120" fontSize="10" fill="#c9932d" opacity="0.4" fontFamily="serif">♫</text>
      <text x="238" y="110" fontSize="8" fill="#c9932d" opacity="0.3" fontFamily="serif">♪</text>
    </svg>
  );
}

function CreatureIllustration() {
  // Generic — a delicate moth / firefly style
  return (
    <svg viewBox="50 65 225 170" xmlns="http://www.w3.org/2000/svg" className="w-full h-full block" preserveAspectRatio="xMidYMid meet">
      <defs>
        <radialGradient id="glowGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#e8f4a0" stopOpacity="0.9"/>
          <stop offset="100%" stopColor="#a8c428" stopOpacity="0"/>
        </radialGradient>
      </defs>

      {/* Glow orbs — firefly-like */}
      <circle cx="160" cy="130" r="50" fill="url(#glowGrad)" />
      <circle cx="100" cy="160" r="30" fill="url(#glowGrad)" opacity="0.6"/>
      <circle cx="220" cy="100" r="25" fill="url(#glowGrad)" opacity="0.5"/>
      <circle cx="240" cy="170" r="20" fill="url(#glowGrad)" opacity="0.4"/>
      <circle cx="90" cy="100" r="18" fill="url(#glowGrad)" opacity="0.35"/>

      {/* Main firefly body */}
      <ellipse cx="160" cy="135" rx="7" ry="18" fill="#3d3010" />
      <ellipse cx="160" cy="148" rx="8" ry="7" fill="#c8e840" opacity="0.9"/>
      <circle cx="160" cy="148" r="5" fill="#e8f4a0"/>

      {/* Wings */}
      <ellipse cx="145" cy="128" rx="22" ry="14" fill="#a8c428" opacity="0.3" transform="rotate(-20 145 128)"/>
      <ellipse cx="175" cy="128" rx="22" ry="14" fill="#a8c428" opacity="0.3" transform="rotate(20 175 128)"/>

      {/* Antennae */}
      <path d="M157 118 C153 108 148 102 144 96" stroke="#3d3010" strokeWidth="1.2" fill="none"/>
      <circle cx="144" cy="96" r="2.5" fill="#3d3010"/>
      <path d="M163 118 C167 108 172 102 176 96" stroke="#3d3010" strokeWidth="1.2" fill="none"/>
      <circle cx="176" cy="96" r="2.5" fill="#3d3010"/>

      {/* Other fireflies */}
      {[[100,160,0.7],[220,100,0.6],[90,100,0.5],[240,170,0.55]].map(([x,y,o],i) => (
        <g key={i}>
          <ellipse cx={x} cy={y+6} rx="4" ry="3" fill="#c8e840" opacity={o}/>
          <circle cx={x} cy={y+6} r="2.5" fill="#e8f4a0" opacity={o}/>
          <ellipse cx={x} cy={y} rx="4" ry="10" fill="#2a2008" opacity={o}/>
        </g>
      ))}

      {/* Botanical sprigs */}
      <path d="M60 220 C70 205 80 195 95 188" stroke="#4a7c59" strokeWidth="2" fill="none"/>
      <path d="M95 188 C90 178 88 170 90 162" stroke="#4a7c59" strokeWidth="1.5" fill="none"/>
      <ellipse cx="90" cy="162" rx="8" ry="12" fill="#5c8c6b" transform="rotate(-10 90 162)" opacity="0.8"/>
      <path d="M260 215 C250 200 240 192 228 186" stroke="#4a7c59" strokeWidth="2" fill="none"/>
      <ellipse cx="228" cy="186" rx="7" ry="11" fill="#4a7c59" transform="rotate(15 228 186)" opacity="0.8"/>
    </svg>
  );
}

function AutumnIllustration() {
  return (
    <svg viewBox="50 55 230 180" xmlns="http://www.w3.org/2000/svg" className="w-full h-full block" preserveAspectRatio="xMidYMid meet">
      <defs>
        <linearGradient id="aLeaf1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#e8813a"/>
          <stop offset="100%" stopColor="#c9601a"/>
        </linearGradient>
        <linearGradient id="aLeaf2" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#c9932d"/>
          <stop offset="100%" stopColor="#a07020"/>
        </linearGradient>
        <linearGradient id="aLeaf3" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#c43030"/>
          <stop offset="100%" stopColor="#8b1a1a"/>
        </linearGradient>
      </defs>

      {/* Falling leaves — various positions/rotations */}
      {/* Large red-orange */}
      <g transform="translate(150,100) rotate(25)">
        <path d="M0-36 C12-28 22-14 18 2 C22 12 14 18 0 20 C-14 18 -22 12 -18 2 C-22-14 -12-28 0-36Z
                 M0-36 C-10-32 -26-20 -32-6 M0-36 C10-32 26-20 32-6"
          fill="url(#aLeaf1)"/>
        <line x1="0" y1="-34" x2="0" y2="18" stroke="#8b3010" strokeWidth="1"/>
        <line x1="0" y1="-16" x2="-18" y2="-2" stroke="#8b3010" strokeWidth="0.7"/>
        <line x1="0" y1="-16" x2="18" y2="-2" stroke="#8b3010" strokeWidth="0.7"/>
      </g>

      {/* Gold leaf */}
      <g transform="translate(95,145) rotate(-30)">
        <path d="M0-28 C9-22 17-10 14 2 C16 9 10 14 0 15 C-10 14 -16 9 -14 2 C-17-10 -9-22 0-28Z"
          fill="url(#aLeaf2)"/>
        <line x1="0" y1="-26" x2="0" y2="13" stroke="#7a5018" strokeWidth="0.8"/>
        <line x1="0" y1="-12" x2="-12" y2="2" stroke="#7a5018" strokeWidth="0.6"/>
        <line x1="0" y1="-12" x2="12" y2="2" stroke="#7a5018" strokeWidth="0.6"/>
      </g>

      {/* Crimson leaf */}
      <g transform="translate(215,120) rotate(15)">
        <path d="M0-30 C10-23 18-12 15 2 C18 10 11 15 0 16 C-11 15 -18 10 -15 2 C-18-12 -10-23 0-30Z"
          fill="url(#aLeaf3)"/>
        <line x1="0" y1="-28" x2="0" y2="14" stroke="#6b1010" strokeWidth="0.8"/>
        <line x1="0" y1="-13" x2="-13" y2="2" stroke="#6b1010" strokeWidth="0.6"/>
        <line x1="0" y1="-13" x2="13" y2="2" stroke="#6b1010" strokeWidth="0.6"/>
      </g>

      {/* Small trailing leaves */}
      <g transform="translate(185,175) rotate(45)">
        <path d="M0-18 C6-14 11-6 9 2 C10 6 6 9 0 10 C-6 9 -10 6 -9 2 C-11-6 -6-14 0-18Z" fill="#e8813a" opacity="0.8"/>
      </g>
      <g transform="translate(120,195) rotate(-15)">
        <path d="M0-15 C5-11 9-5 7 2 C8 5 5 7 0 8 C-5 7 -8 5 -7 2 C-9-5 -5-11 0-15Z" fill="#c9932d" opacity="0.7"/>
      </g>
      <g transform="translate(240,165) rotate(60)">
        <path d="M0-20 C7-15 12-7 10 2 C11 7 7 10 0 11 C-7 10 -11 7 -10 2 C-12-7 -7-15 0-20Z" fill="#c43030" opacity="0.75"/>
      </g>
      <g transform="translate(70,180) rotate(-50)">
        <path d="M0-16 C5-12 9-5 7 2 C8 5 5 7 0 8 C-5 7 -8 5 -7 2 C-9-5 -5-12 0-16Z" fill="#e8813a" opacity="0.65"/>
      </g>

      {/* Bare branch suggestion */}
      <path d="M160 220 C158 200 155 185 152 170 C148 150 145 135 150 118"
        stroke="#6b4226" strokeWidth="4" fill="none" strokeLinecap="round"/>
      <path d="M152 165 C138 155 128 148 115 144" stroke="#6b4226" strokeWidth="2.5" fill="none"/>
      <path d="M150 148 C158 136 162 128 164 118" stroke="#6b4226" strokeWidth="2" fill="none"/>
    </svg>
  );
}

function FruitIllustration() {
  return (
    <svg viewBox="70 55 160 130" xmlns="http://www.w3.org/2000/svg" className="w-full h-full block" preserveAspectRatio="xMidYMid meet">
      <defs>
        <radialGradient id="berryGrad" cx="35%" cy="30%" r="65%">
          <stop offset="0%" stopColor="#e04040"/>
          <stop offset="100%" stopColor="#8b1a1a"/>
        </radialGradient>
        <radialGradient id="berryGrad2" cx="35%" cy="30%" r="65%">
          <stop offset="0%" stopColor="#c43040"/>
          <stop offset="100%" stopColor="#6b1020"/>
        </radialGradient>
      </defs>

      {/* Branch */}
      <path d="M90 80 C110 90 130 100 155 110 C170 118 185 125 200 130"
        stroke="#5c3d1e" strokeWidth="4" fill="none" strokeLinecap="round"/>

      {/* Leaves */}
      <g transform="translate(120,95) rotate(-20)">
        <path d="M0-24 C8-18 14-8 12 4 C13 9 8 12 0 13 C-8 12 -13 9 -12 4 C-14-8 -8-18 0-24Z"
          fill="#4a7c59"/>
        <line x1="0" y1="-22" x2="0" y2="11" stroke="#2d5238" strokeWidth="0.8"/>
      </g>
      <g transform="translate(175,118) rotate(10)">
        <path d="M0-20 C7-15 12-6 10 3 C11 7 7 10 0 11 C-7 10 -11 7 -10 3 C-12-6 -7-15 0-20Z"
          fill="#5c8c6b"/>
        <line x1="0" y1="-18" x2="0" y2="9" stroke="#2d5238" strokeWidth="0.7"/>
      </g>

      {/* Berry clusters */}
      {/* Main cluster */}
      <circle cx="155" cy="140" r="15" fill="url(#berryGrad)"/>
      <circle cx="155" cy="140" r="5" fill="white" opacity="0.2"/>
      <circle cx="150" cy="137" r="3" fill="white" opacity="0.15"/>

      <circle cx="178" cy="145" r="13" fill="url(#berryGrad2)"/>
      <circle cx="178" cy="145" r="4" fill="white" opacity="0.18"/>

      <circle cx="165" cy="162" r="14" fill="url(#berryGrad)"/>
      <circle cx="165" cy="162" r="4.5" fill="white" opacity="0.2"/>

      <circle cx="140" cy="158" r="11" fill="url(#berryGrad2)" opacity="0.9"/>

      <circle cx="188" cy="162" r="10" fill="url(#berryGrad)"/>

      {/* Tiny berry dots — specular highlights */}
      <circle cx="153" cy="135" r="3" fill="white" opacity="0.3"/>
      <circle cx="176" cy="141" r="2.5" fill="white" opacity="0.25"/>
      <circle cx="163" cy="158" r="3" fill="white" opacity="0.25"/>

      {/* Stem connections */}
      <path d="M155 127 L155 140" stroke="#5c3d1e" strokeWidth="1.5"/>
      <path d="M170 127 L178 145" stroke="#5c3d1e" strokeWidth="1.5"/>
      <path d="M160 130 L165 162" stroke="#5c3d1e" strokeWidth="1.5"/>
      <path d="M148 130 L140 158" stroke="#5c3d1e" strokeWidth="1.5"/>
      <path d="M175 132 L188 162" stroke="#5c3d1e" strokeWidth="1.5"/>

      {/* Additional foliage */}
      <g transform="translate(200,130) rotate(30)">
        <path d="M0-18 C6-14 10-6 8 3 C9 6 6 8 0 9 C-6 8 -9 6 -8 3 C-10-6 -6-14 0-18Z" fill="#4a7c59"/>
      </g>
      <g transform="translate(138,145) rotate(-35)">
        <path d="M0-16 C5-12 9-5 7 3 C7 6 5 8 0 8 C-5 8 -7 6 -7 3 C-9-5 -5-12 0-16Z" fill="#5c8c6b"/>
      </g>
    </svg>
  );
}

export default function BotanicalIllustration({ kingdom, phenophase, commonName }) {
  const variant = detectVariant(kingdom, phenophase, commonName);

  return (
    <div className="w-full h-full">
      {variant === 'flower'    && <FlowerIllustration />}
      {variant === 'leaf'      && <LeafIllustration />}
      {variant === 'butterfly' && <ButterflyIllustration />}
      {variant === 'bird'      && <BirdIllustration />}
      {variant === 'creature'  && <CreatureIllustration />}
      {variant === 'autumn'    && <AutumnIllustration />}
      {variant === 'fruit'     && <FruitIllustration />}
    </div>
  );
}
