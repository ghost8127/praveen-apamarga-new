import { MorphologyPart, AyurvedicProfile, Phytochemical, ResearchStudy, VernacularName } from '../types';

export const APAMARGA_BASIC = {
  botanicalName: 'Achyranthes aspera L.',
  family: 'Amaranthaceae',
  sanskritName: 'अपामार्ग (Apāmārga)',
  synonyms: ['Aghata', 'Shikhari', 'Dhamargava', 'Pratyakpushpi', 'Kinnari', 'Vasira'],
  commonEnglish: 'Prickly Chaff Flower / Chaff Flower',
  habit: 'Perennial erect or sub-erect stiff herb (0.3m to 1.5m)',
  habitat: 'Abundant weed along roadsides, waste grounds, and dry open pastures throughout tropical and sub-tropical India, Asia, Africa, and Australia.',
  floweringSeason: 'May to December (varies by region)',
};

export const VERNACULAR_NAMES: VernacularName[] = [
  { language: 'Sanskrit', name: 'Apamarga', script: 'अपामार्ग' },
  { language: 'Hindi', name: 'Latjira / Chirchita', script: 'लटजीरा / चिड़चिड़ा' },
  { language: 'Tamil', name: 'Nayuruvi', script: 'நாயுருவி' },
  { language: 'Telugu', name: 'Uttareeni', script: 'ఉత్తరేణి' },
  { language: 'Bengali', name: 'Apang', script: 'অপাং' },
  { language: 'Malayalam', name: 'Kadaladi', script: 'കടലാടി' },
  { language: 'Kannada', name: 'Uttaranee', script: 'ಉತ್ತರಣಿ' },
  { language: 'Marathi', name: 'Aghada', script: 'आघाडा' },
  { language: 'Gujarati', name: 'Aghedo', script: 'અઘેડો' },
  { language: 'Odia', name: 'Apamarga / Apamaranga', script: 'ଅପାମାର୍ଗ' },
  { language: 'English', name: 'Prickly Chaff Flower' },
];

export const MORPHOLOGY_PARTS: MorphologyPart[] = [
  {
    id: 'root',
    name: 'Root',
    botanicalTitle: 'Taproot System',
    description: 'Cylindrical, 0.5–2 cm thick, yellowish-brown externally with a characteristic yellowish-white internal wood. Distinct longitudinal striations and few lateral rootlets.',
    diagnosticFeatures: [
      'Cylindrical taproot with slight twisting',
      'Short fibrous fracture in wood',
      'Slight aromatic odor, bitter mucilaginous taste'
    ],
    microscopicNotes: 'Source verification required.',
    svgType: 'root'
  },
  {
    id: 'stem',
    name: 'Stem',
    botanicalTitle: 'Quadrangular Herbaceous Stem',
    description: 'Erect, branched, 30 to 120 cm high, stiff, distinctly 4-angled (quadrangular), swollen at nodes, densely covered with appressed silky white hairs.',
    diagnosticFeatures: [
      'Distinct 4-angled geometry with ribbed angles',
      'Tomentose to puberulous silky hairs',
      'Hollow core in mature stems with reddish-green tinge'
    ],
    microscopicNotes: 'Source verification required.',
    svgType: 'stem'
  },
  {
    id: 'leaf',
    name: 'Leaf',
    botanicalTitle: 'Opposite Simple Foliage',
    description: 'Simple, opposite decussate, obovate to broadly elliptic or suborbicular (2–10 cm long), short-petioled, acute or rounded tip, puberulous on both surfaces.',
    diagnosticFeatures: [
      'Wavy or entire margin with silky appressed hairs',
      'Reticulate venation prominent on abaxial side',
      'Dark dull green adaxially, paler silvery abaxially'
    ],
    microscopicNotes: 'Source verification required.',
    svgType: 'leaf'
  },
  {
    id: 'inflorescence',
    name: 'Inflorescence',
    botanicalTitle: 'Elongated Reflexed Spike',
    description: 'Terminal and axillary spikes reaching 10–50 cm long. Flowers greenish-white, bisexual, turned sharply backward (reflexed) against the pubescent main axis after anthesis.',
    diagnosticFeatures: [
      'Flowers pointing downwards (Pratyakpushpi feature)',
      'Sharp spine-tipped bracteoles (0.3–0.5 cm long)',
      'Clings tenaciously to clothing and animal fur via retrose spines'
    ],
    microscopicNotes: 'Source verification required.',
    svgType: 'inflorescence'
  },
  {
    id: 'fruit',
    name: 'Fruit',
    botanicalTitle: 'Indehiscent Utricle',
    description: 'Oblong or ovoid single-seeded utricle, enclosed completely within the hardened, spine-tipped persistent perianth bracts.',
    diagnosticFeatures: [
      'Membranous utricle wall easily separable from seed',
      'Enclosed in sharp spiky persistent bracts',
      'Easily detached from main peduncle when ripe'
    ],
    microscopicNotes: 'Source verification required.',
    svgType: 'fruit'
  },
  {
    id: 'seed',
    name: 'Seed',
    botanicalTitle: 'Sub-Cylindrical Grain',
    description: 'Sub-cylindrical, truncated at ends, reddish-brown to dark chestnut brown, smooth and shiny, 2–3 mm long, rich in starch and saponins.',
    diagnosticFeatures: [
      'Shiny reddish-brown testa',
      'Concave center with prominent embryo curve',
      'High protein, starch, and mineral ash content'
    ],
    microscopicNotes: 'Source verification required.',
    svgType: 'seed'
  }
];

