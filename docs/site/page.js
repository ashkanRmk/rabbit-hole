// What works on this page without the scene: copying a command, and choosing an
// agent. The scene in burrow.js presses the same tabs and reads which is chosen.

// Each button names the one command it copies.
const copied = document.getElementById('copied');
for (const button of document.querySelectorAll('[data-copy]')) {
  const code = document.getElementById(button.dataset.copy), word = button.querySelector('.word');
  let back;
  button.hidden = false;
  button.addEventListener('click', async () => {
    let ok = true;
    try { await navigator.clipboard.writeText(code.textContent); } catch { ok = false; }
    // Refused: select the command, so that it takes one more keystroke or tap.
    if (!ok) getSelection().selectAllChildren(code);
    word.textContent = ok ? 'Copied' : 'Selected';
    copied.textContent = ok ? 'Copied.' : 'Copying was not allowed. The command is selected, so you can copy it yourself.';
    clearTimeout(back);
    back = setTimeout(() => { word.textContent = 'Copy'; copied.textContent = ''; }, 2600);
  });
}

// Claude Code or Codex. Without this script both stand on the page, one below the other.
const list = document.querySelector('.tabs [role="tablist"]');
const tabs = [...list.querySelectorAll('[role="tab"]')];
const panelOf = (tab) => document.getElementById(tab.getAttribute('aria-controls'));
function choose(tab) {
  for (const t of tabs) {
    t.setAttribute('aria-selected', String(t === tab));
    t.tabIndex = t === tab ? 0 : -1;
    panelOf(t).hidden = t !== tab;
  }
}
tabs.forEach((tab, i) => {
  const panel = panelOf(tab);
  panel.setAttribute('role', 'tabpanel');
  panel.setAttribute('aria-labelledby', tab.id);
  tab.addEventListener('click', () => choose(tab));
  tab.addEventListener('keydown', (e) => {
    const to = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    const next = tabs[(to + tabs.length) % tabs.length];
    choose(next); next.focus();
  });
});
list.hidden = false;
list.parentElement.classList.add('on');
choose(tabs[0]);

// A link straight to a chapter arrives at once, not by a ride through the whole
// page. The fonts and the tabs still move the text after that, so it goes there
// again, unless the visitor has moved on or an earlier place was brought back.
const chapter = location.hash.length > 1 && document.getElementById(location.hash.slice(1));
if (chapter && performance.getEntriesByType('navigation')[0]?.type === 'navigate') {
  const root = document.documentElement, moved = new AbortController();
  root.style.scrollBehavior = 'auto';
  for (const name of ['wheel', 'touchstart', 'pointerdown', 'keydown']) addEventListener(name, () => moved.abort(), { passive: true, signal: moved.signal });
  addEventListener('load', async () => {
    await document.fonts.ready;
    if (!moved.signal.aborted) chapter.scrollIntoView();
    moved.abort();
    root.style.scrollBehavior = '';
  }, { once: true });
}
