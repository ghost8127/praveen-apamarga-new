const PDFDocument = require('pdfkit');
const fs = require('fs');

if (!fs.existsSync('public')) {
    fs.mkdirSync('public');
}

const abstractText = `Scientific validation of Achyranthes aspera (Apamarga) in wound healing and metabolic regulation
AN INTEGRATIVE LITERATURE REVIEW

Praveen Kumar
SAS Ayurvedic Medical College, Varanasi, Uttar Pradesh, India

ABSTRACT
Achyranthes aspera Linn. (Apamarga) is an important medicinal plant described in Ayurvedic literature. It is documented across the Brihattrayi for applications including Kshara (alkaline preparation), Shirovirechana (nasal purgation), and Dantadhavana (dental hygiene). This integrative literature review helps correlate classical Ayurvedic concepts with contemporary pharmacological findings, specifically regarding Vrana-ropana (tissue regeneration) and Lekhana (metabolic regulation). Pharmacological analyses show that methanol extracts exhibit significant wound-healing activity (p < 0.05) in vivo, supported by the upregulation of hydroxyproline and hexosamine contents. Concurrently, seed extracts demonstrate hypolipidemic activity, supporting the Lekhana action. Furthermore, antimicrobial efficacy against Staphylococcus aureus (MIC: 62.5 µg/mL) supports its utilization in Ayurvedic parasurgical Kshara sutra applications. The available evidence provides a supportive scientific rationale for these traditional uses while highlighting gaps for future clinical validation.

Keywords: Apamarga, Achyranthes aspera, Vrana Ropana, Lekhana Karma, Kshara, Wound Healing, Pharmacology`;

const fullPaperText = `Scientific validation of Achyranthes aspera (Apamarga) in wound healing and metabolic regulation
AN INTEGRATIVE LITERATURE REVIEW

1. INTRODUCTION
Achyranthes aspera Linn., commonly known as Apamarga, is an erect, annual herb ubiquitous across the Indian subcontinent. It is widely described in the Brihattrayi (Charaka Samhita, Sushruta Samhita, and Ashtanga Hridayam) for its therapeutic properties. The plant is utilized in various forms, primarily for managing dermatological conditions, wound healing, and metabolic disorders.

2. AIMS & OBJECTIVES
• Tissue regeneration (Vrana-ropana) and wound management.
• Metabolic regulation (Lekhana Karma) and its correlation with modern lipid-lowering data.
• Bridging classical text-based assertions, particularly regarding Kshara, with contemporary pharmacological observations.
• Evaluation of antimicrobial (Krimighna) and anti-inflammatory (Shothahara) activities of Apamarga.

3. MATERIALS & METHODS
A narrative literature review was conducted. Classical references were compiled from the Charaka Samhita, Sushruta Samhita, and Ashtanga Hridayam. For contemporary validation, peer-reviewed literature published between 2000 and 2025 was searched across PubMed, Google Scholar, and the DHARA database. Data regarding in vivo excision wound models, experimental hyperlipidemia, and antimicrobial assays were extracted and analyzed.

4. BOTANICAL PROFILE
• Botanical Name: Achyranthes aspera Linn.
• Family: Amaranthaceae
• Sanskrit Names: Apamarga, Kharamanjari (rough floral spikes), Shikhari, Adhahshalya.
• Habitat: Ubiquitous weed across tropical and subtropical regions of India.
• Useful Parts: Panchanga (whole plant), Mula (root), Patra (leaves), Bija (seeds).

5. CLASSICAL AYURVEDIC PERSPECTIVE
According to Dravyaguna Vigyana (Ayurvedic pharmacology), the action of a drug is dictated by its energetic principles. Apamarga is characterized by Katu (pungent) and Tikta (bitter) Rasa, Laghu (light), Ruksha (dry), and Tikshna (piercing) Gunas. It possesses Ushna (hot) Virya and Katu Vipaka. These properties make it a potent Kapha-Vata Shamaka.
Classically categorized under the Kusthaghna gana (dermatological therapeutics) and Krimighna gana (antimicrobial agents), Apamarga plays a crucial role in the management of non-healing wounds (Dushta Vrana). Its formulation into Kshara (alkaline ash) is widely used in Ayurvedic parasurgical procedures such as Kshara sutra.

6. MODERN PHARMACOLOGICAL EVIDENCE
6.1. Vrana-ropana (Wound Healing)
Topical application of the methanol extract (200 mg/kg) showed significant wound healing activity, characterized by accelerated wound contraction. Biochemical analysis of granulation tissue validated this morphological closure. Animals treated with the extract showed increased hydroxyproline and hexosamine levels compared to controls. This indicates enhanced collagen synthesis and extracellular matrix remodeling.

6.2. Lekhana Karma (Metabolic Regulation)
Apamarga is described as a Lekhana dravya, an agent that scrapes away excess Meda dhatu (adipose tissue). In experimental hyperlipidemic models, the administration of Apamarga extract exhibited regulatory effects on systemic lipid profiles. Data reveals a statistically significant reduction in total serum cholesterol, triglycerides, and low-density lipoprotein (LDL-C). Mechanistically, this is primarily attributed to triterpenoid saponins that form complexes with dietary cholesterol, reducing absorption and inhibiting HMG-CoA reductase activity.

6.3. Antimicrobial Efficacy
A critical prerequisite for successful wound and fistula management is microbial load reduction. Common pathogens such as S. aureus, E. coli, and P. aeruginosa are notorious for causing chronic wound infections and fistulous abscesses. In vitro assays confirm that A. aspera extracts and Kshara possess broad-spectrum activity against these specific strains. The extract showed a Minimum Inhibitory Concentration (MIC) of 62.5 µg/mL against Staphylococcus aureus.

6.4. Antioxidant & Anti-inflammatory Activity (Shothahara)
Classical texts describe Apamarga as a potent Shothahara (anti-inflammatory) agent. Modern studies validate this by demonstrating significant up-regulation of endogenous antioxidant enzymes, including Superoxide Dismutase (SOD) and Catalase (CAT), which neutralize reactive oxygen species (ROS) and prevent oxidative tissue damage during the inflammatory phase of wound healing.

7. COMPARATIVE ANALYSIS: CLASSICAL VS. MODERN EVIDENCE
• Vrana Ropana (Healing): Fibroplasia, collagen synthesis, increased hydroxyproline levels.
• Lekhana Karma (Scraping): Lipid lowering, HMG-CoA reductase inhibition, bile acid excretion.
• Krimighna (Antimicrobial): Broad-spectrum antimicrobial activity.
• Shothahara (Anti-inflammatory): Up-regulation of endogenous antioxidants.
• Kshara Karma (Caustic action): Chemical debridement and biofilm disruption.

8. RESEARCH GAPS & LIMITATIONS
• Limitations: This is a narrative review based on published preclinical literature. Direct correlations between animal models and human physiology require careful interpretation.
• Clinical Trials: There is a notable limitation in large-scale, randomized human clinical trials verifying these exact molecular mechanisms.
• Standardization: A lack of standardized extract formulations across various studies makes dosage comparisons challenging.

9. FUTURE SCOPE
• Developing standardized Apamarga-infused modern wound dressings (e.g., hydrogels).
• Exploring nano-herbal delivery systems for targeted lipid regulation.
• Conducting multi-centric clinical trials specifically for chronic diabetic wounds.
• Utilizing AI-assisted phytochemical screening for isolating novel active metabolites.

10. CONCLUSION
Achyranthes aspera (Apamarga) is a significant medicinal plant in Ayurveda. The available evidence indicates substantial agreement between several classical observations and modern pharmacological findings. Its actions in wound healing, metabolic regulation, and antimicrobial efficacy provide a supportive scientific rationale for its traditional uses. Further clinical studies are required to fully translate these experimental findings into standardized therapeutic protocols.`;

