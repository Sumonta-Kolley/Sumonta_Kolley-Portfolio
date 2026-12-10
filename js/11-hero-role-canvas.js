/* ===== kinetic role ===== */
const R = ['Full-Stack Developer', 'AI & ML Builder', 'Cloud Solutions Architect', 'Data & Analytics Engineer'];
let ri = 0, ci = 0, del = 0;
(function ty() {
  const w = R[ri], el = $('#role');
  if (!el) return;
  if (!del) { el.textContent = w.slice(0, ++ci); if (ci == w.length) { del = 1; return setTimeout(ty, 1500) } }
  else { el.textContent = w.slice(0, --ci); if (!ci) { del = 0; ri = (ri + 1) % R.length } }
  setTimeout(ty, del ? 35 : 70);
})();

/* ===== Google Antigravity zero-gravity particle simulation ===== */
const cv = $('#cv'), cx = cv.getContext('2d');
let W = 0, H = 0, DPR = 1, P = [], isDark = false, t = 0;
let mx = -9999, my = -9999, prevMx = null, prevMy = null, mvx = 0, mvy = 0, mouseActive = false;

const GOOGLE_LIGHT = ['#80202D', '#4A6B82', '#5F8575', '#C99342', '#3E7B7F', '#C46D5E'];
const GOOGLE_DARK = ['#C86472', '#759BB5', '#82AD9B', '#DEB062', '#64A6AA', '#DF8E80'];

function setNode() {
  isDark = document.documentElement.dataset.theme === 'dark';
}

function makeParticle() {
  const speed = 0.18 + Math.random() * 0.42;
  const dir = Math.random() * Math.PI * 2;
  const isPill = Math.random() < 0.58;
  return {
    x: Math.random() * W,
    y: Math.random() * H,
    vx: Math.cos(dir) * speed,
    vy: Math.sin(dir) * speed,
    baseVx: Math.cos(dir) * speed,
    baseVy: Math.sin(dir) * speed,
    r: 1.8 + Math.random() * 2.6,
    len: 6 + Math.random() * 9,
    kind: isPill ? 'pill' : 'dot',
    rot: Math.random() * Math.PI * 2,
    vRot: (Math.random() - .5) * 0.015,
    baseVRot: (Math.random() - .5) * 0.012,
    mass: 0.75 + Math.random() * 0.7,
    phase: Math.random() * Math.PI * 2,
    colIdx: Math.floor(Math.random() * GOOGLE_LIGHT.length),
    alpha: 0.45 + Math.random() * 0.25
  };
}

function sz() {
  const prevW = W;
  DPR = Math.min(window.devicePixelRatio || 1, 2);
  W = cv.offsetWidth || window.innerWidth;
  H = cv.offsetHeight || window.innerHeight;
  cv.width = Math.floor(W * DPR);
  cv.height = Math.floor(H * DPR);
  cx.setTransform(DPR, 0, 0, DPR, 0, 0);

  // Skip re-seeding particles when only mobile browser chrome height shifts vertically
  if (P.length && Math.abs(W - prevW) < 40) return;

  const coarse = matchMedia('(pointer:coarse)').matches || W < 700;
  const areaCount = Math.round((W * H) / (coarse ? 13500 : 7800));
  const count = Math.max(coarse ? 32 : 70, Math.min(240, areaCount));
  P = Array.from({ length: count }, makeParticle);
}

function onMove(nx, ny) {
  if (prevMx !== null) {
    mvx = Math.max(-45, Math.min(45, nx - prevMx));
    mvy = Math.max(-45, Math.min(45, ny - prevMy));
  }
  prevMx = mx = nx;
  prevMy = my = ny;
  mouseActive = true;
}

function onLeave() {
  mouseActive = false;
  prevMx = prevMy = null;
  mvx = mvy = 0;
}

