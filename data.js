/* Auto-generated PathwayRx Multi-Domain Knowledge Graph (PubChem & RDKit Verified) */
(function (global) {
  'use strict';

  const DISEASES = [
  {
    "id": "antibiotics",
    "name": "Antibiotics",
    "status": "active",
    "description": "Navigate Gram-positive and Gram-negative envelopes across all 6 ESKAPE priority pathogens, cellular pathways, enzyme targets, 3D PDBs, and precedent scaffolds.",
    "tags": [
      "6 ESKAPE",
      "18 Targets",
      "37 Scaffolds"
    ],
    "step2Label": "Gram Class",
    "step2Eyebrow": "Cell Envelope Architecture",
    "step2Title": "Choose Gram Classification",
    "step2Desc": "Cell-envelope architecture dictates molecular weight limits, efflux barriers, and which membrane targets exist.",
    "step3Label": "ESKAPE Pathogen",
    "step3Eyebrow": "Priority ESKAPE Pathogens",
    "step3Desc": "WHO-prioritized ESKAPE pathogens with dominant clinical resistance mechanisms and permeability profiles."
  },
  {
    "id": "antifungals",
    "name": "Antifungals",
    "status": "active",
    "description": "WHO Top 4 Critical Priority fungal pathogens\u2014spanning eukaryotic cell wall, GPI-anchor, ergosterol biosynthesis, and fungal-selective DHODH targets.",
    "tags": [
      "Top 4 Fungi",
      "6 Targets",
      "12 Scaffolds"
    ],
    "step2Label": "Fungal Class",
    "step2Eyebrow": "Fungal Morphotype & Wall",
    "step2Title": "Choose Fungal Pathogen Class",
    "step2Desc": "Eukaryotic yeasts and filamentous molds differ sharply in capsule barriers, glucan composition, and intrinsic drug susceptibility.",
    "step3Label": "Fungal Pathogen",
    "step3Eyebrow": "WHO Top 4 Critical Fungal Pathogens",
    "step3Desc": "Select from the 4 WHO Critical Priority invasive fungal pathogens."
  },
  {
    "id": "oncology",
    "name": "Oncology",
    "status": "active",
    "description": "Precision small-molecule target discovery across the 4 leading solid cancer types\u2014covering RTKs, KRAS G12C, BRAF, PI3K\u03b1, CDK4/6, PARP, and hormone axes.",
    "tags": [
      "Top 4 Cancers",
      "10 Targets",
      "20 Scaffolds"
    ],
    "step2Label": "Tumor Group",
    "step2Eyebrow": "Tumor Lineage Group",
    "step2Title": "Choose Cancer Lineage Group",
    "step2Desc": "Select a major solid-tumor lineage to explore actionable oncogenic drivers, synthetic lethality, and nuclear hormone targets.",
    "step3Label": "Cancer Type",
    "step3Eyebrow": "Top 4 Solid Cancer Types",
    "step3Desc": "Choose a major oncology indication with its hallmark genomic drivers and clinical resistance mutations."
  },
  {
    "id": "antivirals",
    "name": "Antivirals",
    "status": "roadmap",
    "description": "Direct-acting antiviral workflows spanning viral proteases, RdRp nucleoside analogs, and entry inhibitors across RNA and DNA families.",
    "tags": [
      "Roadmap Module"
    ],
    "step2Label": "Viral Class",
    "step2Eyebrow": "Viral Genome",
    "step2Title": "Choose Viral Class",
    "step2Desc": "",
    "step3Label": "Virus",
    "step3Eyebrow": "Priority Viruses",
    "step3Desc": ""
  }
];

  const SUBCLASSES = [
  {
    "id": "gram-positive",
    "diseaseId": "antibiotics",
    "name": "Gram-Positive",
    "tone": "indigo",
    "badge": "Crystal Violet \u00b7 Monoderm",
    "summaryList": "E. faecium \u00b7 S. aureus",
    "description": "Exposed thick peptidoglycan cell wall (20\u201380 nm) with teichoic acids and no outer LPS membrane. High-MW polar and macrocyclic scaffolds can directly reach wall targets.",
    "medchemRule": "Permissive for MW > 500 Da (glycopeptides, lipopeptides). Primary challenges are target remodeling (PBP2a, D-Ala-D-Lac) and biofilm persistence.",
    "layers": [
      {
        "label": "Thick Peptidoglycan + Teichoic Acids",
        "detail": "20\u201380 nm (Permeable mesh)",
        "highlight": true
      },
      {
        "label": "Cytoplasmic Phospholipid Membrane",
        "detail": "PG-rich bilayer",
        "highlight": false
      }
    ]
  },
  {
    "id": "gram-negative",
    "diseaseId": "antibiotics",
    "name": "Gram-Negative",
    "tone": "crimson",
    "badge": "Safranin \u00b7 Diderm + LPS",
    "summaryList": "K. pneumoniae \u00b7 A. baumannii \u00b7 P. aeruginosa \u00b7 Enterobacter",
    "description": "Asymmetric outer membrane coated with anionic LPS, size-restricted porins (~600 Da cutoff), periplasmic \u03b2-lactamases, and RND efflux pumps.",
    "medchemRule": "Apply eNTRy rules (ionizable primary amine, low globularity, \u22645 rotatable bonds), siderophore conjugation, or surface-exposed outer-membrane targets.",
    "layers": [
      {
        "label": "Outer Membrane + LPS + Porins",
        "detail": "Primary entry barrier",
        "highlight": true
      },
      {
        "label": "Periplasm + Thin Peptidoglycan",
        "detail": "\u03b2-Lactamase zone",
        "highlight": false
      },
      {
        "label": "Inner Membrane + RND Efflux",
        "detail": "AcrAB-TolC / MexAB-OprM",
        "highlight": false
      }
    ]
  },
  {
    "id": "yeast-pathogens",
    "diseaseId": "antifungals",
    "name": "Yeast Pathogens",
    "tone": "amber",
    "badge": "WHO Critical Yeasts (3)",
    "summaryList": "C. neoformans \u00b7 C. auris \u00b7 C. albicans",
    "description": "Unicellular budding and encapsulated eukaryotic yeasts causing fatal cryptococcal meningitis and multidrug-resistant candidemia.",
    "medchemRule": "Maximize selectivity over human eukaryotic orthologs (e.g., tetrazole CYP51 vs human CYPs); for C. neoformans, optimize blood\u2013brain barrier (BBB) penetration and capsule transit.",
    "layers": [
      {
        "label": "Mannoprotein / GXM Polysaccharide Capsule",
        "detail": "Immune & entry shield (C. neoformans)",
        "highlight": true
      },
      {
        "label": "\u03b2-1,3 / \u03b2-1,6-Glucan + Chitin Wall",
        "detail": "Fks1 & GPI-anchor (Gwt1) zone",
        "highlight": false
      },
      {
        "label": "Ergosterol Plasma Membrane",
        "detail": "CYP51 & Polyene target",
        "highlight": false
      }
    ]
  },
  {
    "id": "filamentous-molds",
    "diseaseId": "antifungals",
    "name": "Filamentous Molds",
    "tone": "forest",
    "badge": "WHO Critical Mold (1)",
    "summaryList": "A. fumigatus",
    "description": "Angioinvasive septate hyphae forming necrotic pulmonary nodules; rising agricultural azole exposure drives TR34/L98H CYP51A resistance.",
    "medchemRule": "Ensure fungicidal hyphal-tip activity, lung epithelial lining fluid (ELF) penetration, and activity against CYP51A mutants via novel MoAs (olorofim DHODH, fosmanogepix Gwt1).",
    "layers": [
      {
        "label": "Galactosaminogalactan (GAG) Biofilm Matrix",
        "detail": "Hyphal adherence & defense",
        "highlight": true
      },
      {
        "label": "Chitin + \u03b2-1,3-Glucan Hyphal Wall",
        "detail": "Echinocandin fungistatic tips",
        "highlight": false
      },
      {
        "label": "Ergosterol Membrane + Mitochondrial DHODH",
        "detail": "Olorofim & triazole targets",
        "highlight": false
      }
    ]
  },
  {
    "id": "thoracic-gi",
    "diseaseId": "oncology",
    "name": "Thoracic & Gastrointestinal",
    "tone": "cobalt",
    "badge": "RTK & MAPK-Driven Tumors",
    "summaryList": "NSCLC \u00b7 Colorectal Cancer",
    "description": "High-mortality epithelial malignancies heavily enriched in actionable RTK fusions/mutations (EGFR, ALK) and RAS\u2013RAF\u2013MAPK pathway drivers (KRAS G12C, BRAF V600E).",
    "medchemRule": "Design for mutant selectivity over wild-type EGFR/KRAS to preserve therapeutic window, CNS/brain-metastasis penetrance (NSCLC), and resistance-mutation coverage (T790M, G1202R).",
    "layers": [
      {
        "label": "Plasma Membrane RTKs",
        "detail": "EGFR \u00b7 ALK \u00b7 HER2",
        "highlight": true
      },
      {
        "label": "RAS\u2013RAF\u2013MAPK Signaling",
        "detail": "KRAS G12C \u00b7 BRAF V600E",
        "highlight": false
      },
      {
        "label": "Feedback Reactivation Loops",
        "detail": "Often requires RTK + MAPK combos",
        "highlight": false
      }
    ]
  },
  {
    "id": "breast-gu",
    "diseaseId": "oncology",
    "name": "Breast & Genitourinary",
    "tone": "rose",
    "badge": "Hormone, Cell-Cycle & DDR",
    "summaryList": "Breast Cancer \u00b7 Prostate Cancer",
    "description": "Leading hormone-associated solid tumors driven by ER/AR nuclear signaling, HER2 amplification, PI3K\u03b1 activation, CDK4/6 cell-cycle progression, and BRCA1/2 HRD synthetic lethality.",
    "medchemRule": "Optimize isoform selectivity (PI3K\u03b1 vs \u03b2/\u03b4/\u03b3 to limit hyperglycemia/colitis), PARP1 trapping selectivity, and CNS-sparing or CNS-penetrant profiles depending on indication.",
    "layers": [
      {
        "label": "Membrane RTK & Lipid Kinase",
        "detail": "HER2 \u00b7 PI3K\u03b1 (PIK3CA)",
        "highlight": true
      },
      {
        "label": "Nuclear Hormone & Steroid Axis",
        "detail": "Androgen Receptor \u00b7 CYP17A1",
        "highlight": false
      },
      {
        "label": "Nucleus Cell-Cycle & DNA Repair",
        "detail": "CDK4/6 \u00b7 PARP1/2",
        "highlight": false
      }
    ]
  }
];

  const ENTITIES = [
  {
    "id": "e-faecium",
    "diseaseId": "antibiotics",
    "subClassId": "gram-positive",
    "code": "E",
    "isLatin": true,
    "name": "Enterococcus faecium",
    "clinicalCode": "VRE (Vancomycin-Resistant)",
    "priorityLabel": "WHO High",
    "priorityClass": "high",
    "description": "Hospital-adapted opportunist with intrinsic low-affinity PBP5 and vanA/vanB operons replacing D-Ala-D-Ala with D-Ala-D-Lac.",
    "hallmarks": [
      "vanA / vanB remodeling",
      "Low-affinity PBP5",
      "Intrinsic cephalosporin-R"
    ],
    "medchemFocus": "Bypass D-Ala-D-Lac reprogramming via pyrophosphate-binding scaffolds (teixobactin class), 50S PTC oxazolidinones, or membrane lipopeptides."
  },
  {
    "id": "s-aureus",
    "diseaseId": "antibiotics",
    "subClassId": "gram-positive",
    "code": "S",
    "isLatin": true,
    "name": "Staphylococcus aureus",
    "clinicalCode": "MRSA / VISA",
    "priorityLabel": "WHO High",
    "priorityClass": "high",
    "description": "Leading cause of bacteremia, endocarditis, and prosthetic biofilms; acquires mecA encoding PBP2a whose occluded active site resists classic \u03b2-lactams.",
    "hallmarks": [
      "mecA / PBP2a gate",
      "Thickened wall (VISA)",
      "Biofilm persisters"
    ],
    "medchemFocus": "Target PBP2a allosteric opening (ceftaroline), narrow-spectrum FabI (afabicin), dual GyrA/ParC engagement, or cfr-active 2nd-gen oxazolidinones."
  },
  {
    "id": "k-pneumoniae",
    "diseaseId": "antibiotics",
    "subClassId": "gram-negative",
    "code": "K",
    "isLatin": true,
    "name": "Klebsiella pneumoniae",
    "clinicalCode": "CRE / KPC / NDM-1",
    "priorityLabel": "WHO Critical",
    "priorityClass": "critical",
    "description": "Enterobacterales critical pathogen armed with KPC, OXA-48, and NDM-1 carbapenemases, polysaccharide capsule, and OmpK35/36 porin loss.",
    "hallmarks": [
      "KPC / NDM-1 / OXA-48",
      "OmpK35/36 loss",
      "AcrAB-TolC efflux"
    ],
    "medchemFocus": "Design porin-independent siderophores, eNTRy-compliant primary-amine scaffolds, or \u03b2-lactam + DBO/boronate resistance-breaker pairings."
  },
  {
    "id": "a-baumannii",
    "diseaseId": "antibiotics",
    "subClassId": "gram-negative",
    "code": "A",
    "isLatin": true,
    "name": "Acinetobacter baumannii",
    "clinicalCode": "CRAB (Carbapenem-Resistant)",
    "priorityLabel": "WHO Critical",
    "priorityClass": "critical",
    "description": "WHO #1 critical ICU pathogen lacking classical large OmpF/OmpC porins, carrying OXA-23/24/58 carbapenemases and AdeABC efflux.",
    "hallmarks": [
      "OXA-23/24/58",
      "Ultra-tight OM",
      "AdeABC efflux"
    ],
    "medchemFocus": "Outer-membrane targets bypassing cytoplasmic accumulation\u2014LptB2FGC (zosurabalpin) and BamA\u2014or OXA-active DBOs (durlobactam) and cefiderocol lead."
  },
  {
    "id": "p-aeruginosa",
    "diseaseId": "antibiotics",
    "subClassId": "gram-negative",
    "code": "P",
    "isLatin": true,
    "name": "Pseudomonas aeruginosa",
    "clinicalCode": "MDR / XDR / DTR",
    "priorityLabel": "WHO High",
    "priorityClass": "high",
    "description": "Notoriously impermeable non-fermenter combining inducible AmpC, OprD porin loss, hyper-expressed MexAB-OprM efflux, and mucoid alginate biofilms.",
    "hallmarks": [
      "MexAB-OprM efflux",
      "OprD loss + AmpC",
      "10\u2013100\u00d7 tighter OM"
    ],
    "medchemFocus": "Efflux avoidance is paramount: target LpxC, surface BamA, siderophore PBP3 (cefiderocol), or AME-resistant aminoglycosides."
  },
  {
    "id": "enterobacter",
    "diseaseId": "antibiotics",
    "subClassId": "gram-negative",
    "code": "E",
    "isLatin": true,
    "name": "Enterobacter spp.",
    "clinicalCode": "AmpC Derepressed / CRE",
    "priorityLabel": "WHO Critical",
    "priorityClass": "critical",
    "description": "Enterobacter cloacae complex harbors inducible chromosomal AmpC that derepresses under 3rd-gen cephalosporins alongside ESBL/CRE plasmids.",
    "hallmarks": [
      "Hyper-inducible AmpC",
      "OmpF/C mutations",
      "AcrAB-TolC efflux"
    ],
    "medchemFocus": "Prioritize AmpC-stable carbapenems, DBO/boronate combinations, fluorocyclines, or non-\u03b2-lactam outer-membrane biogenesis targets."
  },
  {
    "id": "c-neoformans",
    "diseaseId": "antifungals",
    "subClassId": "yeast-pathogens",
    "code": "Cn",
    "isLatin": true,
    "name": "Cryptococcus neoformans",
    "clinicalCode": "Cryptococcal Meningitis",
    "priorityLabel": "WHO Critical #1",
    "priorityClass": "critical",
    "description": "Encapsulated basidiomycete yeast causing life-threatening CNS meningoencephalitis; intrinsically resistant to echinocandins due to cell-wall architecture.",
    "hallmarks": [
      "GXM polysaccharide capsule",
      "Intrinsic echinocandin-R",
      "CNS / BBB tropism"
    ],
    "medchemFocus": "Requires high CNS penetration! Cornerstones are liposomal Amphotericin B + flucytosine and fluconazole; fosmanogepix (Gwt1) shows high brain exposure and potent cryptococcal killing."
  },
  {
    "id": "c-auris",
    "diseaseId": "antifungals",
    "subClassId": "yeast-pathogens",
    "code": "Ca",
    "isLatin": true,
    "name": "Candida auris",
    "clinicalCode": "MDR / Pan-Resistant Yeast",
    "priorityLabel": "WHO Critical #2",
    "priorityClass": "critical",
    "description": "Globally emerging nosocomial yeast with ~90% fluconazole resistance (ERG11 Y132F/K143R), frequent amphotericin B resistance, and rising FKS1 echinocandin resistance.",
    "hallmarks": [
      "ERG11 Y132F/K143R",
      "Pan-drug resistant clades",
      "Hospital surface biofilms"
    ],
    "medchemFocus": "Prioritize novel non-cross-resistant MoAs: oral triterpenoid glucan synthase inhibitors (ibrexafungerp), Gwt1 GPI-anchor blockers (fosmanogepix), and long-acting rezafungin."
  },
  {
    "id": "c-albicans",
    "diseaseId": "antifungals",
    "subClassId": "yeast-pathogens",
    "code": "Cl",
    "isLatin": true,
    "name": "Candida albicans",
    "clinicalCode": "Invasive Candidiasis",
    "priorityLabel": "WHO Critical #4",
    "priorityClass": "critical",
    "description": "Most prevalent cause of invasive bloodstream candidiasis and catheter biofilms; acquires azole resistance via CDR1/MDR1 efflux upregulation and ERG11 mutations.",
    "hallmarks": [
      "CDR1 / MDR1 efflux",
      "ERG11 & FKS1 hotspots",
      "Hyphal biofilm switching"
    ],
    "medchemFocus": "High-selectivity tetrazole CYP51 inhibitors (oteseconazole), echinocandins/triterpenoids targeting Fks1, and GPI-anchor disruption (manogepix) that prevents host adherence."
  },
  {
    "id": "a-fumigatus",
    "diseaseId": "antifungals",
    "subClassId": "filamentous-molds",
    "code": "Af",
    "isLatin": true,
    "name": "Aspergillus fumigatus",
    "clinicalCode": "Invasive Aspergillosis",
    "priorityLabel": "WHO Critical #3",
    "priorityClass": "critical",
    "description": "Leading filamentous mold in immunocompromised hosts; agricultural fungicide cross-resistance drives tandem-repeat TR34/L98H CYP51A mutations.",
    "hallmarks": [
      "TR34/L98H CYP51A",
      "Angioinvasive hyphae",
      "Lung ELF target site"
    ],
    "medchemFocus": "First-in-class mold-selective DHODH inhibitor olorofim and Gwt1 inhibitor fosmanogepix maintain full potency against pan-azole-resistant TR34/L98H A. fumigatus."
  },
  {
    "id": "nsclc",
    "diseaseId": "oncology",
    "subClassId": "thoracic-gi",
    "code": "LU",
    "isLatin": false,
    "name": "Non-Small Cell Lung Cancer (NSCLC)",
    "clinicalCode": "EGFR \u00b7 KRAS G12C \u00b7 ALK",
    "priorityLabel": "Top #1 Mortality",
    "priorityClass": "critical",
    "description": "Benchmark solid tumor for precision small-molecule oncology, driven by mutually exclusive oncogenic mutations in EGFR, KRAS G12C, ALK, BRAF, ROS1, and MET.",
    "hallmarks": [
      "EGFR Del19/L858R/T790M",
      "KRAS G12C (~13%)",
      "CNS brain metastases"
    ],
    "medchemFocus": "Design mutant-selective covalent or macrocyclic TKIs with strong BBB penetration (Kpuu > 0.3) and resistance-mutation coverage (EGFR C797S, ALK G1202R)."
  },
  {
    "id": "colorectal",
    "diseaseId": "oncology",
    "subClassId": "thoracic-gi",
    "code": "CR",
    "isLatin": false,
    "name": "Colorectal Cancer (CRC)",
    "clinicalCode": "KRAS \u00b7 BRAF V600E \u00b7 EGFR",
    "priorityLabel": "Top #3 Incidence",
    "priorityClass": "critical",
    "description": "Epithelial GI malignancy characterized by high MAPK pathway activation (KRAS ~40%, BRAF V600E ~8\u201310%) and rapid EGFR-mediated feedback reactivation.",
    "hallmarks": [
      "BRAF V600E EGFR feedback",
      "KRAS G12C / G12D",
      "PIK3CA co-mutations"
    ],
    "medchemFocus": "Single-agent MAPK inhibitors trigger rapid EGFR rebound in CRC; combine BRAF V600E (encorafenib) or KRAS G12C (adagrasib/sotorasib) inhibitors with EGFR blockade."
  },
  {
    "id": "breast",
    "diseaseId": "oncology",
    "subClassId": "breast-gu",
    "code": "BR",
    "isLatin": false,
    "name": "Breast Cancer",
    "clinicalCode": "HR+ \u00b7 HER2+ \u00b7 BRCA/TNBC",
    "priorityLabel": "Top #1 Global Cases",
    "priorityClass": "critical",
    "description": "Heterogeneous solid tumor stratified by hormone receptor (HR+), HER2 amplification, PIK3CA (~40% HR+), and BRCA1/2 homologous recombination deficiency.",
    "hallmarks": [
      "CDK4/6 cell-cycle drive",
      "PIK3CA H1047R/E545K",
      "HER2 CNS metastases"
    ],
    "medchemFocus": "Prioritize CDK4/6 selective inhibitors, CNS-active HER2-selective TKIs (tucatinib), mutant-selective PI3K\u03b1 degraders/inhibitors (inavolisib), and PARP1/2 synthetic lethality."
  },
  {
    "id": "prostate",
    "diseaseId": "oncology",
    "subClassId": "breast-gu",
    "code": "PR",
    "isLatin": false,
    "name": "Prostate Cancer (mCRPC)",
    "clinicalCode": "AR \u00b7 CYP17A1 \u00b7 BRCA/HRR",
    "priorityLabel": "Top #2 Male Cancer",
    "priorityClass": "high",
    "description": "Androgen-receptor driven malignancy that evolves into metastatic castration-resistant prostate cancer (mCRPC) via AR amplification, intratumoral steroidogenesis, and DDR defects.",
    "hallmarks": [
      "AR amplification / LBD mut",
      "Intratumoral CYP17A1",
      "BRCA2 / ATM DDR loss"
    ],
    "medchemFocus": "Combine next-gen AR antagonists (darolutamide/enzalutamide) with extragonadal androgen synthesis blockade (abiraterone) or PARP inhibitors in HRR-deficient mCRPC."
  }
];

  const MECHANISMS = [
  {
    "id": "cell-wall",
    "diseaseId": "antibiotics",
    "subClasses": [
      "gram-positive",
      "gram-negative"
    ],
    "name": "Cell Wall Synthesis",
    "compartment": "Peptidoglycan / Periplasm",
    "description": "Inhibit MurA, Lipid II polymerization, PBP transpeptidases, or disarm resistance-conferring \u03b2-lactamases."
  },
  {
    "id": "outer-membrane",
    "diseaseId": "antibiotics",
    "subClasses": [
      "gram-negative"
    ],
    "name": "Outer Membrane & LPS Biogenesis",
    "compartment": "Outer Membrane / LPS",
    "description": "Gram-negative exclusive pathways: Lipid A synthesis (LpxC), LPS transport (LptB2FGC), and \u03b2-barrel folding (BamA)."
  },
  {
    "id": "dna-replication",
    "diseaseId": "antibiotics",
    "subClasses": [
      "gram-positive",
      "gram-negative"
    ],
    "name": "DNA Replication & Topology",
    "compartment": "Nucleoid / Cytoplasm",
    "description": "Stabilize cleavage complexes or block ATP hydrolysis in bacterial DNA Gyrase and Topoisomerase IV."
  },
  {
    "id": "protein-synthesis",
    "diseaseId": "antibiotics",
    "subClasses": [
      "gram-positive",
      "gram-negative"
    ],
    "name": "Protein Synthesis (Ribosome & tRNA)",
    "compartment": "70S Ribosome",
    "description": "Disrupt 50S PTC, 30S decoding center, or LeuRS tRNA editing domains to halt bacterial translation."
  },
  {
    "id": "rna-transcription",
    "diseaseId": "antibiotics",
    "subClasses": [
      "gram-positive",
      "gram-negative"
    ],
    "name": "RNA Transcription",
    "compartment": "RNAP Core",
    "description": "Block mRNA elongation via the RpoB exit channel or lock the RNAP clamp switch region."
  },
  {
    "id": "metabolic-pathways",
    "diseaseId": "antibiotics",
    "subClasses": [
      "gram-positive",
      "gram-negative"
    ],
    "name": "Folate & Fatty Acid Metabolism",
    "compartment": "Cytoplasm / FAS-II",
    "description": "Starve nucleotide synthesis via bacterial DHFR or selectively block fatty acid elongation via FabI."
  },
  {
    "id": "cell-membrane",
    "diseaseId": "antibiotics",
    "subClasses": [
      "gram-positive",
      "gram-negative"
    ],
    "name": "Cell Membrane & Secretion",
    "compartment": "Inner Membrane / Lipid A",
    "description": "Disrupt PG/Lipid II domains, destabilize Lipid A phosphates, or inhibit LepB Type I signal peptidase."
  },
  {
    "id": "fungal-cell-wall",
    "diseaseId": "antifungals",
    "subClasses": [
      "yeast-pathogens",
      "filamentous-molds"
    ],
    "name": "Cell Wall & GPI-Anchor Synthesis",
    "compartment": "Fungal Cell Wall / ER",
    "description": "Inhibit \u03b2-1,3-D-glucan synthesis (Fks1) or GPI-anchor inositol acylation (Gwt1) required for mannoprotein wall assembly."
  },
  {
    "id": "fungal-ergosterol",
    "diseaseId": "antifungals",
    "subClasses": [
      "yeast-pathogens",
      "filamentous-molds"
    ],
    "name": "Ergosterol Biosynthesis & Membrane",
    "compartment": "Plasma Membrane / ER",
    "description": "Block lanosterol 14\u03b1-demethylase (CYP51/ERG11) heme iron or extract membrane ergosterol via polyene sterol sponges."
  },
  {
    "id": "fungal-nucleic",
    "diseaseId": "antifungals",
    "subClasses": [
      "yeast-pathogens",
      "filamentous-molds"
    ],
    "name": "Pyrimidine & Nucleic Acid Metabolism",
    "compartment": "Mitochondria / Nucleus",
    "description": "Selectively inhibit fungal mitochondrial DHODH (olorofim) or convert 5-FC via fungal FCY1 into cytotoxic 5-FU nucleotides."
  },
  {
    "id": "onc-rtk",
    "diseaseId": "oncology",
    "subClasses": [
      "thoracic-gi",
      "breast-gu"
    ],
    "name": "Receptor Tyrosine Kinases (RTKs)",
    "compartment": "Plasma Membrane",
    "description": "Covalent and ATP-competitive kinase inhibitors targeting mutant EGFR, HER2/ERBB2, and oncogenic ALK fusions."
  },
  {
    "id": "onc-mapk",
    "diseaseId": "oncology",
    "subClasses": [
      "thoracic-gi"
    ],
    "name": "RAS\u2013RAF\u2013MAPK Signaling",
    "compartment": "Inner Membrane / Cytosol",
    "description": "Drugging the KRAS G12C Switch-II pocket covalently and blocking mutant BRAF V600E kinase signaling."
  },
  {
    "id": "onc-pi3k",
    "diseaseId": "oncology",
    "subClasses": [
      "thoracic-gi",
      "breast-gu"
    ],
    "name": "PI3K\u2013AKT\u2013mTOR Axis",
    "compartment": "Membrane Lipid Signaling",
    "description": "Isoform- and mutant-selective p110\u03b1 (PIK3CA) inhibitors halting oncogenic PIP3 lipid signaling."
  },
  {
    "id": "onc-cellcycle-ddr",
    "diseaseId": "oncology",
    "subClasses": [
      "breast-gu"
    ],
    "name": "Cell Cycle & DNA Damage Repair",
    "compartment": "Nucleus",
    "description": "Arrest G1/S progression via CDK4/6 inhibition or trigger BRCA1/2 synthetic lethality via PARP1/2 trapping."
  },
  {
    "id": "onc-hormone",
    "diseaseId": "oncology",
    "subClasses": [
      "breast-gu"
    ],
    "name": "Nuclear Hormone & Steroidogenesis",
    "compartment": "Nucleus / ER CYP",
    "description": "Antagonize Androgen Receptor (AR) nuclear translocation and inhibit CYP17A1 intratumoral androgen biosynthesis."
  }
];

  const TARGETS = [
  {
    "id": "pbp-transpeptidases",
    "moaId": "cell-wall",
    "entities": [
      "e-faecium",
      "s-aureus",
      "k-pneumoniae",
      "a-baumannii",
      "p-aeruginosa",
      "enterobacter"
    ],
    "name": "Penicillin-Binding Proteins (PBP2a / PBP2 / PBP3)",
    "gene": "mecA \u00b7 pbp2 \u00b7 ftsI (pbp3)",
    "ec": "EC 3.4.16.4",
    "validation": "Clinically Validated",
    "validationClass": "approved",
    "pdbs": [
      "4DKI",
      "6Q5F",
      "7KIS"
    ],
    "summary": "D,D-transpeptidases catalyzing the final pentapeptide crosslinking step of peptidoglycan maturation via a catalytic serine.",
    "mechanismDetail": "\u03b2-Lactams acylate the catalytic SXXK serine to form a stable acyl-enzyme complex; MRSA PBP2a shields its active site until an allosteric ligand triggers opening.",
    "entityNotes": {
      "s-aureus": "MRSA expresses mecA-encoded PBP2a with an occluded active site; ceftaroline binds an allosteric site 60 \u00c5 away to trigger gate opening.",
      "e-faecium": "Intrinsic \u03b2-lactam resistance arises from low-affinity PBP5 overproduction; non-PBP regimens are typically preferred.",
      "k-pneumoniae": "PBP2 and PBP3 are high-value periplasmic targets when protected against KPC, OXA-48, and NDM-1 hydrolysis.",
      "a-baumannii": "PBP1/PBP3 inhibition drives rapid lysis (e.g., sulbactam-durlobactam and cefiderocol).",
      "p-aeruginosa": "PBP3 is the primary lethal target; catechol siderophore conjugation (cefiderocol) bypasses OprD porin loss.",
      "enterobacter": "High-affinity PBP2/PBP3 engagement paired with AmpC stability prevents derepressed AmpC clinical failure."
    },
    "medchemChecklist": [
      "Balance catalytic serine acylation rate (k2/Kd) against \u03b2-lactamase hydrolytic stability.",
      "For Gram-negatives, leverage zwitterionic or catechol siderophore motifs for rapid periplasmic accumulation.",
      "For MRSA PBP2a, engage the allosteric site (Tyr446/Met641 loop) to open the catalytic cleft."
    ],
    "compounds": [
      {
        "id": "ceftaroline",
        "cid": 9852981,
        "name": "Ceftaroline",
        "chemClass": "5th-Gen Cephalosporin",
        "stage": "FDA Approved",
        "stageClass": "approved",
        "mw": "684.7 Da",
        "clogp": "-0.1",
        "psa": "223 \u00c5\u00b2",
        "smiles": "CCO/N=C(/C1=NSC(=N1)NP(=O)(O)O)\\C(=O)N[C@H]2[C@@H]3N(C2=O)C(=C(CS3)SC4=NC(=CS4)C5=CC=[N+](C=C5)C)C(=O)[O-]",
        "pubchemQuery": "Ceftaroline",
        "sar": "1,3-Thiazole pyridinium C3 tail binds the PBP2a allosteric pocket, triggering active-site gate opening in MRSA."
      },
      {
        "id": "meropenem",
        "cid": 441130,
        "name": "Meropenem",
        "chemClass": "1\u03b2-Methyl Carbapenem",
        "stage": "FDA Approved",
        "stageClass": "approved",
        "mw": "383.5 Da",
        "clogp": "-0.3",
        "psa": "110 \u00c5\u00b2",
        "smiles": "C[C@@H]1[C@@H]2[C@H](C(=O)N2C(=C1S[C@H]3C[C@H](NC3)C(=O)N(C)C)C(=O)O)[C@@H](C)O",
        "pubchemQuery": "Meropenem",
        "sar": "Trans-6\u03b1-hydroxyethyl blocks ESBL/AmpC deacylation; potent Gram-negative PBP2/PBP3 inhibitor."
      },
      {
        "id": "cefiderocol",
        "cid": 77843966,
        "name": "Cefiderocol",
        "chemClass": "Siderophore Cephalosporin",
        "stage": "FDA Approved",
        "stageClass": "approved",
        "mw": "752.2 Da",
        "clogp": "-0.2",
        "psa": "257 \u00c5\u00b2",
        "smiles": "CC(C)(C(=O)O)O/N=C(/C1=CSC(=N1)N)\\C(=O)N[C@H]2[C@@H]3N(C2=O)C(=C(CS3)C[N+]4(CCCC4)CCNC(=O)C5=C(C(=C(C=C5)O)O)Cl)C(=O)[O-]",
        "pubchemQuery": "Cefiderocol",
        "sar": "Chloro-catechol chelates Fe\u00b3\u207a to hijack TonB-dependent iron uptake across CRAB and P. aeruginosa outer membranes."
      }
    ],
    "literature": [
      {
        "authors": "Otero LH et al.",
        "journal": "PNAS",
        "year": 2013,
        "title": "How allosteric control of Staphylococcus aureus penicillin binding protein 2a enables methicillin resistance and physiological function",
        "doi": "10.1073/pnas.1300118110",
        "takeaway": "Crystal structure (4DKI) showing ceftaroline simultaneously engaging the allosteric and catalytic sites of PBP2a."
      },
      {
        "authors": "Sato T, Yamawaki K",
        "journal": "Clinical Infectious Diseases",
        "year": 2019,
        "title": "Cefiderocol: Discovery, Chemistry, and In Vivo Profiles of a Novel Siderophore Cephalosporin",
        "doi": "10.1093/cid/ciz826",
        "takeaway": "Medicinal chemistry optimization of the catechol siderophore overcoming Gram-negative porin loss and carbapenemases."
      }
    ]
  },
  {
    "id": "mura",
    "moaId": "cell-wall",
    "entities": [
      "e-faecium",
      "s-aureus",
      "k-pneumoniae",
      "a-baumannii",
      "p-aeruginosa",
      "enterobacter"
    ],
    "name": "MurA (UDP-GlcNAc Enolpyruvyl Transferase)",
    "gene": "murA",
    "ec": "EC 2.5.1.7",
    "validation": "Clinically Validated",
    "validationClass": "approved",
    "pdbs": [
      "1UAE",
      "3KR6"
    ],
    "summary": "Catalyzes the first committed cytoplasmic step of peptidoglycan biosynthesis with no human ortholog.",
    "mechanismDetail": "Conserved Cys115 in a mobile catalytic loop performs nucleophilic ring-opening on fosfomycin\u2019s epoxide.",
    "entityNotes": {
      "s-aureus": "Encodes two MurA paralogs (MurA1/MurA2); inhibitors must hit both to avoid redundancy.",
      "e-faecium": "Dual MurA isoforms; plasmid fosB can enzymatically inactivate fosfomycin.",
      "k-pneumoniae": "Single essential murA; GlpT/UhpT sugar-phosphate transporter loss drives resistance.",
      "a-baumannii": "Intrinsically fosfomycin-resistant via lack of UhpT and AbaF efflux\u2014highlights need for transporter-independent scaffolds.",
      "p-aeruginosa": "Chromosomal FosA opens fosfomycin\u2019s epoxide; non-epoxide scaffolds bypass FosA.",
      "enterobacter": "Chromosomal fosA limits fosfomycin durability; reversible closed-conformation mimics are sought."
    },
    "medchemChecklist": [
      "Avoid dependence on GlpT/UhpT active transporters that cause high in vitro resistance frequency.",
      "Bypass FosA/FosB epoxide inactivation with alternative Cys115 warheads or reversible mimics.",
      "Verify dual potency on MurA1 and MurA2 in Gram-positive pathogens."
    ],
    "compounds": [
      {
        "id": "fosfomycin",
        "cid": 446987,
        "name": "Fosfomycin",
        "chemClass": "Epoxypropyl Phosphonate",
        "stage": "FDA Approved",
        "stageClass": "approved",
        "mw": "138.1 Da",
        "clogp": "-0.1",
        "psa": "70 \u00c5\u00b2",
        "smiles": "C[C@H]1[C@H](O1)P(=O)(O)O",
        "pubchemQuery": "Fosfomycin",
        "sar": "Compact PEP mimic covalently modifying catalytic Cys115 in the closed MurA-UNAG complex."
      },
      {
        "id": "terreic_acid",
        "cid": 91437,
        "name": "Terreic Acid",
        "chemClass": "Epoxyquinone Probe",
        "stage": "Preclinical Tool",
        "stageClass": "preclinical",
        "mw": "154.1 Da",
        "clogp": "-0.3",
        "psa": "67 \u00c5\u00b2",
        "smiles": "CC1=C(C(=O)[C@H]2[C@@H](C1=O)O2)O",
        "pubchemQuery": "Terreic acid",
        "sar": "Non-phosphonate covalent MurA tool compound demonstrating GlpT/UhpT-independent Cys115 engagement."
      }
    ],
    "literature": [
      {
        "authors": "Skarzynski T et al.",
        "journal": "Structure",
        "year": 1996,
        "title": "Structure of UDP-N-acetylglucosamine enolpyruvyl transferase complexed with substrate and fosfomycin",
        "doi": "10.1016/S0969-2126(96)00153-0",
        "takeaway": "1.8 \u00c5 crystal structure (1UAE) defining Cys115 covalent adduct geometry and loop closure."
      },
      {
        "authors": "Silver LL",
        "journal": "Cold Spring Harbor Perspectives in Medicine",
        "year": 2017,
        "title": "Fosfomycin: Mechanism and Resistance",
        "doi": "10.1101/cshperspect.a025262",
        "takeaway": "Comprehensive review of MurA targeting, transporter mutations, and FosA/FosB resistance."
      }
    ]
  },
  {
    "id": "lipid-ii",
    "moaId": "cell-wall",
    "entities": [
      "e-faecium",
      "s-aureus"
    ],
    "name": "Lipid II (Peptidoglycan Building Block)",
    "gene": "mraY / murG metabolite",
    "ec": "Lipid II Precursor",
    "validation": "Clinically Validated",
    "validationClass": "approved",
    "pdbs": [
      "1FVM"
    ],
    "summary": "Essential non-protein membrane precursor delivering peptidoglycan disaccharide-pentapeptide units to the outer leaflet.",
    "mechanismDetail": "Targeting the immutable pyrophosphate-sugar motif creates an extraordinarily high barrier to target-mutation resistance.",
    "entityNotes": {
      "e-faecium": "VRE replaces D-Ala-D-Ala with D-Ala-D-Lac (evading vancomycin), whereas pyrophosphate binders like teixobactin stay fully active.",
      "s-aureus": "Core MRSA target; VISA wall thickening traps glycopeptides while teixobactin forms membrane-disrupting supramolecular fibrils."
    },
    "medchemChecklist": [
      "Target the conserved pyrophosphate + MurNAc sugar motif to retain VRE activity.",
      "Balance lipophilic membrane anchoring against mammalian hemolysis and plasma protein binding."
    ],
    "compounds": [
      {
        "id": "vancomycin",
        "cid": 14969,
        "name": "Vancomycin",
        "chemClass": "Tricyclic Glycopeptide",
        "stage": "FDA Approved",
        "stageClass": "approved",
        "mw": "1449.3 Da",
        "clogp": "0.1",
        "psa": "530 \u00c5\u00b2",
        "smiles": "C[C@H]1[C@H]([C@@](C[C@@H](O1)O[C@@H]2[C@H]([C@@H]([C@H](O[C@H]2OC3=C4C=C5C=C3OC6=C(C=C(C=C6)[C@H]([C@H](C(=O)N[C@H](C(=O)N[C@H]5C(=O)N[C@@H]7C8=CC(=C(C=C8)O)C9=C(C=C(C=C9O)O)[C@H](NC(=O)[C@H]([C@@H](C1=CC(=C(O4)C=C1)Cl)O)NC7=O)C(=O)O)CC(=O)N)NC(=O)[C@@H](CC(C)C)NC)O)Cl)CO)O)O)(C)N)O",
        "pubchemQuery": "Vancomycin",
        "sar": "Forms five H-bonds with D-Ala-D-Ala on Lipid II, sterically blocking transglycosylation and crosslinking."
      },
      {
        "id": "teixobactin",
        "cid": 86341926,
        "name": "Teixobactin",
        "chemClass": "Depsipeptide Macrocycle",
        "stage": "Preclinical",
        "stageClass": "preclinical",
        "mw": "1242.5 Da",
        "clogp": "-4.3",
        "psa": "463 \u00c5\u00b2",
        "smiles": "CC[C@H](C)[C@H]1C(=O)O[C@H]([C@H](C(=O)N[C@H](C(=O)N[C@H](C(=O)N1)C[C@H]2CN=C(N2)N)C)NC(=O)[C@H](CO)NC(=O)[C@H]([C@@H](C)CC)NC(=O)[C@@H]([C@@H](C)CC)NC(=O)[C@@H](CCC(=O)N)NC(=O)[C@H](CO)NC(=O)[C@H]([C@@H](C)CC)NC(=O)[C@@H](CC3=CC=CC=C3)NC)C",
        "pubchemQuery": "Teixobactin",
        "sar": "Clamps the invariant pyrophosphate-sugar moiety of Lipid II/III and assembles membrane-damaging fibrils with zero detectable resistance."
      }
    ],
    "literature": [
      {
        "authors": "Ling LL et al.",
        "journal": "Nature",
        "year": 2015,
        "title": "A new antibiotic kills pathogens without detectable resistance",
        "doi": "10.1038/nature14098",
        "takeaway": "Discovery of teixobactin killing MRSA and VRE via immutable Lipid II/III pyrophosphate binding."
      },
      {
        "authors": "Shukla R et al.",
        "journal": "Nature",
        "year": 2022,
        "title": "Teixobactin kills bacteria by a two-pronged attack on the cell envelope",
        "doi": "10.1038/s41586-022-05019-y",
        "takeaway": "Solid-state NMR elucidating supramolecular teixobactin-Lipid II sheet formation."
      }
    ]
  },
  {
    "id": "beta-lactamases",
    "moaId": "cell-wall",
    "entities": [
      "k-pneumoniae",
      "a-baumannii",
      "p-aeruginosa",
      "enterobacter"
    ],
    "name": "Serine & Metallo-\u03b2-Lactamases (Resistance Breakers)",
    "gene": "blaKPC \u00b7 blaOXA \u00b7 blaAmpC \u00b7 blaNDM",
    "ec": "EC 3.5.2.6",
    "validation": "Clinically Validated",
    "validationClass": "approved",
    "pdbs": [
      "4ZBE",
      "6V1O",
      "6L3H"
    ],
    "summary": "Periplasmic hydrolases (Ambler Classes A\u2013D) that cleave \u03b2-lactams before they reach PBPs\u2014prime potentiator targets in MDR Gram-negatives.",
    "mechanismDetail": "Classes A, C, and D employ nucleophilic Ser70 (inhibited by DBOs & cyclic boronates); Class B MBLs use catalytic Zn\u00b2\u207a ions.",
    "entityNotes": {
      "k-pneumoniae": "Dominated by KPC, OXA-48, and NDM-1; avibactam & vaborbactam neutralize KPC while bicyclic boronates extend to NDM.",
      "a-baumannii": "Class D OXA-23/24/58 drive CRAB; durlobactam\u2019s C3-methyl unsaturated DBO core restores sulbactam potency.",
      "p-aeruginosa": "Hyper-expressed AmpC and VIM/IMP MBLs require potent Class C DBO inhibitors or MBL-stable aztreonam pairings.",
      "enterobacter": "Derepressed chromosomal AmpC and KPC plasmids are efficiently neutralized by DBOs and cyclic boronates."
    },
    "medchemChecklist": [
      "Match \u03b2-lactamase inhibitor half-life and periplasmic exposure tightly to its partner \u03b2-lactam.",
      "Use ring-unsaturated DBOs (durlobactam) for Class D OXA-23/24/58 CRAB coverage.",
      "Explore bicyclic boronates mimicking tetrahedral transition states for pan-Class A/B/C/D inhibition."
    ],
    "compounds": [
      {
        "id": "avibactam",
        "cid": 9835049,
        "name": "Avibactam",
        "chemClass": "Diazabicyclooctane (DBO)",
        "stage": "FDA Approved",
        "stageClass": "approved",
        "mw": "265.2 Da",
        "clogp": "-1.5",
        "psa": "130 \u00c5\u00b2",
        "smiles": "C1C[C@H](N2C[C@@H]1N(C2=O)OS(=O)(=O)O)C(=O)N",
        "pubchemQuery": "Avibactam",
        "sar": "Strained bridged urea reversibly carbamylates Ser70 across KPC, AmpC, and OXA-48."
      },
      {
        "id": "durlobactam",
        "cid": 89851852,
        "name": "Durlobactam",
        "chemClass": "Unsaturated C3-Me DBO",
        "stage": "FDA Approved",
        "stageClass": "approved",
        "mw": "277.3 Da",
        "clogp": "-1.4",
        "psa": "130 \u00c5\u00b2",
        "smiles": "CC1=C[C@@H]2CN([C@@H]1C(=O)N)C(=O)N2OS(=O)(=O)O",
        "pubchemQuery": "Durlobactam",
        "sar": "Endocyclic double bond + C3-methyl unlock nanomolar CRAB Class D OXA-23/24/58 inhibition."
      },
      {
        "id": "vaborbactam",
        "cid": 56649692,
        "name": "Vaborbactam",
        "chemClass": "Cyclic Boronate",
        "stage": "FDA Approved",
        "stageClass": "approved",
        "mw": "297.1 Da",
        "clogp": "0.4",
        "psa": "96 \u00c5\u00b2",
        "smiles": "B1([C@H](CC[C@H](O1)CC(=O)O)NC(=O)CC2=CC=CS2)O",
        "pubchemQuery": "Vaborbactam",
        "sar": "Electrophilic boron forms a reversible covalent tetrahedral transition-state adduct with KPC Ser70."
      }
    ],
    "literature": [
      {
        "authors": "Ehmann DE et al.",
        "journal": "PNAS",
        "year": 2012,
        "title": "Avibactam is a covalent, reversible, non-\u03b2-lactam \u03b2-lactamase inhibitor",
        "doi": "10.1073/pnas.1205073109",
        "takeaway": "Established reversible recyclization of DBO inhibitors without hydrolytic consumption."
      },
      {
        "authors": "Durand-R\u00e9ville TF et al.",
        "journal": "Nature Microbiology",
        "year": 2017,
        "title": "ETX2514 is a broad-spectrum \u03b2-lactamase inhibitor including Acinetobacter baumannii",
        "doi": "10.1038/nmicrobiol.2017.104",
        "takeaway": "Structure-based design of durlobactam achieving nanomolar Class D OXA carbapenemase inhibition."
      }
    ]
  },
  {
    "id": "lpxc",
    "moaId": "outer-membrane",
    "entities": [
      "k-pneumoniae",
      "a-baumannii",
      "p-aeruginosa",
      "enterobacter"
    ],
    "name": "LpxC (UDP-3-O-Acyl-GlcNAc Deacetylase)",
    "gene": "lpxC",
    "ec": "EC 3.5.1.108",
    "validation": "Phase I Clinical",
    "validationClass": "clinical",
    "pdbs": [
      "3P3E",
      "5U3B"
    ],
    "summary": "Single-copy essential Zn\u00b2\u207a-dependent metalloenzyme catalyzing the committed step of Gram-negative Lipid A (LPS) biosynthesis.",
    "mechanismDetail": "Catalytic Zn\u00b2\u207a sits adjacent to a deeply buried narrow hydrophobic tunnel holding the R-3-hydroxymyristoyl acyl chain; absent in humans.",
    "entityNotes": {
      "p-aeruginosa": "Prime LpxC indication\u2014strictly essential with no LPS-loss escape mechanism.",
      "k-pneumoniae": "Sub-\u00b5g/mL MICs for hydroxamate diacetylenes; monitor fabZ compensatory mutations.",
      "a-baumannii": "Rare in vitro LPS-loss escape occurs, though LPS-deficient strains lose in vivo virulence.",
      "enterobacter": "Broadly susceptible; screen AcrAB-TolC efflux ratios early."
    },
    "medchemChecklist": [
      "Pair a Zn\u00b2\u207a-chelating headgroup (hydroxamate or non-hydroxamate) with a rigid linear biphenyl/diacetylene tunnel filler.",
      "Mitigate cardiovascular hypotension liabilities observed with early clinical hydroxamates.",
      "Profile \u0394acrB / \u0394mexB efflux ratios early in lead optimization."
    ],
    "compounds": [
      {
        "id": "achn975",
        "cid": null,
        "name": "ACHN-975",
        "chemClass": "Hydroxamate Zn\u00b2\u207a Chelator",
        "stage": "Phase I Clinical",
        "stageClass": "clinical",
        "mw": "390.4 Da",
        "clogp": "0.5",
        "psa": "130 \u00c5\u00b2",
        "smiles": "C[C@@H](N)[C@H](NC(=O)c1ccc(C#CC#Cc2ccc(CN)cc2)cc1)C(=O)NO",
        "pubchemQuery": "ACHN-975",
        "sar": "First-in-class clinical LpxC inhibitor; sub-nanomolar P. aeruginosa potency with terminal primary amine."
      },
      {
        "id": "chir090",
        "cid": 11546620,
        "name": "CHIR-090",
        "chemClass": "L-Threonine Hydroxamate",
        "stage": "Preclinical Tool",
        "stageClass": "preclinical",
        "mw": "437.5 Da",
        "clogp": "0.9",
        "psa": "111 \u00c5\u00b2",
        "smiles": "C[C@H]([C@@H](C(=O)NO)NC(=O)C1=CC=C(C=C1)C#CC2=CC=C(C=C2)CN3CCOCC3)O",
        "pubchemQuery": "CHIR-090",
        "sar": "Slow, tight-binding picomolar LpxC probe filling the hydrophobic Lipid A acyl tunnel."
      },
      {
        "id": "lpc058",
        "cid": null,
        "name": "LPC-058",
        "chemClass": "CHF\u2082-Threonine Hydroxamate",
        "stage": "Preclinical Lead",
        "stageClass": "preclinical",
        "mw": "427.4 Da",
        "clogp": "0.8",
        "psa": "125 \u00c5\u00b2",
        "smiles": "O=C(NO)[C@H](NC(=O)c1ccc(C#CC#Cc2ccc(CN)cc2)cc1)[C@@H](O)C(F)F",
        "pubchemQuery": "LPC-058",
        "sar": "Difluoromethyl headgroup expands picomolar Gram-negative coverage to A. baumannii and P. aeruginosa."
      }
    ],
    "literature": [
      {
        "authors": "Krause KM et al.",
        "journal": "Antimicrobial Agents and Chemotherapy",
        "year": 2019,
        "title": "Potent LpxC Inhibitors with In Vitro Activity against Multidrug-Resistant Pseudomonas aeruginosa",
        "doi": "10.1128/AAC.00977-19",
        "takeaway": "Profiles ACHN-975 efficacy, resistance spectrum, and translational safety learnings."
      },
      {
        "authors": "Barb AW et al.",
        "journal": "Biochemistry",
        "year": 2007,
        "title": "Structures of the LpxC deacetylase with the tight-binding inhibitor CHIR-090",
        "doi": "10.1021/bi700802r",
        "takeaway": "Structural blueprint detailing catalytic Zn\u00b2\u207a chelation and hydrophobic tunnel complementarity."
      }
    ]
  },
  {
    "id": "lptb2fgc",
    "moaId": "outer-membrane",
    "entities": [
      "k-pneumoniae",
      "a-baumannii",
      "p-aeruginosa",
      "enterobacter"
    ],
    "name": "LptB2FGC Complex (LPS Transporter)",
    "gene": "lptB \u00b7 lptF \u00b7 lptG \u00b7 lptC",
    "ec": "ABC LPS Extractor",
    "validation": "Phase I Clinical",
    "validationClass": "clinical",
    "pdbs": [
      "8Q9T",
      "8Q9U"
    ],
    "summary": "Inner-membrane ABC transporter bridge that extracts LPS and drives it across the periplasm to the outer membrane.",
    "mechanismDetail": "Tethered macrocyclic peptides bind a composite pocket formed jointly by LptB2FGC and its bound LPS molecule, trapping toxic LPS in transit.",
    "entityNotes": {
      "a-baumannii": "Breakthrough CRAB-selective target! Zosurabalpin kills >100 pan-resistant CRAB clinical isolates via Acinetobacter-specific LptF/G geometry.",
      "k-pneumoniae": "Conserved essential LPS bridge; divergent LptF/G residues require species-tailored macrocycle optimization.",
      "p-aeruginosa": "Essential LPS pathway (also drugged at OM LptD by murepavadin).",
      "enterobacter": "Composite protein-substrate drugging template for Gram-negative discovery."
    },
    "medchemChecklist": [
      "Exploit composite protein + bound LPS substrate pockets rather than competing with millimolar ATP.",
      "Optimize zwitterionic tether geometry to avoid plasma lipoprotein sequestration and mammalian lysis.",
      "Assess in vivo virulence cost of lptF/lptG resistance mutations."
    ],
    "compounds": [
      {
        "id": "zosurabalpin",
        "cid": 148636827,
        "name": "Zosurabalpin (RG6006)",
        "chemClass": "Tethered Macrocyclic Peptide",
        "stage": "Phase I Clinical",
        "stageClass": "clinical",
        "mw": "791.0 Da",
        "clogp": "4.6",
        "psa": "209 \u00c5\u00b2",
        "smiles": "CN1[C@H](C(=O)NCC2=C(C=CC=C2SC3=C(CN[C@H](C(=O)N[C@H](C1=O)CCCCN)CCCN)C=CC=N3)C4=CC=C(C=C4)C(=O)O)CC5=CNC6=CC=CC=C65",
        "pubchemQuery": "Zosurabalpin",
        "sar": "First new CRAB antibiotic class in 50+ years; locks LPS inside Acinetobacter LptB2FGC, bypassing all \u03b2-lactamases."
      }
    ],
    "literature": [
      {
        "authors": "Zampaloni C et al.",
        "journal": "Nature",
        "year": 2024,
        "title": "A novel antibiotic class targeting the lipopolysaccharide transporter",
        "doi": "10.1038/s41586-023-06873-0",
        "takeaway": "Discovery and lead optimization of zosurabalpin demonstrating efficacy against CRAB sepsis and pneumonia."
      },
      {
        "authors": "Pahil KS et al.",
        "journal": "Nature",
        "year": 2024,
        "title": "A new antibiotic traps lipopolysaccharide in its intermembrane transporter",
        "doi": "10.1038/s41586-023-06799-7",
        "takeaway": "Cryo-EM structures (8Q9T/8Q9U) proving composite recognition of LptB2FGC + bound LPS."
      }
    ]
  },
  {
    "id": "bama",
    "moaId": "outer-membrane",
    "entities": [
      "k-pneumoniae",
      "a-baumannii",
      "p-aeruginosa",
      "enterobacter"
    ],
    "name": "BamA (Outer Membrane \u03b2-Barrel Insertase)",
    "gene": "bamA (yaeT)",
    "ec": "Omp85 Insertase",
    "validation": "Preclinical Validated",
    "validationClass": "preclinical",
    "pdbs": [
      "7NRE",
      "7NRI"
    ],
    "summary": "Surface-exposed outer-membrane insertase folding essential \u03b2-barrel proteins\u2014completely bypasses porin entry and cytoplasmic efflux!",
    "mechanismDetail": "Accessible from the extracellular face of the outer membrane; inhibitors mimic substrate \u03b2-strands to zip onto BamA strand \u03b21 and lock the lateral gate closed.",
    "entityNotes": {
      "k-pneumoniae": "Darobactin achieves potent CRE killing with zero efflux liability thanks to extracellular target exposure.",
      "p-aeruginosa": "Sidesteps MexAB-OprM efflux; synthetic darobactin analogs significantly improve anti-pseudomonal MICs.",
      "a-baumannii": "Essential OM foldase; \u03b21-strand variations require tailored analogs for potent CRAB activity.",
      "enterobacter": "Broadly vulnerable; BamA escape mutants typically suffer severe outer-membrane defects."
    },
    "medchemChecklist": [
      "Exploit extracellular accessibility: high MW (>800 Da) and polar peptides are fully permitted.",
      "Pre-organize backbone into an antiparallel \u03b2-strand zipper engaging BamA strand \u03b21.",
      "Explore synthetic small-molecule probes (MRL-494) alongside bicyclic RiPPs for scalable synthesis."
    ],
    "compounds": [
      {
        "id": "darobactin",
        "cid": 155899183,
        "name": "Darobactin A",
        "chemClass": "Bicyclic Heptapeptide (RiPP)",
        "stage": "Preclinical Lead",
        "stageClass": "preclinical",
        "mw": "966.0 Da",
        "clogp": "-2.4",
        "psa": "388 \u00c5\u00b2",
        "smiles": "C1[C@@H](C(=O)N[C@H](C(=O)N[C@H]2[C@@H](C3=CNC4=C3C=CC(=C4)[C@@H]([C@H](NC(=O)[C@@H](NC2=O)CO)C(=O)N[C@@H](CO)C(=O)N[C@@H](CC5=CC=CC=C5)C(=O)O)CCCN)OC6=CC=CC7=C6NC=C71)CC(=O)N)N",
        "pubchemQuery": "Darobactin",
        "sar": "Fused Trp1\u2013O\u2013Trp3 ether and Trp3\u2013C\u2013Lys5 C\u2013C rings rigidify the peptide into a \u03b2-strand mimetic locking BamA shut."
      },
      {
        "id": "mrl494",
        "cid": 146029710,
        "name": "MRL-494",
        "chemClass": "Small-Molecule BamA Inhibitor",
        "stage": "Preclinical Tool",
        "stageClass": "preclinical",
        "mw": "622.7 Da",
        "clogp": "-0.5",
        "psa": "281 \u00c5\u00b2",
        "smiles": "C1CC1C(CC(=O)N=C(N)N)NC2=NC(=NC(=N2)NC3CCC(CC3)NC(=O)CN4N=C(N=N4)C5=CC=C(C=C5)F)N=C(N)N",
        "pubchemQuery": "MRL-494",
        "sar": "Synthetic non-peptide small molecule demonstrating extracellular BamA inhibition and outer-membrane disruption."
      }
    ],
    "literature": [
      {
        "authors": "Imai Y et al.",
        "journal": "Nature",
        "year": 2019,
        "title": "A new antibiotic selectively kills Gram-negative pathogens",
        "doi": "10.1038/s41586-019-1791-1",
        "takeaway": "Discovery of darobactin validating surface-exposed BamA as a Gram-negative target."
      },
      {
        "authors": "Kaur H et al.",
        "journal": "Nature",
        "year": 2021,
        "title": "The antibiotic darobactin mimics a \u03b2-strand to inhibit outer membrane insertase",
        "doi": "10.1038/s41586-021-03455-w",
        "takeaway": "Cryo-EM and X-ray structures (7NRE/7NRI) of darobactin bound to the BamA lateral gate."
      }
    ]
  },
  {
    "id": "dna-gyrase",
    "moaId": "dna-replication",
    "entities": [
      "e-faecium",
      "s-aureus",
      "k-pneumoniae",
      "a-baumannii",
      "p-aeruginosa",
      "enterobacter"
    ],
    "name": "DNA Gyrase (GyrA / GyrB Subunits)",
    "gene": "gyrA \u00b7 gyrB",
    "ec": "EC 5.6.2.2",
    "validation": "Clinically Validated",
    "validationClass": "approved",
    "pdbs": [
      "2XCT",
      "6QTK",
      "4KFG"
    ],
    "summary": "Essential Type IIA topoisomerase introducing negative DNA supercoils; druggable via three distinct binding pockets (FQ, NBTI, GyrB ATPase).",
    "mechanismDetail": "Fluoroquinolones stabilize GyrA cleavage complexes via an Mg\u00b2\u207a-water bridge; NBTIs (gepotidacin) bind a distinct symmetric GyrA-DNA cleft; SPR719 blocks GyrB ATPase.",
    "entityNotes": {
      "s-aureus": "QRDR mutations drive widespread ciprofloxacin resistance\u2014making NBTIs (gepotidacin) and GyrB blockers (SPR719) vital MRSA strategies.",
      "e-faecium": "High clinical FQ resistance favors non-quinolone NBTIs and GyrB/ParE ATPase inhibitors.",
      "k-pneumoniae": "Gepotidacin retains CRE activity despite GyrA S83L mutations.",
      "a-baumannii": "Almost universally FQ-resistant; NBTIs must simultaneously evade AdeABC efflux.",
      "p-aeruginosa": "MexCD-OprJ efflux and GyrA T83I drive MDR; dual-target NBTIs are under active study.",
      "enterobacter": "Balanced dual GyrA + ParC engagement suppresses single-step resistance emergence."
    },
    "medchemChecklist": [
      "Target the NBTI dimer interface or GyrB ATPase pocket to bypass Ser83/Asp87 QRDR resistance.",
      "Balance DNA Gyrase + Topoisomerase IV IC50 within 3-fold to suppress resistance frequency (<10\u207b\u00b9\u2070).",
      "De-risk hERG K\u207a liability on basic NBTI linker amines early."
    ],
    "compounds": [
      {
        "id": "ciprofloxacin",
        "cid": 2764,
        "name": "Ciprofloxacin",
        "chemClass": "Fluoroquinolone",
        "stage": "FDA Approved",
        "stageClass": "approved",
        "mw": "331.3 Da",
        "clogp": "1.6",
        "psa": "75 \u00c5\u00b2",
        "smiles": "C1CC1N2C=C(C(=O)C3=CC(=C(C=C32)N4CCNCC4)F)C(=O)O",
        "pubchemQuery": "Ciprofloxacin",
        "sar": "C3/C4 keto-acid chelates Mg\u00b2\u207a to form a water-metal ion bridge stabilizing GyrA-DNA breaks."
      },
      {
        "id": "gepotidacin",
        "cid": 25101874,
        "name": "Gepotidacin",
        "chemClass": "Triazaacenaphthylene (NBTI)",
        "stage": "FDA Approved (2025)",
        "stageClass": "approved",
        "mw": "448.5 Da",
        "clogp": "1.1",
        "psa": "94 \u00c5\u00b2",
        "smiles": "C1CC2=CC(=NC=C2OC1)CNC3CCN(CC3)C[C@@H]4CN5C(=O)C=CC6=C5N4C(=O)C=N6",
        "pubchemQuery": "Gepotidacin",
        "sar": "First-in-class NBTI intercalating DNA while binding the GyrA dimer pocket, completely bypassing FQ resistance."
      },
      {
        "id": "spr719",
        "cid": 57524959,
        "name": "SPR719",
        "chemClass": "Aminobenzimidazole (GyrB)",
        "stage": "Phase I / II",
        "stageClass": "clinical",
        "mw": "428.5 Da",
        "clogp": "3.4",
        "psa": "125 \u00c5\u00b2",
        "smiles": "CCNC(=O)NC1=NC2=C(N1)C=C(C(=C2[C@H]3CCCO3)F)C4=CN=C(N=C4)C(C)(C)O",
        "pubchemQuery": "SPR719",
        "sar": "Competitively inhibits GyrB/ParE ATP hydrolysis via an ethyl-urea H-bond network to conserved Asp73."
      }
    ],
    "literature": [
      {
        "authors": "Bax BD et al.",
        "journal": "Nature",
        "year": 2010,
        "title": "Type IIA topoisomerase inhibition by a new class of antibacterial agents",
        "doi": "10.1038/nature09197",
        "takeaway": "Co-crystal structure (2XCT/NBTI) revealing the non-quinolone symmetric dimer cleft on GyrA-DNA."
      },
      {
        "authors": "Gibson EG et al.",
        "journal": "ACS Infectious Diseases",
        "year": 2019,
        "title": "Mechanism of Action of Gepotidacin against E. coli and S. aureus Type II Topoisomerases",
        "doi": "10.1021/acsinfecdis.9b00001",
        "takeaway": "Demonstrates balanced dual Gyrase/Topo IV inhibition overcoming QRDR resistance."
      }
    ]
  },
  {
    "id": "topo-iv",
    "moaId": "dna-replication",
    "entities": [
      "e-faecium",
      "s-aureus",
      "k-pneumoniae",
      "a-baumannii",
      "p-aeruginosa",
      "enterobacter"
    ],
    "name": "Topoisomerase IV (ParC / ParE)",
    "gene": "parC (grlA) \u00b7 parE (grlB)",
    "ec": "EC 5.6.2.2",
    "validation": "Clinically Validated",
    "validationClass": "approved",
    "pdbs": [
      "3RAE",
      "4Z2C"
    ],
    "summary": "Decatenates daughter chromosomes after replication; primary quinolone target in Gram-positives and essential dual-targeting co-target.",
    "mechanismDetail": "Homologous to DNA gyrase; anionic fluoroquinolones (delafloxacin) and spiropyrimidinetriones (zoliflodacin) engage ParC/ParE cleanly.",
    "entityNotes": {
      "s-aureus": "Primary Gram+ target (GrlA); delafloxacin\u2019s anionic profile gains ~10\u00d7 potency at acidic abscess/biofilm pH.",
      "e-faecium": "Spiropyrimidinetriones target ParE/GyrB independently of classic QRDR mutations.",
      "k-pneumoniae": "Essential secondary co-target to elevate mutant prevention concentration.",
      "a-baumannii": "Double GyrA/ParC mutations demand non-quinolone GyrB/ParE warheads.",
      "p-aeruginosa": "Dual targeting with GyrA lowers resistance selection.",
      "enterobacter": "Balanced GyrA/ParC potency curbs stepwise resistance."
    },
    "medchemChecklist": [
      "Optimize balanced IC50 across both DNA Gyrase and Topoisomerase IV.",
      "Consider anionic/weak-acid tuning (delafloxacin) for acidic infection microenvironments.",
      "Explore spiropyrimidinetrione warheads engaging GyrB/ParE without QRDR cross-resistance."
    ],
    "compounds": [
      {
        "id": "delafloxacin",
        "cid": 487101,
        "name": "Delafloxacin",
        "chemClass": "Anionic Fluoroquinolone",
        "stage": "FDA Approved",
        "stageClass": "approved",
        "mw": "440.8 Da",
        "clogp": "1.9",
        "psa": "122 \u00c5\u00b2",
        "smiles": "C1C(CN1C2=C(C=C3C(=C2Cl)N(C=C(C3=O)C(=O)O)C4=C(C=C(C(=N4)N)F)F)F)O",
        "pubchemQuery": "Delafloxacin",
        "sar": "Neutral C7 hydroxyazetidine confers uncharged state at acidic pH for boosted intracellular MRSA accumulation."
      },
      {
        "id": "zoliflodacin",
        "cid": 76685216,
        "name": "Zoliflodacin",
        "chemClass": "Spiropyrimidinetrione",
        "stage": "Phase III Completed",
        "stageClass": "clinical",
        "mw": "487.4 Da",
        "clogp": "1.2",
        "psa": "143 \u00c5\u00b2",
        "smiles": "C[C@@H]1CN2[C@H]([C@@H](O1)C)C3(CC4=CC5=C(C(=C42)F)ON=C5N6[C@H](COC6=O)C)C(=O)NC(=O)NC3=O",
        "pubchemQuery": "Zoliflodacin",
        "sar": "Binds GyrB/ParE TOPRIM domain in cleaved DNA complexes\u2014orthogonal to fluoroquinolone resistance."
      }
    ],
    "literature": [
      {
        "authors": "Aldred KJ, Kerns RJ, Osheroff N",
        "journal": "Biochemistry",
        "year": 2014,
        "title": "Mechanism of Quinolone Action and Resistance",
        "doi": "10.1021/bi5000564",
        "takeaway": "Definitive mechanistic review of the water-metal ion bridge and dual Gyrase/Topo IV design."
      },
      {
        "authors": "Kern G et al.",
        "journal": "Antimicrobial Agents and Chemotherapy",
        "year": 2015,
        "title": "Inhibition of Neisseria gonorrhoeae and Gram-Positive Topoisomerases by Spiropyrimidinetriones",
        "doi": "10.1128/AAC.00523-15",
        "takeaway": "Demonstrates non-cross-resistant GyrB/ParE cleavage-complex stabilization."
      }
    ]
  },
  {
    "id": "50s-ptc",
    "moaId": "protein-synthesis",
    "entities": [
      "e-faecium",
      "s-aureus"
    ],
    "name": "50S Peptidyl Transferase Center (23S rRNA)",
    "gene": "rrl (23S rRNA)",
    "ec": "Ribosomal PTC Ribozyme",
    "validation": "Clinically Validated",
    "validationClass": "approved",
    "pdbs": [
      "3CPW",
      "5HL7"
    ],
    "summary": "Catalytic RNA core of the 50S ribosomal subunit; gold-standard oral and IV target for MRSA and VRE.",
    "mechanismDetail": "Oxazolidinones bind the 23S rRNA A-site PTC to prevent aminoacyl-tRNA positioning; pleuromutilins span both A- and P-sites.",
    "entityNotes": {
      "s-aureus": "Linezolid and tedizolid are cornerstone oral/IV anti-MRSA agents; tedizolid\u2019s compact C5-CH2OH avoids steric clash with cfr A2503 methylation.",
      "e-faecium": "Primary oral treatment class for VRE; monitor optrA ABC-F protection and 23S rRNA G2576T mutations."
    },
    "medchemChecklist": [
      "Keep C5 substituent compact (CH2OH) to evade cfr-mediated A2503 methylation.",
      "Minimize human mitochondrial ribosome inhibition to prevent myelosuppression and neuropathy.",
      "Counter-screen MAO-A/B inhibition for oxazolidinone analogs."
    ],
    "compounds": [
      {
        "id": "linezolid",
        "cid": 441401,
        "name": "Linezolid",
        "chemClass": "Oxazolidinone",
        "stage": "FDA Approved",
        "stageClass": "approved",
        "mw": "337.4 Da",
        "clogp": "1.1",
        "psa": "71 \u00c5\u00b2",
        "smiles": "CC(=O)NC[C@H]1CN(C(=O)O1)C2=CC(=C(C=C2)N3CCOCC3)F",
        "pubchemQuery": "Linezolid",
        "sar": "Fluorophenyl B-ring stacks against 23S rRNA while S-C5-acetamidomethyl anchors in the A-site PTC."
      },
      {
        "id": "tedizolid",
        "cid": 11234049,
        "name": "Tedizolid",
        "chemClass": "2nd-Gen Oxazolidinone",
        "stage": "FDA Approved",
        "stageClass": "approved",
        "mw": "370.3 Da",
        "clogp": "1.4",
        "psa": "106 \u00c5\u00b2",
        "smiles": "CN1N=C(N=N1)C2=NC=C(C=C2)C3=C(C=C(C=C3)N4C[C@@H](OC4=O)CO)F",
        "pubchemQuery": "Tedizolid",
        "sar": "Pyridine-tetrazole C/D rings add two H-bonds while compact C5-CH2OH overcomes cfr-resistant MRSA."
      },
      {
        "id": "lefamulin",
        "cid": 58076382,
        "name": "Lefamulin",
        "chemClass": "Pleuromutilin",
        "stage": "FDA Approved",
        "stageClass": "approved",
        "mw": "507.7 Da",
        "clogp": "3.9",
        "psa": "110 \u00c5\u00b2",
        "smiles": "C[C@H]1[C@@H]([C@](C[C@H]([C@]2([C@H]3[C@@]1(CCC2C)CCC3=O)C)OC(=O)CS[C@@H]4CC[C@H](C[C@H]4O)N)(C)C=C)O",
        "pubchemQuery": "Lefamulin",
        "sar": "Tricyclic mutilin occupies the P-site while C14 side chain extends into the A-site with low cross-resistance."
      }
    ],
    "literature": [
      {
        "authors": "Wilson DN et al.",
        "journal": "PNAS",
        "year": 2008,
        "title": "The oxazolidinone antibiotics perturb the ribosomal peptidyl-transferase center and effect tRNA positioning",
        "doi": "10.1073/pnas.0804276105",
        "takeaway": "High-resolution 50S crystal structure (3CPW) defining exact linezolid 23S rRNA contacts."
      },
      {
        "authors": "Locke JB et al.",
        "journal": "Antimicrobial Agents and Chemotherapy",
        "year": 2010,
        "title": "Structure-Activity Relationships of Diverse Oxazolidinones for Linezolid-Resistant S. aureus",
        "doi": "10.1128/AAC.00763-10",
        "takeaway": "SAR demonstrating how C/D-ring extension and C5-CH2OH restore activity against cfr-positive MRSA."
      }
    ]
  },
  {
    "id": "30s-decoding",
    "moaId": "protein-synthesis",
    "entities": [
      "e-faecium",
      "s-aureus",
      "k-pneumoniae",
      "a-baumannii",
      "p-aeruginosa",
      "enterobacter"
    ],
    "name": "30S Ribosomal Subunit (16S rRNA A-Site)",
    "gene": "rrs (16S rRNA)",
    "ec": "Ribosomal Decoding Center",
    "validation": "Clinically Validated",
    "validationClass": "approved",
    "pdbs": [
      "4YHH",
      "5J7L"
    ],
    "summary": "Small ribosomal subunit governing mRNA decoding; targeted by fully synthetic fluorocyclines and AME-evading aminoglycosides.",
    "mechanismDetail": "Tetracyclines coordinate Mg\u00b2\u207a at helix 34 to block tRNA entry; aminoglycosides bind helix 44 to trigger lethal translational misreading.",
    "entityNotes": {
      "s-aureus": "Omadacycline and eravacycline evade Tet(K) efflux and Tet(M) ribosomal protection for oral/IV MRSA therapy.",
      "e-faecium": "Potent in vitro VRE activity independent of vanA/vanB resistance.",
      "k-pneumoniae": "Plazomicin neutralizes most AMEs; eravacycline covers KPC and NDM-1 CRE.",
      "a-baumannii": "Eravacycline delivers strong CRAB MICs (monitor AdeABC efflux overexpression).",
      "p-aeruginosa": "MexXY efflux defeats tetracyclines; aminoglycosides (plazomicin/amikacin) remain active.",
      "enterobacter": "Broadly susceptible to plazomicin and eravacycline regardless of AmpC/KPC."
    },
    "medchemChecklist": [
      "Exploit C7/C9 total-synthesis tetracycline diversification to defeat Tet(M) and Tet(A/B) efflux.",
      "Cap N1 and N6\u2032 positions on aminoglycosides (plazomicin) to block AAC/APH/ANT modifying enzymes.",
      "Watch 16S rRNA methyltransferases (ArmA/RmtB) co-carried on NDM-1 plasmids."
    ],
    "compounds": [
      {
        "id": "eravacycline",
        "cid": 54726192,
        "name": "Eravacycline",
        "chemClass": "Synthetic Fluorocycline",
        "stage": "FDA Approved",
        "stageClass": "approved",
        "mw": "558.6 Da",
        "clogp": "0.1",
        "psa": "194 \u00c5\u00b2",
        "smiles": "CN(C)[C@H]1[C@@H]2C[C@@H]3CC4=C(C=C(C(=C4C(=C3C(=O)[C@@]2(C(=C(C1=O)C(=O)N)O)O)O)O)NC(=O)CN5CCCC5)F",
        "pubchemQuery": "Eravacycline",
        "sar": "C7-fluoro and C9-pyrrolidinoacetamido boost 30S affinity 10-fold and evade Tet(M) & efflux."
      },
      {
        "id": "plazomicin",
        "cid": 42613186,
        "name": "Plazomicin",
        "chemClass": "Next-Gen Aminoglycoside",
        "stage": "FDA Approved",
        "stageClass": "approved",
        "mw": "592.7 Da",
        "clogp": "-5.4",
        "psa": "269 \u00c5\u00b2",
        "smiles": "C[C@@]1(CO[C@@H]([C@@H]([C@H]1NC)O)O[C@H]2[C@@H](C[C@@H]([C@H]([C@@H]2O)O[C@@H]3[C@@H](CC=C(O3)CNCCO)N)N)NC(=O)[C@H](CCN)O)O",
        "pubchemQuery": "Plazomicin",
        "sar": "Sisomicin engineered with N1-HABA and N6\u2032-hydroxyethyl blocking clinically prevalent AMEs."
      },
      {
        "id": "omadacycline",
        "cid": 54697325,
        "name": "Omadacycline",
        "chemClass": "Aminomethylcycline",
        "stage": "FDA Approved",
        "stageClass": "approved",
        "mw": "556.7 Da",
        "clogp": "1.2",
        "psa": "177 \u00c5\u00b2",
        "smiles": "CC(C)(C)CNCC1=CC(=C2C[C@H]3C[C@H]4[C@@H](C(=O)C(=C([C@]4(C(=O)C3=C(C2=C1O)O)O)O)C(=O)N)N(C)C)N(C)C",
        "pubchemQuery": "Omadacycline",
        "sar": "C9-neopentylaminomethyl enables oral bioavailability alongside MRSA, VRE, and CRE coverage."
      }
    ],
    "literature": [
      {
        "authors": "Zhanel GG et al.",
        "journal": "Drugs",
        "year": 2016,
        "title": "Eravacycline: A Novel Fluorocycline for Complicated Intra-Abdominal Infections",
        "doi": "10.1007/s40265-016-0564-9",
        "takeaway": "Reviews synthetic fluorocycline SAR across CRE, CRAB, MRSA, and VRE."
      },
      {
        "authors": "Krause KM et al.",
        "journal": "Cold Spring Harbor Perspectives in Medicine",
        "year": 2016,
        "title": "Aminoglycosides: An Overview",
        "doi": "10.1101/cshperspect.a027029",
        "takeaway": "Structure-guided engineering of plazomicin overcoming enzymatic aminoglycoside resistance."
      }
    ]
  },
  {
    "id": "leurs",
    "moaId": "protein-synthesis",
    "entities": [
      "k-pneumoniae",
      "a-baumannii",
      "p-aeruginosa",
      "enterobacter"
    ],
    "name": "Leucyl-tRNA Synthetase (LeuRS Editing Site)",
    "gene": "leuS",
    "ec": "EC 6.1.1.4",
    "validation": "Phase II Clinical",
    "validationClass": "clinical",
    "pdbs": [
      "4AQ7",
      "5AGT"
    ],
    "summary": "Essential enzyme charging tRNA^Leu; vulnerable to covalent boron-mediated tRNA trapping in its editing domain (OBORT).",
    "mechanismDetail": "Benzoxaboroles form a covalent spiroboronate adduct with the 2\u2032,3\u2032-cis-diol of tRNA^Leu terminal A76 inside the LeuRS editing pocket.",
    "entityNotes": {
      "k-pneumoniae": "Sub-\u00b5g/mL CRE potency; monotherapy selected editing-site mutants quickly in Phase II.",
      "p-aeruginosa": "Compact MW (237 Da) + primary amine enables strong P. aeruginosa accumulation.",
      "a-baumannii": "Model eNTRy-compliant boron heterocycle for Gram-negative intracellular exposure.",
      "enterobacter": "Potent initial killing; combination or synthetic-site strategies aim to suppress escape."
    },
    "medchemChecklist": [
      "Use S-3-aminomethyl benzoxaborole for eNTRy-compliant Gram-negative accumulation.",
      "Mitigate single-step editing-domain escape (leuS D345/T247) via combinations or dual-site designs."
    ],
    "compounds": [
      {
        "id": "epetraborole",
        "cid": 46836890,
        "name": "Epetraborole (GSK2251052)",
        "chemClass": "3-Aminomethyl Benzoxaborole",
        "stage": "Phase II Clinical",
        "stageClass": "clinical",
        "mw": "237.1 Da",
        "clogp": "-0.8",
        "psa": "85 \u00c5\u00b2",
        "smiles": "B1(C2=C(C=CC=C2OCCCO)[C@H](O1)CN)O",
        "pubchemQuery": "Epetraborole",
        "sar": "Forms covalent OBORT boron-tRNA adduct in LeuRS editing site; compact primary amine drives Gram-negative entry."
      }
    ],
    "literature": [
      {
        "authors": "Hernandez V et al.",
        "journal": "Antimicrobial Agents and Chemotherapy",
        "year": 2013,
        "title": "Discovery of a Novel Class of Boron-Based Antibacterials with Activity against Gram-Negative Bacteria",
        "doi": "10.1128/AAC.02058-12",
        "takeaway": "Discovery and crystal structure (4AQ7) of epetraborole targeting Gram-negative LeuRS."
      },
      {
        "authors": "Rock FL et al.",
        "journal": "Science",
        "year": 2007,
        "title": "An Antifungal Agent Inhibits an Aminoacyl-tRNA Synthetase by Trapping tRNA in the Editing Site",
        "doi": "10.1126/science.1142189",
        "takeaway": "Original mechanistic discovery of the OBORT oxaborole tRNA-trapping mechanism."
      }
    ]
  },
  {
    "id": "rnap",
    "moaId": "rna-transcription",
    "entities": [
      "e-faecium",
      "s-aureus",
      "k-pneumoniae",
      "a-baumannii",
      "p-aeruginosa",
      "enterobacter"
    ],
    "name": "DNA-Dependent RNA Polymerase (RpoB)",
    "gene": "rpoB \u00b7 rpoC",
    "ec": "EC 2.7.7.6",
    "validation": "Clinically Validated",
    "validationClass": "approved",
    "pdbs": [
      "1I6V",
      "6FBV"
    ],
    "summary": "Core bacterial transcription engine with two orthogonal druggable pockets (Rifampicin exit channel & Switch region).",
    "mechanismDetail": "Rifampicin sterically blocks nascent RNA elongation beyond 2\u20133 nt; fidaxomicin locks the RNAP clamp switch region open to prevent promoter melting.",
    "entityNotes": {
      "s-aureus": "Unmatched prosthetic-joint MRSA biofilm penetration; always combine with a partner drug to prevent rapid rpoB mutation.",
      "e-faecium": "Adjunctive biofilm option; switch-region binders avoid rpoB cross-resistance.",
      "a-baumannii": "Synergizes with OM-permeabilizing polymyxins against CRAB.",
      "k-pneumoniae": "Porin size exclusion limits bulky ansamycins (~823 Da); lower-MW switch-region chemotypes are sought.",
      "p-aeruginosa": "Poor OM entry for parent rifampicin; siderophore-rifamycin conjugates are active leads.",
      "enterobacter": "Compact switch-region binders (<500 Da) offer a fresh Gram-negative transcription entry point."
    },
    "medchemChecklist": [
      "Target the RNAP switch region (fidaxomicin site) to bypass prevalent clinical rpoB mutations.",
      "Eliminate human PXR/CYP3A4 induction liability seen with parent rifampicin.",
      "Reduce MW < 550 Da or add OM carrier for Gram-negative penetration."
    ],
    "compounds": [
      {
        "id": "rifampicin",
        "cid": 135398735,
        "name": "Rifampicin",
        "chemClass": "Naphthalenic Ansamycin",
        "stage": "FDA Approved",
        "stageClass": "approved",
        "mw": "823.0 Da",
        "clogp": "4.3",
        "psa": "220 \u00c5\u00b2",
        "smiles": "C[C@H]1/C=C/C=C(\\C(=O)NC2=C(C(=C3C(=C2O)C(=C(C4=C3C(=O)[C@](O4)(O/C=C/[C@@H]([C@H]([C@H]([C@@H]([C@@H]([C@@H]([C@H]1O)C)O)C)OC(=O)C)C)OC)C)C)O)O)/C=N/N5CCN(CC5)C)/C",
        "pubchemQuery": "Rifampicin",
        "sar": "C1/C8/C21/C23 hydroxyls anchor in RpoB to sterically block RNA elongation; premier biofilm penetrant."
      },
      {
        "id": "fidaxomicin",
        "cid": 10034073,
        "name": "Fidaxomicin",
        "chemClass": "Tiacumicin Macrolactone",
        "stage": "FDA Approved",
        "stageClass": "approved",
        "mw": "1058.1 Da",
        "clogp": "6.2",
        "psa": "267 \u00c5\u00b2",
        "smiles": "CC[C@H]1/C=C(/[C@H](C/C=C/C=C(/C(=O)O[C@@H](C/C=C(/C=C(/[C@@H]1O[C@H]2[C@H]([C@H]([C@@H](C(O2)(C)C)OC(=O)C(C)C)O)O)\\C)\\C)[C@@H](C)O)\\CO[C@H]3[C@H]([C@H]([C@@H]([C@H](O3)C)OC(=O)C4=C(C(=C(C(=C4O)Cl)O)Cl)CC)O)OC)O)\\C",
        "pubchemQuery": "Fidaxomicin",
        "sar": "Locks the RNAP clamp switch region outside the rifampicin pocket\u2014no cross-resistance with rpoB mutants."
      }
    ],
    "literature": [
      {
        "authors": "Campbell EA et al.",
        "journal": "Cell",
        "year": 2001,
        "title": "Structural Mechanism for Rifampicin Inhibition of Bacterial RNA Polymerase",
        "doi": "10.1016/S0092-8674(01)00286-0",
        "takeaway": "Classic crystal structure (1I6V) defining steric occlusion in the RNAP \u03b2-subunit."
      },
      {
        "authors": "Lin W et al.",
        "journal": "Molecular Cell",
        "year": 2018,
        "title": "Structural Basis of Transcription Inhibition by Fidaxomicin",
        "doi": "10.1016/j.molcel.2018.02.026",
        "takeaway": "Cryo-EM structure (6FBV) validating the RNAP clamp switch region."
      }
    ]
  },
  {
    "id": "dhfr",
    "moaId": "metabolic-pathways",
    "entities": [
      "e-faecium",
      "s-aureus",
      "k-pneumoniae",
      "a-baumannii",
      "p-aeruginosa",
      "enterobacter"
    ],
    "name": "Dihydrofolate Reductase (DHFR)",
    "gene": "folA (dfrA/dfrB)",
    "ec": "EC 1.5.1.3",
    "validation": "Clinically Validated",
    "validationClass": "approved",
    "pdbs": [
      "3SRQ",
      "2W9H"
    ],
    "summary": "Essential NADPH-dependent reductase supplying tetrahydrofolate for bacterial thymidylate and purine synthesis.",
    "mechanismDetail": "2,4-Diaminopyrimidines form a tight salt bridge with conserved Asp27 with >10,000-fold selectivity over human DHFR.",
    "entityNotes": {
      "s-aureus": "Mainstay oral community MRSA target; iclaprim\u2019s chromene ring overcomes clinical F98Y resistance.",
      "e-faecium": "Caution: exogenous thymidine scavenging can bypass antifolate blockade in Enterococci.",
      "k-pneumoniae": "Plasmid dfrA isoforms drive resistance in CRE; propargyl-linked antifolates target dfrA variants.",
      "a-baumannii": "Compact <360 Da scaffold attractive for Gram-negative optimization.",
      "p-aeruginosa": "MexAB-OprM efflux limits parent trimethoprim.",
      "enterobacter": "Useful oral step-down target when plasmid dfrA is absent."
    },
    "medchemChecklist": [
      "Design hydrophobic tail contacts overcoming MRSA F98Y and plasmid dfrA isoforms.",
      "Maintain >1,000\u00d7 selectivity over human DHFR.",
      "Verify antibacterial potency in physiological thymidine-supplemented media."
    ],
    "compounds": [
      {
        "id": "trimethoprim",
        "cid": 5578,
        "name": "Trimethoprim",
        "chemClass": "2,4-Diaminopyrimidine",
        "stage": "FDA Approved",
        "stageClass": "approved",
        "mw": "290.3 Da",
        "clogp": "1.3",
        "psa": "106 \u00c5\u00b2",
        "smiles": "COC1=CC(=CC(=C1OC)OC)CC2=CN=C(N=C2N)N",
        "pubchemQuery": "Trimethoprim",
        "sar": "Compact orally bioavailable bacterial DHFR inhibitor synergizing with sulfamethoxazole."
      },
      {
        "id": "iclaprim",
        "cid": 213043,
        "name": "Iclaprim",
        "chemClass": "Chromene Diaminopyrimidine",
        "stage": "Phase III Completed",
        "stageClass": "clinical",
        "mw": "354.4 Da",
        "clogp": "2.4",
        "psa": "106 \u00c5\u00b2",
        "smiles": "COC1=C(C2=C(C=CC(O2)C3CC3)C(=C1)CC4=CN=C(N=C4N)N)OC",
        "pubchemQuery": "Iclaprim",
        "sar": "Cyclopropyl-chromene establishes hydrophobic contacts restoring nanomolar potency against F98Y MRSA."
      }
    ],
    "literature": [
      {
        "authors": "Oefner C et al.",
        "journal": "Journal of Molecular Biology",
        "year": 2009,
        "title": "Increased Hydrophobic Interactions of Iclaprim with S. aureus DHFR",
        "doi": "10.1016/j.jmb.2009.03.005",
        "takeaway": "Crystal structure (3SRQ) explaining how iclaprim defeats the F98Y MRSA resistance mutation."
      },
      {
        "authors": "Hawser S et al.",
        "journal": "Biochemical Pharmacology",
        "year": 2006,
        "title": "Dihydrofolate reductase inhibitors as antibacterial agents",
        "doi": "10.1016/j.bcp.2005.10.052",
        "takeaway": "Medicinal chemistry overview of bacterial vs human DHFR selectivity."
      }
    ]
  },
  {
    "id": "fabi",
    "moaId": "metabolic-pathways",
    "entities": [
      "e-faecium",
      "s-aureus",
      "k-pneumoniae",
      "a-baumannii",
      "p-aeruginosa",
      "enterobacter"
    ],
    "name": "FabI (Enoyl-ACP Reductase, FAS-II)",
    "gene": "fabI",
    "ec": "EC 1.3.1.9",
    "validation": "Phase II Clinical",
    "validationClass": "clinical",
    "pdbs": [
      "4FS3",
      "4CV1"
    ],
    "summary": "Rate-limiting reductase of bacterial Type II fatty acid synthesis (FAS-II) enabling microbiome-sparing narrow-spectrum discovery.",
    "mechanismDetail": "Forms a tight ternary complex with NAD(P)\u207a via \u03c0-stacking and a cis-amide H-bond network to Tyr157 and cofactor ribose 2\u2032-OH.",
    "entityNotes": {
      "s-aureus": "Gold-standard narrow-spectrum MRSA target! S. aureus lacks FabK/FabL backup; afabicin spares gut commensals.",
      "e-faecium": "Not viable for VRE: Enterococcus carries FabK bypass isozyme and scavenges exogenous fatty acids.",
      "a-baumannii": "Sole enoyl-ACP reductase\u2014viable with eNTRy primary-amine engineering (fabimycin strategy).",
      "k-pneumoniae": "Essential in Enterobacterales; primary-amine FabI analogs unlock potent CRE killing.",
      "p-aeruginosa": "Carries FabV bypass isozyme conferring intrinsic resistance to FabI-only drugs.",
      "enterobacter": "Relies on FabI; susceptible to eNTRy-guided FabI scaffolds."
    },
    "medchemChecklist": [
      "Confirm pathogen lacks FabK (Enterococcus) or FabV (P. aeruginosa) bypass isozymes.",
      "Use cis-amide/pyridone motif + prodrug solubility for narrow-spectrum MRSA therapy.",
      "Append primary amine (eNTRy rules) for Gram-negative Enterobacterales & CRAB accumulation."
    ],
    "compounds": [
      {
        "id": "afabicin",
        "cid": 10407120,
        "name": "Afabicin (AFN-1252)",
        "chemClass": "Naphthyridinone Acrylamide",
        "stage": "Phase II Clinical",
        "stageClass": "clinical",
        "mw": "375.4 Da",
        "clogp": "3.7",
        "psa": "75 \u00c5\u00b2",
        "smiles": "CC1=C(OC2=CC=CC=C12)CN(C)C(=O)/C=C/C3=CC4=C(NC(=O)CC4)N=C3",
        "pubchemQuery": "AFN-1252",
        "sar": "Picomolar S. aureus-selective FabI inhibitor sparing the gut microbiome (dosed as phosphonooxymethyl prodrug)."
      },
      {
        "id": "cg400549",
        "cid": 11844916,
        "name": "CG400549",
        "chemClass": "2-Pyridone Diphenyl Ether",
        "stage": "Phase IIa Completed",
        "stageClass": "clinical",
        "mw": "340.4 Da",
        "clogp": "3.5",
        "psa": "57 \u00c5\u00b2",
        "smiles": "CC1=C(C=CC=C1N)CN2C=CC(=CC2=O)OCCC3=CC=CS3",
        "pubchemQuery": "CG400549",
        "sar": "2-Pyridone mimics triclosan H-bonding with superior metabolic stability and oral anti-MRSA activity."
      }
    ],
    "literature": [
      {
        "authors": "Kaplan N et al.",
        "journal": "Antimicrobial Agents and Chemotherapy",
        "year": 2012,
        "title": "Mode of Action and In Vivo Efficacy of AFN-1252, a Selective Antistaphylococcal FabI Inhibitor",
        "doi": "10.1128/AAC.01411-12",
        "takeaway": "Validates FabI in vivo efficacy for MRSA and microbiome-sparing profile."
      },
      {
        "authors": "Yao J, Rock CO",
        "journal": "Biochimica et Biophysica Acta",
        "year": 2017,
        "title": "Bacterial fatty acid metabolism in modern antibiotic discovery",
        "doi": "10.1016/j.bbalip.2016.09.014",
        "takeaway": "Essential guide mapping FabI vs FabK/FabV essentiality across ESKAPE pathogens."
      }
    ]
  },
  {
    "id": "pg-membrane",
    "moaId": "cell-membrane",
    "entities": [
      "e-faecium",
      "s-aureus"
    ],
    "name": "Phosphatidylglycerol / Lipid II Membrane Domain",
    "gene": "pgsA / mprF microdomain",
    "ec": "Membrane Complex",
    "validation": "Clinically Validated",
    "validationClass": "approved",
    "pdbs": [
      "1XT7"
    ],
    "summary": "Anionic PG-rich septal domains of the Gram-positive cytoplasmic membrane organizing cell-wall assembly and membrane potential.",
    "mechanismDetail": "Ca\u00b2\u207a-daptomycin forms a tripartite complex with PG and Lipid II, delocalizing synthesis machinery and triggering rapid K\u207a efflux.",
    "entityNotes": {
      "s-aureus": "Rapid bactericidal MRSA bacteremia & endocarditis therapy (inactivated by lung surfactant); watch mprF lysyl-PG mutations.",
      "e-faecium": "High-dose frontline bactericidal option for VRE bacteremia; monitor LiaFSR stress mutations."
    },
    "medchemChecklist": [
      "Tune C8\u2013C12 acyl tail to avoid pulmonary surfactant inactivation and myopathy.",
      "Exploit \u03b2-lactam seesaw synergy to increase negative membrane charge in mprF mutants."
    ],
    "compounds": [
      {
        "id": "daptomycin",
        "cid": 21585658,
        "name": "Daptomycin",
        "chemClass": "Ca\u00b2\u207a Cyclic Lipopeptide",
        "stage": "FDA Approved",
        "stageClass": "approved",
        "mw": "1620.7 Da",
        "clogp": "-5.6",
        "psa": "702 \u00c5\u00b2",
        "smiles": "CCCCCCCCCC(=O)N[C@@H](CC1=CNC2=CC=CC=C21)C(=O)N[C@H](CC(=O)N)C(=O)N[C@@H](CC(=O)O)C(=O)N[C@H]3[C@H](OC(=O)[C@@H](NC(=O)[C@@H](NC(=O)[C@H](NC(=O)CNC(=O)[C@@H](NC(=O)[C@H](NC(=O)[C@@H](NC(=O)[C@@H](NC(=O)CNC3=O)CCCN)CC(=O)O)C)CC(=O)O)CO)[C@H](C)CC(=O)O)CC(=O)C4=CC=CC=C4N)C",
        "pubchemQuery": "Daptomycin",
        "sar": "Ca\u00b2\u207a binding triggers oligomerization and tripartite PG/Lipid II targeting at the division septum."
      }
    ],
    "literature": [
      {
        "authors": "Grein F et al.",
        "journal": "Nature Communications",
        "year": 2020,
        "title": "Ca\u00b2\u207a-Daptomycin targets cell wall biosynthesis via a tripartite complex with undecaprenyl-coupled intermediates",
        "doi": "10.1038/s41467-020-15257-1",
        "takeaway": "Proved stoichiometric tripartite complex formation between daptomycin, PG, and Lipid II."
      }
    ]
  },
  {
    "id": "lepb",
    "moaId": "cell-membrane",
    "entities": [
      "e-faecium",
      "s-aureus",
      "k-pneumoniae",
      "a-baumannii",
      "p-aeruginosa",
      "enterobacter"
    ],
    "name": "Type I Signal Peptidase (LepB / SpsB)",
    "gene": "lepB \u00b7 spsB",
    "ec": "EC 3.4.21.89",
    "validation": "Preclinical Validated",
    "validationClass": "preclinical",
    "pdbs": [
      "6B88"
    ],
    "summary": "Essential Ser-Lys dyad signal peptidase facing the periplasm/exterior\u2014zero inner-membrane penetration needed.",
    "mechanismDetail": "Optimized synthetic arylomycins (G0775) combine poly-cationic OM-entry tails with a reversible covalent Ser90-reactive nitrile warhead.",
    "entityNotes": {
      "k-pneumoniae": "G0775 reaches MICs down to 0.125 \u00b5g/mL against MDR/CRE K. pneumoniae.",
      "a-baumannii": "Active against pan-resistant CRAB via self-promoted OM uptake.",
      "p-aeruginosa": "Low-\u00b5g/mL MDR P. aeruginosa potency with reduced cytoplasmic efflux exposure.",
      "enterobacter": "Broadly susceptible; monitor spontaneous lepB resistance frequency.",
      "s-aureus": "SpsB is essential in MRSA and accessible directly through thick peptidoglycan.",
      "e-faecium": "Conserved non-cross-resistant MoA for VRE."
    },
    "medchemChecklist": [
      "Exploit periplasmic active-site topology (only outer membrane must be crossed).",
      "Pair reversible aminoacetonitrile warhead with balanced cationic OM-entry amines."
    ],
    "compounds": [
      {
        "id": "g0775",
        "cid": 134827876,
        "name": "G0775",
        "chemClass": "Optimized Synthetic Arylomycin",
        "stage": "Preclinical Breakthrough",
        "stageClass": "preclinical",
        "mw": "890.1 Da",
        "clogp": "1.9",
        "psa": "283 \u00c5\u00b2",
        "smiles": "C[C@H]1C(=O)N[C@@H](CC2=CC(=C(C=C2)OCCN)C3=C(C=CC(=C3)[C@@H](C(=O)N1)N(C)C(=O)[C@H](CCN)NC(=O)C4=CN=C(N=C4C)C5=CC=C(C=C5)C(C)(C)C)OCCN)C(=O)NCC#N",
        "pubchemQuery": "G0775",
        "sar": "Re-engineered macrocyclic biaryl arylomycin adding a Ser90-reactive nitrile and cationic amines for broad ESKAPE killing."
      }
    ],
    "literature": [
      {
        "authors": "Smith PA et al.",
        "journal": "Nature",
        "year": 2018,
        "title": "Optimized arylomycins are a new class of Gram-negative antibiotics",
        "doi": "10.1038/s41586-018-0483-6",
        "takeaway": "Landmark Genentech study showing how rational OM engineering created broad-spectrum G0775 (PDB 6B88)."
      }
    ]
  },
  {
    "id": "lps-lipid-a",
    "moaId": "cell-membrane",
    "entities": [
      "k-pneumoniae",
      "a-baumannii",
      "p-aeruginosa",
      "enterobacter"
    ],
    "name": "Outer Membrane Lipid A Phosphates",
    "gene": "LPS Outer Leaflet (pmrAB / mcr-1)",
    "ec": "Electrostatic Membrane Target",
    "validation": "Clinically Validated",
    "validationClass": "approved",
    "pdbs": [
      "1N67"
    ],
    "summary": "Negatively charged Lipid A phosphates cross-bridged by Mg\u00b2\u207a/Ca\u00b2\u207a stabilizing the Gram-negative outer membrane.",
    "mechanismDetail": "Cationic polymyxin analogs displace divalent cations via Dab\u207a side chains to permeabilize outer and inner membranes.",
    "entityNotes": {
      "a-baumannii": "Salvage cornerstone for CRAB; next-gen SPR206 dramatically widens the renal therapeutic index.",
      "k-pneumoniae": "Retains bactericidal CRE killing; watch mgrB inactivation and plasmid mcr-1 modification.",
      "p-aeruginosa": "Rapidly bactericidal against XDR P. aeruginosa regardless of efflux status.",
      "enterobacter": "Active against CRE; monitor PhoPQ/PmrAB heteroresistance."
    },
    "medchemChecklist": [
      "Modify N-terminal acyl tail (aryl-amine) to reduce renal proximal tubule accumulation.",
      "Test against mcr-1 and pmrB clinical isolates."
    ],
    "compounds": [
      {
        "id": "spr206",
        "cid": 139600308,
        "name": "SPR206",
        "chemClass": "Next-Gen Polymyxin Analog",
        "stage": "Phase I Completed",
        "stageClass": "clinical",
        "mw": "1144.8 Da",
        "clogp": "-5.3",
        "psa": "462 \u00c5\u00b2",
        "smiles": "C[C@H]([C@H]1C(=O)NCC[C@@H](C(=O)N[C@H](C(=O)N[C@@H](C(=O)N[C@H](C(=O)N[C@H](C(=O)N[C@H](C(=O)N1)CCN)CCN)CC(C)C)CC2=CC=CC=C2)CCN)NC(=O)[C@H](CN)NC(=O)[C@H]([C@@H](C)O)NC(=O)C[C@H](CN)C3=CC(=CC=C3)Cl)O",
        "pubchemQuery": "SPR206",
        "sar": "\u03b2-Branched aminomethyl-chlorophenyl N-terminus slashes nephrotoxicity while keeping potent CRAB/CRE killing."
      }
    ],
    "literature": [
      {
        "authors": "Brown P et al.",
        "journal": "ACS Infectious Diseases",
        "year": 2019,
        "title": "Design of Next-Generation Polymyxins with Lower Toxicity: The Discovery of SPR206",
        "doi": "10.1021/acsinfecdis.9b00217",
        "takeaway": "Structure-toxicity optimization decoupling Gram-negative potency from polymyxin nephrotoxicity."
      }
    ]
  },
  {
    "id": "fks1-glucan",
    "moaId": "fungal-cell-wall",
    "entities": [
      "c-neoformans",
      "c-auris",
      "c-albicans",
      "a-fumigatus"
    ],
    "name": "\u03b2-1,3-D-Glucan Synthase (Fks1)",
    "gene": "FKS1 \u00b7 FKS2",
    "ec": "EC 2.4.1.34",
    "validation": "Clinically Validated",
    "validationClass": "approved",
    "pdbs": [
      "8JZN",
      "8WL6",
      "7XE4"
    ],
    "summary": "Transmembrane fungal glycosyltransferase synthesizing the load-bearing \u03b2-1,3-glucan mesh of the fungal cell wall; completely absent in humans.",
    "mechanismDetail": "Echinocandins (caspofungin, micafungin, rezafungin) and first-in-class oral triterpenoids (ibrexafungerp) bind distinct/partially overlapping transmembrane hotspot sites on Fks1, triggering osmotic wall lysis.",
    "entityNotes": {
      "c-auris": "First-line clinical target for MDR C. auris! Ibrexafungerp retains activity against many FKS1 hotspot mutations that confer echinocandin resistance.",
      "c-albicans": "Gold-standard fungicidal target for invasive candidiasis; rezafungin enables once-weekly IV dosing and ibrexafungerp provides oral step-down.",
      "a-fumigatus": "Fungistatic (causes hyphal-tip lysis and blunting); useful in salvage or combination therapy for azole-resistant invasive aspergillosis.",
      "c-neoformans": "Important caveat: C. neoformans is intrinsically resistant to echinocandins despite encoding essential FKS1\u2014requiring alternative targets (Gwt1, CYP51, polyenes)."
    },
    "medchemChecklist": [
      "Target non-overlapping Fks1 transmembrane helices (triterpenoid site) to retain activity against echinocandin-resistant FKS1 S645P/F641S hotspots.",
      "Optimize oral bioavailability (ibrexafungerp) or extended half-life via choline-ether stabilization (rezafungin) to avoid daily IV infusions.",
      "Evaluate fungicidal vs fungistatic endpoints separately in yeasts vs filamentous molds."
    ],
    "compounds": [
      {
        "id": "ibrexafungerp",
        "cid": 46871657,
        "name": "Ibrexafungerp",
        "chemClass": "Triterpenoid Glucan Synthase Inhibitor",
        "stage": "FDA Approved",
        "stageClass": "approved",
        "mw": "730.1 Da",
        "clogp": "8.6",
        "psa": "125 \u00c5\u00b2",
        "smiles": "C[C@H](C(C)C)[C@]1(CC[C@@]2([C@H]3CC[C@H]4[C@]5(COC[C@]4(C3=CC[C@]2([C@@H]1C(=O)O)C)C[C@H]([C@@H]5OC[C@@](C)(C(C)(C)C)N)N6C(=NC=N6)C7=CC=NC=C7)C)C)C",
        "pubchemQuery": "Ibrexafungerp",
        "sar": "First-in-class orally bioavailable enfumafungin-derived Fks1 inhibitor active against many echinocandin-resistant C. auris and C. albicans."
      },
      {
        "id": "rezafungin",
        "cid": 78318119,
        "name": "Rezafungin",
        "chemClass": "Next-Gen Long-Acting Echinocandin",
        "stage": "FDA Approved",
        "stageClass": "approved",
        "mw": "1226.4 Da",
        "clogp": "-0.2",
        "psa": "366 \u00c5\u00b2",
        "smiles": "CCCCCOC1=CC=C(C=C1)C2=CC=C(C=C2)C3=CC=C(C=C3)C(=O)N[C@H]4C[C@H]([C@H](NC(=O)[C@@H]5[C@H]([C@H](CN5C(=O)[C@@H](NC(=O)[C@@H](NC(=O)[C@@H]6C[C@H](CN6C(=O)[C@@H](NC4=O)[C@@H](C)O)O)[C@@H]([C@H](C7=CC=C(C=C7)O)O)O)[C@@H](C)O)C)O)OCC[N+](C)(C)C)O",
        "pubchemQuery": "Rezafungin",
        "sar": "Choline-ether modification at C5 ornithine eliminates chemical ring-opening degradation, extending t1/2 to ~133 hours for once-weekly dosing."
      },
      {
        "id": "caspofungin",
        "cid": 16119814,
        "name": "Caspofungin",
        "chemClass": "Cyclic Lipohexapeptide Echinocandin",
        "stage": "FDA Approved",
        "stageClass": "approved",
        "mw": "1093.3 Da",
        "clogp": "-3.3",
        "psa": "412 \u00c5\u00b2",
        "smiles": "CC[C@H](C)C[C@H](C)CCCCCCCCC(=O)N[C@H]1C[C@H]([C@H](NC(=O)[C@@H]2[C@H](CCN2C(=O)[C@@H](NC(=O)[C@@H](NC(=O)[C@@H]3C[C@H](CN3C(=O)[C@@H](NC1=O)[C@@H](C)O)O)[C@@H]([C@H](C4=CC=C(C=C4)O)O)O)[C@@H](CCN)O)O)NCCN)O",
        "pubchemQuery": "Caspofungin",
        "sar": "Foundational IV echinocandin non-competitively inhibiting Fks1 \u03b2-1,3-glucan polymerization."
      },
      {
        "id": "micafungin",
        "cid": 477468,
        "name": "Micafungin",
        "chemClass": "Sulfated Echinocandin",
        "stage": "FDA Approved",
        "stageClass": "approved",
        "mw": "1270.3 Da",
        "clogp": "-3.9",
        "psa": "510 \u00c5\u00b2",
        "smiles": "CCCCCOC1=CC=C(C=C1)C2=CC(=NO2)C3=CC=C(C=C3)C(=O)N[C@H]4C[C@H]([C@H](NC(=O)[C@@H]5[C@H]([C@H](CN5C(=O)[C@@H](NC(=O)[C@@H](NC(=O)[C@@H]6C[C@H](CN6C(=O)[C@@H](NC4=O)[C@@H](C)O)O)[C@@H]([C@H](C7=CC(=C(C=C7)O)OS(=O)(=O)O)O)O)[C@@H](CC(=O)N)O)C)O)O)O",
        "pubchemQuery": "Micafungin",
        "sar": "Water-soluble sulfated lipopeptide with broad Candida fungicidal potency and low CYP drug-drug interactions."
      }
    ],
    "literature": [
      {
        "authors": "Hu X et al.",
        "journal": "Nature",
        "year": 2023,
        "title": "Structural and mechanistic insights into fungal \u03b2-1,3-glucan synthase FKS1",
        "doi": "10.1038/s41586-023-05856-5",
        "takeaway": "Cryo-EM architecture of fungal Fks1 (PDB 7XE4/8JZN) mapping echinocandin resistance hotspots in the transmembrane lipid interface."
      },
      {
        "authors": "Davis MR et al.",
        "journal": "Journal of Antimicrobial Chemotherapy",
        "year": 2020,
        "title": "Ibrexafungerp: a novel oral glucan synthase inhibitor",
        "doi": "10.1093/jac/dkz515",
        "takeaway": "Profiles ibrexafungerp\u2019s distinct Fks1 binding mode and potency against MDR C. auris and FKS1-mutant Candida."
      }
    ]
  },
  {
    "id": "gwt1",
    "moaId": "fungal-cell-wall",
    "entities": [
      "c-neoformans",
      "c-auris",
      "c-albicans",
      "a-fumigatus"
    ],
    "name": "Gwt1 (GPI-Anchor Inositol Acyltransferase)",
    "gene": "GWT1",
    "ec": "EC 2.3.1.-",
    "validation": "Phase II / III Clinical",
    "validationClass": "clinical",
    "pdbs": [
      "7W72"
    ],
    "summary": "Conserved ER enzyme catalyzing inositol acylation during glycosylphosphatidylinositol (GPI) anchor biosynthesis, essential for attaching mannoproteins to the fungal cell wall.",
    "mechanismDetail": "Inhibiting Gwt1 traps immature GPI-anchored proteins in the ER, causing severe ER stress, loss of host cell adherence/biofilms, and exposure of immunogenic \u03b2-glucans. Selective over human PIGW.",
    "entityNotes": {
      "c-neoformans": "Breakthrough broad-spectrum candidate! Fosmanogepix achieves high brain/CSF penetration and potent activity against C. neoformans.",
      "c-auris": "Exceptionally potent (MIC90 \u2264 0.03 \u00b5g/mL) against pan-resistant C. auris isolates resistant to azoles, echinocandins, and amphotericin B.",
      "c-albicans": "Blocks hyphal adherence, biofilm formation, and invasive candidiasis with zero cross-resistance to azoles/echinocandins.",
      "a-fumigatus": "Retains full nanomolar activity against pan-azole-resistant TR34/L98H A. fumigatus."
    },
    "medchemChecklist": [
      "Maintain high selectivity for fungal Gwt1 over human ortholog PIGW.",
      "Use N-phosphonooxymethyl prodrug strategy (fosmanogepix \u2192 manogepix) to deliver both IV and high oral bioavailability.",
      "Monitor GWT1 V162A resistance mutations and efflux pump (CDR1) cross-tolerance."
    ],
    "compounds": [
      {
        "id": "manogepix",
        "cid": 16719049,
        "name": "Manogepix (APX001A)",
        "chemClass": "2-Aminopyridine Isoxazole",
        "stage": "Phase II / III (as Fosmanogepix)",
        "stageClass": "clinical",
        "mw": "358.4 Da",
        "clogp": "3.9",
        "psa": "87 \u00c5\u00b2",
        "smiles": "C1=CC=NC(=C1)OCC2=CC=C(C=C2)CC3=NOC(=C3)C4=C(N=CC=C4)N",
        "pubchemQuery": "Manogepix",
        "sar": "First-in-class Gwt1 inhibitor active across C. auris, C. neoformans, C. albicans, and azole-resistant A. fumigatus with strong CNS penetration."
      }
    ],
    "literature": [
      {
        "authors": "Shaw KJ, Ibrahim AS",
        "journal": "Journal of Fungi",
        "year": 2020,
        "title": "Fosmanogepix: A Review of the First-in-Class Broad Spectrum Agent for the Treatment of Invasive Fungal Infections",
        "doi": "10.3390/jof6040239",
        "takeaway": "Comprehensive medicinal chemistry and translational review of manogepix/fosmanogepix across all 4 WHO critical fungal pathogens."
      }
    ]
  },
  {
    "id": "cyp51-erg11",
    "moaId": "fungal-ergosterol",
    "entities": [
      "c-neoformans",
      "c-auris",
      "c-albicans",
      "a-fumigatus"
    ],
    "name": "Lanosterol 14\u03b1-Demethylase (CYP51 / Erg11)",
    "gene": "ERG11 \u00b7 CYP51A \u00b7 CYP51B",
    "ec": "EC 1.14.15.36",
    "validation": "Clinically Validated",
    "validationClass": "approved",
    "pdbs": [
      "5TZ1",
      "4UYL",
      "5FSA",
      "4WMZ"
    ],
    "summary": "Heme-thiolate cytochrome P450 catalyzing the rate-limiting C14-demethylation of lanosterol in fungal ergosterol biosynthesis.",
    "mechanismDetail": "Triazoles (voriconazole, posaconazole, fluconazole) and next-gen tetrazoles (oteseconazole) coordinate the catalytic heme Fe\u00b3\u207a via an N-heterocycle lone pair while filling the substrate access channel.",
    "entityNotes": {
      "a-fumigatus": "Voriconazole & posaconazole are first-line therapies, but TR34/L98H CYP51A mutations severely reduce binding\u2014long-tail scaffolds and alternative MoAs are prioritized.",
      "c-neoformans": "Fluconazole provides vital oral CNS consolidation/maintenance therapy with high CSF penetration.",
      "c-albicans": "Oteseconazole\u2019s tetrazole heme-binding headgroup delivers >2,000\u00d7 selectivity over human CYP3A4/2C9 and retains activity against some fluconazole-resistant strains.",
      "c-auris": "~90% of clinical isolates carry ERG11 Y132F or K143R mutations conferring fluconazole resistance; posaconazole and novel non-azole classes are preferred."
    },
    "medchemChecklist": [
      "Attenuate heme iron binding strength using a 1-tetrazole (oteseconazole) instead of a triazole to slash off-target human CYP3A4/CYP2C9 drug-drug interactions.",
      "Extend the lipophilic tail into the CYP51 access channel (posaconazole) to maintain potency against active-site point mutations.",
      "Balance BBB penetrance (fluconazole/voriconazole) for cryptococcal and CNS mold infections."
    ],
    "compounds": [
      {
        "id": "voriconazole",
        "cid": 71616,
        "name": "Voriconazole",
        "chemClass": "2nd-Gen Triazole",
        "stage": "FDA Approved",
        "stageClass": "approved",
        "mw": "349.3 Da",
        "clogp": "2.2",
        "psa": "77 \u00c5\u00b2",
        "smiles": "C[C@@H](C1=NC=NC=C1F)[C@](CN2C=NC=N2)(C3=C(C=C(C=C3)F)F)O",
        "pubchemQuery": "Voriconazole",
        "sar": "Fluoropyrimidine triazole delivering potent A. fumigatus CYP51B inhibition and CNS penetration (co-crystal PDB 4UYL)."
      },
      {
        "id": "posaconazole",
        "cid": 468595,
        "name": "Posaconazole",
        "chemClass": "Extended-Tail Triazole",
        "stage": "FDA Approved",
        "stageClass": "approved",
        "mw": "700.8 Da",
        "clogp": "4.6",
        "psa": "116 \u00c5\u00b2",
        "smiles": "CC[C@@H]([C@H](C)O)N1C(=O)N(C=N1)C2=CC=C(C=C2)N3CCN(CC3)C4=CC=C(C=C4)OC[C@H]5C[C@](OC5)(CN6C=NC=N6)C7=C(C=C(C=C7)F)F",
        "pubchemQuery": "Posaconazole",
        "sar": "Long aryl-piperazine tail anchors deep in the CYP51 substrate channel (PDB 5FSA), expanding mold and yeast coverage."
      },
      {
        "id": "oteseconazole",
        "cid": 77050711,
        "name": "Oteseconazole (VT-1161)",
        "chemClass": "Selective Tetrazole CYP51 Inhibitor",
        "stage": "FDA Approved",
        "stageClass": "approved",
        "mw": "527.4 Da",
        "clogp": "4.6",
        "psa": "86 \u00c5\u00b2",
        "smiles": "C1=CC(=CC=C1C2=CN=C(C=C2)C([C@](CN3C=NN=N3)(C4=C(C=C(C=C4)F)F)O)(F)F)OCC(F)(F)F",
        "pubchemQuery": "Oteseconazole",
        "sar": "1-Tetrazole warhead cuts human CYP off-target inhibition >2,000-fold while retaining tight fungal CYP51 affinity (PDB 5TZ1)."
      },
      {
        "id": "fluconazole",
        "cid": 3365,
        "name": "Fluconazole",
        "chemClass": "Bis-Triazole",
        "stage": "FDA Approved",
        "stageClass": "approved",
        "mw": "306.3 Da",
        "clogp": "0.7",
        "psa": "82 \u00c5\u00b2",
        "smiles": "C1=CC(=C(C=C1F)F)C(CN2C=NC=N2)(CN3C=NC=N3)O",
        "pubchemQuery": "Fluconazole",
        "sar": "Low-MW hydrophilic bis-triazole with exceptional oral bioavailability and CSF entry for C. neoformans & C. albicans (PDB 4WMZ)."
      }
    ],
    "literature": [
      {
        "authors": "Hargrove TY et al.",
        "journal": "Journal of Biological Chemistry",
        "year": 2017,
        "title": "Structural analyses of Candida albicans sterol 14\u03b1-demethylase complexed with azole drugs address the molecular basis of azole-mediated inhibition",
        "doi": "10.1074/jbc.M117.778308",
        "takeaway": "High-resolution 2.0 \u00c5 structure (5TZ1) revealing oteseconazole\u2019s fungal-selective tetrazole-heme geometry."
      },
      {
        "authors": "Hargrove TY et al.",
        "journal": "Journal of Biological Chemistry",
        "year": 2015,
        "title": "Structure and Functional Analysis of CYP51B from Aspergillus fumigatus",
        "doi": "10.1074/jbc.M115.677310",
        "takeaway": "Crystal structure (4UYL) of A. fumigatus CYP51B complexed with voriconazole explaining resistance mutations."
      }
    ]
  },
  {
    "id": "ergosterol-polyene",
    "moaId": "fungal-ergosterol",
    "entities": [
      "c-neoformans",
      "c-auris",
      "c-albicans",
      "a-fumigatus"
    ],
    "name": "Membrane Ergosterol (Sterol Sponge Target)",
    "gene": "ERG pathway membrane lipid",
    "ec": "Fungal Membrane Sterol",
    "validation": "Clinically Validated",
    "validationClass": "approved",
    "pdbs": [
      "7SHI"
    ],
    "summary": "Signature fungal membrane sterol (analogous to mammalian cholesterol) essential for membrane fluidity, endocytosis, and vacuolar fusion.",
    "mechanismDetail": "Polyene macrolides (amphotericin B) self-assemble into extramembranous sterol sponges that physically extract ergosterol out of fungal bilayers\u2014creating an exceptionally high barrier to resistance.",
    "entityNotes": {
      "c-neoformans": "Single high-dose liposomal Amphotericin B + flucytosine is the WHO gold-standard induction regimen for cryptococcal meningitis.",
      "c-auris": "Broad fungicidal salvage agent, though ~20\u201330% of isolates show elevated MICs via ERG6/ERG3 lipid remodeling.",
      "c-albicans": "Broadest fungicidal spectrum with rare clinical resistance; liposomal formulation reduces nephrotoxicity.",
      "a-fumigatus": "Key salvage therapy for pan-azole-resistant invasive aspergillosis."
    },
    "medchemChecklist": [
      "Engineer C2\u2032-deoxy or urea-modified amphotericin B analogs (e.g., AM-2-19) to bind ergosterol selectively over human cholesterol and eliminate renal toxicity.",
      "Preserve the mycosamine sugar + C41 carboxylate required for sterol sponge extraction."
    ],
    "compounds": [
      {
        "id": "amphotericin_b",
        "cid": 5280965,
        "name": "Amphotericin B",
        "chemClass": "Heptaene Polyene Macrolide",
        "stage": "FDA Approved",
        "stageClass": "approved",
        "mw": "924.1 Da",
        "clogp": "0.7",
        "psa": "320 \u00c5\u00b2",
        "smiles": "C[C@H]1/C=C/C=C/C=C/C=C/C=C/C=C/C=C/[C@@H](C[C@H]2[C@@H]([C@H](C[C@](O2)(C[C@H](C[C@H]([C@@H](CC[C@H](C[C@H](CC(=O)O[C@H]([C@@H]([C@@H]1O)C)C)O)O)O)O)O)O)O)C(=O)O)O[C@H]3[C@H]([C@H]([C@@H]([C@H](O3)C)O)N)O",
        "pubchemQuery": "Amphotericin B",
        "sar": "Amphipathic polyene forming extramembranous sterol sponges that extract ergosterol with minimal clinical resistance."
      }
    ],
    "literature": [
      {
        "authors": "Anderson TM et al.",
        "journal": "Nature Chemical Biology",
        "year": 2014,
        "title": "Amphotericin forms an extramembranous and fungicidal sterol sponge",
        "doi": "10.1038/nchembio.1496",
        "takeaway": "Overturned the classic ion-channel dogma by proving amphotericin B kills fungi by physically extracting ergosterol as an extramembranous sponge."
      },
      {
        "authors": "Maji A et al.",
        "journal": "Nature",
        "year": 2023,
        "title": "Tuning sterol extraction kinetics yields a renal-sparing polyene antifungal",
        "doi": "10.1038/s41586-023-06710-4",
        "takeaway": "Rational C2\u2032 modification (AM-2-19) eliminates cholesterol binding and kidney toxicity while preserving fungicidal potency."
      }
    ]
  },
  {
    "id": "fungal-dhodh",
    "moaId": "fungal-nucleic",
    "entities": [
      "a-fumigatus"
    ],
    "name": "Fungal DHODH (Dihydroorotate Dehydrogenase)",
    "gene": "pyrE / URA1 (Class 2 DHODH)",
    "ec": "EC 1.3.5.2",
    "validation": "Phase III Clinical",
    "validationClass": "clinical",
    "pdbs": [
      "1D3G",
      "6ET4"
    ],
    "summary": "Mitochondrial inner-membrane flavoenzyme catalyzing the 4th step of de novo pyrimidine biosynthesis, essential for mold DNA/RNA and cell-wall UDP-sugar synthesis.",
    "mechanismDetail": "Olorofim binds the divergent fungal ubiquinone-binding tunnel adjacent to FMN with >2,200-fold selectivity over human DHODH (shown in PDB 1D3G for selectivity comparison).",
    "entityNotes": {
      "a-fumigatus": "Landmark breakthrough for pan-azole-resistant TR34/L98H A. fumigatus! Olorofim achieves sub-0.06 \u00b5g/mL MICs with time-dependent fungicidal hyphal lysis."
    },
    "medchemChecklist": [
      "Exploit sequence divergence in the N-terminal ubiquinone tunnel (Val200/Met209 in A. fumigatus) for >2,000\u00d7 selectivity over human DHODH.",
      "Monitor pyrE G119 resistance mutations and evaluate fungal spectrum (active on molds, inactive on Candida/Cryptococcus due to pocket divergence)."
    ],
    "compounds": [
      {
        "id": "olorofim",
        "cid": 91885568,
        "name": "Olorofim (F901318)",
        "chemClass": "Orotomide (Pyrimidine-Pyrrole)",
        "stage": "Phase III Clinical",
        "stageClass": "clinical",
        "mw": "498.6 Da",
        "clogp": "4.1",
        "psa": "83 \u00c5\u00b2",
        "smiles": "CC1=CC(=C(N1C)C(=O)C(=O)NC2=CC=C(C=C2)N3CCN(CC3)C4=NC=C(C=N4)F)C5=CC=CC=C5",
        "pubchemQuery": "Olorofim",
        "sar": "First-in-class orally bioavailable orotomide selectively inhibiting A. fumigatus DHODH (IC50 ~44 nM vs >100 \u00b5M human)."
      }
    ],
    "literature": [
      {
        "authors": "Oliver JD et al.",
        "journal": "PNAS",
        "year": 2016,
        "title": "F901318 represents a novel class of antifungal drug that inhibits dihydroorotate dehydrogenase",
        "doi": "10.1073/pnas.1608304113",
        "takeaway": "Discovery of the orotomide class (olorofim) proving selective inhibition of Aspergillus DHODH over human DHODH."
      }
    ]
  },
  {
    "id": "fcy1-ts",
    "moaId": "fungal-nucleic",
    "entities": [
      "c-neoformans",
      "c-auris",
      "c-albicans"
    ],
    "name": "Cytosine Deaminase / Thymidylate Synthase (FCY1)",
    "gene": "FCY1 \u00b7 FUR1 \u00b7 CDC21",
    "ec": "EC 3.5.4.1",
    "validation": "Clinically Validated",
    "validationClass": "approved",
    "pdbs": [
      "1P6O"
    ],
    "summary": "Fungal-specific prodrug activation pathway converting 5-flucytosine into 5-fluorouracil (5-FU) and 5-FdUMP inside fungal cells.",
    "mechanismDetail": "Mammalian cells lack cytosine deaminase (FCY1, PDB 1P6O), conferring selective intracellular bioactivation to 5-FdUMP (which covalently inhibits thymidylate synthase) and 5-FUTP (RNA disruption).",
    "entityNotes": {
      "c-neoformans": "Essential synergistic partner with Amphotericin B for cryptococcal meningitis, dramatically accelerating CSF fungal clearance and survival.",
      "c-auris": "Retains frequent susceptibility in MDR C. auris\u2014valuable combination partner to prevent rapid FCY1/FUR1 resistance.",
      "c-albicans": "Used strictly in combination for deep-seated CNS or endocarditis candidiasis due to rapid monotherapy escape."
    },
    "medchemChecklist": [
      "Always deploy in combination regimens to prevent single-step FCY2 permease or FCY1/FUR1 loss-of-function resistance.",
      "Monitor plasma levels to prevent gut-flora 5-FU conversion and bone-marrow toxicity."
    ],
    "compounds": [
      {
        "id": "flucytosine",
        "cid": 3366,
        "name": "Flucytosine (5-FC)",
        "chemClass": "Fluorinated Pyrimidine Prodrug",
        "stage": "FDA Approved",
        "stageClass": "approved",
        "mw": "129.1 Da",
        "clogp": "-0.5",
        "psa": "72 \u00c5\u00b2",
        "smiles": "C1=NC(=O)NC(=C1F)N",
        "pubchemQuery": "Flucytosine",
        "sar": "Ultra-compact (129 Da) BBB-penetrant prodrug selectively deaminated by fungal FCY1 into cytotoxic 5-FU nucleotides."
      }
    ],
    "literature": [
      {
        "authors": "Ko TP et al.",
        "journal": "Journal of Biological Chemistry",
        "year": 2003,
        "title": "Crystal structure of yeast cytosine deaminase: insights into enzyme mechanism and evolution",
        "doi": "10.1074/jbc.M300874200",
        "takeaway": "Atomic-resolution 1.14 \u00c5 structure (1P6O) of yeast FCY1 explaining selective 5-flucytosine bioactivation."
      }
    ]
  },
  {
    "id": "egfr",
    "moaId": "onc-rtk",
    "entities": [
      "nsclc",
      "colorectal"
    ],
    "name": "EGFR Tyrosine Kinase (Mutant & Wild-Type)",
    "gene": "EGFR (ERBB1)",
    "ec": "EC 2.7.10.1",
    "validation": "Clinically Validated",
    "validationClass": "approved",
    "pdbs": [
      "4ZAU",
      "1M17"
    ],
    "summary": "Prototypical oncogenic receptor tyrosine kinase driving cell proliferation and survival in EGFR-mutant NSCLC and wild-type-RAS colorectal cancer.",
    "mechanismDetail": "3rd-generation irreversible TKIs (osimertinib) form a covalent Michael adduct with Cys797 at the ATP-pocket lip while sparing wild-type EGFR via pyrimidine-indole selectivity over the T790M gatekeeper.",
    "entityNotes": {
      "nsclc": "Actionable in ~15\u201350% of lung adenocarcinomas (Exon 19 del, L858R, T790M). Osimertinib is 1st-line standard with strong CNS brain-metastasis efficacy; 4th-gen allosteric/C797S TKIs are in clinical trials.",
      "colorectal": "Wild-type EGFR activation drives rapid rebound resistance to BRAF V600E and KRAS G12C inhibitors\u2014making EGFR blockade essential in CRC combinations."
    },
    "medchemChecklist": [
      "Maximize mutant (L858R/Del19/T790M) vs wild-type EGFR selectivity (>50\u00d7) to minimize rash and diarrhea.",
      "Design CNS-penetrant low-efflux physicochemical properties (TPSA < 90 \u00c5\u00b2, low P-gp ER) for NSCLC brain metastases.",
      "Explore reversible C797S-active or allosteric EAI045-type binders for post-osimertinib resistance."
    ],
    "compounds": [
      {
        "id": "osimertinib",
        "cid": 71496458,
        "name": "Osimertinib",
        "chemClass": "3rd-Gen Covalent EGFR TKI",
        "stage": "FDA Approved",
        "stageClass": "approved",
        "mw": "499.6 Da",
        "clogp": "4.5",
        "psa": "88 \u00c5\u00b2",
        "smiles": "CN1C=C(C2=CC=CC=C21)C3=NC(=NC=C3)NC4=C(C=C(C(=C4)NC(=O)C=C)N(C)CCN(C)C)OC",
        "pubchemQuery": "Osimertinib",
        "sar": "Acrylamide warhead covalently modifies Cys797 while accommodating bulky Met790 gatekeeper and sparing WT EGFR (PDB 4ZAU)."
      },
      {
        "id": "erlotinib",
        "cid": 176870,
        "name": "Erlotinib",
        "chemClass": "1st-Gen Quinazoline EGFR TKI",
        "stage": "FDA Approved",
        "stageClass": "approved",
        "mw": "393.4 Da",
        "clogp": "3.4",
        "psa": "75 \u00c5\u00b2",
        "smiles": "COCCOC1=C(C=C2C(=C1)C(=NC=N2)NC3=CC=CC(=C3)C#C)OCCOC",
        "pubchemQuery": "Erlotinib",
        "sar": "Reversible ATP-competitive 4-anilinoquinazoline hinge binder (PDB 1M17) active on Del19/L858R."
      }
    ],
    "literature": [
      {
        "authors": "Cross DAE et al.",
        "journal": "Cancer Discovery",
        "year": 2014,
        "title": "AZD9291, an Irreversible EGFR TKI, Overcomes T790M-Mediated Resistance to EGFR Inhibitors in Lung Cancer",
        "doi": "10.1158/2159-8290.CD-14-0337",
        "takeaway": "Discovery and mutant-selective pharmacology of osimertinib overcoming T790M resistance with CNS penetrance."
      },
      {
        "authors": "Yosaatmadja Y et al.",
        "journal": "Journal of Structural Biology",
        "year": 2015,
        "title": "Binding mode of the breakthrough inhibitor AZD9291 to epidermal growth factor receptor revealed",
        "doi": "10.1016/j.jsb.2015.10.018",
        "takeaway": "Crystal structure (4ZAU) detailing osimertinib\u2019s covalent Cys797 bond and Met790 selectivity."
      }
    ]
  },
  {
    "id": "her2",
    "moaId": "onc-rtk",
    "entities": [
      "breast",
      "nsclc",
      "colorectal"
    ],
    "name": "HER2 / ERBB2 Tyrosine Kinase",
    "gene": "ERBB2 (HER2)",
    "ec": "EC 2.7.10.1",
    "validation": "Clinically Validated",
    "validationClass": "approved",
    "pdbs": [
      "3PP0"
    ],
    "summary": "Orphan ERBB-family kinase amplified in ~15\u201320% of breast cancers and mutated in subsets of NSCLC and HER2+ colorectal cancer.",
    "mechanismDetail": "Type-1.5/Type-2 ATP-competitive quinazolines stabilize the \u03b1C-helix-out inactive conformation; tucatinib achieves >1,000-fold selectivity for HER2 over EGFR.",
    "entityNotes": {
      "breast": "Major therapeutic pillar! Tucatinib crosses the blood-brain barrier to deliver survival benefit in HER2+ breast cancer brain metastases while sparing EGFR GI toxicity.",
      "colorectal": "HER2 amplification (~3\u20135% RAS-WT CRC) responds strongly to tucatinib + trastuzumab.",
      "nsclc": "HER2 exon 20 insertions (YVMA) require steric-tolerant selective HER2 TKIs (zongertinib/sevabertinib class)."
    },
    "medchemChecklist": [
      "Dial out wild-type EGFR inhibition (>500\u00d7 HER2 selectivity) to dramatically reduce Grade 3 diarrhea and skin rash.",
      "Optimize brain Kpuu to address the ~50% incidence of CNS metastases in advanced HER2+ breast cancer."
    ],
    "compounds": [
      {
        "id": "tucatinib",
        "cid": 51039094,
        "name": "Tucatinib",
        "chemClass": "Selective Reversible HER2 TKI",
        "stage": "FDA Approved",
        "stageClass": "approved",
        "mw": "480.5 Da",
        "clogp": "5.1",
        "psa": "111 \u00c5\u00b2",
        "smiles": "CC1=C(C=CC(=C1)NC2=NC=NC3=C2C=C(C=C3)NC4=NC(CO4)(C)C)OC5=CC6=NC=NN6C=C5",
        "pubchemQuery": "Tucatinib",
        "sar": ">1,000-fold selective for HER2 over EGFR with strong CNS penetration for HER2+ breast & colorectal cancer."
      },
      {
        "id": "lapatinib",
        "cid": 208908,
        "name": "Lapatinib",
        "chemClass": "Dual EGFR / HER2 TKI",
        "stage": "FDA Approved",
        "stageClass": "approved",
        "mw": "581.1 Da",
        "clogp": "6.1",
        "psa": "106 \u00c5\u00b2",
        "smiles": "CS(=O)(=O)CCNCC1=CC=C(O1)C2=CC3=C(C=C2)N=CN=C3NC4=CC(=C(C=C4)OCC5=CC(=CC=C5)F)Cl",
        "pubchemQuery": "Lapatinib",
        "sar": "Type-1.5 quinazoline stabilizing the inactive \u03b1C-out conformation of HER2/EGFR."
      }
    ],
    "literature": [
      {
        "authors": "Murthy RK et al.",
        "journal": "New England Journal of Medicine",
        "year": 2020,
        "title": "Tucatinib, Trastuzumab, and Capecitabine for HER2-Positive Metastatic Breast Cancer (HER2CLIMB)",
        "doi": "10.1056/NEJMoa1914609",
        "takeaway": "Demonstrated overall survival and intracranial efficacy of selective HER2 TKI tucatinib in brain metastases."
      }
    ]
  },
  {
    "id": "alk",
    "moaId": "onc-rtk",
    "entities": [
      "nsclc"
    ],
    "name": "ALK Fusion Tyrosine Kinase (EML4-ALK)",
    "gene": "ALK",
    "ec": "EC 2.7.10.1",
    "validation": "Clinically Validated",
    "validationClass": "approved",
    "pdbs": [
      "4CLI",
      "3AOX"
    ],
    "summary": "Constitutively active EML4-ALK fusion kinase driving ~4\u20135% of NSCLC adenocarcinomas with very high propensity for CNS relapse.",
    "mechanismDetail": "Macrocyclization (lorlatinib) locks the bioactive U-shaped conformation, minimizing polar surface area and P-gp efflux while fitting past the steric solvent-front G1202R mutation.",
    "entityNotes": {
      "nsclc": "Lorlatinib (3rd-gen macrocycle) achieved unprecedented >5-year median progression-free survival in CROWN by neutralizing ALK G1202R and preventing brain metastases."
    },
    "medchemChecklist": [
      "Use macrocyclization to lower MW, TPSA, and HBD count simultaneously\u2014boosting CNS penetration and overcoming solvent-front G1202R.",
      "Minimize TrkB CNS off-target inhibition to reduce neurocognitive adverse events."
    ],
    "compounds": [
      {
        "id": "lorlatinib",
        "cid": 71731823,
        "name": "Lorlatinib",
        "chemClass": "3rd-Gen Macrocyclic ALK TKI",
        "stage": "FDA Approved",
        "stageClass": "approved",
        "mw": "406.4 Da",
        "clogp": "2.8",
        "psa": "110 \u00c5\u00b2",
        "smiles": "C[C@@H]1C2=C(C=CC(=C2)F)C(=O)N(CC3=NN(C(=C3C4=CC(=C(N=C4)N)O1)C#N)C)C",
        "pubchemQuery": "Lorlatinib",
        "sar": "Compact macrocycle designed for low P-gp efflux, exceptional BBB penetration, and pan-mutant coverage including ALK G1202R (PDB 4CLI)."
      },
      {
        "id": "alectinib",
        "cid": 49806720,
        "name": "Alectinib",
        "chemClass": "2nd-Gen Benzo[b]carbazole ALK TKI",
        "stage": "FDA Approved",
        "stageClass": "approved",
        "mw": "482.6 Da",
        "clogp": "4.8",
        "psa": "72 \u00c5\u00b2",
        "smiles": "CCC1=CC2=C(C=C1N3CCC(CC3)N4CCOCC4)C(C5=C(C2=O)C6=C(N5)C=C(C=C6)C#N)(C)C",
        "pubchemQuery": "Alectinib",
        "sar": "Potent, selective, non-P-gp substrate CNS-penetrant ALK inhibitor (PDB 3AOX)."
      }
    ],
    "literature": [
      {
        "authors": "Johnson TW et al.",
        "journal": "Journal of Medicinal Chemistry",
        "year": 2014,
        "title": "Discovery of (10R)-7-Amino-12-fluoro-2,10,16-trimethyl-15-oxo-10,15,16,17-tetrahydro-2H-8,4-(metheno)pyrazolo[4,3-h][2,5,11]-benzoxadiazacyclotetradecine-3-carbonitrile (PF-06463922 / Lorlatinib)",
        "doi": "10.1021/jm500261q",
        "takeaway": "Masterclass in structure-based macrocyclization (PDB 4CLI) solving both G1202R resistance and CNS delivery."
      }
    ]
  },
  {
    "id": "kras-g12c",
    "moaId": "onc-mapk",
    "entities": [
      "nsclc",
      "colorectal"
    ],
    "name": "KRAS G12C (Switch-II Pocket GTPase)",
    "gene": "KRAS (p.G12C)",
    "ec": "EC 3.6.5.2",
    "validation": "Clinically Validated",
    "validationClass": "approved",
    "pdbs": [
      "6OIM",
      "6UT0"
    ],
    "summary": "Once-considered 'undruggable' small GTPase mutated at Gly12Cys in ~13% of NSCLC and ~3\u20134% of colorectal cancers.",
    "mechanismDetail": "Covalent acrylamide warheads react specifically with mutant Cys12 while occupying an induced cryptic Switch-II pocket in the GDP-bound OFF state, locking KRAS inactive.",
    "entityNotes": {
      "nsclc": "Sotorasib and adagrasib deliver ~37\u201343% ORR as monotherapy in KRAS G12C NSCLC; adagrasib shows notable CNS brain-metastasis activity.",
      "colorectal": "EGFR feedback blunts monotherapy (~15\u201320% ORR), but combining adagrasib + cetuximab or sotorasib + panitumumab boosts clinical response rates sharply."
    },
    "medchemChecklist": [
      "Optimize atropisomer stability and cryptic His95/Tyr96 Switch-II groove engagement (sotorasib/adagrasib) for high k_inact/K_I.",
      "Keep acrylamide reactivity mild to avoid nonspecific cysteine proteome off-targets.",
      "Explore GTP-bound ON-state tri-complex inhibitors (cyclophilin-A glues) to overcome Switch-II Y96D resistance."
    ],
    "compounds": [
      {
        "id": "sotorasib",
        "cid": 137278711,
        "name": "Sotorasib (AMG 510)",
        "chemClass": "Covalent Switch-II Acrylamide",
        "stage": "FDA Approved",
        "stageClass": "approved",
        "mw": "560.6 Da",
        "clogp": "4.5",
        "psa": "104 \u00c5\u00b2",
        "smiles": "C[C@H]1CN(CCN1C2=NC(=O)N(C3=NC(=C(C=C32)F)C4=C(C=CC=C4F)O)C5=C(C=CN=C5C(C)C)C)C(=O)C=C",
        "pubchemQuery": "Sotorasib",
        "sar": "First-in-class KRAS G12C inhibitor exploiting a novel cryptic groove at His95 to boost covalent potency 10-fold (PDB 6OIM)."
      },
      {
        "id": "adagrasib",
        "cid": 138611145,
        "name": "Adagrasib (MRTX849)",
        "chemClass": "Covalent Switch-II KRAS G12C Inhibitor",
        "stage": "FDA Approved",
        "stageClass": "approved",
        "mw": "604.1 Da",
        "clogp": "4.7",
        "psa": "89 \u00c5\u00b2",
        "smiles": "CN1CCC[C@H]1COC2=NC3=C(CCN(C3)C4=CC=CC5=C4C(=CC=C5)Cl)C(=N2)N6CCN([C@H](C6)CC#N)C(=O)C(=C)F",
        "pubchemQuery": "Adagrasib",
        "sar": "2-Fluoroacrylamide warhead + tetrahydropyridopyrimidine core delivering long half-life (~23 h) and CNS penetrance (PDB 6UT0)."
      }
    ],
    "literature": [
      {
        "authors": "Canon J et al.",
        "journal": "Nature",
        "year": 2019,
        "title": "The clinical KRAS(G12C) inhibitor AMG 510 drives anti-tumour immunity",
        "doi": "10.1038/s41586-019-1694-1",
        "takeaway": "Discovery and co-crystal structure (6OIM) of sotorasib exploiting the cryptic His95 Switch-II groove."
      },
      {
        "authors": "Fell JB et al.",
        "journal": "Journal of Medicinal Chemistry",
        "year": 2020,
        "title": "Identification of the Clinical Development Candidate MRTX849, a Covalent KRASG12C Inhibitor",
        "doi": "10.1021/acs.jmedchem.9b02052",
        "takeaway": "Structure-based optimization of adagrasib (PDB 6UT0) balancing covalent kinetics, PK, and CNS activity."
      }
    ]
  },
  {
    "id": "braf-v600e",
    "moaId": "onc-mapk",
    "entities": [
      "colorectal",
      "nsclc"
    ],
    "name": "BRAF V600E Serine/Threonine Kinase",
    "gene": "BRAF (p.V600E)",
    "ec": "EC 2.7.11.1",
    "validation": "Clinically Validated",
    "validationClass": "approved",
    "pdbs": [
      "4RZV",
      "3OG7"
    ],
    "summary": "Oncogenic RAF kinase constitutively activating MEK/ERK signaling as a monomer in ~8\u201310% of metastatic colorectal cancers and ~2% of NSCLC.",
    "mechanismDetail": "Sulfonamide-bearing Type-1.5 inhibitors (encorafenib, vemurafenib) bind the DFG-in/\u03b1C-helix-out state, trapping monomeric BRAF V600E.",
    "entityNotes": {
      "colorectal": "BEACON standard-of-care: encorafenib + cetuximab (anti-EGFR) overcomes rapid EGFR-mediated MAPK reactivation that caused vemurafenib monotherapy failure in CRC.",
      "nsclc": "BRAF V600E NSCLC responds durably to BRAF + MEK vertical pathway inhibition (encorafenib + binimetinib or dabrafenib + trametinib)."
    },
    "medchemChecklist": [
      "Optimize slow off-rate / long target residence time (encorafenib >30 h) for sustained pERK suppression.",
      "Avoid paradoxical MAPK activation in RAF-dimer WT cells by designing next-gen paradox breakers (plixorafenib class)."
    ],
    "compounds": [
      {
        "id": "encorafenib",
        "cid": 50922675,
        "name": "Encorafenib",
        "chemClass": "Long-Residence BRAF V600E TKI",
        "stage": "FDA Approved",
        "stageClass": "approved",
        "mw": "540.0 Da",
        "clogp": "3.9",
        "psa": "140 \u00c5\u00b2",
        "smiles": "C[C@@H](CNC1=NC=CC(=N1)C2=CN(N=C2C3=C(C(=CC(=C3)Cl)NS(=O)(=O)C)F)C(C)C)NC(=O)OC",
        "pubchemQuery": "Encorafenib",
        "sar": "Dissociation half-life >30 hours on BRAF V600E; clinical standard with cetuximab in BRAF-mutant colorectal cancer."
      },
      {
        "id": "vemurafenib",
        "cid": 42611257,
        "name": "Vemurafenib",
        "chemClass": "7-Azaindole BRAF V600E TKI",
        "stage": "FDA Approved",
        "stageClass": "approved",
        "mw": "489.9 Da",
        "clogp": "5.5",
        "psa": "92 \u00c5\u00b2",
        "smiles": "CCCS(=O)(=O)NC1=C(C(=C(C=C1)F)C(=O)C2=CNC3=C2C=C(C=N3)C4=CC=C(C=C4)Cl)F",
        "pubchemQuery": "Vemurafenib",
        "sar": "First-in-class fragment-derived BRAF V600E inhibitor establishing the sulfonamide \u03b1C-out binding motif (PDB 3OG7)."
      }
    ],
    "literature": [
      {
        "authors": "Kopetz S et al.",
        "journal": "New England Journal of Medicine",
        "year": 2019,
        "title": "Encorafenib, Binimetinib, and Cetuximab in BRAF V600E\u2013Mutated Colorectal Cancer (BEACON CRC)",
        "doi": "10.1056/NEJMoa1908075",
        "takeaway": "Established encorafenib + cetuximab as standard-of-care overcoming EGFR feedback in BRAF V600E CRC."
      },
      {
        "authors": "Bollag G et al.",
        "journal": "Nature",
        "year": 2010,
        "title": "Clinical efficacy of a RAF inhibitor needs broad target blockade in BRAF-mutant melanoma",
        "doi": "10.1038/nature09454",
        "takeaway": "Structural validation (3OG7) of fragment-based BRAF V600E discovery."
      }
    ]
  },
  {
    "id": "pi3ka",
    "moaId": "onc-pi3k",
    "entities": [
      "breast",
      "colorectal"
    ],
    "name": "PI3K\u03b1 Catalytic Subunit (p110\u03b1)",
    "gene": "PIK3CA",
    "ec": "EC 2.7.1.153",
    "validation": "Clinically Validated",
    "validationClass": "approved",
    "pdbs": [
      "4JPS"
    ],
    "summary": "Class IA lipid kinase mutated in ~40% of HR+/HER2\u2212 breast cancers and ~15\u201320% of colorectal cancers, converting PIP2 to oncogenic PIP3.",
    "mechanismDetail": "\u03b1-Isoform selectivity is driven by a key hydrogen bond to non-conserved Gln859 in p110\u03b1; next-gen inavolisib additionally induces selective degradation of mutant p110\u03b1.",
    "entityNotes": {
      "breast": "Major HR+/HER2\u2212 breast cancer driver (H1047R, E545K, E542K). Alpelisib and FDA-approved inavolisib (tripled with palbociclib + fulvestrant) significantly extend PFS.",
      "colorectal": "Frequently co-mutated alongside KRAS/BRAF; mutant-selective allosteric PI3K\u03b1 inhibitors aim to unlock combination tolerability."
    },
    "medchemChecklist": [
      "Engage p110\u03b1-specific Gln859 for >50\u00d7 selectivity over PI3K\u03b2/\u03b4/\u03b3 to avoid immune/colitis toxicity.",
      "Target allosteric mutant-selective pockets (H1047R) or induce mutant-p110\u03b1 degradation (inavolisib) to minimize WT insulin-signaling hyperglycemia."
    ],
    "compounds": [
      {
        "id": "alpelisib",
        "cid": 56649450,
        "name": "Alpelisib (BYL719)",
        "chemClass": "\u03b1-Selective 2-Aminothiazole",
        "stage": "FDA Approved",
        "stageClass": "approved",
        "mw": "441.5 Da",
        "clogp": "3.8",
        "psa": "101 \u00c5\u00b2",
        "smiles": "CC1=C(SC(=N1)NC(=O)N2CCC[C@H]2C(=O)N)C3=CC(=NC=C3)C(C)(C)C(F)(F)F",
        "pubchemQuery": "Alpelisib",
        "sar": "Proline-amide engages p110\u03b1-unique Gln859 for 50-fold isoform selectivity (PDB 4JPS)."
      },
      {
        "id": "inavolisib",
        "cid": 124173720,
        "name": "Inavolisib (GDC-0077)",
        "chemClass": "Mutant-Selective PI3K\u03b1 Inhibitor/Degrader",
        "stage": "FDA Approved (2024)",
        "stageClass": "approved",
        "mw": "407.4 Da",
        "clogp": "1.8",
        "psa": "112 \u00c5\u00b2",
        "smiles": "C[C@@H](C(=O)N)NC1=CC2=C(C=C1)C3=NC(=CN3CCO2)N4[C@@H](COC4=O)C(F)F",
        "pubchemQuery": "Inavolisib",
        "sar": ">300-fold \u03b1-selective inhibitor that selectively promotes degradation of mutant p110\u03b1, improving therapeutic index in breast cancer."
      }
    ],
    "literature": [
      {
        "authors": "Furet P et al.",
        "journal": "Bioorganic & Medicinal Chemistry Letters",
        "year": 2013,
        "title": "Discovery of NVP-BYL719 a potent and selective phosphatidylinositol-3 kinase alpha inhibitor",
        "doi": "10.1016/j.bmcl.2013.05.007",
        "takeaway": "Structure-based discovery (PDB 4JPS) exploiting Gln859 for \u03b1-isoform selectivity."
      },
      {
        "authors": "Song KW et al.",
        "journal": "Cancer Discovery",
        "year": 2022,
        "title": "RTK-Dependent Inducible Degradation of Mutant PI3K\u03b1 Drives GDC-0077 (Inavolisib) Efficacy",
        "doi": "10.1158/2159-8290.CD-21-0072",
        "takeaway": "Revealed inavolisib\u2019s selective mutant-p110\u03b1 degradation mechanism reducing wild-type hyperglycemia."
      }
    ]
  },
  {
    "id": "cdk46",
    "moaId": "onc-cellcycle-ddr",
    "entities": [
      "breast"
    ],
    "name": "CDK4 / CDK6 Cell-Cycle Kinases",
    "gene": "CDK4 \u00b7 CDK6",
    "ec": "EC 2.7.11.22",
    "validation": "Clinically Validated",
    "validationClass": "approved",
    "pdbs": [
      "5L2I",
      "5L2S"
    ],
    "summary": "Cyclin D-dependent kinases phosphorylating retinoblastoma (Rb) protein to trigger G1\u2192S cell-cycle entry; first-line pillar of HR+/HER2\u2212 breast cancer.",
    "mechanismDetail": "Aminopyrimidine/pyridopyrimidine scaffolds bind the ATP hinge (Val101) with steric selectivity over CDK1/2, halting Rb phosphorylation and inducing G1 arrest.",
    "entityNotes": {
      "breast": "Palbociclib, ribociclib, and abemaciclib transformed HR+/HER2\u2212 breast cancer outcomes in combination with endocrine therapy; CDK4-selective inhibitors (atirmociclib) are next-gen to reduce CDK6-driven neutropenia."
    },
    "medchemChecklist": [
      "Maximize selectivity over CDK1/2 to avoid pan-CDK toxicity and maximize CDK4 over CDK6 ratio to spare bone-marrow neutrophils.",
      "Optimize oral PK for continuous dosing (abemaciclib) vs 3-weeks-on/1-week-off schedules."
    ],
    "compounds": [
      {
        "id": "palbociclib",
        "cid": 5330286,
        "name": "Palbociclib",
        "chemClass": "Pyridopyrimidine CDK4/6i",
        "stage": "FDA Approved",
        "stageClass": "approved",
        "mw": "447.5 Da",
        "clogp": "3.0",
        "psa": "105 \u00c5\u00b2",
        "smiles": "CC1=C(C(=O)N(C2=NC(=NC=C12)NC3=NC=C(C=C3)N4CCNCC4)C5CCCC5)C(=O)C",
        "pubchemQuery": "Palbociclib",
        "sar": "First-in-class selective CDK4/6 inhibitor anchoring at Val101 hinge (PDB 5L2I)."
      },
      {
        "id": "abemaciclib",
        "cid": 46220502,
        "name": "Abemaciclib",
        "chemClass": "2-Anilinopyrimidine CDK4/6i",
        "stage": "FDA Approved",
        "stageClass": "approved",
        "mw": "506.6 Da",
        "clogp": "4.9",
        "psa": "75 \u00c5\u00b2",
        "smiles": "CCN1CCN(CC1)CC2=CN=C(C=C2)NC3=NC=C(C(=N3)C4=CC5=C(C(=C4)F)N=C(N5C(C)C)C)F",
        "pubchemQuery": "Abemaciclib",
        "sar": "Higher CDK4/CDK6 selectivity ratio enabling continuous daily dosing and CNS penetration (PDB 5L2S)."
      },
      {
        "id": "ribociclib",
        "cid": 44631912,
        "name": "Ribociclib",
        "chemClass": "Pyrrolopyrimidine CDK4/6i",
        "stage": "FDA Approved",
        "stageClass": "approved",
        "mw": "434.5 Da",
        "clogp": "2.8",
        "psa": "91 \u00c5\u00b2",
        "smiles": "CN(C)C(=O)C1=CC2=CN=C(N=C2N1C3CCCC3)NC4=NC=C(C=C4)N5CCNCC5",
        "pubchemQuery": "Ribociclib",
        "sar": "Selective CDK4/6 inhibitor delivering overall survival gains across metastatic and early HR+ breast cancer."
      }
    ],
    "literature": [
      {
        "authors": "Chen P et al.",
        "journal": "Molecular Cancer Therapeutics",
        "year": 2016,
        "title": "Spectrum and Degree of CDK Drug Interactions Predicts Clinical Performance",
        "doi": "10.1158/1535-7163.MCT-16-0300",
        "takeaway": "Co-crystal comparison (5L2I, 5L2S) linking structural selectivity profiles of palbociclib, ribociclib, and abemaciclib to clinical tolerability."
      }
    ]
  },
  {
    "id": "parp12",
    "moaId": "onc-cellcycle-ddr",
    "entities": [
      "breast",
      "prostate"
    ],
    "name": "PARP1 / PARP2 (DNA Damage Repair)",
    "gene": "PARP1 \u00b7 PARP2",
    "ec": "EC 2.4.2.30",
    "validation": "Clinically Validated",
    "validationClass": "approved",
    "pdbs": [
      "5DS3",
      "4PJT"
    ],
    "summary": "Poly(ADP-ribose) polymerases sensing single-strand DNA breaks; inhibition causes synthetic lethality in BRCA1/2 and HRR-deficient breast and prostate tumors.",
    "mechanismDetail": "Nicotinamide-mimetic benzamide/phthalazinone pharmacophores bind the NAD\u207a catalytic pocket and allosterically trap PARP1 onto damaged DNA, collapsing replication forks.",
    "entityNotes": {
      "breast": "Olaparib and talazoparib deliver strong efficacy in germline BRCA1/2-mutated HER2\u2212 and triple-negative breast cancer (OlympiA / EMBRACA).",
      "prostate": "FDA-approved in BRCA1/2 and HRR-mutated mCRPC both as monotherapy and combined with abiraterone or enzalutamide."
    },
    "medchemChecklist": [
      "Design PARP1-selective inhibitors (sparing PARP2, e.g., saruparib strategy) to eliminate PARP2-mediated hematologic anemia/neutropenia.",
      "Tune helical-domain (HD) allosteric contacts to control DNA-trapping potency vs tolerability in combinations."
    ],
    "compounds": [
      {
        "id": "olaparib",
        "cid": 23725625,
        "name": "Olaparib",
        "chemClass": "Phthalazinone PARP1/2i",
        "stage": "FDA Approved",
        "stageClass": "approved",
        "mw": "434.5 Da",
        "clogp": "2.3",
        "psa": "86 \u00c5\u00b2",
        "smiles": "C1CC1C(=O)N2CCN(CC2)C(=O)C3=C(C=CC(=C3)CC4=NNC(=O)C5=CC=CC=C54)F",
        "pubchemQuery": "Olaparib",
        "sar": "First-in-class nicotinamide-mimetic phthalazinone (PDB 5DS3) validated across BRCA-mutant breast and prostate cancers."
      },
      {
        "id": "talazoparib",
        "cid": 135565082,
        "name": "Talazoparib",
        "chemClass": "Rigid Tricyclic PARP Trapper",
        "stage": "FDA Approved",
        "stageClass": "approved",
        "mw": "380.4 Da",
        "clogp": "2.6",
        "psa": "88 \u00c5\u00b2",
        "smiles": "CN1C(=NC=N1)[C@@H]2[C@H](NC3=CC(=CC4=C3C2=NNC4=O)F)C5=CC=C(C=C5)F",
        "pubchemQuery": "Talazoparib",
        "sar": "Ultra-potent stereospecific PARP1/2 trapper (~100\u00d7 stronger DNA trapping than olaparib; PDB 4PJT)."
      }
    ],
    "literature": [
      {
        "authors": "Dawicki-McKenna JM et al.",
        "journal": "Molecular Cell",
        "year": 2015,
        "title": "PARP-1 Activation Requires Local Unfolding of an Autoinhibitory Domain",
        "doi": "10.1016/j.molcel.2015.10.013",
        "takeaway": "Structural mechanism (5DS3) connecting catalytic-pocket binding to allosteric helical-domain PARP trapping."
      }
    ]
  },
  {
    "id": "androgen-receptor",
    "moaId": "onc-hormone",
    "entities": [
      "prostate"
    ],
    "name": "Androgen Receptor (AR Ligand-Binding Domain)",
    "gene": "AR",
    "ec": "Nuclear Receptor NR3C4",
    "validation": "Clinically Validated",
    "validationClass": "approved",
    "pdbs": [
      "1E3G",
      "2AXA"
    ],
    "summary": "Ligand-activated nuclear transcription factor driving prostate tumor growth, survival, and PSA expression throughout progression to mCRPC.",
    "mechanismDetail": "2nd-generation competitive antagonists displace DHT in the AR LBD, distorting Helix-12 to block nuclear translocation, DNA binding, and co-activator recruitment.",
    "entityNotes": {
      "prostate": "Backbone therapy for metastatic hormone-sensitive and castration-resistant prostate cancer. Darolutamide\u2019s polar pyrazole-amide design dramatically cuts BBB penetration and seizure/fatigue CNS adverse events."
    },
    "medchemChecklist": [
      "Minimize BBB penetration (higher TPSA / HBD as in darolutamide) to avoid GABAA-mediated CNS seizure and cognitive fatigue liabilities.",
      "Address clinical AR LBD point mutations (F877L, T878A, H875Y) and AR-V7 splice variants via PROTAC degraders (bavdegalutamide) or N-terminal domain binders."
    ],
    "compounds": [
      {
        "id": "enzalutamide",
        "cid": 15951529,
        "name": "Enzalutamide",
        "chemClass": "Diarythiohydantoin AR Antagonist",
        "stage": "FDA Approved",
        "stageClass": "approved",
        "mw": "464.4 Da",
        "clogp": "4.0",
        "psa": "76 \u00c5\u00b2",
        "smiles": "CC1(C(=O)N(C(=S)N1C2=CC(=C(C=C2)C(=O)NC)F)C3=CC(=C(C=C3)C#N)C(F)(F)F)C",
        "pubchemQuery": "Enzalutamide",
        "sar": "High-affinity 2nd-gen AR antagonist blocking DHT binding, nuclear translocation, and DNA binding."
      },
      {
        "id": "darolutamide",
        "cid": 67171867,
        "name": "Darolutamide",
        "chemClass": "Structurally Distinct Pyrazole AR Antagonist",
        "stage": "FDA Approved",
        "stageClass": "approved",
        "mw": "398.9 Da",
        "clogp": "2.7",
        "psa": "120 \u00c5\u00b2",
        "smiles": "C[C@@H](CN1C=CC(=N1)C2=CC(=C(C=C2)C#N)Cl)NC(=O)C3=NNC(=C3)C(C)O",
        "pubchemQuery": "Darolutamide",
        "sar": "Higher polarity slashes BBB penetration ~10-fold vs enzalutamide while retaining potency on F877L/W742L AR mutants."
      }
    ],
    "literature": [
      {
        "authors": "Tran C et al.",
        "journal": "Science",
        "year": 2009,
        "title": "Development of a Second-Generation Antiandrogen for Treatment of Advanced Prostate Cancer",
        "doi": "10.1126/science.1168175",
        "takeaway": "Discovery of enzalutamide (MDV3100) overcoming AR overexpression in castration-resistant prostate cancer."
      },
      {
        "authors": "Moilanen AM et al.",
        "journal": "Scientific Reports",
        "year": 2015,
        "title": "Discovery of ODM-201 (Darolutamide), a new-generation androgen receptor inhibitor targeting resistance mechanisms",
        "doi": "10.1038/srep12007",
        "takeaway": "Medicinal chemistry profile of darolutamide achieving low CNS penetration and mutant AR coverage."
      }
    ]
  },
  {
    "id": "cyp17a1",
    "moaId": "onc-hormone",
    "entities": [
      "prostate"
    ],
    "name": "CYP17A1 (17\u03b1-Hydroxylase / 17,20-Lyase)",
    "gene": "CYP17A1",
    "ec": "EC 1.14.14.19",
    "validation": "Clinically Validated",
    "validationClass": "approved",
    "pdbs": [
      "3RUK"
    ],
    "summary": "Microsomal cytochrome P450 catalyzing adrenal, testicular, and intratumoral androgen biosynthesis in metastatic prostate cancer.",
    "mechanismDetail": "Abiraterone\u2019s C17 3-pyridyl ring coordinates the catalytic heme iron directly perpendicular to the porphyrin plane (PDB 3RUK), irreversibly shutting down androgen synthesis.",
    "entityNotes": {
      "prostate": "Abiraterone acetate (+ prednisone) blocks extragonadal and intratumoral androgen production in mHSPC and mCRPC, and pairs synergistically with PARP inhibitors (olaparib/niraparib)."
    },
    "medchemChecklist": [
      "Optimize 17,20-lyase selectivity over 17\u03b1-hydroxylase to suppress androgen synthesis without requiring co-administered glucocorticoids (prednisone) to prevent mineralocorticoid excess.",
      "Maintain selectivity over CYP21A2 and hepatic drug-metabolizing CYPs."
    ],
    "compounds": [
      {
        "id": "abiraterone",
        "cid": 132971,
        "name": "Abiraterone",
        "chemClass": "Steroidal 3-Pyridyl CYP17A1 Inhibitor",
        "stage": "FDA Approved",
        "stageClass": "approved",
        "mw": "349.5 Da",
        "clogp": "5.4",
        "psa": "33 \u00c5\u00b2",
        "smiles": "C[C@]12CC[C@@H](CC1=CC[C@@H]3[C@@H]2CC[C@]4([C@H]3CC=C4C5=CN=CC=C5)C)O",
        "pubchemQuery": "Abiraterone",
        "sar": "3-Pyridyl nitrogen binds CYP17A1 heme Fe\u00b3\u207a at a 60\u00b0 angle in the steroid pocket (PDB 3RUK), blocking intratumoral androgen synthesis."
      }
    ],
    "literature": [
      {
        "authors": "DeVore NM, Scott EE",
        "journal": "Nature",
        "year": 2012,
        "title": "Structures of cytochrome P450 17A1 with prostate cancer drugs abiraterone and TOK-001",
        "doi": "10.1038/nature10743",
        "takeaway": "Landmark 2.6 \u00c5 crystal structure (3RUK) revealing abiraterone\u2019s exact steroidal heme-binding orientation inside human CYP17A1."
      }
    ]
  }
];

  global.PathwayData = { DISEASES, SUBCLASSES, ENTITIES, MECHANISMS, TARGETS };
})(window);
