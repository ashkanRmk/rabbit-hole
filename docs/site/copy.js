// The Copy buttons, on every page. Each names the one command it copies.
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
