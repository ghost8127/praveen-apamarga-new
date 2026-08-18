import React from 'react';
import { FadeIn } from './FadeIn';

export const EvidenceLimitsSection: React.FC = () => {
  return (
    <FadeIn as="section" id="evidence-limits" className="py-24 sm:py-32 bg-transparent text-[#e3e8e4] relative border-t border-[#1b2b20]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <FadeIn className="mb-16 text-center">
          <h2 className="text-sm font-mono text-[#d4a359] tracking-widest uppercase mb-4">Evidence & Limits</h2>
          <h3 className="text-4xl sm:text-5xl font-serif text-white font-normal leading-tight">
            What We Know.<br/>What We Don't.
          </h3>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-12">
          
          <FadeIn delay={100} className="p-8 sm:p-10 border border-[#1b2b20] bg-transparent flex flex-col">
            <span className="text-[10px] font-mono text-[#6ba380] uppercase tracking-widest block mb-4">
              Category 01
            </span>
            <h4 className="text-xl sm:text-2xl font-serif text-[#e3e8e4] mb-6 border-b border-[#1b2b20] pb-4">
              Traditional Knowledge
            </h4>
            <p className="text-sm text-[#a3c4a8] font-medium leading-relaxed flex-1">
              Extensive classical documentation outlines traditional botanical properties and applications for wound management and metabolic regulation. These remain reports of traditional epistemological frameworks rather than established modern clinical trials.
            </p>
          </FadeIn>

          <FadeIn delay={300} className="p-8 sm:p-10 border border-[#1b2b20] bg-transparent flex flex-col">
            <span className="text-[10px] font-mono text-[#6ba380] uppercase tracking-widest block mb-4">
              Category 02
            </span>
            <h4 className="text-xl sm:text-2xl font-serif text-[#e3e8e4] mb-6 border-b border-[#1b2b20] pb-4">
              Preclinical Research
            </h4>
            <p className="text-sm text-[#a3c4a8] font-medium leading-relaxed flex-1">
              The majority of available modern research consists of in-vitro bioassays and in-vivo animal models. These studies provide foundational biological rationale but cannot be directly extrapolated to human efficacy without further clinical trials.
            </p>
          </FadeIn>

          <FadeIn delay={500} className="p-8 sm:p-10 border border-[#2a3b30] bg-[#111814] flex flex-col">
            <span className="text-[10px] font-mono text-[#d4a359] uppercase tracking-widest block mb-4">
              Category 03
            </span>
            <h4 className="text-xl sm:text-2xl font-serif text-[#e3e8e4] mb-6 border-b border-[#2a3b30] pb-4">
              Remaining Questions
            </h4>
            <p className="text-sm text-[#7aa389] font-medium opacity-90 leading-relaxed flex-1">
              No clinical evidence has been definitively established for many traditional claims. Critical gaps remain in human pharmacokinetic profiles, long-term safety guidelines, and large-scale randomized placebo-controlled trials.
            </p>
          </FadeIn>
        </div>
      </div>
    </FadeIn>
  );
};
