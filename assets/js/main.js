/* ============================================================
   YOUFIT FLORIDA — Main JS
   - Lenis smooth scroll
   - GSAP + ScrollTrigger animations
   - Canvas parallax background
   - Custom cursor
   - Locations render + search + filter
   - Testimonial rotator
============================================================ */

// ============================================================
// LOADER
// ============================================================
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader')?.classList.add('hide');
    initHeroAnimations();
  }, 1400);
});

// ============================================================
// CUSTOM CURSOR
// ============================================================
const cursor = document.getElementById('cursor');
const cursorDot = document.getElementById('cursorDot');
let mouseX = 0, mouseY = 0, curX = 0, curY = 0;

if (window.matchMedia('(min-width: 901px)').matches) {
  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursorDot.style.left = mouseX + 'px';
    cursorDot.style.top = mouseY + 'px';
  });

  function animateCursor() {
    curX += (mouseX - curX) * 0.18;
    curY += (mouseY - curY) * 0.18;
    cursor.style.left = curX + 'px';
    cursor.style.top = curY + 'px';
    requestAnimationFrame(animateCursor);
  }
  animateCursor();

  document.querySelectorAll('a, button, .filter, .tier, .loc-card, .training-card, .class-row').forEach(el => {
    el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
  });
}

// ============================================================
// LENIS SMOOTH SCROLL
// ============================================================
const lenis = new Lenis({
  duration: 1.2,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  smoothWheel: true,
  smoothTouch: false
});

function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

// ============================================================
// GSAP + SCROLLTRIGGER
// ============================================================
gsap.registerPlugin(ScrollTrigger);

// Sync GSAP with Lenis
lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add((time) => { lenis.raf(time * 1000); });
gsap.ticker.lagSmoothing(0);

// ============================================================
// NAV scroll state
// ============================================================
const nav = document.getElementById('nav');
ScrollTrigger.create({
  start: 100,
  end: 99999,
  onUpdate: (self) => {
    if (self.direction === 1 && window.scrollY > 200) {
      nav.classList.add('scrolled');
    }
  }
});
lenis.on('scroll', ({ scroll }) => {
  if (scroll > 60) nav.classList.add('scrolled');
  else nav.classList.remove('scrolled');
});

// ============================================================
// MOBILE BURGER
// ============================================================
const burger = document.getElementById('burger');
const mobileMenu = document.getElementById('mobileMenu');
burger?.addEventListener('click', () => {
  burger.classList.toggle('open');
  mobileMenu.classList.toggle('open');
});
mobileMenu?.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    burger.classList.remove('open');
    mobileMenu.classList.remove('open');
  });
});

// ============================================================
// SMOOTH ANCHOR SCROLLING
// ============================================================
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', (e) => {
    const target = link.getAttribute('href');
    if (target === '#' || target.length < 2) return;
    const el = document.querySelector(target);
    if (!el) return;
    e.preventDefault();
    lenis.scrollTo(el, { offset: -80, duration: 1.6 });
  });
});

// ============================================================
// HERO ANIMATIONS
// ============================================================
function initHeroAnimations() {
  // Split title lines
  gsap.to('.hero-title .line > span', {
    y: 0,
    duration: 1.1,
    ease: 'power4.out',
    stagger: 0.12,
    delay: 0.1
  });

  // Hero sub
  gsap.from('.hero-sub', {
    y: 30,
    opacity: 0,
    duration: 1,
    ease: 'power3.out',
    delay: 0.6
  });

  // Hero CTAs
  gsap.from('.hero-ctas > *', {
    y: 30,
    opacity: 0,
    duration: 0.8,
    ease: 'power3.out',
    stagger: 0.15,
    delay: 0.8
  });

  // Hero stats
  gsap.from('.stat', {
    y: 30,
    opacity: 0,
    duration: 0.8,
    ease: 'power3.out',
    stagger: 0.1,
    delay: 1.1
  });

  // Count-up stats
  document.querySelectorAll('.stat-num[data-count]').forEach(el => {
    const target = parseInt(el.dataset.count);
    const suffix = el.textContent.includes('+') ? '+' : (el.textContent.includes('/') ? '/7' : '');
    const prefix = el.textContent.includes('$') ? '$' : '';
    const isComma = target >= 100;
    const obj = { v: 0 };
    gsap.to(obj, {
      v: target,
      duration: 2,
      ease: 'power2.out',
      delay: 1.3,
      onUpdate: () => {
        const display = isComma ? Math.floor(obj.v) + '+' : prefix + Math.floor(obj.v) + suffix;
        el.textContent = display;
      }
    });
  });

  // Hero parallax background
  gsap.to('#heroBg', {
    yPercent: 30,
    ease: 'none',
    scrollTrigger: {
      trigger: '.hero',
      start: 'top top',
      end: 'bottom top',
      scrub: true
    }
  });
}

