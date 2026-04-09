/* =========================================================
   Tainted Grail Companion — Application Logic
   ========================================================= */
(function () {
  'use strict';

  const STORAGE_KEY = 'tg-companion-v1';

  /* ── State ─────────────────────────────────────────────── */
  let state = {
    checked: {},      // { [id]: true }
    itemNotes: {},    // { [id]: string }
    customItems: [],  // [{ id, section, category, name, url, note }]
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) state = Object.assign({ checked: {}, itemNotes: {}, customItems: [] }, JSON.parse(raw));
    } catch (_) {}
  }

  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (_) {}
  }

  /* ── Data helpers ──────────────────────────────────────── */
  function getAllItems() {
    return [...ITEMS, ...state.customItems];
  }

  function getSectionItems(sectionId) {
    return getAllItems().filter(i => i.section === sectionId);
  }

  function getProgress(items) {
    const total = items.length;
    const checked = items.filter(i => state.checked[i.id]).length;
    return { total, checked, pct: total ? Math.round((checked / total) * 100) : 0 };
  }

  function getOverallProgress() {
    const items = getAllItems().filter(i => i.section !== 'dashboard');
    return getProgress(items);
  }

  /* ── SVG Icons ─────────────────────────────────────────── */
  const SVGS = {
    dashboard: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="15" height="15"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>`,
    act:       `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="15" height="15"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`,
    dlc:       `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="15" height="15"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
    spells:    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="15" height="15"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>`,
    quest:     `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="12" height="12"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>`,
    location:  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="12" height="12"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>`,
    armor:     `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="12" height="12"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
    weapon:    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="12" height="12"><line x1="5" y1="19" x2="19" y2="5"/><path d="M19 5l-2 5m-5-2L7 19"/><circle cx="19" cy="5" r="2"/></svg>`,
    ring:      `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="12" height="12"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="4"/></svg>`,
    cape:      `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="12" height="12"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`,
    amulet:    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="12" height="12"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
    spell:     `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="12" height="12"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>`,
    skill:     `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="12" height="12"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>`,
    search:    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="14" height="14"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`,
  };

  function sectionIcon(sec) {
    if (sec.id === 'dashboard') return SVGS.dashboard;
    if (sec.id === 'spells') return SVGS.spells;
    if (sec.id.startsWith('act')) return SVGS.act;
    return SVGS.dlc;
  }

  function catIcon(cat) {
    return SVGS[cat] || '';
  }

  function esc(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /* ── Current view state ────────────────────────────────── */
  let currentSection = 'dashboard';
  let currentFilter  = 'all';
  let currentSearch  = '';

  /* ── Navigation ────────────────────────────────────────── */
  function renderNav() {
    const nav = document.getElementById('nav-menu');
    let html = '';
    let lastGroup = null;

    SECTIONS.forEach(sec => {
      if (sec.navGroup && sec.navGroup !== lastGroup) {
        lastGroup = sec.navGroup;
        html += `<div class="nav-group-label">${esc(sec.navGroup)}</div>`;
      }
      const items = sec.id !== 'dashboard' ? getSectionItems(sec.id) : getAllItems().filter(i => i.section !== 'dashboard');
      const prog = getProgress(items);
      const pill = sec.id !== 'dashboard'
        ? `<span class="nav-progress-pill">${prog.checked}/${prog.total}</span>`
        : `<span class="nav-progress-pill">${prog.pct}%</span>`;

      html += `
        <div class="nav-item${currentSection === sec.id ? ' active' : ''}" data-section="${esc(sec.id)}">
          <span class="nav-icon">${sectionIcon(sec)}</span>
          <span class="nav-label">
            ${esc(sec.label)}
            ${sec.sub ? `<span class="nav-sub">${esc(sec.sub)}</span>` : ''}
          </span>
          ${pill}
        </div>`;
    });

    nav.innerHTML = html;

    nav.querySelectorAll('.nav-item').forEach(el => {
      el.addEventListener('click', () => navigate(el.dataset.section));
    });
  }

  function navigate(sectionId) {
    currentSection = sectionId;
    currentFilter  = 'all';
    currentSearch  = '';
    window.location.hash = sectionId;
    renderView();
  }

  /* ── Dashboard ─────────────────────────────────────────── */
  function renderDashboard() {
    const overall = getOverallProgress();
    const nonDash = SECTIONS.filter(s => s.id !== 'dashboard');

    const cards = nonDash.map(sec => {
      const items = getSectionItems(sec.id);
      const prog = getProgress(items);
      return `
        <div class="section-card" data-nav="${esc(sec.id)}">
          <div class="card-header">
            <div class="card-icon">${sectionIcon(sec)}</div>
            <div class="card-titles">
              <div class="card-title">${esc(sec.label)}</div>
              ${sec.sub ? `<div class="card-sub">${esc(sec.sub)}</div>` : ''}
            </div>
          </div>
          <div class="card-prog-bar">
            <div class="card-prog-fill" style="width:${prog.pct}%"></div>
          </div>
          <div class="card-prog-text">
            <span>${prog.checked} / ${prog.total} items</span>
            <span class="card-prog-pct">${prog.pct}%</span>
          </div>
        </div>`;
    }).join('');

    document.getElementById('main-content').innerHTML = `
      <div class="dashboard">
        <div class="dashboard-hero">
          <h2>Tainted Grail Companion</h2>
          <p>Mage / Battlemage build tracker — Acts 1-3 &amp; all 4 DLCs</p>
          <div class="overall-progress">
            <div class="prog-bar">
              <div class="prog-bar-fill" style="width:${overall.pct}%"></div>
            </div>
            <span class="prog-label">${overall.checked} / ${overall.total} &nbsp;(${overall.pct}%)</span>
          </div>
        </div>
        <div class="dashboard-grid">${cards}</div>
      </div>`;

    document.querySelectorAll('.section-card').forEach(el => {
      el.addEventListener('click', () => navigate(el.dataset.nav));
    });
  }

  /* ── Section view ──────────────────────────────────────── */
  function renderSection(sectionId) {
    const sec = SECTIONS.find(s => s.id === sectionId);
    if (!sec) { navigate('dashboard'); return; }

    const allItems = getSectionItems(sectionId);
    const prog = getProgress(allItems);

    // Which categories exist in this section?
    const presentCats = [...new Set(allItems.map(i => i.category))];

    // Filter & search
    let visible = allItems;
    if (currentFilter !== 'all') visible = visible.filter(i => i.category === currentFilter);
    if (currentSearch) {
      const q = currentSearch.toLowerCase();
      visible = visible.filter(i =>
        i.name.toLowerCase().includes(q) ||
        (i.note || '').toLowerCase().includes(q)
      );
    }

    // Filter buttons
    const filterBtns = [
      `<button class="filter-btn${currentFilter === 'all' ? ' active' : ''}" data-cat="all">All <span style="color:var(--text-dim)">(${allItems.length})</span></button>`,
      ...presentCats.map(cat => {
        const count = allItems.filter(i => i.category === cat).length;
        const catDef = CATEGORIES[cat] || {};
        return `<button class="filter-btn${currentFilter === cat ? ' active' : ''}" data-cat="${cat}">
          <span class="filter-dot" style="background:${catDef.color || 'currentColor'}"></span>
          ${esc(catDef.label || cat)} <span style="color:var(--text-dim)">(${count})</span>
        </button>`;
      })
    ].join('');

    // Items HTML
    let itemsHtml;
    if (visible.length === 0) {
      itemsHtml = `<div class="no-items-msg">
        ${currentSearch || currentFilter !== 'all' ? 'No items match your filter.' : 'No items here yet — add your own with the button above.'}
      </div>`;
    } else {
      itemsHtml = visible.map(item => renderItem(item)).join('');
    }

    // Placeholder notice for empty DLCs
    const emptyNotice = (allItems.length === 0)
      ? `<div class="no-items-msg" style="margin-bottom:12px">
           Wiki data for this DLC is limited. Use the button below to add your own quests, locations and loot!
         </div>`
      : '';

    document.getElementById('main-content').innerHTML = `
      <div class="section-view">
        <div class="section-hero">
          <h2>${esc(sec.label)}${sec.sub ? ` — ${esc(sec.sub)}` : ''}</h2>
          ${sec.sub ? `<div class="section-subtitle">${esc(sec.sub)}</div>` : ''}
          <div class="section-prog-row">
            <div class="section-prog-bar">
              <div class="section-prog-fill" style="width:${prog.pct}%"></div>
            </div>
            <span class="section-prog-label">${prog.checked} / ${prog.total} &nbsp;(${prog.pct}%)</span>
          </div>
        </div>

        <div class="section-controls">
          <div class="search-wrap">
            <span class="search-icon">${SVGS.search}</span>
            <input class="search-box" id="search-input" type="search"
              placeholder="Search items..." value="${esc(currentSearch)}" autocomplete="off">
          </div>
          <button class="btn-section-add" id="section-add-btn">+ Add Custom Item</button>
        </div>

        <div class="filter-bar">${filterBtns}</div>

        ${emptyNotice}

        <div class="items-list" id="items-list">
          ${itemsHtml}
        </div>
      </div>`;

    attachSectionEvents(sectionId);
  }

  function renderItem(item) {
    const checked  = !!state.checked[item.id];
    const userNote = state.itemNotes[item.id] || '';
    const catDef   = CATEGORIES[item.category] || {};
    const hasNote  = userNote.trim().length > 0;
    const isCustom = !!item.isCustom;

    const nameHtml = item.url
      ? `<a href="${esc(item.url)}" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation()">${esc(item.name)}</a>`
      : esc(item.name);

    const hintHtml = item.note
      ? `<span class="item-hint" title="${esc(item.note)}">${esc(item.note)}</span>`
      : '';

    return `
      <div class="item-row${checked ? ' checked' : ''}" data-id="${esc(item.id)}">
        <div class="item-main">
          <input type="checkbox" class="item-check" data-id="${esc(item.id)}" ${checked ? 'checked' : ''}>
          <span class="cat-badge cat-${esc(item.category)}">
            ${catIcon(item.category)}
            ${esc(catDef.label || item.category)}
          </span>
          <span class="item-name">${nameHtml}</span>
          ${hintHtml}
          <div class="item-actions">
            <button class="btn-notes-toggle${hasNote ? ' has-note' : ''}" data-id="${esc(item.id)}"
              title="${hasNote ? 'View/edit notes' : 'Add notes'}">
              ${hasNote ? 'Notes' : '+ Note'}
            </button>
            ${isCustom ? `<button class="btn-delete" data-id="${esc(item.id)}" title="Delete custom item">✕</button>` : ''}
          </div>
        </div>
        <div class="item-notes-panel hidden" data-notes-id="${esc(item.id)}">
          <textarea class="item-notes-ta" data-id="${esc(item.id)}"
            placeholder="Add your personal notes, location tips, etc..."
            rows="3">${esc(userNote)}</textarea>
          ${item.note ? `<div class="item-note-hint">Hint: ${esc(item.note)}</div>` : ''}
        </div>
      </div>`;
  }

  /* ── Section event binding ─────────────────────────────── */
  function attachSectionEvents(sectionId) {
    const content = document.getElementById('main-content');

    // Filter buttons
    content.querySelectorAll('.filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        currentFilter = btn.dataset.cat;
        renderSection(sectionId);
      });
    });

    // Search
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
      searchInput.addEventListener('input', () => {
        currentSearch = searchInput.value;
        renderSection(sectionId);
        // Restore focus
        const si = document.getElementById('search-input');
        if (si) { si.focus(); si.setSelectionRange(si.value.length, si.value.length); }
      });
    }

    // Add item button
    const addBtn = document.getElementById('section-add-btn');
    if (addBtn) addBtn.addEventListener('click', () => openModal(sectionId));

    // Checkboxes
    content.querySelectorAll('.item-check').forEach(cb => {
      cb.addEventListener('change', () => {
        const id = cb.dataset.id;
        state.checked[id] = cb.checked;
        if (!cb.checked) delete state.checked[id];
        saveState();
        // Toggle row class without full re-render
        const row = cb.closest('.item-row');
        if (row) row.classList.toggle('checked', cb.checked);
        // Update nav progress pills
        renderNav();
      });
    });

    // Notes toggle
    content.querySelectorAll('.btn-notes-toggle').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        const id = btn.dataset.id;
        const panel = content.querySelector(`.item-notes-panel[data-notes-id="${id}"]`);
        if (panel) {
          panel.classList.toggle('hidden');
          if (!panel.classList.contains('hidden')) {
            panel.querySelector('textarea').focus();
          }
        }
      });
    });

    // Notes textarea auto-save
    content.querySelectorAll('.item-notes-ta').forEach(ta => {
      ta.addEventListener('input', () => {
        const id = ta.dataset.id;
        if (ta.value.trim()) {
          state.itemNotes[id] = ta.value;
        } else {
          delete state.itemNotes[id];
        }
        saveState();
        // Update toggle button style
        const toggleBtn = content.querySelector(`.btn-notes-toggle[data-id="${id}"]`);
        if (toggleBtn) {
          toggleBtn.classList.toggle('has-note', !!ta.value.trim());
          toggleBtn.textContent = ta.value.trim() ? 'Notes' : '+ Note';
        }
      });
    });

    // Delete custom items
    content.querySelectorAll('.btn-delete').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        const id = btn.dataset.id;
        state.customItems = state.customItems.filter(i => i.id !== id);
        delete state.checked[id];
        delete state.itemNotes[id];
        saveState();
        renderSection(sectionId);
        renderNav();
      });
    });

    // Click on item-main label area also checks the checkbox (not on links)
    content.querySelectorAll('.item-main').forEach(mainEl => {
      mainEl.addEventListener('click', e => {
        if (e.target.tagName === 'A' || e.target.tagName === 'BUTTON' ||
            e.target.tagName === 'INPUT' || e.target.closest('button')) return;
        const cb = mainEl.querySelector('.item-check');
        if (cb) {
          cb.checked = !cb.checked;
          cb.dispatchEvent(new Event('change'));
        }
      });
    });
  }

  /* ── Modal ─────────────────────────────────────────────── */
  let modalCurrentSection = null;

  function populateModalSelects() {
    const catSel = document.getElementById('m-category');
    catSel.innerHTML = Object.entries(CATEGORIES)
      .map(([k, v]) => `<option value="${k}">${v.label}</option>`)
      .join('');

    const secSel = document.getElementById('m-section');
    secSel.innerHTML = SECTIONS
      .filter(s => s.id !== 'dashboard')
      .map(s => `<option value="${s.id}">${s.label}${s.sub ? ' — ' + s.sub : ''}</option>`)
      .join('');
  }

  function openModal(sectionId) {
    modalCurrentSection = sectionId;
    document.getElementById('m-name').value  = '';
    document.getElementById('m-url').value   = '';
    document.getElementById('m-note').value  = '';
    document.getElementById('m-category').value = 'quest';

    const secSel = document.getElementById('m-section');
    if (sectionId && sectionId !== 'dashboard') secSel.value = sectionId;

    document.getElementById('modal-backdrop').classList.remove('hidden');
    document.getElementById('add-modal').classList.remove('hidden');
    document.getElementById('m-name').focus();
  }

  function closeModal() {
    document.getElementById('modal-backdrop').classList.add('hidden');
    document.getElementById('add-modal').classList.add('hidden');
  }

  function saveCustomItem() {
    const name = document.getElementById('m-name').value.trim();
    const cat  = document.getElementById('m-category').value;
    const sec  = document.getElementById('m-section').value;
    const url  = document.getElementById('m-url').value.trim();
    const note = document.getElementById('m-note').value.trim();

    if (!name) { document.getElementById('m-name').focus(); return; }

    const id = 'custom-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6);
    state.customItems.push({ id, section: sec, category: cat, name, url, note, isCustom: true });
    saveState();
    closeModal();
    // Navigate to the relevant section and re-render
    if (currentSection !== sec) {
      navigate(sec);
    } else {
      renderSection(currentSection);
      renderNav();
    }
  }

  /* ── Reset confirm modal ───────────────────────────────── */
  function openConfirm() {
    document.getElementById('modal-backdrop').classList.remove('hidden');
    document.getElementById('confirm-modal').classList.remove('hidden');
  }
  function closeConfirm() {
    document.getElementById('modal-backdrop').classList.add('hidden');
    document.getElementById('confirm-modal').classList.add('hidden');
  }
  function doReset() {
    state = { checked: {}, itemNotes: {}, customItems: [] };
    saveState();
    closeConfirm();
    renderView();
    renderNav();
  }

  /* ── Main render ───────────────────────────────────────── */
  function renderView() {
    if (currentSection === 'dashboard') {
      renderDashboard();
    } else {
      renderSection(currentSection);
    }
    renderNav();
  }

  /* ── Global event init ─────────────────────────────────── */
  function initEvents() {
    // Global Add button (sidebar)
    document.getElementById('add-btn').addEventListener('click', () => {
      openModal(currentSection !== 'dashboard' ? currentSection : null);
    });

    // Reset button
    document.getElementById('reset-btn').addEventListener('click', openConfirm);

    // Modal events
    document.getElementById('m-cancel').addEventListener('click', closeModal);
    document.getElementById('m-save').addEventListener('click', saveCustomItem);
    document.getElementById('m-name').addEventListener('keydown', e => {
      if (e.key === 'Enter') saveCustomItem();
    });

    // Confirm reset events
    document.getElementById('confirm-cancel').addEventListener('click', closeConfirm);
    document.getElementById('confirm-ok').addEventListener('click', doReset);

    // Backdrop click closes modals
    document.getElementById('modal-backdrop').addEventListener('click', () => {
      closeModal();
      closeConfirm();
    });

    // Hash navigation
    window.addEventListener('hashchange', () => {
      const hash = window.location.hash.slice(1);
      const valid = SECTIONS.find(s => s.id === hash);
      if (valid) {
        currentSection = hash;
        currentFilter  = 'all';
        currentSearch  = '';
        renderView();
      }
    });
  }

  /* ── Boot ──────────────────────────────────────────────── */
  function init() {
    loadState();
    populateModalSelects();

    // Honour URL hash on load
    const hash = window.location.hash.slice(1);
    const valid = SECTIONS.find(s => s.id === hash);
    if (valid) currentSection = hash;

    renderView();
    initEvents();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