const posterText = `RESEARCH POSTER
Scientific Validation of Achyranthes aspera (Apamarga) in Wound Healing and Metabolic Regulation
Praveen Kumar | SAS Ayurvedic Medical College, Varanasi

INTRODUCTION
• Achyranthes aspera Linn. (Apamarga) is an important medicinal plant extensively described in classical Ayurvedic literature.
• Traditionally, it is used for Vrana Ropana (wound healing), Shothahara (anti-inflammatory), Krimighna (antimicrobial), and Lekhana actions.
• Contemporary studies support its wound-healing, antimicrobial, antioxidant, anti-inflammatory, and hypolipidemic properties.

AIMS & OBJECTIVES
• Evaluate scientific evidence supporting traditional uses of Achyranthes aspera.
• Correlate Ayurvedic concepts with modern pharmacological evidence.
• Assess wound-healing, antimicrobial, and metabolic potential.

MATERIALS & METHODS
Research Workflow: Classical Literature (Brihattrayi) -> Literature Search (PubMed, Scholar, DHARA) -> Study Selection -> Evidence Synthesis (Qualitative Review).

BOTANICAL PROFILE
• Family: Amaranthaceae
• Gana: Kusthaghna, Krimighna
• Sanskrit Names: Apamarga, Kharamanjari, Shikhari
• Habitat: Ubiquitous weed across tropical & subtropical India
• Useful Parts: Panchanga (whole plant), Mula, Patra, Bija

OBSERVATION / EVIDENCE SUMMARY
• Wound Healing: Collagen synthesis, fibroplasia, wound contraction (In vivo)
• Hypolipidemic: Improved lipid profile (↓ TC, TG, LDL-C) (In vivo)
• Antimicrobial: Broad-spectrum activity, MIC 62.5 µg/mL (In vitro)
• Antioxidant: ↑ SOD, ↑ CAT, reduced oxidative stress (In vitro / In vivo)

PROPOSED MECHANISM OF ACTION
Achyranthes aspera -> Antioxidant & Antimicrobial Action + Collagen Synthesis & Fibroplasia -> Accelerated Wound Healing

DISCUSSION & CONCLUSION
The reviewed evidence supports the therapeutic potential of Achyranthes aspera in wound healing, antimicrobial, antioxidant, and metabolic regulation, providing scientific support for its traditional Ayurvedic use. Future well-designed clinical studies and standardized formulations are needed to validate its efficacy and promote evidence-based clinical application.`;


function make(text, filename, title) {
    const doc = new PDFDocument({ margin: 50 });
    doc.pipe(fs.createWriteStream('public/' + filename));
    
    // Header
    doc.fontSize(16).font('Helvetica-Bold').text(title, { align: 'center' });
    doc.moveDown(2);
    
    // Body
    doc.fontSize(12).font('Helvetica').text(text, {
        align: 'left',
        lineGap: 4
    });
    
    doc.end();
}

make(abstractText, 'Apamarga_Abstract.pdf', 'Abstract Document');
make(fullPaperText, 'Apamarga_Full_Paper.pdf', 'Full Research Paper');
make(posterText, 'Apamarga_Poster.pdf', 'Research Poster');

console.log('PDFs generated successfully in public/ directory');
