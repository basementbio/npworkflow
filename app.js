/* ==========================================================================
   PathwayRx NP — Natural Products Screening, Dereplication & Discovery Flow
   Includes Step 0 Sample Context, LC-HRMS m/z Finder, Screening Triage,
   Interactive 3Dmol.js PDB Viewer, RDKit 2D Scaffolds & Deep-Linking
   ========================================================================== */

(function () {
  'use strict';

  const {
    NP_WORKFLOW_CONTEXT,
    SCREENING_TRIAGE,
    DISEASES,
    SUBCLASSES,
    ENTITIES,
    MECHANISMS,
    TARGETS
  } = window.PathwayData;
  const { getStructureSVG, getPdbMeta, renderCellDiagramSVG } = window.PathwayStructures;

  const NA_ADDUCT_MASS = 22.989769;

  const state = {
    sampleStage: 'crude',      // 'crude' | 'fraction' | 'pure'
    sourceType: 'all',         // 'all' | 'bacteria' | 'fungi' | 'plants'
    finderQuery: '',
    finderTol: 2.0,
    crudeOnly: false,
    diseaseId: 'antibiotics',
    subClassId: null,
    entityId: null,
    moaId: null,
    targetId: null,
    hoveredMoaId: null,
    activePdbId: null,
    pdbStyle: 'cartoon-ligand',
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
    toastTimer = setTimeout(() => els.toast.classList.remove('is-visible'), 2500);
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
     Lookup Helpers & Pre-Built Scaffold Search Index
     ======================================================================== */
  const getDisease = () => DISEASES.find((d) => d.id === state.diseaseId);
  const getSubClass = () => SUBCLASSES.find((s) => s.id === state.subClassId);
  const getEntity = () => ENTITIES.find((e) => e.id === state.entityId);
  const getMoa = () => MECHANISMS.find((m) => m.id === state.moaId);
  const getTarget = () => TARGETS.find((t) => t.id === state.targetId);

  const SCAFFOLD_INDEX = (() => {
    const rows = [];
    for (const t of TARGETS) {
      const moa = MECHANISMS.find((m) => m.id === t.moaId);
      if (!moa) continue;
      const disease = DISEASES.find((d) => d.id === moa.diseaseId);
      const primaryEntityId = t.entities[0];
      const entity = ENTITIES.find((e) => e.id === primaryEntityId);
      if (!disease || !entity) continue;
      for (const c of t.compounds) {
        const mNa = typeof c.exactMass === 'number' ? +(c.exactMass + NA_ADDUCT_MASS).toFixed(4) : null;
        rows.push({
          compound: c,
          target: t,
          moa,
          entity,
          disease,
          subClassId: entity.subClassId,
          mNa,
          searchBlob: [
            c.name,
            c.chemClass,
            c.producer || '',
            c.npOriginLabel || '',
            c.formula || '',
            t.name,
            t.gene,
            moa.name,
            entity.name,
            disease.name
          ]
            .join(' ')
            .toLowerCase()
        });
      }
    }
    return rows;
  })();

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
     Quick LC-HRMS m/z & Crude-Amenability Search Engine
     ======================================================================== */
  function queryFinder() {
    const raw = (state.finderQuery || '').trim();
    const hasQuery = raw.length > 0;
    const isNumeric = hasQuery && /^\d+(\.\d+)?$/.test(raw);
    const numVal = isNumeric ? parseFloat(raw) : null;
    const tol = Number(state.finderTol) || 2.0;
    const textLower = raw.toLowerCase();

    if (!hasQuery && !state.crudeOnly && state.sourceType === 'all') {
      return { active: false, hits: [] };
    }
    // Only auto-expand results if user typed something OR turned on Crude-Only filter
    if (!hasQuery && !state.crudeOnly) {
      return { active: false, hits: [] };
    }

    const hits = [];
    for (const row of SCAFFOLD_INDEX) {
      if (state.crudeOnly && row.target.extractAmenability !== 'crude') continue;
      if (state.sourceType !== 'all') {
        const orig = row.compound.npOrigin;
        const prod = (row.compound.producer || '').toLowerCase();
        if (state.sourceType === 'bacteria' && orig !== 'bacteria' && !prod.includes('streptomyces') && !prod.includes('micromonospora') && !prod.includes('paenibacillus')) continue;
        if (state.sourceType === 'fungi' && orig !== 'fungus' && !prod.includes('fungus') && !prod.includes('aspergillus') && !prod.includes('acremonium') && !prod.includes('glarea') && !prod.includes('clitopilus') && !prod.includes('coleophoma')) continue;
        if (state.sourceType === 'plants' && orig !== 'plant' && !prod.includes('camptotheca') && !prod.includes('podophyllum') && !prod.includes('artemisia') && !prod.includes('tabebuia') && !prod.includes('handroanthus')) continue;
      }

      if (isNumeric) {
        const c = row.compound;
        const candidates = [
          { ion: c.ionLabel || '[M+H]+', val: c.mhPlus },
          { ion: 'Exact M', val: c.exactMass },
          { ion: '[M-H]-', val: c.mhMinus },
          { ion: '[M+Na]+', val: row.mNa }
        ].filter((x) => typeof x.val === 'number');
        let best = null;
        for (const cand of candidates) {
          const diff = Math.abs(cand.val - numVal);
          if (diff <= tol && (!best || diff < best.diff)) {
            best = { ion: cand.ion, val: cand.val, diff };
          }
        }
        if (best) {
          hits.push({ ...row, matchBadge: `${best.ion} ${best.val.toFixed(2)} (Δ${best.diff.toFixed(2)})`, sortScore: best.diff });
        }
      } else if (hasQuery) {
        if (row.searchBlob.includes(textLower)) {
          const nameHit = row.compound.name.toLowerCase().includes(textLower) ? 0 : 1;
          hits.push({ ...row, matchBadge: `${row.compound.ionLabel || '[M+H]+'} ${row.compound.mhPlus.toFixed(2)}`, sortScore: nameHit });
        }
      } else {
        hits.push({ ...row, matchBadge: `${row.compound.ionLabel || '[M+H]+'} ${row.compound.mhPlus.toFixed(2)}`, sortScore: 0 });
      }
    }

    hits.sort((a, b) => a.sortScore - b.sortScore || a.compound.name.localeCompare(b.compound.name));
    return { active: true, hits };
  }

  function renderFinderResultsHTML() {
    const { active, hits } = queryFinder();
    if (!active) return '';
    if (!hits.length) {
      return `<div class="finder-empty">No matching benchmark scaffolds found${state.finderQuery ? ` for "<strong>${escapeHtml(state.finderQuery)}</strong>"` : ''}. Try widening ±Da tolerance or clearing the source/crude filter.</div>`;
    }
    const shown = hits.slice(0, 18);
    return `
      <div style="font-size:12px; color:var(--ink-muted); font-family:var(--font-mono);">
        Showing ${shown.length}${hits.length > shown.length ? ` of ${hits.length}` : ''} matching scaffold${hits.length === 1 ? '' : 's'} — click any card to jump directly to its 3D PDB &amp; target dossier:
      </div>
      <div class="finder-results">
        ${shown
          .map(
            (h) => `
          <button type="button" class="finder-hit-card"
            data-action="jump-scaffold"
            data-disease="${escapeHtml(h.disease.id)}"
            data-subclass="${escapeHtml(h.subClassId)}"
            data-entity="${escapeHtml(h.entity.id)}"
            data-moa="${escapeHtml(h.moa.id)}"
            data-target="${escapeHtml(h.target.id)}"
            data-name="${escapeHtml(h.compound.name)}">
            <div class="finder-hit-head">
              <span class="finder-hit-name">${escapeHtml(h.compound.name)}</span>
              <span class="finder-hit-mass">${escapeHtml(h.matchBadge)}</span>
            </div>
            <div style="display:flex; flex-wrap:wrap; gap:5px;">
              <span class="tag np-${escapeHtml(h.compound.npOrigin || 'synth')}">${escapeHtml(h.compound.npOriginLabel || 'Benchmark')}</span>
              <span class="tag amenable-${escapeHtml(h.target.extractAmenability || 'fraction')}">${escapeHtml(h.target.extractAmenabilityLabel || 'Fraction')}</span>
              <span class="tag">${escapeHtml(h.compound.formula || '')}</span>
            </div>
            <div class="finder-hit-path">${escapeHtml(h.disease.name)} → ${escapeHtml(h.target.name.split('(')[0].trim())}</div>
          </button>
        `
          )
          .join('')}
      </div>
    `;
  }

  function refreshFinderResultsOnly() {
    const wrap = document.getElementById('finder-results-wrap');
    if (wrap) {
      wrap.innerHTML = renderFinderResultsHTML();
    }
    const clearBtn = document.getElementById('btn-clear-finder');
    if (clearBtn) {
      clearBtn.style.display = state.finderQuery || state.crudeOnly ? '' : 'none';
    }
  }

  /* ========================================================================
     Interactive 3Dmol.js PDB Protein Viewer
     ======================================================================== */
  function applyPdbStyle(viewer, styleMode) {
    if (!viewer) return;
    viewer.removeAllSurfaces();
    viewer.setStyle({}, {});

    const ligandSel = { hetflag: true, not: { resn: ['HOH', 'WAT', 'DOD', 'SO4', 'PO4', 'GOL', 'EDO', 'PEG', 'DMS', 'ACT', 'CL', 'NA', 'K'] } };
    const metalSel = { resn: ['ZN', 'MG', 'FE', 'HEM', 'CA', 'MN'] };

    if (styleMode === 'cartoon-ligand') {
      viewer.setStyle({ hetflag: false }, { cartoon: { color: 'spectrum', opacity: 0.92 } });
      viewer.setStyle(ligandSel, { stick: { radius: 0.24, colorscheme: 'greenCarbon' } });
      viewer.setStyle(metalSel, { sphere: { radius: 0.65, colorscheme: 'Jmol' } });
    } else if (styleMode === 'surface-pocket') {
      viewer.setStyle({ hetflag: false }, { cartoon: { color: '#94a3b8', opacity: 0.55 } });
      viewer.addSurface($3Dmol.SurfaceType.VDW, { opacity: 0.58, color: '#cbd5e1' }, { hetflag: false });
      viewer.setStyle(ligandSel, { stick: { radius: 0.28, colorscheme: 'cyanCarbon' } });
      viewer.setStyle(metalSel, { sphere: { radius: 0.7, colorscheme: 'Jmol' } });
    } else if (styleMode === 'binding-sticks') {
      viewer.setStyle({ hetflag: false }, { cartoon: { color: '#64748b', opacity: 0.4 } });
      viewer.setStyle({ byres: true, within: { distance: 5.0, sel: ligandSel }, hetflag: false }, { stick: { radius: 0.14, colorscheme: 'default' } });
      viewer.setStyle(ligandSel, { stick: { radius: 0.28, colorscheme: 'orangeCarbon' } });
      viewer.setStyle(metalSel, { sphere: { radius: 0.65, colorscheme: 'Jmol' } });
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

    const ligandSel = { hetflag: true, not: { resn: ['HOH', 'WAT', 'DOD', 'SO4', 'PO4', 'GOL', 'EDO', 'PEG', 'DMS', 'ACT', 'CL', 'NA', 'K'] } };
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

        const atoms = pdbViewerInstance.selectedAtoms(ligandSel);
        if (atoms && atoms.length > 3 && atoms.length < 220) {
          pdbViewerInstance.zoomTo(ligandSel, 600);
          pdbViewerInstance.zoom(0.55, 600);
        } else {
          pdbViewerInstance.zoomTo({}, 500);
        }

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
     Render Sticky Progress Rail
     ======================================================================== */
  function renderFlowRail() {
    const disease = getDisease();
    const sub = getSubClass();
    const entity = getEntity();
    const moa = getMoa();
    const target = getTarget();
    const stageObj = NP_WORKFLOW_CONTEXT.stages.find((x) => x.id === state.sampleStage);

    const step2Default = disease ? disease.step2Label : 'Classification';
    const step3Default = disease ? disease.step3Label : 'Organism / Panel';

    const steps = [
      { num: '0', label: 'Sample', val: stageObj ? stageObj.short : 'Crude', sectionId: 'stage-np-context', enabled: true },
      { num: '1', label: 'Domain', val: disease ? disease.name : null, sectionId: 'stage-disease', enabled: true },
      { num: '2', label: step2Default, val: sub ? sub.name : null, sectionId: 'stage-subclass', enabled: Boolean(disease) },
      { num: '3', label: step3Default, val: entity ? entity.name : null, italic: Boolean(entity && entity.isLatin), sectionId: 'stage-entity', enabled: Boolean(sub) },
      { num: '4', label: 'Triage', val: entity ? 'Screen' : null, sectionId: 'stage-triage', enabled: Boolean(entity) },
      { num: '5', label: 'Pathway', val: moa ? moa.name : null, sectionId: 'stage-moa', enabled: Boolean(entity) },
      { num: '6', label: 'Target', val: target ? target.name.split('(')[0].trim() : null, sectionId: 'stage-targets', enabled: Boolean(moa) },
      { num: '7', label: 'Dossier', val: target ? '3D + MS' : null, sectionId: 'stage-dossier', enabled: Boolean(target) }
    ];

    const activeIdx = !state.subClassId ? 2 : !state.entityId ? 3 : !state.moaId ? 5 : !state.targetId ? 6 : 7;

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
     Render Step 0: Natural Products Sample Context & LC-HRMS Quick Finder
     ======================================================================== */
  function renderStep0HTML() {
    const stageObj = NP_WORKFLOW_CONTEXT.stages.find((s) => s.id === state.sampleStage) || NP_WORKFLOW_CONTEXT.stages[0];
    const sourceObj = NP_WORKFLOW_CONTEXT.sources.find((s) => s.id === state.sourceType) || NP_WORKFLOW_CONTEXT.sources[0];

    return `
      <section id="stage-np-context" class="np-workbench" aria-labelledby="heading-np-context">
        <div class="np-workbench-top">
          <div>
            <div class="stage-eyebrow">Step 00 · Natural Products Bench Context &amp; LC-HRMS Finder</div>
            <h2 id="heading-np-context" class="stage-title">Configure Your Starting Material &amp; Source</h2>
            <p class="stage-desc">Toggle your material maturity and organism source to adapt assay cascades, cleanup rules, and dereplication alerts across the entire flow—or search directly by LC-HRMS <code>m/z</code>.</p>
          </div>
          <span class="stage-selection-tag">${escapeHtml(stageObj.label)} · ${escapeHtml(sourceObj.label)}</span>
        </div>

        <div class="np-controls-wrap">
          <div class="np-control-group">
            <span class="np-control-label">Sample Maturity Stage</span>
            <div class="segmented-group" role="group" aria-label="Sample Maturity Stage">
              ${NP_WORKFLOW_CONTEXT.stages
                .map(
                  (s) => `
                <button type="button" class="seg-btn ${state.sampleStage === s.id ? 'is-active' : ''}"
                  data-action="set-stage" data-id="${escapeHtml(s.id)}">${escapeHtml(s.label)}</button>
              `
                )
                .join('')}
            </div>
          </div>

          <div class="np-control-group">
            <span class="np-control-label">Biological Extract Source</span>
            <div class="segmented-group" role="group" aria-label="Biological Extract Source">
              ${NP_WORKFLOW_CONTEXT.sources
                .map(
                  (src) => `
                <button type="button" class="seg-btn ${state.sourceType === src.id ? 'is-active' : ''}"
                  data-action="set-source" data-id="${escapeHtml(src.id)}">${escapeHtml(src.label)}</button>
              `
                )
                .join('')}
            </div>
          </div>
        </div>

        <div class="np-guidance-grid">
          <div class="np-guidance-box">
            <strong>Prep &amp; Cleanup (${escapeHtml(sourceObj.label)} · ${escapeHtml(stageObj.short)})</strong>
            ${escapeHtml(sourceObj.prep[state.sampleStage])}
          </div>
          <div class="np-guidance-box">
            <strong>Recommended Screen Strategy</strong>
            ${escapeHtml(stageObj.strategy)}
          </div>
          <div class="np-guidance-box">
            <strong>Priority Dereplication Watchlist</strong>
            ${escapeHtml(sourceObj.nuisances)}
          </div>
        </div>

        <div class="finder-panel">
          <div class="finder-bar">
            <div class="finder-input-wrap">
              <input type="text" id="np-finder-input" class="finder-input"
                value="${escapeHtml(state.finderQuery)}"
                placeholder="Quick LC-HRMS dereplication or jump: enter m/z (e.g. 283.15, 875.5, 314.1) or keyword (Streptomyces, tubulin, macrolide)…"
                aria-label="Search by LC-HRMS m/z or scaffold keyword" />
            </div>
            <select id="np-finder-tol" class="finder-tol-select" aria-label="Mass tolerance in Daltons">
              <option value="0.5" ${state.finderTol === 0.5 ? 'selected' : ''}>± 0.5 Da</option>
              <option value="2" ${state.finderTol === 2 ? 'selected' : ''}>± 2.0 Da</option>
              <option value="10" ${state.finderTol === 10 ? 'selected' : ''}>± 10 Da</option>
            </select>
            <button type="button" class="finder-toggle-btn ${state.crudeOnly ? 'is-active' : ''}"
              data-action="toggle-crude-only">
              ${state.crudeOnly ? '✓ Crude-Extract Ready Only' : 'Filter: Crude-Extract Ready'}
            </button>
            <button type="button" id="btn-clear-finder" class="btn-ghost" data-action="clear-finder"
              style="${state.finderQuery || state.crudeOnly ? '' : 'display:none;'}">Clear</button>
          </div>
          <div id="finder-results-wrap">${renderFinderResultsHTML()}</div>
        </div>
      </section>
    `;
  }

  /* ========================================================================
     Render All Progressive Stages
     ======================================================================== */
  function renderStages() {
    const blocks = [];
    const disease = getDisease();

    /* --- STEP 0: NP WORKBENCH CONTEXT & LC-HRMS FINDER --- */
    blocks.push(renderStep0HTML());

    /* --- STEP 1: THERAPEUTIC / SCREENING DOMAIN --- */
    blocks.push(`
      <section id="stage-disease" class="stage-block" aria-labelledby="heading-disease">
        <div class="stage-header">
          <div>
            <div class="stage-eyebrow">Step 01 · Bioassay Screening Domain</div>
            <h2 id="heading-disease" class="stage-title">Select Natural-Product Screening Domain</h2>
            <p class="stage-desc">All 4 NP-validated domains are live—covering 40 targets, 79 RDKit-verified scaffolds with exact <code>[M+H]+</code> masses, and 79 interactive 3D PDB crystal structures.</p>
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
                  <span class="tag ${selected ? 'accent' : ''}">${disabled ? 'Roadmap' : 'Active Flow'}</span>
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

    /* --- STEP 2: BIOLOGICAL / SCREENING CLASSIFICATION --- */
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
                    <p class="card-body" style="margin-top:8px; font-size:12.5px;"><strong>NP Screening Note:</strong> ${escapeHtml(s.medchemRule)}</p>
                  </button>
                `;
              })
              .join('')}
          </div>
        </section>
      `);
    }

    /* --- STEP 3: PRIORITY PATHOGENS / SCREENING PANELS --- */
    if (state.subClassId) {
      const sub = getSubClass();
      const entities = ENTITIES.filter((e) => e.subClassId === state.subClassId);
      const selectedEntity = getEntity();
      blocks.push(`
        <section id="stage-entity" class="stage-block" aria-labelledby="heading-entity">
          <div class="stage-header">
            <div>
              <div class="stage-eyebrow">Step 03 · ${escapeHtml(disease.step3Eyebrow)}</div>
              <h2 id="heading-entity" class="stage-title">Select Target ${escapeHtml(disease.step3Label)} (${escapeHtml(sub.name)})</h2>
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

    /* --- STEP 4: BENCHTOP SCREENING CASCADE & DEREPLICATION TRIAGE --- */
    if (state.entityId) {
      const sub = getSubClass();
      const entity = getEntity();
      const triage = SCREENING_TRIAGE[state.entityId] || SCREENING_TRIAGE[state.subClassId];
      const stageObj = NP_WORKFLOW_CONTEXT.stages.find((x) => x.id === state.sampleStage) || NP_WORKFLOW_CONTEXT.stages[0];

      if (triage) {
        blocks.push(`
          <section id="stage-triage" class="stage-block" aria-labelledby="heading-triage">
            <div class="stage-header">
              <div>
                <div class="stage-eyebrow">Step 04 · Screening Cascade &amp; Dereplication Triage</div>
                <h2 id="heading-triage" class="stage-title">Benchtop Assay Plan for ${entity.isLatin ? `<em>${escapeHtml(entity.name)}</em>` : escapeHtml(entity.name)}</h2>
                <p class="stage-desc">Tailored to <strong>${escapeHtml(stageObj.label)}</strong> mode — validate your extract hit, filter PAINS/cytotoxins, and map your active fraction to a Step 05 cellular pathway before isolating.</p>
              </div>
              <span class="stage-selection-tag">${escapeHtml(stageObj.label)} Mode</span>
            </div>

            <div class="triage-grid">
              <div class="triage-card">
                <div class="triage-card-head">
                  <h3>1. Primary Assay (${escapeHtml(stageObj.label)})</h3>
                  <span class="tag accent">${escapeHtml(stageObj.short)}</span>
                </div>
                <p>${escapeHtml(triage.primaryAssay[state.sampleStage])}</p>
              </div>

              <div class="triage-card">
                <div class="triage-card-head">
                  <h3>2. Counter-Screen &amp; Selectivity Gate</h3>
                  <span class="tag tone-${sub.tone}">SI &amp; PAINS</span>
                </div>
                <ul class="triage-list">
                  ${triage.counterScreen.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
                </ul>
              </div>

              <div class="triage-card">
                <div class="triage-card-head">
                  <h3>3. MoA Deconvolution Bridge</h3>
                  <span class="tag amenable-crude">Pathway ID</span>
                </div>
                <ul class="triage-list">
                  ${triage.moaBridge.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
                </ul>
              </div>

              <div class="triage-card is-warn">
                <div class="triage-card-head">
                  <h3>4. Frequent-Hitter &amp; Dereplication Watchlist</h3>
                  <span class="tag high">Check LC-MS Early</span>
                </div>
                <ul class="triage-list">
                  ${triage.dereplication.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
                </ul>
              </div>
            </div>
          </section>
        `);
      }

      /* --- STEP 5: MECHANISM OF ACTION + INTERACTIVE CELL MAP --- */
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
              <div class="stage-eyebrow">Step 05 · Mechanism of Action &amp; Pathway Map</div>
              <h2 id="heading-moa" class="stage-title">Choose Cellular Pathway &amp; Compartment</h2>
              <p class="stage-desc">Click a compartment on the interactive schematic or select a pathway box below to inspect validated molecular targets.</p>
            </div>
            ${moa ? `<span class="stage-selection-tag">${escapeHtml(moa.name)}</span>` : ''}
          </div>

          <div class="context-banner">
            <div>
              <strong>${entity.isLatin ? `<em style="font-family:var(--font-serif); font-size:15px;">${escapeHtml(entity.name)}</em>` : escapeHtml(entity.name)} Discovery Focus:</strong>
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

    /* --- STEP 6: PARTICULAR ENZYME / MOLECULAR TARGETS --- */
    if (state.moaId) {
      const moa = getMoa();
      const entity = getEntity();
      let matchingTargets = TARGETS.filter((t) => t.moaId === state.moaId && t.entities.includes(state.entityId));
      const hiddenCount = state.crudeOnly ? matchingTargets.filter((t) => t.extractAmenability !== 'crude').length : 0;
      if (state.crudeOnly && matchingTargets.some((t) => t.extractAmenability === 'crude')) {
        matchingTargets = matchingTargets.filter((t) => t.extractAmenability === 'crude');
      }
      const selectedTarget = getTarget();

      blocks.push(`
        <section id="stage-targets" class="stage-block" aria-labelledby="heading-targets">
          <div class="stage-header">
            <div>
              <div class="stage-eyebrow">Step 06 · Molecular Enzyme &amp; Protein Targets</div>
              <h2 id="heading-targets" class="stage-title">Narrow to a Specific Target in ${escapeHtml(moa.name)}</h2>
              <p class="stage-desc">Each target is tagged with its crude-extract amenability. Select a target to open its 3D PDB crystal structure, MoA diagnostic, and exact-mass NP reference scaffolds.${hiddenCount ? ` (${hiddenCount} fraction-level target${hiddenCount === 1 ? '' : 's'} hidden by Crude-Only filter.)` : ''}</p>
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
                      <span class="tag amenable-${escapeHtml(t.extractAmenability || 'fraction')}">${escapeHtml(t.extractAmenabilityLabel || 'Fraction Recommended')}</span>
                    </div>
                    <h3 class="card-title">${escapeHtml(t.name)}</h3>
                    <p class="card-body">${escapeHtml(note || t.summary)}</p>
                    <div class="target-footer">
                      <span>${t.pdbs.length} PDB 3D · ${t.compounds.length} scaffolds · ${t.literature.length} papers</span>
                      <span>${selected ? 'Viewing Dossier ↓' : 'Open 3D & Dossier →'}</span>
                    </div>
                  </button>
                `;
              })
              .join('')}
          </div>
        </section>
      `);
    }

    /* --- STEP 7: TARGET INTELLIGENCE DOSSIER (3D PDB + NP ASSAY + RDKIT 2D + MASS) --- */
    if (state.targetId) {
      blocks.push(renderDossierHTML());
    }

    els.stagesContainer.innerHTML = blocks.join('');
    bindCellDiagramEvents();
    bindFinderInputs();

    if (state.targetId) {
      const target = getTarget();
      const pdbToLoad = state.activePdbId && target.pdbs.includes(state.activePdbId) ? state.activePdbId : target.pdbs[0];
      state.activePdbId = pdbToLoad;
      mountPdbViewer(pdbToLoad);
    }
  }

  /* ========================================================================
     Render Step 7: NP-Enhanced Target Intelligence Dossier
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
              <div class="spec-label">Extract Amenability</div>
              <div class="spec-value"><span class="tag amenable-${escapeHtml(target.extractAmenability || 'fraction')}">${escapeHtml(target.extractAmenabilityLabel || 'Fraction Recommended')}</span></div>
            </div>
            <div class="spec-box">
              <div class="spec-label">Validation Stage</div>
              <div class="spec-value"><span class="tag ${target.validationClass}">${escapeHtml(target.validation)}</span></div>
            </div>
            <div class="spec-box">
              <div class="spec-label">RCSB PDB Entries</div>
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

          <!-- Natural Products Screening, MoA Diagnostic & Rediscovery Strip -->
          <div class="np-assay-strip">
            <div class="np-assay-card">
              <h4>Benchtop NP Screening Assay</h4>
              <p>${escapeHtml(target.npBenchAssay || '')}</p>
            </div>
            <div class="np-assay-card">
              <h4>MoA Confirmation / Rescue Diagnostic</h4>
              <p>${escapeHtml(target.moaDiagnostic || '')}</p>
            </div>
            <div class="np-assay-card">
              <h4>Known NP Rediscovery Alert</h4>
              <p>${escapeHtml(target.rediscoveryAlert || '')}</p>
            </div>
          </div>

          <!-- Interactive 3D PDB Protein Crystal Structure Viewer -->
          <div>
            <div class="dossier-subheading">
              <h3>Interactive 3D PDB Protein Structure</h3>
              <span>Live RCSB coordinates rendered with 3Dmol.js · Drag to rotate · Scroll to zoom</span>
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
                  <button type="button" class="pdb-ctrl ${state.pdbSpin ? 'is-active' : ''}" data-action="pdb-spin">Spin</button>
                  <button type="button" class="pdb-ctrl" data-action="pdb-reset">Reset View</button>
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

          <!-- Context Biology & Optimization Checklist -->
          <div class="strategy-grid">
            <div class="strategy-card">
              <h4>
                <span>Biology &amp; Resistance in</span>
                ${entity.isLatin ? `<em style="font-family:var(--font-serif); font-size:15px;">${escapeHtml(entity.name)}</em>` : `<span>${escapeHtml(entity.name)}</span>`}
              </h4>
              <p>${escapeHtml(entitySpecific)}</p>
              <p style="margin-top:10px;"><strong>Binding / Catalytic Mechanism:</strong> ${escapeHtml(target.mechanismDetail)}</p>
            </div>
            <div class="strategy-card">
              <h4>Hit-to-Lead &amp; MedChem Design Checklist</h4>
              <ul>
                ${target.medchemChecklist.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
              </ul>
            </div>
          </div>

          <!-- Chemically True RDKit 2D Reference Scaffolds with NP Origin & Exact Mass -->
          <div>
            <div class="dossier-subheading">
              <h3>Validated Reference Scaffolds (RDKit 2D + LC-HRMS Exact Mass)</h3>
              <span>Compare your isolated bioactives against approved NP &amp; synthetic benchmarks</span>
            </div>
            <div class="compound-grid">
              ${target.compounds
                .map((c) => {
                  const isMicrobial = c.npOrigin === 'bacteria' || c.npOrigin === 'fungus';
                  const isNP = c.npOrigin !== 'synth';
                  const ionLbl = c.ionLabel || '[M+H]+';
                  const exactStr = typeof c.exactMass === 'number' ? c.exactMass.toFixed(4) : '—';
                  const mhStr = typeof c.mhPlus === 'number' ? c.mhPlus.toFixed(4) : '—';
                  return `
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

                      <div class="compound-origin-row">
                        <span class="tag np-${escapeHtml(c.npOrigin || 'synth')}">${escapeHtml(c.npOriginLabel || 'Benchmark')}</span>
                        ${c.producer ? `<span class="compound-producer">${escapeHtml(c.producer)}</span>` : ''}
                      </div>

                      <p class="compound-sar">${escapeHtml(c.sar)}</p>

                      <!-- LC-HRMS Exact Mass & Formula Strip -->
                      <div class="chem-props-mass">
                        <div><span class="chem-prop-label">Formula</span><span class="chem-prop-val">${escapeHtml(c.formula || '—')}</span></div>
                        <div><span class="chem-prop-label">Exact Mass</span><span class="chem-prop-val">${escapeHtml(exactStr)}</span></div>
                        <div><span class="chem-prop-label">${escapeHtml(ionLbl)}</span><span class="chem-prop-val">${escapeHtml(mhStr)}</span></div>
                      </div>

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
                        <a href="${c.cid ? 'https://pubchem.ncbi.nlm.nih.gov/compound/' + c.cid : 'https://pubchem.ncbi.nlm.nih.gov/#query=' + encodeURIComponent(c.pubchemQuery)}" target="_blank" rel="noopener noreferrer">PubChem${c.cid ? ' (' + c.cid + ')' : ''} ↗</a>
                        <a href="https://www.ebi.ac.uk/chembl/g/#search_results/all/query=${encodeURIComponent(c.pubchemQuery)}" target="_blank" rel="noopener noreferrer">ChEMBL ↗</a>
                        ${isMicrobial ? `<a href="https://www.npatlas.org/explore/compounds#query=${encodeURIComponent(c.pubchemQuery)}" target="_blank" rel="noopener noreferrer">NPAtlas ↗</a>` : ''}
                        ${isNP ? `<a href="https://lotus.naturalproducts.net/search/simple/${encodeURIComponent(c.pubchemQuery)}" target="_blank" rel="noopener noreferrer">LOTUS ↗</a>` : ''}
                      </div>
                    </div>
                  </article>
                `;
                })
                .join('')}
            </div>
          </div>

          <!-- Relevant Literature -->
          <div>
            <div class="dossier-subheading">
              <h3>Relevant Literature &amp; Structural Biology</h3>
              <span>Curated primary papers and natural-product target studies</span>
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
     Cell Diagram & Finder Input Bindings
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

  function bindFinderInputs() {
    const inp = document.getElementById('np-finder-input');
    const tol = document.getElementById('np-finder-tol');
    if (inp) {
      inp.addEventListener('input', (e) => {
        state.finderQuery = e.target.value;
        refreshFinderResultsOnly();
      });
    }
    if (tol) {
      tol.addEventListener('change', (e) => {
        state.finderTol = parseFloat(e.target.value) || 2.0;
        refreshFinderResultsOnly();
      });
    }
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
    scrollToSection('stage-triage');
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
    state.pdbSpin = false;
    renderAll();
    scrollToSection('stage-dossier');
  }

  function jumpToScaffold(btn) {
    state.diseaseId = btn.getAttribute('data-disease');
    state.subClassId = btn.getAttribute('data-subclass');
    state.entityId = btn.getAttribute('data-entity');
    state.moaId = btn.getAttribute('data-moa');
    state.targetId = btn.getAttribute('data-target');
    const tgt = TARGETS.find((t) => t.id === state.targetId);
    state.activePdbId = tgt && tgt.pdbs.length ? tgt.pdbs[0] : null;
    state.pdbStyle = 'cartoon-ligand';
    state.pdbSpin = false;
    renderAll();
    scrollToSection('stage-dossier');
    showToast(`Jumped to ${btn.getAttribute('data-name')} target dossier`);
  }

  function resetFlow() {
    state.sampleStage = 'crude';
    state.sourceType = 'all';
    state.finderQuery = '';
    state.crudeOnly = false;
    state.diseaseId = 'antibiotics';
    state.subClassId = null;
    state.entityId = null;
    state.moaId = null;
    state.targetId = null;
    state.activePdbId = null;
    state.hoveredMoaId = null;
    renderAll();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    showToast('Flow reset to start');
  }

  /* ========================================================================
     Clipboard & NP-Enriched Markdown Brief Export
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
    const stageObj = NP_WORKFLOW_CONTEXT.stages.find((x) => x.id === state.sampleStage);
    const sourceObj = NP_WORKFLOW_CONTEXT.sources.find((x) => x.id === state.sourceType);

    const compoundsMd = t.compounds
      .map(
        (c) =>
          `- **${c.name}** (${c.chemClass} · ${c.npOriginLabel || 'Benchmark'}${c.producer ? ` — *${c.producer}*` : ''}) · ${c.stage}\n` +
          `  - Formula: \`${c.formula || 'N/A'}\` | Exact Mass: \`${c.exactMass}\` | ${c.ionLabel || '[M+H]+'}: \`${c.mhPlus}\` | MW ${c.mw}, cLogP ${c.clogp}, TPSA ${c.psa}\n` +
          `  - SAR: ${c.sar}\n` +
          `  - SMILES: \`${c.smiles}\``
      )
      .join('\n');
    const litMd = t.literature
      .map((l) => `- ${l.authors} (${l.year}). *${l.journal}*. "${l.title}" — https://doi.org/${l.doi}`)
      .join('\n');

    return `# Natural Products Target Brief: ${t.name}

**Sample Context:** ${stageObj ? stageObj.label : state.sampleStage} · Source: ${sourceObj ? sourceObj.label : state.sourceType}
**Discovery Path:** ${d.name} → ${s.name} → ${e.name} (${e.clinicalCode}) → ${m.name} → ${t.name}
**Gene / Locus:** ${t.gene} (${t.ec})
**Extract Amenability:** ${t.extractAmenabilityLabel || 'N/A'} | **Validation:** ${t.validation}
**RCSB PDB Structures:** ${t.pdbs.map((p) => `[${p}](https://www.rcsb.org/structure/${p})`).join(', ')}

## Natural Products Screening & Deconvolution
- **Benchtop Assay:** ${t.npBenchAssay || ''}
- **MoA Diagnostic / Rescue:** ${t.moaDiagnostic || ''}
- **Known NP Rediscovery Alert:** ${t.rediscoveryAlert || ''}

## Context (${e.name})
${t.entityNotes[e.id] || t.summary}

## Hit-to-Lead & MedChem Checklist
${t.medchemChecklist.map((i) => `- ${i}`).join('\n')}

## Validated Reference Scaffolds (LC-HRMS Exact Mass & SMILES)
${compoundsMd}

## Key Literature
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
        case 'set-stage':
          state.sampleStage = id;
          renderAll(false);
          break;
        case 'set-source':
          state.sourceType = id;
          renderAll(false);
          break;
        case 'toggle-crude-only':
          state.crudeOnly = !state.crudeOnly;
          renderAll(false);
          break;
        case 'clear-finder':
          state.finderQuery = '';
          state.crudeOnly = false;
          renderAll(false);
          break;
        case 'jump-scaffold':
          jumpToScaffold(btn);
          break;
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
          copyText(window.location.href, 'Copied shareable discovery URL');
          break;
        case 'copy-brief':
          copyText(buildMarkdownBrief(), 'Copied NP Markdown target brief');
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
