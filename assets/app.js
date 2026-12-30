/* seo-maxxing site script.
 *
 * The words on the page are NOT in this file. The page reads two files:
 *
 *   CHECKLIST.md  the checks, their order and priority
 *   GUIDE.md      plain-English titles, explanations and links, matched by ID
 *
 * Edit those and the website updates. See README.md for the format.
 */
(() => {
  'use strict';

  // ---- Settings: change these if the repo moves ----
  const CONFIG = {
    checklist: 'CHECKLIST.md',
    guide: 'GUIDE.md',
    repo: 'https://github.com/lpfader/seo-maxxing',
    branch: 'main',
  };

  const STORE_KEY = 'seo-maxxing:ticks:v2';
  const THEME_KEY = 'seo-maxxing:theme';
  const PRIORITY = { P1: 'Must do', P2: 'Should do', P3: 'Nice to have' };

  // ---- Small helpers ----

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* private mode: works, just not saved */ } },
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

  // Same rule GitHub uses for heading anchors, so CHECKLIST.md#2-crawling-and-indexing links work here too.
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

  // Paragraphs and bullet lists. A list made only of links becomes a "Learn more" box.
  function blocks(lines) {
    const out = [];
    let para = [];
    let list = [];
    const flushPara = () => { if (para.length) out.push(`<p>${inline(para.join(' '))}</p>`); para = []; };
    const flushList = () => {
      if (!list.length) return;
      const onlyLinks = list.every((li) => /^\[[^\]]+\]\([^)]+\)$/.test(li.trim()));
      out.push(onlyLinks
        ? `<div class="learn"><p class="learn-title">Learn more</p><ul>${list.map((li) => `<li>${inline(li)}</li>`).join('')}</ul></div>`
        : `<ul>${list.map((li) => `<li>${inline(li)}</li>`).join('')}</ul>`);
      list = [];
    };
    for (const line of lines) {
      const m = line.match(/^\s*[-*] (.+)/);
      if (m) { flushPara(); list.push(m[1]); }
      else if (!line.trim()) { flushPara(); flushList(); }
      else { flushList(); para.push(line.trim()); }
    }
    flushPara(); flushList();
    return out.join('');
  }

  // ---- Parse CHECKLIST.md ----

  const ITEM_RE = /^- \[[ xX]\] \*\*([A-Z]+\d+)\*\*\s*(?:\((P[1-3])\))?\s*(.*)$/;

  function parseChecklist(md) {
    const lines = md.replace(/\r/g, '').split('\n');
    const doc = { sections: [], items: [] };
    let sec = null;
    let group = null;

    for (const line of lines) {
      let m;
      if ((m = line.match(/^## (?:(\d+)\.\s+)?(.+)/))) {
        sec = { num: m[1] || null, title: m[2].trim(), id: slug(line.slice(3)), intro: [], groups: [], list: [] };
        group = { title: null, id: null, items: [] };
        sec.groups.push(group);
        doc.sections.push(sec);
        continue;
      }
      if (!sec) continue;
      if ((m = line.match(/^### (.+)/))) {
        group = { title: m[1].trim(), id: slug(m[1]), items: [] };
        sec.groups.push(group);
        continue;
      }
      if ((m = line.match(ITEM_RE))) {
        let rest = m[3];
        const key = rest.includes('🔑');
        rest = rest.replace(/🔑\s*/g, '').trim();
        const item = { id: m[1], priority: m[2] || '', key, text: rest, section: sec, group };
        group.items.push(item);
        doc.items.push(item);
        continue;
      }
      if ((m = line.match(/^- (.+)/))) { sec.list.push(m[1]); continue; }
      if (line.trim() && sec.groups.length === 1 && !group.items.length) sec.intro.push(line.trim());
    }
    doc.sections.forEach((s) => { s.groups = s.groups.filter((g) => g.items.length); });
    return doc;
  }

  // ---- Parse GUIDE.md ----

  function parseGuide(md) {
    const guide = { items: {}, sections: {}, glossary: '' };
    let cur = null;
    for (const line of md.replace(/\r/g, '').split('\n')) {
      let m;
      if ((m = line.match(/^## ([A-Z]+\d+)\s*[·:—–-]\s*(.+)/))) { cur = guide.items[m[1]] = { title: m[2].trim(), lines: [] }; continue; }
      if ((m = line.match(/^## (\d+)\.\s*(.+)/))) { cur = guide.sections[m[1]] = { title: m[2].trim(), lines: [] }; continue; }
      if ((m = line.match(/^## (.+)/))) { cur = /word|glossary/i.test(m[1]) ? (guide.glossaryEntry = { title: m[1].trim(), lines: [] }) : null; continue; }
      if (/^# /.test(line)) { cur = null; continue; }
      if (cur) cur.lines.push(line);
    }
    return guide;
  }

  // ---- State: which checks are ticked, and which groups are skipped ----

  let doc = null;
  let guide = { items: {}, sections: {} };
  let state = loadState();
  let priorityFilter = 'all';

  function loadState() {
    try {
      const s = JSON.parse(store.get(STORE_KEY) || 'null');
      if (s && typeof s === 'object') return { done: s.done || {}, skipped: s.skipped || {} };
    } catch (e) { /* corrupt: start fresh */ }
    return { done: {}, skipped: {} };
  }
  const saveState = () => store.set(STORE_KEY, JSON.stringify(state));

  const isSkipped = (it) => !!(it.group.id && state.skipped[it.group.id]);
  const isDone = (it) => !!state.done[it.id] || isSkipped(it);

  // ---- Render ----

  function render() {
    renderHeroStats();
    renderGlossary();
    renderSections();
    renderExtras();
    update();
    setupScrollSpy();
    if (location.hash) {
      const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
      if (target) openAndScroll(target);
    }
  }

  function renderHeroStats() {
    const p1 = doc.items.filter((i) => i.priority === 'P1').length;
    const sources = doc.sections.find((s) => /^sources$/i.test(s.title));
    const checked = sources && sources.intro.join(' ').match(/Checked ([A-Z][a-z]+ \d{4})/);
    const stats = [['Checks', doc.items.length], ['Must-dos', p1]];
    if (checked) stats.push(['Checked against Google', checked[1]]);
    $('#hero-stats').replaceChildren(...stats.map(([k, v]) =>
      h('div', null, h('dt', null, k), h('dd', { class: typeof v === 'string' ? 'text' : null }, v))));
  }

  function renderGlossary() {
    const g = guide.glossaryEntry;
    const box = $('#glossary');
    if (!g) { box.hidden = true; return; }
    box.hidden = false;
    $('#glossary-title').textContent = g.title;
    $('#glossary-body').innerHTML = blocks(g.lines);
  }

  function renderSections() {
    const toc = h('ol');
    const nodes = [];

    doc.sections.filter((s) => s.num).forEach((sec) => {
      const g = guide.sections[sec.num];
      const title = g ? g.title : sec.title;
      const intro = g ? blocks(g.lines) : sec.intro.map((p) => `<p>${inline(p)}</p>`).join('');
      nodes.push(h('section', { class: 'cl-section', id: sec.id, 'aria-labelledby': `${sec.id}-title` },
        h('header', { class: 'cl-head' },
          h('span', { class: 'cl-num', 'aria-hidden': 'true', 'data-num': sec.num }, sec.num),
          h('div', { class: 'cl-head-text' },
            h('h3', { id: `${sec.id}-title` }, title),
            intro && h('div', { class: 'cl-intro', html: intro })),
          h('span', { class: 'cl-count', 'data-count': sec.id })),
        sec.groups.map(renderGroup)));

      toc.append(h('li', null, h('a', { href: `#${sec.id}`, 'data-toc': sec.id },
        h('span', { class: 'toc-title' }, title),
        h('span', { class: 'toc-count', 'data-toc-count': sec.id }))));
    });

    nodes.push(h('div', { class: 'empty-state', id: 'empty-state', hidden: true },
      'Nothing to show here. ',
      h('button', { class: 'btn btn-small', type: 'button', onclick: () => setPriority('all') }, 'Show all checks')));

    $('#sections').replaceChildren(...nodes);
    $('#toc').replaceChildren(toc);
  }

  function renderGroup(group) {
    const children = [];
    if (group.title) {
      children.push(h('div', { class: 'group-head' },
        h('h4', { id: group.id }, group.title),
        h('button', { class: 'btn btn-small', type: 'button', 'data-skip': group.id, onclick: () => toggleSkip(group) }, 'Not my kind of site')));
    }
    children.push(h('ul', { class: 'items' }, group.items.map(renderItem)));
    return h('div', { class: 'group', 'data-group': group.id || '' }, children);
  }

  function renderItem(it) {
    const g = guide.items[it.id];
    const title = g ? g.title : null;

    const checkbox = h('input', {
      type: 'checkbox', class: 'check', 'aria-label': `Done: ${title || it.id}`,
      onchange: (e) => {
        if (e.target.checked) state.done[it.id] = true; else delete state.done[it.id];
        saveState();
        update();
      },
    });

    const tags = h('span', { class: 'item-tags' },
      it.priority && h('span', { class: `pill ${it.priority.toLowerCase()}` }, PRIORITY[it.priority]),
      it.key && h('span', { class: 'pill key', title: 'You need to sign in to a tool like Search Console, or make a decision' }, '🔑 Needs a login'));

    const summary = h('summary', null,
      h('span', { class: 'item-head' },
        h('span', { class: 'item-title', html: title ? inline(title) : inline(it.text) }),
        tags),
      h('span', { class: 'chevron', 'aria-hidden': 'true' }));

    // With no GUIDE.md entry, the checklist wording is already the title, so there's nothing more to show.
    const body = g && h('div', { class: 'explain' }, h('div', { class: 'explain-text', html: blocks(g.lines) }));

    return h('li', { class: 'item', id: it.id.toLowerCase(), dataset: { priority: it.priority } },
      checkbox,
      h('details', null, summary, body));
  }

  function renderExtras() {
    const cards = doc.sections.filter((s) => !s.num).map((sec) => {
      const kind = /skip/i.test(sec.title) ? 'skip' : /source/i.test(sec.title) ? 'sources' : '';
      const heading = kind === 'skip' ? 'Don’t waste time on these' : sec.title;
      return h('section', { class: `extra ${kind}`, id: sec.id },
        h('h2', null, heading),
        sec.intro.map((p) => h('p', { html: inline(p) })),
        sec.list.length && h('ul', null, sec.list.map((li) => h('li', { html: inline(li) }))));
    });
    $('#extras').replaceChildren(...cards);
  }

  // ---- Update ticks, counts and filters ----

  function update() {
    const total = doc.items.length;
    const done = doc.items.filter(isDone).length;

    doc.items.forEach((it) => {
      const li = document.getElementById(it.id.toLowerCase());
      li.classList.toggle('done', isDone(it));
      $('.check', li).checked = isDone(it);
      $('.check', li).disabled = isSkipped(it);
      li.hidden = isSkipped(it) || (priorityFilter !== 'all' && it.priority !== priorityFilter);
    });

    $('#progress-text').innerHTML = done === total
      ? '<strong>All done.</strong> Great work. Come back in a few months and check again.'
      : `<strong>${done}</strong> of ${total} done`;
    $('#progress-fill').style.width = `${total ? (done / total) * 100 : 0}%`;

    let anyVisible = false;
    doc.sections.filter((s) => s.num).forEach((sec) => {
      const items = sec.groups.flatMap((g) => g.items);
      const n = items.filter(isDone).length;
      const complete = n === items.length;
      const label = complete ? 'Done' : `${n} of ${items.length}`;
      $(`[data-count="${sec.id}"]`).textContent = label;
      $(`[data-toc-count="${sec.id}"]`).textContent = complete ? '✓' : `${n}/${items.length}`;
      const el = document.getElementById(sec.id);
      el.classList.toggle('complete', complete);
      $('.cl-num', el).textContent = complete ? '✓' : sec.num;

      sec.groups.filter((g) => g.title).forEach((g) => {
        const skipped = !!state.skipped[g.id];
        const btn = $(`[data-skip="${g.id}"]`);
        btn.textContent = skipped ? 'Show these again' : 'Not my kind of site';
        btn.closest('.group').classList.toggle('skipped', skipped);
      });

      $$('.group', el).forEach((grp) => {
        const head = $('.group-head', grp);
        const visible = $$('.item', grp).some((li) => !li.hidden);
        // Skippable groups keep their heading (and "Show these again" button) unless a filter hides them.
        grp.hidden = head ? priorityFilter !== 'all' && !visible : !visible;
      });
      el.hidden = !$$('.group', el).some((grp) => !grp.hidden);
      $(`[data-toc="${sec.id}"]`).parentElement.hidden = el.hidden;
      if (!el.hidden) anyVisible = true;
    });
    $('#empty-state').hidden = anyVisible;
  }

  function toggleSkip(group) {
    if (state.skipped[group.id]) delete state.skipped[group.id];
    else state.skipped[group.id] = true;
    saveState();
    update();
  }

  function setPriority(p) {
    priorityFilter = p;
    $$('#filter-priority button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.priority === p)));
    update();
  }

  function openAndScroll(target) {
    const details = target.matches('.item') ? $('details', target) : null;
    if (details) details.open = true;
    target.scrollIntoView();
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

  // ---- Controls ----

  function setupControls() {
    $$('#filter-priority button').forEach((b) => b.addEventListener('click', () => setPriority(b.dataset.priority)));
    $$('[data-start-p1]').forEach((a) => a.addEventListener('click', () => setPriority('P1')));

    // Links to a check (like "#c1" in an explanation) open it.
    document.addEventListener('click', (e) => {
      const a = e.target.closest('a[href^="#"]');
      if (!a) return;
      const target = document.getElementById(decodeURIComponent(a.getAttribute('href').slice(1)));
      if (target && target.matches('.item')) {
        e.preventDefault();
        if (target.hidden) setPriority('all');
        openAndScroll(target);
        history.replaceState(null, '', a.getAttribute('href'));
      }
    });

    // Two-step "Start over", so one stray click can't wipe your ticks.
    const reset = $('#btn-reset');
    let armed = null;
    reset.addEventListener('click', () => {
      if (!armed) {
        reset.textContent = 'Click again to untick everything';
        reset.classList.add('btn-danger');
        armed = setTimeout(() => { armed = null; reset.textContent = 'Start over'; reset.classList.remove('btn-danger'); }, 3500);
        return;
      }
      clearTimeout(armed); armed = null;
      reset.textContent = 'Start over'; reset.classList.remove('btn-danger');
      state = { done: {}, skipped: {} };
      store.del(STORE_KEY);
      update();
    });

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

  async function fetchText(path) {
    const res = await fetch(path, { cache: 'no-cache' });
    if (!res.ok) throw new Error(`${path}: HTTP ${res.status}`);
    return res.text();
  }

  async function start() {
    setupTheme();
    const [checklist, guideText] = await Promise.allSettled([fetchText(CONFIG.checklist), fetchText(CONFIG.guide)]);
    try {
      if (checklist.status !== 'fulfilled') throw checklist.reason;
      doc = parseChecklist(checklist.value);
      if (!doc.items.length) throw new Error('no checks found');
    } catch (err) {
      const local = location.protocol === 'file:';
      $('#progress-text').textContent = 'Couldn’t load the checklist.';
      $('#sections').replaceChildren(h('p', { class: 'notice', html: local
        ? 'Browsers block this page from reading <code>CHECKLIST.md</code> when it’s opened as a file. In this folder, run <code>python -m http.server</code> and open <a href="http://localhost:8000">localhost:8000</a>.'
        : `Couldn’t load the checklist (${esc(err.message)}). You can read it on <a href="${esc(CONFIG.repo)}/blob/${esc(CONFIG.branch)}/CHECKLIST.md">GitHub</a>.` }));
      return;
    }
    if (guideText.status === 'fulfilled') guide = parseGuide(guideText.value);
    setupControls();
    render();
  }

  start();
})();
