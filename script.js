/* ============================================================
   Syeda Urooj Fathima — Portfolio Scripts
   ============================================================ */

// ---------- Mobile Menu ----------
const navToggle  = document.getElementById('navToggle');
const mobileMenu = document.getElementById('mobileMenu');
const mobileClose = document.getElementById('mobileClose');

navToggle.addEventListener('click',  () => mobileMenu.classList.add('open'));
mobileClose.addEventListener('click', () => mobileMenu.classList.remove('open'));
mobileMenu.querySelectorAll('a').forEach(a =>
  a.addEventListener('click', () => mobileMenu.classList.remove('open'))
);

// ---------- Scroll Reveal ----------
const revealEls = document.querySelectorAll('.reveal');
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('in');
      io.unobserve(e.target);
    }
  });
}, { threshold: .15 });
revealEls.forEach(el => io.observe(el));

// ---------- Network / Skills Animation ----------
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const wrap   = document.getElementById('networkWrap');
const canvas = document.getElementById('networkCanvas');
const ctx    = canvas.getContext('2d');

const labels = [
  'Python','Docker','Kubernetes','React.js','XGBoost',
  'MongoDB','AWS','Scikit-learn','CI/CD','Git','Node.js','SHAP'
];
let nodes = [];

function buildNodes() {
  wrap.querySelectorAll('.node').forEach(n => n.remove());
  const w = wrap.clientWidth;
  const h = wrap.clientHeight;

  nodes = labels.map((label) => {
    const el = document.createElement('span');
    el.className   = 'node';
    el.textContent = label;
    wrap.appendChild(el);
    return {
      el, label,
      x:  Math.random() * w,
      y:  Math.random() * h,
      vx: (Math.random() - 0.5) * (reduceMotion ? 0 : 0.32),
      vy: (Math.random() - 0.5) * (reduceMotion ? 0 : 0.32),
    };
  });
}

function resizeCanvas() {
  const w = wrap.clientWidth;
  const h = wrap.clientHeight;
  canvas.width  = w * devicePixelRatio;
  canvas.height = h * devicePixelRatio;
  canvas.style.width  = w + 'px';
  canvas.style.height = h + 'px';
  ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
}

function tick() {
  const w = wrap.clientWidth;
  const h = wrap.clientHeight;

  nodes.forEach(n => {
    n.x += n.vx;
    n.y += n.vy;
    if (n.x < 20 || n.x > w - 20) n.vx *= -1;
    if (n.y < 20 || n.y > h - 20) n.vy *= -1;
    n.x = Math.max(20, Math.min(w - 20, n.x));
    n.y = Math.max(20, Math.min(h - 20, n.y));
    n.el.style.left = n.x + 'px';
    n.el.style.top  = n.y + 'px';
  });

  ctx.clearRect(0, 0, w, h);

  for (let i = 0; i < nodes.length; i++) {
    for (let j = i + 1; j < nodes.length; j++) {
      const a = nodes[i];
      const b = nodes[j];
      const dx   = a.x - b.x;
      const dy   = a.y - b.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const maxDist = 190;

      if (dist < maxDist) {
        ctx.strokeStyle = `rgba(106,79,203,${0.16 * (1 - dist / maxDist)})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
    }
  }

  if (!reduceMotion) requestAnimationFrame(tick);
}

function initNetwork() {
  resizeCanvas();
  buildNodes();
  tick();
}

window.addEventListener('resize', () => { resizeCanvas(); });
window.addEventListener('load', initNetwork);
