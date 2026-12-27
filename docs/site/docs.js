// In the margin of a document the rabbit digs down to the part that is being read.
// Without this script it stays at the top, and the list beside it is a plain list of links.
const toc = document.querySelector('.toc'), links = [...toc.querySelectorAll('a')];
const parts = links.map((link) => document.getElementById(link.hash.slice(1)));
let now = -2;
function dig() {
  // The last heading above the upper third of the window, and at the very end the last of all.
  const end = scrollY > 0 && innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
  const at = end ? parts.length - 1 : parts.findLastIndex((part) => part.getBoundingClientRect().top <= innerHeight * 0.3);
  if (at === now) return;
  now = at;
  links.forEach((link, i) => (i === at ? link.setAttribute('aria-current', 'location') : link.removeAttribute('aria-current')));
  toc.style.setProperty('--dug', `${at < 0 ? 0 : links[at].offsetTop + links[at].offsetHeight / 2}px`);
}
addEventListener('scroll', dig, { passive: true });
addEventListener('resize', () => { now = -2; dig(); });
document.fonts.ready.then(() => { now = -2; dig(); });
