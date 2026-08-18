import React from 'react';

type PlantPart = 'root' | 'stem' | 'leaf' | 'inflorescence';

interface SvgProps {
  className?: string;
  activeColor?: string;
  activePart?: PlantPart | null;
  hoveredPart?: PlantPart | null;
  onSelectPart?: (part: PlantPart) => void;
  onHoverPart?: (part: PlantPart | null) => void;
}

export const HeroApamargaSvg: React.FC<SvgProps> = ({ 
  className = "w-full h-auto", 
  activeColor = "#3b6e58",
  activePart = null,
  hoveredPart = null,
  onSelectPart,
  onHoverPart
}) => {
  const lastTapRef = React.useRef<{ [key: string]: number }>({});

  const handleInteraction = (part: PlantPart, e?: React.SyntheticEvent) => {
    // Immediate select on explicit double-click or triggered action
    onSelectPart?.(part);
  };

  const handleTouchOrClick = (part: PlantPart) => {
    const now = Date.now();
    const last = lastTapRef.current[part] || 0;
    if (now - last < 400) {
      // Double tap detected!
      onSelectPart?.(part);
      lastTapRef.current[part] = 0;
    } else {
      lastTapRef.current[part] = now;
      onHoverPart?.(part);
    }
  };

  const getOpacity = (part: PlantPart) => {
    if (!activePart && !hoveredPart) return 1;
    if (activePart === part || hoveredPart === part) return 1;
    return 0.35;
  };

  const isSelected = (part: PlantPart) => activePart === part || hoveredPart === part;

  return (
    <svg viewBox="0 0 500 700" width="100%" height="100%" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <defs>
        <style>
          {`
            @media (prefers-reduced-motion: no-preference) {
              .animate-leaf-left { animation: leafSwayLeft 5.5s ease-in-out infinite alternate; }
              .animate-leaf-right { animation: leafSwayRight 6.2s ease-in-out infinite alternate; }
              .animate-leaf-left-alt { animation: leafSwayLeft 7.1s ease-in-out infinite alternate-reverse; }
              .animate-leaf-right-alt { animation: leafSwayRight 5.8s ease-in-out infinite alternate-reverse; }
              .animate-spike { transform-origin: 250px 180px; animation: spikeSway 8.5s ease-in-out infinite alternate; }
            }
            @keyframes leafSwayLeft {
              0% { transform: rotate(0deg); }
              100% { transform: rotate(2deg); }
            }
            @keyframes leafSwayRight {
              0% { transform: rotate(0deg); }
              100% { transform: rotate(-2deg); }
            }
            @keyframes spikeSway {
              0% { transform: rotate(-1deg); }
              100% { transform: rotate(1deg); }
            }
          `}
        </style>

        <linearGradient id="heroStemGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#4a7c59" />
          <stop offset="50%" stopColor="#2d4a3b" />
          <stop offset="100%" stopColor="#192820" />
        </linearGradient>
        <linearGradient id="leafGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3d6b52" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#1e3629" stopOpacity="0.95" />
        </linearGradient>
      </defs>

      {/* Grid overlay for scientific paper aesthetic */}
      <pattern id="scientificGrid" width="40" height="40" patternUnits="userSpaceOnUse">
        <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255, 255, 255, 0.03)" strokeWidth="0.5" />
      </pattern>
      <rect width="500" height="700" fill="url(#scientificGrid)" />

      {/* Taproot System */}
      <g 
        onDoubleClick={() => handleInteraction('root')}
        onClick={() => handleTouchOrClick('root')}
        onMouseEnter={() => onHoverPart?.('root')}
        onMouseLeave={() => onHoverPart?.(null)}
        className="cursor-pointer transition-opacity duration-300"
        style={{ opacity: getOpacity('root') }}
        
      >
        <g stroke={isSelected('root') ? "#d4a359" : "#8c6d46"} strokeWidth={isSelected('root') ? "3.5" : "2.5"} strokeLinecap="round" opacity="0.9">
          <path d="M250 540 C248 570, 245 610, 240 660" />
          <path d="M248 570 C230 590, 215 610, 195 625" strokeWidth={isSelected('root') ? "2.5" : "1.5"} />
          <path d="M246 595 C265 615, 280 635, 295 650" strokeWidth={isSelected('root') ? "2.5" : "1.5"} />
          <path d="M242 620 C235 635, 225 645, 210 655" strokeWidth="1" />
        </g>
        <rect x="180" y="530" width="130" height="140" fill="rgba(0,0,0,0.001)" pointerEvents="all" />
      </g>

      {/* Main Quadrangular Stem */}
      <g
        onDoubleClick={() => handleInteraction('stem')}
        onClick={() => handleTouchOrClick('stem')}
        onMouseEnter={() => onHoverPart?.('stem')}
        onMouseLeave={() => onHoverPart?.(null)}
        className="cursor-pointer transition-opacity duration-300"
        style={{ opacity: getOpacity('stem') }}
        
      >
        <path d="M250 540 C250 420, 252 280, 250 180" stroke={isSelected('stem') ? "#d4a359" : "url(#heroStemGrad)"} strokeWidth={isSelected('stem') ? "8" : "5"} strokeLinecap="round" />
        <path d="M248 540 C248 420, 250 280, 248 180" stroke="#7aa389" strokeWidth="1" opacity="0.4" />

        {/* Nodes & Branching */}
        {[480, 400, 310, 220].map((y, idx) => (
          <g key={idx}>
            <circle cx="250" cy={y} r={isSelected('stem') ? "6" : "4"} fill={isSelected('stem') ? "#d4a359" : "#3b6e58"} />
            <line x1="242" y1={y} x2="258" y2={y} stroke="#7aa389" strokeWidth="2" />
          </g>
        ))}
        <rect x="230" y="180" width="40" height="360" fill="rgba(0,0,0,0.001)" pointerEvents="all" />
      </g>

      {/* Leaves */}
      <g
        onDoubleClick={() => handleInteraction('leaf')}
        onClick={() => handleTouchOrClick('leaf')}
        onMouseEnter={() => onHoverPart?.('leaf')}
        onMouseLeave={() => onHoverPart?.(null)}
        className="cursor-pointer transition-opacity duration-300"
        style={{ opacity: getOpacity('leaf') }}
        
      >
        {/* Leaves Pair 1 (Bottom) */}
        <g>
          <g className="animate-leaf-left" style={{ transformOrigin: '250px 480px' }}>
            <path d="M250 480 C190 470, 110 500, 130 530 C160 550, 230 500, 250 480 Z" fill="url(#leafGrad)" stroke={isSelected('leaf') ? "#d4a359" : "#6ba380"} strokeWidth={isSelected('leaf') ? "2.5" : "1"} />
            <path d="M250 480 C200 495, 150 520, 130 530" stroke="#8cb89c" strokeWidth="1" opacity="0.6" />
          </g>
          <g className="animate-leaf-right" style={{ transformOrigin: '250px 480px' }}>
            <path d="M250 480 C310 470, 390 500, 370 530 C340 550, 270 500, 250 480 Z" fill="url(#leafGrad)" stroke={isSelected('leaf') ? "#d4a359" : "#6ba380"} strokeWidth={isSelected('leaf') ? "2.5" : "1"} />
            <path d="M250 480 C300 495, 350 520, 370 530" stroke="#8cb89c" strokeWidth="1" opacity="0.6" />
          </g>
        </g>
        {/* Leaves Pair 2 (Mid-Lower) */}
        <g>
          <g className="animate-leaf-left-alt" style={{ transformOrigin: '250px 400px' }}>
            <path d="M250 400 C180 370, 95 390, 115 425 C150 445, 225 415, 250 400 Z" fill="url(#leafGrad)" stroke={isSelected('leaf') ? "#d4a359" : "#6ba380"} strokeWidth={isSelected('leaf') ? "2.5" : "1"} />
            <path d="M250 400 C190 390, 140 410, 115 425" stroke="#8cb89c" strokeWidth="1" opacity="0.6" />
          </g>
          <g className="animate-leaf-right-alt" style={{ transformOrigin: '250px 400px' }}>
            <path d="M250 400 C320 370, 405 390, 385 425 C350 445, 275 415, 250 400 Z" fill="url(#leafGrad)" stroke={isSelected('leaf') ? "#d4a359" : "#6ba380"} strokeWidth={isSelected('leaf') ? "2.5" : "1"} />
            <path d="M250 400 C310 390, 360 410, 385 425" stroke="#8cb89c" strokeWidth="1" opacity="0.6" />
          </g>
        </g>
        {/* Leaves Pair 3 (Mid-Upper) */}
        <g>
          <g className="animate-leaf-left" style={{ transformOrigin: '250px 310px' }}>
            <path d="M250 310 C190 280, 120 285, 140 315 C170 335, 230 320, 250 310 Z" fill="url(#leafGrad)" stroke={isSelected('leaf') ? "#d4a359" : "#6ba380"} strokeWidth={isSelected('leaf') ? "2.5" : "1"} />
            <path d="M250 310 C200 295, 160 305, 140 315" stroke="#8cb89c" strokeWidth="1" opacity="0.6" />
          </g>
          <g className="animate-leaf-right" style={{ transformOrigin: '250px 310px' }}>
            <path d="M250 310 C310 280, 380 285, 360 315 C330 335, 270 320, 250 310 Z" fill="url(#leafGrad)" stroke={isSelected('leaf') ? "#d4a359" : "#6ba380"} strokeWidth={isSelected('leaf') ? "2.5" : "1"} />
            <path d="M250 310 C300 295, 340 305, 360 315" stroke="#8cb89c" strokeWidth="1" opacity="0.6" />
          </g>
        </g>
        {/* Leaves Pair 4 (Upper) */}
        <g>
          <g className="animate-leaf-left-alt" style={{ transformOrigin: '250px 220px' }}>
            <path d="M250 220 C200 190, 145 195, 165 220 C190 235, 235 225, 250 220 Z" fill="url(#leafGrad)" stroke={isSelected('leaf') ? "#d4a359" : "#6ba380"} strokeWidth={isSelected('leaf') ? "2.5" : "1"} />
          </g>
          <g className="animate-leaf-right-alt" style={{ transformOrigin: '250px 220px' }}>
            <path d="M250 220 C300 190, 355 195, 335 220 C310 235, 265 225, 250 220 Z" fill="url(#leafGrad)" stroke={isSelected('leaf') ? "#d4a359" : "#6ba380"} strokeWidth={isSelected('leaf') ? "2.5" : "1"} />
          </g>
        </g>
      </g>

      {/* Reflexed Spikes (Inflorescence) */}
      <g 
        onDoubleClick={() => handleInteraction('inflorescence')}
        onClick={() => handleTouchOrClick('inflorescence')}
        onMouseEnter={() => onHoverPart?.('inflorescence')}
        onMouseLeave={() => onHoverPart?.(null)}
        className="cursor-pointer transition-opacity duration-300"
        style={{ opacity: getOpacity('inflorescence') }}
        
      >
        <g className="animate-spike" >
          {/* Terminal Spike */}
          <line x1="250" y1="180" x2="250" y2="40" stroke={isSelected('inflorescence') ? "#d4a359" : "#a3c4a8"} strokeWidth={isSelected('inflorescence') ? "4" : "2.5"} />
          
          {/* Reflexed flowers pointing DOWN along the spike */}
          {[170, 160, 150, 140, 130, 120, 110, 100, 90, 80, 70, 60, 50].map((y, i) => {
            const isLeft = i % 2 === 0;
            const xDir = isLeft ? -1 : 1;
            return (
              <g key={i}>
                <path 
                  d={`M250 ${y} L${250 + xDir * 16} ${y + 12} L${250 + xDir * 6} ${y + 4} Z`} 
                  fill={isSelected('inflorescence') ? "#d4a359" : "#8cb89c"} 
                  stroke="#c2e0cb" 
                  strokeWidth="0.75" 
                />
                <circle cx={250 + xDir * 14} cy={y + 11} r="1.5" fill="#e8f5e9" />
              </g>
            );
          })}
        </g>

        {/* Lateral Spikes */}
        <g>
          <path d="M250 220 C220 200, 190 170, 175 140" stroke={isSelected('inflorescence') ? "#d4a359" : "#7aa389"} strokeWidth="1.5" fill="none" />
          {[200, 185, 170, 155].map((y, i) => (
            <path key={i} d={`M${250 - (220-y)} ${y-10} L${250 - (220-y) - 10} ${y + 2}`} stroke="#a3c4a8" strokeWidth="1.2" />
          ))}
          <path d="M250 220 C280 200, 310 170, 325 140" stroke={isSelected('inflorescence') ? "#d4a359" : "#7aa389"} strokeWidth="1.5" fill="none" />
          {[200, 185, 170, 155].map((y, i) => (
            <path key={i} d={`M${250 + (220-y)} ${y-10} L${250 + (220-y) + 10} ${y + 2}`} stroke="#a3c4a8" strokeWidth="1.2" />
          ))}
        </g>
        <rect x="150" y="30" width="200" height="180" fill="rgba(0,0,0,0.001)" pointerEvents="all" />
      </g>
    </svg>
  );
};

