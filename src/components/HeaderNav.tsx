import React, { useState, useEffect } from 'react';

interface HeaderNavProps {
  onJumpToSection: (id: string) => void;
}

export const HeaderNav: React.FC<HeaderNavProps> = ({
  onJumpToSection,
}) => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('01 / OPENING');

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = totalHeight > 0 ? (window.scrollY / totalHeight) * 100 : 0;
      setScrollProgress(progress);

      // Section detection
      const sections = [
        { id: 'hero', name: '01 / OPENING' },
        { id: 'the-plant', name: '02 / THE PLANT' },
        { id: 'morphology', name: '03 / MORPHOLOGY' },
        { id: 'ayurveda', name: '04 / AYURVEDA' },
        { id: 'phytochemistry', name: '05 / PHYTOCHEM' },
        { id: 'research-shows', name: '06 / RESEARCH' },
        { id: 'evidence-limits', name: '07 / LIMITS' },
        { id: 'ending', name: '08 / ENDING' },
      ];

      for (const sec of sections) {
        const el = document.getElementById(sec.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.45 && rect.bottom >= 0) {
            setActiveSection(sec.name);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'THE PLANT', target: 'the-plant' },
    { label: 'MORPHOLOGY', target: 'morphology' },
    { label: 'AYURVEDA', target: 'ayurveda' },
    { label: 'RESEARCH', target: 'research-shows' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-40 transition-all duration-300 bg-[#080b09]/90 backdrop-blur-md border-b border-[#18261e]/70">
      {/* Progress Bar Top Line */}
      <div 
        className="absolute top-0 left-0 h-[2px] bg-[#d4a359] transition-all duration-150 z-50 origin-left"
        style={{ width: `${scrollProgress}%` }}
      />

      <div className="max-w-7xl mx-auto px-4 md:px-8 h-16 flex items-center justify-between text-xs font-mono tracking-wider text-[#9ab3a3]">
        {/* Left Brand Identity - Minimalist Wordmark */}
        <button 
          onClick={() => onJumpToSection('hero')}
          className="group text-left min-h-[44px] flex flex-col justify-center focus:outline-none transition-all duration-300 py-1"
          aria-label="Praveen's Archive Home"
        >
          <span className="text-[9px] sm:text-[10px] font-mono font-semibold tracking-[0.32em] text-[#d4a359] uppercase group-hover:text-white transition-colors duration-300 block leading-none mb-0.5">
            Praveen's
          </span>
          <span className="font-serif text-sm sm:text-lg font-bold tracking-[0.25em] text-white uppercase group-hover:text-[#d4a359] transition-colors duration-300 leading-none block">
            ARCHIVE
          </span>
        </button>

        {/* Middle Section Indicator (Visible on Tablet/Desktop) */}
        <div className="hidden lg:flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#111c15] border border-[#233a2d] text-white shadow-inner">
          <span className="w-1.5 h-1.5 rounded-full bg-[#d4a359] animate-pulse" />
          <span className="text-[11px] font-mono text-[#a3c4a8] tracking-wider uppercase">{activeSection}</span>
        </div>

        {/* Right Navigation & Document Actions (Desktop) */}
        <div className="hidden md:flex items-center gap-2.5 lg:gap-3.5">
          {navLinks.map((link) => (
            <button
              key={link.target}
              onClick={() => onJumpToSection(link.target)}
              className="text-[#9ab3a3] hover:text-white hover:bg-[#14231b] transition-all uppercase tracking-widest text-[10px] lg:text-[11px] font-medium py-1.5 px-2.5 rounded-md border border-transparent hover:border-[#253e30]"
            >
              {link.label}
            </button>
          ))}
        </div>

        {/* Mobile Right Bar Actions */}
        <div className="flex md:hidden items-center gap-2">
        </div>
      </div>
    </header>
  );
};

