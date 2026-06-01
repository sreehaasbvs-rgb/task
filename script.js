/* ============================================
   CAMPUS COMPASS – JavaScript Interactions
   Amrita Amaravati Fresher Guide 2026
   ============================================ */

'use strict';

// ===== PARTICLES SYSTEM =====
function createParticles() {
  const container = document.getElementById('particles');
  if (!container) return;
  const count = window.innerWidth < 768 ? 20 : 40;
  for (let i = 0; i < count; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = Math.random() * 3 + 1;
    const left = Math.random() * 100;
    const duration = Math.random() * 15 + 10;
    const delay = Math.random() * 10;
    const drift = (Math.random() - 0.5) * 200;
    p.style.cssText = `
      left: ${left}%;
      width: ${size}px;
      height: ${size}px;
      animation-duration: ${duration}s;
      animation-delay: -${delay}s;
      --drift: ${drift}px;
      opacity: ${Math.random() * 0.5 + 0.2};
      background: ${Math.random() > 0.5 ? 'rgba(249,115,22,0.6)' : 'rgba(147,197,253,0.5)'};
    `;
    container.appendChild(p);
  }
}

// ===== NAVBAR =====
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const hamburger = document.getElementById('hamburger');
  const navLinksList = document.getElementById('navLinks');

  // Scroll handling
  let lastScroll = 0;
  window.addEventListener('scroll', () => {
    const currentScroll = window.scrollY;
    if (currentScroll > 80) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    lastScroll = currentScroll;
  }, { passive: true });

  // Active link on scroll
  const sections = document.querySelectorAll('section[id]');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === '#' + entry.target.id) {
            link.classList.add('active');
          }
        });
      }
    });
  }, { rootMargin: '-40% 0px -40% 0px' });

  sections.forEach(section => observer.observe(section));

  // Smooth scroll for nav links
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.querySelector(link.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        // Close mobile menu
        navLinksList.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
      }
    });
  });

  // Hamburger menu
  hamburger.addEventListener('click', () => {
    const isOpen = navLinksList.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', String(isOpen));
  });

  // Close menu when clicking outside
  document.addEventListener('click', (e) => {
    if (!navbar.contains(e.target)) {
      navLinksList.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
    }
  });
}

// ===== REVEAL ON SCROLL =====
function initReveal() {
  const reveals = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Stagger delay for children
        const delay = Array.from(entry.target.parentNode.children)
          .filter(el => el.classList.contains('reveal'))
          .indexOf(entry.target) * 80;
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, delay);
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.08,
    rootMargin: '0px 0px -50px 0px'
  });

  reveals.forEach(el => revealObserver.observe(el));
}

// ===== COUNTER ANIMATION =====
function animateCounter(el, target, duration = 2000) {
  let start = 0;
  const step = target / (duration / 16);
  const timer = setInterval(() => {
    start += step;
    if (start >= target) {
      el.textContent = target.toLocaleString() + (target === 100 ? '%' : target > 1000 ? '+' : '+');
      clearInterval(timer);
    } else {
      el.textContent = Math.floor(start).toLocaleString();
    }
  }, 16);
}

function initCounters() {
  const counters = document.querySelectorAll('.stat-number[data-target]');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = parseInt(entry.target.dataset.target);
        animateCounter(entry.target, target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(counter => counterObserver.observe(counter));
}

// ===== FAQ TOGGLE =====
function toggleFaq(id) {
  const item = document.getElementById(id);
  if (!item) return;
  const btn = item.querySelector('.faq-question');
  const isOpen = item.classList.toggle('open');
  btn.setAttribute('aria-expanded', String(isOpen));
}

// ===== BACK TO TOP =====
function initBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;
  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  }, { passive: true });
}

