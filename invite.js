const scene = document.querySelector('main');
const button = document.querySelector('button');
const invitation = document.querySelector('section');
const snow = document.querySelector('.snow');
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
  if (!invitation.hidden) return;
  cancel();
  scene.classList.add('open');
  button.disabled = true;
  invitation.hidden = false;
  invitation.querySelector('h2').focus({ preventScroll: true });
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const count = Math.min(140, Math.ceil(innerWidth * innerHeight / 6500));
  for (let i = 0; i < count; i++) {
    const flake = document.createElement('i');
    const depth = Math.random();
    flake.style.left = Math.random() * 104 - 4 + '%';
    flake.style.width = 1 + depth * 2.5 + 'px';
    flake.style.opacity = .22 + Math.random() * .52;
    flake.style.animationDuration = 36 - depth * 19 + 's';
    flake.style.animationDelay = -Math.random() * 36 + 's';
    if (depth > .8) flake.style.filter = 'blur(1px)';
    snow.append(flake);
  }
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
