(() => {
  const canvas = document.getElementById('starfield');
  const ctx = canvas.getContext('2d');

  let W, H, stars = [], nebulas = [], shots = [];

  const STAR_COLORS = [
    [255, 255, 255],
    [210, 220, 255],
    [190, 160, 255],
    [255, 245, 210],
    [180, 230, 255],
    [255, 210, 140],
  ];

  const NEBULA_DEFS = [
    { cx: 0.82, cy: 0.08, rx: 0.45, ry: 0.55, rgb: [100, 20, 180], a: 0.13 },
    { cx: 0.05, cy: 0.72, rx: 0.30, ry: 0.38, rgb: [10, 120, 220], a: 0.09 },
    { cx: 0.50, cy: 0.42, rx: 0.22, ry: 0.28, rgb: [80, 20, 160], a: 0.06 },
    { cx: 0.92, cy: 0.88, rx: 0.25, ry: 0.30, rgb: [200, 100, 20], a: 0.05 },
    { cx: 0.20, cy: 0.15, rx: 0.18, ry: 0.22, rgb: [20, 80, 200], a: 0.05 },
  ];

  function rand(a, b) { return a + Math.random() * (b - a); }
  function ri(a, b)   { return Math.floor(rand(a, b + 1)); }

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
    buildNebulas();
  }

  function buildNebulas() {
    nebulas = NEBULA_DEFS.map(d => ({
      x:  d.cx * W,
      y:  d.cy * H,
      rx: d.rx * W,
      ry: d.ry * H,
      rgb: d.rgb,
      a: d.a,
    }));
  }

  function makeStar() {
    const col = STAR_COLORS[ri(0, STAR_COLORS.length - 1)];
    return {
      x:  Math.random() * W,
      y:  Math.random() * H,
      r:  rand(0.15, 1.9),
      a:  rand(0.15, 1.0),
      ts: rand(0.002, 0.014),
      td: Math.random() > 0.5 ? 1 : -1,
      col,
    };
  }

  function makeShot() {
    const ang = rand(12, 42) * Math.PI / 180;
    const spd = rand(10, 22);
    return {
      x:  rand(0.05, 0.75) * W,
      y:  rand(0.02, 0.45) * H,
      vx: Math.cos(ang) * spd,
      vy: Math.sin(ang) * spd,
      len: rand(70, 180),
      life: 1,
      dec:  rand(0.007, 0.02),
    };
  }

  function initStars() {
    stars = Array.from({ length: 460 }, makeStar);
  }

  function drawNebulas() {
    for (const n of nebulas) {
      const R = Math.max(n.rx, n.ry);
      const grd = ctx.createRadialGradient(0, 0, 0, 0, 0, R);
      const [r, g, b] = n.rgb;
      grd.addColorStop(0,   `rgba(${r},${g},${b},${n.a})`);
      grd.addColorStop(0.45,`rgba(${r},${g},${b},${n.a * 0.55})`);
      grd.addColorStop(1,   `rgba(${r},${g},${b},0)`);
      ctx.save();
      ctx.translate(n.x, n.y);
      ctx.scale(n.rx / R, n.ry / R);
      ctx.beginPath();
      ctx.arc(0, 0, R, 0, Math.PI * 2);
      ctx.fillStyle = grd;
      ctx.fill();
      ctx.restore();
    }
  }

  function drawStars() {
    for (const s of stars) {
      s.a += s.ts * s.td;
      if (s.a > 1)    { s.a = 1;    s.td = -1; }
      if (s.a < 0.1)  { s.a = 0.1;  s.td =  1; }

      const [r, g, b] = s.col;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${r},${g},${b},${s.a})`;
      ctx.fill();

      if (s.r > 1.1) {
        const glow = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.r * 4.5);
        glow.addColorStop(0, `rgba(${r},${g},${b},${s.a * 0.35})`);
        glow.addColorStop(1, `rgba(${r},${g},${b},0)`);
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r * 4.5, 0, Math.PI * 2);
        ctx.fillStyle = glow;
        ctx.fill();
      }
    }
  }

  function drawShots() {
    if (Math.random() < 0.004) shots.push(makeShot());
    shots = shots.filter(s => s.life > 0);

    for (const s of shots) {
      const tx = s.x - (s.vx / Math.hypot(s.vx, s.vy)) * s.len;
      const ty = s.y - (s.vy / Math.hypot(s.vx, s.vy)) * s.len;
      const grd = ctx.createLinearGradient(tx, ty, s.x, s.y);
      grd.addColorStop(0, `rgba(255,255,255,0)`);
      grd.addColorStop(0.7, `rgba(200,180,255,${s.life * 0.6})`);
      grd.addColorStop(1,   `rgba(255,255,255,${s.life})`);
      ctx.beginPath();
      ctx.moveTo(tx, ty);
      ctx.lineTo(s.x, s.y);
      ctx.strokeStyle = grd;
      ctx.lineWidth = 1.5;
      ctx.stroke();

      s.x += s.vx;
      s.y += s.vy;
      s.life -= s.dec;
    }
  }

  function frame() {
    ctx.fillStyle = '#000008';
    ctx.fillRect(0, 0, W, H);
    drawNebulas();
    drawStars();
    drawShots();
    requestAnimationFrame(frame);
  }

  window.addEventListener('resize', () => { resize(); initStars(); }, { passive: true });
  resize();
  initStars();
  requestAnimationFrame(frame);
})();
