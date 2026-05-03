/* ================================================
   SUPERPRIME — O MERCADO VIVO
   script.js
   ================================================ */

/* ── 1. TIME-BASED ADAPTIVE THEME ── */
(function () {
  const h = new Date().getHours();
  let theme = 'night';
  if (h >= 6  && h < 12) theme = 'morning';
  else if (h >= 12 && h < 18) theme = 'afternoon';
  else if (h >= 18 && h < 22) theme = 'evening';
  document.documentElement.setAttribute('data-theme', theme);
})();

/* ── 2. BADGE TYPING EFFECT ── */
(function () {
  const el = document.getElementById('badgeText');
  if (!el) return;
  const msg = '✨ Novo: Entrega em 30 minutos';
  let i = 0;
  const tick = () => { if (i < msg.length) { el.textContent += msg[i++]; setTimeout(tick, 48); } };
  setTimeout(tick, 900);
})();

/* ── 3. CUSTOM CURSOR ── */
const orb  = document.getElementById('cursorOrb');
const ring = document.getElementById('cursorRing');
let mx = 0, my = 0, rx = 0, ry = 0;

document.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  if (orb)  { orb.style.left = mx + 'px'; orb.style.top = my + 'px'; }
  // Aurora spotlight
  const aurora = document.getElementById('auroraBg');
  if (aurora) {
    const px = (mx / window.innerWidth)  * 100;
    const py = (my / window.innerHeight) * 100;
    aurora.style.setProperty('--mx', px + '%');
    aurora.style.setProperty('--my', py + '%');
  }
});

(function ringAnim() {
  rx += (mx - rx) * 0.11;
  ry += (my - ry) * 0.11;
  if (ring) { ring.style.left = rx + 'px'; ring.style.top = ry + 'px'; }
  requestAnimationFrame(ringAnim);
})();

document.addEventListener('mousedown', () => document.body.classList.add('cc'));
document.addEventListener('mouseup',   () => document.body.classList.remove('cc'));

function addHoverClass(selector) {
  document.querySelectorAll(selector).forEach(el => {
    el.addEventListener('mouseenter', () => document.body.classList.add('ch'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('ch'));
  });
}
addHoverClass('a, button, .cat-card, .offer-card, .tcard, .bcard, .htag, .cnav-btn, .cdot');

/* ── 4. PARTICLE BURST ON CLICK ── */
const FOOD = ['✨','⭐','🌟','💚','🍎','🥩','🌿','💫','🔥','🛒','🥑','🍓'];
const pCont = document.getElementById('particles');

document.addEventListener('click', e => {
  if (!pCont) return;
  for (let i = 0; i < 9; i++) {
    const el = document.createElement('div');
    el.className = 'particle';
    const angle = (i / 9) * Math.PI * 2;
    const dist  = 55 + Math.random() * 65;
    el.textContent = FOOD[Math.floor(Math.random() * FOOD.length)];
    el.style.cssText = `
      left:${e.clientX}px; top:${e.clientY}px;
      --px:${Math.cos(angle) * dist}px; --py:${Math.sin(angle) * dist}px;
      animation-delay:${Math.random() * 0.08}s;
      font-size:${0.65 + Math.random() * 0.6}rem;
    `;
    pCont.appendChild(el);
    setTimeout(() => el.remove(), 1100);
  }
});

/* ── 5. MAGNETIC ELEMENTS ── */
document.querySelectorAll('.mag-el').forEach(el => {
  el.addEventListener('mousemove', e => {
    const r  = el.getBoundingClientRect();
    const cx = r.left + r.width  / 2;
    const cy = r.top  + r.height / 2;
    const dx = e.clientX - cx;
    const dy = e.clientY - cy;
    const d  = Math.sqrt(dx * dx + dy * dy);
    const mx = Math.max(r.width, r.height) * 0.75;
    if (d < mx) {
      const s = (1 - d / mx) * 0.28;
      el.style.transform = `translate(${dx * s}px,${dy * s}px)`;
    }
  });
  el.addEventListener('mouseleave', () => { el.style.transform = ''; });
});

/* ── 6. NAVBAR SCROLL ── */
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

window.addEventListener('scroll', () => {
  if (window.scrollY > 40) navbar.classList.add('scrolled');
  else if (!mobileMenu.classList.contains('open')) navbar.classList.remove('scrolled');
}, { passive: true });

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileMenu.classList.toggle('open');
  navbar.classList.add('scrolled');
});
mobileMenu.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
    if (window.scrollY <= 40) navbar.classList.remove('scrolled');
  });
});

/* ── 7. SCROLL REVEAL ── */
const revObs = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('vis'); });
}, { threshold: 0.1, rootMargin: '0px 0px -45px 0px' });

document.querySelectorAll('.reveal-fade').forEach(el => revObs.observe(el));

/* ── 8. ANIMATED COUNTERS ── */
function easeOut(t) { return 1 - Math.pow(1 - t, 3); }

function countUp(el, target, dur = 2000) {
  const start = performance.now();
  (function frame(now) {
    const p = Math.min((now - start) / dur, 1);
    el.textContent = Math.round(easeOut(p) * target).toLocaleString('pt-BR');
    if (p < 1) requestAnimationFrame(frame);
  })(start);
}

const cntObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting && !e.target.dataset.done) {
      e.target.dataset.done = '1';
      countUp(e.target, parseInt(e.target.dataset.target));
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-n').forEach(el => cntObs.observe(el));

/* ── 9. 3D TILT CARDS ── */
document.querySelectorAll('.tilt-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const r  = card.getBoundingClientRect();
    const dx = (e.clientX - r.left  - r.width  / 2) / (r.width  / 2);
    const dy = (e.clientY - r.top   - r.height / 2) / (r.height / 2);
    card.style.transform = `perspective(1000px) rotateX(${-dy * 8}deg) rotateY(${dx * 8}deg) translateZ(8px)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateZ(0)';
  });
});

/* Hero card deeper tilt */
const heroCard = document.getElementById('heroCard');
if (heroCard) {
  const inner = heroCard.querySelector('.hcard-inner');
  heroCard.addEventListener('mousemove', e => {
    const r  = heroCard.getBoundingClientRect();
    const dx = (e.clientX - r.left  - r.width  / 2) / (r.width  / 2);
    const dy = (e.clientY - r.top   - r.height / 2) / (r.height / 2);
    inner.style.transform = `perspective(900px) rotateX(${-dy * 16}deg) rotateY(${dx * 16}deg) translateZ(20px)`;
  });
  heroCard.addEventListener('mouseleave', () => {
    inner.style.transform = 'perspective(900px) rotateX(0) rotateY(0) translateZ(0)';
  });
}

/* ── 10. COUNTDOWN TIMER ── */
(function () {
  const hEl = document.getElementById('cdH');
  const mEl = document.getElementById('cdM');
  const sEl = document.getElementById('cdS');
  if (!hEl) return;
  const p = n => String(n).padStart(2, '0');

  function tick() {
    const now      = new Date();
    const midnight = new Date(); midnight.setHours(24, 0, 0, 0);
    const diff = midnight - now;
    const hh = Math.floor(diff / 3600000);
    const mm = Math.floor((diff % 3600000) / 60000);
    const ss = Math.floor((diff % 60000)   / 1000);
    hEl.textContent = p(hh);
    mEl.textContent = p(mm);
    const prev = sEl.textContent;
    sEl.textContent = p(ss);
    if (prev !== p(ss)) {
      sEl.closest('.cd-block').style.transform = 'scale(1.12)';
      setTimeout(() => { sEl.closest('.cd-block').style.transform = ''; }, 140);
    }
  }
  tick();
  setInterval(tick, 1000);
})();

/* ── 11. CINEMA SLIDER ── */
(function () {
  const track    = document.getElementById('cinemaTrack');
  const fill     = document.getElementById('cinemaFill');
  const dotsWrap = document.getElementById('cinemaDots');
  const prevBtn  = document.getElementById('cPrev');
  const nextBtn  = document.getElementById('cNext');
  if (!track) return;

  const slides = track.querySelectorAll('.cslide');
  const total  = slides.length;
  let cur = 0;
  let auto;

  // Build dots
  slides.forEach((_, i) => {
    const d = document.createElement('div');
    d.className = 'cdot' + (i === 0 ? ' active' : '');
    d.addEventListener('click', () => { go(i); resetAuto(); });
    dotsWrap.appendChild(d);
  });

  function go(idx) {
    cur = ((idx % total) + total) % total;
    track.style.transform = `translateX(-${cur * 100}%)`;
    fill.style.width = `${((cur + 1) / total) * 100}%`;
    dotsWrap.querySelectorAll('.cdot').forEach((d, i) => d.classList.toggle('active', i === cur));
  }

  function resetAuto() {
    clearInterval(auto);
    auto = setInterval(() => go(cur + 1), 5200);
  }

  prevBtn.addEventListener('click', () => { go(cur - 1); resetAuto(); });
  nextBtn.addEventListener('click', () => { go(cur + 1); resetAuto(); });

  // Touch/swipe support
  let tx = 0;
  track.addEventListener('touchstart', e => { tx = e.touches[0].clientX; }, { passive: true });
  track.addEventListener('touchend',   e => {
    const dx = e.changedTouches[0].clientX - tx;
    if (Math.abs(dx) > 50) { go(cur + (dx < 0 ? 1 : -1)); resetAuto(); }
  });

  go(0);
  resetAuto();
})();

/* ── 12. DRAGGABLE CATEGORY SCROLL ── */
(function () {
  const el = document.getElementById('catScroll');
  if (!el) return;
  let down = false, startX, sl;
  el.addEventListener('mousedown', e => {
    down = true; startX = e.pageX - el.offsetLeft; sl = el.scrollLeft;
  });
  el.addEventListener('mouseleave', () => down = false);
  el.addEventListener('mouseup',   () => down = false);
  el.addEventListener('mousemove', e => {
    if (!down) return;
    e.preventDefault();
    el.scrollLeft = sl - (e.pageX - el.offsetLeft - startX) * 1.8;
  });
})();

/* ── 13. ADD TO CART ── */
document.querySelectorAll('.btn-add').forEach(btn => {
  btn.addEventListener('click', function () {
    const orig  = this.textContent;
    const origBg = this.style.background;
    this.textContent = '✅ Adicionado!';
    this.style.background = 'var(--p)';
    this.style.color = '#000';
    setTimeout(() => {
      this.textContent = orig;
      this.style.background = origBg;
      this.style.color = '';
    }, 2200);
  });
});

/* ── 14. NEWSLETTER SUBMIT ── */
const nlForm = document.getElementById('nlForm');
if (nlForm) {
  nlForm.addEventListener('submit', e => {
    e.preventDefault();
    const btn  = nlForm.querySelector('button[type=submit]');
    const orig = btn.textContent;
    btn.textContent = '✅ Cadastrado com sucesso!';
    btn.style.background = '#4CAF50';
    setTimeout(() => {
      btn.textContent  = orig;
      btn.style.background = '';
      nlForm.reset();
    }, 3200);
  });
}

/* ── 15. SMOOTH SCROLL HELPER ── */
function scrollSmooth(sel) {
  const el = document.querySelector(sel);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
