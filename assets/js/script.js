// ============ Footer year ============
document.getElementById('year').textContent = new Date().getFullYear();

// ============ Mobile nav toggle ============
const navToggle = document.getElementById('nav-toggle');
const nav = document.getElementById('site-nav');
if (navToggle && nav) {
  navToggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
}

// ============ Nav link scrolling ============
document.querySelectorAll('.nav-link').forEach(btn => {
  btn.addEventListener('click', () => {
    const target = document.querySelector(btn.dataset.target);
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    nav.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

// ============ Boot typing effect ============
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const cmdEl = document.getElementById('whoami-cmd');
const heroOutput = document.getElementById('hero-output');

function typeText(el, text, speed, onDone) {
  if (prefersReducedMotion) {
    el.textContent = text;
    el.classList.add('done');
    if (onDone) onDone();
    return;
  }
  let i = 0;
  el.textContent = '';
  const interval = setInterval(() => {
    el.textContent += text[i];
    i++;
    if (i >= text.length) {
      clearInterval(interval);
      el.classList.add('done');
      if (onDone) onDone();
    }
  }, speed);
}

window.addEventListener('DOMContentLoaded', () => {
  if (cmdEl) {
    setTimeout(() => {
      typeText(cmdEl, 'whoami', 90);
    }, prefersReducedMotion ? 0 : 800);
  }
  if (prefersReducedMotion && heroOutput) {
    heroOutput.style.opacity = '1';
    heroOutput.style.transform = 'none';
    heroOutput.style.animation = 'none';
  }
});

// ============ Scroll-reveal for sections ============
const revealTargets = document.querySelectorAll('.section, .motd-box, .project-card, .stat-card');
if ('IntersectionObserver' in window && !prefersReducedMotion) {
  revealTargets.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(16px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  });

  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'none';
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealTargets.forEach(el => io.observe(el));
}

// ============ Active nav highlight ============
const sections = ['about', 'skills', 'projects', 'ctf', 'contact']
  .map(id => document.getElementById(id))
  .filter(Boolean);

if ('IntersectionObserver' in window && sections.length) {
  const navMap = {};
  document.querySelectorAll('.nav-link').forEach(btn => {
    navMap[btn.dataset.target.replace('#', '')] = btn;
  });

  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      const link = navMap[entry.target.id];
      if (!link) return;
      if (entry.isIntersecting) {
        document.querySelectorAll('.nav-link').forEach(b => b.style.color = '');
        link.style.color = 'var(--red)';
      }
    });
  }, { threshold: 0.5 });

  sections.forEach(s => navObserver.observe(s));
}
