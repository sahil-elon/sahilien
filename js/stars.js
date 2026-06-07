const canvas = document.getElementById('starfield');
const ctx = canvas.getContext('2d');

let W, H, stars = [], shootingStars = [];
const STAR_COUNT = 280;

function resize() {
  W = canvas.width = canvas.offsetWidth;
  H = canvas.height = canvas.offsetHeight;
}

function randomBetween(a, b) { return a + Math.random() * (b - a); }

function makeStar() {
  return {
    x: Math.random() * W,
    y: Math.random() * H,
    r: randomBetween(0.3, 1.6),
    alpha: randomBetween(0.3, 1),
    twinkleSpeed: randomBetween(0.003, 0.012),
    twinkleDir: Math.random() > 0.5 ? 1 : -1,
    color: randomStarColor(),
  };
}

function randomStarColor() {
  const colors = [
    'rgba(255,255,255,',
    'rgba(180,200,255,',
    'rgba(255,200,180,',
    'rgba(200,220,255,',
    'rgba(255,240,220,',
  ];
  return colors[Math.floor(Math.random() * colors.length)];
}

function makeShootingStar() {
  const angle = randomBetween(15, 45) * (Math.PI / 180);
  const speed = randomBetween(8, 18);
  return {
    x: randomBetween(0.1, 0.9) * W,
    y: randomBetween(0, 0.3) * H,
    vx: Math.cos(angle) * speed,
    vy: Math.sin(angle) * speed,
    len: randomBetween(60, 160),
    alpha: 1,
    life: 1,
    decay: randomBetween(0.008, 0.02),
  };
}

function initStars() {
  stars = Array.from({ length: STAR_COUNT }, makeStar);
}

function drawStars() {
  for (const s of stars) {
    s.alpha += s.twinkleSpeed * s.twinkleDir;
    if (s.alpha > 1) { s.alpha = 1; s.twinkleDir = -1; }
    if (s.alpha < 0.15) { s.alpha = 0.15; s.twinkleDir = 1; }

    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fillStyle = s.color + s.alpha + ')';
    ctx.fill();

    if (s.r > 1.1) {
      const grd = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.r * 4);
      grd.addColorStop(0, s.color + (s.alpha * 0.3) + ')');
      grd.addColorStop(1, s.color + '0)');
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r * 4, 0, Math.PI * 2);
      ctx.fillStyle = grd;
      ctx.fill();
    }
  }
}

function drawShootingStars(ts) {
  if (Math.random() < 0.003) {
    shootingStars.push(makeShootingStar());
  }

  shootingStars = shootingStars.filter(s => s.life > 0);

  for (const s of shootingStars) {
    const tailX = s.x - s.vx * (s.len / (s.vx || 1));
    const tailY = s.y - s.vy * (s.len / (s.vy || 1));

    const grad = ctx.createLinearGradient(tailX, tailY, s.x, s.y);
    grad.addColorStop(0, `rgba(255,255,255,0)`);
    grad.addColorStop(1, `rgba(255,255,255,${s.life * 0.9})`);

    ctx.beginPath();
    ctx.moveTo(tailX, tailY);
    ctx.lineTo(s.x, s.y);
    ctx.strokeStyle = grad;
    ctx.lineWidth = 1.5;
    ctx.stroke();

    s.x += s.vx;
    s.y += s.vy;
    s.life -= s.decay;
  }
}

let lastTs = 0;
function draw(ts) {
  const dt = ts - lastTs;
  lastTs = ts;

  ctx.clearRect(0, 0, W, H);

  const bg = ctx.createRadialGradient(W * 0.5, H * 0.3, 0, W * 0.5, H * 0.5, H);
  bg.addColorStop(0, '#06102a');
  bg.addColorStop(0.5, '#030810');
  bg.addColorStop(1, '#020408');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  drawStars();
  drawShootingStars(ts);

  requestAnimationFrame(draw);
}

window.addEventListener('resize', () => {
  resize();
  initStars();
});

resize();
initStars();
requestAnimationFrame(draw);