export const AYURVEDIC_PROFILE: AyurvedicProfile = {
  rasa: ['Katu (Pungent)', 'Tikta (Bitter)'],
  guna: ['Laghu (Light)', 'Ruksha (Dry)', 'Tikshna (Sharp / Penetrating)'],
  virya: 'Ushna (Heating)',
  vipaka: 'Katu (Pungent post-digestive outcome)',
  doshaKarma: 'Kapha-Vata Shamaka (Pacifies Kapha and Vata), Pitta Vardhaka (Increases Pitta in excessive dose)',
  karma: [
    'Shiro-virechana (Head-cleansing errhine)',
    'Deepana (Digestive stimulant)',
    'Pachana (Carminative / Amadhatu digestor)',
    'Chhedana (Scraping accumulated doshas/fat)',
    'Kaphaghna (Anti-phlegmatic)',
    'Sothahara (Anti-inflammatory / Oedema reducer)',
    'Vranasodhana (Wound cleanser)',
    'Krimighna (Anthelmintic)',
    'Ashmarighna (Lithotriptic / Urinary stone breaker)'
  ],
  partsUsed: ['Whole Plant (Panchanga)', 'Root (Mula)', 'Seed (Bija)', 'Leaf (Patra)', 'Kshaara (Alkaline Ash)'],
  traditionalUses: [
    {
      title: 'Apamarga Kshaara (Alkaline Ash Preparation)',
      description: 'The calcined ash of the dried plant, rich in potassium carbonate and alkali salts. Used internally for urinary calculi (Ashmari), abdominal swelling (Gulma), and externally as a caustic for fistula-in-ano (Bhagandara) and non-healing ulcers.',
      formulation: 'Apamarga Kshaara Taila, Kshaarasutra'
    },
    {
      title: 'Shiro-Virechana (Errhine / Nasal Therapy)',
      description: 'Powdered seeds or fruit spikes inhaled or instilled to cleanse accumulated Kapha from cranial sinuses, treating chronic headache, rhinitis, and drowsiness.',
      formulation: 'Apamarga Bija Churna'
    },
    {
      title: 'Tanduliyaka / Hunger Suppression (Bhasmaka Roga)',
      description: 'Seeds cooked into a porridge with milk or water to control abnormal morbid hunger (hyper-orexia or Bhasmaka) due to its heavy, sustained satiety profile.',
      formulation: 'Apamarga Bija Payasa'
    },
    {
      title: 'Root Paste for Dental & Snakebite Care',
      description: 'Fresh root crushed into twig brushes for firming gums and relieving toothache; root paste applied topically for scorpion stings and insect bites.',
      formulation: 'Fresh Mula Swarasa / Kalka'
    }
  ],
  classicalReferences: [
    {
      text: 'Ayurvedic Classical Literature',
      verse: 'Source verification required',
      translation: 'Source verification required for exact classical translations and verse numbers.'
    }
  ]
};

