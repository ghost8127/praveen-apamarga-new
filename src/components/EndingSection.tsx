import React from 'react';
import { ArrowRight } from 'lucide-react';
import { APAMARGA_BASIC } from '../data/apamargaData';
import { FadeIn } from './FadeIn';

interface EndingSectionProps {
  onJumpToSection: (id: string) => void;
}

export const EndingSection: React.FC<EndingSectionProps> = ({ onJumpToSection }) => {
  return (
    <FadeIn as="section" id="ending" className="py-32 sm:py-48 bg-transparent text-[#e3e8e4] relative border-t border-[#1b2b20] flex flex-col items-center justify-center min-h-[80vh]">
      {/* Ambient Ending Glow */}
      <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[20%] left-[20%] w-[60%] h-[60%] rounded-full bg-[#1b3b28] opacity-10 hidden md:block blur-3xl"></div>
      </div>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-16">
        
        <div className="space-y-4">
          <FadeIn delay={100}><p className="text-xs sm:text-sm font-mono text-[#6ba380] tracking-[0.3em] uppercase">Observed.</p></FadeIn>
          <FadeIn delay={300}><p className="text-xs sm:text-sm font-mono text-[#6ba380] tracking-[0.3em] uppercase">Documented.</p></FadeIn>
          <FadeIn delay={500}><p className="text-xs sm:text-sm font-mono text-[#6ba380] tracking-[0.3em] uppercase">Investigated.</p></FadeIn>
          <FadeIn delay={900}><p className="text-xs sm:text-sm font-mono text-[#d4a359] tracking-[0.3em] uppercase mt-8">Still being understood.</p></FadeIn>
        </div>

        <FadeIn delay={1100}>
          <div className="pt-16 border-t border-[#1b2b20] w-32 mx-auto"></div>
        </FadeIn>

        <FadeIn delay={1200}>
          <h2 className="text-5xl sm:text-7xl font-serif text-white tracking-widest uppercase mb-4">
            APAMARGA
          </h2>
          <h3 className="text-xl sm:text-2xl font-serif italic text-[#7aa389]">
            {APAMARGA_BASIC.botanicalName}
          </h3>
        </FadeIn>

        <FadeIn delay={1600} className="pt-24">
          <p className="text-[10px] font-mono text-[#3b6e58] uppercase tracking-widest">
            Part of the Praveen Archive
          </p>
        </FadeIn>

      </div>
    </FadeIn>
  );
};
