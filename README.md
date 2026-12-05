# PathwayRx NP — Natural Products Screening & Discovery Flow

A zero-build, static interactive natural products drug discovery workbench designed for environmental extract labs screening **bacterial, fungal, and plant** metabolites from **crude extracts** through **semi-purified fractions** to **isolated molecules**.

Live GitHub Pages site: **https://basementbio.github.io/npworkflow/**

## Active Natural Products Screening Domains

1. **Antibiotics (6 ESKAPE Pathogens · 18 Targets · 37 Scaffolds)**
   - **Gram-Positive**: *Enterococcus faecium* (VRE), *Staphylococcus aureus* (MRSA/VISA)
   - **Gram-Negative**: *Klebsiella pneumoniae* (CRE/KPC/NDM-1), *Acinetobacter baumannii* (CRAB), *Pseudomonas aeruginosa* (MDR/XDR), *Enterobacter* spp. (AmpC/CRE)
   - Paired with hyperpermeable/efflux-null screening surrogates (*E. coli* Δ*tolC* / *lptD4213*), β-lactamase resistance-breaker screens, and Lipid II / Ca²⁺-dependent lipopeptide diagnostics.
2. **Antifungals (WHO Top 4 Critical Fungal Pathogens · 6 Targets · 12 Scaffolds)**
   - **Yeasts**: *Cryptococcus neoformans*, *Candida auris*, *Candida albicans*
   - **Filamentous Molds**: *Aspergillus fumigatus*
   - Includes exogenous ergosterol rescue, 0.8 M sorbitol osmotic-protection wall diagnostics, uridine rescue for mold-selective DHODH, and mammalian HepG2 Selectivity Index gates.
3. **NP Oncology & ADC Payloads (4 Phenotypic NP Panels · 8 Targets · 16 NP Scaffolds)**
   - **Mitotic Poisons & DNA-Damaging Payloads**: β-Tubulin Taxane Stabilizer Site (Paclitaxel, Epothilone B), β-Tubulin Vinca / Maytansine Destabilizer Sites (Vincristine, Maytansine), Topoisomerase I (Camptothecin, SN-38), Topoisomerase II (Etoposide, Doxorubicin)
   - **Proteostasis, Chaperone & Epigenetic Axis**: 20S Proteasome β5 (Salinosporamide A, Epoxomicin), Hsp90 N-Terminal ATPase (Geldanamycin, Radicicol), Class I HDACs (Romidepsin, Trichostatin A), FKBP12–mTOR Molecular Glue (Rapamycin, Everolimus)
4. **Antiparasitics & NTDs (4 Parasite / BSL-1 Models · 8 Targets · 14 Scaffolds)**
   - **Protozoa**: *Plasmodium falciparum* (Food Vacuole Heme / PfKelch13, Cytochrome bc₁ Qo, PfDHODH with transgenic yDHODH diagnostic) & *Trypanosoma* / *Leishmania* spp. (Kinetoplastid β4/β5 20S Proteasome, Trypanothione Reductase)
   - **Helminths & Nematodes**: **BSL-1 *C. elegans* surrogate** (Invertebrate GluCl Cl⁻ channel — Ivermectin/Moxidectin; Helminth β-Tubulin *ben-1*) & *Schistosoma mansoni* (Sm.TRPM_PZQ & SmTGR redox axis — Praziquantel, Artemether)

## Natural Products Workbench Capabilities

- **Step 00 — Sample Stage & Source Context Switcher**: Toggle `Crude Extract` / `Semi-Purified Fraction` / `Isolated Molecule` and `Bacteria` / `Fungi` / `Plants` to dynamically adapt prep/cleanup protocols (e.g., PVPP tannin stripping, OSMAC blanks), assay strategies, and frequent-hitter dereplication watchlists.
- **Quick LC-HRMS `m/z` & Crude-Amenability Finder**: Search all 79 reference scaffolds by observed `m/z` (`[M+H]+`, `[M-H]-`, `[M+Na]+`, or exact mass with configurable `± Da` tolerance), producer organism, chemical class, or molecular formula, and filter for **Crude-Extract Ready** targets.
- **Step 04 — Benchtop Screening Cascade & Dereplication Triage**: Per-panel 4-box protocol covering Primary Assay (matched to sample stage), Counter-Screen & Selectivity Gate, MoA Deconvolution Bridge, and Frequent-Hitter Watchlist.
- **Interactive 3D PDB Protein Viewer (`3Dmol.js`)**: 79 RCSB PDB structures with Cartoon + Ligand, Binding Pocket Sticks, Surface, Spin, and Reset controls.
- **Chemically True 2D Scaffolds (`RDKit + CoordGen`)**: Every scaffold includes NP Origin & Producing Organism, RDKit-verified Molecular Formula, Exact Monoisotopic Mass, `[M+H]+`, MW, cLogP, TPSA, copyable SMILES, Zoom modal, and direct PubChem, ChEMBL, NPAtlas, and LOTUS links.
