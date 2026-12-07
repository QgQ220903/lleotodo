import type { Mode } from '../types';
import { p2 } from '../lib/date';

const SPARKLES: [number, number, number, string][] = [[78, 18, 9, '#ffcfdf'], [88, 46, 6, '#c8efdc'], [64, 8, 5, '#fff'], [70, 58, 7, '#ffe8a3'], [14, 58, 5, '#fff']];
const BARCODE = [2, 1, 1, 3, 1, 2, 1, 1, 2, 3, 1, 1, 2];

const SPARK = 'M0-12Q.8-.8 12 0Q.8 .8 0 12Q-.8 .8-12 0Q-.8-.8 0-12Z';
const burstPts = (cx: number, cy: number, R: number, r: number, n: number) =>
  Array.from({ length: n * 2 }, (_, i) => {
    const a = (Math.PI * i) / n, rad = i % 2 ? r : R * (0.55 + 0.45 * (((i * 37) % 10) / 10));
    return `${(cx + Math.cos(a) * rad).toFixed(1)},${(cy + Math.sin(a) * rad).toFixed(1)}`;
  }).join(' ');
const BOKEH: [number, number, number, string][] = [[14, 20, 14, '#ffe9c9'], [86, 14, 11, '#cfe0ff'], [92, 62, 16, '#f9cfe6'], [10, 70, 12, '#d4f1e6'], [60, 88, 13, '#ffffff'], [30, 52, 7, '#cfe0ff']];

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
  if (mode === 'whimsy') {
    return (
      <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="wsky" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#e6dcf8" /><stop offset=".55" stopColor="#f8dde8" /><stop offset="1" stopColor="#d9e8f7" /></linearGradient>
          <radialGradient id="wglow"><stop offset="0" stopColor="#fff" /><stop offset=".4" stopColor="#fff" stopOpacity=".7" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
          {BOKEH.map(([, , , c], i) => <radialGradient key={i} id={`wb${i}`}><stop offset="0" stopColor={c} stopOpacity=".9" /><stop offset=".6" stopColor={c} stopOpacity=".35" /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient>)}
        </defs>
        <rect width="100" height="100" fill="url(#wsky)" />
        {BOKEH.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill={`url(#wb${i})`} />)}
        {Array.from({ length: 36 }, (_, i) => <circle key={'d' + i} cx={(i * 53) % 100} cy={(i * 37 + 11) % 100} r={0.3 + ((i * 7) % 5) / 10} fill="#fff" opacity={0.5 + ((i * 3) % 5) / 10} />)}
        <circle cx="50" cy="42" r="34" fill="url(#wglow)" />
        <polygon points={burstPts(50, 42, 38, 3, 12)} fill="#fff" opacity=".9" />
        <circle cx="50" cy="42" r="5" fill="#fff" />
        {[[22, 16, .7], [80, 30, .6], [78, 76, .5], [20, 72, .5]].map(([x, y, s], i) => <path key={'s' + i} d={SPARK} transform={`translate(${x} ${y}) scale(${s})`} fill="#fff" />)}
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