// ===== SMOOTH SECTION TRANSITIONS =====
function initSmoothLinks() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    if (anchor.classList.contains('nav-link')) return; // handled elsewhere
    anchor.addEventListener('click', function(e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}

// ===== CARD TILT EFFECT =====
function initTilt() {
  const cards = document.querySelectorAll('.preview-card, .tip-card, .club-card, .tool-card, .testimonial-card');
  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      if (window.innerWidth < 768) return;
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const tiltX = ((y - centerY) / centerY) * 5;
      const tiltY = ((x - centerX) / centerX) * -5;
      card.style.transform = `translateY(-8px) perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}

// ===== FLOATING BACKGROUND ANIMATION =====
function initFloatingIcons() {
  const icons = ['💻', '🚀', '📱', '⚡', '🎓', '💡', '🔧', '🌟', '📚', '🤖'];
  const hero = document.querySelector('.hero');
  if (!hero || window.innerWidth < 1024) return;

  icons.forEach((icon, i) => {
    const el = document.createElement('div');
    el.textContent = icon;
    el.style.cssText = `
      position: absolute;
      font-size: ${Math.random() * 16 + 16}px;
      top: ${Math.random() * 80 + 10}%;
      left: ${Math.random() * 85 + 5}%;
      opacity: 0.06;
      pointer-events: none;
      animation: floatIcon ${Math.random() * 8 + 6}s ease-in-out infinite;
      animation-delay: -${Math.random() * 6}s;
      z-index: 0;
      user-select: none;
    `;
    hero.appendChild(el);
  });
}

// Add keyframe for floating icons dynamically
const styleEl = document.createElement('style');
styleEl.textContent = `
  @keyframes floatIcon {
    0%, 100% { transform: translateY(0px) rotate(0deg); }
    33% { transform: translateY(-20px) rotate(5deg); }
    66% { transform: translateY(10px) rotate(-5deg); }
  }
`;
document.head.appendChild(styleEl);

// ===== TYPING EFFECT FOR HERO =====
function initTypingEffect() {
  const texts = [
    'Your First Friend at Amrita Amaravati 🧭',
    'Where Your Success Story Begins 🚀',
    'Navigate Campus Life with Confidence 🎓',
    'Your Complete Fresher Survival Guide 📚'
  ];
  // Just a subtle cursor effect, not full retype to preserve SEO
  const cursor = document.createElement('span');
  cursor.style.cssText = `
    display: inline-block;
    width: 3px;
    height: 1em;
    background: var(--accent);
    margin-left: 4px;
    vertical-align: middle;
    animation: blink 1s step-end infinite;
  `;
  const blink = document.createElement('style');
  blink.textContent = '@keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }';
  document.head.appendChild(blink);
}

// ===== PROGRESS BAR ON SCROLL =====
function initProgressBar() {
  const bar = document.createElement('div');
  bar.id = 'progress-bar';
  bar.style.cssText = `
    position: fixed;
    top: 0; left: 0;
    height: 3px;
    background: linear-gradient(90deg, #f97316, #fbbf24, #f97316);
    background-size: 200% 100%;
    animation: progressShimmer 2s linear infinite;
    z-index: 9999;
    transition: width 0.1s linear;
    width: 0%;
  `;
  document.body.prepend(bar);

  const shimmer = document.createElement('style');
  shimmer.textContent = '@keyframes progressShimmer { 0%{background-position:0% 0%} 100%{background-position:200% 0%} }';
  document.head.appendChild(shimmer);

  window.addEventListener('scroll', () => {
    const total = document.documentElement.scrollHeight - window.innerHeight;
    const progress = (window.scrollY / total) * 100;
    bar.style.width = progress + '%';
  }, { passive: true });
}

// ===== TOOLTIP for branch tags =====
function initBranchTooltips() {
  const tooltips = {
    'B.Tech CSE': 'B.Tech Computer Science & Engineering – Core algorithms, systems & software engineering',
    'B.Tech CSE (Artificial Intelligence)': 'Specialised AI – Machine Learning, Deep Learning, NLP & Computer Vision',
    'B.Tech ECE': 'B.Tech Electronics & Communication Engineering – Signals, VLSI, Wireless & IoT',
    'B.Tech CCE': 'B.Tech Computer & Communication Engineering – Networking, Cloud & Systems Engineering',
    'B.Tech AI & Data Science': 'B.Tech Artificial Intelligence and Data Science – Data Engineering, AI Pipelines & BI',
    'B.Tech CSE (Quantum Computing)': 'Pioneering program in Quantum Algorithms, Cryptography & Quantum ML',
    'M.Sc. Data Science': 'M.Sc. Data Science – Statistical modelling, Big Data & Machine Learning',
    'MBA': 'Master of Business Administration – Leadership, Strategy & Entrepreneurship',
  };

  document.querySelectorAll('.branch-tag').forEach(tag => {
    const text = tag.textContent.trim();
    if (tooltips[text]) {
      tag.setAttribute('title', tooltips[text]);
      tag.style.cursor = 'help';
    }
  });
}

// ===== SEARCH/HIGHLIGHT Tool Cards =====
function initToolSearch() {
  // Add subtle glow on tool cards when focused via keyboard
  document.querySelectorAll('.tool-card').forEach(card => {
    card.addEventListener('focus', () => {
      card.style.outline = '2px solid rgba(249, 115, 22, 0.6)';
      card.style.outlineOffset = '2px';
    });
    card.addEventListener('blur', () => {
      card.style.outline = '';
      card.style.outlineOffset = '';
    });
  });
}

// ===== SECTION ENTRANCE ANIMATIONS =====
function addSectionGlows() {
  const sections = document.querySelectorAll('.section');
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.setProperty('--section-opacity', '1');
      }
    });
  }, { threshold: 0.1 });
  sections.forEach(s => sectionObserver.observe(s));
}

// ===== MOBILE DETECTION =====
function isMobile() {
  return window.innerWidth < 768;
}

// ===== EASTER EGG =====
let konamiCode = [];
const konamiSequence = [38,38,40,40,37,39,37,39,66,65];
document.addEventListener('keydown', (e) => {
  konamiCode.push(e.keyCode);
  if (konamiCode.length > 10) konamiCode.shift();
  if (JSON.stringify(konamiCode) === JSON.stringify(konamiSequence)) {
    showEasterEgg();
  }
});

function showEasterEgg() {
  const overlay = document.createElement('div');
  overlay.style.cssText = `
    position: fixed; inset: 0; z-index: 99999;
    background: rgba(0,0,0,0.9);
    display: flex; align-items: center; justify-content: center;
    flex-direction: column; gap: 20px;
    animation: fadeIn 0.3s ease;
  `;
  overlay.innerHTML = `
    <div style="font-size: 4rem;">🎓🚀✨</div>
    <h2 style="font-family: Outfit, sans-serif; color: #f97316; font-size: 2rem; text-align: center;">
      You found the Easter Egg!
    </h2>
    <p style="font-family: Inter, sans-serif; color: #94a3b8; text-align: center; max-width: 400px;">
      Congratulations, future Amritan! Your curiosity will take you far. See you at Amaravati! 🌟
    </p>
    <button onclick="this.parentElement.remove()" style="
      padding: 12px 28px;
      background: linear-gradient(135deg, #f97316, #fbbf24);
      color: white; border: none; border-radius: 12px;
      font-size: 1rem; font-weight: 700; cursor: pointer;
      font-family: Outfit, sans-serif;
    ">Back to Guide 🧭</button>
  `;
  document.body.appendChild(overlay);
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) overlay.remove();
  });
}

// ===== SYLLABUS TABS =====
function initSyllabusTabs() {
  const tabs = document.querySelectorAll('.syl-tab');
  const panels = document.querySelectorAll('.syl-panel');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      // Remove active from all tabs and panels
      tabs.forEach(t => t.classList.remove('active'));
      panels.forEach(p => p.classList.remove('active'));

      // Activate clicked tab
      tab.classList.add('active');

      // Activate corresponding panel
      const targetId = tab.getAttribute('data-target');
      const target = document.getElementById(targetId);
      if (target) {
        target.classList.add('active');
      }
    });
  });
}

// ===== INITIALIZE ALL =====
document.addEventListener('DOMContentLoaded', () => {
  createParticles();
  initNavbar();
  initReveal();
  initCounters();
  initBackToTop();
  initSmoothLinks();
  initTilt();
  initFloatingIcons();
  initProgressBar();
  initBranchTooltips();
  initToolSearch();
  addSectionGlows();
  initSyllabusTabs();

  // Expose FAQ toggle globally
  window.toggleFaq = toggleFaq;

  // Log welcome message
  console.log(`%c
   🧭 Campus Compass – Amrita Amaravati 2026
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   Built with ❤️ for incoming freshers
   Try the Konami Code for a surprise! ↑↑↓↓←→←→BA
  `, 'color: #f97316; font-size: 14px; font-family: monospace;');
});

// Handle window resize
let resizeTimer;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    // Reinitialize particles on major resize
    const container = document.getElementById('particles');
    if (container) {
      container.innerHTML = '';
      createParticles();
    }
  }, 300);
}, { passive: true });
