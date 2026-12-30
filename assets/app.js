/* seo-maxxing site script.
 *
 * The checklist itself is NOT in this file. The page downloads CHECKLIST.md
 * and builds itself from it, so editing CHECKLIST.md updates the website.
 * Keep each check on one line in this form:
 *
 *   - [ ] **C1** (P1) 🔑 What must be true. *Check: how to check it.*
 *
 * `## 1. Name` starts a numbered section, `### Name` a sub-group, and a
 * `## Name` without a number (like "Skip these") becomes a card at the end.
 */
(() => {
  'use strict';

  // ---- Settings: change these if the repo moves ----
  const CONFIG = {
    source: 'CHECKLIST.md',
    repo: 'https://github.com/lpfader/seo-maxxing',
    branch: 'main',
  };

  const STORE_KEY = 'seo-maxxing:audit:v1';
  const THEME_KEY = 'seo-maxxing:theme';
  const STATUS = {
    pass: { label: 'Pass', word: '' },
    fail: { label: 'Fail', word: 'FAIL' },
    na: { label: 'N/A', word: 'N/A' },
    needs: { label: 'Needs you', word: 'NEEDS YOU' },
  };
  const WORD_TO_STATUS = { 'FAIL': 'fail', 'N/A': 'na', 'NEEDS YOU': 'needs' };

  // ---- Small helpers ----

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* private mode: still works, just not saved */ } },
    del(k) { try { localStorage.removeItem(k); } catch (e) { /* ignore */ } },
  };

  function h(tag, props, ...children) {
    const node = document.createElement(tag);
    for (const [k, v] of Object.entries(props || {})) {
      if (v == null || v === false) continue;
      if (k === 'class') node.className = v;
      else if (k === 'html') node.innerHTML = v;
      else if (k === 'dataset') Object.assign(node.dataset, v);
      else if (k.startsWith('on')) node.addEventListener(k.slice(2), v);
      else node.setAttribute(k, v === true ? '' : v);
    }
    for (const c of children.flat()) {
      if (c == null || c === false) continue;
      node.append(c instanceof Node ? c : document.createTextNode(String(c)));
    }
    return node;
  }

  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  // Same rule GitHub uses for heading anchors, so links like CHECKLIST.md#2-crawling-and-indexing work here too.
  const slug = (s) => s.toLowerCase().replace(/[^\p{L}\p{N}\s-]/gu, '').trim().replace(/\s/g, '-');

  // Inline Markdown: `code`, **bold**, *italic*, [links](url). Everything else is escaped.
  function inline(src) {
    const codes = [];
    let s = src.replace(/`([^`]+)`/g, (m, c) => { codes.push(c); return `\u0000${codes.length - 1}\u0000`; });
    s = esc(s);
    s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (m, text, url) => link(text, url));
    s = s.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
    s = s.replace(/\*(.+?)\*/g, '<em>$1</em>');
    s = s.replace(/\u0000(\d+)\u0000/g, (m, i) => `<code>${esc(codes[+i])}</code>`);
    return s;
  }

  function link(text, rawUrl) {
    const url = rawUrl.replace(/&amp;/g, '&');
    let href;
    if (/^https?:\/\//i.test(url) || url.startsWith('#')) href = url;
    else if (/^CHECKLIST\.md#[\w-]+$/.test(url)) href = url.slice('CHECKLIST.md'.length);
    else if (/^[\w./-]+(#[\w-]+)?$/.test(url)) href = `${CONFIG.repo}/blob/${CONFIG.branch}/${url}`;
    else return text;
    const external = /^https?:/i.test(href);
    return `<a href="${esc(href)}"${external ? ' target="_blank" rel="noopener"' : ''}>${text}</a>`;
  }

  const plain = (md) => md.replace(/`([^`]+)`/g, '$1').replace(/\*+/g, '').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');

  // ---- Parse CHECKLIST.md ----

  const ITEM_RE = /^- \[[ xX]\] \*\*([A-Z]+\d+)\*\*\s*(?:\((P[1-3])\))?\s*(.*)$/;
  const FIELD_RE = /^\*\*(.+?):\*\*\s*(.*)$/;

  function parse(md) {
    const lines = md.replace(/\r/g, '').split('\n');
    const doc = { title: '', fields: [], sections: [], items: [], lines };
    let sec = null;
    let group = null;

    lines.forEach((line, i) => {
      let m;
      if ((m = line.match(/^# (.+)/))) { doc.title = m[1].trim(); return; }
      if ((m = line.match(/^## (?:(\d+)\.\s+)?(.+)/))) {
        sec = { num: m[1] || null, title: m[2].trim(), id: slug(line.slice(3)), intro: [], groups: [], list: [] };
        group = { title: null, id: null, items: [] };
        sec.groups.push(group);
        doc.sections.push(sec);
        return;
      }
      if (!sec) {
        if ((m = line.match(FIELD_RE))) doc.fields.push({ label: m[1].trim(), value: m[2].trim(), line: i });
        return;
      }
      if ((m = line.match(/^### (.+)/))) {
        group = { title: m[1].trim(), id: slug(m[1]), items: [] };
        sec.groups.push(group);
        return;
      }
      if ((m = line.match(ITEM_RE))) {
        let rest = m[3];
        const key = rest.includes('🔑');
        rest = rest.replace(/🔑\s*/g, '').trim();
        let hint = '';
        const hm = rest.match(/^(.*?)\s*\*([^*]+)\*\s*$/);
        if (hm && hm[1]) { rest = hm[1]; hint = hm[2]; }
        const item = { id: m[1], priority: m[2] || '', key, text: rest, hint, line: i, section: sec, group };
        group.items.push(item);
        doc.items.push(item);
        return;
      }
      if ((m = line.match(/^- (.+)/))) { sec.list.push(m[1]); return; }
      if (line.trim() && sec.groups.length === 1 && !group.items.length) sec.intro.push(line.trim());
    });

    doc.sections.forEach((s) => { s.groups = s.groups.filter((g) => g.items.length); });
    return doc;
  }

  // ---- State (saved in this browser only) ----

  let doc = null;
  let state = loadState();
  const filters = { priority: 'all', keyOnly: false, hideDone: false, q: '' };

  function loadState() {
    try {
      const s = JSON.parse(store.get(STORE_KEY) || 'null');
      if (s && typeof s === 'object') return { fields: s.fields || {}, items: s.items || {} };
    } catch (e) { /* corrupt: start fresh */ }
    return { fields: {}, items: {} };
  }
  function saveState() { store.set(STORE_KEY, JSON.stringify(state)); }

  const getItem = (id) => state.items[id] || { status: '', note: '' };
  function setItem(id, patch) {
    const next = { ...getItem(id), ...patch };
    if (!next.status && !next.note) delete state.items[id];
    else state.items[id] = next;
    saveState();
    updateItem(id);
    updateProgress();
  }

  // ---- Render ----

  function render() {
    renderHeroStats();
    renderFields();
    renderSections();
    renderExtras();
    doc.items.forEach((it) => updateItem(it.id));
    updateProgress();
    applyFilters();
    setupScrollSpy();
    if (location.hash) {
      const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
      if (target) target.scrollIntoView();
    }
  }

  function renderHeroStats() {
    const p1 = doc.items.filter((i) => i.priority === 'P1').length;
    const keys = doc.items.filter((i) => i.key).length;
    const numbered = doc.sections.filter((s) => s.num).length;
    const sources = doc.sections.find((s) => /^sources$/i.test(s.title));
    const checked = sources && sources.intro.join(' ').match(/Checked ([A-Z][a-z]+ \d{4})/);
    const stats = [
      ['Checks', doc.items.length],
      ['P1 checks to do first', p1],
      ['Sections', numbered],
      checked ? ['Checked against Google', checked[1]] : ['Need access 🔑', keys],
    ];
    $('#hero-stats').replaceChildren(...stats.map(([k, v]) => h('div', null, h('dt', null, k), h('dd', { class: typeof v === 'string' ? 'text' : null }, v))));
  }

  function renderFields() {
    const form = $('#audit-fields');
    form.replaceChildren(...doc.fields.map((f, i) => {
      const id = `field-${i}`;
      const isDate = /^date$/i.test(f.label);
      const isSite = /^site$/i.test(f.label);
      const input = h('input', {
        id, type: isDate ? 'date' : isSite ? 'url' : 'text',
        placeholder: isSite ? 'https://example.com' : '',
        value: state.fields[f.label] ?? f.value ?? '',
        oninput: (e) => { state.fields[f.label] = e.target.value; saveState(); },
      });
      if (isDate && !input.value) {
        // Prefill today's date, without saving it until the user edits.
        const d = new Date();
        input.value = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
        state.fields[f.label] = input.value;
      }
      return h('div', { class: 'field' }, h('label', { for: id }, f.label), input);
    }));
  }

  function renderSections() {
    const wrap = $('#sections');
    const toc = h('ol');
    const nodes = [];

    doc.sections.filter((s) => s.num).forEach((sec) => {
      const total = sec.groups.reduce((n, g) => n + g.items.length, 0);
      const section = h('section', { class: 'cl-section', id: sec.id, 'aria-labelledby': `${sec.id}-title`, dataset: { section: sec.id } },
        h('header', { class: 'cl-head' },
          h('span', { class: 'cl-num', 'aria-hidden': 'true' }, sec.num.padStart(2, '0')),
          h('h3', { id: `${sec.id}-title` }, sec.title),
          h('span', { class: 'cl-count', 'data-count': sec.id }, `0/${total}`)),
        sec.intro.map((p) => h('p', { class: 'cl-intro', html: inline(p) })),
        sec.groups.map(renderGroup));
      nodes.push(section);

      toc.append(h('li', null, h('a', { href: `#${sec.id}`, 'data-toc': sec.id },
        h('span', { class: 'toc-row' }, h('span', null, sec.title), h('span', { class: 'toc-count', 'data-toc-count': sec.id }, `0/${total}`)),
        h('span', { class: 'toc-bar' }, h('span', { 'data-toc-bar': sec.id })))));
    });

    nodes.push(h('div', { class: 'empty-state', id: 'empty-state', hidden: true },
      'No checks match these filters. ',
      h('button', { class: 'btn btn-small', type: 'button', onclick: resetFilters }, 'Show all checks')));

    wrap.replaceChildren(...nodes);
    $('#toc').replaceChildren(toc);
  }

  function renderGroup(group) {
    const children = [];
    if (group.title) {
      const naBtn = h('button', { class: 'btn btn-small btn-ghost', type: 'button', 'data-na-group': group.id, onclick: () => toggleGroupNA(group) }, 'Doesn’t apply');
      children.push(h('div', { class: 'group-head' }, h('h4', { id: group.id }, group.title), naBtn));
    }
    children.push(h('ul', { class: 'items' }, group.items.map(renderItem)));
    return h('div', { class: 'group', 'data-group': group.id || '' }, children);
  }

  function renderItem(it) {
    const panelId = `panel-${it.id}`;
    const checkbox = h('input', {
      type: 'checkbox', class: 'check', 'aria-label': `${it.id} passes`,
      onchange: (e) => setItem(it.id, { status: e.target.checked ? 'pass' : '' }),
    });

    const choices = h('fieldset', { class: 'status-choices' },
      h('legend', null, `Result for ${it.id}`),
      [...Object.entries(STATUS), ['', { label: 'Not checked' }]].map(([value, s]) =>
        h('label', null,
          h('input', { type: 'radio', name: `status-${it.id}`, value, onchange: () => setItem(it.id, { status: value }) }),
          h('span', { 'data-s': value }, s.label))));

    const note = h('textarea', {
      'aria-label': `Notes for ${it.id}`,
      placeholder: 'Evidence: URLs tested and what you saw',
      oninput: (e) => setItem(it.id, { note: e.target.value }),
    });

    const panel = h('div', { class: 'item-panel', id: panelId, hidden: true }, choices, note);

    const toggle = h('button', {
      class: 'status-btn', type: 'button', 'aria-expanded': 'false', 'aria-controls': panelId,
      onclick: () => {
        const open = panel.hidden;
        panel.hidden = !open;
        toggle.setAttribute('aria-expanded', String(open));
        updateItem(it.id);
        if (open) note.focus({ preventScroll: true });
      },
      html: '<span class="status-label">Add result</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
    });

    return h('li', { class: 'item', id: it.id.toLowerCase(), dataset: { id: it.id, priority: it.priority } },
      checkbox,
      h('div', { class: 'item-body' },
        h('div', { class: 'item-meta' },
          h('span', { class: 'item-id' }, it.id),
          it.priority && h('span', { class: `pill ${it.priority.toLowerCase()}` }, it.priority),
          it.key && h('span', { class: 'pill key', title: 'Needs a login or a decision from you' }, '🔑 Access')),
        h('p', { class: 'item-text', html: inline(it.text) }),
        it.hint && h('p', { class: 'item-hint', html: inline(`*${it.hint}*`) }),
        h('p', { class: 'item-note', hidden: true })),
      toggle,
      panel);
  }

  function renderExtras() {
    const cards = doc.sections.filter((s) => !s.num).map((sec) => {
      const kind = /skip/i.test(sec.title) ? 'skip' : /source/i.test(sec.title) ? 'sources' : '';
      return h('section', { class: `extra ${kind}`, id: sec.id },
        h('h2', null, sec.title),
        sec.intro.map((p) => h('p', { html: inline(p) })),
        sec.list.length && h('ul', null, sec.list.map((li) => h('li', { html: inline(li) }))));
    });
    $('#extras').replaceChildren(...cards);
  }

  // ---- Update ----

  const itemEls = new Map();
  const itemEl = (id) => {
    if (!itemEls.has(id)) itemEls.set(id, document.getElementById(id.toLowerCase()));
    return itemEls.get(id);
  };

  function updateItem(id) {
    const li = itemEl(id);
    if (!li) return;
    const { status, note } = getItem(id);
    li.dataset.status = status || '';
    $('.check', li).checked = status === 'pass';
    $('.status-label', li).textContent = status ? STATUS[status].label : 'Add result';
    $$('.status-choices input', li).forEach((r) => { r.checked = r.value === (status || ''); });
    const ta = $('textarea', li);
    if (document.activeElement !== ta) ta.value = note || '';
    const preview = $('.item-note', li);
    preview.textContent = note || '';
    preview.hidden = !note || !$('.item-panel', li).hidden;
  }

  function updateProgress() {
    const total = doc.items.length;
    const counts = { pass: 0, fail: 0, na: 0, needs: 0 };
    doc.items.forEach((it) => { const s = getItem(it.id).status; if (s) counts[s]++; });
    const done = counts.pass + counts.fail + counts.na + counts.needs;

    const parts = [`<strong>${done}</strong> of ${total} checked`];
    for (const [k, s] of Object.entries(STATUS)) {
      if (counts[k]) parts.push(`<span class="dot bg-${k}"></span>${counts[k]} ${s.label.toLowerCase()}`);
    }
    $('#progress-text').innerHTML = parts.join('');
    $('#progress-bar').replaceChildren(...Object.keys(STATUS).map((k) =>
      h('span', { class: `bg-${k}`, style: `width:${total ? (counts[k] / total) * 100 : 0}%` })));

    doc.sections.filter((s) => s.num).forEach((sec) => {
      const items = sec.groups.flatMap((g) => g.items);
      const n = items.filter((it) => getItem(it.id).status).length;
      const label = `${n}/${items.length}`;
      $(`[data-count="${sec.id}"]`).textContent = label;
      $(`[data-toc-count="${sec.id}"]`).textContent = label;
      $(`[data-toc-bar="${sec.id}"]`).style.width = `${items.length ? (n / items.length) * 100 : 0}%`;
      document.getElementById(sec.id).classList.toggle('complete', n === items.length);
      sec.groups.filter((g) => g.title).forEach((g) => {
        const allNA = g.items.every((it) => getItem(it.id).status === 'na');
        const btn = $(`[data-na-group="${g.id}"]`);
        btn.textContent = allNA ? 'It applies after all' : 'Doesn’t apply';
        btn.closest('.group').classList.toggle('not-applicable', allNA);
      });
    });

    if (filters.hideDone) applyFilters();
  }

  function toggleGroupNA(group) {
    const allNA = group.items.every((it) => getItem(it.id).status === 'na');
    group.items.forEach((it) => setItem(it.id, { status: allNA ? '' : 'na' }));
    toast(allNA ? `${group.title}: back in the audit` : `${group.title}: marked N/A`);
  }

  // ---- Filters ----

  function applyFilters() {
    const q = filters.q.trim().toLowerCase();
    let visibleCount = 0;
    doc.items.forEach((it) => {
      const s = getItem(it.id);
      const hay = `${it.id} ${plain(it.text)} ${plain(it.hint)} ${s.note || ''}`.toLowerCase();
      const show =
        (filters.priority === 'all' || it.priority === filters.priority) &&
        (!filters.keyOnly || it.key) &&
        (!filters.hideDone || !s.status) &&
        (!q || hay.includes(q));
      itemEl(it.id).hidden = !show;
      if (show) visibleCount++;
    });
    $$('.group').forEach((g) => { g.hidden = !$$('.item', g).some((li) => !li.hidden); });
    doc.sections.filter((s) => s.num).forEach((sec) => {
      const el = document.getElementById(sec.id);
      el.hidden = !$$('.item', el).some((li) => !li.hidden);
      const tocLink = $(`[data-toc="${sec.id}"]`);
      if (tocLink) tocLink.parentElement.hidden = el.hidden;
    });
    $('#empty-state').hidden = visibleCount > 0;
  }

  function setPriority(p) {
    filters.priority = p;
    $$('#filter-priority button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.priority === p)));
    applyFilters();
  }

  function resetFilters() {
    filters.keyOnly = false; filters.hideDone = false; filters.q = '';
    $('#filter-key').checked = false; $('#filter-open').checked = false; $('#filter-search').value = '';
    setPriority('all');
  }

  // ---- Table of contents highlight ----

  function setupScrollSpy() {
    if (!('IntersectionObserver' in window)) return;
    const links = new Map($$('[data-toc]').map((a) => [a.dataset.toc, a]));
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        links.forEach((a) => a.classList.remove('active'));
        const a = links.get(e.target.id);
        if (a) {
          a.classList.add('active');
          if (window.matchMedia('(max-width: 999px)').matches) a.scrollIntoView({ block: 'nearest', inline: 'center' });
        }
      });
    }, { rootMargin: '-30% 0px -60% 0px' });
    $$('.cl-section').forEach((s) => obs.observe(s));
  }

  // ---- Export / import Markdown (same format agents write in audits/) ----

  function toMarkdown() {
    const fieldsByLine = new Map(doc.fields.map((f) => [f.line, f]));
    const itemsByLine = new Map(doc.items.map((it) => [it.line, it]));
    const out = [];
    doc.lines.forEach((line, i) => {
      const f = fieldsByLine.get(i);
      if (f) { out.push(`**${f.label}:** ${state.fields[f.label] || ''}`.trimEnd()); return; }
      const it = itemsByLine.get(i);
      if (!it) { out.push(line); return; }
      const { status, note } = getItem(it.id);
      out.push(line.replace(/^- \[[ xX]\]/, status === 'pass' ? '- [x]' : '- [ ]'));
      const text = (note || '').trim().replace(/\s*\n\s*/g, ' ');
      if (status && status !== 'pass') out.push(`  Result: ${STATUS[status].word}${text ? `: ${text}` : ''}`);
      else if (text) out.push(`  Result: ${text}`);
    });
    return out.join('\n');
  }

  function fromMarkdown(text) {
    const items = {};
    const fields = {};
    let cur = null;
    for (const line of text.replace(/\r/g, '').split('\n')) {
      let m;
      if ((m = line.match(FIELD_RE)) && doc.fields.some((f) => f.label === m[1].trim())) { fields[m[1].trim()] = m[2].trim(); cur = null; continue; }
      if ((m = line.match(/^- \[([ xX])\] \*\*([A-Z]+\d+)\*\*/))) {
        cur = { status: m[1] === ' ' ? '' : 'pass', note: '' };
        items[m[2]] = cur;
        continue;
      }
      if (cur && (m = line.match(/^\s+Result:\s*(.*)$/))) {
        const w = m[1].match(/^(FAIL|N\/A|NEEDS YOU)\b[\s:.,—–-]*(.*)$/i);
        if (w) { cur.status = WORD_TO_STATUS[w[1].toUpperCase()]; cur.note = w[2].trim(); }
        else cur.note = [cur.note, m[1].trim()].filter(Boolean).join(' ');
        continue;
      }
      if (cur && /^\s+\S/.test(line)) { cur.note = [cur.note, line.trim()].filter(Boolean).join(' '); continue; }
      if (!/^\s/.test(line)) cur = null;
    }
    for (const id of Object.keys(items)) if (!items[id].status && !items[id].note) delete items[id];
    return { fields, items };
  }

  function fileName() {
    const site = Object.entries(state.fields).find(([k]) => /^site$/i.test(k));
    if (site && site[1]) {
      try {
        const u = new URL(/^https?:\/\//i.test(site[1]) ? site[1] : `https://${site[1]}`);
        return `${u.hostname.replace(/^www\./, '')}.md`;
      } catch (e) { /* fall through */ }
    }
    return 'seo-audit.md';
  }

  // ---- Toolbar actions ----

  let toastTimer;
  function toast(msg) {
    const t = $('#toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 2400);
  }

  function setupActions() {
    $('#btn-download').addEventListener('click', () => {
      const blob = new Blob([toMarkdown()], { type: 'text/markdown' });
      const a = h('a', { href: URL.createObjectURL(blob), download: fileName() });
      document.body.append(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
      toast(`Saved ${fileName()}`);
    });

    $('#btn-copy').addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(toMarkdown()); toast('Audit copied as Markdown'); }
      catch (e) { toast('Copy failed. Use Download instead.'); }
    });

    const fileInput = $('#file-input');
    $('#btn-open').addEventListener('click', () => fileInput.click());
    fileInput.addEventListener('change', async () => {
      const file = fileInput.files[0];
      fileInput.value = '';
      if (!file) return;
      const loaded = fromMarkdown(await file.text());
      const n = Object.keys(loaded.items).length;
      if (!n && !Object.keys(loaded.fields).length) { toast('That file doesn’t look like an audit'); return; }
      state = loaded;
      saveState();
      renderFields();
      doc.items.forEach((it) => updateItem(it.id));
      updateProgress();
      applyFilters();
      toast(`Loaded ${file.name}: ${n} results`);
    });

    // Two-step clear, so one stray click can't wipe an audit.
    const reset = $('#btn-reset');
    let armed = null;
    reset.addEventListener('click', () => {
      if (!armed) {
        reset.textContent = 'Click again to clear';
        reset.classList.add('btn-danger');
        armed = setTimeout(() => { armed = null; reset.textContent = 'Clear'; reset.classList.remove('btn-danger'); }, 3500);
        return;
      }
      clearTimeout(armed); armed = null;
      reset.textContent = 'Clear'; reset.classList.remove('btn-danger');
      state = { fields: {}, items: {} };
      store.del(STORE_KEY);
      renderFields();
      doc.items.forEach((it) => updateItem(it.id));
      updateProgress();
      applyFilters();
      toast('Audit cleared');
    });

    $$('#filter-priority button').forEach((b) => b.addEventListener('click', () => setPriority(b.dataset.priority)));
    $('#filter-key').addEventListener('change', (e) => { filters.keyOnly = e.target.checked; applyFilters(); });
    $('#filter-open').addEventListener('change', (e) => { filters.hideDone = e.target.checked; applyFilters(); });
    $('#filter-search').addEventListener('input', (e) => { filters.q = e.target.value; applyFilters(); });
    $$('[data-start-p1]').forEach((a) => a.addEventListener('click', () => setPriority('P1')));

    // Keep the scroll offset in step with the real toolbar height.
    const tb = $('#toolbar');
    const setH = () => document.documentElement.style.setProperty('--toolbar-h', `${tb.offsetHeight}px`);
    setH();
    if ('ResizeObserver' in window) new ResizeObserver(setH).observe(tb);
  }

  function setupTheme() {
    $('#theme-toggle').addEventListener('click', () => {
      const root = document.documentElement;
      const dark = root.dataset.theme ? root.dataset.theme === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
      root.dataset.theme = dark ? 'light' : 'dark';
      store.set(THEME_KEY, root.dataset.theme);
    });
  }

  // ---- Start ----

  async function start() {
    setupTheme();
    try {
      const res = await fetch(CONFIG.source, { cache: 'no-cache' });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      doc = parse(await res.text());
      if (!doc.items.length) throw new Error('no checks found');
    } catch (err) {
      const local = location.protocol === 'file:';
      $('#progress-text').textContent = 'Couldn’t load the checklist.';
      $('#sections').replaceChildren(h('p', { class: 'notice', html: local
        ? 'Browsers block this page from reading <code>CHECKLIST.md</code> when it’s opened as a file. In this folder, run <code>python -m http.server</code> and open <a href="http://localhost:8000">localhost:8000</a>.'
        : `Couldn’t load <code>${esc(CONFIG.source)}</code> (${esc(err.message)}). Read it on <a href="${esc(CONFIG.repo)}/blob/${esc(CONFIG.branch)}/CHECKLIST.md">GitHub</a>.` }));
      return;
    }
    setupActions();
    render();
  }

  start();
})();
