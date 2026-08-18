import React, { useEffect, useState } from 'react';
import { HeroApamargaSvg } from './BotanicalSvgVisuals';
import { motion, AnimatePresence } from 'motion/react';
import { FadeIn } from './FadeIn';
import { MousePointer2, X, Layers, Sparkles, ChevronRight } from 'lucide-react';

interface HeroSectionProps {
  onScrollNext: () => void;
}

type PlantPart = 'root' | 'stem' | 'leaf' | 'inflorescence';

const PLANT_DATA: Record<PlantPart, { 
  index: string;
  title: string; 
  sanskrit: string; 
  tagline: string;
  description: string; 
  morphology: string; 
  activeCompounds: string[]; 
  traditionalUse: string 
}> = {
  inflorescence: {
    index: '01',
    title: 'Reflexed Spike',
    sanskrit: 'Manjarī (मञ्जरी) & Pratyakpuṣpī',
    tagline: 'Terminal spike with downward-pointing spiny bracts',
    description: 'The defining characteristic of Apamarga: elongated terminal spikes bearing sharp, downward-pointing (reflexed) flowers that catch onto clothing and fur for seed dispersal.',
    morphology: 'Terminal and axillary spikes up to 30 cm long. Flowers are greenish-white, bisexual, with spiny bracts that become strongly reflexed as they mature.',
    activeCompounds: ['Saponins A & B', 'Betaine', 'Vitamin C'],
    traditionalUse: 'Seeds collected from the inflorescence are traditionally used to suppress appetite and manage Bhasmak Roga (hyper-hunger).'
  },
  leaf: {
    index: '02',
    title: 'Opposite Foliage',
    sanskrit: 'Patra (पत्र)',
    tagline: 'Silky obovate leaves with dense trichomes',
    description: 'Simple, opposite leaves varying in shape from obovate to broadly elliptical, covered in fine silky hairs, especially on the underside.',
    morphology: 'Opposite, decussate, obovate-elliptic with acute apex and cuneate base. Covered with dense silvery trichomes.',
    activeCompounds: ['Flavonoids', 'Triterpenoid Saponins', 'Achyranthine'],
    traditionalUse: 'Crushed into a fresh paste for topical application on wounds, insect bites, and skin ailments due to antimicrobial properties.'
  },
  stem: {
    index: '03',
    title: 'Quadrangular Stem',
    sanskrit: 'Kāṇḍa (काण्ड)',
    tagline: 'Four-angled erect stem with swollen nodes',
    description: 'The erect or ascending main stem is characteristically quadrangular (four-angled) and covered with a soft, whitish pubescence.',
    morphology: 'Striated and pubescent with swollen nodes often tinged with purple. Branches are opposite and spreading.',
    activeCompounds: ['Aliphatic Alcohols', 'Ketones', 'Potassium Salts (High concentration)'],
    traditionalUse: 'Harvested in full to prepare Apamarga Kshara, a potent alkaline ash used in Ayurvedic Kshara Sutra procedures.'
  },
  root: {
    index: '04',
    title: 'Taproot System',
    sanskrit: 'Mūla (मूल)',
    tagline: 'Deep, resilient aromatic taproot',
    description: 'A deep, resilient cylindrical taproot anchoring the plant. Yellowish-brown externally with a distinct aromatic profile when freshly harvested.',
    morphology: 'Cylindrical, slightly ribbed with secondary and tertiary branching. Cross-sections reveal concentric rings and vascular bundles.',
    activeCompounds: ['Ecdysterone', 'Achyranthes Saponins', 'Oleanolic Acid'],
    traditionalUse: 'Used in classical formulations for digestive disorders, respiratory health, and as a potent astringent.'
  }
};

const PART_KEYS: PlantPart[] = ['inflorescence', 'leaf', 'stem', 'root'];