export const MorphologySvg: React.FC<{ type: string; className?: string }> = ({ type, className = "w-full h-64" }) => {
  switch (type) {
    case 'root':
      return (
        <svg viewBox="0 0 300 300" className={className} fill="none">
          <rect width="300" height="300" fill="#141716" rx="12" />
          <path d="M150 40 Q145 120 152 200 T148 260" stroke="#d4a359" strokeWidth="8" strokeLinecap="round" />
          <path d="M150 80 Q120 110 90 140" stroke="#b0823b" strokeWidth="3" strokeLinecap="round" />
          <path d="M151 120 Q190 150 220 170" stroke="#b0823b" strokeWidth="3" strokeLinecap="round" />
          <path d="M152 170 Q110 200 85 220" stroke="#8c6225" strokeWidth="2" strokeLinecap="round" />
          <path d="M149 210 Q175 235 200 250" stroke="#8c6225" strokeWidth="2" strokeLinecap="round" />
          <circle cx="150" cy="120" r="35" stroke="rgba(212, 163, 89, 0.3)" strokeWidth="1" strokeDasharray="3,3" fill="none" />
          <text x="195" y="115" fill="#d4a359" fontSize="10" fontFamily="monospace">Secondary Bundles</text>
          <text x="20" y="280" fill="#7a807c" fontSize="11" fontFamily="sans-serif">MŪLA — Cylindrical Taproot</text>
        </svg>
      );
    case 'stem':
      return (
        <svg viewBox="0 0 300 300" className={className} fill="none">
          <rect width="300" height="300" fill="#141716" rx="12" />
          <polygon points="70,70 230,70 230,230 70,230" fill="#1e2d24" stroke="#4a7c59" strokeWidth="4" />
          <polygon points="85,85 215,85 215,215 85,215" fill="#111c16" stroke="#2d4a3b" strokeWidth="2" />
          {[[70,70], [230,70], [230,230], [70,230]].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="14" fill="#3b6e58" opacity="0.6" />
          ))}
          <circle cx="150" cy="150" r="30" fill="#0c120e" stroke="#7aa389" strokeWidth="1.5" />
          <text x="150" y="154" fill="#7aa389" fontSize="10" textAnchor="middle" fontFamily="monospace">Pith Core</text>
          <text x="20" y="280" fill="#7a807c" fontSize="11" fontFamily="sans-serif">KĀṆḌA — 4-Angled Quadrangular Stem</text>
        </svg>
      );
    case 'leaf':
      return (
        <svg viewBox="0 0 300 300" className={className} fill="none">
          <rect width="300" height="300" fill="#141716" rx="12" />
          <path d="M150 250 C80 230 40 160 55 100 C75 35 150 40 150 40 C150 40 225 35 245 100 C260 160 220 230 150 250 Z" fill="#243d2f" stroke="#4a7c59" strokeWidth="3" />
          <path d="M150 250 L150 40" stroke="#7aa389" strokeWidth="2" />
          <path d="M150 200 C110 180 80 170 65 150" stroke="#4a7c59" strokeWidth="1.5" />
          <path d="M150 200 C190 180 220 170 235 150" stroke="#4a7c59" strokeWidth="1.5" />
          <path d="M150 140 C110 120 85 110 70 90" stroke="#4a7c59" strokeWidth="1.5" />
          <path d="M150 140 C190 120 215 110 230 90" stroke="#4a7c59" strokeWidth="1.5" />
          <text x="20" y="280" fill="#7a807c" fontSize="11" fontFamily="sans-serif">PATRA — Opposite Obovate Foliage</text>
        </svg>
      );
    case 'inflorescence':
      return (
        <svg viewBox="0 0 300 300" className={className} fill="none">
          <rect width="300" height="300" fill="#141716" rx="12" />
          <line x1="150" y1="40" x2="150" y2="260" stroke="#4a7c59" strokeWidth="3" />
          {[60, 80, 100, 120, 140, 160, 180, 200, 220].map((y, i) => (
            <g key={i}>
              <path d={`M150 ${y} L120 ${y + 20} L140 ${y + 8} Z`} fill="#6ba380" stroke="#a3c4a8" strokeWidth="1" />
              <path d={`M150 ${y} L180 ${y + 20} L160 ${y + 8} Z`} fill="#6ba380" stroke="#a3c4a8" strokeWidth="1" />
            </g>
          ))}
          <text x="20" y="280" fill="#7a807c" fontSize="11" fontFamily="sans-serif">MANJARĪ — Reflexed Spiky Inflorescence</text>
        </svg>
      );
    case 'fruit':
      return (
        <svg viewBox="0 0 300 300" className={className} fill="none">
          <rect width="300" height="300" fill="#141716" rx="12" />
          <path d="M150 60 L180 140 L160 220 L140 220 L120 140 Z" fill="#2d4a3b" stroke="#7aa389" strokeWidth="2" />
          <path d="M150 60 L150 220" stroke="#a3c4a8" strokeWidth="1" strokeDasharray="3,3" />
          <path d="M120 140 L180 140" stroke="#7aa389" strokeWidth="1" />
          <polygon points="150,40 165,75 135,75" fill="#d4a359" />
          <text x="20" y="280" fill="#7a807c" fontSize="11" fontFamily="sans-serif">PHALA — Indehiscent Utricle in Perianth</text>
        </svg>
      );
    case 'seed':
      return (
        <svg viewBox="0 0 300 300" className={className} fill="none">
          <rect width="300" height="300" fill="#141716" rx="12" />
          <ellipse cx="150" cy="150" rx="55" ry="85" fill="#4a2e1b" stroke="#a06038" strokeWidth="3" />
          <path d="M130 90 C160 110 170 180 135 210" stroke="#d48c59" strokeWidth="2" fill="none" />
          <circle cx="150" cy="150" r="30" fill="#2a180e" opacity="0.5" />
          <text x="20" y="280" fill="#7a807c" fontSize="11" fontFamily="sans-serif">BĪJA — Sub-Cylindrical Shiny Seed</text>
        </svg>
      );
    default:
      return null;
  }
};

