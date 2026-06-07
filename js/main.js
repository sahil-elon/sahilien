// Nav scroll effect
const nav = document.querySelector('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

// Reveal on scroll
const reveals = document.querySelectorAll('.reveal');
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

reveals.forEach((el, i) => {
  el.style.transitionDelay = `${(i % 4) * 80}ms`;
  io.observe(el);
});

// Mobile nav toggle
const menuBtn = document.querySelector('.nav-menu-btn');
const navLinks = document.querySelector('.nav-links');
if (menuBtn) {
  menuBtn.addEventListener('click', () => {
    navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
    navLinks.style.flexDirection = 'column';
    navLinks.style.position = 'absolute';
    navLinks.style.top = '70px';
    navLinks.style.right = '2rem';
    navLinks.style.background = 'rgba(6, 13, 24, 0.97)';
    navLinks.style.padding = '1.5rem';
    navLinks.style.borderRadius = '8px';
    navLinks.style.border = '1px solid rgba(59,130,246,0.15)';
  });
}

// Parallax hero on mouse move
const hero = document.getElementById('hero');
const heroContent = document.querySelector('.hero-content');
const neblaBlobs = document.querySelectorAll('.nebula-blob');

document.addEventListener('mousemove', (e) => {
  if (window.scrollY > window.innerHeight) return;
  const cx = (e.clientX / window.innerWidth - 0.5) * 2;
  const cy = (e.clientY / window.innerHeight - 0.5) * 2;

  heroContent.style.transform = `translate(${cx * 6}px, ${cy * 4}px)`;
  neblaBlobs.forEach((b, i) => {
    const d = (i + 1) * 8;
    b.style.transform = `translate(${cx * d}px, ${cy * d * 0.6}px)`;
  });
}, { passive: true });