// ============================================================
// FADE-UP ON SCROLL (for data-fade elements)
// immediateRender:false so elements stay visible until the trigger fires
// (otherwise GSAP sets opacity:0 globally and content is invisible until scrolled to).
// ============================================================
gsap.utils.toArray('[data-fade]').forEach((el) => {
  gsap.from(el, {
    y: 50,
    opacity: 0,
    duration: 1.1,
    ease: 'power3.out',
    immediateRender: false,
    scrollTrigger: {
      trigger: el,
      start: 'top 92%',
      toggleActions: 'play none none none',
      once: true
    }
  });
});

// ============================================================
// TRAINING CARDS — staggered reveal
// ============================================================
gsap.from('.training-card', {
  y: 80,
  opacity: 0,
  duration: 1,
  ease: 'power3.out',
  stagger: 0.15,
  immediateRender: false,
  scrollTrigger: {
    trigger: '.training-grid',
    start: 'top 80%',
    toggleActions: 'play none none none',
    once: true
  }
});

// ============================================================
// CLASS ROWS — slide reveal
// ============================================================
gsap.utils.toArray('.class-row').forEach((row) => {
  gsap.from(row, {
    x: -40,
    opacity: 0,
    duration: 0.8,
    ease: 'power3.out',
    immediateRender: false,
    scrollTrigger: {
      trigger: row,
      start: 'top 92%',
      toggleActions: 'play none none none',
      once: true
    }
  });
});

// ============================================================
// TIER CARDS — lift on enter
// ============================================================
gsap.from('.tier', {
  y: 80,
  opacity: 0,
  duration: 1.1,
  ease: 'power3.out',
  stagger: 0.15,
  immediateRender: false,
  scrollTrigger: {
    trigger: '.tier-grid',
    start: 'top 85%',
    toggleActions: 'play none none none',
    once: true
  }
});

// ============================================================
// PARALLAX ON DISPLAY HEADINGS
// ============================================================
gsap.utils.toArray('.display').forEach(el => {
  gsap.fromTo(el,
    { y: 60, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration: 1.2,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 88%',
        toggleActions: 'play none none none',
        once: true
      }
    }
  );
});

// ============================================================
// LOCATIONS — render
// ============================================================
function renderLocations(filter = 'all', query = '') {
  const grid = document.getElementById('locGrid');
  const countEl = document.getElementById('locCount');
  if (!grid) return;

  const q = query.trim().toLowerCase();
  const filtered = YOUFIT_LOCATIONS.filter(loc => {
    const matchesRegion = filter === 'all' || loc.region === filter;
    const matchesQuery = !q ||
      loc.name.toLowerCase().includes(q) ||
      loc.city.toLowerCase().includes(q) ||
      loc.address.toLowerCase().includes(q);
    return matchesRegion && matchesQuery;
  });

  countEl.textContent = filtered.length;
  grid.innerHTML = filtered.map((loc, i) => `
    <article class="loc-card" data-region="${loc.region}" style="--i:${i}">
      <h3>${loc.name}</h3>
      <p class="loc-addr">${loc.address}</p>
      <div class="loc-meta">
        <span class="loc-badge">Open 24/7</span>
        ${loc.amenities.includes('pb') ? '<span class="loc-badge pb">Pickleball</span>' : ''}
        ${loc.amenities.includes('sgt') ? '<span class="loc-badge sgt">SGT</span>' : ''}
      </div>
      <div class="loc-actions">
        <a href="#join">Join Now</a>
        <a href="#">Free Pass</a>
      </div>
    </article>
  `).join('');

  // Animate in (immediateRender:false so cards are visible before scroll)
  gsap.from('.loc-card', {
    y: 30,
    opacity: 0,
    duration: 0.6,
    ease: 'power3.out',
    stagger: 0.04,
    immediateRender: false,
    clearProps: 'all'
  });
}

// Location search + filter
document.querySelectorAll('.filter').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const region = btn.dataset.region;
    const query = document.getElementById('locSearch').value;
    renderLocations(region, query);
  });
});

document.getElementById('locSearch')?.addEventListener('input', (e) => {
  const activeRegion = document.querySelector('.filter.active')?.dataset.region || 'all';
  renderLocations(activeRegion, e.target.value);
});

// Initial render
renderLocations();

// ============================================================
// TESTIMONIAL ROTATOR
// ============================================================
const quotes = document.querySelectorAll('.quote');
let quoteIdx = 0;
setInterval(() => {
  quotes[quoteIdx].classList.remove('active');
  quoteIdx = (quoteIdx + 1) % quotes.length;
  quotes[quoteIdx].classList.add('active');
}, 5500);