export const ChemicalStructureSvg: React.FC<{ type: string; className?: string }> = ({ type, className = "w-full h-64" }) => {
  return (
    <svg viewBox="0 0 400 300" className={className} fill="none">
      <rect width="400" height="300" fill="#0d1110" rx="12" />
      <pattern id="chemGrid" width="20" height="20" patternUnits="userSpaceOnUse">
        <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(74, 124, 89, 0.08)" strokeWidth="0.5" />
      </pattern>
      <rect width="400" height="300" fill="url(#chemGrid)" />

      {/* Hexagonal Saponin Ring Backbone */}
      <g stroke="#6ba380" strokeWidth="2.5" strokeLinejoin="round" fill="none">
        {/* Ring A */}
        <polygon points="80,150 110,100 160,100 190,150 160,200 110,200" />
        {/* Ring B */}
        <polygon points="160,100 210,100 240,150 210,200 160,200" />
        {/* Ring C */}
        <polygon points="210,100 260,100 290,150 260,200 210,200" />
        {/* Ring D */}
        <polygon points="260,100 310,110 330,150 310,190 260,200" />
      </g>

      {/* Functional groups & Bonds */}
      <g stroke="#d4a359" strokeWidth="2">
        {/* OH / Sugar attachment at C3 */}
        <line x1="80" y1="150" x2="40" y2="150" />
        <circle cx="30" cy="150" r="10" fill="#d4a359" />
        <text x="30" y="154" fill="#0d1110" fontSize="10" fontWeight="bold" textAnchor="middle">Glc</text>

        {/* Methyl groups */}
        <line x1="160" y1="100" x2="160" y2="65" />
        <line x1="210" y1="100" x2="210" y2="65" />
        <line x1="260" y1="100" x2="260" y2="65" />

        {/* COOH Group at C28 */}
        <line x1="330" y1="150" x2="365" y2="150" />
        <text x="375" y="154" fill="#d4a359" fontSize="11" fontFamily="monospace">COOH</text>
      </g>

      {/* Double bond at C12-C13 */}
      <line x1="220" y1="110" x2="245" y2="145" stroke="#ffffff" strokeWidth="3" />

      {/* Annotations */}
      <text x="20" y="35" fill="#a3c4a8" fontSize="13" fontWeight="bold" fontFamily="monospace">ACHYRANTHOSIDE A (Oleanolic Saponin Core)</text>
      <text x="20" y="275" fill="#6b8c78" fontSize="10" fontFamily="monospace">Pentacyclic Triterpenoid Glycoside Backbone | C31H48O6</text>
    </svg>
  );
};

