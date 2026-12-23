/**
 * Запускает анимацию пушистого снегопада и золотых искр на Canvas.
 */
export function initSnowCanvas(canvas) {
  if (!canvas) return () => {};
  const ctx = canvas.getContext('2d');
  if (!ctx) return () => {};

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  const handleResize = () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  };

  window.addEventListener('resize', handleResize);

  const particles = Array.from({ length: 65 }, (_, i) => ({
    x: Math.random() * width,
    y: Math.random() * height,
    r: Math.random() * 3.2 + 1.4,
    speedY: Math.random() * 0.7 + 0.3,
    drift: Math.random() * Math.PI * 2,
    isGold: i % 5 === 0,
  }));

  let rafId = 0;

  function animateSnow() {
    ctx.clearRect(0, 0, width, height);

    for (const p of particles) {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.isGold
        ? 'rgba(243, 209, 138, 0.75)'
        : 'rgba(255, 255, 255, 0.85)';
      ctx.fill();

      p.y += p.speedY;
      p.drift += 0.016;
      p.x += Math.sin(p.drift) * 0.4;

      if (p.y > height + 8) {
        p.y = -8;
        p.x = Math.random() * width;
      }
    }

    rafId = requestAnimationFrame(animateSnow);
  }

  animateSnow();

  return () => {
    cancelAnimationFrame(rafId);
    window.removeEventListener('resize', handleResize);
  };
}
