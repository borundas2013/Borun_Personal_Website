// Support direct file:// preview by appending index.html to directory links.
if (location.protocol === 'file:') {
  for (const link of document.querySelectorAll('a[href]')) {
    const url = new URL(link.href);
    if (url.protocol === 'file:' && url.pathname.endsWith('/')) {
      url.pathname += 'index.html';
      link.href = url.href;
    }
  }
}

// Responsive sidebar drawer
const panel = document.getElementById('sidepanel');
const toggle = document.querySelector('.drawer-toggle');
const compact = matchMedia('(max-width: 920px)');

function syncPanel() {
  if (!panel) return;
  if (panel.matches(':modal')) panel.close();
  panel.toggleAttribute('open', !compact.matches);
  if (toggle) toggle.setAttribute('aria-expanded', 'false');
}

syncPanel();
compact.addEventListener('change', syncPanel);

if (toggle && panel) {
  toggle.addEventListener('click', () => {
    panel.showModal();
    toggle.setAttribute('aria-expanded', 'true');
    const closeBtn = panel.querySelector('.drawer-close');
    if (closeBtn) closeBtn.focus();
  });
  const closeBtn = panel.querySelector('.drawer-close');
  if (closeBtn) closeBtn.addEventListener('click', () => panel.close());
  panel.addEventListener('click', event => {
    if (event.target !== panel || !compact.matches) return;
    const bounds = panel.getBoundingClientRect();
    if (event.clientX > bounds.right || event.clientY > bounds.bottom) panel.close();
  });
  panel.addEventListener('close', () => {
    if (compact.matches && !panel.open) {
      if (toggle.getAttribute('aria-expanded') === 'true') toggle.focus();
      toggle.setAttribute('aria-expanded', 'false');
    }
  });
}

// Category filters (Publications & Research projects)
const filterButtons = document.querySelectorAll('[data-filter]');
filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    const selected = button.dataset.filter;
    let count = 0;
    document.querySelectorAll('[data-group]').forEach(item => {
      item.hidden = Boolean(selected && item.dataset.group !== selected);
      if (!item.hidden) count++;
    });
    filterButtons.forEach(b => b.setAttribute('aria-pressed', String(b === button)));
    const status = document.querySelector('[role="status"]');
    if (status) status.textContent = `${count} ${count === 1 ? 'entry' : 'entries'} shown`;
  });
});

// One-click BibTeX copy buttons
document.querySelectorAll('.copy-bib').forEach(btn => {
  btn.addEventListener('click', async () => {
    const pre = btn.closest('.bibtex-box')?.querySelector('pre');
    if (!pre) return;
    const text = pre.textContent || '';
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    const prev = btn.textContent;
    btn.textContent = 'Copied';
    setTimeout(() => { btn.textContent = prev; }, 1600);
  });
});

// Dark / light theme toggle
const themeBtn = document.querySelector('.theme');
function setTheme(dark) {
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  if (themeBtn) {
    themeBtn.setAttribute('aria-pressed', String(dark));
    themeBtn.textContent = dark ? 'Switch to light mode' : 'Switch to dark mode';
  }
}
setTheme(document.documentElement.dataset.theme === 'dark');
if (themeBtn) {
  themeBtn.addEventListener('click', () => {
    setTheme(document.documentElement.dataset.theme !== 'dark');
    try { localStorage.setItem('borun-theme', document.documentElement.dataset.theme); } catch {}
  });
}