addEventListener('resize', sz);
addEventListener('mousemove', e => onMove(e.clientX, e.clientY), { passive: true });
addEventListener('mouseleave', onLeave);
addEventListener('touchmove', e => { const h = e.touches[0]; if (h) onMove(h.clientX, h.clientY) }, { passive: true });
addEventListener('touchend', onLeave);

addEventListener('click', e => {
  const bx = e.clientX, by = e.clientY, radius = 220;
  for (let i = 0; i < P.length; i++) {
    const p = P[i];
    const dx = p.x - bx, dy = p.y - by;
    const d = Math.hypot(dx, dy);
    if (d < radius && d > 0.5) {
      const falloff = Math.pow(1 - d / radius, 1.35);
      const impulse = (11.5 * falloff) / p.mass;
      p.vx += (dx / d) * impulse;
      p.vy += (dy / d) * impulse;
      p.vRot += (Math.random() - .5) * 0.18 * falloff;
    }
  }
});

function draw() {
  t += 0.016;
  cx.clearRect(0, 0, W, H);

  const palette = isDark ? GOOGLE_DARK : GOOGLE_LIGHT;
  const repelR = W < 700 ? 120 : 165;
  const cursorSpeed = Math.hypot(mvx, mvy);
  const pad = 28;

  cx.lineCap = 'round';

  for (let i = 0; i < P.length; i++) {
    const p = P[i];

    // Weightless zero-gravity drift with gentle sinusoidal float
    const targetVx = p.baseVx + Math.sin(t * 0.55 + p.phase) * 0.14;
    const targetVy = p.baseVy + Math.cos(t * 0.48 + p.phase * 1.3) * 0.14;
    p.vx += (targetVx - p.vx) * 0.032;
    p.vy += (targetVy - p.vy) * 0.032;
    p.vRot += (p.baseVRot - p.vRot) * 0.035;

    // Dynamic velocity burst & radial dispersal near cursor
    if (mouseActive) {
      const dx = p.x - mx, dy = p.y - my;
      const d = Math.hypot(dx, dy);
      if (d < repelR && d > 0.5) {
        const falloff = Math.pow(1 - d / repelR, 1.45);
        const nx = dx / d, ny = dy / d;
        const burst = (1.15 + cursorSpeed * 0.18) * falloff / p.mass;

        p.vx += nx * burst + mvx * 0.13 * falloff / p.mass;
        p.vy += ny * burst + mvy * 0.13 * falloff / p.mass;
        p.vRot += (dx * mvy - dy * mvx) * 0.00022 * falloff;
      }
    }

    // Clamp max burst speed for smooth motion
    const spd = Math.hypot(p.vx, p.vy);
    if (spd > 16) {
      p.vx = (p.vx / spd) * 16;
      p.vy = (p.vy / spd) * 16;
    }

    p.x += p.vx;
    p.y += p.vy;
    p.rot += p.vRot;

    // Seamless zero-gravity screen wrapping
    if (p.x < -pad) p.x = W + pad;
    else if (p.x > W + pad) p.x = -pad;
    if (p.y < -pad) p.y = H + pad;
    else if (p.y > H + pad) p.y = -pad;

    const col = palette[p.colIdx];
    cx.globalAlpha = p.alpha;

    if (p.kind === 'pill') {
      // Subtle elongation during high-velocity bursts
      const stretch = p.len + Math.min(10, spd * 1.1);
      const lx = Math.cos(p.rot) * stretch * 0.5;
      const ly = Math.sin(p.rot) * stretch * 0.5;
      cx.strokeStyle = col;
      cx.lineWidth = p.r * 1.15;
      cx.beginPath();
      cx.moveTo(p.x - lx, p.y - ly);
      cx.lineTo(p.x + lx, p.y + ly);
      cx.stroke();
    } else {
      cx.fillStyle = col;
      cx.beginPath();
      cx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      cx.fill();
    }
  }

  mvx *= 0.82;
  mvy *= 0.82;
  cx.globalAlpha = 1;
  requestAnimationFrame(draw);
}
requestAnimationFrame(draw);