export const HeroSection: React.FC<HeroSectionProps> = ({ onScrollNext }) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [activePart, setActivePart] = useState<PlantPart | null>(null);
  const [hoveredPart, setHoveredPart] = useState<PlantPart | null>(null);
  const lastPinTapRef = React.useRef<{ [key: string]: number }>({});

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const handlePinTouchOrClick = (part: PlantPart) => {
    const now = Date.now();
    const last = lastPinTapRef.current[part] || 0;
    if (now - last < 400) {
      // Double tap detected
      setActivePart(prev => (prev === part ? null : part));
      lastPinTapRef.current[part] = 0;
    } else {
      lastPinTapRef.current[part] = now;
      setHoveredPart(part);
    }
  };

  // Scroll animations
  

  const handleNextPart = () => {
    if (!activePart) {
      setActivePart('inflorescence');
      return;
    }
    const currentIndex = PART_KEYS.indexOf(activePart);
    const nextIndex = (currentIndex + 1) % PART_KEYS.length;
    setActivePart(PART_KEYS[nextIndex]);
  };

  const currentData = activePart ? PLANT_DATA[activePart] : null;

  return (
    <section 
      id="hero" 
      className="relative min-h-[100svh] w-full bg-transparent text-white flex flex-col justify-between pt-20 sm:pt-24 pb-8 px-4 sm:px-8 overflow-x-hidden select-none"
    >
      {/* Background Subtle Gradient & Grid */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(45,74,59,0.18)_0%,transparent_70%)] pointer-events-none" />
      {/* Ambient Botanical Glows */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-[#1b3b28] opacity-20 hidden md:block blur-3xl"></div>
        <div className="absolute top-[30%] -right-[20%] w-[60%] h-[60%] rounded-full bg-[#0a1f14] opacity-40 hidden md:block blur-3xl"></div>
      </div>
      <div className="absolute -top-[50%] -left-[50%] w-[200%] h-[200%] opacity-[0.02] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

      {/* Main Composition Layout */}
      <div className="relative z-10 max-w-6xl mx-auto w-full flex-1 flex flex-col items-center justify-center text-center gap-4 sm:gap-6 mt-2 sm:mt-4">
        
        {/* Typography & Interactive Prompt */}
        <div className="relative z-20 flex flex-col items-center max-w-3xl pointer-events-none">


<FadeIn delay={200} className="text-[9px] sm:text-[10px] font-mono font-medium text-[#7aa389] tracking-[0.3em] uppercase mb-2 sm:mb-3 opacity-90">

            SPECIMEN 001 / ACHYRANTHES ASPERA
          </FadeIn>
          
          <FadeIn delay={400} as="h1" 
            style={{ 
            }}
            className="text-[3.5rem] sm:text-7xl md:text-8xl lg:text-[9.5rem] font-serif leading-[0.85] text-[#f4f7f5] uppercase break-words "
          >
            APAMARGA
          </FadeIn>
          
          <FadeIn delay={600} className="pt-2 sm:pt-4 text-lg sm:text-2xl md:text-3xl font-serif italic text-[#a3c4a8] leading-tight drop-shadow-md tracking-wide">
            Achyranthes aspera L.
          </FadeIn>


          <FadeIn delay={800} className="mt-3 sm:mt-4">
            <button style={{ pointerEvents: "auto" }}
              onDoubleClick={() => setActivePart(activePart ? null : 'inflorescence')}
              onClick={() => handlePinTouchOrClick('inflorescence')}
              className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[10px] sm:text-xs font-mono transition-all duration-300 border shadow-lg cursor-pointer ${
                activePart 
                  ? 'bg-[#263e30] border-[#d4a359] text-[#d4a359]' 
                  : 'bg-[#121d17]/80 border-[#2b4c3d] text-[#7aa389] hover:bg-[#1c2e23] hover:text-[#a3c4a8] hover:border-[#4a7c59]'
              }`}
            >
              <MousePointer2 className="w-3.5 h-3.5 animate-pulse text-[#d4a359]" />
              <span>
                {activePart 
                  ? `INTERACTIVE SPECIMEN ACTIVE: ${currentData?.sanskrit.split(' ')[0]}` 
                  : 'DOUBLE TAP ANY PLANT PART TO EXPLORE LIVE SPECIMEN DATA'
                }
              </span>
            </button>
          </FadeIn>
        </div>

        {/* Free-floating Interactive Botanical Specimen & Hotspots */}
        <div className="relative z-10 w-full flex-1 flex flex-col items-center justify-center min-h-[42vh] max-w-4xl mx-auto">
          <div 
            style={{}}
            className="relative w-full shrink-0 h-[40vh] min-h-[300px] sm:h-full max-w-[340px] sm:max-w-[460px] mx-auto flex justify-center items-center"
          >
            <style>
              {`
                @media (prefers-reduced-motion: no-preference) {
                  .animate-plant-sway {
                    
                    transform-origin: bottom center;
                    
                    transform-origin: bottom center;
                    animation: plantSway 8.5s ease-in-out infinite alternate;
                  }
                  .animate-plant-drift {
                    
                    
                    animation: plantDrift 7.8s ease-in-out infinite alternate;
                  }
                }
                @keyframes plantSway {
                  0% { transform: rotate(-0.7deg); }
                  100% { transform: rotate(0.8deg); }
                }
                @keyframes plantDrift {
                  0% { transform: translateY(1px); }
                  100% { transform: translateY(-2px); }
                }
              `}
            </style>

            <div className="relative w-full h-full">
              {/* Plant Interactive SVG */}
              <div className="animate-plant-drift w-full h-full flex justify-center items-center">
                <div className="animate-plant-sway w-full h-full flex justify-center items-center">
                  <HeroApamargaSvg 
                    activePart={activePart}
                    hoveredPart={hoveredPart}
                    onSelectPart={(part) => setActivePart(part)}
                    onHoverPart={(part) => setHoveredPart(part)}
                    className="h-full w-auto object-contain " 
                  />
                </div>
              </div>

              {/* Interactive Callout Pins directly on Hero Specimen */}
              <div 
                style={{}}
                className={`absolute inset-0 pointer-events-none transition-opacity duration-1000 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}
              >
                {/* 01 INFLORESCENCE Callout (Top Right) */}
                <div 
                  onDoubleClick={() => setActivePart('inflorescence')}
                  onClick={() => handlePinTouchOrClick('inflorescence')}
                  onMouseEnter={() => setHoveredPart('inflorescence')}
                  onMouseLeave={() => setHoveredPart(null)}
                  className={`absolute top-[2%] right-[0%] sm:right-[2%] flex items-center gap-2 cursor-pointer pointer-events-auto group transition-all duration-300 ${
                    activePart === 'inflorescence' || hoveredPart === 'inflorescence' ? 'scale-105' : ''
                  }`}
                >
                  <div className={`hidden sm:block w-12 md:w-20 h-[1px] transition-colors ${
                    activePart === 'inflorescence' || hoveredPart === 'inflorescence' ? 'bg-[#d4a359]' : 'bg-[#2b4c3d]'
                  }`} />
                  <div className={`flex flex-col items-start text-left p-2 rounded-lg border backdrop-blur-md transition-all ${
                    activePart === 'inflorescence' 
                      ? 'bg-[#1b2b20]/90 border-[#d4a359] shadow-[0_0_15px_rgba(212,163,89,0.2)]' 
                      : 'bg-[#0d140f]/80 border-[#1f3326] group-hover:border-[#4a7c59]'
                  }`}>
                    <span className="text-[8px] font-mono text-[#d4a359] tracking-widest font-bold">01 / INFLORESCENCE</span>
                    <span className="text-[11px] font-serif text-[#f4f7f5] group-hover:text-[#a3c4a8]">Manjarī (Spike)</span>
                  </div>
                </div>

                {/* 02 PATRA Callout (Mid Left) */}
                <div 
                  onDoubleClick={() => setActivePart('leaf')}
                  onClick={() => handlePinTouchOrClick('leaf')}
                  onMouseEnter={() => setHoveredPart('leaf')}
                  onMouseLeave={() => setHoveredPart(null)}
                  className={`absolute top-[32%] left-[0%] sm:left-[2%] flex items-center gap-2 cursor-pointer pointer-events-auto group transition-all duration-300 ${
                    activePart === 'leaf' || hoveredPart === 'leaf' ? 'scale-105' : ''
                  }`}
                >
                  <div className={`flex flex-col items-end text-right p-2 rounded-lg border backdrop-blur-md transition-all ${
                    activePart === 'leaf' 
                      ? 'bg-[#1b2b20]/90 border-[#d4a359] shadow-[0_0_15px_rgba(212,163,89,0.2)]' 
                      : 'bg-[#0d140f]/80 border-[#1f3326] group-hover:border-[#4a7c59]'
                  }`}>
                    <span className="text-[8px] font-mono text-[#d4a359] tracking-widest font-bold">02 / PATRA</span>
                    <span className="text-[11px] font-serif text-[#f4f7f5] group-hover:text-[#a3c4a8]">Opposite Leaf</span>
                  </div>
                  <div className={`hidden sm:block w-12 md:w-20 h-[1px] transition-colors ${
                    activePart === 'leaf' || hoveredPart === 'leaf' ? 'bg-[#d4a359]' : 'bg-[#2b4c3d]'
                  }`} />
                </div>

                {/* 03 KĀṆḌA Callout (Mid Right) */}
                <div 
                  onDoubleClick={() => setActivePart('stem')}
                  onClick={() => handlePinTouchOrClick('stem')}
                  onMouseEnter={() => setHoveredPart('stem')}
                  onMouseLeave={() => setHoveredPart(null)}
                  className={`absolute top-[48%] right-[0%] sm:right-[2%] flex items-center gap-2 cursor-pointer pointer-events-auto group transition-all duration-300 ${
                    activePart === 'stem' || hoveredPart === 'stem' ? 'scale-105' : ''
                  }`}
                >
                  <div className={`hidden sm:block w-12 md:w-20 h-[1px] transition-colors ${
                    activePart === 'stem' || hoveredPart === 'stem' ? 'bg-[#d4a359]' : 'bg-[#2b4c3d]'
                  }`} />
                  <div className={`flex flex-col items-start text-left p-2 rounded-lg border backdrop-blur-md transition-all ${
                    activePart === 'stem' 
                      ? 'bg-[#1b2b20]/90 border-[#d4a359] shadow-[0_0_15px_rgba(212,163,89,0.2)]' 
                      : 'bg-[#0d140f]/80 border-[#1f3326] group-hover:border-[#4a7c59]'
                  }`}>
                    <span className="text-[8px] font-mono text-[#d4a359] tracking-widest font-bold">03 / KĀṆḌA</span>
                    <span className="text-[11px] font-serif text-[#f4f7f5] group-hover:text-[#a3c4a8]">4-Angled Stem</span>
                  </div>
                </div>

                {/* 04 MŪLA Callout (Bottom Left) */}
                <div 
                  onDoubleClick={() => setActivePart('root')}
                  onClick={() => handlePinTouchOrClick('root')}
                  onMouseEnter={() => setHoveredPart('root')}
                  onMouseLeave={() => setHoveredPart(null)}
                  className={`absolute bottom-[10%] left-[0%] sm:left-[2%] flex items-center gap-2 cursor-pointer pointer-events-auto group transition-all duration-300 ${
                    activePart === 'root' || hoveredPart === 'root' ? 'scale-105' : ''
                  }`}
                >
                  <div className={`flex flex-col items-end text-right p-2 rounded-lg border backdrop-blur-md transition-all ${
                    activePart === 'root' 
                      ? 'bg-[#1b2b20]/90 border-[#d4a359] shadow-[0_0_15px_rgba(212,163,89,0.2)]' 
                      : 'bg-[#0d140f]/80 border-[#1f3326] group-hover:border-[#4a7c59]'
                  }`}>
                    <span className="text-[8px] font-mono text-[#d4a359] tracking-widest font-bold">04 / MŪLA</span>
                    <span className="text-[11px] font-serif text-[#f4f7f5] group-hover:text-[#a3c4a8]">Taproot System</span>
                  </div>
                  <div className={`hidden sm:block w-12 md:w-20 h-[1px] transition-colors ${
                    activePart === 'root' || hoveredPart === 'root' ? 'bg-[#d4a359]' : 'bg-[#2b4c3d]'
                  }`} />
                </div>
              </div>
            </div>
          </div>

          {/* Quick Interactive Selection Chips */}
          <div className="flex flex-wrap justify-center items-center gap-2 mt-2 sm:mt-4 max-w-xl px-2">
            {[
              { id: 'inflorescence' as PlantPart, label: '🌸 Inflorescence (Manjarī)' },
              { id: 'leaf' as PlantPart, label: '🍃 Leaf (Patra)' },
              { id: 'stem' as PlantPart, label: '🪵 Stem (Kāṇḍa)' },
              { id: 'root' as PlantPart, label: '🪴 Taproot (Mūla)' }
            ].map((chip) => {
              const isActive = activePart === chip.id;
              return (
                <button style={{ pointerEvents: "auto" }}
                  key={chip.id}
                  onClick={() => setActivePart(isActive ? null : chip.id)}
                  onMouseEnter={() => setHoveredPart(chip.id)}
                  onMouseLeave={() => setHoveredPart(null)}
                  className={`px-3 py-1.5 rounded-full text-[10px] sm:text-xs font-mono transition-all cursor-pointer border ${
                    isActive 
                      ? 'bg-[#d4a359] text-[#080b09] font-bold border-[#d4a359] shadow-[0_0_12px_rgba(212,163,89,0.4)]' 
                      : 'bg-[#0f1712] text-[#8cb89c] border-[#1f3326] hover:bg-[#18281e] hover:text-[#f4f7f5] hover:border-[#3b6e58]'
                  }`}
                >
                  {chip.label}
                </button>
              );
            })}
          </div>
        </div>

      </div>

      {/* Floating Interactive Specimen Inspection Glass Card Modal */}
      <AnimatePresence>
        {currentData && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="fixed inset-x-4 bottom-20 sm:bottom-24 md:bottom-20 max-w-xl mx-auto z-50 bg-[#0d1510]/95 backdrop-blur-md border border-[#d4a359]/60 rounded-2xl p-5 sm:p-6 shadow-[0_20px_50px_rgba(0,0,0,0.85)] text-left"
          >
            {/* Header / Dismiss */}
            <div className="flex items-start justify-between border-b border-[#203426] pb-3 gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono text-[#d4a359] uppercase font-bold tracking-widest px-2 py-0.5 rounded bg-[#263e30] border border-[#d4a359]/40">
                    PART {currentData.index}
                  </span>
                  <span className="text-sm font-serif italic text-[#a3c4a8]">
                    {currentData.sanskrit}
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-serif text-white font-bold mt-1">
                  {currentData.title}
                </h3>
              </div>
              <button style={{ pointerEvents: "auto" }}
                onClick={() => setActivePart(null)}
                className="p-1.5 rounded-full bg-[#16241b] hover:bg-[#253d2e] text-[#a3c4a8] hover:text-white transition-colors border border-[#2b4c3d]"
                aria-label="Close specimen info"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Content Body */}
            <div className="mt-4 space-y-3.5 text-xs sm:text-sm">
              <p className="text-[#c3ceb8] font-sans leading-relaxed">
                {currentData.description}
              </p>

              {/* Key Active Compounds */}
              <div>
                <div className="text-[10px] font-mono text-[#a3c4a8] uppercase tracking-widest font-bold mb-1.5 flex items-center gap-1.5">
                  <Sparkles className="w-3 h-3 text-[#d4a359]" />
                  Active Phytochemicals
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {currentData.activeCompounds.map((compound, idx) => (
                    <span key={idx} className="px-2.5 py-1 rounded bg-[#16281e] border border-[#2b4c3d] text-[11px] font-mono text-[#f4f7f5]">
                      {compound}
                    </span>
                  ))}
                </div>
              </div>

              {/* Traditional Use */}
              <div className="p-3 rounded-lg bg-[#121f17] border border-[#1b2f22]">
                <span className="text-[10px] font-mono text-[#d4a359] uppercase tracking-widest font-bold flex items-center gap-1.5">
                  <Layers className="w-3 h-3" />
                  Ayurvedic Significance
                </span>
                <p className="text-xs font-serif italic text-[#e0e8e2] mt-1 leading-relaxed">
                  {currentData.traditionalUse}
                </p>
              </div>
            </div>

            {/* Footer Navigation */}
            <div className="mt-4 pt-3 border-t border-[#1b2d21] flex items-center justify-between">
              <span className="text-[10px] font-mono text-[#7aa389]">
                Click plant diagram to select other parts
              </span>
              <button style={{ pointerEvents: "auto" }}
                onClick={handleNextPart}
                className="inline-flex items-center gap-1 text-xs font-mono text-[#d4a359] hover:text-white font-bold transition-colors cursor-pointer"
              >
                Inspect Next <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Subtle Animated Scroll Indicator */}
      <div className="relative z-30 flex flex-col items-center justify-center pt-2 pb-1">
        <button style={{ pointerEvents: "auto" }}
          onClick={onScrollNext}
          className="group flex flex-col items-center gap-1.5 sm:gap-2 text-xs font-mono text-[#7aa389] hover:text-white transition-colors justify-center"
          aria-label="Scroll to begin story"
        >
          <span className="tracking-widest uppercase text-[8px] sm:text-[9px]">
            SCROLL TO BEGIN STORY
          </span>
          <div className="h-6 sm:h-8 w-[1px] bg-gradient-to-b from-[#2b4c3d] to-transparent relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1/2 bg-[#6ba380] animate-[shimmer_2s_infinite]" />
            <style>{`
              @keyframes shimmer {
                0% { transform: translateY(-100%); }
                100% { transform: translateY(200%); }
              }
            `}</style>
          </div>
        </button>
      </div>
    </section>
  );
};
