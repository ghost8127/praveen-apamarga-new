import type { ReactNode } from 'react';

export interface MorphologyPart {
  id: string;
  name: string;
  botanicalTitle: string;
  description: string;
  diagnosticFeatures: string[];
  microscopicNotes: string;
  svgType: 'root' | 'stem' | 'leaf' | 'inflorescence' | 'fruit' | 'seed';
}

export interface AyurvedicProfile {
  rasa: string[];
  guna: string[];
  virya: string;
  vipaka: string;
  doshaKarma: string;
  karma: string[];
  partsUsed: string[];
  traditionalUses: Array<{
    title: string;
    description: string;
    formulation?: string;
  }>;
  classicalReferences: Array<{
    text: string;
    verse: string;
    quoteSanskrit?: string;
    translation: string;
  }>;
}

export interface Phytochemical {
  class: string;
  compounds: string[];
  description: string;
  chemicalStructureName: string;
  pharmacologicalRelevance: string;
  svgType: 'saponin' | 'ecdysteroid' | 'alkaloid' | 'fatty_acid' | 'ash';
}

export interface ResearchStudy {
  id: string;
  title: string;
  investigatedActivity: string;
  modelType: 'In-vitro' | 'Preclinical (In-vivo Animal)' | 'Clinical / Human Pilot' | 'Integrative Literature Review & Preclinical Synthesis';
  evidenceLevel: 'Level 1: Classical' | 'Level 2: In-Vitro' | 'Level 3: In-Vivo Rodent' | 'Level 4: Human Pilot' | 'Level 3: In-Vivo & Clinical Rationale';
  plantPartExtract: string;
  finding: string;
  mechanisticNote: string;
  citation: string;
  year: number | string;
  journal: string;
}

export interface VernacularName {
  language: string;
  name: string;
  script?: string;
}

export interface HerbariumModule {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  content: ReactNode;
}