export const PHYTOCHEMICALS: Phytochemical[] = [
  {
    class: 'Oleanolic Acid Saponins',
    compounds: ['Source verification required for exact compounds'],
    description: 'Pentacyclic triterpenoid saponins where oleanolic acid serves as the aglycone core.',
    chemicalStructureName: 'Source verification required',
    pharmacologicalRelevance: 'Reported association with anti-inflammatory, spermicidal, nephroprotective, and hypolipidemic actions.',
    svgType: 'saponin'
  },
  {
    class: 'Phytoecdysteroids',
    compounds: ['Source verification required for exact compounds'],
    description: 'Naturally occurring steroidal hormones of plant origin.',
    chemicalStructureName: 'Source verification required',
    pharmacologicalRelevance: 'Investigated for adaptogenic, anabolic, and tissue regenerative activities without mammalian androgenic effects.',
    svgType: 'ecdysteroid'
  },
  {
    class: 'Alkaloids & Betaines',
    compounds: ['Source verification required for exact compounds'],
    description: 'Water-soluble quaternary ammonium compounds and betaine derivatives.',
    chemicalStructureName: 'Source verification required',
    pharmacologicalRelevance: 'Investigated activity regarding transient hypotension, smooth muscle relaxation, reflex respiratory stimulation, and mild sedation in experimental models.',
    svgType: 'alkaloid'
  },
  {
    class: 'Aliphatic Ester & Long-Chain Compounds',
    compounds: ['Source verification required for exact compounds'],
    description: 'Long-chain fatty alcohols and epicuticular hydrocarbon waxes.',
    chemicalStructureName: 'Source verification required',
    pharmacologicalRelevance: 'Reported association with antioxidant activity, membrane stabilization, and skin barrier repair mechanisms.',
    svgType: 'fatty_acid'
  },
  {
    class: 'Potassium-Rich Water Soluble Inorganic Minerals (Kshaara)',
    compounds: ['Source verification required for exact compounds'],
    description: 'Inorganic alkaline minerals recovered through calcination and aqueous leaching.',
    chemicalStructureName: 'Source verification required',
    pharmacologicalRelevance: 'Associated with alkalizing, lithotriptic (stone dissolving), mucolytic, and proteolytic caustic properties.',
    svgType: 'ash'
  }
];