// ============================================================
// CANVAS PARALLAX BACKGROUND
// ============================================================
class ParallaxEngine {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.shapes = [];
    this.scrollY = 0;
    this.targetScrollY = 0;
    this.lerp = 0.06;
    this.resize();
    this.initShapes();
    this.bind();
    this.start();
  }

  resize() {
    this.w = this.canvas.width = window.innerWidth * window.devicePixelRatio;
    this.h = this.canvas.height = window.innerHeight * window.devicePixelRatio;
    this.canvas.style.width = window.innerWidth + 'px';
    this.canvas.style.height = window.innerHeight + 'px';
    this.ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
  }

  initShapes() {
    this.shapes = [];
    const palette = [
      'rgba(255, 90, 31, 0.18)',
      'rgba(138, 43, 226, 0.10)',
      'rgba(255, 206, 77, 0.06)',
      'rgba(255, 255, 255, 0.04)'
    ];
    const count = 28;
    for (let i = 0; i < count; i++) {
      const depth = Math.random();
      this.shapes.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight * 2,
        size: 30 + Math.random() * 180 * depth,
        color: palette[Math.floor(Math.random() * palette.length)],
        type: Math.random() > 0.5 ? 'circle' : 'ring',
        depth,
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.002
      });
    }
  }

  bind() {
    window.addEventListener('resize', () => { this.resize(); this.initShapes(); });
    window.addEventListener('scroll', () => {
      this.targetScrollY = window.scrollY;
    }, { passive: true });
  }

  start() {
    const loop = () => {
      this.update();
      this.draw();
      requestAnimationFrame(loop);
    };
    loop();
  }

  update() {
    this.scrollY += (this.targetScrollY - this.scrollY) * this.lerp;
    this.shapes.forEach(s => {
      s.rotation += s.rotSpeed;
    });
  }

  draw() {
    const ctx = this.ctx;
    const w = window.innerWidth;
    const h = window.innerHeight;

    // BG gradient
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, '#0a0a0a');
    grad.addColorStop(0.5, '#0f0a08');
    grad.addColorStop(1, '#0a0a0a');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Grid lines
    ctx.strokeStyle = 'rgba(255, 90, 31, 0.03)';
    ctx.lineWidth = 1;
    const gridSize = 80;
    for (let x = 0; x < w; x += gridSize) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = 0; y < h; y += gridSize) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    // Shapes
    this.shapes.forEach(s => {
      const parallaxOffset = this.scrollY * s.depth * 0.4;
      let y = ((s.y - parallaxOffset) % (h * 3) + h * 3) % (h * 3) - h;
      const x = s.x;
      const size = s.size;

      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(s.rotation);

      ctx.fillStyle = s.color;
      ctx.strokeStyle = s.color;
      ctx.lineWidth = 1;

      if (s.type === 'circle') {
        ctx.beginPath();
        ctx.arc(0, 0, size / 2, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.arc(0, 0, size / 2, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();
    });

    // Constellation lines between close shapes
    ctx.strokeStyle = 'rgba(255, 90, 31, 0.06)';
    ctx.lineWidth = 1;
    for (let i = 0; i < this.shapes.length; i++) {
      for (let j = i + 1; j < this.shapes.length; j++) {
        const a = this.shapes[i];
        const b = this.shapes[j];
        const ax = a.x;
        const ay = ((a.y - this.scrollY * a.depth * 0.4) % (h * 3) + h * 3) % (h * 3) - h;
        const bx = b.x;
        const by = ((b.y - this.scrollY * b.depth * 0.4) % (h * 3) + h * 3) % (h * 3) - h;
        const dx = ax - bx;
        const dy = ay - by;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 240) {
          ctx.globalAlpha = 1 - dist / 240;
          ctx.beginPath();
          ctx.moveTo(ax, ay);
          ctx.lineTo(bx, by);
          ctx.stroke();
        }
      }
    }
    ctx.globalAlpha = 1;
  }
}

// Init parallax
const parallaxCanvas = document.getElementById('parallax');
if (parallaxCanvas) new ParallaxEngine(parallaxCanvas);

// ============================================================
// RESIZE — recalc parallax
// ============================================================
window.addEventListener('resize', () => {
  ScrollTrigger.refresh();
});

// ============================================================
// CONSOLE EASTER EGG
// ============================================================
console.log('%cYOUFIT FLORIDA — built by Verstige', 'color:#ff5a1f;font-size:18px;font-weight:bold;');
console.log('%cA premium concept site for review.', 'color:#a3a3a3;font-size:12px;');