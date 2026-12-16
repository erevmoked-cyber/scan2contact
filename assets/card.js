// The card in the first screen: tap a line, the frame moves to it and shows
// what the app can do with it. Nothing is sent anywhere.
const paper = document.querySelector('.paper'), frame = paper.querySelector('.frame');
const lines = [...paper.querySelectorAll('button')];
function aim(b) {
  const t = b.firstElementChild;
  const x = b.offsetLeft + t.offsetLeft - (t.offsetParent === b ? 0 : b.offsetLeft);
  const y = b.offsetTop + t.offsetTop - (t.offsetParent === b ? 0 : b.offsetTop);
  for (const [k, v] of [['x', x - 9], ['y', y - 4], ['w', t.offsetWidth + 18], ['h', t.offsetHeight + 8]]) frame.style.setProperty('--' + k, v + 'px');
}
function pick(b) {
  lines.forEach(l => l.setAttribute('aria-pressed', l === b));
  document.querySelectorAll('.acts ul').forEach(u => { u.hidden = u.dataset.for !== b.dataset.k; });
  aim(b);
}
lines.forEach(l => l.addEventListener('click', () => pick(l)));
const now = () => aim(lines.find(l => l.getAttribute('aria-pressed') === 'true'));
new ResizeObserver(now).observe(paper);
lines.forEach(l => new ResizeObserver(now).observe(l.firstElementChild));
