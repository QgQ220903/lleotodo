import type { Mode } from '../types';

const FILL: Record<Mode, string[]> = {
  cute: ['#ffe8a3', '#ffcfdf', '#c8efdc', '#d3e5ff'],
  cool: ['#ffd400', '#f1efe9', '#ff3b30'],
  whimsy: ['#ffffff', '#f6c9dd', '#cfdcf7', '#c4eadc', '#ffd9a0'],
};
const inkOf = (m: Mode) => (m === 'whimsy' ? '#6f5fb0' : '#463c6b');
const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

// Sao / tim bung ra quanh một nút
export function burst(el: Element, mode: Mode, shape: 'star' | 'heart' | 'spark' = 'star') {
  if (reduce()) return;
  const r = el.getBoundingClientRect(), cool = mode === 'cool', sz = cool ? 10 : 18;
  const cx = r.left + r.width / 2 - sz / 2, cy = r.top + r.height / 2 - sz / 2, f = FILL[mode], n = cool ? 12 : 8;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + (cool ? 0 : Math.random() * 0.5);
    const dist = cool ? 46 + Math.random() * 16 : 30 + Math.random() * 26;
    const s = document.createElement('span');
    s.className = 'pt';
    s.style.cssText = `--x0:${cx}px;--y0:${cy}px;--x1:${cx + Math.cos(a) * dist}px;--y1:${cy + Math.sin(a) * dist}px;--r1:${Math.random() * 240 - 120}deg`;
    s.innerHTML = `<svg fill="${f[i % f.length]}" ${cool ? '' : `stroke="${inkOf(mode)}" stroke-width="1.8"`}><use href="#${cool ? (i % 2 ? 'sq' : 'spark') : shape}"/></svg>`;
    document.body.appendChild(s);
    setTimeout(() => s.remove(), 850);
  }
}

// Mưa sao toàn màn hình
export function rain(mode: Mode, n = 40) {
  if (reduce()) return;
  const cool = mode === 'cool', f = FILL[mode];
  for (let i = 0; i < n; i++) {
    const s = document.createElement('span'), z = cool ? 6 + Math.random() * 10 : 14 + Math.random() * 14;
    s.className = 'rain';
    s.style.cssText = `left:${Math.random() * 100}vw;width:${z}px;height:${z}px;animation-duration:${cool ? 1.1 + Math.random() : 2.6 + Math.random() * 2.2}s;animation-delay:${Math.random() * (cool ? 0.6 : 1.2)}s;--r1:${cool ? 0 : Math.random() * 540}deg`;
    const shape = cool ? ['spark', 'sq'][i % 2] : (mode === 'whimsy' ? ['spark', 'star', 'bubble'] : ['star', 'heart', 'spark'])[i % 3];
    s.innerHTML = `<svg fill="${f[i % f.length]}" ${cool ? '' : `stroke="${inkOf(mode)}" stroke-width="1.6"`}><use href="#${shape}"/></svg>`;
    document.body.appendChild(s);
    setTimeout(() => s.remove(), 5400);
  }
}

// Chớp màn hình khi đổi phiên bản
export function flash(mode: Mode) {
  if (reduce()) return;
  const f = document.createElement('div');
  f.className = 'swap';
  f.style.background = mode === 'cool' ? 'repeating-linear-gradient(-45deg,#ffd400 0 30px,#0b0b0b 30px 60px)' : mode === 'whimsy' ? 'linear-gradient(160deg,#e6dcf8,#f8dde8,#d9e8f7)' : '#ffcfdf';
  document.body.appendChild(f);
  setTimeout(() => f.remove(), 480);
}