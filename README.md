# PathwayRx — Multi-Domain Drug Discovery Flow

A zero-build, static interactive drug discovery web application ready to deploy directly to **Cloudflare Pages** or **GitHub Pages**.

## Active Therapeutic Pathways

1. **Antibiotics (6 ESKAPE Pathogens · 18 Targets · 37 Precedent Scaffolds)**
   - **Gram-Positive**: *Enterococcus faecium* (VRE), *Staphylococcus aureus* (MRSA/VISA)
   - **Gram-Negative**: *Klebsiella pneumoniae* (CRE/KPC/NDM-1), *Acinetobacter baumannii* (CRAB), *Pseudomonas aeruginosa* (MDR/XDR), *Enterobacter* spp. (AmpC/CRE)
   - 7 cellular mechanisms (including Gram-negative exclusive **Outer Membrane & LPS Biogenesis**: LpxC, LptB2FGC, BamA)
2. **Antifungals (WHO Top 4 Critical Fungal Pathogens · 6 Targets · 12 Scaffolds)**
   - **Yeasts**: *Cryptococcus neoformans*, *Candida auris*, *Candida albicans*
   - **Filamentous Molds**: *Aspergillus fumigatus*
   - Covers Cell Wall & GPI-Anchor Synthesis (`Fks1`, `Gwt1`), Ergosterol Biosynthesis & Membrane (`CYP51/ERG11`, Polyene Sterol Sponge), and Pyrimidine/Nucleic Acid Metabolism (Mold-selective `DHODH` / Olorofim, `FCY1` / 5-FC)
3. **Oncology (Top 4 Solid Cancer Types · 10 Targets · 20 Scaffolds)**
   - **Thoracic & GI**: Non-Small Cell Lung Cancer (NSCLC), Colorectal Cancer (CRC)
   - **Breast & Genitourinary**: Breast Cancer (HR+/HER2+/TNBC), Prostate Cancer (mCRPC)
   - Covers RTKs (`EGFR`, `HER2`, `ALK`), RAS–RAF–MAPK (`KRAS G12C`, `BRAF V600E`), `PI3Kα`, Cell Cycle & DDR (`CDK4/6`, `PARP1/2`), and Nuclear Hormone/Steroidogenesis (`AR`, `CYP17A1`)

## Key Capabilities

- **Interactive 3D PDB Protein Viewer (`3Dmol.js`)**: Bundled locally in `./vendor/3Dmol-min.js`; fetches verified RCSB PDB crystal/cryo-EM coordinates live with Cartoon + Ligand, Binding Pocket Sticks, Surface, Spin, Reset View, and multi-PDB switching.
- **Chemically True 2D Structures (`RDKit + Schrödinger CoordGen`)**: All 69 precedent compounds are generated from PubChem-verified isomeric SMILES with exact stereocenters, RDKit-computed MW / cLogP / TPSA, one-click **Copy SMILES**, full-resolution **Zoom ⤢** inspection modal, and direct PubChem CID & ChEMBL links.
- **Synchronized Interactive Cell Diagrams**: Bespoke vector schematics for Bacterial (Gram+ / Gram−), Eukaryotic Fungal (Yeast / Mold), and Cancer Cell Signaling compartments.
- **Deep-Linkable & Exportable**: Shareable URL hash routing (e.g., `#oncology/thoracic-gi/nsclc/onc-mapk/kras-g12c` or `#antifungals/filamentous-molds/a-fumigatus/fungal-nucleic/fungal-dhodh`) and one-click **Markdown Target Brief** export.

---

## Deploying to Cloudflare Pages

### Option A — Drag & Drop (Instant)
1. Open [Cloudflare Dashboard](https://dash.cloudflare.com) → **Workers & Pages** → **Create** → **Pages** → **Upload assets**.
2. Drag the entire `drug-discovery-flow/` folder into the uploader and click **Deploy site**.

### Option B — Connect GitHub Repository
1. Push this repo to GitHub.
2. In Cloudflare Pages, click **Connect to Git**, pick your repository, and leave **Build command** blank with **Build output directory** set to `/`.

## Deploying to GitHub Pages

1. Push this repository to GitHub (`main` branch).
2. In your GitHub repo, open **Settings** → **Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch** → `main` → `/ (root)` → **Save**.
4. Your site will be live at `https://<your-username>.github.io/<your-repo>/`.
