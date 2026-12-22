const scene = document.querySelector('main');
const button = document.querySelector('button');
const holdTime = 1200;
scene.style.setProperty('--hold', holdTime + 'ms');

let pointer = null;
let timer;

function cancel() {
  clearTimeout(timer);
  pointer = null;
  scene.classList.remove('holding');
}

function reveal() {
  if (button.disabled) return;
  cancel();
  button.disabled = true;
  scene.classList.add('open');
  const status = document.querySelector('[role="status"]');
  const description = document.createElement('span');
  description.className = 'sr-only';
  description.textContent = 'V galerii stojí gumová kachnička. ';
  status.append(description, 'Víc zatím neprozradí.');
}

button.addEventListener('pointerdown', event => {
  if (!event.isPrimary || event.button !== 0 || pointer !== null) return;
  pointer = event.pointerId;
  button.setPointerCapture(pointer);
  scene.classList.add('holding');
  timer = setTimeout(reveal, holdTime);
});
button.addEventListener('pointermove', event => {
  if (pointer !== event.pointerId) return;
  const { x, y, width } = button.getBoundingClientRect();
  const radius = width / 2;
  if (Math.hypot(event.clientX - x - radius, event.clientY - y - radius) > radius + 12) cancel();
});
for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) {
  button.addEventListener(type, event => {
    if (event.pointerId === pointer) cancel();
  });
}
button.addEventListener('contextmenu', event => event.preventDefault());
// Klávesnice a asistivní technologie aktivují tlačítko bez gesta.
button.addEventListener('click', event => {
  if (event.detail === 0) reveal();
});
window.addEventListener('blur', cancel);
document.addEventListener('visibilitychange', cancel);
