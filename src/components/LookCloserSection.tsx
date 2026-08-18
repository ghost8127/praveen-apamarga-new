import React from 'react';
import { MORPHOLOGY_PARTS } from '../data/apamargaData';
import { FadeIn } from './FadeIn';
import { MorphologySvg } from './BotanicalSvgVisuals';

export const LookCloserSection: React.FC = () => {
  return (
    <FadeIn as="section" id="morphology" className="py-20 sm:py-28 bg-transparent text-[#e3e8e4] relative border-t border-[#1b2b20]">
      {/* Ambient SVG Glow */}
      <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[40%] right-[10%] w-[40%] h-[40%] rounded-full bg-[#1b3b28] opacity-20 hidden md:block blur-3xl"></div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <FadeIn className="mb-16 max-w-3xl">
          <span className="text-xs font-mono text-[#6ba380] tracking-widest uppercase mb-3 block flex items-center gap-2">
            <span className="w-6 h-px bg-[#6ba380]"></span> SECTION III · MORPHOLOGICAL ATLAS
          </span>
          <h3 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-white font-normal leading-tight">
            Diagnostic Organography
          </h3>
          <p className="text-sm sm:text-base text-[#8ca393] font-sans mt-4 leading-relaxed">
            Detailed microscopic and organoleptic characteristics of the vegetative and reproductive structures of <span className="italic text-[#c2dfcb]">Achyranthes aspera</span>.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {MORPHOLOGY_PARTS.map((part, index) => (
            <FadeIn key={part.id} delay={index * 80} className="bg-[#111713] border border-[#1b2b20] rounded-sm p-5 flex flex-col hover:border-[#385942] transition-colors">
              {/* Botanical Diagram */}
              <div className="w-full h-48 mb-5 rounded bg-transparent border border-[#17241b] overflow-hidden flex items-center justify-center p-2">
                <MorphologySvg type={part.svgType || part.id} className="w-full h-full object-contain" />
              </div>

              <div className="mb-3">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[10px] font-mono text-[#d4a359] uppercase tracking-widest">
                    0{index + 1} · {part.name}
                  </span>
                  <span className="text-[10px] font-mono text-[#52705e] uppercase">
                    Specimen
                  </span>
                </div>
                <h4 className="text-xl font-serif text-white">
                  {part.botanicalTitle}
                </h4>
              </div>
              
              <p className="text-xs text-[#9bb3a2] leading-relaxed mb-4">
                {part.description}
              </p>
              
              <div className="mt-auto pt-4 border-t border-[#1b2b20]">
                <span className="text-[10px] font-mono text-[#5f856e] uppercase tracking-wider block mb-2">
                  Diagnostic Traits:
                </span>
                <ul className="space-y-1.5">
                  {part.diagnosticFeatures.map((feature, i) => (
                    <li key={i} className="text-[11px] font-mono text-[#7ea88f] flex items-start gap-2">
                      <span className="text-[#d4a359] mt-0.5">•</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>
          ))}
        </div>

      </div>
    </FadeIn>
  );
};
