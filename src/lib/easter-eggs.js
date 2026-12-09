// Little secrets for the curious.

// 1. A note in the browser's developer console, for the people who open it.
export function consoleHello() {
  const big = 'font: 600 28px/1.1 "Inter Tight", system-ui; background: linear-gradient(90deg,#FF4179,#704BFE); color: #fff; padding: 10px 16px; border-radius: 10px;';
  const body = 'font: 14px/1.5 system-ui; color: #704BFE;';
  console.log('%cHey, you opened the console 👀', big);
  console.log('%cCurious how this was built? So are we, that is why we are GBDA.\nWe are always looking for designers and devs. DM @gbdasoc on Instagram.', body);
}

// 2. Logo party: rains GBDA marks in every brand colour. `marks` are image URLs.
export function logoParty(marks, reduced) {
  const toast = document.createElement('div');
  toast.className = 'egg-toast';
  toast.setAttribute('role', 'status');
  toast.textContent = 'Welcome to the #GBDAFam';
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 3800);
  if (reduced || !marks.length) return;
  const layer = document.createElement('div');
  layer.className = 'egg-rain';
  layer.setAttribute('aria-hidden', 'true');
  for (let i = 0; i < 46; i++) {
    const img = document.createElement('img');
    img.src = marks[i % marks.length];
    img.alt = '';
    const size = 24 + Math.random() * 56;
    img.style.cssText = `left:${Math.random() * 100}vw;width:${size}px;animation-duration:${1.8 + Math.random() * 1.6}s;animation-delay:${Math.random() * 0.9}s;--spin:${(Math.random() - 0.5) * 900}deg;--drift:${(Math.random() - 0.5) * 30}vw`;
    layer.appendChild(img);
  }
  document.body.appendChild(layer);
  setTimeout(() => layer.remove(), 4500);
}
