(() => {
  // ── Nav scroll state ───────────────────────────────────────────────
  const nav = document.querySelector('nav');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });

  // ── Hero entrance sequence ─────────────────────────────────────────
  const heroEls = document.querySelectorAll('.reveal-hero');
  heroEls.forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    setTimeout(() => {
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    }, 300 + i * 140);
  });

  // ── Section reveal on scroll ───────────────────────────────────────
  const reveals = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

  reveals.forEach((el, i) => {
    el.style.transitionDelay = `${(i % 5) * 70}ms`;
    io.observe(el);
  });

  // ── Hero parallax on mouse ─────────────────────────────────────────
  const heroContent = document.querySelector('.hero-inner');
  document.addEventListener('mousemove', e => {
    if (window.scrollY > window.innerHeight * 0.5 || !heroContent) return;
    const cx = (e.clientX / window.innerWidth  - 0.5) * 2;
    const cy = (e.clientY / window.innerHeight - 0.5) * 2;
    heroContent.style.transform = `translate(${cx * 5}px, ${cy * 3}px)`;
  }, { passive: true });

  // ── Kardashev progress bar animate ────────────────────────────────
  const kbar = document.querySelector('.kbar-fill');
  if (kbar) {
    const kio = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) {
        setTimeout(() => kbar.style.width = kbar.dataset.width, 200);
        kio.disconnect();
      }
    }, { threshold: 0.5 });
    kio.observe(kbar);
  }

  // ── Glitch title effect ────────────────────────────────────────────
  const glitch = document.querySelector('.glitch');
  if (glitch) {
    const original = glitch.textContent;
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#@$%';
    let interval;

    glitch.addEventListener('mouseenter', () => {
      let iter = 0;
      clearInterval(interval);
      interval = setInterval(() => {
        glitch.textContent = original
          .split('')
          .map((c, i) => {
            if (i < iter) return original[i];
            return c === ' ' ? ' ' : chars[Math.floor(Math.random() * chars.length)];
          })
          .join('');
        if (iter >= original.length) clearInterval(interval);
        iter += 1.5;
      }, 40);
    });

    glitch.addEventListener('mouseleave', () => {
      clearInterval(interval);
      glitch.textContent = original;
    });
  }
})();
