/* Auto-generated PathwayRx NP Multi-Domain Knowledge Graph (PubChem, RCSB & RDKit Verified) */
(function (global) {
  'use strict';

  const NP_WORKFLOW_CONTEXT = {
  "stages": [
    {
      "id": "crude",
      "label": "Crude Extract",
      "short": "Crude",
      "badge": "100s\u20131,000s metabolites \u00b7 50\u2013250 \u00b5g/mL",
      "strategy": "Run whole-cell phenotypic screens (or BSL-1 C. elegans) plus efflux-deficient / hyperpermeable mutants (e.g., E. coli \u0394tolC, S. aureus RN4220) so minor active constituents (~0.1\u20131% of extract mass) still register. Avoid delicate biochemical kinase assays until pre-fractionated.",
      "dereplication": "Always pair primary hits with a mammalian cytotoxicity / hemolysis counter-screen (target SI \u2265 10) and run untargeted LC-HRMS/MS \u2192 GNPS / NPAtlas / LOTUS before investing in isolation."
    },
    {
      "id": "fraction",
      "label": "Semi-Purified Fraction",
      "short": "Fraction",
      "badge": "5\u201330 metabolites \u00b7 5\u201350 \u00b5g/mL",
      "strategy": "Use 96-well bioassay-guided SPE/HPLC fractionation paired with Bioactivity-Based Molecular Networking (correlating LC-MS peak intensity across active vs. adjacent inactive fractions). Deploy MoA reporter panels (PliaI, PrecA, BCP, tubulin turbidity).",
      "dereplication": "Run PAINS & nuisance gates: add 0.01% Triton X-100 (detergent/aggregators), 1 mM DTT/GSH (nonspecific electrophiles/quinones), and check UV-vis spectra for polyenes, anthraquinones, and actinomycins."
    },
    {
      "id": "pure",
      "label": "Isolated Molecule",
      "short": "Pure",
      "badge": "Single compound \u00b7 HRMS + 1D/2D NMR \u00b7 nM\u2013\u00b5M",
      "strategy": "Confirm exact MIC/IC50/CC50, select spontaneous resistant mutants for whole-genome sequencing (WGS) target ID, run biochemical enzyme IC50s, and align pharmacophores/docking against the 3D PDB structures in Step 7.",
      "dereplication": "Verify novelty via exact formula & 13C/HSQC dereplication (NPAtlas, LOTUS, MarinLit, Reaxys). For lead optimization, evaluate semi-synthesis handles (OH, NH2, macrocycle) or biosynthetic gene cluster (BGC / antiSMASH) engineering."
    }
  ],
  "sources": [
    {
      "id": "all",
      "label": "All Sources",
      "prep": {
        "crude": "Desalt via C18/HP-20 SPE and remove bulk nonpolar lipids (hexanes partition) before plating in \u22641% DMSO.",
        "fraction": "Generate 6\u201310 step-gradient C18/RP-HPLC fractions (10%\u2192100% MeCN) to separate polar salts from mid-polar drug-like bioactives and late-eluting fatty acids.",
        "pure": "Verify \u226595% purity by ELSD/CAD + UV + 1H NMR (trace 0.5% potent bacterial impurity can falsify activity!)."
      },
      "nuisances": "Watch for universal extract nuisances: free fatty acids (linoleic/oleic), detergent saponins, tannins/polyphenols, heavy metals, and residual solvent carryover."
    },
    {
      "id": "bacteria",
      "label": "Bacteria",
      "prep": {
        "crude": "Extract broth with Amberlite XAD-16 / HP-20 resin or EtOAc; always run uninoculated media blanks (OSMAC / ISP2 / A1 controls) to eliminate media-derived artifacts.",
        "fraction": "Split polar aminoglycoside/peptide fractions (HILIC/cation-exchange) from mid-polar polyketide/NRPS/RiPP fractions (C18 RP-HPLC). Profile by LC-MS/MS + GNPS.",
        "pure": "Pair NMR structure elucidation with producer genome sequencing (antiSMASH) to link the molecule to its BGC and predict stereochemistry (KR/A-domain/epimerase motifs)."
      },
      "nuisances": "Bacterial frequent hitters to dereplicate early: streptothricin (broad G+/G\u2212), actinomycin D (m/z 1255.6), surfactin/iturin lytic lipopeptides (m/z 1008\u20131036), polymyxins, tetracycline/oxytetracycline, and prodigiosins."
    },
    {
      "id": "fungi",
      "label": "Fungi",
      "prep": {
        "crude": "Separate mycelial cake (MeOH/CH2Cl2) from culture filtrate (EtOAc/HP-20); fungi often partition lipophilic terpenoids/polyketides into mycelium and polar peptides into broth.",
        "fraction": "Fractionate by silica or C18 flash chromatography; screen with both fungal-selective and mammalian HepG2 counter-screens early because mycotoxins dominate crude fungal hits.",
        "pure": "Check Marfey's analysis for non-ribosomal peptides (echinocandins, cyclodepsipeptides) and ECD/DP4+ for stereochemically rich polyketides and meroterpenoids."
      },
      "nuisances": "Fungal frequent hitters to dereplicate early: gliotoxin (m/z 327.05, disulfide redox toxin), cytochalasins (actin), trichothecenes/T-2, brefeldin A (m/z 281.17), patulin, sterigmatocystin, and ergosterol/fatty acids."
    },
    {
      "id": "plants",
      "label": "Plants",
      "prep": {
        "crude": "MANDATORY polyphenol/tannin removal (polyamide-6 or PVPP column) and chlorophyll/wax removal (hexanes wash or C18 cartridge) \u2014 unstripped plant extracts fail almost all enzyme & cell screens!",
        "fraction": "Use acid\u2013base partitioning to isolate alkaloid-enriched fractions cleanly from neutral terpenoids/flavonoids; separate amphiphilic saponins to prevent false hemolysis/lysis.",
        "pure": "Check closely related plant analogs in LOTUS / COCONUT; evaluate sustainable resupply (tissue culture, semi-synthesis from abundant precursor like 10-DAB \u2192 paclitaxel)."
      },
      "nuisances": "Plant frequent hitters to dereplicate early: hydrolyzable/condensed tannins (precipitate proteins), triterpene/steroidal saponins (hemolytic detergents), catechols/quinones (PAINS redox cyclers), chlorophyll pheophytins, and ursolic/oleanolic acids."
    }
  ]
};

  const SCREENING_TRIAGE = {
  "gram-positive": {
    "primaryAssay": {
      "crude": "96-well broth microdilution or agar disk/spot diffusion vs. S. aureus (MSSA RN4220 + MRSA USA300) and E. faecium (VRE) at 50\u2013200 \u00b5g/mL; positive control: vancomycin (1 \u00b5g/mL).",
      "fraction": "2-fold serial dilution MIC (0.5\u201364 \u00b5g/mL) across MRSA + VRE + B. subtilis 168 (fast MoA surrogate); track peak-area correlation across adjacent HPLC fractions.",
      "pure": "CLSI broth microdilution MIC/MBC panel (MRSA, VISA, VRE, linezolid-R) + time-kill kinetics (bactericidal vs. bacteriostatic) and macromolecular synthesis (MMS) incorporation."
    },
    "counterScreen": [
      "Sheep RBC hemolysis assay (reject extracts with >10% lysis at 2\u00d7 active concentration \u2014 catches surfactins, saponins, and lytic amphiphiles).",
      "HepG2 or Vero mammalian cytotoxicity (target Selectivity Index CC50/MIC \u2265 10).",
      "BSA/serum shift assay (+10% FBS or 4% BSA) to catch nonspecific protein binders and free fatty acids."
    ],
    "moaBridge": [
      "Cell Wall / Lipid II: B. subtilis PliaI-lacZ/lux reporter induction; exogenous Lipid II or D-Ala-D-Ala antagonism assay (reverses vancomycin/teixobactin MIC).",
      "DNA / RNA / Ribosome: SOS PrecA reporter (gyrase/DNA damage); Bacterial Cytological Profiling (BCP) fluorescence microscopy distinguishes wall, membrane, DNA, and ribosome MoAs in 2 hours.",
      "Membrane Depolarization: DiSC3(5) dye release + SYTOX Green permeability (distinguishes selective PG/daptomycin-like action from nonspecific detergent lysis)."
    ],
    "dereplication": [
      "Free unsaturated fatty acids (linoleic m/z 281.25, oleic m/z 283.26) \u2014 ubiquitous false positives in Gram+ crude screens (abolished by 4% BSA).",
      "Surfactins / iturins / fengycins (Bacillus cyclic lipopeptides, m/z 1008\u20131064) \u2014 rapid hemolysis.",
      "Actinomycin D (m/z 1255.64, bright orange UV 443 nm), streptothricin (polar, high renal tox), and tannins (plant extracts)."
    ]
  },
  "gram-negative": {
    "primaryAssay": {
      "crude": "Paired WT vs. Hyperpermeable/Efflux-Null Screen! Screen crude extracts against E. coli \u0394tolC or lptD4213 (or P. aeruginosa \u0394mexAB-oprM) alongside WT K. pneumoniae/A. baumannii at 100\u2013250 \u00b5g/mL \u2014 catches active leads blocked by OM/efflux!",
      "fraction": "Checkerboard / potentiation screen (fraction + sub-MIC colistin/PMBN 0.5 \u00b5g/mL or PA\u03b2N efflux blocker) to separate intrinsic target potency from outer-membrane entry barriers.",
      "pure": "Full ESKAPE MDR/CRE/CRAB panel (KPC, NDM-1, OXA-23) + LC-MS intracellular accumulation assay (Hergenrother eNTRy rules) + spontaneous resistance frequency + WGS."
    },
    "counterScreen": [
      "Polymyxin/cationic detergent check: test MIC shift in high-Mg\u00b2\u207a/Ca\u00b2\u207a (5 mM) cation-adjusted MHB \u2014 cationic LPS-binders lose >8\u00d7 potency in high divalent cations.",
      "Hemolysis + HK-2 renal proximal tubule / HepG2 cytotoxicity (critical for Gram\u2212 peptide/aminoglycoside leads).",
      "\u03b2-Lactamase stability panel (KPC-2, NDM-1, AmpC) if fraction shows \u03b2-lactam-like spheroplast phenotype."
    ],
    "moaBridge": [
      "Outer Membrane / LPS (LpxC, Lpt, BamA): E. coli \u03c3E (PrpoE) envelope-stress reporter + membrane-blebbing morphology + sensitization to vancomycin/rifampicin (OM permeabilization).",
      "Cell Wall (PBP2 vs PBP3): Microscopy shows spherical rounding (PBP2) vs. extreme filamentation (PBP3) within 60 min.",
      "Efflux / Resistance Breaker: If inactive alone on WT but rescues meropenem/ciprofloxacin by \u22654\u00d7, evaluate \u03b2-lactamase inhibition (nitrocefin assay) or AcrAB-TolC efflux inhibition (Hoechst 33342 accumulation)."
    ],
    "dereplication": [
      "Polymyxins / colistin (Paenibacillus, m/z 1155\u20131203, multiply charged [M+2H]\u00b2\u207a/[M+3H]\u00b3\u207a).",
      "Streptothricins (Streptomyces, polar nourseothricin complex, m/z 503 + 128n Lys ladder) \u2014 #1 rediscovered Gram\u2212 soil hit!",
      "Aminoglycosides (streptomycin m/z 582.27, kanamycin m/z 485.25) & tetracyclines (m/z 445.16) \u2014 check early by polar HILIC-MS."
    ]
  },
  "yeast-pathogens": {
    "primaryAssay": {
      "crude": "CLSI M27-style microdilution or resazurin/AlamarBlue viability screen against C. albicans (plus efflux-null cdr1\u0394/mdr1\u0394 mutant for crude sensitivity), C. auris, and C. neoformans at 50\u2013200 \u00b5g/mL; positive control: fluconazole or amphotericin B.",
      "fraction": "Serial dilution MIC + fungicidal (MFC) determination across azole-R C. auris and C. neoformans; monitor hyphal-switching inhibition in C. albicans Spider/RPMI media.",
      "pure": "Broad Candida/Cryptococcus clinical panel + checkerboard synergy with fluconazole/caspofungin + mammalian Vero/HepG2 SI (must exceed 20\u00d7 given shared eukaryotic machinery)."
    },
    "counterScreen": [
      "Mammalian cytotoxicity (HepG2 / HEK293) is NON-NEGOTIABLE: fungi are eukaryotes, so actin/tubulin/ribosome poisons kill both yeast and human cells equally (SI ~ 1).",
      "Sheep RBC hemolysis \u2014 catches amphiphilic saponins and non-selective polyenes.",
      "CYP3A4 / human CYP51 counter-screen for azole-like nitrogen heterocycles."
    ],
    "moaBridge": [
      "Ergosterol / Polyene Rescue: Add exogenous ergosterol (100\u2013200 \u00b5g/mL) \u2014 \u22658\u00d7 MIC increase instantly diagnoses a direct ergosterol binder (polyene-like)!",
      "Cell Wall (Fks1 / Gwt1): Sorbitol osmotic-protection assay (0.8 M sorbitol rescues cell-wall inhibitors by \u22654\u00d7 MIC) + Calcofluor White chitin stress staining.",
      "Haploinsufficiency / Chemical Genetics: S. cerevisiae heterozygous deletion pool (HIP-HOP) or C. albicans GRACE library pinpoints exact fungal gene targets from \u00b5g quantities."
    ],
    "dereplication": [
      "Polyene macrolides (amphotericin B m/z 924.50, nystatin m/z 926.51, filipin) \u2014 unmistakable 3-peak UV-vis triplet at 360\u2013408 nm!",
      "Plant triterpene/steroidal saponins (strong foaming + hemolysis + ergosterol/cholesterol binding).",
      "Cycloheximide (m/z 282.17, fungal/eukaryotic ribosome poison \u2014 kills HepG2 equally) and gliotoxin (m/z 327.05)."
    ]
  },
  "filamentous-molds": {
    "primaryAssay": {
      "crude": "A. fumigatus conidial germination & XTT/resazurin metabolic reduction screen in 96-well plates (50\u2013200 \u00b5g/mL); include an azole-resistant TR34/L98H strain early to prioritize novel MoAs over CYP51 rediscovery.",
      "fraction": "Minimum Effective Concentration (MEC \u2014 aberrant hyper-branched hyphal tips, classic for Fks1/Gwt1) vs. complete MIC/MFC lysis readout across HPLC fractions.",
      "pure": "CLSI M38 broth microdilution vs. WT + TR34/L98H A. fumigatus + Mucorales/Fusarium spectrum + time-lapse hyphal-tip microscopy + HepG2 SI."
    },
    "counterScreen": [
      "Mammalian cytotoxicity (HepG2 / A549 lung epithelial) \u2014 filters out general eukaryotic mycotoxins (trichothecenes, cytochalasins, gliotoxin).",
      "Exogenous pyrimidine (uridine/uracil) rescue \u2014 quickly identifies DHODH / pyrimidine pathway hits like olorofim!",
      "Lung surfactant / serum binding assay (essential for invasive pulmonary aspergillosis translation)."
    ],
    "moaBridge": [
      "Fungal DHODH (Olorofim-like): Exogenous uridine/orotate supplementation completely rescues A. fumigatus growth; note intrinsic inactivity against Candida/Mucorales.",
      "Cell Wall / GPI-Anchor (Fks1 / Gwt1): Microscopic stubby hyper-branched hyphal tips (MEC phenotype) + osmotic stabilization by 0.8 M sorbitol.",
      "Ergosterol Biosynthesis (CYP51A): GC-MS/LC-MS sterol profiling shows lanosterol/eburicol accumulation + loss of ergosterol."
    ],
    "dereplication": [
      "Echinocandins / pneumocandins (fungal lipohexapeptides, m/z 1065\u20131270) & enfumafungin-class triterpenoids.",
      "Strobilurins / azoxystrobin-like respiratory Complex III inhibitors (fungal basidiomycete metabolites, m/z 258\u2013404).",
      "Gliotoxin, fumagillin (m/z 459.24), and cycloheximide (poor mammalian SI)."
    ]
  },
  "mitotic-dna-payloads": {
    "primaryAssay": {
      "crude": "Differential Cytotoxicity Screen! Screen crude extracts (10\u2013100 \u00b5g/mL) in parallel against cancer line (HeLa / A549 / HCT-116) AND non-transformed human cells (MRC-5 / RPE-1 / PBMC) using CellTiter-Glo or SRB; prioritize hits with >5\u00d7 selectivity OR sub-\u00b5g/mL ultra-potency (ADC warhead candidates!).",
      "fraction": "High-content Cell Painting / G2-M mitotic arrest (phospho-Histone H3) + \u03b3H2AX DNA-damage immunofluorescence across active HPLC fractions; benchmark IC50 against paclitaxel (5 nM) and SN-38 (10 nM).",
      "pure": "NCI-60 5-dose panel + COMPARE algorithm (fingerprint matching rapidly identifies tubulin, Topo I, Topo II, or novel MoA!) + biochemical tubulin polymerization or Topo I/II cleavage assay."
    },
    "counterScreen": [
      "Detergent / membrane lysis gate (LDH release at 2 h) \u2014 immediately eliminates saponins, fatty acids, and nonspecific membrane disruptors.",
      "Redox / ROS artifact check (\u00b1 5 mM N-acetylcysteine or catalase) \u2014 weeds out polyphenolic catechol/quinone H2O2 generators in plant extracts.",
      "P-gp / MDR1 efflux ratio (KB-3-1 vs. KB-V1) to assess whether the scaffold overcomes multidrug resistance."
    ],
    "moaBridge": [
      "Microtubule Stabilizer vs. Destabilizer: Cell-free purified porcine/bovine tubulin turbidity assay (340 nm) cleanly separates taxane/epothilone stabilizers (accelerated polymerization) from vinca/maytansine destabilizers (blocked polymerization)!",
      "Topoisomerase I vs. II Poison: Plasmid supercoiled pBR322 DNA relaxation & decatenation gel (kDNA) + KCl-SDS trapped cleavage-complex band.",
      "ADC Payload Potential: Ultra-potent natural products (IC50 < 1 nM) with low standalone therapeutic index are prized as Antibody-Drug Conjugate payloads if they bear a clean conjugatable handle (amine, hydroxyl, disulfide)."
    ],
    "dereplication": [
      "Anthracyclines (doxorubicin/daunorubicin, Streptomyces, red-orange UV 480 nm) & actinomycin D (m/z 1255.64).",
      "Plant lignans (podophyllotoxin m/z 415.14), cardiac glycosides (ouabain/digoxin \u2014 potent Na+/K+-ATPase toxins in human lines!), and cucurbitacins.",
      "Fungal cytochalasins (m/z 478\u2013508, actin-capping multinucleated phenotype) & trichothecenes."
    ]
  },
  "proteostasis-epigenetic": {
    "primaryAssay": {
      "crude": "Cell-based pathway reporters beat raw biochemical lysates for crude extracts: Ub-G76V-GFP proteasome accumulation reporter (MM.1S / HeLa), Hsp70-luciferase heat-shock reporter (Hsp90), or cellular HDAC fluorogenic assay (Boc-Lys(Ac)-AMC) at 25\u2013100 \u00b5g/mL.",
      "fraction": "Counter-profile active fractions in proteasome-inhibitor-sensitive MM.1S vs. solid tumor lines + purified 20S proteasome \u03b25/\u03b22/\u03b21 fluorogenic assay (with 0.01% Triton X-100 to prevent aggregation artifacts).",
      "pure": "Active-site competition probe profiling (MV151 / Bodipy-epoxomicin for proteasome; FITC-geldanamycin FP assay for Hsp90; recombinant HDAC1\u201311 isoform panel; FKBP12\u2013mTOR TR-FRET)."
    },
    "counterScreen": [
      "DTT / GSH thiol-reactivity assay (1 mM DTT): nonspecific Michael acceptors & quinones lose all activity in DTT, whereas selective \u03b2-lactones (salinosporamide) or disulfide prodrugs (romidepsin \u2014 activated by GSH!) show distinct signatures.",
      "0.01% Triton X-100 detergent test in biochemical 20S proteasome and HDAC assays to reject colloidal aggregators.",
      "Zinc-chelation selectivity check (EDTA/Zn\u00b2\u207a titration) for HDAC hits to distinguish selective pharmacophores from crude metal chelators."
    ],
    "moaBridge": [
      "20S Proteasome: Poly-ubiquitinated protein ladder on Western blot + rapid Ub-GFP accumulation + selective inhibition of Suc-LLVY-AMC (chymotrypsin-like \u03b25) without killing non-proteasome proteases.",
      "Hsp90 Chaperone: Simultaneous client degradation (HER2, Raf-1, Akt drop) paired with strong compensatory Hsp70 upregulation (pathognomonic signature!).",
      "Class I HDAC vs. mTOR: Hyper-acetylated Histone H3 (Ac-H3K9) + p21 induction (HDAC) vs. rapid loss of phospho-S6K/4E-BP1 + G1 arrest without acute necrosis (mTOR/rapalog)."
    ],
    "dereplication": [
      "Polyphenols / tannins (EGCG, ellagic acid) & plant quinones (juglone, plumbagin) give false positives in cell-free 20S proteasome & HDAC assays \u2014 always strip plants with PVPP!",
      "Geldanamycin (m/z 561.28, yellow benzoquinone ansamycin) & radicicol (m/z 365.08, fungal resorcylic acid lactone) \u2014 frequent microbial Hsp90 rediscoveries.",
      "Trichostatin A (m/z 303.17), trapoxins, and rapamycin (m/z 914.56, [M+Na]+ 936.54) \u2014 check NPAtlas/GNPS early."
    ]
  },
  "protozoa-apicomplexa-kineto": {
    "primaryAssay": {
      "crude": "Whole-organism blood-stage phenotypic screens tolerate crude extracts well (25\u2013100 \u00b5g/mL): P. falciparum 3D7 (CQ-S) & Dd2 (MDR) SYBR Green I DNA assay in human RBCs, or T. brucei bloodstream-form resazurin viability assay.",
      "fraction": "IC50 dose-response across drug-sensitive + MDR parasite lines (P. falciparum Dd2/W2; L. donovani intramacrophage amastigotes) paired with bioactivity-based molecular networking.",
      "pure": "Stage-specificity & parasite reduction ratio (PRR \u2014 fast-killing artemisinin-like vs. slow-killing atovaquone/DSM265-like), cross-resistance profiling on mutant lines (PfATP4, PfDHODH, CytB, K13), and in vitro resistance selection + WGS."
    },
    "counterScreen": [
      "HepG2 / THP-1 host-cell cytotoxicity (essential! Target Selectivity Index CC50/IC50 \u2265 10 for crude extracts, \u2265 50 for purified leads).",
      "Uninfected human RBC hemolysis assay (for P. falciparum screens \u2014 hemolytic saponins mimic antimalarial activity by lysing host erythrocytes!).",
      "Isopentenyl pyrophosphate (IPP 200 \u00b5M) rescue \u2014 diagnoses apicoplast 'delayed-death' hits in P. falciparum."
    ],
    "moaBridge": [
      "Mitochondrial Electron Transport / DHODH: Transgenic P. falciparum expressing yeast cytosolic DHODH (yDHODH) becomes completely resistant to BOTH Cytochrome bc1 (atovaquone) and PfDHODH (DSM265) inhibitors \u2014 single-assay MoA diagnosis!",
      "Heme / Food Vacuole (Artemisinin/Quinine): \u03b2-Hematin (hemozoin) formation inhibition assay + ring-stage survival assay (RSA0-3h) in Kelch13 C580Y mutant.",
      "Kinetoplastid Proteasome vs. Redox: Ubiquitin accumulation in T. cruzi/L. donovani + TryR DTNB enzyme assay vs. mammalian glutathione reductase selectivity."
    ],
    "dereplication": [
      "Plant sesquiterpene lactones (artemisinin m/z 283.15, parthenolide), cinchona alkaloids (quinine m/z 325.19), and berberine (m/z 336.12, bright yellow fluorescence).",
      "Naphthoquinones (lapachol m/z 243.10, plumbagin m/z 189.05) \u2014 active in redox/bc1 screens but check mammalian SI carefully.",
      "Saponins & free fatty acids (cause RBC lysis in P. falciparum screens \u2192 always check RBC hemolysis!)."
    ]
  },
  "helminths-nematodes": {
    "primaryAssay": {
      "crude": "BSL-1 Caenorhabditis elegans (N2 wild-type) 96-well motility / thrashing & larval development assay at 50\u2013250 \u00b5g/mL \u2014 ideal benchtop surrogate for parasitic nematodes requiring zero BSL-2/3 containment! For flatworms: S. mansoni newly transformed schistosomula (NTS) motility.",
      "fraction": "Automated worm-tracker / microscopic paralysis scoring (24 h & 72 h) across RP-HPLC fractions; counter-test on ivermectin-resistant C. elegans (avr-14; avr-15; glc-1 triple mutant) and benzimidazole-resistant (ben-1) strains!",
      "pure": "Dose-response EC50 on C. elegans N2 + mutant resistance panel + parasitic nematode validation (Haemonchus contortus L3/exsheathed L3 or adult S. mansoni) + mammalian HepG2/neurotoxicity SI."
    },
    "counterScreen": [
      "E. coli OP50 food-source viability check! If your extract kills the OP50 bacterial lawn, C. elegans starves/arrests \u2014 use heat-killed OP50 or axenic media to separate true anthelmintics from antibiotics!",
      "Mammalian HepG2 & SH-SY5Y neuronal counter-screen (and GABAA receptor selectivity vs. invertebrate GluCl).",
      "Cuticle permeability check: test C. elegans bus-8 or bus-17 cuticle-permeable mutant alongside WT N2 to detect active compounds blocked by the nematode cuticle."
    ],
    "moaBridge": [
      "Invertebrate GluCl Channel (Ivermectin-like): Rapid flaccid paralysis + complete arrest of pharyngeal pumping within 1\u20132 h; loss of activity in C. elegans avr-14; avr-15; glc-1 triple mutant confirms GluCl!",
      "Nematode \u03b2-Tubulin (Albendazole-like): Slow embryonic lethality / 'uncoordinated' (Unc) larval arrest; complete resistance in C. elegans ben-1 deletion mutant confirms \u03b2-tubulin!",
      "Schistosome TRPM_PZQ / Ca\u00b2\u207a Influx (Praziquantel-like): Rapid spastic muscular contraction ('curling') + tegumental blebbing within minutes, dependent on extracellular Ca\u00b2\u207a."
    ],
    "dereplication": [
      "Avermectins & milbemycins (Streptomyces avermitilis / hygroscopicus, m/z 875.51 [M+H]+ / 897.49 [M+Na]+) \u2014 #1 ultra-potent bacterial hit in C. elegans screens!",
      "Fungal cyclooctadepsipeptides (PF1022A / emodepside class, Rosellinia, m/z 949.55) & paraherquamides / marcfortines (Penicillium/Aspergillus).",
      "Bacterial violacein, phenazines (pyocyanin), and plant condensed tannins/alkaloids (nicotine/arecoline cause cholinergic spastic paralysis)."
    ]
  }
};

  const DISEASES = [
  {
    "id": "antibiotics",
    "name": "Antibiotics",
    "status": "active",
    "description": "Environmental bacterial & fungal extract screens across all 6 ESKAPE pathogens\u2014with Gram+/Gram\u2212 permeability rules, efflux-null surrogates, and NP rediscovery alerts.",
    "tags": [
      "6 ESKAPE",
      "18 Targets",
      "37 Scaffolds",
      "Crude-Friendly"
    ],
    "step2Label": "Gram Class",
    "step2Eyebrow": "Cell Envelope Architecture",
    "step2Title": "Choose Gram Classification",
    "step2Desc": "Cell-envelope architecture dictates molecular weight limits, efflux barriers, and which membrane targets can be hit directly from crude extracts.",
    "step3Label": "ESKAPE Pathogen",
    "step3Eyebrow": "Priority ESKAPE Pathogens",
    "step3Desc": "WHO-prioritized ESKAPE pathogens paired with hyperpermeable/efflux-null screening surrogates and dereplication watchlists."
  },
  {
    "id": "antifungals",
    "name": "Antifungals",
    "status": "active",
    "description": "WHO Top 4 Critical fungal pathogens\u2014capturing glucan synthase (Fks1), GPI-anchor (Gwt1), ergosterol, and mold-selective DHODH screens with eukaryotic selectivity gates.",
    "tags": [
      "Top 4 Fungi",
      "6 Targets",
      "12 Scaffolds",
      "Crude-Friendly"
    ],
    "step2Label": "Fungal Class",
    "step2Eyebrow": "Fungal Morphotype & Wall",
    "step2Title": "Choose Fungal Pathogen Class",
    "step2Desc": "Eukaryotic yeasts and filamentous molds differ sharply in capsule barriers, glucan composition, and host-selectivity requirements.",
    "step3Label": "Fungal Pathogen",
    "step3Eyebrow": "WHO Top 4 Critical Fungal Pathogens",
    "step3Desc": "Select from the 4 WHO Critical Priority invasive fungal pathogens with osmotic/ergosterol MoA rescue diagnostics."
  },
  {
    "id": "oncology",
    "name": "NP Oncology & ADC Payloads",
    "status": "active",
    "description": "Natural-product-validated oncology screens replacing synthetic kinase panels\u2014covering microtubules, Topo I/II, 20S proteasome, Hsp90, HDAC, and mTOR/ADC warhead pathways.",
    "tags": [
      "4 NP Panels",
      "8 Targets",
      "16 NP Scaffolds",
      "ADC Payloads"
    ],
    "step2Label": "Phenotypic Axis",
    "step2Eyebrow": "Natural-Product Oncology Axis",
    "step2Title": "Choose NP Cytotoxic or Proteostasis Screening Axis",
    "step2Desc": "Natural products from bacteria, fungi, and plants dominate mitotic/DNA-damaging ADC payloads and proteostasis/epigenetic modulators\u2014not synthetic mutant-kinase pockets.",
    "step3Label": "Screening Panel",
    "step3Eyebrow": "Phenotypic Cell & Reporter Panels",
    "step3Desc": "Select an extract-compatible phenotypic or reporter panel designed to separate selective NP bioactives from nonspecific cytotoxins and saponins."
  },
  {
    "id": "antiparasitics",
    "name": "Antiparasitics & NTDs",
    "status": "active",
    "description": "High-yield natural product screens across Plasmodium, Trypanosoma/Leishmania, Schistosoma, and BSL-1 C. elegans nematode surrogates\u2014home to artemisinin and ivermectin.",
    "tags": [
      "4 Parasite Panels",
      "8 Targets",
      "14 Scaffolds",
      "BSL-1 Option"
    ],
    "step2Label": "Parasite Class",
    "step2Eyebrow": "Parasite Clade & Biosafety Tier",
    "step2Title": "Choose Protozoan or Helminth / C. elegans Class",
    "step2Desc": "Whole-organism antiparasitic screens tolerate crude environmental extracts remarkably well when paired with a HepG2/RBC Selectivity Index counter-screen.",
    "step3Label": "Parasite / Model",
    "step3Eyebrow": "Priority Parasites & BSL-1 Surrogates",
    "step3Desc": "Select a protozoan pathogen or BSL-1 C. elegans / flatworm phenotypic model to inspect its screening triage, MoA bridge, and validated targets."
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
    "id": "mitotic-dna-payloads",
    "diseaseId": "oncology",
    "name": "Mitotic Poisons & DNA-Damaging Payloads",
    "tone": "cobalt",
    "badge": "Cytoskeleton \u00b7 Topo I/II \u00b7 ADC Warheads",
    "summaryList": "Mitotic Arrest Panel \u00b7 Topo I/II Cleavage Panel",
    "description": "The historical powerhouse of natural-product oncology (taxanes, vincas, maytansinoids, epothilones, camptothecins, anthracyclines). Ultra-potent picomolar-to-nanomolar hits with narrow standalone windows now command top value as Antibody-Drug Conjugate (ADC) payloads.",
    "medchemRule": "Screen extracts in paired cancer vs. non-transformed cells (MRC-5/RPE-1) + 2 h LDH lysis check to remove lytic saponins. For ultra-potent hits (IC50 < 1 nM), inspect conjugatable handles (OH, NH2, S-S) for ADC linker attachment.",
    "layers": [
      {
        "label": "Differential Cytotoxicity & LDH Gate",
        "detail": "Cancer vs. non-tumor + lysis filter",
        "highlight": true
      },
      {
        "label": "Microtubule Dynamics (\u03b1/\u03b2-Tubulin)",
        "detail": "Taxane stabilizers \u00b7 Vinca/Maytansine destabilizers",
        "highlight": false
      },
      {
        "label": "Nuclear Topoisomerases (TOP1 / TOP2)",
        "detail": "Camptothecin \u00b7 Etoposide \u00b7 Anthracyclines",
        "highlight": false
      }
    ]
  },
  {
    "id": "proteostasis-epigenetic",
    "diseaseId": "oncology",
    "name": "Proteostasis, Chaperone & Epigenetic Axis",
    "tone": "rose",
    "badge": "20S Proteasome \u00b7 Hsp90 \u00b7 HDAC \u00b7 mTOR",
    "summaryList": "Proteasome/Hsp90 Panel \u00b7 Chromatin/mTOR Panel",
    "description": "Evolutionarily conserved stress-response, protein-degradation, and chromatin targets repeatedly conquered by marine/soil actinomycetes and fungi (salinosporamide A, epoxomicin, geldanamycin, radicicol, romidepsin, rapamycin).",
    "medchemRule": "Use cellular reporter screens (Ub-GFP, Hsp70-luc, Ac-H3) on crude extracts rather than raw biochemical lysates\u2014strip plant extracts with PVPP first and run DTT/Triton X-100 controls on fractions to reject PAINS quinones.",
    "layers": [
      {
        "label": "20S Proteasome & Hsp90 Chaperone",
        "detail": "Salinosporamide \u00b7 Epoxomicin \u00b7 Geldanamycin",
        "highlight": true
      },
      {
        "label": "Class I HDAC Chromatin Remodeling",
        "detail": "Romidepsin (disulfide prodrug) \u00b7 Trichostatin A",
        "highlight": false
      },
      {
        "label": "FKBP12\u2013mTOR Molecular Glue Axis",
        "detail": "Rapamycin \u00b7 Everolimus macrocycles",
        "highlight": false
      }
    ]
  },
  {
    "id": "protozoa-apicomplexa-kineto",
    "diseaseId": "antiparasitics",
    "name": "Protozoa (Apicomplexa & Kinetoplastids)",
    "tone": "amber",
    "badge": "Malaria \u00b7 Trypanosoma \u00b7 Leishmania",
    "summaryList": "P. falciparum \u00b7 Trypanosoma / Leishmania",
    "description": "Unicellular eukaryotic parasites harboring unique druggable biology\u2014hemoglobin-digesting food vacuoles, apicoplasts, species-divergent mitochondrial DHODH/Cyt bc1, trypanothione redox, and selective kinetoplastid 20S proteasomes.",
    "medchemRule": "Pair every whole-parasite crude-extract screen with HepG2/THP-1 cytotoxicity (target SI \u2265 10 crude, \u2265 50 pure) and an uninfected RBC hemolysis check (for P. falciparum) to catch hemolytic saponins.",
    "layers": [
      {
        "label": "Food Vacuole & Heme Activation",
        "detail": "Artemisinin \u00b7 Quinine \u00b7 Hemozoin",
        "highlight": true
      },
      {
        "label": "Mitochondrial bc1 & PfDHODH",
        "detail": "Atovaquone \u00b7 Lapachol \u00b7 DSM265",
        "highlight": false
      },
      {
        "label": "Kinetoplastid Proteasome & TryR",
        "detail": "LXE408 \u00b7 Plumbagin \u00b7 Berberine",
        "highlight": false
      }
    ]
  },
  {
    "id": "helminths-nematodes",
    "diseaseId": "antiparasitics",
    "name": "Helminths & Nematodes (BSL-1 C. elegans)",
    "tone": "forest",
    "badge": "BSL-1 Surrogate \u00b7 Invertebrate Ion Channels",
    "summaryList": "C. elegans / Nematodes \u00b7 S. mansoni",
    "description": "Multicellular parasitic worms whose invertebrate-exclusive neuromuscular ion channels (GluCl, Slo-1) and divergent \u03b2-tubulins yielded blockbuster microbial anthelmintics (ivermectin, milbemycins, emodepside). C. elegans allows high-throughput whole-animal NP screening on a standard BSL-1 bench!",
    "medchemRule": "Always control for OP50 E. coli food killing (use heat-killed OP50 or axenic media) and run parallel cuticle-permeable bus-8/bus-17 + ivermectin-R (avr-14/15/glc-1) mutant strains to spot novel MoAs immediately.",
    "layers": [
      {
        "label": "Nematode Cuticle & Pharyngeal Pump",
        "detail": "bus-8 permeable mutant catches polar leads",
        "highlight": true
      },
      {
        "label": "Invertebrate GluCl Cl\u207b Channels",
        "detail": "Ivermectin \u00b7 Moxidectin macrocyclic lactones",
        "highlight": false
      },
      {
        "label": "\u03b2-Tubulin & Schistosome TRPM / TGR",
        "detail": "Albendazole \u00b7 Praziquantel \u00b7 Artemether",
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
    "id": "mitotic-arrest-panel",
    "diseaseId": "oncology",
    "subClassId": "mitotic-dna-payloads",
    "code": "MT",
    "isLatin": false,
    "name": "Mitotic Arrest & Tubulin Panel",
    "clinicalCode": "HeLa / A549 \u00b7 G2/M pH3 + Tubulin Turbidity",
    "priorityLabel": "High NP Yield",
    "priorityClass": "high",
    "description": "Phenotypic cell-cycle arrest screen paired with cell-free tubulin polymerization turbidity\u2014the fastest route to discover microtubule stabilizers (taxane/epothilone-like) or picomolar ADC destabilizers (maytansine/auristatin-like) from bacteria, fungi, and plants.",
    "hallmarks": [
      "G2/M arrest (pH3+)",
      "340 nm tubulin assay",
      "ADC warhead potency"
    ],
    "medchemFocus": "Prioritize scaffolds active against P-gp/MDR1-overexpressing lines (like epothilones) or bearing clean conjugatable amines/hydroxyls for ADC payload development."
  },
  {
    "id": "dna-topo-panel",
    "diseaseId": "oncology",
    "subClassId": "mitotic-dna-payloads",
    "code": "TP",
    "isLatin": false,
    "name": "DNA Damage & Topoisomerase Panel",
    "clinicalCode": "\u03b3H2AX / pBR322 Relaxation + kDNA Decatenation",
    "priorityLabel": "High NP Yield",
    "priorityClass": "high",
    "description": "Screens environmental extracts for interfacial Topoisomerase I and II cleavage-complex poisons (camptothecin/SN-38, podophyllotoxin/etoposide, anthracycline classes) while separating true enzyme poisons from nonspecific DNA intercalators.",
    "hallmarks": [
      "\u03b3H2AX DSB foci",
      "Topo I vs. II gels",
      "SN-38 / DXd ADC class"
    ],
    "medchemFocus": "Counter-screen against ROS/redox quinones (\u00b1 N-acetylcysteine) and test cross-resistance in TOP1/TOP2A-deficient cells to confirm true interfacial poisoning."
  },
  {
    "id": "proteostasis-stress-panel",
    "diseaseId": "oncology",
    "subClassId": "proteostasis-epigenetic",
    "code": "PS",
    "isLatin": false,
    "name": "Proteasome & Hsp90 Stress Panel",
    "clinicalCode": "MM.1S Myeloma \u00b7 Ub-GFP & Hsp70-Luc Reporters",
    "priorityLabel": "High NP Yield",
    "priorityClass": "high",
    "description": "Cell-based proteotoxic stress panel combining multiple myeloma sensitivity (proteasome addiction) with Ub-G76V-GFP and Hsp70-luciferase reporters\u2014capturing marine/soil \u03b2-lactones, epoxyketones, ansamycins, and resorcylic acid lactones.",
    "hallmarks": [
      "Ub-GFP accumulation",
      "Hsp70 induction",
      "Bortezomib-R bypass"
    ],
    "medchemFocus": "Test active fractions for \u03b25/\u03b22/\u03b21 pan-proteasome coverage (overcoming bortezomib resistance) and avoid reactive quinone hepatotoxicity (radicicol/non-quinone Hsp90 chemotypes)."
  },
  {
    "id": "chromatin-mtor-panel",
    "diseaseId": "oncology",
    "subClassId": "proteostasis-epigenetic",
    "code": "EP",
    "isLatin": false,
    "name": "Chromatin (HDAC) & mTOR Axis Panel",
    "clinicalCode": "Ac-H3K9 / Cellular HDAC + pS6K / Autophagy",
    "priorityLabel": "Selective Modulators",
    "priorityClass": "approved",
    "description": "Targets fungal/bacterial cyclic-peptide and hydroxamate HDAC inhibitors (romidepsin, trichostatin A) alongside polyketide macrocyclic molecular glues that recruit FKBP12 to block mTORC1 signaling without acute necrosis.",
    "hallmarks": [
      "Hyper-acetylated H3",
      "GSH-activated prodrugs",
      "FKBP12 molecular glue"
    ],
    "medchemFocus": "Evaluate Class I (HDAC1/2/3) selectivity over HDAC6/pan-HDAC to widen therapeutic window; for mTOR hits, verify FKBP12 dependency via FK506 competition."
  },
  {
    "id": "p-falciparum",
    "diseaseId": "antiparasitics",
    "subClassId": "protozoa-apicomplexa-kineto",
    "code": "Pf",
    "isLatin": true,
    "name": "Plasmodium falciparum",
    "clinicalCode": "Malaria \u00b7 3D7 (CQ-S) / Dd2 (MDR) Blood Stage",
    "priorityLabel": "WHO Critical",
    "priorityClass": "critical",
    "description": "Lethal human malaria parasite with rising artemisinin partial resistance (PfKelch13 C580Y). Erythrocytic SYBR Green I viability screens run cleanly on crude plant, fungal, and bacterial extracts with unmatched NP historical ROI.",
    "hallmarks": [
      "SYBR Green I screen",
      "yDHODH MoA diagnostic",
      "RBC hemolysis gate"
    ],
    "medchemFocus": "Prioritize fast-killing scaffolds active on both 3D7 and MDR Dd2/Kelch13-mutant lines with HepG2 Selectivity Index \u2265 10 (crude) or \u2265 50 (pure) and zero RBC lysis."
  },
  {
    "id": "kinetoplastids",
    "diseaseId": "antiparasitics",
    "subClassId": "protozoa-apicomplexa-kineto",
    "code": "Kn",
    "isLatin": true,
    "name": "Trypanosoma & Leishmania spp.",
    "clinicalCode": "HAT \u00b7 Chagas (T. cruzi) \u00b7 Visceral Leishmaniasis",
    "priorityLabel": "WHO NTD Priority",
    "priorityClass": "high",
    "description": "Kinetoplastid protozoan pathogens relying on parasite-specific trypanothione redox metabolism and structurally divergent 20S proteasomes. Bloodstream T. brucei resazurin assays provide rapid, extract-tolerant primary screening.",
    "hallmarks": [
      "T. brucei resazurin",
      "L. donovani amastigote",
      "Parasite-selective 20S"
    ],
    "medchemFocus": "Verify activity against intracellular amastigotes (not just extracellular promastigotes) with THP-1 macrophage host viability \u2265 85% and check TryR vs. human GR selectivity."
  },
  {
    "id": "c-elegans-nematodes",
    "diseaseId": "antiparasitics",
    "subClassId": "helminths-nematodes",
    "code": "Ce",
    "isLatin": true,
    "name": "C. elegans & Parasitic Nematodes",
    "clinicalCode": "BSL-1 Surrogate \u00b7 N2 / bus-8 / avr-14;15;glc-1",
    "priorityLabel": "Crude-Extract Ideal",
    "priorityClass": "approved",
    "description": "The premier BSL-1 whole-animal phenotypic screen for any academic NP lab. Captures invertebrate-selective ion-channel modulators (ivermectin, emodepside) and tubulin blockers with instant genetic MoA validation via mutant worm strains!",
    "hallmarks": [
      "BSL-1 benchtop screen",
      "Pharyngeal pump assay",
      "Mutant MoA genetics"
    ],
    "medchemFocus": "Always use heat-killed OP50 food so antibacterial extracts don't register as false anthelmintics; test cuticle-permeable bus-8 worms alongside WT N2 to detect polar active leads."
  },
  {
    "id": "schistosoma",
    "diseaseId": "antiparasitics",
    "subClassId": "helminths-nematodes",
    "code": "Sm",
    "isLatin": true,
    "name": "Schistosoma mansoni",
    "clinicalCode": "Schistosomiasis \u00b7 NTS & Adult Flatworm",
    "priorityLabel": "WHO NTD Priority",
    "priorityClass": "high",
    "description": "Blood fluke affecting >250 million people worldwide, currently reliant on a single drug (praziquantel) that lacks activity against juvenile worms. Newly transformed schistosomula (NTS) allow 96-well extract screening.",
    "hallmarks": [
      "NTS motility screen",
      "Juvenile worm gap",
      "SmTGR redox & TRPM"
    ],
    "medchemFocus": "Seek natural-product scaffolds active against BOTH juvenile schistosomula and adult worms (closing praziquantel's major clinical gap) while maintaining high mammalian SI."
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
    "id": "np-onc-tubulin",
    "diseaseId": "oncology",
    "subClasses": [
      "mitotic-dna-payloads"
    ],
    "name": "Microtubule Dynamics (Stabilizers & Destabilizers)",
    "compartment": "Cytoskeleton / Mitotic Spindle",
    "description": "Lock polymerized \u03b2-tubulin taxane pockets (paclitaxel, epothilone) or cap vinca/maytansine interfaces to trigger catastrophic mitotic arrest and ADC bystander killing."
  },
  {
    "id": "np-onc-topo",
    "diseaseId": "oncology",
    "subClasses": [
      "mitotic-dna-payloads"
    ],
    "name": "Topoisomerase I/II & DNA Cleavage Poisons",
    "compartment": "Nucleus / Replication Fork",
    "description": "Interfacially trap TOP1\u2013DNA (camptothecin, SN-38) or TOP2\u2013DNA (etoposide, doxorubicin) covalent cleavage complexes to induce lethal replication double-strand breaks."
  },
  {
    "id": "np-onc-proteasome",
    "diseaseId": "oncology",
    "subClasses": [
      "proteostasis-epigenetic"
    ],
    "name": "20S Proteasome & Hsp90 Chaperone Axis",
    "compartment": "Cytosol / Proteostasis Network",
    "description": "Block 20S proteasome \u03b25 catalytic Thr1 (salinosporamide A, epoxomicin) or Hsp90 N-terminal ATPase folding (geldanamycin, radicicol) to collapse oncogenic proteostasis."
  },
  {
    "id": "np-onc-epigenetic-mtor",
    "diseaseId": "oncology",
    "subClasses": [
      "proteostasis-epigenetic"
    ],
    "name": "Chromatin (HDAC) & mTOR Molecular Glues",
    "compartment": "Nucleus / Lysosome\u2013mTORC1",
    "description": "Chelate Class I HDAC catalytic Zn\u00b2\u207a via fungal/bacterial cyclic peptides or recruit FKBP12 to allosterically silence mTORC1 signaling."
  },
  {
    "id": "para-redox-heme",
    "diseaseId": "antiparasitics",
    "subClasses": [
      "protozoa-apicomplexa-kineto"
    ],
    "name": "Heme Activation & Food Vacuole",
    "compartment": "Parasite Food Vacuole",
    "description": "Exploit Fe\u00b2\u207a-heme released during hemoglobin digestion to activate endoperoxide radicals (artemisinin) or block hemozoin crystallization (quinine)."
  },
  {
    "id": "para-mito-metab",
    "diseaseId": "antiparasitics",
    "subClasses": [
      "protozoa-apicomplexa-kineto"
    ],
    "name": "Mitochondrial Electron Transport & PfDHODH",
    "compartment": "Parasite Mitochondrion",
    "description": "Collapse mitochondrial membrane potential at Cytochrome bc1 Qo (atovaquone, lapachol) or starve pyrimidine synthesis via parasite-selective PfDHODH."
  },
  {
    "id": "para-kineto-proteostasis",
    "diseaseId": "antiparasitics",
    "subClasses": [
      "protozoa-apicomplexa-kineto"
    ],
    "name": "Kinetoplastid 20S Proteasome & Trypanothione Redox",
    "compartment": "Cytosol / Kinetoplastid Redox",
    "description": "Target parasite-selective 20S proteasome \u03b24/\u03b25 pockets (LXE408/GNF6702) or disrupt trypanothione reductase (TryR) oxidative defense."
  },
  {
    "id": "para-neuromuscular",
    "diseaseId": "antiparasitics",
    "subClasses": [
      "helminths-nematodes"
    ],
    "name": "Invertebrate Ion Channels, Tubulin & Tegument",
    "compartment": "Neuromuscular Junction / Tegument",
    "description": "Irreversibly gate invertebrate GluCl Cl\u207b channels (ivermectin), disrupt nematode \u03b2-tubulin (albendazole), or trigger schistosome Ca\u00b2\u207a/SmTGR collapse (praziquantel, artemether)."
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
        "sar": "1,3-Thiazole pyridinium C3 tail binds the PBP2a allosteric pocket, triggering active-site gate opening in MRSA.",
        "npOrigin": "semisynth",
        "npOriginLabel": "Semi-Synthetic NP",
        "producer": "Cephalosporin core (Acremonium chrysogenum)",
        "formula": "C22H21N8O8PS4",
        "exactMass": 684.0103,
        "mhPlus": 685.0176,
        "mhMinus": 683.003,
        "ionLabel": "[M+H]+"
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
        "sar": "Trans-6\u03b1-hydroxyethyl blocks ESBL/AmpC deacylation; potent Gram-negative PBP2/PBP3 inhibitor.",
        "npOrigin": "semisynth",
        "npOriginLabel": "Semi-Synthetic NP",
        "producer": "Thienamycin lineage (Streptomyces cattleya)",
        "formula": "C17H25N3O5S",
        "exactMass": 383.1515,
        "mhPlus": 384.1588,
        "mhMinus": 382.1442,
        "ionLabel": "[M+H]+"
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
        "sar": "Chloro-catechol chelates Fe\u00b3\u207a to hijack TonB-dependent iron uptake across CRAB and P. aeruginosa outer membranes.",
        "npOrigin": "semisynth",
        "npOriginLabel": "Semi-Synthetic NP",
        "producer": "Cephalosporin core + catechol siderophore",
        "formula": "C30H34ClN7O10S2",
        "exactMass": 751.1497,
        "mhPlus": 752.157,
        "mhMinus": 750.1424,
        "ionLabel": "[M+H]+"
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
    ],
    "extractAmenability": "crude",
    "extractAmenabilityLabel": "Crude-Extract Ready",
    "npBenchAssay": "Whole-cell MIC/zone assay against MRSA/ESKAPE paired with \u03b2-lactam-hypersensitive E. coli or B. subtilis; confirm PBP binding via Bocillin-FL fluorescent gel competition.",
    "moaDiagnostic": "Rapid spheroplast (PBP2) or filamentous (PBP3) morphology by phase-contrast microscopy + B. subtilis PliaI cell-wall stress reporter induction.",
    "rediscoveryAlert": "Natural penicillins, cephalosporins, carbapenems (thienamycin), and monobactams are frequent soil actinomycete/fungal hits \u2014 test sensitivity to exogenous \u03b2-lactamase (penicillinase) to flag known \u03b2-lactams immediately!"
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
        "sar": "Compact PEP mimic covalently modifying catalytic Cys115 in the closed MurA-UNAG complex.",
        "npOrigin": "bacteria",
        "npOriginLabel": "NP \u00b7 Bacteria",
        "producer": "Streptomyces fradiae / Pseudomonas syringae",
        "formula": "C3H7O4P",
        "exactMass": 138.0082,
        "mhPlus": 139.0155,
        "mhMinus": 137.0009,
        "ionLabel": "[M+H]+"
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
        "sar": "Non-phosphonate covalent MurA tool compound demonstrating GlpT/UhpT-independent Cys115 engagement.",
        "npOrigin": "fungus",
        "npOriginLabel": "NP \u00b7 Fungus",
        "producer": "Aspergillus terreus",
        "formula": "C7H6O4",
        "exactMass": 154.0266,
        "mhPlus": 155.0339,
        "mhMinus": 153.0193,
        "ionLabel": "[M+H]+"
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
    ],
    "extractAmenability": "fraction",
    "extractAmenabilityLabel": "Fraction Recommended",
    "npBenchAssay": "Whole-cell fosfomycin-hypersensitive screen (with glucose-6-phosphate for GlpT uptake) or purified MurA Pi-release assay (Malachite Green) on SPE fractions.",
    "moaDiagnostic": "Overexpression of murA confers \u22658\u00d7 MIC resistance; UDP-MurNAc-pentapeptide depletion + fosfomycin-resistant MurA C115D mutant confirms active-site Cys115 covalent capture.",
    "rediscoveryAlert": "Fosfomycin (m/z 139.02, very polar) and fungal epoxyquinones (terreic acid, m/z 155.03) \u2014 check DTT reactivity to separate selective MurA covalent inhibitors from nonspecific quinones."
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
        "sar": "Forms five H-bonds with D-Ala-D-Ala on Lipid II, sterically blocking transglycosylation and crosslinking.",
        "npOrigin": "bacteria",
        "npOriginLabel": "NP \u00b7 Bacteria",
        "producer": "Amycolatopsis orientalis",
        "formula": "C66H75Cl2N9O24",
        "exactMass": 1447.4302,
        "mhPlus": 1448.4375,
        "mhMinus": 1446.4229,
        "ionLabel": "[M+H]+"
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
        "sar": "Clamps the invariant pyrophosphate-sugar moiety of Lipid II/III and assembles membrane-damaging fibrils with zero detectable resistance.",
        "npOrigin": "bacteria",
        "npOriginLabel": "NP \u00b7 Bacteria",
        "producer": "Eleftheria terrae (uncultured soil \u03b2-proteobacterium)",
        "formula": "C58H95N15O15",
        "exactMass": 1241.7132,
        "mhPlus": 1242.7205,
        "mhMinus": 1240.7059,
        "ionLabel": "[M+H]+"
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
    ],
    "extractAmenability": "crude",
    "extractAmenabilityLabel": "Crude-Extract Ready",
    "npBenchAssay": "Whole-cell Gram+ screen against MSSA/MRSA/VRE (including uncultured soil bacteria via iChip/OSMAC) \u2014 Lipid II is extracellular on Gram+, making it one of the highest-yield targets for crude NP extracts!",
    "moaDiagnostic": "Exogenous Lipid II antagonism assay (adding purified Lipid II abolishes antibacterial zone/MIC) + intracellular UDP-MurNAc-pentapeptide accumulation by LC-MS.",
    "rediscoveryAlert": "Glycopeptides (vancomycin m/z 1449.43, teicoplanin), lantibiotics (nisin), ramoplanin, and bacitracin \u2014 check D-Ala-D-Ala antagonism vs. VRE activity to distinguish pyrophosphate binders (teixobactin-like) from classic glycopeptides."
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
        "sar": "Strained bridged urea reversibly carbamylates Ser70 across KPC, AmpC, and OXA-48.",
        "npOrigin": "synth",
        "npOriginLabel": "Synthetic Benchmark",
        "producer": "Synthetic diazabicyclooctane (DBO)",
        "formula": "C7H11N3O6S",
        "exactMass": 265.0369,
        "mhPlus": 266.0441,
        "mhMinus": 264.0296,
        "ionLabel": "[M+H]+"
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
        "sar": "Endocyclic double bond + C3-methyl unlock nanomolar CRAB Class D OXA-23/24/58 inhibition.",
        "npOrigin": "synth",
        "npOriginLabel": "Synthetic Benchmark",
        "producer": "Synthetic unsaturated DBO",
        "formula": "C8H11N3O6S",
        "exactMass": 277.0369,
        "mhPlus": 278.0441,
        "mhMinus": 276.0296,
        "ionLabel": "[M+H]+"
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
        "sar": "Electrophilic boron forms a reversible covalent tetrahedral transition-state adduct with KPC Ser70.",
        "npOrigin": "synth",
        "npOriginLabel": "Synthetic Benchmark",
        "producer": "Synthetic cyclic boronate",
        "formula": "C12H16BNO5S",
        "exactMass": 297.0842,
        "mhPlus": 298.0915,
        "mhMinus": 296.0769,
        "ionLabel": "[M+H]+"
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
    ],
    "extractAmenability": "crude",
    "extractAmenabilityLabel": "Crude-Extract Ready",
    "npBenchAssay": "Potentiation / Resistance-Breaker Screen! Screen crude extracts at sub-MIC in combination with meropenem or ampicillin against KPC/NDM-1/AmpC-producing strains, plus colorimetric nitrocefin hydrolysis assay (490 nm).",
    "moaDiagnostic": "Extract shows zero standalone MIC but lowers meropenem/ceftazidime MIC \u22658\u00d7 in \u03b2-lactamase+ strains; confirm direct enzyme inhibition via nitrocefin IC50 (and check EDTA/Zn\u00b2\u207a for metallo-\u03b2-lactamases like NDM-1).",
    "rediscoveryAlert": "Clavulanic acid (m/z 200.06, Streptomyces clavuligerus), olivanic acids, and fungal aspergillomarasmine A (m/z 308.11, potent NDM-1 Zn\u00b2\u207a chelator!)."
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
        "sar": "First-in-class clinical LpxC inhibitor; sub-nanomolar P. aeruginosa potency with terminal primary amine.",
        "npOrigin": "synth",
        "npOriginLabel": "Synthetic Benchmark",
        "producer": "Synthetic hydroxamate LpxC inhibitor",
        "formula": "C22H22N4O3",
        "exactMass": 390.1692,
        "mhPlus": 391.1765,
        "mhMinus": 389.1619,
        "ionLabel": "[M+H]+"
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
        "sar": "Slow, tight-binding picomolar LpxC probe filling the hydrophobic Lipid A acyl tunnel.",
        "npOrigin": "synth",
        "npOriginLabel": "Synthetic Benchmark",
        "producer": "Synthetic biphenyl-acetylene hydroxamate",
        "formula": "C24H27N3O5",
        "exactMass": 437.1951,
        "mhPlus": 438.2023,
        "mhMinus": 436.1878,
        "ionLabel": "[M+H]+"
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
        "sar": "Difluoromethyl headgroup expands picomolar Gram-negative coverage to A. baumannii and P. aeruginosa.",
        "npOrigin": "synth",
        "npOriginLabel": "Synthetic Benchmark",
        "producer": "Synthetic difluoromethyl-threonine hydroxamate",
        "formula": "C22H19F2N3O4",
        "exactMass": 427.1344,
        "mhPlus": 428.1416,
        "mhMinus": 426.1271,
        "ionLabel": "[M+H]+"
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
    ],
    "extractAmenability": "fraction",
    "extractAmenabilityLabel": "Fraction Recommended",
    "npBenchAssay": "E. coli \u0394tolC / P. aeruginosa \u0394mexAB whole-cell screen or fluorescamine-based purified LpxC deacetylase assay on pre-fractionated extracts (add 0.01% Triton X-100).",
    "moaDiagnostic": "Sensitization to rifampicin/vancomycin (OM defect) + suppression by fabZ mutations + rapid rescue by exogenous LpxC overexpression.",
    "rediscoveryAlert": "Nonspecific metal chelators (siderophores, hydroxamates, catechols) can inhibit Zn\u00b2\u207a-dependent LpxC in vitro \u2014 always verify Zn\u00b2\u207a selectivity over human MMPs and whole-cell target engagement."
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
        "sar": "First new CRAB antibiotic class in 50+ years; locks LPS inside Acinetobacter LptB2FGC, bypassing all \u03b2-lactamases.",
        "npOrigin": "synth",
        "npOriginLabel": "Synthetic Benchmark",
        "producer": "Synthetic tethered macrocyclic peptide",
        "formula": "C43H50N8O5S",
        "exactMass": 790.3625,
        "mhPlus": 791.3698,
        "mhMinus": 789.3552,
        "ionLabel": "[M+H]+"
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
    ],
    "extractAmenability": "crude",
    "extractAmenabilityLabel": "Crude-Extract Ready",
    "npBenchAssay": "Whole-cell Acinetobacter baumannii (CRAB) or E. coli lptD4213 phenotypic screen \u2014 uniquely bypasses cytoplasmic accumulation barriers for macrocyclic NP scaffolds.",
    "moaDiagnostic": "Intracellular LPS accumulation (EM membrane stacks), \u03c3E envelope stress induction, and resistance mutations mapping strictly to lptF/lptG/lptB by WGS.",
    "rediscoveryAlert": "Macrocyclic peptides from actinomycetes/myxobacteria can mimic polymyxins \u2014 verify lack of rapid membrane lysis (SYTOX Green) and species-specific LPS-transport signature."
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
        "sar": "Fused Trp1\u2013O\u2013Trp3 ether and Trp3\u2013C\u2013Lys5 C\u2013C rings rigidify the peptide into a \u03b2-strand mimetic locking BamA shut.",
        "npOrigin": "bacteria",
        "npOriginLabel": "NP \u00b7 Bacteria",
        "producer": "Photorhabdus khanii (nematode gut symbiont RiPP)",
        "formula": "C47H55N11O12",
        "exactMass": 965.4032,
        "mhPlus": 966.4104,
        "mhMinus": 964.3959,
        "ionLabel": "[M+H]+"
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
        "sar": "Synthetic non-peptide small molecule demonstrating extracellular BamA inhibition and outer-membrane disruption.",
        "npOrigin": "synth",
        "npOriginLabel": "Synthetic Benchmark",
        "producer": "Synthetic BamA outer-membrane probe",
        "formula": "C26H35FN16O2",
        "exactMass": 622.3113,
        "mhPlus": 623.3186,
        "mhMinus": 621.304,
        "ionLabel": "[M+H]+"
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
    ],
    "extractAmenability": "crude",
    "extractAmenabilityLabel": "Crude-Extract Ready",
    "npBenchAssay": "Surface-exposed Gram-negative target! Ideal for crude microbial extracts (especially Photorhabdus / Xenorhabdus / soil bacteria) because large RiPP/macrocyclic NPs do NOT need to cross the outer membrane!",
    "moaDiagnostic": "Rapid outer-membrane blebbing & lysis without inner-membrane detergent disruption; WGS of resistant E. coli/P. aeruginosa isolates maps directly to bamA \u03b21-strand lateral gate.",
    "rediscoveryAlert": "Check against darobactin A (m/z 966.41, bicyclic heptapeptide) and dynobactins via MS/MS neutral-loss networking and antiSMASH RiPP BGC prediction."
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
        "sar": "C3/C4 keto-acid chelates Mg\u00b2\u207a to form a water-metal ion bridge stabilizing GyrA-DNA breaks.",
        "npOrigin": "synth",
        "npOriginLabel": "Synthetic Benchmark",
        "producer": "Synthetic fluoroquinolone",
        "formula": "C17H18FN3O3",
        "exactMass": 331.1332,
        "mhPlus": 332.1405,
        "mhMinus": 330.1259,
        "ionLabel": "[M+H]+"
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
        "sar": "First-in-class NBTI intercalating DNA while binding the GyrA dimer pocket, completely bypassing FQ resistance.",
        "npOrigin": "synth",
        "npOriginLabel": "Synthetic Benchmark",
        "producer": "Synthetic triazaacenaphthylene (NBTI)",
        "formula": "C24H28N6O3",
        "exactMass": 448.2223,
        "mhPlus": 449.2296,
        "mhMinus": 447.215,
        "ionLabel": "[M+H]+"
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
        "sar": "Competitively inhibits GyrB/ParE ATP hydrolysis via an ethyl-urea H-bond network to conserved Asp73.",
        "npOrigin": "synth",
        "npOriginLabel": "Synthetic Benchmark",
        "producer": "Synthetic aminobenzimidazole (GyrB)",
        "formula": "C21H25FN6O3",
        "exactMass": 428.1972,
        "mhPlus": 429.2045,
        "mhMinus": 427.1899,
        "ionLabel": "[M+H]+"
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
    ],
    "extractAmenability": "crude",
    "extractAmenabilityLabel": "Crude-Extract Ready",
    "npBenchAssay": "Whole-cell bacterial screen + E. coli / B. subtilis PrecA-lux SOS DNA-damage reporter (works directly on crude extracts and fractions!) followed by plasmid supercoiling gel.",
    "moaDiagnostic": "Strong SOS (recA/sulA) reporter activation + elongated filamentous cells in BCP microscopy; distinguish GyrA cleavage poisons from GyrB ATPase inhibitors (novobiocin-like) by DNA cleavage vs. supercoiling gels.",
    "rediscoveryAlert": "Aminocoumarins (novobiocin m/z 613.24, coumermycin from Streptomyces), albicidin (m/z 843.25), and DNA intercalators (actinomycin D, echinomycin) \u2014 counter-screen for mammalian Topo II/cytotoxicity."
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
        "sar": "Neutral C7 hydroxyazetidine confers uncharged state at acidic pH for boosted intracellular MRSA accumulation.",
        "npOrigin": "synth",
        "npOriginLabel": "Synthetic Benchmark",
        "producer": "Synthetic anionic fluoroquinolone",
        "formula": "C18H12ClF3N4O4",
        "exactMass": 440.0499,
        "mhPlus": 441.0572,
        "mhMinus": 439.0426,
        "ionLabel": "[M+H]+"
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
        "sar": "Binds GyrB/ParE TOPRIM domain in cleaved DNA complexes\u2014orthogonal to fluoroquinolone resistance.",
        "npOrigin": "synth",
        "npOriginLabel": "Synthetic Benchmark",
        "producer": "Synthetic spiropyrimidinetrione",
        "formula": "C22H22FN5O7",
        "exactMass": 487.1503,
        "mhPlus": 488.1576,
        "mhMinus": 486.143,
        "ionLabel": "[M+H]+"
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
    ],
    "extractAmenability": "fraction",
    "extractAmenabilityLabel": "Fraction Recommended",
    "npBenchAssay": "Gram-positive whole-cell screen (S. aureus / E. faecium) paired with kDNA decatenation biochemical assay on semi-purified fractions.",
    "moaDiagnostic": "Chromosome-segregation failure ('par' nucleoid partitioning phenotype in DAPI-stained BCP microscopy) + cross-resistance check against ciprofloxacin-resistant gyrA/parC double mutants.",
    "rediscoveryAlert": "Distinguish true bacterial Topo IV inhibitors from broad eukaryotic Topo II poisons (epipodophyllotoxins, anthracyclines) using HepG2 cytotoxicity SI."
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
        "sar": "Fluorophenyl B-ring stacks against 23S rRNA while S-C5-acetamidomethyl anchors in the A-site PTC.",
        "npOrigin": "synth",
        "npOriginLabel": "Synthetic Benchmark",
        "producer": "Synthetic oxazolidinone",
        "formula": "C16H20FN3O4",
        "exactMass": 337.1438,
        "mhPlus": 338.1511,
        "mhMinus": 336.1365,
        "ionLabel": "[M+H]+"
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
        "sar": "Pyridine-tetrazole C/D rings add two H-bonds while compact C5-CH2OH overcomes cfr-resistant MRSA.",
        "npOrigin": "synth",
        "npOriginLabel": "Synthetic Benchmark",
        "producer": "Synthetic 2nd-gen oxazolidinone",
        "formula": "C17H15FN6O3",
        "exactMass": 370.119,
        "mhPlus": 371.1262,
        "mhMinus": 369.1117,
        "ionLabel": "[M+H]+"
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
        "sar": "Tricyclic mutilin occupies the P-site while C14 side chain extends into the A-site with low cross-resistance.",
        "npOrigin": "semisynth",
        "npOriginLabel": "Semi-Synthetic NP",
        "producer": "Pleuromutilin (Clitopilus passeckerianus fungus)",
        "formula": "C28H45NO5S",
        "exactMass": 507.3018,
        "mhPlus": 508.3091,
        "mhMinus": 506.2946,
        "ionLabel": "[M+H]+"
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
    ],
    "extractAmenability": "crude",
    "extractAmenabilityLabel": "Crude-Extract Ready",
    "npBenchAssay": "Classic high-yield crude-extract target! Whole-cell Gram+ / E. coli \u0394tolC screen paired with B. subtilis PbmrCD / translational-arrest reporter and in vitro E. coli S30 cell-free luciferase translation assay.",
    "moaDiagnostic": "Selective inhibition of [\u00b3H]-leucine protein synthesis (MMS assay) with intact DNA/RNA synthesis + bacteriostatic time-kill + BCP condensed nucleoid rings.",
    "rediscoveryAlert": "Major bacterial/fungal rediscoveries: macrolides (erythromycin m/z 734.47), chloramphenicol (m/z 323.02), lincosamides, streptogramins, and fungal pleuromutilins (m/z 379.25) \u2014 dereplicate by GNPS/NPAtlas early!"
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
        "sar": "C7-fluoro and C9-pyrrolidinoacetamido boost 30S affinity 10-fold and evade Tet(M) & efflux.",
        "npOrigin": "semisynth",
        "npOriginLabel": "Semi-Synthetic NP",
        "producer": "Tetracycline lineage (Streptomyces aureofaciens)",
        "formula": "C27H31FN4O8",
        "exactMass": 558.2126,
        "mhPlus": 559.2199,
        "mhMinus": 557.2053,
        "ionLabel": "[M+H]+"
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
        "sar": "Sisomicin engineered with N1-HABA and N6\u2032-hydroxyethyl blocking clinically prevalent AMEs.",
        "npOrigin": "semisynth",
        "npOriginLabel": "Semi-Synthetic NP",
        "producer": "Sisomicin (Micromonospora inyoensis)",
        "formula": "C25H48N6O10",
        "exactMass": 592.3432,
        "mhPlus": 593.3505,
        "mhMinus": 591.3359,
        "ionLabel": "[M+H]+"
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
        "sar": "C9-neopentylaminomethyl enables oral bioavailability alongside MRSA, VRE, and CRE coverage.",
        "npOrigin": "semisynth",
        "npOriginLabel": "Semi-Synthetic NP",
        "producer": "Minocycline / tetracycline lineage (Streptomyces)",
        "formula": "C29H40N4O7",
        "exactMass": 556.2897,
        "mhPlus": 557.297,
        "mhMinus": 555.2824,
        "ionLabel": "[M+H]+"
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
    ],
    "extractAmenability": "crude",
    "extractAmenabilityLabel": "Crude-Extract Ready",
    "npBenchAssay": "Whole-cell ESKAPE + E. coli \u0394tolC screen; run parallel resistance check on rpsL / tetM / AME-expressing strains to spot novel binding sites vs. known tetracyclines/aminoglycosides.",
    "moaDiagnostic": "Protein synthesis arrest (S30 cell-free translation) + translational miscoding reporter (dual-luciferase readthrough distinguishes aminoglycoside-like decoding errors from tetracycline A-site blockade).",
    "rediscoveryAlert": "Tetracyclines (m/z 445.16, yellow UV 360 nm) and aminoglycosides (streptomycin m/z 582.27, gentamicin, kanamycin) are among the top 5 most frequently rediscovered soil actinomycete antibiotics!"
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
        "sar": "Forms covalent OBORT boron-tRNA adduct in LeuRS editing site; compact primary amine drives Gram-negative entry.",
        "npOrigin": "synth",
        "npOriginLabel": "Synthetic Benchmark",
        "producer": "Synthetic benzoxaborole",
        "formula": "C11H16BNO4",
        "exactMass": 237.1172,
        "mhPlus": 238.1245,
        "mhMinus": 236.11,
        "ionLabel": "[M+H]+"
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
    ],
    "extractAmenability": "fraction",
    "extractAmenabilityLabel": "Fraction Recommended",
    "npBenchAssay": "Whole-cell screen + E. coli \u0394tolC paired with LeuRS aminoacylation enzyme assay on fractions; supplement with exogenous L-leucine or norvaline to probe editing-domain engagement.",
    "moaDiagnostic": "Stringent response (ppGpp) induction + rapid resistance mutations mapping to leuS editing domain (note high spontaneous resistance frequency unless dual-targeted).",
    "rediscoveryAlert": "Check for known tRNA-synthetase NPs (mupirocin/IleRS m/z 501.31, borrelidin/ThrRS m/z 490.32, indolmycin/TrpRS) via LC-HRMS."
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
        "sar": "C1/C8/C21/C23 hydroxyls anchor in RpoB to sterically block RNA elongation; premier biofilm penetrant.",
        "npOrigin": "semisynth",
        "npOriginLabel": "Semi-Synthetic NP",
        "producer": "Rifamycin B (Amycolatopsis rifamycinica)",
        "formula": "C43H58N4O12",
        "exactMass": 822.4051,
        "mhPlus": 823.4124,
        "mhMinus": 821.3978,
        "ionLabel": "[M+H]+"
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
        "sar": "Locks the RNAP clamp switch region outside the rifampicin pocket\u2014no cross-resistance with rpoB mutants.",
        "npOrigin": "bacteria",
        "npOriginLabel": "NP \u00b7 Bacteria",
        "producer": "Dactylosporangium aurantiacum",
        "formula": "C52H74Cl2O18",
        "exactMass": 1056.4252,
        "mhPlus": 1057.4325,
        "mhMinus": 1055.4179,
        "ionLabel": "[M+H]+"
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
    ],
    "extractAmenability": "crude",
    "extractAmenabilityLabel": "Crude-Extract Ready",
    "npBenchAssay": "Whole-cell Gram+ / M. smegmatis / E. coli \u0394tolC screen \u2014 RNAP is a premier NP target (rifamycins, fidaxomicin, myxopyronin, corallopyronin, streptolydigin) with clean crude-extract signal!",
    "moaDiagnostic": "Immediate shutoff of [\u00b3H]-uridine RNA synthesis (MMS) + activity check on rifampicin-resistant rpoB S531L mutant (retaining potency signals a novel switch-region/clamp binder like fidaxomicin!).",
    "rediscoveryAlert": "Rifamycin B/SV (m/z 756/698, red-orange UV), streptolydigin (m/z 601.31), and fidaxomicin/lipiarmycin (m/z 1057.41) \u2014 always test against a rifampicin-R rpoB mutant first!"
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
        "sar": "Compact orally bioavailable bacterial DHFR inhibitor synergizing with sulfamethoxazole.",
        "npOrigin": "synth",
        "npOriginLabel": "Synthetic Benchmark",
        "producer": "Synthetic diaminopyrimidine",
        "formula": "C14H18N4O3",
        "exactMass": 290.1379,
        "mhPlus": 291.1452,
        "mhMinus": 289.1306,
        "ionLabel": "[M+H]+"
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
        "sar": "Cyclopropyl-chromene establishes hydrophobic contacts restoring nanomolar potency against F98Y MRSA.",
        "npOrigin": "synth",
        "npOriginLabel": "Synthetic Benchmark",
        "producer": "Synthetic chromene diaminopyrimidine",
        "formula": "C19H22N4O3",
        "exactMass": 354.1692,
        "mhPlus": 355.1765,
        "mhMinus": 353.1619,
        "ionLabel": "[M+H]+"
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
    ],
    "extractAmenability": "crude",
    "extractAmenabilityLabel": "Crude-Extract Ready",
    "npBenchAssay": "Minimal-media (M9/Davis) whole-cell bacterial screen vs. thymidine-supplemented media! Crude extracts targeting folate metabolism show dramatic activity in defined media that vanishes upon thymidine addition.",
    "moaDiagnostic": "Exogenous thymidine (50 \u00b5g/mL) rescue completely reverses MIC (classic 'thymineless death' diagnostic) + synergy with sulfamethoxazole.",
    "rediscoveryAlert": "Folate-pathway hits are uncommon in crude NPs compared to ribosome/wall hits, making thymidine-rescued extracts high priority \u2014 counter-screen human DHFR for selectivity."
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
        "sar": "Picomolar S. aureus-selective FabI inhibitor sparing the gut microbiome (dosed as phosphonooxymethyl prodrug).",
        "npOrigin": "synth",
        "npOriginLabel": "Synthetic Benchmark",
        "producer": "Synthetic FabI inhibitor",
        "formula": "C22H21N3O3",
        "exactMass": 375.1583,
        "mhPlus": 376.1656,
        "mhMinus": 374.151,
        "ionLabel": "[M+H]+"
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
        "sar": "2-Pyridone mimics triclosan H-bonding with superior metabolic stability and oral anti-MRSA activity.",
        "npOrigin": "synth",
        "npOriginLabel": "Synthetic Benchmark",
        "producer": "Synthetic 2-pyridone FabI inhibitor",
        "formula": "C19H20N2O2S",
        "exactMass": 340.1245,
        "mhPlus": 341.1318,
        "mhMinus": 339.1173,
        "ionLabel": "[M+H]+"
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
    ],
    "extractAmenability": "fraction",
    "extractAmenabilityLabel": "Fraction Recommended",
    "npBenchAssay": "S. aureus whole-cell screen \u00b1 exogenous fatty acid supplementation (oleic/branched-chain fatty acids + Tween 80) + purified FabI NADH-oxidation assay (340 nm) on fractions.",
    "moaDiagnostic": "Exogenous fatty-acid bypass (especially in S. aureus acc/fab mutants) + selective [\u00b9\u2074C]-acetate lipid synthesis shutdown; note E. faecium can bypass FAS-II using host serum fatty acids!",
    "rediscoveryAlert": "Platensimycin (m/z 442.19, Streptomyces platensis \u2014 FabF), platencin, cerulenin (m/z 224.13, fungal FabB/F), and triclosan lab-contaminant carryover!"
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
        "sar": "Ca\u00b2\u207a binding triggers oligomerization and tripartite PG/Lipid II targeting at the division septum.",
        "npOrigin": "bacteria",
        "npOriginLabel": "NP \u00b7 Bacteria",
        "producer": "Streptomyces roseosporus",
        "formula": "C72H101N17O26",
        "exactMass": 1619.7104,
        "mhPlus": 1620.7176,
        "mhMinus": 1618.7031,
        "ionLabel": "[M+H]+"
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
    ],
    "extractAmenability": "crude",
    "extractAmenabilityLabel": "Crude-Extract Ready",
    "npBenchAssay": "Whole-cell Gram+ screen supplemented with physiological 50 mg/L Ca\u00b2\u207a (critical \u2014 Ca\u00b2\u207a-dependent lipopeptides like daptomycin and malacidins are INACTIVE in standard low-Ca\u00b2\u207a broth!).",
    "moaDiagnostic": "Ca\u00b2\u207a-dependent MIC shift (\u226516\u00d7 more potent with 50 mg/L Ca\u00b2\u207a) + DiSC3(5) depolarization WITHOUT rapid RBC hemolysis (separates selective PG-binders from lytic surfactins).",
    "rediscoveryAlert": "Bacillus surfactins/iturins (lytic, Ca\u00b2\u207a-independent) and known Streptomyces lipopeptides (daptomycin m/z 1620.72, friulimicin, laspartomycin)."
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
        "sar": "Re-engineered macrocyclic biaryl arylomycin adding a Ser90-reactive nitrile and cationic amines for broad ESKAPE killing.",
        "npOrigin": "semisynth",
        "npOriginLabel": "Semi-Synthetic NP",
        "producer": "Arylomycin A-C16 (Streptomyces sp. T\u00fc 6075)",
        "formula": "C47H59N11O7",
        "exactMass": 889.4599,
        "mhPlus": 890.4672,
        "mhMinus": 888.4526,
        "ionLabel": "[M+H]+"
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
    ],
    "extractAmenability": "fraction",
    "extractAmenabilityLabel": "Fraction Recommended",
    "npBenchAssay": "Whole-cell S. aureus / E. coli \u0394tolC screen paired with fluorogenic FRET peptide-cleavage LepB assay on semi-purified fractions.",
    "moaDiagnostic": "Accumulation of unprocessed pre-proteins in inner membrane + resistance mutations in lepB (or derepressed arylomycin-sensitive P29S LepB strain).",
    "rediscoveryAlert": "Arylomycin family (Streptomyces, m/z 825\u2013869, biaryl-bridged lipohexapeptides) \u2014 check whether extract overcomes the natural Pro29 resistance residue present in WT E. coli/P. aeruginosa."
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
        "sar": "\u03b2-Branched aminomethyl-chlorophenyl N-terminus slashes nephrotoxicity while keeping potent CRAB/CRE killing.",
        "npOrigin": "semisynth",
        "npOriginLabel": "Semi-Synthetic NP",
        "producer": "Polymyxin B lineage (Paenibacillus polymyxa)",
        "formula": "C52H82ClN15O12",
        "exactMass": 1143.5956,
        "mhPlus": 1144.6029,
        "mhMinus": 1142.5883,
        "ionLabel": "[M+H]+"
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
    ],
    "extractAmenability": "crude",
    "extractAmenabilityLabel": "Crude-Extract Ready",
    "npBenchAssay": "Whole-cell Gram-negative screen (K. pneumoniae, A. baumannii, P. aeruginosa) paired with polymyxin-resistant mcr-1 strain to spot novel Lipid-A binders that bypass phosphoethanolamine modification.",
    "moaDiagnostic": "NPN (1-N-phenylnaphthylamine) outer-membrane permeabilization fluorescence + antagonism by exogenous LPS or 5 mM Mg\u00b2\u207a.",
    "rediscoveryAlert": "Polymyxin B/E (colistin) and octapeptins from Paenibacillus/Bacillus are ubiquitous Gram\u2212 crude-extract hits \u2014 check multiply charged [M+2H]\u00b2\u207a/[M+3H]\u00b3\u207a ions and renal HK-2 toxicity early!"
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
        "sar": "First-in-class orally bioavailable enfumafungin-derived Fks1 inhibitor active against many echinocandin-resistant C. auris and C. albicans.",
        "npOrigin": "semisynth",
        "npOriginLabel": "Semi-Synthetic NP",
        "producer": "Enfumafungin (Hormonema / Kabatina endophytic fungus)",
        "formula": "C44H67N5O4",
        "exactMass": 729.5193,
        "mhPlus": 730.5266,
        "mhMinus": 728.512,
        "ionLabel": "[M+H]+"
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
        "sar": "Choline-ether modification at C5 ornithine eliminates chemical ring-opening degradation, extending t1/2 to ~133 hours for once-weekly dosing.",
        "npOrigin": "semisynth",
        "npOriginLabel": "Semi-Synthetic NP",
        "producer": "Echinocandin B (Aspergillus nidulans)",
        "formula": "C63H85N8O17+",
        "exactMass": 1225.6027,
        "mhPlus": 1225.6027,
        "mhMinus": 1223.5882,
        "ionLabel": "[M]+"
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
        "sar": "Foundational IV echinocandin non-competitively inhibiting Fks1 \u03b2-1,3-glucan polymerization.",
        "npOrigin": "semisynth",
        "npOriginLabel": "Semi-Synthetic NP",
        "producer": "Pneumocandin B0 (Glarea lozoyensis fungus)",
        "formula": "C52H88N10O15",
        "exactMass": 1092.6431,
        "mhPlus": 1093.6503,
        "mhMinus": 1091.6358,
        "ionLabel": "[M+H]+"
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
        "sar": "Water-soluble sulfated lipopeptide with broad Candida fungicidal potency and low CYP drug-drug interactions.",
        "npOrigin": "semisynth",
        "npOriginLabel": "Semi-Synthetic NP",
        "producer": "FR901379 (Coleophoma empetri fungus)",
        "formula": "C56H71N9O23S",
        "exactMass": 1269.4384,
        "mhPlus": 1270.4456,
        "mhMinus": 1268.4311,
        "ionLabel": "[M+H]+"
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
    ],
    "extractAmenability": "crude",
    "extractAmenabilityLabel": "Crude-Extract Ready",
    "npBenchAssay": "Premier NP antifungal target! Whole-cell C. albicans / C. auris / A. fumigatus screen \u2014 both echinocandins and enfumafungin (ibrexafungerp) were discovered directly from environmental fungal extracts!",
    "moaDiagnostic": "0.8 M sorbitol osmotic rescue (\u22654\u00d7 MIC shift) + A. fumigatus hyper-branched hyphal-tip MEC phenotype + intrinsic inactivity against C. neoformans.",
    "rediscoveryAlert": "Echinocandins/pneumocandins (m/z 1065\u20131270), papulacandins (glycolipids, m/z 899), and enfumafungin (m/z 709.45) \u2014 test against fks1 S645P hotspot mutant to spot non-cross-resistant scaffolds!"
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
        "sar": "First-in-class Gwt1 inhibitor active across C. auris, C. neoformans, C. albicans, and azole-resistant A. fumigatus with strong CNS penetration.",
        "npOrigin": "synth",
        "npOriginLabel": "Synthetic Benchmark",
        "producer": "Synthetic isoxazole-aminopyridine",
        "formula": "C21H18N4O2",
        "exactMass": 358.143,
        "mhPlus": 359.1503,
        "mhMinus": 357.1357,
        "ionLabel": "[M+H]+"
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
    ],
    "extractAmenability": "crude",
    "extractAmenabilityLabel": "Crude-Extract Ready",
    "npBenchAssay": "Whole-cell broad-spectrum fungal screen covering C. neoformans, C. auris, and A. fumigatus (note: unlike Fks1 inhibitors, Gwt1 hits strongly inhibit C. neoformans!).",
    "moaDiagnostic": "Loss of GPI-anchored mannoprotein wall adherence + GWT1 overexpression rescue in S. cerevisiae/C. albicans + lack of cross-resistance with azole-R and echinocandin-R isolates.",
    "rediscoveryAlert": "Fewer known NP frequent hitters than polyenes/echinocandins \u2014 confirm selectivity against human PIGW ortholog via HepG2 cytotoxicity counter-screen."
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
        "sar": "Fluoropyrimidine triazole delivering potent A. fumigatus CYP51B inhibition and CNS penetration (co-crystal PDB 4UYL).",
        "npOrigin": "synth",
        "npOriginLabel": "Synthetic Benchmark",
        "producer": "Synthetic triazole",
        "formula": "C16H14F3N5O",
        "exactMass": 349.115,
        "mhPlus": 350.1223,
        "mhMinus": 348.1078,
        "ionLabel": "[M+H]+"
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
        "sar": "Long aryl-piperazine tail anchors deep in the CYP51 substrate channel (PDB 5FSA), expanding mold and yeast coverage.",
        "npOrigin": "synth",
        "npOriginLabel": "Synthetic Benchmark",
        "producer": "Synthetic extended-tail triazole",
        "formula": "C37H42F2N8O4",
        "exactMass": 700.3297,
        "mhPlus": 701.337,
        "mhMinus": 699.3224,
        "ionLabel": "[M+H]+"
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
        "sar": "1-Tetrazole warhead cuts human CYP off-target inhibition >2,000-fold while retaining tight fungal CYP51 affinity (PDB 5TZ1).",
        "npOrigin": "synth",
        "npOriginLabel": "Synthetic Benchmark",
        "producer": "Synthetic tetrazole CYP51 inhibitor",
        "formula": "C23H16F7N5O2",
        "exactMass": 527.1192,
        "mhPlus": 528.1265,
        "mhMinus": 526.1119,
        "ionLabel": "[M+H]+"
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
        "sar": "Low-MW hydrophilic bis-triazole with exceptional oral bioavailability and CSF entry for C. neoformans & C. albicans (PDB 4WMZ).",
        "npOrigin": "synth",
        "npOriginLabel": "Synthetic Benchmark",
        "producer": "Synthetic bis-triazole",
        "formula": "C13H12F2N6O",
        "exactMass": 306.1041,
        "mhPlus": 307.1113,
        "mhMinus": 305.0968,
        "ionLabel": "[M+H]+"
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
    ],
    "extractAmenability": "fraction",
    "extractAmenabilityLabel": "Fraction Recommended",
    "npBenchAssay": "Whole-cell Candida / Cryptococcus screen paired with sterol-profile LC-MS or fungal microsomal CYP51 assay on SPE fractions.",
    "moaDiagnostic": "Loss of potency on ERG11 Y132F (C. auris) or TR34/L98H (A. fumigatus) mutants + accumulation of 14\u03b1-methyl sterols (lanosterol/eburicol) by GC-MS.",
    "rediscoveryAlert": "Check for agricultural azole fungicide carryover in environmental soil/plant extracts! (Tebuconazole m/z 308.15, propiconazole m/z 342.08 often contaminate field samples.)"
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
        "sar": "Amphipathic polyene forming extramembranous sterol sponges that extract ergosterol with minimal clinical resistance.",
        "npOrigin": "bacteria",
        "npOriginLabel": "NP \u00b7 Bacteria",
        "producer": "Streptomyces nodosus",
        "formula": "C47H73NO17",
        "exactMass": 923.4878,
        "mhPlus": 924.4951,
        "mhMinus": 922.4806,
        "ionLabel": "[M+H]+"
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
    ],
    "extractAmenability": "crude",
    "extractAmenabilityLabel": "Crude-Extract Ready",
    "npBenchAssay": "Whole-cell fungicidal screen across yeasts & molds \u2014 very high hit rate in soil Streptomyces extracts, immediately distinguishable by characteristic UV-vis absorption.",
    "moaDiagnostic": "Exogenous ergosterol (200 \u00b5g/mL) rescue increases MIC \u22658\u201332\u00d7; UV-vis spectrum displays 3 sharp conjugated polyene peaks (tetraene 290\u2013320 nm, heptaene 360\u2013408 nm).",
    "rediscoveryAlert": "Amphotericin B (m/z 924.50), nystatin (m/z 926.51), natamycin (m/z 666.31), and filipin \u2014 dereplicate by DAD UV-vis + LC-MS before purifying unless seeking kidney-sparing analogs!"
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
        "sar": "First-in-class orally bioavailable orotomide selectively inhibiting A. fumigatus DHODH (IC50 ~44 nM vs >100 \u00b5M human).",
        "npOrigin": "synth",
        "npOriginLabel": "Synthetic Benchmark",
        "producer": "Synthetic orotomide",
        "formula": "C28H27FN6O2",
        "exactMass": 498.218,
        "mhPlus": 499.2252,
        "mhMinus": 497.2107,
        "ionLabel": "[M+H]+"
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
    ],
    "extractAmenability": "crude",
    "extractAmenabilityLabel": "Crude-Extract Ready",
    "npBenchAssay": "A. fumigatus (including azole-R TR34/L98H) whole-cell screen \u00b1 exogenous uridine/orotate supplementation (crude extracts hitting DHODH show clean mold selectivity + uridine rescue!).",
    "moaDiagnostic": "Complete MIC reversal by 1 mM exogenous uridine or orotic acid; high selectivity for filamentous molds (A. fumigatus) over Candida spp. and human DHODH.",
    "rediscoveryAlert": "Verify selectivity vs. human DHODH (using human PBMC/HepG2 proliferation \u00b1 uridine rescue) to rule out general eukaryotic pyrimidine blockers like brequinar-like hits."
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
        "sar": "Ultra-compact (129 Da) BBB-penetrant prodrug selectively deaminated by fungal FCY1 into cytotoxic 5-FU nucleotides.",
        "npOrigin": "synth",
        "npOriginLabel": "Synthetic Benchmark",
        "producer": "Synthetic fluorinated pyrimidine",
        "formula": "C4H4FN3O",
        "exactMass": 129.0338,
        "mhPlus": 130.0411,
        "mhMinus": 128.0266,
        "ionLabel": "[M+H]+"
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
    ],
    "extractAmenability": "fraction",
    "extractAmenabilityLabel": "Fraction Recommended",
    "npBenchAssay": "Minimal-media (YNB without amino acids/nucleobases) C. neoformans / Candida screen; rich YPD media masks nucleoside-analog prodrugs due to cytosine/uracil competition!",
    "moaDiagnostic": "Antagonism by exogenous cytosine or uracil in defined media + resistance in fcy1 (cytosine deaminase) or fcy2 (permease) mutants.",
    "rediscoveryAlert": "Polar nucleoside/nucleobase natural products (nikkomycins, polyoxins \u2014 chitin synthase, or blasticidin S \u2014 ribosome) co-elute in HILIC fractions; always test in minimal vs. rich media."
  },
  {
    "id": "tubulin-taxane-site",
    "moaId": "np-onc-tubulin",
    "entities": [
      "mitotic-arrest-panel"
    ],
    "name": "\u03b2-Tubulin Taxane / Microtubule Stabilizer Site",
    "gene": "TUBB \u00b7 TUBB3",
    "ec": "Structural GTPase Polymer",
    "validation": "Clinically Validated (NP Cornerstone)",
    "validationClass": "approved",
    "extractAmenability": "crude",
    "extractAmenabilityLabel": "Crude-Extract Ready",
    "npBenchAssay": "Cell-based G2/M arrest (HeLa/A549) paired with 340 nm porcine tubulin polymerization turbidity assay (stabilizers accelerate polymerization even at 4 \u00b0C without GTP!).",
    "moaDiagnostic": "Immunofluorescence reveals dense bundled cytoplasmic microtubule asters + multipolar spindles; tubulin turbidity curve rises sharply above DMSO baseline.",
    "rediscoveryAlert": "Taxanes (paclitaxel m/z 854.34 from Taxus/endophytes), epothilones (m/z 508.27 from Sorangium myxobacteria), and marine discodermolide/laulimalide.",
    "pdbs": [
      "1JFF",
      "4I50"
    ],
    "summary": "Luminal pocket on \u03b2-tubulin where macrocyclic/diterpene natural products lock lateral protofilament contacts, preventing depolymerization and causing mitotic catastrophe.",
    "mechanismDetail": "Ligands bind the \u03b2-tubulin M-loop luminal pocket (His229, Thr276, Arg278), stabilizing the M-loop in an ordered conformation that strengthens inter-protofilament contacts and halts spindle dynamics.",
    "entityNotes": {
      "mitotic-arrest-panel": "One of the highest-impact NP oncology targets; microbial epothilones overcome P-gp/MDR1 efflux and \u03b2III-tubulin resistance that limit plant-derived paclitaxel."
    },
    "medchemChecklist": [
      "Test P-gp efflux ratio (KB-3-1 vs. KB-V1) early\u2014epothilone-like macrolides retain full potency in taxane-resistant MDR tumors.",
      "Check alternative non-taxane stabilizer site (laulimalide/peloruside site) via competition with fluorescent Flutax-2.",
      "Evaluate aqueous solubility & formulation (cremophor-free prodrugs or ADC conjugation) alongside peripheral neuropathy risk."
    ],
    "compounds": [
      {
        "id": "paclitaxel",
        "name": "Paclitaxel",
        "chemClass": "Taxane Diterpenoid",
        "stage": "FDA Approved",
        "stageClass": "approved",
        "npOrigin": "plant",
        "npOriginLabel": "NP \u00b7 Plant",
        "producer": "Taxus brevifolia (Pacific yew) / Taxomyces endophytes",
        "pubchemQuery": "Paclitaxel",
        "sar": "Rigid oxetane D-ring and C13 phenylisoserine side chain lock the \u03b2-tubulin M-loop; benchmark microtubule stabilizer for all plant/fungal extracts.",
        "cid": 36314,
        "smiles": "CC1=C2[C@H](C(=O)[C@@]3([C@H](C[C@@H]4[C@]([C@H]3[C@@H]([C@@](C2(C)C)(C[C@@H]1OC(=O)[C@@H]([C@H](C5=CC=CC=C5)NC(=O)C6=CC=CC=C6)O)O)OC(=O)C7=CC=CC=C7)(CO4)OC(=O)C)O)C)OC(=O)C",
        "mw": "853.9 Da",
        "clogp": "3.7",
        "psa": "221 \u00c5\u00b2",
        "formula": "C47H51NO14",
        "exactMass": 853.331,
        "mhPlus": 854.3382,
        "mhMinus": 852.3237,
        "ionLabel": "[M+H]+"
      },
      {
        "id": "epothilone_b",
        "name": "Epothilone B",
        "chemClass": "16-Membered Polyketide Macrolide",
        "stage": "Clinical / Ixabepilone Approved",
        "stageClass": "clinical",
        "npOrigin": "bacteria",
        "npOriginLabel": "NP \u00b7 Bacteria",
        "producer": "Sorangium cellulosum (soil myxobacterium)",
        "pubchemQuery": "Epothilone B",
        "sar": "Binds the taxane pocket with a simpler macrolactone + thiazole core, retaining nanomolar potency in P-gp-overexpressing paclitaxel-resistant tumors.",
        "cid": 448013,
        "smiles": "C[C@H]1CCC[C@@]2([C@@H](O2)C[C@H](OC(=O)C[C@@H](C(C(=O)[C@@H]([C@H]1O)C)(C)C)O)/C(=C/C3=CSC(=N3)C)/C)C",
        "mw": "507.7 Da",
        "clogp": "4.5",
        "psa": "109 \u00c5\u00b2",
        "formula": "C27H41NO6S",
        "exactMass": 507.2655,
        "mhPlus": 508.2727,
        "mhMinus": 506.2582,
        "ionLabel": "[M+H]+"
      }
    ],
    "literature": [
      {
        "authors": "L\u00f6we J, Li H, Downing KH, Nogales E",
        "journal": "Journal of Molecular Biology",
        "year": 2001,
        "title": "Refined structure of \u03b1\u03b2-tubulin at 3.5 \u00c5 resolution",
        "doi": "10.1006/jmbi.2001.5077",
        "takeaway": "Landmark paclitaxel-bound \u03b1\u03b2-tubulin structure (1JFF) defining the luminal taxane binding site."
      },
      {
        "authors": "Prota AE et al.",
        "journal": "Science",
        "year": 2013,
        "title": "Molecular mechanism of action of microtubule-stabilizing anticancer agents",
        "doi": "10.1126/science.1230582",
        "takeaway": "High-resolution X-ray structure (4I50) showing how myxobacterial epothilone orders the \u03b2-tubulin M-loop."
      }
    ]
  },
  {
    "id": "tubulin-vinca-maytansine",
    "moaId": "np-onc-tubulin",
    "entities": [
      "mitotic-arrest-panel"
    ],
    "name": "\u03b2-Tubulin Vinca & Maytansine Destabilizer Sites",
    "gene": "TUBB \u00b7 TUBA1A",
    "ec": "Microtubule Plus-End Interface",
    "validation": "Clinically Validated (Top ADC Payload Class)",
    "validationClass": "approved",
    "extractAmenability": "crude",
    "extractAmenabilityLabel": "Crude-Extract Ready",
    "npBenchAssay": "Ultra-sensitive antiproliferative screen (picomolar-to-nanomolar IC50) paired with 340 nm tubulin turbidity inhibition; ideal for mining actinomycetes, cyanobacteria, and Apocynaceae plants.",
    "moaDiagnostic": "Complete dissolution of cytoplasmic microtubules by \u03b1-tubulin immunofluorescence + blocked 340 nm polymerization turbidity (opposite of paclitaxel!).",
    "rediscoveryAlert": "Maytansinoids (m/z 692.29, Actinosynnema), dolastatins/auristatins (marine cyanobacteria), vinca alkaloids (m/z 825.41), and colchicine/podophyllotoxin (colchicine site).",
    "pdbs": [
      "4TV8",
      "5J2T"
    ],
    "summary": "Exposed \u03b2-tubulin plus-end pockets (Vinca & Maytansine sites) targeted by ultra-potent natural products that cap microtubule elongation and power blockbuster ADCs (Kadcyla, Adcetris, Elahere).",
    "mechanismDetail": "Maytansine binds a distinct exposed site on \u03b2-tubulin (Asn102, Lys105, Val181) blocking longitudinal tubulin-dimer addition, while vinca alkaloids wedge into the \u03b1/\u03b2 inter-dimer interface to induce curved spirals.",
    "entityNotes": {
      "mitotic-arrest-panel": "Even if an environmental extract shows narrow standalone SI due to sub-nanomolar potency, tubulin destabilizers with a conjugatable handle are premier ADC payload leads."
    },
    "medchemChecklist": [
      "Differentiate Vinca, Maytansine, and Colchicine binding sites via competitive displacement or X-ray co-crystallization.",
      "Assess payload-grade potency (IC50 < 0.5 nM), plasma stability, and bystander permeability for ADC linker compatibility.",
      "Check bacterial fermentation scalability (e.g., ansamitocin P-3 from Actinosynnema pretiosum as semi-synthetic maytansinoid feedstock)."
    ],
    "compounds": [
      {
        "id": "vincristine",
        "name": "Vincristine",
        "chemClass": "Bis-Indole Vinca Alkaloid",
        "stage": "FDA Approved",
        "stageClass": "approved",
        "npOrigin": "plant",
        "npOriginLabel": "NP \u00b7 Plant",
        "producer": "Catharanthus roseus (Madagascar periwinkle)",
        "pubchemQuery": "Vincristine",
        "sar": "Dimeric catharanthine\u2013vindoline alkaloid wedging between \u03b1/\u03b2-tubulin dimers to prevent straight protofilament assembly.",
        "cid": 5978,
        "smiles": "CC[C@@]1(C[C@@H]2C[C@@](C3=C(CCN(C2)C1)C4=CC=CC=C4N3)(C5=C(C=C6C(=C5)[C@]78CCN9[C@H]7[C@@](C=CC9)([C@H]([C@@]([C@@H]8N6C=O)(C(=O)OC)O)OC(=O)C)CC)OC)C(=O)OC)O",
        "mw": "825.0 Da",
        "clogp": "3.5",
        "psa": "171 \u00c5\u00b2",
        "formula": "C46H56N4O10",
        "exactMass": 824.3996,
        "mhPlus": 825.4069,
        "mhMinus": 823.3924,
        "ionLabel": "[M+H]+"
      },
      {
        "id": "maytansine",
        "name": "Maytansine",
        "chemClass": "Ansa Macrolide (Maytansinoid)",
        "stage": "FDA Approved (ADC DM1/DM4)",
        "stageClass": "approved",
        "npOrigin": "bacteria",
        "npOriginLabel": "NP \u00b7 Bacteria",
        "producer": "Actinosynnema pretiosum (plant-associated actinomycete)",
        "pubchemQuery": "Maytansine",
        "sar": "Picomolar plus-end tubulin capper; semi-synthetic thiol derivatives (DM1, DM4) serve as clinical ADC warheads (trastuzumab emtansine, mirvetuximab).",
        "cid": 5281828,
        "smiles": "C[C@@H]1[C@@H]2C[C@]([C@@H](/C=C/C=C(/CC3=CC(=C(C(=C3)OC)Cl)N(C(=O)C[C@@H]([C@]4([C@H]1O4)C)OC(=O)[C@H](C)N(C)C(=O)C)C)\\C)OC)(NC(=O)O2)O",
        "mw": "692.2 Da",
        "clogp": "3.5",
        "psa": "156 \u00c5\u00b2",
        "formula": "C34H46ClN3O10",
        "exactMass": 691.2872,
        "mhPlus": 692.2944,
        "mhMinus": 690.2799,
        "ionLabel": "[M+H]+"
      }
    ],
    "literature": [
      {
        "authors": "Prota AE et al.",
        "journal": "PNAS",
        "year": 2014,
        "title": "A new tubulin-binding site and pharmacophore for microtubule-destabilizing anticancer drugs",
        "doi": "10.1073/pnas.1408124111",
        "takeaway": "Reveals the distinct 2.1 \u00c5 maytansine binding pocket (4TV8) at the \u03b2-tubulin longitudinal interface."
      },
      {
        "authors": "Waight AB et al.",
        "journal": "PLOS ONE",
        "year": 2016,
        "title": "Structural basis of microtubule destabilization by potent auristatin anti-mitotics",
        "doi": "10.1371/journal.pone.0160890",
        "takeaway": "2.2 \u00c5 tubulin\u2013vinblastine/vinca-domain structural comparison (5J2T) guiding ADC warhead design."
      }
    ]
  },
  {
    "id": "topo-i",
    "moaId": "np-onc-topo",
    "entities": [
      "dna-topo-panel"
    ],
    "name": "DNA Topoisomerase I (TOP1)",
    "gene": "TOP1",
    "ec": "EC 5.6.2.1",
    "validation": "Clinically Validated (Top ADC Payload Class)",
    "validationClass": "approved",
    "extractAmenability": "fraction",
    "extractAmenabilityLabel": "Fraction Recommended",
    "npBenchAssay": "\u03b3H2AX DNA-damage cell screen on crude extracts followed by purified human TOP1 supercoiled pBR322 plasmid relaxation & nicked-DNA cleavage gel on SPE fractions.",
    "moaDiagnostic": "Accumulation of open-circular nicked DNA band in KCl-SDS trapped cleavage gel + S-phase replication fork collapse + resistance in TOP1-deficient cells.",
    "rediscoveryAlert": "Camptothecin (m/z 349.12, strong blue UV fluorescence 365 nm, produced by Camptotheca, Nothapodytes, and endophytic fungi) and lamellarin D (marine alkaloid).",
    "pdbs": [
      "1T8I",
      "1K4T"
    ],
    "summary": "Monomeric DNA-relaxing enzyme transiently cleaving one DNA strand via catalytic Tyr723; interfacial NP poisons trap the TOP1\u2013DNA cleavage complex (foundation of Enhertu & Trodelvy ADCs).",
    "mechanismDetail": "Planar pentacyclic camptothecins stack between the \u22121 and +1 DNA base pairs at the TOP1 single-strand nick while hydrogen-bonding Arg364, Asp533, and Asn722, preventing DNA religation.",
    "entityNotes": {
      "dna-topo-panel": "Non-camptothecin TOP1 poisons (indenoisoquinolines, lamellarins, novel microbial polyketides) that avoid E-ring lactone hydrolysis are high-value NP discovery targets."
    },
    "medchemChecklist": [
      "Check E-ring lactone stability at pH 7.4 (camptothecin hydrolyzes to inactive carboxylate in plasma; seek non-lactone intercalating pharmacophores).",
      "Verify ABCG2 (BCRP) efflux liability\u2014exatecan/DXd-like modifications overcome SN-38 efflux.",
      "Distinguish true interfacial TOP1 poisons (stabilize cleavage complex) from simple DNA intercalators via ethidium-bromide displacement."
    ],
    "compounds": [
      {
        "id": "camptothecin",
        "name": "Camptothecin",
        "chemClass": "Pentacyclic Quinoline Alkaloid",
        "stage": "NP Benchmark (Parent)",
        "stageClass": "approved",
        "npOrigin": "plant",
        "npOriginLabel": "NP \u00b7 Plant",
        "producer": "Camptotheca acuminata / Nothapodytes nimmoniana",
        "pubchemQuery": "Camptothecin",
        "sar": "Canonical interfacial TOP1 poison; 20(S)-hydroxyl lactone E-ring makes critical H-bonds to Asp533 in the TOP1\u2013DNA ternary complex.",
        "cid": 24360,
        "smiles": "CC[C@@]1(C2=C(COC1=O)C(=O)N3CC4=CC5=CC=CC=C5N=C4C3=C2)O",
        "mw": "348.4 Da",
        "clogp": "2.1",
        "psa": "81 \u00c5\u00b2",
        "formula": "C20H16N2O4",
        "exactMass": 348.111,
        "mhPlus": 349.1183,
        "mhMinus": 347.1037,
        "ionLabel": "[M+H]+"
      },
      {
        "id": "sn38",
        "name": "SN-38",
        "chemClass": "Semi-Synthetic Camptothecin (ADC Payload)",
        "stage": "FDA Approved (Irinotecan / Trodelvy)",
        "stageClass": "approved",
        "npOrigin": "semisynth",
        "npOriginLabel": "Semi-Synthetic NP",
        "producer": "Camptothecin lineage (Camptotheca acuminata)",
        "pubchemQuery": "SN-38",
        "sar": "7-Ethyl-10-hydroxy camptothecin active metabolite and Trop-2 ADC payload (sacituzumab govitecan); 100\u20131000\u00d7 more potent than irinotecan.",
        "cid": 104842,
        "smiles": "CCC1=C2CN3C(=CC4=C(C3=O)COC(=O)[C@@]4(CC)O)C2=NC5=C1C=C(C=C5)O",
        "mw": "392.4 Da",
        "clogp": "2.3",
        "psa": "102 \u00c5\u00b2",
        "formula": "C22H20N2O5",
        "exactMass": 392.1372,
        "mhPlus": 393.1445,
        "mhMinus": 391.1299,
        "ionLabel": "[M+H]+"
      }
    ],
    "literature": [
      {
        "authors": "Staker BL et al.",
        "journal": "Journal of Medicinal Chemistry",
        "year": 2005,
        "title": "Structures of three classes of topoisomerase I inhibitors bound to the human topoisomerase I\u2013DNA covalent complex",
        "doi": "10.1021/jm049146p",
        "takeaway": "3.0 \u00c5 ternary structure (1T8I) of camptothecin trapped inside the human TOP1\u2013DNA cleavage site."
      },
      {
        "authors": "Staker BL et al.",
        "journal": "PNAS",
        "year": 2002,
        "title": "The mechanism of topoisomerase I poisoning by a camptothecin analog",
        "doi": "10.1073/pnas.242259599",
        "takeaway": "2.1 \u00c5 high-resolution crystal structure (1K4T) defining interfacial TOP1 poisoning."
      }
    ]
  },
  {
    "id": "topo-ii",
    "moaId": "np-onc-topo",
    "entities": [
      "dna-topo-panel"
    ],
    "name": "DNA Topoisomerase II\u03b1/\u03b2 (TOP2A/B)",
    "gene": "TOP2A \u00b7 TOP2B",
    "ec": "EC 5.6.2.2",
    "validation": "Clinically Validated",
    "validationClass": "approved",
    "extractAmenability": "fraction",
    "extractAmenabilityLabel": "Fraction Recommended",
    "npBenchAssay": "\u03b3H2AX DSB cell screen paired with kinetoplast DNA (kDNA) decatenation gel and linear-DNA cleavage assay on semi-purified fractions.",
    "moaDiagnostic": "Linearized double-strand cleaved DNA band in SDS-proteinase K gel + loss of activity in TOP2A-mutant lines; catalytic inhibitors block kDNA decatenation without forming linear DNA breaks.",
    "rediscoveryAlert": "Anthracyclines (doxorubicin m/z 544.18, daunorubicin from Streptomyces, bright red UV 480 nm) and plant lignans (podophyllotoxin m/z 415.14 from Podophyllum).",
    "pdbs": [
      "3QX3",
      "5GWK"
    ],
    "summary": "Homodimeric ATP-dependent enzyme passing double-stranded DNA through a transient double-strand break; targeted by blockbuster plant lignan and bacterial anthracycline NPs.",
    "mechanismDetail": "Two drug molecules intercalate symmetrically into the 4-bp staggered TOP2 DNA cleavage sites (blocking religation), converting transient TOP2 breaks into permanent double-strand breaks.",
    "entityNotes": {
      "dna-topo-panel": "Prioritize TOP2\u03b1-selective scaffolds over TOP2\u03b2 (TOP2\u03b2 poisoning drives anthracycline cardiotoxicity and therapy-related secondary leukemia)."
    },
    "medchemChecklist": [
      "Profile TOP2\u03b1 vs. TOP2\u03b2 selectivity early\u2014sparing cardiac TOP2\u03b2 is the single highest-value differentiation for novel NP scaffolds.",
      "Evaluate redox-cycling ROS generation (anthracycline quinone ring causes cardiotoxicity; non-quinone scaffolds are superior).",
      "Distinguish TOP2 poisons (trapping DSBs) from catalytic ATPase inhibitors (e.g., merbarone/ICRF-187-like)."
    ],
    "compounds": [
      {
        "id": "etoposide",
        "name": "Etoposide",
        "chemClass": "Epipodophyllotoxin Lignan Glycoside",
        "stage": "FDA Approved",
        "stageClass": "approved",
        "npOrigin": "semisynth",
        "npOriginLabel": "Semi-Synthetic NP",
        "producer": "Podophyllotoxin lineage (Podophyllum peltatum / Mayapple)",
        "pubchemQuery": "Etoposide",
        "sar": "Non-intercalating interfacial TOP2 poison; 4'-demethylated phenolic E-ring and glycoside anchor directly into TOP2 Asp479/Gly478.",
        "cid": 36462,
        "smiles": "C[C@@H]1OC[C@@H]2[C@@H](O1)[C@@H]([C@H]([C@@H](O2)O[C@H]3[C@H]4COC(=O)[C@@H]4[C@@H](C5=CC6=C(C=C35)OCO6)C7=CC(=C(C(=C7)OC)O)OC)O)O",
        "mw": "588.6 Da",
        "clogp": "1.3",
        "psa": "161 \u00c5\u00b2",
        "formula": "C29H32O13",
        "exactMass": 588.1843,
        "mhPlus": 589.1916,
        "mhMinus": 587.177,
        "ionLabel": "[M+H]+"
      },
      {
        "id": "doxorubicin",
        "name": "Doxorubicin",
        "chemClass": "Anthracycline Polyketide Glycoside",
        "stage": "FDA Approved",
        "stageClass": "approved",
        "npOrigin": "bacteria",
        "npOriginLabel": "NP \u00b7 Bacteria",
        "producer": "Streptomyces peucetius",
        "pubchemQuery": "Doxorubicin",
        "sar": "Planar tetracyclic aglycone intercalates DNA while the daunosamine amino-sugar locks the minor groove at the TOP2 cleavage complex.",
        "cid": 31703,
        "smiles": "C[C@H]1[C@H]([C@H](C[C@@H](O1)O[C@H]2C[C@@](CC3=C2C(=C4C(=C3O)C(=O)C5=C(C4=O)C(=CC=C5)OC)O)(C(=O)CO)O)N)O",
        "mw": "543.5 Da",
        "clogp": "0.0",
        "psa": "206 \u00c5\u00b2",
        "formula": "C27H29NO11",
        "exactMass": 543.1741,
        "mhPlus": 544.1813,
        "mhMinus": 542.1668,
        "ionLabel": "[M+H]+"
      }
    ],
    "literature": [
      {
        "authors": "Wu CC et al.",
        "journal": "Science",
        "year": 2011,
        "title": "Structural basis of type II topoisomerase inhibition by the anticancer drug etoposide",
        "doi": "10.1126/science.1204117",
        "takeaway": "2.16 \u00c5 ternary crystal structure (3QX3) of human TOP2\u03b2\u2013DNA\u2013etoposide showing two drug molecules wedged in the staggered break."
      },
      {
        "authors": "Wang YR et al.",
        "journal": "Nucleic Acids Research",
        "year": 2017,
        "title": "Producing irreversible topoisomerase II-mediated DNA breaks by site-specific Pt(II)-methionine coordination chemistry",
        "doi": "10.1093/nar/gkx742",
        "takeaway": "Crystal structure of human TOP2\u03b1\u2013DNA\u2013etoposide (5GWK) enabling \u03b1 vs. \u03b2 isoform comparison."
      }
    ]
  },
  {
    "id": "proteasome-20s",
    "moaId": "np-onc-proteasome",
    "entities": [
      "proteostasis-stress-panel"
    ],
    "name": "20S Proteasome \u03b25 Catalytic Subunit",
    "gene": "PSMB5 \u00b7 PSMB8 (Immunoproteasome)",
    "ec": "EC 3.4.25.1",
    "validation": "Clinically Validated (NP-Driven Class)",
    "validationClass": "approved",
    "extractAmenability": "crude",
    "extractAmenabilityLabel": "Crude-Extract Ready",
    "npBenchAssay": "Ub-G76V-GFP cellular accumulation reporter (MM.1S/HeLa) works directly on crude extracts; confirm with purified 20S Suc-LLVY-AMC (\u03b25), Boc-LRR-AMC (\u03b22), Z-LLE-AMC (\u03b21) fluorogenic assays (+0.01% Triton X-100).",
    "moaDiagnostic": "Rapid accumulation of high-MW poly-ubiquitinated proteins + selective sub-\u00b5M Suc-LLVY-AMC cleavage block + MV151 fluorescent activity-based probe competition.",
    "rediscoveryAlert": "Marine Salinispora salinosporamides (m/z 314.12, Cl-isotope doublet!), actinomycete epoxyketones (epoxomicin m/z 555.38, eponemycin), lactacystin/omuralide, and plant polyphenols (tannin false positives in lysate assays \u2014 strip with PVPP!).",
    "pdbs": [
      "2FAK",
      "1G65"
    ],
    "summary": "Threonine protease barrel executing regulated eukaryotic protein turnover; marine and soil actinomycetes evolved exquisitely selective covalent \u03b2-lactone and \u03b1',\u03b2'-epoxyketone warheads.",
    "mechanismDetail": "Catalytic N-terminal Thr1-O\u03b3 attacks the \u03b2-lactone (salinosporamide A, followed by irreversible Cl\u207b displacement creating a cyclic THF ether) or forms a dual-bonded morpholino ring with epoxyketones (epoxomicin/carfilzomib).",
    "entityNotes": {
      "proteostasis-stress-panel": "Natural-product proteasome inhibitors remain gold-standard leads for bortezomib-resistant myeloma (pan-\u03b25/\u03b22/\u03b21 inhibition), CNS glioblastoma (marizomib crosses BBB), and immunoproteasome-selective (\u03b25i) anti-inflammatories."
    },
    "medchemChecklist": [
      "Confirm Thr1-selective covalent capture (morpholino or THF-ring trapping) vs. nonspecific serine/cysteine protease reactivity.",
      "Measure selectivity between constitutive 20S (\u03b25c) and immunoproteasome (\u03b25i/LMP7)\u2014\u03b25i-selective NPs open autoimmune/anti-inflammatory indications!",
      "Test activity against bortezomib-resistant PSMB5 A49T/M45I myeloma lines."
    ],
    "compounds": [
      {
        "id": "salinosporamide_a",
        "name": "Salinosporamide A (Marizomib)",
        "chemClass": "\u03b3-Lactam-\u03b2-Lactone (Marine PKS/NRPS)",
        "stage": "Phase III Clinical",
        "stageClass": "clinical",
        "npOrigin": "bacteria",
        "npOriginLabel": "NP \u00b7 Bacteria",
        "producer": "Salinispora tropica (obligate marine actinomycete)",
        "pubchemQuery": "Salinosporamide A",
        "sar": "Irreversible pan-proteasome (\u03b25/\u03b22/\u03b21) inhibitor; chloroethyl leaving group locks the Thr1 acyl-enzyme via intramolecular THF ring closure and crosses the BBB.",
        "cid": 11347535,
        "smiles": "C[C@]12[C@H](C(=O)N[C@]1(C(=O)O2)[C@H]([C@H]3CCCC=C3)O)CCCl",
        "mw": "313.8 Da",
        "clogp": "1.1",
        "psa": "76 \u00c5\u00b2",
        "formula": "C15H20ClNO4",
        "exactMass": 313.1081,
        "mhPlus": 314.1154,
        "mhMinus": 312.1008,
        "ionLabel": "[M+H]+"
      },
      {
        "id": "epoxomicin",
        "name": "Epoxomicin",
        "chemClass": "Peptidyl \u03b1',\u03b2'-Epoxyketone",
        "stage": "NP Parent \u2192 Carfilzomib Approved",
        "stageClass": "approved",
        "npOrigin": "bacteria",
        "npOriginLabel": "NP \u00b7 Bacteria",
        "producer": "Actinomycetes strain Q996-17 (soil isolate)",
        "pubchemQuery": "Epoxomicin",
        "sar": "Dual nucleophilic attack by Thr1 O\u03b3 and free N-terminal \u03b1-NH2 forms a 6-membered morpholino adduct\u2014explaining near-absolute selectivity over all non-proteasome proteases.",
        "cid": 11226684,
        "smiles": "CC[C@H](C)[C@@H](C(=O)N[C@@H]([C@@H](C)O)C(=O)N[C@@H](CC(C)C)C(=O)[C@]1(CO1)C)NC(=O)[C@H]([C@@H](C)CC)N(C)C(=O)C",
        "mw": "554.7 Da",
        "clogp": "1.2",
        "psa": "157 \u00c5\u00b2",
        "formula": "C28H50N4O7",
        "exactMass": 554.3679,
        "mhPlus": 555.3752,
        "mhMinus": 553.3607,
        "ionLabel": "[M+H]+"
      }
    ],
    "literature": [
      {
        "authors": "Groll M, Huber R, Potts BCM",
        "journal": "JACS",
        "year": 2006,
        "title": "Crystal structures of Salinosporamide A (NPI-0052) and B (NPI-0047) in complex with the 20S proteasome reveal important consequences of \u03b2-lactone ring opening and a mechanism for irreversible binding",
        "doi": "10.1021/ja058320b",
        "takeaway": "2.8 \u00c5 crystal structure (2FAK) elucidating marine salinosporamide A's intramolecular chloride-displacement locking mechanism."
      },
      {
        "authors": "Groll M et al.",
        "journal": "JACS",
        "year": 2000,
        "title": "Crystal structure of epoxomicin:20S proteasome reveals a molecular basis for selectivity of \u03b1',\u03b2'-epoxyketone proteasome inhibitors",
        "doi": "10.1021/ja993588m",
        "takeaway": "2.25 \u00c5 crystal structure (1G65) explaining how bacterial epoxomicin's morpholino ring inspired FDA-approved carfilzomib."
      }
    ]
  },
  {
    "id": "hsp90",
    "moaId": "np-onc-proteasome",
    "entities": [
      "proteostasis-stress-panel"
    ],
    "name": "Hsp90 N-Terminal ATPase Chaperone",
    "gene": "HSP90AA1 \u00b7 HSP90AB1",
    "ec": "ATP-Dependent Chaperone",
    "validation": "Clinically Validated (Pimitespib Approved JP)",
    "validationClass": "clinical",
    "extractAmenability": "crude",
    "extractAmenabilityLabel": "Crude-Extract Ready",
    "npBenchAssay": "Hsp70-luciferase cellular heat-shock reporter works robustly on crude extracts; validate direct N-terminal pocket engagement on fractions via FITC-geldanamycin fluorescence polarization (FP).",
    "moaDiagnostic": "Pathognomonic dual biomarker: rapid degradation of Hsp90 clients (HER2, Akt, Raf-1, CDK4) accompanied by massive HSF1-driven Hsp70 upregulation.",
    "rediscoveryAlert": "Benzoquinone ansamycins (geldanamycin m/z 561.28, herbimycin A from Streptomyces) and fungal resorcylic acid lactones (radicicol m/z 365.08, pochonins from Monosporium/Pochonia).",
    "pdbs": [
      "1YET",
      "1BGQ"
    ],
    "summary": "Master molecular chaperone stabilizing >200 oncogenic signaling kinases and steroid receptors; bacteria and fungi independently evolved structurally distinct Bergerat-fold ATP-pocket mimics.",
    "mechanismDetail": "Both bacterial geldanamycin and fungal radicicol adopt a tight C-shaped conformation in the N-terminal Bergerat ATP-binding pocket, forming a conserved water-mediated H-bond network with Asp93.",
    "entityNotes": {
      "proteostasis-stress-panel": "Look for non-quinone fungal resorcylic lactones or C-terminal Hsp90 binders (novobiocin-like, which degrade clients WITHOUT triggering compensatory Hsp70 induction!)."
    },
    "medchemChecklist": [
      "Avoid redox-active benzoquinone rings (geldanamycin hepatotoxicity)\u2014prioritize resorcinol/resorcylic lactones or non-quinone ansamycins.",
      "Test for C-terminal Hsp90 modulation (client degradation WITHOUT Hsp70 heat-shock rebound).",
      "Assess isoform selectivity (Hsp90\u03b1/\u03b2 vs. ER GRP94 and mitochondrial TRAP1) to reduce ocular toxicity."
    ],
    "compounds": [
      {
        "id": "geldanamycin",
        "name": "Geldanamycin",
        "chemClass": "Benzoquinone Ansamycin",
        "stage": "NP Benchmark (17-AAG/17-DMAG Clinical)",
        "stageClass": "clinical",
        "npOrigin": "bacteria",
        "npOriginLabel": "NP \u00b7 Bacteria",
        "producer": "Streptomyces hygroscopicus",
        "pubchemQuery": "Geldanamycin",
        "sar": "Original Hsp90 chemical-biology probe; folds into a compact C-clamp in the Bergerat ATP site with its carbamate mimicking adenine H-bonds to Asp93.",
        "cid": 5288382,
        "smiles": "C[C@H]1C[C@@H]([C@@H]([C@H](/C=C(/[C@@H]([C@H](/C=C\\C=C(\\C(=O)NC2=CC(=O)C(=C(C1)C2=O)OC)/C)OC)OC(=O)N)\\C)C)O)OC",
        "mw": "560.6 Da",
        "clogp": "2.4",
        "psa": "163 \u00c5\u00b2",
        "formula": "C29H40N2O9",
        "exactMass": 560.2734,
        "mhPlus": 561.2807,
        "mhMinus": 559.2661,
        "ionLabel": "[M+H]+"
      },
      {
        "id": "radicicol",
        "name": "Radicicol (Monorden)",
        "chemClass": "Resorcylic Acid Macrolactone",
        "stage": "NP Benchmark (\u2192 Ganetespib/Luminespib)",
        "stageClass": "clinical",
        "npOrigin": "fungus",
        "npOriginLabel": "NP \u00b7 Fungus",
        "producer": "Monosporium bonorden / Pochonia chlamydosporia",
        "pubchemQuery": "Radicicol",
        "sar": "Sub-nanomolar fungal Hsp90 inhibitor whose resorcinol pharmacophore directly inspired modern non-quinone clinical Hsp90 drugs; epoxide is metabolically labile.",
        "cid": 6323491,
        "smiles": "C[C@@H]1C[C@@H]2[C@H](O2)/C=C\\C=C\\C(=O)CC3=C(C(=CC(=C3Cl)O)O)C(=O)O1",
        "mw": "364.8 Da",
        "clogp": "2.7",
        "psa": "96 \u00c5\u00b2",
        "formula": "C18H17ClO6",
        "exactMass": 364.0714,
        "mhPlus": 365.0786,
        "mhMinus": 363.0641,
        "ionLabel": "[M+H]+"
      }
    ],
    "literature": [
      {
        "authors": "Stebbins CE et al.",
        "journal": "Cell",
        "year": 1997,
        "title": "Crystal structure of an Hsp90\u2013geldanamycin complex: targeting of a protein chaperone by an antitumor agent",
        "doi": "10.1016/S0092-8674(00)80203-2",
        "takeaway": "1.9 \u00c5 crystal structure (1YET) proving geldanamycin acts as an ATP-site mimic rather than a kinase inhibitor."
      },
      {
        "authors": "Roe SM et al.",
        "journal": "Journal of Medicinal Chemistry",
        "year": 1999,
        "title": "Structural basis for inhibition of the Hsp90 molecular chaperone by the antitumor antibiotics radicicol and geldanamycin",
        "doi": "10.1021/jm980403y",
        "takeaway": "2.5 \u00c5 structure (1BGQ) revealing how fungal radicicol's resorcinol engages Asp93 in the Hsp90 ATP pocket."
      }
    ]
  },
  {
    "id": "hdac-class1",
    "moaId": "np-onc-epigenetic-mtor",
    "entities": [
      "chromatin-mtor-panel"
    ],
    "name": "Class I Histone Deacetylases (HDAC1/2/8)",
    "gene": "HDAC1 \u00b7 HDAC2 \u00b7 HDAC3 \u00b7 HDAC8",
    "ec": "EC 3.5.1.98",
    "validation": "Clinically Validated",
    "validationClass": "approved",
    "extractAmenability": "fraction",
    "extractAmenabilityLabel": "Fraction Recommended",
    "npBenchAssay": "Cellular fluorogenic HDAC assay (Boc-Lys(Ac)-AMC in live HeLa/Jurkat cells) detects both direct inhibitors AND intracellular disulfide prodrugs like romidepsin that look inactive in raw cell-free buffer without GSH!",
    "moaDiagnostic": "Western blot shows strong hyper-acetylation of Histone H3 (Ac-H3K9/14) + p21(WAF1) induction without Ac-\u03b1-tubulin surge (if Class I selective vs. HDAC6).",
    "rediscoveryAlert": "Trichostatin A (m/z 303.17, Streptomyces), trapoxin/apicidin/HC-toxin (fungal cyclic tetrapeptides with Aoe/Aoda chains), and largazole (marine cyanobacterial thioester prodrug).",
    "pdbs": [
      "1C3R",
      "4BKX"
    ],
    "summary": "Zn\u00b2\u207a-dependent lysine deacetylases regulating chromatin accessibility and tumor-suppressor silencing; bacteria and fungi produce potent cap\u2013linker\u2013Zn\u00b2\u207a-binding-group pharmacophores.",
    "mechanismDetail": "All NP HDAC inhibitors span a 11 \u00c5 tubular channel: a macrocyclic surface cap engages rim loops (driving isoform selectivity), an aliphatic linker traverses the hydrophobic tunnel, and a thiol/hydroxamate/epoxyketone chelates catalytic Zn\u00b2\u207a.",
    "entityNotes": {
      "chromatin-mtor-panel": "Run BOTH \u00b1 2 mM glutathione (GSH) in biochemical HDAC assays! Disulfide/thioester NP prodrugs (romidepsin, largazole) are masked until reduced intracellularly."
    },
    "medchemChecklist": [
      "Always test cellular HDAC activity alongside cell-free \u00b1 GSH so disulfide/thioester prodrugs aren't missed.",
      "Leverage macrocyclic cap diversity (bacterial/fungal NRPS) to achieve Class I (HDAC1/2/3) selectivity over broad hydroxamates.",
      "Rule out nonspecific metal chelation by testing against unrelated Zn\u00b2\u207a enzymes (MMP-2 / carbonic anhydrase)."
    ],
    "compounds": [
      {
        "id": "romidepsin",
        "name": "Romidepsin (FK228)",
        "chemClass": "Bicyclic Depsipeptide Disulfide Prodrug",
        "stage": "FDA Approved",
        "stageClass": "approved",
        "npOrigin": "bacteria",
        "npOriginLabel": "NP \u00b7 Bacteria",
        "producer": "Chromobacterium violaceum (soil bacterium)",
        "pubchemQuery": "Romidepsin",
        "sar": "Intracellular GSH reduces the internal disulfide bridge to unmask a potent Zn\u00b2\u207a-chelating thiol; bulky depsipeptide cap imparts Class I HDAC1/2 selectivity.",
        "cid": 5352062,
        "smiles": "C/C=C\\1/C(=O)N[C@H](C(=O)O[C@H]\\2CC(=O)N[C@@H](C(=O)N[C@H](CSSCC/C=C2)C(=O)N1)C(C)C)C(C)C",
        "mw": "540.7 Da",
        "clogp": "1.4",
        "psa": "143 \u00c5\u00b2",
        "formula": "C24H36N4O6S2",
        "exactMass": 540.2076,
        "mhPlus": 541.2149,
        "mhMinus": 539.2004,
        "ionLabel": "[M+H]+"
      },
      {
        "id": "trichostatin_a",
        "name": "Trichostatin A",
        "chemClass": "Polyketide Hydroxamate",
        "stage": "NP Benchmark (\u2192 Vorinostat Approved)",
        "stageClass": "approved",
        "npOrigin": "bacteria",
        "npOriginLabel": "NP \u00b7 Bacteria",
        "producer": "Streptomyces hygroscopicus / S. platensis",
        "pubchemQuery": "Trichostatin A",
        "sar": "Nanomolar pan-HDAC benchmark whose cap\u2013linker\u2013hydroxamate architecture directly templated vorinostat (SAHA) and panobinostat.",
        "cid": 444732,
        "smiles": "C[C@H](/C=C(\\C)/C=C/C(=O)NO)C(=O)C1=CC=C(C=C1)N(C)C",
        "mw": "302.4 Da",
        "clogp": "2.6",
        "psa": "70 \u00c5\u00b2",
        "formula": "C17H22N2O3",
        "exactMass": 302.163,
        "mhPlus": 303.1703,
        "mhMinus": 301.1558,
        "ionLabel": "[M+H]+"
      }
    ],
    "literature": [
      {
        "authors": "Finnin MS et al.",
        "journal": "Nature",
        "year": 1999,
        "title": "Structures of a histone deacetylase homologue bound to the TSA and SAHA inhibitors",
        "doi": "10.1038/43710",
        "takeaway": "2.0 \u00c5 crystal structure (1C3R) establishing the canonical cap\u2013linker\u2013Zn\u00b2\u207a-chelation pharmacophore of trichostatin A."
      },
      {
        "authors": "Millard CJ et al.",
        "journal": "Molecular Cell",
        "year": 2013,
        "title": "Class I HDACs share a common mechanism of regulation by inositol phosphates",
        "doi": "10.1016/j.molcel.2013.05.020",
        "takeaway": "3.0 \u00c5 structure of human HDAC1 (4BKX) illustrating the rim-loop geometry engaged by macrocyclic NP caps."
      }
    ]
  },
  {
    "id": "mtor-fkbp12",
    "moaId": "np-onc-epigenetic-mtor",
    "entities": [
      "chromatin-mtor-panel"
    ],
    "name": "FKBP12\u2013mTOR FRB Ternary Complex",
    "gene": "MTOR \u00b7 FKBP1A",
    "ec": "EC 2.7.11.1 (Molecular Glue Target)",
    "validation": "Clinically Validated (NP Molecular Glue)",
    "validationClass": "approved",
    "extractAmenability": "crude",
    "extractAmenabilityLabel": "Crude-Extract Ready",
    "npBenchAssay": "S. cerevisiae (yeast TOR1/2!) growth-arrest screen \u00b1 FKBP12 (fpr1\u0394) knockout or mammalian pS6K/LC3 autophagy reporter \u2014 yeast fpr1\u0394 rescue is an iconic crude-extract filter for molecular glues!",
    "moaDiagnostic": "Complete rescue of mammalian/yeast growth inhibition by excess FK506 (competitive FKBP12 binder) + rapid dephosphorylation of p70S6K (Thr389) + cytostatic G1 arrest without lysis.",
    "rediscoveryAlert": "Rapamycin (sirolimus, m/z 914.56 / [M+Na]+ 936.54, Streptomyces hygroscopicus), tacrolimus/FK506 (calcineurin glue, m/z 804.49), and ascomycin.",
    "pdbs": [
      "1FAP",
      "4DRI"
    ],
    "summary": "Archetypal natural-product 'molecular glue' target: macrocyclic polyketides bind abundant FKBP12 to create a composite gain-of-function surface that allosterically clamps the mTOR FRB domain.",
    "mechanismDetail": "The pipecolate/dicarbonyl binding domain docks into FKBP12's PPIase cleft while the exposed triene effector face engages a hydrophobic patch on the mTOR FRB domain, sterically occluding mTORC1 substrate entry.",
    "entityNotes": {
      "chromatin-mtor-panel": "Illustrates why natural products routinely drug 'undruggable' protein\u2013protein interfaces (PPIs) beyond Lipinski Rule-of-5 (MW ~900 Da) via chameleonic macrocyclic conformations."
    },
    "medchemChecklist": [
      "Use excess FK506 competition or yeast fpr1\u0394 knockout to verify true presenter-protein (FKBP12/CypA) molecular-glue dependence.",
      "Compare mTORC1 (pS6K) vs. mTORC2 (pAkt S473) inhibition and check oral bioavailability / C40-OH semi-synthetic handles.",
      "Screen for novel presenter-protein molecular glues (FKBP12, Cyclophilin A) recruiting non-mTOR neosubstrates."
    ],
    "compounds": [
      {
        "id": "rapamycin",
        "name": "Rapamycin (Sirolimus)",
        "chemClass": "31-Membered Macrocyclic Triene Polyketide",
        "stage": "FDA Approved",
        "stageClass": "approved",
        "npOrigin": "bacteria",
        "npOriginLabel": "NP \u00b7 Bacteria",
        "producer": "Streptomyces hygroscopicus (Easter Island soil)",
        "pubchemQuery": "Rapamycin",
        "sar": "Prototypical molecular glue bridging FKBP12 and mTOR FRB; originally isolated as an antifungal before revolutionizing oncology, transplant immunology, and geroscience.",
        "cid": 5284616,
        "smiles": "C[C@@H]1CC[C@H]2C[C@@H](/C(=C/C=C/C=C/[C@H](C[C@H](C(=O)[C@@H]([C@@H](/C(=C/[C@H](C(=O)C[C@H](OC(=O)[C@@H]3CCCCN3C(=O)C(=O)[C@@]1(O2)O)[C@H](C)C[C@@H]4CC[C@H]([C@@H](C4)OC)O)C)/C)O)OC)C)C)/C)OC",
        "mw": "914.2 Da",
        "clogp": "6.2",
        "psa": "195 \u00c5\u00b2",
        "formula": "C51H79NO13",
        "exactMass": 913.5551,
        "mhPlus": 914.5624,
        "mhMinus": 912.5479,
        "ionLabel": "[M+H]+"
      },
      {
        "id": "everolimus",
        "name": "Everolimus",
        "chemClass": "Semi-Synthetic C40-O-Hydroxyethyl Rapalog",
        "stage": "FDA Approved",
        "stageClass": "approved",
        "npOrigin": "semisynth",
        "npOriginLabel": "Semi-Synthetic NP",
        "producer": "Rapamycin lineage (Streptomyces hygroscopicus)",
        "pubchemQuery": "Everolimus",
        "sar": "Single-step C40 hydroxyethylation of bacterial rapamycin improves oral pharmacokinetics and solubility while retaining picomolar FKBP12\u2013mTOR ternary affinity.",
        "cid": 6442177,
        "smiles": "C[C@@H]1CC[C@H]2C[C@@H](/C(=C/C=C/C=C/[C@H](C[C@H](C(=O)[C@@H]([C@@H](/C(=C/[C@H](C(=O)C[C@H](OC(=O)[C@@H]3CCCCN3C(=O)C(=O)[C@@]1(O2)O)[C@H](C)C[C@@H]4CC[C@H]([C@@H](C4)OC)OCCO)C)/C)O)OC)C)C)/C)OC",
        "mw": "958.2 Da",
        "clogp": "6.2",
        "psa": "205 \u00c5\u00b2",
        "formula": "C53H83NO14",
        "exactMass": 957.5814,
        "mhPlus": 958.5886,
        "mhMinus": 956.5741,
        "ionLabel": "[M+H]+"
      }
    ],
    "literature": [
      {
        "authors": "Choi J, Chen J, Schreiber SL, Clardy J",
        "journal": "Science",
        "year": 1996,
        "title": "Structure of the FKBP12\u2013rapamycin complex interacting with the binding domain of human FRAP",
        "doi": "10.1126/science.273.5272.239",
        "takeaway": "2.7 \u00c5 landmark ternary complex (1FAP) establishing the natural-product molecular-glue paradigm."
      },
      {
        "authors": "M\u00e4rz AM et al.",
        "journal": "Molecular and Cellular Biology",
        "year": 2013,
        "title": "Large FK506-binding proteins shape the pharmacology of rapamycin",
        "doi": "10.1128/MCB.00678-12",
        "takeaway": "1.45 \u00c5 high-resolution FKBP\u2013rapamycin\u2013FRB ternary complex (4DRI) mapping effector-domain contacts."
      }
    ]
  },
  {
    "id": "pf-heme-artemisinin",
    "moaId": "para-redox-heme",
    "entities": [
      "p-falciparum"
    ],
    "name": "Food Vacuole Heme Activation & PfKelch13 Axis",
    "gene": "PF3D7_1343700 (kelch13) \u00b7 pfcrt",
    "ec": "Parasite Hemoglobin-Digesting Organelle",
    "validation": "Clinically Validated (Nobel NP Target)",
    "validationClass": "approved",
    "extractAmenability": "crude",
    "extractAmenabilityLabel": "Crude-Extract Ready",
    "npBenchAssay": "P. falciparum 3D7 (CQ-S) & Dd2 (CQ-R) SYBR Green I erythrocytic viability screen + cell-free \u03b2-hematin (hemozoin) NP-40 detergent crystallization assay on crude extracts.",
    "moaDiagnostic": "Ultra-fast ring-stage killing (high PRR); distinguish endoperoxide radical activators (iron-chelator DFO antagonism + Kelch13 RSA shift) from hemozoin blockers (positive \u03b2-hematin assay).",
    "rediscoveryAlert": "Artemisinin (m/z 283.15, Artemisia annua), quinine/quinidine (m/z 325.19, Cinchona bark), and plant alkaloids (cryptolepine, berberine) \u2014 always check uninfected RBC hemolysis first!",
    "pdbs": [
      "4YY8",
      "4ZGC"
    ],
    "summary": "Inside the infected RBC, P. falciparum digests host hemoglobin to release massive free Fe\u00b2\u207a-heme\u2014creating a parasite-exclusive chemical trigger for plant endoperoxides and quinoline alkaloids.",
    "mechanismDetail": "Fe\u00b2\u207a-heme cleaves artemisinin's 1,2,4-trioxane endoperoxide bridge to generate carbon-centered radicals that promiscuously alkylate essential parasite proteins; PfKelch13 propeller mutations slow hemoglobin endocytosis to confer ring-stage artemisinin tolerance.",
    "entityNotes": {
      "p-falciparum": "The crowning proof of natural-products antiparasitic discovery (2015 Nobel Prize). Screen extracts against Kelch13 C580Y and CQ-R Dd2 to find non-cross-resistant antimalarial chemotypes."
    },
    "medchemChecklist": [
      "Always run an uninfected human RBC hemolysis control\u2014plant saponins lyse RBCs and create false-positive antimalarial zones.",
      "Test ring-stage survival (RSA0-3h) on PfKelch13 C580Y and CQ-resistant PfCRT Dd2 strains early.",
      "Measure HepG2 Selectivity Index (target SI \u2265 10 for crude extract, \u2265 50 for purified compound)."
    ],
    "compounds": [
      {
        "id": "artemisinin",
        "name": "Artemisinin",
        "chemClass": "Sesquiterpene Endoperoxide Lactone",
        "stage": "FDA Approved (ACT Backbone)",
        "stageClass": "approved",
        "npOrigin": "plant",
        "npOriginLabel": "NP \u00b7 Plant",
        "producer": "Artemisia annua (sweet wormwood)",
        "pubchemQuery": "Artemisinin",
        "sar": "1,2,4-Trioxane endoperoxide bridge is cleaved exclusively by parasite Fe\u00b2\u207a-heme, delivering rapid ring-stage clearance with minimal host toxicity.",
        "cid": 68827,
        "smiles": "C[C@@H]1CC[C@H]2[C@H](C(=O)O[C@H]3[C@@]24[C@H]1CC[C@](O3)(OO4)C)C",
        "mw": "282.3 Da",
        "clogp": "2.4",
        "psa": "54 \u00c5\u00b2",
        "formula": "C15H22O5",
        "exactMass": 282.1467,
        "mhPlus": 283.154,
        "mhMinus": 281.1394,
        "ionLabel": "[M+H]+"
      },
      {
        "id": "quinine",
        "name": "Quinine",
        "chemClass": "Quinoline Alkaloid",
        "stage": "FDA Approved",
        "stageClass": "approved",
        "npOrigin": "plant",
        "npOriginLabel": "NP \u00b7 Plant",
        "producer": "Cinchona officinalis (Cinchona bark)",
        "pubchemQuery": "Quinine",
        "sar": "Basic quinuclidine traps quinine inside the acidic digestive vacuole (pH ~5.2) where the quinoline ring caps growing toxic hemozoin crystals.",
        "cid": 3034034,
        "smiles": "COC1=CC2=C(C=CN=C2C=C1)[C@H]([C@@H]3C[C@@H]4CCN3C[C@@H]4C=C)O",
        "mw": "324.4 Da",
        "clogp": "3.2",
        "psa": "46 \u00c5\u00b2",
        "formula": "C20H24N2O2",
        "exactMass": 324.1838,
        "mhPlus": 325.1911,
        "mhMinus": 323.1765,
        "ionLabel": "[M+H]+"
      }
    ],
    "literature": [
      {
        "authors": "Tu Y",
        "journal": "Nature Medicine",
        "year": 2011,
        "title": "The discovery of artemisinin (qinghaosu) and gifts from Chinese medicine",
        "doi": "10.1038/nm.2471",
        "takeaway": "Nobel laureate account of cold-ether plant extraction that unlocked artemisinin's heat-labile endoperoxide."
      },
      {
        "authors": "Copp\u00e9e R et al.",
        "journal": "PLOS Biology",
        "year": 2019,
        "title": "Comparative structural and evolutionary analyses predict functional sites in the artemisinin resistance malaria protein K13",
        "doi": "10.1371/journal.pbio.3000171",
        "takeaway": "Structural mapping of PfKelch13 \u03b2-propeller resistance mutations (4YY8 / 4ZGC) guiding next-gen antimalarial discovery."
      }
    ]
  },
  {
    "id": "pf-cytbc1",
    "moaId": "para-mito-metab",
    "entities": [
      "p-falciparum"
    ],
    "name": "Parasite Mitochondrial Cytochrome bc1 (Qo Site)",
    "gene": "CYTB (mtDNA)",
    "ec": "EC 7.1.1.8",
    "validation": "Clinically Validated",
    "validationClass": "approved",
    "extractAmenability": "crude",
    "extractAmenabilityLabel": "Crude-Extract Ready",
    "npBenchAssay": "P. falciparum 3D7 vs. transgenic yeast-DHODH (yDHODH) rescue line! Any crude extract that kills 3D7 but loses potency on yDHODH P. falciparum is INSTANTLY diagnosed as a mitochondrial bc1 or PfDHODH hit!",
    "moaDiagnostic": "Complete resistance in transgenic P. falciparum-yDHODH line + reversal of yDHODH resistance upon adding proguanil (1 \u00b5M) specifically distinguishes Cytochrome bc1 from PfDHODH!",
    "rediscoveryAlert": "Plant naphthoquinones (lapachol m/z 243.10 from Tabebuia/Handroanthus bark) and fungal strobilurins (Qo inhibitors from basidiomycetes \u2014 check mammalian Complex III selectivity!).",
    "pdbs": [
      "4PD4",
      "3CX5"
    ],
    "summary": "Parasite respiratory Complex III ubiquinol-oxidation (Qo) site essential to regenerate ubiquinone for pyrimidine synthesis; inspired by plant bark naphthoquinone lapachol.",
    "mechanismDetail": "Hydroxynaphthoquinones mimic ubiquinol in the Qo pocket (forming a tight H-bond to His181 of the Rieske iron-sulfur protein), halting electron transport and collapsing parasite mitochondrial \u0394\u03a8m.",
    "entityNotes": {
      "p-falciparum": "Single-point CYTB Y268S mutation causes clinical atovaquone failure; screen for Qi-site or dual Qo/Qi NP scaffolds active on atovaquone-resistant TM90-C2B parasites!"
    },
    "medchemChecklist": [
      "Run the transgenic P. falciparum-yDHODH (\u00b1 proguanil) counter-assay to pinpoint Complex III Qo/Qi engagement in one step.",
      "Test cross-resistance against atovaquone-resistant CYTB Y268S (TM90-C2B) parasites.",
      "Measure selectivity against mammalian mitochondrial Complex III (HepG2 galactose-media assay uncovers mitochondrial toxicity missed in high-glucose media!)."
    ],
    "compounds": [
      {
        "id": "atovaquone",
        "name": "Atovaquone",
        "chemClass": "Hydroxynaphthoquinone (NP-Inspired)",
        "stage": "FDA Approved (Malarone)",
        "stageClass": "approved",
        "npOrigin": "semisynth",
        "npOriginLabel": "NP-Inspired Analog",
        "producer": "Lapachol lineage (Handroanthus / Tabebuia bark)",
        "pubchemQuery": "Atovaquone",
        "sar": "Lipophilic 4-chlorophenyl-cyclohexyl side chain metabolically stabilizes the plant lapachol naphthoquinone core and locks the Qo Rieske His181 H-bond.",
        "cid": 74989,
        "smiles": "C1CC(CCC1C2=CC=C(C=C2)Cl)C3=C(C4=CC=CC=C4C(=O)C3=O)O",
        "mw": "366.8 Da",
        "clogp": "5.3",
        "psa": "54 \u00c5\u00b2",
        "formula": "C22H19ClO3",
        "exactMass": 366.1023,
        "mhPlus": 367.1095,
        "mhMinus": 365.095,
        "ionLabel": "[M+H]+"
      },
      {
        "id": "lapachol",
        "name": "Lapachol",
        "chemClass": "Prenylated 1,4-Naphthoquinone",
        "stage": "NP Parent Benchmark",
        "stageClass": "preclinical",
        "npOrigin": "plant",
        "npOriginLabel": "NP \u00b7 Plant",
        "producer": "Handroanthus impetiginosus (Lapacho / Pau d'arco)",
        "pubchemQuery": "Lapachol",
        "sar": "Classic South American plant antimalarial whose 2-hydroxy-1,4-naphthoquinone scaffold directly launched the medicinal chemistry campaign yielding atovaquone.",
        "cid": 3884,
        "smiles": "CC(=CCC1=C(C2=CC=CC=C2C(=O)C1=O)O)C",
        "mw": "242.3 Da",
        "clogp": "3.1",
        "psa": "54 \u00c5\u00b2",
        "formula": "C15H14O3",
        "exactMass": 242.0943,
        "mhPlus": 243.1016,
        "mhMinus": 241.087,
        "ionLabel": "[M+H]+"
      }
    ],
    "literature": [
      {
        "authors": "Birth D, Kao WC, Hunte C",
        "journal": "Nature Communications",
        "year": 2014,
        "title": "Structural analysis of atovaquone-inhibited cytochrome bc1 complex reveals the molecular basis of antimalarial drug action",
        "doi": "10.1038/ncomms5029",
        "takeaway": "3.04 \u00c5 structure (4PD4) showing atovaquone's polarized H-bond to Rieske His181 and the structural impact of Y268S resistance."
      },
      {
        "authors": "Solmaz SRN, Hunte C",
        "journal": "Journal of Biological Chemistry",
        "year": 2008,
        "title": "Structure of complex III with bound cytochrome c in reduced state and definition of a minimal core interface",
        "doi": "10.1074/jbc.M710126200",
        "takeaway": "1.9 \u00c5 high-resolution Complex III reference structure (3CX5) for Qo/Qi pocket modeling."
      }
    ]
  },
  {
    "id": "pf-dhodh",
    "moaId": "para-mito-metab",
    "entities": [
      "p-falciparum"
    ],
    "name": "Plasmodium Mitochondrial DHODH (PfDHODH)",
    "gene": "PF3D7_0603300 (dhodh)",
    "ec": "EC 1.3.5.2",
    "validation": "Phase II Clinical (DSM265)",
    "validationClass": "clinical",
    "extractAmenability": "crude",
    "extractAmenabilityLabel": "Crude-Extract Ready",
    "npBenchAssay": "P. falciparum 3D7 vs. transgenic yDHODH rescue screen (works cleanly on crude extracts!) followed by DCIP colorimetric recombinant PfDHODH enzyme assay on fractions.",
    "moaDiagnostic": "Complete resistance in P. falciparum-yDHODH that is NOT reversed by 1 \u00b5M proguanil uniquely diagnoses direct PfDHODH inhibition (unlike Cytochrome bc1 hits!).",
    "rediscoveryAlert": "Distinguish genuine PfDHODH inhibitors from nonspecific quinone/polyphenol redox interference in DCIP enzyme assays by requiring whole-cell yDHODH rescue.",
    "pdbs": [
      "3I65",
      "4CQ8"
    ],
    "summary": "Sole de novo pyrimidine biosynthesis enzyme in Plasmodium (which lacks pyrimidine salvage!); species-divergent N-terminal ubiquinone tunnel yields >1,000-fold selectivity over human DHODH.",
    "mechanismDetail": "Inhibitors occupy the hydrophobic ubiquinone-binding tunnel adjacent to FMN (His185, Arg265), blocking FMNH2 re-oxidation and halting dihydroorotate \u2192 orotate conversion.",
    "entityNotes": {
      "p-falciparum": "An ideal target for discovering novel NP scaffolds via the yDHODH whole-cell diagnostic pair\u2014active against both blood and liver stages (causal prophylaxis)."
    },
    "medchemChecklist": [
      "Confirm species selectivity (>100\u00d7) against recombinant human DHODH and HepG2 viability.",
      "Verify yDHODH whole-cell rescue (\u00b1 proguanil) before advancing biochemical DCIP hits.",
      "Check resistance propensity (E182D / F227I / C276F tunnel mutations) and pair with a fast-acting partner."
    ],
    "compounds": [
      {
        "id": "dsm265",
        "name": "DSM265",
        "chemClass": "Triazolopyrimidine (Clinical Benchmark)",
        "stage": "Phase II Clinical",
        "stageClass": "clinical",
        "npOrigin": "synth",
        "npOriginLabel": "Synthetic Benchmark",
        "producer": "Synthetic PfDHODH benchmark (MMV / UT Southwestern)",
        "pubchemQuery": "DSM265",
        "sar": "Pentafluorosulfanyl-phenyl triazolopyrimidine engaging His185/Arg265 in the species-divergent ubiquinone tunnel with >4,000\u00d7 selectivity over human DHODH.",
        "cid": 51347395,
        "smiles": "CC1=NC2=NC(=NN2C(=C1)NC3=CC=C(C=C3)S(F)(F)(F)(F)F)C(C)(F)F",
        "mw": "415.3 Da",
        "clogp": "5.9",
        "psa": "55 \u00c5\u00b2",
        "formula": "C14H12F7N5S",
        "exactMass": 415.0702,
        "mhPlus": 416.0774,
        "mhMinus": 414.0629,
        "ionLabel": "[M+H]+"
      }
    ],
    "literature": [
      {
        "authors": "Deng X et al.",
        "journal": "Journal of Biological Chemistry",
        "year": 2009,
        "title": "Structural plasticity of malaria dihydroorotate dehydrogenase allows selective binding of diverse chemical scaffolds",
        "doi": "10.1074/jbc.M109.028589",
        "takeaway": "2.0 \u00c5 crystal structure (3I65) demonstrating dramatic conformational flexibility in the PfDHODH ubiquinone pocket."
      },
      {
        "authors": "Phillips MA et al.",
        "journal": "Science Translational Medicine",
        "year": 2015,
        "title": "A long-duration dihydroorotate dehydrogenase inhibitor (DSM265) for prevention and treatment of malaria",
        "doi": "10.1126/scitranslmed.aaa6645",
        "takeaway": "1.98 \u00c5 PfDHODH\u2013DSM265 complex (4CQ8) validating single-dose causal prophylaxis and blood-stage cure."
      }
    ]
  },
  {
    "id": "kineto-proteasome",
    "moaId": "para-kineto-proteostasis",
    "entities": [
      "kinetoplastids"
    ],
    "name": "Kinetoplastid 20S Proteasome (\u03b24/\u03b25 Pocket)",
    "gene": "PSMB5 \u00b7 PSMB4 (L. donovani / T. cruzi / T. brucei)",
    "ec": "EC 3.4.25.1",
    "validation": "Phase II Clinical (LXE408 / DNDi)",
    "validationClass": "clinical",
    "extractAmenability": "fraction",
    "extractAmenabilityLabel": "Fraction Recommended",
    "npBenchAssay": "Whole-parasite T. brucei resazurin & L. donovani intramacrophage screen paired with purified kinetoplastid vs. human 20S proteasome \u03b25 chymotrypsin-like selectivity assay.",
    "moaDiagnostic": "Accumulation of poly-ubiquitinated proteins selectively in parasites (zero human 20S inhibition up to 50 \u00b5M) + cross-resistance in PSMB4 I29M / PSMB5 G197C mutant parasites.",
    "rediscoveryAlert": "Broad covalent microbial proteasome inhibitors (salinosporamides, epoxomicin) kill BOTH parasites and human HepG2 (low SI)\u2014prioritize non-covalent or allosteric \u03b24/\u03b25-selective hits!",
    "pdbs": [
      "6QM7",
      "6QM8"
    ],
    "summary": "Breakthrough pan-kinetoplastid target: a parasite-unique allosteric pocket wedged between the \u03b24 and \u03b25 subunits allows complete cure of Leishmania, T. cruzi, and T. brucei without touching the human proteasome.",
    "mechanismDetail": "Non-covalent inhibitors bind an induced pocket at the \u03b24\u2013\u03b25 interface adjacent to catalytic Thr1 (anchored by parasite-specific \u03b24 Ile29/Phe24), locking \u03b25 in an inactive conformation with >1,000\u00d7 selectivity over human 20S.",
    "entityNotes": {
      "kinetoplastids": "Single target spanning all three deadly kinetoplastid diseases (HAT, Chagas, Visceral Leishmaniasis); cryo-EM structures (6QM7) provide an exact template for screening NP scaffolds."
    },
    "medchemChecklist": [
      "Always counter-screen against human constitutive 20S proteasome & THP-1 macrophages to confirm true parasite selectivity.",
      "Verify intracellular amastigote clearance in infected macrophages (extracellular promastigote hits frequently fail in vivo).",
      "For CNS-stage HAT (T. brucei), evaluate BBB penetration (TPSA < 90 \u00c5\u00b2, low P-gp efflux)."
    ],
    "compounds": [
      {
        "id": "lxe408",
        "name": "LXE408",
        "chemClass": "Triazolopyrimidine Allosteric \u03b24/\u03b25 Inhibitor",
        "stage": "Phase II Clinical (Visceral Leishmaniasis)",
        "stageClass": "clinical",
        "npOrigin": "synth",
        "npOriginLabel": "Synthetic Benchmark",
        "producer": "Clinical benchmark (Novartis / DNDi)",
        "pubchemQuery": "LXE408",
        "sar": "Orally active non-covalent binder of the Leishmania \u03b24/\u03b25 pocket; zero inhibition of human 20S proteasome and curative in visceral leishmaniasis models.",
        "cid": 118162630,
        "smiles": "CC1=C(N=CC=C1)C2=CN3C(=NC(=N3)C4=C(C=CC(=C4)NC(=O)C5=C(N=C(O5)C)C)F)N=C2",
        "mw": "443.4 Da",
        "clogp": "4.2",
        "psa": "111 \u00c5\u00b2",
        "formula": "C23H18FN7O2",
        "exactMass": 443.1506,
        "mhPlus": 444.1579,
        "mhMinus": 442.1433,
        "ionLabel": "[M+H]+"
      },
      {
        "id": "gnf6702",
        "name": "GNF6702",
        "chemClass": "Azabenzoxazole Kinetoplastid Proteasome Inhibitor",
        "stage": "Preclinical Proof-of-Concept",
        "stageClass": "preclinical",
        "npOrigin": "synth",
        "npOriginLabel": "Synthetic Benchmark",
        "producer": "Phenotypic screening benchmark (GNF / Novartis)",
        "pubchemQuery": "GNF6702",
        "sar": "First-in-class pan-kinetoplastid proteasome inhibitor demonstrating simultaneous efficacy across leishmaniasis, Chagas disease, and sleeping sickness.",
        "cid": 91810392,
        "smiles": "CC1=C(OC(=N1)C)C(=O)NC2=CC(=C(C=C2)F)C3=NN4C=C(C=NC4=N3)C5=CC=CC=N5",
        "mw": "429.4 Da",
        "clogp": "3.8",
        "psa": "111 \u00c5\u00b2",
        "formula": "C22H16FN7O2",
        "exactMass": 429.135,
        "mhPlus": 430.1422,
        "mhMinus": 428.1277,
        "ionLabel": "[M+H]+"
      }
    ],
    "literature": [
      {
        "authors": "Wyllie S et al.",
        "journal": "Nature",
        "year": 2019,
        "title": "Preclinical candidate for the treatment of visceral leishmaniasis that acts through proteasome inhibition",
        "doi": "10.1038/s41586-019-1255-z",
        "takeaway": "2.8 \u00c5 cryo-EM structure (6QM7) of the Leishmania 20S proteasome defining the parasite-exclusive \u03b24/\u03b25 allosteric pocket."
      },
      {
        "authors": "Khare S et al.",
        "journal": "Nature",
        "year": 2016,
        "title": "Proteasome inhibition for treatment of leishmaniasis, Chagas disease and sleeping sickness",
        "doi": "10.1038/nature19339",
        "takeaway": "Landmark validation of the kinetoplastid 20S proteasome as a single pan-kinetoplastid drug target via GNF6702."
      }
    ]
  },
  {
    "id": "trypanothione-reductase",
    "moaId": "para-kineto-proteostasis",
    "entities": [
      "kinetoplastids"
    ],
    "name": "Trypanothione Reductase (TryR)",
    "gene": "TRYR (T. cruzi / L. infantum)",
    "ec": "EC 1.8.1.12",
    "validation": "Genetically & Biochemically Validated",
    "validationClass": "preclinical",
    "extractAmenability": "fraction",
    "extractAmenabilityLabel": "Fraction Recommended",
    "npBenchAssay": "Whole-cell T. brucei / L. donovani screen paired with DTNB (Ellman's reagent) TryR enzyme assay vs. human Glutathione Reductase (hGR) counter-assay on SPE fractions.",
    "moaDiagnostic": "Intracellular ROS surge (DCFDA fluorescence) + depletion of reduced trypanothione T(SH)2 + >20\u00d7 selectivity for recombinant TryR over human GR.",
    "rediscoveryAlert": "Plant naphthoquinones (plumbagin m/z 189.05, juglone) act as 'subversive substrates' generating ROS; plant isoquinoline alkaloids (berberine m/z 336.12) & bisbenzylisoquinolines are classic TryR/kinetoplastid hits.",
    "pdbs": [
      "2JK6",
      "4NEW"
    ],
    "summary": "Kinetoplastid-exclusive flavoenzyme replacing host glutathione reductase; maintains the bis(glutathionyl)spermidine (trypanothione) antioxidant shield essential to survive macrophage oxidative burst.",
    "mechanismDetail": "Unlike positively charged human GR, TryR possesses a wide, negatively charged active-site cleft (Glu18, Glu466, Glu467) to accommodate positively charged spermidine\u2014ideal for basic natural-product alkaloids and polyamines.",
    "entityNotes": {
      "kinetoplastids": "Because >85% TryR inhibition is required inside the parasite to halt growth, prioritize tight-binding or irreversible NP scaffolds with strong basic/polyamine complementarity and verified macrophage SI."
    },
    "medchemChecklist": [
      "Exploit the wider, anionic TryR active-site cleft (absent in human GR) using cationic alkaloid or polyamine motifs.",
      "Check DTT/catalase interference on quinone hits to distinguish true catalytic-cleft inhibitors from nonspecific redox cyclers.",
      "Confirm intracellular amastigote potency alongside THP-1 macrophage viability."
    ],
    "compounds": [
      {
        "id": "plumbagin",
        "name": "Plumbagin",
        "chemClass": "5-Hydroxy-2-Methyl-1,4-Naphthoquinone",
        "stage": "NP Benchmark (Subversive Substrate)",
        "stageClass": "preclinical",
        "npOrigin": "plant",
        "npOriginLabel": "NP \u00b7 Plant",
        "producer": "Plumbago zeylanica / Drosera spp.",
        "pubchemQuery": "Plumbagin",
        "sar": "Classic plant TryR subversive substrate that diverts NADPH electrons into futile superoxide redox cycling inside Trypanosoma and Leishmania; watch mammalian SI.",
        "cid": 10205,
        "smiles": "CC1=CC(=O)C2=C(C1=O)C=CC=C2O",
        "mw": "188.2 Da",
        "clogp": "1.7",
        "psa": "54 \u00c5\u00b2",
        "formula": "C11H8O3",
        "exactMass": 188.0473,
        "mhPlus": 189.0546,
        "mhMinus": 187.0401,
        "ionLabel": "[M+H]+"
      },
      {
        "id": "berberine",
        "name": "Berberine",
        "chemClass": "Protoberberine Isoquinoline Alkaloid",
        "stage": "NP Antiparasitic Benchmark",
        "stageClass": "preclinical",
        "npOrigin": "plant",
        "npOriginLabel": "NP \u00b7 Plant",
        "producer": "Berberis vulgaris / Coptis chinensis",
        "pubchemQuery": "Berberine",
        "sar": "Permanently cationic plant isoquinoline alkaloid engaging TryR's anionic cleft and disrupting Leishmania mitochondrial/redox homeostasis; frequent yellow-fluorescent plant hit.",
        "cid": 2353,
        "smiles": "COC1=C(C2=C[N+]3=C(C=C2C=C1)C4=CC5=C(C=C4CC3)OCO5)OC",
        "mw": "336.4 Da",
        "clogp": "3.1",
        "psa": "41 \u00c5\u00b2",
        "formula": "C20H18NO4+",
        "exactMass": 336.123,
        "mhPlus": 336.123,
        "mhMinus": 334.1085,
        "ionLabel": "[M]+"
      }
    ],
    "literature": [
      {
        "authors": "Baiocco P et al.",
        "journal": "Journal of Medicinal Chemistry",
        "year": 2009,
        "title": "Molecular basis of antimony treatment in leishmaniasis",
        "doi": "10.1021/jm900185q",
        "takeaway": "2.95 \u00c5 crystal structure (2JK6) of Leishmania infantum TryR mapping the catalytic Cys52/Cys57 redox active site."
      },
      {
        "authors": "Persch E et al.",
        "journal": "ChemMedChem",
        "year": 2014,
        "title": "Binding to large enzyme pockets: small-molecule inhibitors of trypanothione reductase",
        "doi": "10.1002/cmdc.201402032",
        "takeaway": "2.8 \u00c5 T. cruzi TryR co-crystal structure (4NEW) showing how basic scaffolds exploit the wide anionic mepacrine-binding cleft."
      }
    ]
  },
  {
    "id": "glucl-channel",
    "moaId": "para-neuromuscular",
    "entities": [
      "c-elegans-nematodes"
    ],
    "name": "Invertebrate Glutamate-Gated Cl\u207b Channel (GluCl)",
    "gene": "avr-14 \u00b7 avr-15 \u00b7 glc-1 (C. elegans)",
    "ec": "Pentameric Cys-Loop Ion Channel",
    "validation": "Clinically Validated (Nobel NP Target)",
    "validationClass": "approved",
    "extractAmenability": "crude",
    "extractAmenabilityLabel": "Crude-Extract Ready",
    "npBenchAssay": "BSL-1 C. elegans N2 motility & pharyngeal pumping screen in 96-well plates (with heat-killed OP50!) \u2014 one of the cleanest, highest-ROI whole-organism crude-extract assays in natural products discovery!",
    "moaDiagnostic": "Rapid flaccid paralysis + total arrest of pharyngeal pumping (<2 h) in WT N2 worms that is COMPLETELY ABOLISHED in the C. elegans avr-14; avr-15; glc-1 triple-knockout mutant!",
    "rediscoveryAlert": "Avermectins (ivermectin B1a m/z 875.51 / [M+Na]+ 897.49, abamectin) and milbemycins from soil Streptomyces \u2014 ultra-potent even at 0.01% of crude extract mass! Check avr-14;15;glc-1 resistance immediately!",
    "pdbs": [
      "3RIF",
      "3RHW"
    ],
    "summary": "Invertebrate-exclusive pentameric chloride channel absent in vertebrates; allosteric activation by Streptomyces macrocyclic lactones hyperpolarizes nematode pharyngeal/motor neurons causing lethal flaccid paralysis.",
    "mechanismDetail": "Ivermectin wedges deeply into the transmembrane M1\u2013M3 intersubunit interface, stabilizing the open-pore conformation irreversibly and potentiating endogenous L-glutamate gating.",
    "entityNotes": {
      "c-elegans-nematodes": "Any extract active on WT C. elegans AND still potent on the avr-14; avr-15; glc-1 triple mutant immediately flags a NOVEL non-ivermectin anthelmintic MoA (e.g., Slo-1 K+ channel like fungal emodepside)!"
    },
    "medchemChecklist": [
      "Always run heat-killed OP50 food controls so antibacterial extracts don't mimic worm arrest by starving C. elegans.",
      "Counter-screen against C. elegans avr-14; avr-15; glc-1 triple mutant to instantly separate avermectin rediscoveries from novel-MoA hits.",
      "Check mammalian GABAA receptor & P-gp (MDR1) BBB exclusion (ivermectin's safety relies on P-gp keeping it out of the vertebrate CNS)."
    ],
    "compounds": [
      {
        "id": "ivermectin_b1a",
        "name": "Ivermectin B1a",
        "chemClass": "16-Membered Avermectin Macrocyclic Lactone",
        "stage": "FDA Approved (WHO Essential)",
        "stageClass": "approved",
        "npOrigin": "bacteria",
        "npOriginLabel": "NP \u00b7 Bacteria",
        "producer": "Streptomyces avermitilis (soil actinomycete, Kawana, Japan)",
        "pubchemQuery": "Ivermectin B1a",
        "sar": "2015 Nobel Prize bacterial natural product; spiroketal and benzofuran core wedges between GluCl M1\u2013M3 transmembrane helices to lock the Cl\u207b pore open.",
        "cid": 6321424,
        "smiles": "CC[C@H](C)[C@@H]1[C@H](CC[C@@]2(O1)C[C@@H]3C[C@H](O2)C/C=C(/[C@H]([C@H](/C=C/C=C/4\\CO[C@H]5[C@@]4([C@@H](C=C([C@H]5O)C)C(=O)O3)O)C)O[C@H]6C[C@@H]([C@H]([C@@H](O6)C)O[C@H]7C[C@@H]([C@H]([C@@H](O7)C)O)OC)OC)\\C)C",
        "mw": "875.1 Da",
        "clogp": "5.6",
        "psa": "170 \u00c5\u00b2",
        "formula": "C48H74O14",
        "exactMass": 874.5079,
        "mhPlus": 875.5151,
        "mhMinus": 873.5006,
        "ionLabel": "[M+H]+"
      },
      {
        "id": "moxidectin",
        "name": "Moxidectin",
        "chemClass": "Semi-Synthetic Milbemycin Macrolide",
        "stage": "FDA Approved (Onchocerciasis)",
        "stageClass": "approved",
        "npOrigin": "semisynth",
        "npOriginLabel": "Semi-Synthetic NP",
        "producer": "Nemadectin lineage (Streptomyces cyanogriseus)",
        "pubchemQuery": "Moxidectin",
        "sar": "Aglycone milbemycin lacking ivermectin's C13 disaccharide; longer half-life, reduced P-gp efflux liability, and superior sustained microfilarial suppression.",
        "cid": 9832912,
        "smiles": "C[C@@H]\\1C/C(=C/C[C@@H]2C[C@@H](C[C@@]3(O2)C/C(=N\\OC)/[C@@H]([C@H](O3)/C(=C/C(C)C)/C)C)OC(=O)[C@@H]4C=C([C@H]([C@@H]5[C@]4(/C(=C/C=C1)/CO5)O)O)C)/C",
        "mw": "639.8 Da",
        "clogp": "5.7",
        "psa": "116 \u00c5\u00b2",
        "formula": "C37H53NO8",
        "exactMass": 639.3771,
        "mhPlus": 640.3844,
        "mhMinus": 638.3698,
        "ionLabel": "[M+H]+"
      }
    ],
    "literature": [
      {
        "authors": "Hibbs RE, Gouaux E",
        "journal": "Nature",
        "year": 2011,
        "title": "Principles of activation and permeation in an anion-selective Cys-loop receptor",
        "doi": "10.1038/nature10139",
        "takeaway": "3.3 \u00c5 crystal structures (3RIF / 3RHW) of C. elegans GluCl bound to ivermectin, revealing the exact transmembrane intersubunit binding pocket."
      },
      {
        "authors": "Campbell WC",
        "journal": "Angewandte Chemie Int. Ed.",
        "year": 2016,
        "title": "Ivermectin: A reflection on simplicity (Nobel Lecture)",
        "doi": "10.1002/anie.201601492",
        "takeaway": "Classic natural-products discovery story from a single Japanese soil Streptomyces isolate to global river-blindness eradication."
      }
    ]
  },
  {
    "id": "nematode-tubulin",
    "moaId": "para-neuromuscular",
    "entities": [
      "c-elegans-nematodes"
    ],
    "name": "Helminth \u03b2-Tubulin (Benzimidazole / Colchicine Site)",
    "gene": "ben-1 \u00b7 tbb-2 (C. elegans)",
    "ec": "Parasite Microtubule Polymer",
    "validation": "Clinically Validated",
    "validationClass": "approved",
    "extractAmenability": "crude",
    "extractAmenabilityLabel": "Crude-Extract Ready",
    "npBenchAssay": "C. elegans N2 larval development & embryonic-lethality 72 h assay paired directly with the C. elegans ben-1 deletion mutant to confirm nematode \u03b2-tubulin targeting!",
    "moaDiagnostic": "Slow-onset embryonic arrest + 'Unc' uncoordinated movement that vanishes completely in the C. elegans ben-1 null mutant (which shows total resistance to albendazole).",
    "rediscoveryAlert": "Plant colchicine/podophyllotoxin-class tubulin poisons hit BOTH C. elegans and human HepG2 (low SI) \u2014 true anthelmintics must exploit nematode-specific Phe200/Glu198 selectivity!",
    "pdbs": [
      "1SA0",
      "6E88"
    ],
    "summary": "Nematode \u03b2-tubulin isotypes (bearing Phe167/Glu198/Phe200) differ subtly from mammalian tubulin, allowing selective parasite microtubule collapse; widespread veterinary/human F200Y resistance demands new scaffolds.",
    "mechanismDetail": "Ligands occupy the deep colchicine-domain pocket at the \u03b1/\u03b2 intradimer interface, preventing the curved-to-straight conformational shift required for microtubule polymerization.",
    "entityNotes": {
      "c-elegans-nematodes": "Screen active extracts against C. elegans ben-1(F200Y) knock-in mutants to prioritize natural products that overcome clinical benzimidazole resistance."
    },
    "medchemChecklist": [
      "Counter-screen against mammalian HeLa/HepG2 mitosis (ensure selectivity over host \u03b2-tubulin!).",
      "Test activity on C. elegans ben-1 null and F200Y resistance-allele strains.",
      "Evaluate cuticle permeability via bus-8 vs. WT N2 EC50 ratio."
    ],
    "compounds": [
      {
        "id": "albendazole",
        "name": "Albendazole",
        "chemClass": "Benzimidazole Carbamate",
        "stage": "FDA Approved (WHO Essential)",
        "stageClass": "approved",
        "npOrigin": "synth",
        "npOriginLabel": "Synthetic Benchmark",
        "producer": "Synthetic anthelmintic benchmark",
        "pubchemQuery": "Albendazole",
        "sar": "Metabolized in vivo to active albendazole sulfoxide; binds nematode \u03b2-tubulin Phe200/Glu198 selectively, collapsing intestinal/tegumental microtubules.",
        "cid": 2082,
        "smiles": "CCCSC1=CC2=C(C=C1)N=C(N2)NC(=O)OC",
        "mw": "265.3 Da",
        "clogp": "3.2",
        "psa": "67 \u00c5\u00b2",
        "formula": "C12H15N3O2S",
        "exactMass": 265.0885,
        "mhPlus": 266.0958,
        "mhMinus": 264.0812,
        "ionLabel": "[M+H]+"
      }
    ],
    "literature": [
      {
        "authors": "Ravelli RBG et al.",
        "journal": "Nature",
        "year": 2004,
        "title": "Insight into tubulin regulation from a complex with colchicine and a stathmin-like domain",
        "doi": "10.1038/nature02393",
        "takeaway": "3.58 \u00c5 crystal structure (1SA0) defining the colchicine/benzimidazole intradimer binding domain."
      },
      {
        "authors": "Chaaban S et al.",
        "journal": "Developmental Cell",
        "year": 2018,
        "title": "The structure and dynamics of C. elegans tubulin reveals the mechanistic basis of microtubule growth",
        "doi": "10.1016/j.devcel.2018.08.023",
        "takeaway": "Cryo-EM structure of C. elegans microtubules (6E88) enabling nematode-specific pocket comparison."
      }
    ]
  },
  {
    "id": "schisto-trpm-tgr",
    "moaId": "para-neuromuscular",
    "entities": [
      "schistosoma"
    ],
    "name": "Schistosome TRPM_PZQ Channel & SmTGR Redox Axis",
    "gene": "Sm.TRPM_PZQ \u00b7 SmTGR (S. mansoni)",
    "ec": "Ca\u00b2\u207a-Permeable TRP Channel / Seleno-Reductase",
    "validation": "Clinically Validated (Praziquantel + Juvenile Target)",
    "validationClass": "approved",
    "extractAmenability": "crude",
    "extractAmenabilityLabel": "Crude-Extract Ready",
    "npBenchAssay": "S. mansoni newly transformed schistosomula (NTS) 96-well motility/phenotypic screen (tolerates crude extracts up to 100 \u00b5g/mL) + recombinant SmTGR DTNB/auranofin-control assay on fractions.",
    "moaDiagnostic": "TRPM_PZQ agonists trigger rapid Ca\u00b2\u207a-dependent spastic 'curling' & tegumental blebbing within minutes; SmTGR/heme-redox actives (like artemether) kill BOTH juvenile schistosomula AND adults!",
    "rediscoveryAlert": "Plant sesquiterpene lactones (artemisinin/artemether, parthenolide), curcuminoids, and plant tannins/saponins (verify HepG2/MRC-5 SI \u2265 10 and lack of nonspecific detergent tegument stripping).",
    "pdbs": [
      "2V6O",
      "6NR2"
    ],
    "summary": "Dual schistosome discovery axis pairing the recently identified praziquantel target (Sm.TRPM_PZQ Ca\u00b2\u207a channel) with S. mansoni Thioredoxin-Glutathione Reductase (SmTGR) and juvenile-active endoperoxides.",
    "mechanismDetail": "(R)-Praziquantel binds the voltage-sensor-like transmembrane pocket of flatworm Sm.TRPM_PZQ to drive sustained Ca\u00b2\u207a influx and paralysis, while SmTGR is the sole thiol-redox enzyme protecting schistosomes from host oxidative killing.",
    "entityNotes": {
      "schistosoma": "Praziquantel fails against juvenile worms (2\u20134 weeks post-infection). Plant endoperoxides (artemether) and SmTGR-active microbial/plant extracts fill this critical clinical gap."
    },
    "medchemChecklist": [
      "Screen against BOTH juvenile schistosomula (NTS) and adult worms to overcome praziquantel's juvenile-stage blind spot.",
      "For TRPM_PZQ hits, check enantiomeric purity\u2014(R)-praziquantel drives full Ca\u00b2\u207a activation while (S)-isomer is inactive.",
      "For SmTGR redox leads, verify selectivity over human thioredoxin reductase (hTrxR) and glutathione reductase."
    ],
    "compounds": [
      {
        "id": "praziquantel",
        "name": "Praziquantel",
        "chemClass": "Pyrazinoisoquinoline (Clinical Gold Standard)",
        "stage": "FDA Approved (WHO Essential)",
        "stageClass": "approved",
        "npOrigin": "synth",
        "npOriginLabel": "Synthetic Benchmark",
        "producer": "Synthetic clinical standard (targets Sm.TRPM_PZQ)",
        "pubchemQuery": "Praziquantel",
        "sar": "(R)-enantiomer activates flatworm Sm.TRPM_PZQ Ca\u00b2\u207a channels causing immediate muscular contraction and tegument exposure to host immunity; inactive on juvenile worms.",
        "cid": 4891,
        "smiles": "C1CCC(CC1)C(=O)N2CC3C4=CC=CC=C4CCN3C(=O)C2",
        "mw": "312.4 Da",
        "clogp": "2.5",
        "psa": "41 \u00c5\u00b2",
        "formula": "C19H24N2O2",
        "exactMass": 312.1838,
        "mhPlus": 313.1911,
        "mhMinus": 311.1765,
        "ionLabel": "[M+H]+"
      },
      {
        "id": "artemether",
        "name": "Artemether",
        "chemClass": "Semi-Synthetic Sesquiterpene Endoperoxide",
        "stage": "FDA Approved (Active on Juvenile Schistosomes)",
        "stageClass": "approved",
        "npOrigin": "semisynth",
        "npOriginLabel": "Semi-Synthetic NP",
        "producer": "Artemisinin lineage (Artemisia annua)",
        "pubchemQuery": "Artemether",
        "sar": "Lipophilic methyl-ether artemisinin derivative demonstrating potent schistosomicidal activity specifically against juvenile worms\u2014complementary to praziquantel.",
        "cid": 68911,
        "smiles": "C[C@@H]1CC[C@H]2[C@H]([C@H](O[C@H]3[C@@]24[C@H]1CC[C@](O3)(OO4)C)OC)C",
        "mw": "298.4 Da",
        "clogp": "2.8",
        "psa": "46 \u00c5\u00b2",
        "formula": "C16H26O5",
        "exactMass": 298.178,
        "mhPlus": 299.1853,
        "mhMinus": 297.1707,
        "ionLabel": "[M+H]+"
      }
    ],
    "literature": [
      {
        "authors": "Park SK et al.",
        "journal": "Science Translational Medicine",
        "year": 2021,
        "title": "Mechanism of praziquantel action at a parasitic flatworm ion channel",
        "doi": "10.1126/scitranslmed.abj5832",
        "takeaway": "Definitive target identification of Sm.TRPM_PZQ as the long-sought molecular receptor of praziquantel (modeled on TRPM8 6NR2)."
      },
      {
        "authors": "Angelucci F et al.",
        "journal": "Journal of Biological Chemistry",
        "year": 2008,
        "title": "Crystal structure of Schistosoma mansoni thioredoxin-glutathione reductase",
        "doi": "10.1074/jbc.M801972200",
        "takeaway": "2.2 \u00c5 crystal structure of SmTGR (2V6O), validating schistosome redox metabolism as a tractable broad-stage drug target."
      }
    ]
  }
];

  global.PathwayData = {
    NP_WORKFLOW_CONTEXT,
    SCREENING_TRIAGE,
    DISEASES,
    SUBCLASSES,
    ENTITIES,
    MECHANISMS,
    TARGETS
  };
})(window);
