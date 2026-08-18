import React from 'react';
import { HeaderNav } from './components/HeaderNav';
import { HeroSection } from './components/HeroSection';
import { ThePlantSection } from './components/ThePlantSection';
import { LookCloserSection } from './components/LookCloserSection';
import { AyurvedicLensSection } from './components/AyurvedicLensSection';
import { InsideThePlantSection } from './components/InsideThePlantSection';
import { ResearchContextSection } from './components/ResearchContextSection';
import { TheResearchSection } from './components/TheResearchSection';
import { EvidenceLimitsSection } from './components/EvidenceLimitsSection';
import { EndingSection } from './components/EndingSection';

export default function App() {
  const handleJumpToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-transparent text-white font-sans antialiased selection:bg-[#3b6e58] selection:text-white  w-full relative">
      {/* Floating Minimal Navigation */}
      <HeaderNav 
        onJumpToSection={handleJumpToSection}
      />

      {/* Main Sequential Storytelling Experience */}
      <main className="w-full ">
        <HeroSection onScrollNext={() => handleJumpToSection('the-plant')} />
        <ThePlantSection />
        <LookCloserSection />
        <AyurvedicLensSection />
        <InsideThePlantSection />
        <ResearchContextSection />
        <TheResearchSection />
        <EvidenceLimitsSection />
        <EndingSection onJumpToSection={handleJumpToSection} />
      </main>
    </div>
  );
}

