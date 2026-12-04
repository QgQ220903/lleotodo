import type { Mode } from '../types';
import { p2 } from '../lib/date';

const SPARKLES: [number, number, number, string][] = [[78, 18, 9, '#ffcfdf'], [88, 46, 6, '#c8efdc'], [64, 8, 5, '#fff'], [70, 58, 7, '#ffe8a3'], [14, 58, 5, '#fff']];
const BARCODE = [2, 1, 1, 3, 1, 2, 1, 1, 2, 3, 1, 1, 2];

// Hình bìa album, mỗi phiên bản một kiểu
export function CoverArt({ mode }: { mode: Mode }) {
  const d = new Date();
  if (mode === 'cute') {
    return (
      <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice">
        <rect width="100" height="100" fill="#d3e5ff" />
        <circle cx="104" cy="-4" r="40" fill="#ffcfdf" />
        <circle cx="-8" cy="96" r="30" fill="#c8efdc" />
        <g transform="rotate(6 70 50)">
          <rect x="52" y="22" width="34" height="40" fill="#fff" stroke="#463c6b" strokeWidth="1.3" />
          <rect x="55" y="25" width="28" height="28" fill="#ffcfdf" />
          <path transform="translate(69 39) scale(.55)" d="M0-14l4.2 9 9.9 1.1-7.4 6.8 2.1 9.8L0 7.8l-8.8 4.9 2.1-9.8-7.4-6.8 9.9-1.1z" fill="#ffe8a3" stroke="#463c6b" strokeWidth="2.2" />
        </g>
        <rect x="44" y="20" width="16" height="5" fill="#ffe8a380" transform="rotate(-18 52 22)" />
        {SPARKLES.map(([x, y, r, c], i) => (
          <path key={i} transform={`translate(${x} ${y}) scale(${r / 12})`} d="M0-12Q.8-.8 12 0Q.8 .8 0 12Q-.8 .8-12 0Q-.8-.8 0-12Z" fill={c} stroke="#463c6b" strokeWidth={2 / (r / 12)} />
        ))}
      </svg>
    );
  }
  let x = 0;
  return (
    <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice">
      <defs>
        <pattern id="hz" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="4" height="8" fill="#ffd400" /><rect x="4" width="4" height="8" fill="#0b0b0b" />
        </pattern>
        <filter id="gr">
          <feTurbulence type="fractalNoise" baseFrequency="1.4" numOctaves={2} />
          <feColorMatrix values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 .18 0" />
        </filter>
      </defs>
      <rect width="100" height="100" fill="#111" />
      <text x="-4" y="40" fontFamily="Big Shoulders Display,Impact,sans-serif" fontWeight="900" fontSize="46" fill="#1c1c1b">{p2(d.getDate())}{p2(d.getMonth() + 1)}</text>
      <g transform="rotate(-14 50 50)">
        <rect x="-20" y="50" width="140" height="8" fill="url(#hz)" />
        <rect x="-20" y="50" width="140" height="8" fill="none" stroke="#0b0b0b" strokeWidth=".6" />
      </g>
      <g transform="rotate(7 50 50)">
        <rect x="-20" y="40" width="140" height="5" fill="#ffd400" />
        <text x="0" y="44" fontFamily="JetBrains Mono,monospace" fontWeight="700" fontSize="3.2" fill="#0b0b0b">KHÔNG PHẬN SỰ MIỄN VÀO · CHỈ DÀNH CHO LLEO · KHÔNG PHẬN SỰ MIỄN VÀO · CHỈ DÀNH CHO LLEO</text>
      </g>
      <g transform="translate(78 8)">
        {BARCODE.map((w, i) => { const r = <rect key={i} x={x * 0.5} y="0" width={w * 0.5} height="9" fill="#f1efe9" />; x += w + 1; return r; })}
      </g>
      <circle cx="90" cy="90" r="2" fill="#ff3b30" />
      <rect width="100" height="100" filter="url(#gr)" />
    </svg>
  );
}