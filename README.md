# PathwayRx — Validated Druggable Targets & 3D Active-Site Binding

A zero-build, static interactive reference for exploring **validated druggable targets**, **approved drugs & benchmark scaffolds**, and **3D active-site co-crystal binding structures** across four major disease areas.

Live GitHub Pages site: **https://basementbio.github.io/npworkflow/**

## Active Disease Areas (`40 Validated Targets · 79 Drugs & Scaffolds · 79 3D PDBs`)

1. **Antibiotics (6 ESKAPE Pathogens · 18 Targets · 37 Drugs & Scaffolds)**
   - **Gram-Positive**: *Enterococcus faecium* (VRE), *Staphylococcus aureus* (MRSA/VISA)
   - **Gram-Negative**: *Klebsiella pneumoniae* (CRE/KPC/NDM-1), *Acinetobacter baumannii* (CRAB), *Pseudomonas aeruginosa* (MDR/XDR), *Enterobacter* spp. (AmpC/CRE)
2. **Antifungals (WHO Top 4 Critical Fungi · 6 Targets · 12 Drugs & Scaffolds)**
   - **Yeasts**: *Cryptococcus neoformans*, *Candida auris*, *Candida albicans*
   - **Filamentous Molds**: *Aspergillus fumigatus*
3. **Oncology (4 Validated Target Groups · 8 Targets · 16 Drugs & Scaffolds)**
   - **Cytoskeletal & Topoisomerase Targets**: β-Tubulin Taxane Site (Paclitaxel, Epothilone B), β-Tubulin Vinca / Maytansine Sites (Vincristine, Maytansine), Topoisomerase I (Camptothecin, SN-38), Topoisomerase II (Etoposide, Doxorubicin)
   - **Proteostasis, Chaperone & Epigenetic Targets**: 20S Proteasome β5 (Salinosporamide A, Epoxomicin), Hsp90 ATPase (Geldanamycin, Radicicol), Class I HDACs (Romidepsin, Trichostatin A), FKBP12–mTOR FRB (Rapamycin, Everolimus)
4. **Antiparasitics & NTDs (4 Parasite Groups · 8 Targets · 14 Drugs & Scaffolds)**
   - **Protozoa**: *Plasmodium falciparum* (Food Vacuole Heme / PfKelch13, Cytochrome bc₁ Qo, PfDHODH) & *Trypanosoma* / *Leishmania* spp. (Kinetoplastid β4/β5 20S Proteasome, Trypanothione Reductase)
   - **Helminths & Nematodes**: Parasitic Nematodes / *C. elegans* model (GluCl Cl⁻ channel — Ivermectin, Moxidectin; β-Tubulin — Albendazole) & *Schistosoma mansoni* (Sm.TRPM_PZQ & SmTGR — Praziquantel, Artemether)

## Key Features

- **Interactive 3D Active-Site PDB Viewer (`3Dmol.js`)**: Inspect live RCSB PDB co-crystal structures with **Cartoon + Ligand**, **Pocket Sticks** (5 Å binding-site residues), **Surface**, **Pocket Labels** (4.5 Å residue IDs), **Zoom to Site**, **Spin**, and **Full View**.
- **RDKit-Rendered 2D Approved Drugs & Scaffolds**: Accurate bond-line depictions from PubChem-verified SMILES with clinical approval status, natural-product / synthetic origin, active-site SAR, MW / cLogP / TPSA, Zoom modal, SMILES copy, and PubChem/ChEMBL links.
- **Interactive Compartment Maps & Deep-Linking**: Synchronized SVG cell/organism compartment schematics, shareable hash URLs, and one-click Markdown Target Brief export.
