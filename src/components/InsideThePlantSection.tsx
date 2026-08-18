import React from 'react';
import { PHYTOCHEMICALS } from '../data/apamargaData';
import { FadeIn } from './FadeIn';
import { ChemicalStructureSvg } from './BotanicalSvgVisuals';

export const InsideThePlantSection: React.FC = () => {
  return (
    <FadeIn as="section" id="phytochemistry" className="py-20 sm:py-28 bg-transparent text-[#e3e8e4] relative border-t border-[#1b2b20]">
      {/* Ambient Phytochem Glow */}
      <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[10%] left-[5%] w-[30%] h-[30%] rounded-full bg-[#3b6e58] opacity-10 hidden md:block blur-3xl"></div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <FadeIn className="max-w-3xl mb-14">
          <span className="text-xs font-mono text-[#6ba380] tracking-widest uppercase mb-3 block flex items-center gap-2">
            <span className="w-6 h-px bg-[#6ba380]"></span> SECTION IV · PHYTOCHEMICAL ARCHITECTURE
          </span>
          <h3 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-white font-normal leading-tight">
            Bioactive Constituents
          </h3>
          <p className="text-sm sm:text-base text-[#8ca393] font-sans mt-3 leading-relaxed">
            Chromatographic and spectroscopic characterization of major secondary metabolites isolated from <span className="italic text-[#c2dfcb]">Achyranthes aspera</span>.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Chemical Core Structure Visual */}
          <div className="lg:col-span-5">
            <FadeIn delay={150} className="sticky top-28 bg-[#0d1410] border border-[#1b2b20] p-5 rounded-sm">
              <span className="text-[10px] font-mono text-[#d4a359] uppercase tracking-widest block mb-3">
                Molecular Backbone Scaffold
              </span>
              <div className="w-full h-auto overflow-hidden rounded bg-[#070a08] border border-[#142017]">
                <ChemicalStructureSvg type="saponin" className="w-full h-auto" />
              </div>
              <div className="mt-4 pt-3 border-t border-[#1a2b21] flex justify-between items-center text-xs font-mono text-[#7ea88f]">
                <span>Triterpenoid Class</span>
                <span className="text-[#d4a359]">Achyranthoside Core</span>
              </div>
            </FadeIn>
          </div>

          {/* Phytochemical Class Cards */}
          <div className="lg:col-span-7 space-y-4">
            {PHYTOCHEMICALS.map((phyto, idx) => (
              <FadeIn key={idx} delay={idx * 80} className="p-5 bg-[#0f1612] border border-[#1b2b20] rounded-sm hover:border-[#2a4533] transition-colors">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-mono text-[#6ba380] uppercase tracking-widest">
                    Class 0{idx + 1}
                  </span>
                  <span className="text-[10px] font-mono text-[#4e6b59] uppercase">
                    Isolate
                  </span>
                </div>
                <h4 className="text-xl font-serif text-white mb-2">
                  {phyto.class}
                </h4>
                <p className="text-xs sm:text-sm text-[#9bb3a2] leading-relaxed mb-3">
                  {phyto.description}
                </p>
                
                <div className="pt-3 border-t border-[#19271e] text-xs font-sans text-[#7ea88f]">
                  <span className="text-[10px] font-mono uppercase text-[#4e6b59] block mb-0.5">Pharmacological Significance:</span>
                  <p className="text-xs text-[#a3c4a8] leading-relaxed">{phyto.pharmacologicalRelevance}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>

      </div>
    </FadeIn>
  );
};
