import React, { useState, useEffect } from 'react';
import { FadeIn } from './FadeIn';
import { motion, AnimatePresence } from 'motion/react';
import { X, FileText, Image as ImageIcon, BookOpen } from 'lucide-react';
import { researchAbstract, researchPaper, researchPoster } from '../data/researchData';

const RESEARCH_DOCS = [
  {
    id: 'abstract',
    fileUrl: '/Apamarga_Abstract.pdf',
    number: '01',
    title: 'ABSTRACT',
    description: 'A concise overview of the study',
    icon: <BookOpen className="w-5 h-5" />,
    content: researchAbstract
  },
  {
    id: 'full-paper',
    fileUrl: '/Apamarga_Full_Paper.pdf',
    number: '02',
    title: 'FULL PAPER',
    description: 'Complete research, methodology, findings and references',
    icon: <FileText className="w-5 h-5" />,
    content: researchPaper
  },
  {
    id: 'poster',
    fileUrl: '/Apamarga_Poster.pdf',
    number: '03',
    title: 'CONFERENCE POSTER',
    description: 'The visual presentation of the research',
    icon: <ImageIcon className="w-5 h-5" />,
    content: researchPoster
  }
];

export const TheResearchSection: React.FC = () => {
  

  return (
    <FadeIn as="section" id="research-access" className="py-24 sm:py-32 bg-transparent text-[#e3e8e4] relative border-t border-[#1b2b20]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <FadeIn className="mb-16">
          <h2 className="text-sm font-mono text-[#6ba380] tracking-widest uppercase mb-4">
            The Research
          </h2>
          <p className="text-xl sm:text-2xl font-serif text-[#a3c4a8] max-w-2xl">
            Explore the complete work behind this botanical study.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {RESEARCH_DOCS.map((doc, idx) => (
            <FadeIn key={doc.id} delay={(idx + 1) * 100} className="flex flex-col border border-[#1b2b20] bg-transparent p-8 sm:p-10 group hover:border-[#2a4535] transition-colors duration-300">
              
              <div className="mb-12">
                <span className="text-[10px] font-mono text-[#4a7c59] mb-6 block tracking-widest">
                  {doc.number}
                </span>
                <div className="flex items-center gap-3 mb-3">
                  <div className="text-[#6ba380]">{doc.icon}</div>
                  <h3 className="text-lg font-serif tracking-widest text-[#e3e8e4] uppercase">
                    {doc.title}
                  </h3>
                </div>
                <p className="text-sm font-sans text-[#7aa389] leading-relaxed">
                  {doc.description}
                </p>
              </div>

              <div className="mt-auto pt-6 border-t border-[#1b2b20]">
                <a 
                  href={doc.fileUrl}
                  download
                  className="inline-flex items-center text-xs font-mono font-bold text-[#d4a359] hover:text-white transition-colors tracking-widest uppercase cursor-pointer"
                >
                  DOWNLOAD {doc.title} <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5 ml-2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" /></svg>
                </a>
              </div>

            </FadeIn>
          ))}
        </div>
      </div>

      
    </FadeIn>
  );
};
