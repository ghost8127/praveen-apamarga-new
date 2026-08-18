import React, { useState } from 'react';
import { APAMARGA_BASIC, VERNACULAR_NAMES } from '../data/apamargaData';
import { FadeIn } from './FadeIn';

export const ThePlantSection: React.FC = () => {
  const [selectedLang, setSelectedLang] = useState<string>('Sanskrit');

  return (
    <FadeIn as="section" id="the-plant" className="py-20 sm:py-28 bg-transparent text-[#e3e8e4] relative overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Text Content */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <FadeIn>
              <span className="text-xs font-mono text-[#d4a359] tracking-widest uppercase mb-3 block flex items-center gap-2">
                <span className="w-6 h-px bg-[#d4a359]"></span> SECTION I · BOTANICAL MONOGRAPH
              </span>
              <h3 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-white font-normal leading-tight mb-6">
                The Prickly <br/>Chaff Flower
              </h3>
              <div className="prose prose-invert prose-p:text-[#a3c4a8] prose-p:leading-relaxed prose-p:font-sans text-sm sm:text-base border-l border-[#1b2b20] pl-5 space-y-4">
                <p>
                  <i className="text-white">Achyranthes aspera</i> is an erect, stiff perennial herb with a rich legacy across Indian traditional medicine and modern pharmacology. It is universally distinguished by its inverted, retrose spiky inflorescence.
                </p>
                <p>
                  Distributed abundantly along dry roadsides, tropical waste grounds, and arid pastures, its high adaptability has made it a central specimen in regional folklore and classical research.
                </p>
              </div>

              {/* Vernacular Names Interactive Selector */}
              <div className="mt-8 pt-6 border-t border-[#1a2b1f]">
                <span className="text-[10px] font-mono text-[#6ba380] uppercase tracking-widest block mb-3">
                  Vernacular Regional Dialects
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {VERNACULAR_NAMES.map((item) => (
                    <button
                      key={item.language}
                      onClick={() => setSelectedLang(item.language)}
                      className={`px-2.5 py-1 text-xs font-mono rounded transition-colors ${
                        selectedLang === item.language
                          ? 'bg-[#3b6e58] text-white font-bold'
                          : 'bg-[#121c15] text-[#8ca896] hover:bg-[#1c2c22] border border-[#1b2b20]'
                      }`}
                    >
                      {item.language}
                    </button>
                  ))}
                </div>
                {(() => {
                  const current = VERNACULAR_NAMES.find(v => v.language === selectedLang) || VERNACULAR_NAMES[0];
                  return (
                    <div className="mt-4 p-3 bg-[#0d1711] border border-[#1b2b20] rounded flex items-center justify-between">
                      <div>
                        <span className="text-[10px] font-mono text-[#5b7a66] uppercase">{current.language} Vernacular:</span>
                        <p className="font-serif text-base text-white">{current.name}</p>
                      </div>
                      {current.script && (
                        <span className="text-xl font-serif text-[#d4a359] px-3 py-1 bg-[#14221a] rounded">
                          {current.script}
                        </span>
                      )}
                    </div>
                  );
                })()}
              </div>
            </FadeIn>
          </div>

          {/* Right Column: Taxonomy & Botanical Identity Grid */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Taxonomic Passport Card */}
            <FadeIn delay={200} className="p-6 bg-[#0f1712] border border-[#1b2b20] rounded-sm shadow-md">
              <div className="flex items-center justify-between border-b border-[#1b2b20] pb-4 mb-6">
                <div>
                  <span className="text-[10px] font-mono text-[#6ba380] uppercase tracking-widest block">
                    Taxonomic Hierarchy
                  </span>
                  <h4 className="text-xl font-serif text-white italic">
                    {APAMARGA_BASIC.botanicalName}
                  </h4>
                </div>
                <span className="text-xs font-mono px-2.5 py-1 bg-[#18281e] text-[#d4a359] border border-[#2a4533] rounded">
                  L. Spec. Pl. (1753)
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {[
                  { label: "Family", value: APAMARGA_BASIC.family },
                  { label: "Sanskrit Epithet", value: APAMARGA_BASIC.sanskritName },
                  { label: "Common English", value: APAMARGA_BASIC.commonEnglish },
                  { label: "Habit & Growth", value: APAMARGA_BASIC.habit, full: true },
                  { label: "Geographical Distribution", value: APAMARGA_BASIC.habitat, full: true },
                  { label: "Parts Employed", value: "Root (Mula), Seed (Bija), Leaves (Patra), Whole Herb (Panchanga)", full: true },
                  { label: "Classical Synonyms", value: APAMARGA_BASIC.synonyms.join(' · '), full: true }
                ].map((item, i) => (
                  <div key={i} className={`p-4 bg-[#090e0b] border border-[#17241c] rounded-sm ${item.full ? 'sm:col-span-2' : ''}`}>
                    <dt className="text-[10px] font-mono text-[#5f7d6a] uppercase tracking-wider mb-1">{item.label}</dt>
                    <dd className="text-sm sm:text-base font-serif text-[#d2ded5] leading-snug">{item.value}</dd>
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
