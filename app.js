/* ==========================================================================
   PathwayRx — Validated Druggable Targets, Approved Drugs & 3D Active Sites
   Includes Interactive 3Dmol.js Active-Site Viewer, RDKit 2D Structures & Deep-Linking
   ========================================================================== */

(function () {
  'use strict';

  const { DISEASES, SUBCLASSES, ENTITIES, MECHANISMS, TARGETS } = window.PathwayData;
  const { getStructureSVG, getPdbMeta, renderCellDiagramSVG } = window.PathwayStructures;

  const LIGAND_SEL = {
    hetflag: true,
    not: { resn: ['HOH', 'WAT', 'DOD', 'SO4', 'PO4', 'GOL', 'EDO', 'PEG', 'DMS', 'ACT', 'CL', 'NA', 'K'] }
  };
  const METAL_SEL = { resn: ['ZN', 'MG', 'FE', 'HEM', 'CA', 'MN'] };

  const state = {
    diseaseId: 'antibiotics',
    subClassId: null,
    entityId: null,
    moaId: null,
    targetId: null,
    hoveredMoaId: null,
    activePdbId: null,
    pdbStyle: 'cartoon-ligand',
    pdbLabels: false,
    pdbSpin: false
  };

  let pdbViewerInstance = null;
  let pdbLoadToken = 0;

  const els = {
    flowRail: document.getElementById('flow-rail'),
    stagesContainer: document.getElementById('flow-stages'),
    btnReset: document.getElementById('btn-reset'),
    btnTheme: document.getElementById('btn-theme'),
    brandBtn: document.getElementById('btn-brand'),
    toast: document.getElementById('toast'),
    modal: document.getElementById('struct-modal'),
    modalTitle: document.getElementById('struct-modal-title'),
    modalSub: document.getElementById('struct-modal-sub'),
    modalBody: document.getElementById('struct-modal-body'),
    btnCloseModal: document.getElementById('btn-close-modal')
  };

  let toastTimer = null;
  function showToast(msg) {
    if (!els.toast) return;
    els.toast.textContent = msg;
    els.toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => els.toast.classList.remove('is-visible'), 2400);
  }

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /* ========================================================================
     Theme Persistence
     ======================================================================== */
  function initTheme() {
    const saved = localStorage.getItem('pathwayrx-theme');
    if (saved === 'dark' || saved === 'light') {
      document.documentElement.setAttribute('data-theme', saved);
    }
    updateThemeButton();
  }

  function toggleTheme() {
    const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('pathwayrx-theme', next);
    updateThemeButton();
  }

  function updateThemeButton() {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    if (els.btnTheme) {
      els.btnTheme.innerHTML = isDark
        ? `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg><span>Light</span>`
        : `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg><span>Dark</span>`;
    }
  }

  /* ========================================================================
     URL Hash Deep-Linking (#disease/subclass/entity/moa/target)
     ======================================================================== */
  function syncHashFromState() {
    const parts = [state.diseaseId, state.subClassId, state.entityId, state.moaId, state.targetId].filter(Boolean);
    const nextHash = parts.length ? '#' + parts.join('/') : '';
    if (window.location.hash !== nextHash) {
      history.replaceState(null, '', nextHash || window.location.pathname + window.location.search);
    }
  }

  function loadStateFromHash() {
    const raw = window.location.hash.replace(/^#/, '').trim();
    if (!raw) return;
    const [d, s, e, m, t] = raw.split('/');

    if (d && DISEASES.some((x) => x.id === d && x.status === 'active')) {
      state.diseaseId = d;
    }
    if (s && SUBCLASSES.some((x) => x.id === s && x.diseaseId === state.diseaseId)) {
      state.subClassId = s;
    }
    if (e && ENTITIES.some((x) => x.id === e && x.subClassId === state.subClassId)) {
      state.entityId = e;
    }
    if (m && MECHANISMS.some((x) => x.id === m && x.diseaseId === state.diseaseId && x.subClasses.includes(state.subClassId))) {
      state.moaId = m;
    }
    if (t && TARGETS.some((x) => x.id === t && x.moaId === state.moaId && x.entities.includes(state.entityId))) {
      state.targetId = t;
      const tgt = TARGETS.find((x) => x.id === t);
      state.activePdbId = tgt && tgt.pdbs.length ? tgt.pdbs[0] : null;
    }
  }

  /* ========================================================================
     Lookup Helpers
     ======================================================================== */
  const getDisease = () => DISEASES.find((d) => d.id === state.diseaseId);
  const getSubClass = () => SUBCLASSES.find((s) => s.id === state.subClassId);
  const getEntity = () => ENTITIES.find((e) => e.id === state.entityId);
  const getMoa = () => MECHANISMS.find((m) => m.id === state.moaId);
  const getTarget = () => TARGETS.find((t) => t.id === state.targetId);

  function scrollToSection(id) {
    requestAnimationFrame(() => {
      const node = document.getElementById(id);
      if (node) {
        const y = node.getBoundingClientRect().top + window.scrollY - 118;
        window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
      }
    });
  }

  /* ========================================================================
     Interactive 3Dmol.js Active-Site PDB Viewer
     ======================================================================== */
  function applyPocketLabels(viewer, showLabels) {
    if (!viewer) return;
    viewer.removeAllLabels();
    if (!showLabels) {
      viewer.render();
      return;
    }
    const ligAtoms = viewer.selectedAtoms(LIGAND_SEL);
    if (!ligAtoms || ligAtoms.length === 0) {
      viewer.render();
      return;
    }
    const pocketCAs = viewer.selectedAtoms({
      byres: true,
      within: { distance: 4.5, sel: LIGAND_SEL },
      hetflag: false,
      atom: 'CA'
    });
    const seen = new Set();
    let count = 0;
    for (const a of pocketCAs) {
      const key = `${a.chain}:${a.resn}${a.resi}`;
      if (seen.has(key)) continue;
      seen.add(key);
      if (count++ >= 24) break;
      viewer.addLabel(`${a.resn}${a.resi}`, {
        position: { x: a.x, y: a.y, z: a.z },
        fontSize: 11,
        fontColor: '#f8fafc',
        backgroundColor: 'rgba(15, 23, 34, 0.82)',
        backgroundOpacity: 0.85,
        borderRadius: 4,
        inFront: true
      });
    }
    viewer.render();
  }

  function applyPdbStyle(viewer, styleMode) {
    if (!viewer) return;
    viewer.removeAllSurfaces();
    viewer.setStyle({}, {});

    if (styleMode === 'cartoon-ligand') {
      viewer.setStyle({ hetflag: false }, { cartoon: { color: 'spectrum', opacity: 0.92 } });
      viewer.setStyle(LIGAND_SEL, { stick: { radius: 0.24, colorscheme: 'greenCarbon' } });
      viewer.setStyle(METAL_SEL, { sphere: { radius: 0.65, colorscheme: 'Jmol' } });
    } else if (styleMode === 'surface-pocket') {
      viewer.setStyle({ hetflag: false }, { cartoon: { color: '#94a3b8', opacity: 0.55 } });
      viewer.addSurface($3Dmol.SurfaceType.VDW, { opacity: 0.58, color: '#cbd5e1' }, { hetflag: false });
      viewer.setStyle(LIGAND_SEL, { stick: { radius: 0.28, colorscheme: 'cyanCarbon' } });
      viewer.setStyle(METAL_SEL, { sphere: { radius: 0.7, colorscheme: 'Jmol' } });
    } else if (styleMode === 'binding-sticks') {
      viewer.setStyle({ hetflag: false }, { cartoon: { color: '#64748b', opacity: 0.38 } });
      viewer.setStyle({ byres: true, within: { distance: 5.0, sel: LIGAND_SEL }, hetflag: false }, { stick: { radius: 0.14, colorscheme: 'default' } });
      viewer.setStyle(LIGAND_SEL, { stick: { radius: 0.28, colorscheme: 'orangeCarbon' } });
      viewer.setStyle(METAL_SEL, { sphere: { radius: 0.65, colorscheme: 'Jmol' } });
    }
    applyPocketLabels(viewer, state.pdbLabels);
    viewer.render();
  }

  function zoomToActiveSite(viewer) {
    if (!viewer) return;
    const atoms = viewer.selectedAtoms(LIGAND_SEL);
    if (atoms && atoms.length > 3 && atoms.length < 260) {
      viewer.zoomTo(LIGAND_SEL, 550);
      viewer.zoom(0.58, 550);
    } else {
      viewer.zoomTo({}, 450);
    }
    viewer.render();
  }

  function mountPdbViewer(pdbId) {
    const viewport = document.getElementById('pdb-3d-viewport');
    const overlay = document.getElementById('pdb-status-overlay');
    const metaTitle = document.getElementById('pdb-meta-title');
    if (!viewport || !pdbId) return;

    const myToken = ++pdbLoadToken;
    const meta = getPdbMeta(pdbId);
    if (metaTitle) {
      metaTitle.textContent = meta
        ? `${pdbId} · ${meta.resolution} (${meta.method}) — ${meta.title}`
        : `RCSB PDB ${pdbId}`;
    }

    if (typeof window.$3Dmol === 'undefined') {
      if (overlay) {
        overlay.classList.remove('is-hidden');
        overlay.innerHTML = `<span>3Dmol.js viewer unavailable offline.</span><a href="https://www.rcsb.org/3d-view/${encodeURIComponent(pdbId)}" target="_blank" rel="noopener noreferrer" style="color:#5eead4; font-weight:600;">Open ${escapeHtml(pdbId)} in RCSB 3D View ↗</a>`;
      }
      return;
    }

    if (overlay) {
      overlay.classList.remove('is-hidden');
      overlay.innerHTML = `<div class="pdb-spinner"></div><span>Loading crystal structure <strong>${escapeHtml(pdbId)}</strong> from RCSB PDB…</span>`;
    }

    viewport.innerHTML = '';
    pdbViewerInstance = window.$3Dmol.createViewer(viewport, {
      backgroundColor: '#0f1722'
    });

    const cifUrl = `https://files.rcsb.org/download/${encodeURIComponent(pdbId)}.cif`;
    const pdbUrl = `https://files.rcsb.org/download/${encodeURIComponent(pdbId)}.pdb`;

    fetch(pdbUrl)
      .then((res) => {
        if (!res.ok) throw new Error('PDB fallback to mmCIF');
        return res.text().then((txt) => ({ fmt: 'pdb', txt }));
      })
      .catch(() =>
        fetch(cifUrl).then((res) => {
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          return res.text().then((txt) => ({ fmt: 'cif', txt }));
        })
      )
      .then(({ fmt, txt }) => {
        if (myToken !== pdbLoadToken) return;
        pdbViewerInstance.addModel(txt, fmt);
        applyPdbStyle(pdbViewerInstance, state.pdbStyle);
        zoomToActiveSite(pdbViewerInstance);

        if (state.pdbSpin) {
          pdbViewerInstance.spin('y', 0.5);
        }
        pdbViewerInstance.render();
        if (overlay) overlay.classList.add('is-hidden');
      })
      .catch(() => {
        if (myToken !== pdbLoadToken) return;
        if (overlay) {
          overlay.classList.remove('is-hidden');
          overlay.innerHTML = `
            <span>Unable to fetch <strong>${escapeHtml(pdbId)}</strong> directly from RCSB in this network.</span>
            <a href="https://www.rcsb.org/3d-view/${encodeURIComponent(pdbId)}" target="_blank" rel="noopener noreferrer" style="color:#5eead4; font-weight:600;">Inspect ${escapeHtml(pdbId)} on RCSB PDB ↗</a>
          `;
        }
      });
  }

  /* ========================================================================
     Render Sticky Progress Rail (Clean 6-Step Target Discovery Flow)
     ======================================================================== */
  function renderFlowRail() {
    const disease = getDisease();
    const sub = getSubClass();
    const entity = getEntity();
    const moa = getMoa();
    const target = getTarget();

    const step2Default = disease ? disease.step2Label : 'Classification';
    const step3Default = disease ? disease.step3Label : 'Pathogen / Group';

    const steps = [
      { num: 1, label: 'Disease Area', val: disease ? disease.name : null, sectionId: 'stage-disease', enabled: true },
      { num: 2, label: step2Default, val: sub ? sub.name : null, sectionId: 'stage-subclass', enabled: Boolean(disease) },
      { num: 3, label: step3Default, val: entity ? entity.name : null, italic: Boolean(entity && entity.isLatin), sectionId: 'stage-entity', enabled: Boolean(sub) },
      { num: 4, label: 'Mechanism', val: moa ? moa.name : null, sectionId: 'stage-moa', enabled: Boolean(entity) },
      { num: 5, label: 'Target', val: target ? target.name.split('(')[0].trim() : null, sectionId: 'stage-targets', enabled: Boolean(moa) },
      { num: 6, label: 'Active Site & Drugs', val: target ? '3D + Drugs' : null, sectionId: 'stage-dossier', enabled: Boolean(target) }
    ];

    const activeIdx = !state.subClassId ? 1 : !state.entityId ? 2 : !state.moaId ? 3 : !state.targetId ? 4 : 5;

    els.flowRail.innerHTML = steps
      .map((s, idx) => {
        const isActive = idx === activeIdx;
        const isComplete = Boolean(s.val) && idx < activeIdx;
        const cls = ['rail-step', isActive ? 'is-active' : '', isComplete ? 'is-complete' : ''].filter(Boolean).join(' ');
        const display = s.val ? s.val : s.label;
        const sep = idx < steps.length - 1 ? '<span class="rail-sep" aria-hidden="true">→</span>' : '';
        return `
          <button type="button" class="${cls}" data-jump="${s.sectionId}" ${s.enabled ? '' : 'disabled'}>
            <span class="step-num">${s.num}</span>
            <span class="step-val ${s.italic && s.val ? 'italic' : ''}">${escapeHtml(display)}</span>
          </button>
          ${sep}
        `;
      })
      .join('');
  }

  /* ========================================================================
     Render All Progressive Stages
     ======================================================================== */
  function renderStages() {
    const blocks = [];
    const disease = getDisease();

    /* --- STEP 1: DISEASE AREA --- */
    blocks.push(`
      <section id="stage-disease" class="stage-block" aria-labelledby="heading-disease">
        <div class="stage-header">
          <div>
            <div class="stage-eyebrow">Step 01 · Disease Area</div>
            <h2 id="heading-disease" class="stage-title">Select Disease Area</h2>
            <p class="stage-desc">All 4 disease areas are active—covering 40 clinically validated druggable targets, 79 approved drugs &amp; benchmark scaffolds, and 79 co-crystal 3D PDB structures.</p>
          </div>
          ${disease ? `<span class="stage-selection-tag">${escapeHtml(disease.name)}</span>` : ''}
        </div>
        <div class="card-grid cols-4">
          ${DISEASES.map((d) => {
            const selected = state.diseaseId === d.id;
            const disabled = d.status !== 'active';
            return `
              <button type="button"
                id="card-disease-${d.id}"
                class="choice-card ${selected ? 'is-selected' : ''} ${disabled ? 'is-disabled' : ''}"
                data-action="select-disease"
                data-id="${d.id}"
                ${disabled ? 'disabled aria-disabled="true"' : ''}>
                <div class="card-top">
                  <span class="tag ${selected ? 'accent' : ''}">${disabled ? 'Roadmap' : 'Active'}</span>
                </div>
                <h3 class="card-title">${escapeHtml(d.name)}</h3>
                <p class="card-body">${escapeHtml(d.description)}</p>
                <div class="card-meta-row">
                  ${d.tags.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join('')}
                </div>
              </button>
            `;
          }).join('')}
        </div>
      </section>
    `);

    /* --- STEP 2: BIOLOGICAL CLASSIFICATION --- */
    if (disease) {
      const subClasses = SUBCLASSES.filter((s) => s.diseaseId === state.diseaseId);
      const selectedSub = getSubClass();
      blocks.push(`
        <section id="stage-subclass" class="stage-block" aria-labelledby="heading-subclass">
          <div class="stage-header">
            <div>
              <div class="stage-eyebrow">Step 02 · ${escapeHtml(disease.step2Eyebrow)}</div>
              <h2 id="heading-subclass" class="stage-title">${escapeHtml(disease.step2Title)}</h2>
              <p class="stage-desc">${escapeHtml(disease.step2Desc)}</p>
            </div>
            ${selectedSub ? `<span class="stage-selection-tag">${escapeHtml(selectedSub.name)}</span>` : ''}
          </div>
          <div class="card-grid cols-2">
            ${subClasses
              .map((s) => {
                const selected = state.subClassId === s.id;
                return `
                  <button type="button"
                    id="card-subclass-${s.id}"
                    class="choice-card ${selected ? 'is-selected' : ''} tone-${s.tone}"
                    data-action="select-subclass"
                    data-id="${s.id}">
                    <div class="card-top">
                      <span class="tag tone-${s.tone}">${escapeHtml(s.badge)}</span>
                      <span class="tag">${escapeHtml(s.summaryList)}</span>
                    </div>
                    <h3 class="card-title">${escapeHtml(s.name)}</h3>
                    <p class="card-body">${escapeHtml(s.description)}</p>
                    <div class="envelope-bars" aria-hidden="true">
                      ${s.layers
                        .map(
                          (l) => `
                          <div class="envelope-layer ${l.highlight ? 'highlight-' + s.tone : ''}">
                            <span>${escapeHtml(l.label)}</span>
                            <span>${escapeHtml(l.detail)}</span>
                          </div>`
                        )
                        .join('')}
                    </div>
                    <p class="card-body" style="margin-top:8px; font-size:12.5px;"><strong>Structural &amp; Druggability Note:</strong> ${escapeHtml(s.medchemRule)}</p>
                  </button>
                `;
              })
              .join('')}
          </div>
        </section>
      `);
    }

    /* --- STEP 3: PRIORITY PATHOGEN OR TARGET GROUP --- */
    if (state.subClassId) {
      const sub = getSubClass();
      const entities = ENTITIES.filter((e) => e.subClassId === state.subClassId);
      const selectedEntity = getEntity();
      blocks.push(`
        <section id="stage-entity" class="stage-block" aria-labelledby="heading-entity">
          <div class="stage-header">
            <div>
              <div class="stage-eyebrow">Step 03 · ${escapeHtml(disease.step3Eyebrow)}</div>
              <h2 id="heading-entity" class="stage-title">Select ${escapeHtml(disease.step3Label)} (${escapeHtml(sub.name)})</h2>
              <p class="stage-desc">${escapeHtml(disease.step3Desc)}</p>
            </div>
            ${
              selectedEntity
                ? `<span class="stage-selection-tag" ${selectedEntity.isLatin ? 'style="font-family:var(--font-serif); font-style:italic;"' : ''}>${escapeHtml(selectedEntity.name)}</span>`
                : ''
            }
          </div>
          <div class="card-grid cols-2">
            ${entities
              .map((ent) => {
                const selected = state.entityId === ent.id;
                return `
                  <button type="button"
                    id="card-entity-${ent.id}"
                    class="choice-card ${selected ? 'is-selected' : ''} tone-${sub.tone}"
                    data-action="select-entity"
                    data-id="${ent.id}">
                    <div class="card-top">
                      <div style="display:flex; align-items:center; gap:10px;">
                        <span class="entity-monogram tone-${sub.tone}">${escapeHtml(ent.code)}</span>
                        <div>
                          <h3 class="card-title ${ent.isLatin ? 'latin' : ''}">${escapeHtml(ent.name)}</h3>
                          <div style="font-size:12px; color:var(--ink-muted); font-family:var(--font-mono);">${escapeHtml(ent.clinicalCode)}</div>
                        </div>
                      </div>
                      <span class="tag ${ent.priorityClass}">${escapeHtml(ent.priorityLabel)}</span>
                    </div>
                    <p class="card-body">${escapeHtml(ent.description)}</p>
                    <div class="card-meta-row">
                      ${ent.hallmarks.map((h) => `<span class="tag">${escapeHtml(h)}</span>`).join('')}
                    </div>
                  </button>
                `;
              })
              .join('')}
          </div>
        </section>
      `);
    }

    /* --- STEP 4: MECHANISM OF ACTION + INTERACTIVE CELL MAP --- */
    if (state.entityId) {
      const sub = getSubClass();
      const entity = getEntity();
      const moa = getMoa();
      const availableMoas = MECHANISMS.filter(
        (m) =>
          m.diseaseId === state.diseaseId &&
          m.subClasses.includes(state.subClassId) &&
          TARGETS.some((t) => t.moaId === m.id && t.entities.includes(state.entityId))
      );

      blocks.push(`
        <section id="stage-moa" class="stage-block" aria-labelledby="heading-moa">
          <div class="stage-header">
            <div>
              <div class="stage-eyebrow">Step 04 · Mechanism of Action</div>
              <h2 id="heading-moa" class="stage-title">Choose Cellular Pathway &amp; Compartment</h2>
              <p class="stage-desc">Click a cellular compartment on the interactive diagram or choose a mechanism card to browse validated molecular targets.</p>
            </div>
            ${moa ? `<span class="stage-selection-tag">${escapeHtml(moa.name)}</span>` : ''}
          </div>

          <div class="context-banner">
            <div>
              <strong>${entity.isLatin ? `<em style="font-family:var(--font-serif); font-size:15px;">${escapeHtml(entity.name)}</em>` : escapeHtml(entity.name)} Target Focus:</strong>
              ${escapeHtml(entity.medchemFocus)}
            </div>
          </div>

          <div class="moa-layout">
            <div class="cell-map-panel">
              <div class="cell-map-header">
                <span class="cell-map-title">Interactive Target Compartment Map</span>
                <span class="tag tone-${sub.tone}">${escapeHtml(sub.name)}</span>
              </div>
              <div id="cell-svg-wrap" class="cell-svg-wrap">
                ${renderCellDiagramSVG(state.diseaseId, state.subClassId, state.moaId, state.hoveredMoaId)}
              </div>
              <p class="cell-map-caption">Hover or click any compartment in the schematic to highlight and select its pathway.</p>
            </div>

            <div class="moa-grid">
              ${availableMoas
                .map((m) => {
                  const selected = state.moaId === m.id;
                  const targetCount = TARGETS.filter((t) => t.moaId === m.id && t.entities.includes(state.entityId)).length;
                  return `
                    <button type="button"
                      id="card-moa-${m.id}"
                      class="choice-card moa-card ${selected ? 'is-selected' : ''}"
                      data-action="select-moa"
                      data-id="${m.id}"
                      data-moa-hover="${m.id}">
                      <div class="card-top">
                        <span class="moa-compartment">${escapeHtml(m.compartment)}</span>
                        <span class="tag ${selected ? 'accent' : ''}">${targetCount} ${targetCount === 1 ? 'target' : 'targets'}</span>
                      </div>
                      <h3 class="card-title">${escapeHtml(m.name)}</h3>
                      <p class="card-body">${escapeHtml(m.description)}</p>
                    </button>
                  `;
                })
                .join('')}
            </div>
          </div>
        </section>
      `);
    }

    /* --- STEP 5: VALIDATED MOLECULAR TARGETS --- */
    if (state.moaId) {
      const moa = getMoa();
      const entity = getEntity();
      const matchingTargets = TARGETS.filter((t) => t.moaId === state.moaId && t.entities.includes(state.entityId));
      const selectedTarget = getTarget();

      blocks.push(`
        <section id="stage-targets" class="stage-block" aria-labelledby="heading-targets">
          <div class="stage-header">
            <div>
              <div class="stage-eyebrow">Step 05 · Validated Druggable Targets</div>
              <h2 id="heading-targets" class="stage-title">Select a Target in ${escapeHtml(moa.name)}</h2>
              <p class="stage-desc">Open any target to inspect its 3D active-site co-crystal structure, pocket residues, approved drugs, and chemical scaffolds.</p>
            </div>
            ${selectedTarget ? `<span class="stage-selection-tag">${escapeHtml(selectedTarget.name.split('(')[0].trim())}</span>` : ''}
          </div>

          <div class="target-grid">
            ${matchingTargets
              .map((t) => {
                const selected = state.targetId === t.id;
                const note = t.entityNotes[entity.id];
                return `
                  <button type="button"
                    id="card-target-${t.id}"
                    class="choice-card target-card ${selected ? 'is-selected' : ''}"
                    data-action="select-target"
                    data-id="${t.id}">
                    <div class="card-top">
                      <span class="target-gene">${escapeHtml(t.gene)}</span>
                      <span class="tag ${t.validationClass}">${escapeHtml(t.validation)}</span>
                    </div>
                    <h3 class="card-title">${escapeHtml(t.name)}</h3>
                    <p class="card-body">${escapeHtml(note || t.summary)}</p>
                    <div class="target-footer">
                      <span>${t.pdbs.length} PDB 3D · ${t.compounds.length} drugs/scaffolds · ${t.literature.length} papers</span>
                      <span>${selected ? 'Viewing Active Site ↓' : 'Inspect 3D Active Site →'}</span>
                    </div>
                  </button>
                `;
              })
              .join('')}
          </div>
        </section>
      `);
    }

    /* --- STEP 6: ACTIVE SITE 3D VIEWER & APPROVED DRUGS DOSSIER --- */
    if (state.targetId) {
      blocks.push(renderDossierHTML());
    }

    els.stagesContainer.innerHTML = blocks.join('');
    bindCellDiagramEvents();

    if (state.targetId) {
      const target = getTarget();
      const pdbToLoad = state.activePdbId && target.pdbs.includes(state.activePdbId) ? state.activePdbId : target.pdbs[0];
      state.activePdbId = pdbToLoad;
      mountPdbViewer(pdbToLoad);
    }
  }

  /* ========================================================================
     Render Step 6: Target Active-Site & Approved Drugs Dossier
     ======================================================================== */
  function renderDossierHTML() {
    const disease = getDisease();
    const sub = getSubClass();
    const entity = getEntity();
    const moa = getMoa();
    const target = getTarget();
    if (!target) return '';

    const activePdb = state.activePdbId && target.pdbs.includes(state.activePdbId) ? state.activePdbId : target.pdbs[0];
    const entitySpecific = target.entityNotes[entity.id] || target.summary;

    return `
      <section id="stage-dossier" class="dossier-section" aria-labelledby="heading-dossier">
        <div class="dossier-header">
          <div>
            <div class="dossier-path-crumbs">
              <span>${escapeHtml(disease.name)}</span>
              <span>/</span>
              <span>${escapeHtml(sub.name)}</span>
              <span>/</span>
              <span ${entity.isLatin ? 'style="font-style:italic;"' : ''}>${escapeHtml(entity.name)}</span>
              <span>/</span>
              <span>${escapeHtml(moa.name)}</span>
            </div>
            <h2 id="heading-dossier" class="dossier-title">${escapeHtml(target.name)}</h2>
            <p class="dossier-subtitle">${escapeHtml(target.summary)}</p>
          </div>
          <div class="dossier-actions">
            <button type="button" class="btn-ghost" data-action="copy-link">Copy Share Link</button>
            <button type="button" class="btn-primary" data-action="copy-brief">Copy Markdown Brief</button>
          </div>
        </div>

        <div class="dossier-body">
          <!-- Specs Strip -->
          <div class="spec-grid">
            <div class="spec-box">
              <div class="spec-label">Gene / Locus</div>
              <div class="spec-value" style="font-family:var(--font-mono); font-size:13px;">${escapeHtml(target.gene)}</div>
            </div>
            <div class="spec-box">
              <div class="spec-label">Target Classification</div>
              <div class="spec-value" style="font-family:var(--font-mono); font-size:13px;">${escapeHtml(target.ec)}</div>
            </div>
            <div class="spec-box">
              <div class="spec-label">Clinical Validation</div>
              <div class="spec-value"><span class="tag ${target.validationClass}">${escapeHtml(target.validation)}</span></div>
            </div>
            <div class="spec-box">
              <div class="spec-label">RCSB PDB Co-Crystals</div>
              <div class="pdb-links">
                ${target.pdbs
                  .map(
                    (pdb) =>
                      `<a class="pdb-link" href="https://www.rcsb.org/structure/${encodeURIComponent(pdb)}" target="_blank" rel="noopener noreferrer">${escapeHtml(pdb)} ↗</a>`
                  )
                  .join('')}
              </div>
            </div>
          </div>

          <!-- Interactive 3D Active-Site PDB Viewer -->
          <div>
            <div class="dossier-subheading">
              <h3>Interactive 3D Active-Site &amp; Ligand Binding Structure</h3>
              <span>Live RCSB coordinates · Use Pocket Sticks &amp; Pocket Labels to inspect active-site contacts</span>
            </div>
            <div class="pdb-viewer-card">
              <div class="pdb-viewer-toolbar">
                <div class="pdb-toolbar-group" role="tablist" aria-label="Choose PDB crystal structure">
                  <span style="font-size:11.5px; font-weight:700; color:var(--ink-muted); margin-right:4px;">PDB:</span>
                  ${target.pdbs
                    .map(
                      (pdb) =>
                        `<button type="button" class="pdb-tab ${pdb === activePdb ? 'is-active' : ''}" data-action="select-pdb" data-id="${escapeHtml(pdb)}">${escapeHtml(pdb)}</button>`
                    )
                    .join('')}
                </div>
                <div class="pdb-toolbar-group">
                  <button type="button" class="pdb-ctrl ${state.pdbStyle === 'cartoon-ligand' ? 'is-active' : ''}" data-action="pdb-style" data-id="cartoon-ligand">Cartoon + Ligand</button>
                  <button type="button" class="pdb-ctrl ${state.pdbStyle === 'binding-sticks' ? 'is-active' : ''}" data-action="pdb-style" data-id="binding-sticks">Pocket Sticks</button>
                  <button type="button" class="pdb-ctrl ${state.pdbStyle === 'surface-pocket' ? 'is-active' : ''}" data-action="pdb-style" data-id="surface-pocket">Surface</button>
                  <button type="button" class="pdb-ctrl ${state.pdbLabels ? 'is-active' : ''}" data-action="pdb-labels">Pocket Labels</button>
                  <button type="button" class="pdb-ctrl" data-action="pdb-zoom-ligand">Zoom to Site</button>
                  <button type="button" class="pdb-ctrl ${state.pdbSpin ? 'is-active' : ''}" data-action="pdb-spin">Spin</button>
                  <button type="button" class="pdb-ctrl" data-action="pdb-reset">Full View</button>
                </div>
              </div>
              <div class="pdb-viewport-wrap">
                <div id="pdb-3d-viewport" class="pdb-viewport"></div>
                <div id="pdb-status-overlay" class="pdb-status-overlay">
                  <div class="pdb-spinner"></div>
                  <span>Initializing 3D viewer…</span>
                </div>
              </div>
              <div class="pdb-meta-bar">
                <span id="pdb-meta-title" class="pdb-meta-title">Loading metadata…</span>
                <a href="https://www.rcsb.org/3d-view/${encodeURIComponent(activePdb)}" target="_blank" rel="noopener noreferrer" class="pdb-meta-hint" style="color:var(--accent);">Open in RCSB 3D View ↗</a>
              </div>
            </div>
          </div>

          <!-- Dedicated Active-Site Binding Callout -->
          <div class="active-site-callout">
            <h4>Where Drugs Bind Inside the Active Site</h4>
            <p>${escapeHtml(target.mechanismDetail)}</p>
          </div>

          <!-- Disease Context & Design Checklist -->
          <div class="strategy-grid">
            <div class="strategy-card">
              <h4>
                <span>Biology &amp; Resistance in</span>
                ${entity.isLatin ? `<em style="font-family:var(--font-serif); font-size:15px;">${escapeHtml(entity.name)}</em>` : `<span>${escapeHtml(entity.name)}</span>`}
              </h4>
              <p>${escapeHtml(entitySpecific)}</p>
            </div>
            <div class="strategy-card">
              <h4>Key Active-Site SAR &amp; Design Considerations</h4>
              <ul>
                ${target.medchemChecklist.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
              </ul>
            </div>
          </div>

          <!-- Approved Drugs & Validated Chemical Scaffolds (RDKit 2D) -->
          <div>
            <div class="dossier-subheading">
              <h3>Approved Drugs &amp; Validated Chemical Scaffolds (RDKit 2D)</h3>
              <span>Chemically accurate bond-line depictions with active-site SAR &amp; physicochemical properties</span>
            </div>
            <div class="compound-grid">
              ${target.compounds
                .map(
                  (c) => `
                  <article class="compound-card">
                    <div class="compound-canvas">
                      ${getStructureSVG(c.id)}
                      <button type="button" class="btn-expand-struct" data-action="expand-struct" data-id="${escapeHtml(c.id)}" data-name="${escapeHtml(c.name)}" data-class="${escapeHtml(c.chemClass)}" title="Expand full-resolution 2D structure">Zoom ⤢</button>
                    </div>
                    <div class="compound-info">
                      <div class="compound-head">
                        <div>
                          <h4 class="compound-name">${escapeHtml(c.name)}</h4>
                          <div class="compound-class">${escapeHtml(c.chemClass)}</div>
                        </div>
                        <span class="tag ${c.stageClass}">${escapeHtml(c.stage)}</span>
                      </div>
                      ${
                        c.npOriginLabel
                          ? `<div class="compound-origin-row">
                               <span class="tag np-${escapeHtml(c.npOrigin || 'synth')}">${escapeHtml(c.npOriginLabel)}</span>
                               ${c.producer ? `<span class="compound-producer">${escapeHtml(c.producer)}</span>` : ''}
                             </div>`
                          : ''
                      }
                      <p class="compound-sar">${escapeHtml(c.sar)}</p>
                      <div class="chem-props">
                        <div><span class="chem-prop-label">MW</span><span class="chem-prop-val">${escapeHtml(c.mw)}</span></div>
                        <div><span class="chem-prop-label">cLogP</span><span class="chem-prop-val">${escapeHtml(c.clogp)}</span></div>
                        <div><span class="chem-prop-label">TPSA</span><span class="chem-prop-val">${escapeHtml(c.psa)}</span></div>
                      </div>
                      <div class="smiles-row" title="${escapeHtml(c.smiles)}">
                        <span class="smiles-text">${escapeHtml(c.smiles)}</span>
                        <button type="button" class="btn-micro" data-action="copy-smiles" data-smiles="${escapeHtml(c.smiles)}" data-name="${escapeHtml(c.name)}">Copy SMILES</button>
                      </div>
                      <div class="compound-links">
                        <a href="${c.cid ? 'https://pubchem.ncbi.nlm.nih.gov/compound/' + c.cid : 'https://pubchem.ncbi.nlm.nih.gov/#query=' + encodeURIComponent(c.pubchemQuery)}" target="_blank" rel="noopener noreferrer">PubChem${c.cid ? ' (CID ' + c.cid + ')' : ''} ↗</a>
                        <a href="https://www.ebi.ac.uk/chembl/g/#search_results/all/query=${encodeURIComponent(c.pubchemQuery)}" target="_blank" rel="noopener noreferrer">ChEMBL ↗</a>
                      </div>
                    </div>
                  </article>
                `
                )
                .join('')}
            </div>
          </div>

          <!-- Relevant Structural Biology Literature -->
          <div>
            <div class="dossier-subheading">
              <h3>Structural Biology &amp; Primary Literature</h3>
              <span>Co-crystal structure papers and active-site SAR studies</span>
            </div>
            <div class="lit-list">
              ${target.literature
                .map(
                  (lit) => `
                  <article class="lit-item">
                    <div class="lit-meta">
                      <span class="lit-journal">${escapeHtml(lit.journal)}</span>
                      <span>·</span>
                      <span>${lit.year}</span>
                      <span>·</span>
                      <span>${escapeHtml(lit.authors)}</span>
                    </div>
                    <h4 class="lit-title">${escapeHtml(lit.title)}</h4>
                    <p class="lit-takeaway">${escapeHtml(lit.takeaway)}</p>
                    <div class="lit-footer">
                      <a href="https://doi.org/${encodeURIComponent(lit.doi)}" target="_blank" rel="noopener noreferrer">DOI: ${escapeHtml(lit.doi)} ↗</a>
                      <a href="https://pubmed.ncbi.nlm.nih.gov/?term=${encodeURIComponent(lit.title)}" target="_blank" rel="noopener noreferrer">PubMed ↗</a>
                    </div>
                  </article>
                `
                )
                .join('')}
            </div>
          </div>
        </div>
      </section>
    `;
  }

  /* ========================================================================
     Cell Diagram Sync
     ======================================================================== */
  function refreshCellSVG() {
    const wrap = document.getElementById('cell-svg-wrap');
    if (!wrap || !state.subClassId) return;
    wrap.innerHTML = renderCellDiagramSVG(state.diseaseId, state.subClassId, state.moaId, state.hoveredMoaId);
    bindCellDiagramEvents();
  }

  function bindCellDiagramEvents() {
    const wrap = document.getElementById('cell-svg-wrap');
    if (!wrap) return;

    wrap.querySelectorAll('[data-moa-zone]').forEach((zone) => {
      const zoneId = zone.getAttribute('data-moa-zone');
      zone.addEventListener('click', () => {
        const hasTargets = TARGETS.some((t) => t.moaId === zoneId && t.entities.includes(state.entityId));
        if (hasTargets) selectMoa(zoneId);
      });
      zone.addEventListener('mouseenter', () => {
        const card = document.getElementById(`card-moa-${zoneId}`);
        if (card) card.classList.add('is-highlighted');
      });
      zone.addEventListener('mouseleave', () => {
        const card = document.getElementById(`card-moa-${zoneId}`);
        if (card) card.classList.remove('is-highlighted');
      });
    });

    document.querySelectorAll('[data-moa-hover]').forEach((card) => {
      const moaId = card.getAttribute('data-moa-hover');
      card.addEventListener('mouseenter', () => {
        if (state.hoveredMoaId !== moaId) {
          state.hoveredMoaId = moaId;
          refreshCellSVG();
        }
      });
      card.addEventListener('mouseleave', () => {
        if (state.hoveredMoaId !== null) {
          state.hoveredMoaId = null;
          refreshCellSVG();
        }
      });
    });
  }

  /* ========================================================================
     Structure Zoom Modal
     ======================================================================== */
  function openStructModal(id, name, chemClass) {
    if (!els.modal) return;
    els.modalTitle.textContent = name;
    els.modalSub.textContent = chemClass;
    els.modalBody.innerHTML = getStructureSVG(id);
    els.modal.classList.add('is-open');
  }

  function closeStructModal() {
    if (els.modal) els.modal.classList.remove('is-open');
  }

  /* ========================================================================
     State Transitions
     ======================================================================== */
  function selectDisease(id) {
    state.diseaseId = id;
    state.subClassId = null;
    state.entityId = null;
    state.moaId = null;
    state.targetId = null;
    state.activePdbId = null;
    renderAll();
    scrollToSection('stage-subclass');
  }

  function selectSubClass(id) {
    if (state.subClassId === id) return;
    state.subClassId = id;
    state.entityId = null;
    state.moaId = null;
    state.targetId = null;
    state.activePdbId = null;
    renderAll();
    scrollToSection('stage-entity');
  }

  function selectEntity(id) {
    if (state.entityId === id) return;
    state.entityId = id;
    state.moaId = null;
    state.targetId = null;
    state.activePdbId = null;
    renderAll();
    scrollToSection('stage-moa');
  }

  function selectMoa(id) {
    if (state.moaId === id) return;
    state.moaId = id;
    state.targetId = null;
    state.activePdbId = null;
    state.hoveredMoaId = null;
    renderAll();
    scrollToSection('stage-targets');
  }

  function selectTarget(id) {
    state.targetId = id;
    const tgt = TARGETS.find((t) => t.id === id);
    state.activePdbId = tgt && tgt.pdbs.length ? tgt.pdbs[0] : null;
    state.pdbStyle = 'cartoon-ligand';
    state.pdbLabels = false;
    state.pdbSpin = false;
    renderAll();
    scrollToSection('stage-dossier');
  }

  function resetFlow() {
    state.diseaseId = 'antibiotics';
    state.subClassId = null;
    state.entityId = null;
    state.moaId = null;
    state.targetId = null;
    state.activePdbId = null;
    state.hoveredMoaId = null;
    state.pdbLabels = false;
    renderAll();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    showToast('Flow reset to start');
  }

  /* ========================================================================
     Clipboard & Markdown Export
     ======================================================================== */
  async function copyText(text, msg) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(msg);
    } catch (_) {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      showToast(msg);
    }
  }

  function buildMarkdownBrief() {
    const d = getDisease();
    const s = getSubClass();
    const e = getEntity();
    const m = getMoa();
    const t = getTarget();
    if (!t) return '';

    const compoundsMd = t.compounds
      .map(
        (c) =>
          `- **${c.name}** (${c.chemClass} · ${c.stage}${c.npOriginLabel ? ` · ${c.npOriginLabel}` : ''}) — MW ${c.mw}, cLogP ${c.clogp}, TPSA ${c.psa}\n` +
          `  - Active-Site SAR: ${c.sar}\n` +
          `  - SMILES: \`${c.smiles}\``
      )
      .join('\n');
    const litMd = t.literature
      .map((l) => `- ${l.authors} (${l.year}). *${l.journal}*. "${l.title}" — https://doi.org/${l.doi}`)
      .join('\n');

    return `# Druggable Target Brief: ${t.name}

**Path:** ${d.name} → ${s.name} → ${e.name} (${e.clinicalCode}) → ${m.name} → ${t.name}
**Gene / Locus:** ${t.gene} (${t.ec})
**Validation:** ${t.validation}
**RCSB PDB Co-Crystals:** ${t.pdbs.map((p) => `[${p}](https://www.rcsb.org/structure/${p})`).join(', ')}

## Active-Site Binding & Mechanism
${t.mechanismDetail}

## Biology & Resistance (${e.name})
${t.entityNotes[e.id] || t.summary}

## Key Active-Site SAR & Design Considerations
${t.medchemChecklist.map((i) => `- ${i}`).join('\n')}

## Approved Drugs & Validated Scaffolds
${compoundsMd}

## Structural Biology Literature
${litMd}
`;
  }

  /* ========================================================================
     Event Delegation
     ======================================================================== */
  function bindEvents() {
    els.stagesContainer.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-action]');
      if (!btn || btn.disabled) return;
      const action = btn.getAttribute('data-action');
      const id = btn.getAttribute('data-id');

      switch (action) {
        case 'select-disease':
          selectDisease(id);
          break;
        case 'select-subclass':
          selectSubClass(id);
          break;
        case 'select-entity':
          selectEntity(id);
          break;
        case 'select-moa':
          selectMoa(id);
          break;
        case 'select-target':
          selectTarget(id);
          break;
        case 'select-pdb':
          state.activePdbId = id;
          document.querySelectorAll('.pdb-tab').forEach((el) => el.classList.toggle('is-active', el.getAttribute('data-id') === id));
          mountPdbViewer(id);
          break;
        case 'pdb-style':
          state.pdbStyle = id;
          document.querySelectorAll('[data-action="pdb-style"]').forEach((el) => el.classList.toggle('is-active', el.getAttribute('data-id') === id));
          applyPdbStyle(pdbViewerInstance, id);
          break;
        case 'pdb-labels':
          state.pdbLabels = !state.pdbLabels;
          btn.classList.toggle('is-active', state.pdbLabels);
          applyPocketLabels(pdbViewerInstance, state.pdbLabels);
          break;
        case 'pdb-zoom-ligand':
          zoomToActiveSite(pdbViewerInstance);
          break;
        case 'pdb-spin':
          state.pdbSpin = !state.pdbSpin;
          btn.classList.toggle('is-active', state.pdbSpin);
          if (pdbViewerInstance) pdbViewerInstance.spin(state.pdbSpin ? 'y' : false, 0.5);
          break;
        case 'pdb-reset':
          if (pdbViewerInstance) {
            pdbViewerInstance.zoomTo({}, 400);
            pdbViewerInstance.render();
          }
          break;
        case 'expand-struct':
          openStructModal(id, btn.getAttribute('data-name'), btn.getAttribute('data-class'));
          break;
        case 'copy-smiles':
          copyText(btn.getAttribute('data-smiles'), `Copied ${btn.getAttribute('data-name')} SMILES`);
          break;
        case 'copy-link':
          copyText(window.location.href, 'Copied shareable target URL');
          break;
        case 'copy-brief':
          copyText(buildMarkdownBrief(), 'Copied Markdown target brief');
          break;
      }
    });

    els.flowRail.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-jump]');
      if (btn && !btn.disabled) scrollToSection(btn.getAttribute('data-jump'));
    });

    if (els.btnReset) els.btnReset.addEventListener('click', resetFlow);
    if (els.btnTheme) els.btnTheme.addEventListener('click', toggleTheme);
    if (els.brandBtn) els.brandBtn.addEventListener('click', resetFlow);
    if (els.btnCloseModal) els.btnCloseModal.addEventListener('click', closeStructModal);
    if (els.modal) {
      els.modal.addEventListener('click', (e) => {
        if (e.target === els.modal) closeStructModal();
      });
    }
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeStructModal();
    });
    window.addEventListener('hashchange', () => {
      loadStateFromHash();
      renderAll(false);
    });
  }

  function renderAll(updateHash = true) {
    renderFlowRail();
    renderStages();
    if (updateHash) syncHashFromState();
  }

  initTheme();
  loadStateFromHash();
  bindEvents();
  renderAll(false);
})();
