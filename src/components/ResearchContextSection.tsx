import React from 'react';
import { FadeIn } from './FadeIn';

export const ResearchContextSection: React.FC = () => {
  return (
    <FadeIn as="section" className="py-24 sm:py-32 bg-transparent text-[#e3e8e4] relative border-t border-[#1b2b20] flex flex-col items-center justify-center text-center">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        <FadeIn className="space-y-4">
          <h4 className="text-xl sm:text-2xl font-serif text-[#a3c4a8] tracking-wider uppercase">Tradition</h4>
          <p className="text-sm font-sans text-[#7aa389] max-w-md mx-auto">
            Documented in Ayurvedic literature and traditional use.
          </p>
        </FadeIn>

        <FadeIn delay={200} className="flex justify-center">
          <div className="w-px h-16 bg-gradient-to-b from-[#3b6e58] to-transparent opacity-50"></div>
        </FadeIn>

        <FadeIn delay={400} className="space-y-4">
          <h4 className="text-xl sm:text-2xl font-serif text-[#d4a359] tracking-wider uppercase">Observation</h4>
          <p className="text-sm font-sans text-[#7aa389] max-w-md mx-auto">
            A widely encountered medicinal plant with a long history of traditional use.
          </p>
        </FadeIn>

        <FadeIn delay={600} className="flex justify-center">
          <div className="w-px h-16 bg-gradient-to-b from-[#3b6e58] to-transparent opacity-50"></div>
        </FadeIn>

        <FadeIn delay={800} className="space-y-4">
          <h4 className="text-xl sm:text-2xl font-serif text-white tracking-wider uppercase">Investigation</h4>
          <p className="text-sm font-sans text-[#a3c4a8] max-w-md mx-auto leading-relaxed">
            Modern research continues to investigate its botanical and pharmacological characteristics.
          </p>
        </FadeIn>

      </div>
    </FadeIn>
  );
};
