// Mirrors ALLOWED in jobsutra.py.
const allowed = {found:['drafted','dropped'], drafted:['approved','dropped'], approved:['applied','dropped'],
  applied:['interview','dropped'], interview:['offer','dropped'], offer:[], dropped:[]};
let status = 'found';
const reply = document.getElementById('reply'), stops = document.querySelectorAll('[data-s]');
function move(to) {
  if (!allowed[status].includes(to)) { reply.textContent = `#1 is '${status}': cannot move to '${to}'`; return; }
  status = to;
  let text = `#1 -> ${to}`;
  if (to === 'applied') text += `, follow up ${new Date(Date.now() + 7 * 864e5).toLocaleDateString('en-CA')}`;
  reply.textContent = text; mark();
}
function mark() { stops.forEach(b => b.dataset.s === status ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current')); }
stops.forEach(b => b.addEventListener('click', () => move(b.dataset.s)));
document.getElementById('drop').addEventListener('click', () => move('dropped'));
document.getElementById('reset').addEventListener('click', () => { status = 'found'; reply.textContent = '#1 found: Content Lead - Example Labs'; mark(); });

const want = ['automation','claude','content','growth','premiere pro','seo','shorts','youtube'];
const boxes = document.querySelectorAll('input[type=checkbox]');
function score() {
  const have = [...boxes].filter(b => b.checked).map(b => b.value);
  const missing = want.filter(t => !have.includes(t));
  document.getElementById('num').textContent = Math.round(100 * (want.length - missing.length) / want.length);
  document.getElementById('miss').textContent = `missing from CV: ${missing.join(', ') || 'none'}`;
}
boxes.forEach(b => b.addEventListener('change', score)); score();