export const RESEARCH_STUDIES: ResearchStudy[] = [
  {
    id: 'study-01',
    title: 'Study details pending source verification',
    investigatedActivity: 'Wound Healing, Metabolic Regulation, Antimicrobial Activity',
    modelType: 'Integrative Literature Review & Preclinical Synthesis',
    evidenceLevel: 'Level 3: In-Vivo & Clinical Rationale',
    plantPartExtract: 'Source verification required',
    finding: 'Wound healing, metabolic regulation, and antimicrobial activity have been investigated. Study-specific numerical data pending source verification.',
    mechanisticNote: 'Mechanistic pathways require source verification.',
    citation: 'Source verification required',
    year: 'Source verification required',
    journal: 'Source verification required'
  },
  {
    id: 'study-02',
    title: 'Study details pending source verification',
    investigatedActivity: 'Inhibition of Renal Stone Formation',
    modelType: 'Preclinical (In-vivo Animal)',
    evidenceLevel: 'Level 3: In-Vivo Rodent',
    plantPartExtract: 'Source verification required',
    finding: 'Reported reduced renal deposition of calcium oxalate crystals in urolithic models. Study-specific values pending source verification.',
    mechanisticNote: 'Investigated for inhibition of crystal nucleation and growth.',
    citation: 'Source verification required',
    year: 'Source verification required',
    journal: 'Source verification required'
  },
  {
    id: 'study-03',
    title: 'Study details pending source verification',
    investigatedActivity: 'Inhibition of Acute & Chronic Paw Edema',
    modelType: 'Preclinical (In-vivo Animal)',
    evidenceLevel: 'Level 3: In-Vivo Rodent',
    plantPartExtract: 'Source verification required',
    finding: 'Reported reduction of carrageenan-induced paw edema in animal models. Specific numerical values pending source verification.',
    mechanisticNote: 'Investigated for suppression of pro-inflammatory cytokines.',
    citation: 'Source verification required',
    year: 'Source verification required',
    journal: 'Source verification required'
  },
  {
    id: 'study-04',
    title: 'Study details pending source verification',
    investigatedActivity: 'Serum Lipid Profile Modulation',
    modelType: 'Preclinical (In-vivo Animal)',
    evidenceLevel: 'Level 3: In-Vivo Rodent',
    plantPartExtract: 'Source verification required',
    finding: 'Reported to lower total serum cholesterol and triglycerides in hyperlipidemic models. Specific values pending source verification.',
    mechanisticNote: 'Investigated for decreased intestinal absorption of dietary lipids.',
    citation: 'Source verification required',
    year: 'Source verification required',
    journal: 'Source verification required'
  },
  {
    id: 'study-05',
    title: 'Study details pending source verification',
    investigatedActivity: 'Inhibition of Pathogenic Bacteria',
    modelType: 'In-vitro',
    evidenceLevel: 'Level 2: In-Vitro',
    plantPartExtract: 'Source verification required',
    finding: 'Reported inhibition against certain pathogens. Specific MIC values and exact species pending source verification.',
    mechanisticNote: 'Investigated for disruption of bacterial cell membrane integrity.',
    citation: 'Source verification required',
    year: 'Source verification required',
    journal: 'Source verification required'
  },
  {
    id: 'study-06',
    title: 'Study details pending source verification',
    investigatedActivity: 'Sperm Immobilization in Vitro',
    modelType: 'In-vitro',
    evidenceLevel: 'Level 2: In-Vitro',
    plantPartExtract: 'Source verification required',
    finding: 'Reported immobilization of human spermatozoa in vitro; specific concentration and timing data pending source verification.',
    mechanisticNote: 'Investigated for induction of membrane lipid peroxidation.',
    citation: 'Source verification required',
    year: 'Source verification required',
    journal: 'Source verification required'
  },
  {
    id: 'study-07',
    title: 'Study details pending source verification',
    investigatedActivity: 'Wound Healing Acceleration',
    modelType: 'Preclinical (In-vivo Animal)',
    evidenceLevel: 'Level 3: In-Vivo Rodent',
    plantPartExtract: 'Source verification required',
    finding: 'Reported increased tensile strength of incision wounds in animal models. Study-specific numerical data pending source verification.',
    mechanisticNote: 'Investigated for promotion of tissue repair mechanisms.',
    citation: 'Source verification required',
    year: 'Source verification required',
    journal: 'Source verification required'
  },
  {
    id: 'study-08',
    title: 'Study details pending source verification',
    investigatedActivity: 'Kshaarasutra Therapy',
    modelType: 'Clinical / Human Pilot',
    evidenceLevel: 'Level 4: Human Pilot',
    plantPartExtract: 'Source verification required',
    finding: 'Reported healing in anal fistula cases. Study-specific numerical data pending source verification.',
    mechanisticNote: 'Associated with mechanical cutting and chemical debridement.',
    citation: 'Source verification required',
    year: 'Source verification required',
    journal: 'Source verification required'
  }
];

export const RESEARCH_OBJECTIVES = [
  {
    number: '01',
    title: 'TRADITIONAL RECONCILIATION',
    description: 'Bridge 2,500+ years of classical Ayurvedic observations (Charaka, Sushruta, Bhavaprakasha) with contemporary ethnopharmacological taxonomies.'
  },
  {
    number: '02',
    title: 'PHYTOCHEMICAL MAPPING',
    description: 'Characterize the exact pentacyclic triterpenoid saponins (Achyranthosides A–H), phytoecdysteroids, and alkaloid constituents.'
  },
  {
    number: '03',
    title: 'MECHANISTIC VALIDATION',
    description: 'Analyze bioassays evaluating renal stone dissolution, COX-2 inflammatory inhibition, lipid modulation, and antimicrobial action.'
  },
  {
    number: '04',
    title: 'EVIDENCE HIERARCHY EVALUATION',
    description: 'Distinguish rigorous preclinical in-vivo animal findings and human pilot data from unverified folklore claims.'
  },
  {
    number: '05',
    title: 'TRANSLATIONAL RESEARCH GAP IDENTIFICATION',
    description: 'Highlight critical future directions in human pharmacokinetic studies, standardized extract dosages, and toxicological profiling.'
  }
];
