import React from 'react';
import { AYURVEDIC_PROFILE } from '../data/apamargaData';
import { FadeIn } from './FadeIn';

export const AyurvedicLensSection: React.FC = () => {
  return (
    <FadeIn as="section" id="ayurveda" className="py-20 sm:py-28 bg-transparent text-[#e3e8e4] relative border-t border-[#1b2b20]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Header Row */}
        <FadeIn className="mb-14 pb-10 border-b border-[#1b2b20]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <span className="text-xs font-mono text-[#3b6e58] tracking-widest uppercase mb-3 block flex items-center gap-2">
                <span className="w-6 h-px bg-[#3b6e58]"></span> SECTION II · THE AYURVEDIC LENS
              </span>
              <h3 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-normal text-white tracking-tight leading-tight">
                Classical Pharmacodynamics
              </h3>
            </div>
            <p className="max-w-md text-sm sm:text-base text-[#415e4d] font-sans leading-relaxed">
              In classical Ayurvedic treatises (<span className="italic">Charaka Samhita</span>, <span className="italic">Sushruta Samhita</span>), <span className="italic">Apāmārga</span> is classified as a primary <span className="font-semibold text-white">Shiro-virechana</span> (head-evacuating) and <span className="font-semibold text-white">Deepana-Pachana</span> agent.
            </p>
          </div>
        </FadeIn>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Traditional Pharmacodynamic Balance Matrix */}
          <div className="lg:col-span-5 space-y-6">
            <FadeIn delay={150} className="bg-[#122118] text-[#e8eee9] p-6 sm:p-8 rounded-sm shadow-md border border-[#1f382a]">
              <div className="flex items-center justify-between border-b border-[#254232] pb-4 mb-6">
                <div>
                  <span className="text-[10px] font-mono text-[#7ea88f] tracking-widest uppercase block">
                    Dravyaguna Classification
                  </span>
                  <h4 className="text-xl font-serif text-[#f2ede4] mt-0.5">
                    अपामार्ग गुणधर्म
                  </h4>
                </div>
                <span className="text-xs font-mono px-2.5 py-1 bg-[#1e3b2b] text-[#9fc7ae] rounded">
                  Ushna Virya
                </span>
              </div>

              {/* Dravyaguna 4 Pillars */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-[#182c20] p-4 rounded border border-[#234230]">
                  <span className="text-[10px] font-mono text-[#7ea88f] uppercase tracking-wider block mb-1">
                    Rasa (Taste)
                  </span>
                  <p className="font-serif text-lg text-white font-medium">Katu & Tikta</p>
                  <span className="text-[11px] text-[#9bbfa9] block mt-1">Pungent & Bitter</span>
                </div>

                <div className="bg-[#182c20] p-4 rounded border border-[#234230]">
                  <span className="text-[10px] font-mono text-[#7ea88f] uppercase tracking-wider block mb-1">
                    Virya (Potency)
                  </span>
                  <p className="font-serif text-lg text-[#e6af5c] font-medium">Ushna</p>
                  <span className="text-[11px] text-[#9bbfa9] block mt-1">Heating Energy</span>
                </div>

                <div className="bg-[#182c20] p-4 rounded border border-[#234230]">
                  <span className="text-[10px] font-mono text-[#7ea88f] uppercase tracking-wider block mb-1">
                    Vipaka (Post-Digestive)
                  </span>
                  <p className="font-serif text-lg text-white font-medium">Katu</p>
                  <span className="text-[11px] text-[#9bbfa9] block mt-1">Pungent Transformation</span>
                </div>

                <div className="bg-[#182c20] p-4 rounded border border-[#234230]">
                  <span className="text-[10px] font-mono text-[#7ea88f] uppercase tracking-wider block mb-1">
                    Guna (Attributes)
                  </span>
                  <p className="font-serif text-lg text-white font-medium">Laghu, Ruksha</p>
                  <span className="text-[11px] text-[#9bbfa9] block mt-1">Light, Dry, Sharp</span>
                </div>
              </div>

              {/* Dosha Modulation Chart */}
              <div className="pt-4 border-t border-[#254232]">
                <span className="text-[10px] font-mono text-[#7ea88f] uppercase tracking-wider block mb-3">
                  Dosha Action (Karma)
                </span>
                
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono text-[#c5dacd]">Kapha Dosha</span>
                    <span className="text-[#84dfa7] font-mono font-medium">Pacifies (Shāmaka) ↓</span>
                  </div>
                  <div className="w-full bg-[#182c20] h-1.5 rounded-full overflow-hidden">
                    <div className="bg-[#4a8a65] h-full w-[85%]" />
                  </div>

                  <div className="flex items-center justify-between text-xs pt-1">
                    <span className="font-mono text-[#c5dacd]">Vata Dosha</span>
                    <span className="text-[#84dfa7] font-mono font-medium">Pacifies (Shāmaka) ↓</span>
                  </div>
                  <div className="w-full bg-[#182c20] h-1.5 rounded-full overflow-hidden">
                    <div className="bg-[#4a8a65] h-full w-[70%]" />
                  </div>

                  <div className="flex items-center justify-between text-xs pt-1">
                    <span className="font-mono text-[#c5dacd]">Pitta Dosha</span>
                    <span className="text-[#e6af5c] font-mono font-medium">Elevates if high (Vardhaka) ↑</span>
                  </div>
                  <div className="w-full bg-[#182c20] h-1.5 rounded-full overflow-hidden">
                    <div className="bg-[#e6af5c] h-full w-[40%]" />
                  </div>
                </div>
              </div>
            </FadeIn>

            {/* Classical Shloka / Reference Note */}
            <FadeIn delay={250} className="p-5 bg-transparent border border-[#1b2b20] rounded-sm shadow-sm">
              <span className="text-[10px] font-mono text-[#3b6e58] uppercase tracking-widest block mb-2">
                Classical Identification
              </span>
              <p className="font-serif italic text-sm text-[#a3c4a8] leading-relaxed">
                "अपामार्गः सरस्तीक्ष्णो दीपनः कटुकः कटुः । रक्तपित्तकरो रूक्षः कफमेदोऽनिलापहः ॥"
              </p>
              <p className="text-xs text-[#7aa389] font-sans mt-2">
                Described as sharp, digestive, pungent, dry, and effective in mitigating disorders of Kapha, Medas (fat tissue), and Vata.
              </p>
            </FadeIn>
          </div>

          {/* Right Column: Actions & Traditional Preparations */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Systemic Actions (Karma) */}
            <FadeIn delay={200} className="p-6 sm:p-7 bg-transparent border border-[#1b2b20] rounded-sm shadow-sm">
              <h4 className="text-lg font-serif text-white mb-4 pb-3 border-b border-[#1b2b20] flex items-center justify-between">
                <span>Therapeutic Actions (Karma)</span>
                <span className="text-xs font-mono text-[#3b6e58]">9 Documented Modes</span>
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {AYURVEDIC_PROFILE.karma.map((k, i) => {
                  const parts = k.split('(');
                  const title = parts[0]?.trim();
                  const sub = parts[1] ? parts[1].replace(')', '') : '';
                  return (
                    <div key={i} className="p-3 bg-[#0f1712] border border-[#2a3b30] rounded-sm hover:border-[#3b6e58] transition-colors">
                      <span className="font-serif text-sm text-[#e3e8e4] font-medium block">
                        {title}
                      </span>
                      {sub && (
                        <span className="text-[11px] font-mono text-[#5f7a6b] block mt-0.5 leading-tight">
                          {sub}
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            </FadeIn>

            {/* Traditional Formulations & Documented Uses */}
            <FadeIn delay={300} className="p-6 sm:p-7 bg-transparent border border-[#1b2b20] rounded-sm shadow-sm">
              <h4 className="text-lg font-serif text-white mb-5 pb-3 border-b border-[#1b2b20]">
                Primary Classical Formulations & Applications
              </h4>

              <div className="space-y-4">
                {AYURVEDIC_PROFILE.traditionalUses.map((u, i) => (
                  <div key={i} className="p-4 bg-[#131d17] border-l-3 border-[#3b6e58] rounded-r-sm">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2">
                      <h5 className="font-serif font-medium text-base text-[#e3e8e4]">
                        {u.title}
                      </h5>
                      {u.formulation && (
                        <span className="text-[10px] font-mono px-2 py-0.5 bg-[#1a2b20] text-[#6ba380] rounded self-start sm:self-auto">
                          {u.formulation}
                        </span>
                      )}
                    </div>
                    <p className="text-xs sm:text-sm text-[#a3c4a8] font-sans leading-relaxed">
                      {u.description}
                    </p>
                  </div>
                ))}
              </div>
            </FadeIn>

          </div>
        </div>
      </div>
    </FadeIn>
  );
};
