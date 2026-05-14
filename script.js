const scene = document.getElementById('scene');
const colors = ['#ffd166', '#6ee7ff', '#ff4fd8', '#b8ff6e', '#ffffff'];
const STAR_COUNT = 42;

function rnd(min, max) { return Math.random() * (max - min) + min; }
function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

function createStar() {
  const star = document.createElement('button');
  star.className = 'star';
  star.type = 'button';
  star.setAttribute('aria-label', 'Взорвать звезду');
  star.style.setProperty('--x', `${rnd(4, 96)}vw`);
  star.style.setProperty('--y', `${rnd(5, 94)}vh`);
  star.style.setProperty('--size', `${rnd(18, 46)}px`);
  star.style.setProperty('--dur', `${rnd(1.8, 4.8)}s`);
  star.style.setProperty('--color', pick(colors));
  star.addEventListener('click', explodeStar);
  scene.appendChild(star);
}

function explodeStar(event) {
  event.stopPropagation();
  const star = event.currentTarget;
  const rect = star.getBoundingClientRect();
  const x = rect.left + rect.width / 2;
  const y = rect.top + rect.height / 2;
  const color = getComputedStyle(star).getPropertyValue('--color').trim() || pick(colors);
  star.classList.add('explode');
  createRing(x, y, color);
  for (let i = 0; i < 34; i++) createParticle(x, y, color, i);
  setTimeout(() => { star.remove(); createStar(); }, 360);
}

function createParticle(x, y, baseColor, i) {
  const p = document.createElement('span');
  p.className = 'particle';
  p.style.setProperty('--x', `${x}px`);
  p.style.setProperty('--y', `${y}px`);
  p.style.setProperty('--a', `${(Math.PI * 2 / 34) * i + rnd(-.18, .18)}rad`);
  p.style.setProperty('--d', `${rnd(70, 210)}px`);
  p.style.setProperty('--color', Math.random() > .35 ? baseColor : pick(colors));
  scene.appendChild(p);
  setTimeout(() => p.remove(), 950);
}

function createRing(x, y, color) {
  const ring = document.createElement('span');
  ring.className = 'ring';
  ring.style.setProperty('--x', `${x}px`);
  ring.style.setProperty('--y', `${y}px`);
  ring.style.setProperty('--color', color);
  scene.appendChild(ring);
  setTimeout(() => ring.remove(), 700);
}

scene.addEventListener('click', (event) => {
  createRing(event.clientX, event.clientY, pick(colors));
  for (let i = 0; i < 18; i++) createParticle(event.clientX, event.clientY, pick(colors), i);
});

for (let i = 0; i < STAR_COUNT; i++) createStar();
