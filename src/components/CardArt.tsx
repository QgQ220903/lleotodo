import type { ReactNode } from 'react';
import type { Card } from '../types';
import { rng } from '../lib/rng';
import { aurora, bokeh, bubble, garden, glass, neon, ocean, space, y2k } from './CardArtMore';

// Mỗi thẻ được vẽ từ seed riêng: cùng thẻ luôn ra cùng hình, thẻ khác ra hình khác.
// Khung vẽ 110 x 170.
const W = 110, H = 170;
const STAR = 'M0-12l3.6 7.6 8.4.9-6.2 5.8 1.7 8.2L0 6.4l-7.5 4.1 1.7-8.2-6.2-5.8 8.4-.9z';
const SPARK = 'M0-10Q.7-.7 10 0Q.7 .7 0 10Q-.7 .7-10 0Q-.7-.7 0-10Z';
const HEART = 'M0 9S-9 3.5-11.3-2C-13-6.2-10.5-10.8-6-10.8c2.5 0 4.2 1.3 6 3.6 1.8-2.3 3.5-3.6 6-3.6 4.5 0 7 4.6 5.3 8.8C9 3.5 0 9 0 9z';

export function CardArt({ card }: { card: Card }) {
  const r = rng(card.seed);
  const id = `c${card.id}`; // tiền tố để id trong SVG không đụng nhau giữa các thẻ
  const draw = { cute, cool, dream, retro, holo, garden, ocean, space, y2k, neon, aurora, glass, bubble, bokeh }[card.vibe];
  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {draw(r, id, card)}
    </svg>
  );
}

type R = ReturnType<typeof rng>;

/* ---------- CUTE: nền pastel, chấm bi hoặc sọc, sticker tim sao, linh vật ngôi sao ---------- */
function cute(r: R, id: string, card: Card): ReactNode {
  const ink = '#463c6b';
  const bg = r.pick(['#ffd6e4', '#d6e8ff', '#d9f5e8', '#fff0b8', '#ffe3d1']);
  const fills = ['#ffffff', '#ffb8cf', '#ffe08a', '#bfeedd', '#c9dcff', '#ffd0b5'];
  const polka = r.next() < 0.5;
  const stickers: ReactNode[] = [];
  const count = r.int(12, 18);
  for (let i = 0; i < count; i++) {
    const x = r.range(6, W - 6), y = r.range(6, H - 40), s = r.range(0.35, 0.8), rot = r.range(-30, 30);
    const shape = r.pick([STAR, SPARK, HEART, 'circle']);
    const fill = r.pick(fills);
    stickers.push(shape === 'circle'
      ? <circle key={i} cx={x} cy={y} r={s * 5} fill={fill} stroke={ink} strokeWidth="1" />
      : <path key={i} d={shape} transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} fill={fill} stroke={ink} strokeWidth={1.1 / s} strokeLinejoin="round" />);
  }
  const tilt = r.range(-12, 12);
  return (
    <>
      <defs>
        <pattern id={`${id}p`} width="12" height="12" patternUnits="userSpaceOnUse" patternTransform={`rotate(${polka ? 0 : 45})`}>
          {polka ? <circle cx="6" cy="6" r="1.8" fill="#fff" opacity=".7" /> : <rect width="5" height="12" fill="#fff" opacity=".45" />}
        </pattern>
      </defs>
      <rect width={W} height={H} fill={bg} />
      <rect width={W} height={H} fill={`url(#${id}p)`} />
      {stickers}
      <g transform={`translate(55 72) rotate(${tilt}) scale(2.4)`}>
        {mascot(card.seed % 4, ink)}
        <ellipse cx="-2.6" cy="-1" rx="1" ry="1.3" fill={ink} />
        <ellipse cx="2.6" cy="-1" rx="1" ry="1.3" fill={ink} />
        <path d="M-1.4 2q1.4 1.3 2.8 0" stroke={ink} strokeWidth=".9" fill="none" strokeLinecap="round" />
        <ellipse cx="-5" cy="1.6" rx="1.5" ry=".9" fill="#ff9ebd" />
        <ellipse cx="5" cy="1.6" rx="1.5" ry=".9" fill="#ff9ebd" />
      </g>
    </>
  );
}

// Linh vật ở giữa thẻ Cute: sao, tim, mây hoặc hoa (chọn theo seed; 0 = sao như bản đầu)
function mascot(kind: number, ink: string): ReactNode {
  const sw = { stroke: ink, strokeWidth: 1.3, strokeLinejoin: 'round' as const };
  if (kind === 1) return <path d={HEART} fill="#ff9ebd" {...sw} />;
  if (kind === 2) return (
    <>
      <g fill={ink} stroke={ink} strokeWidth="2.6" strokeLinejoin="round"><circle cx="-5.5" cy="1" r="5" /><circle cx="0" cy="-3" r="6.5" /><circle cx="5.5" cy="0" r="5.5" /><rect x="-9" y="1" width="19" height="5" rx="2.5" /></g>
      <g fill="#fff"><circle cx="-5.5" cy="1" r="5" /><circle cx="0" cy="-3" r="6.5" /><circle cx="5.5" cy="0" r="5.5" /><rect x="-9" y="1" width="19" height="5" rx="2.5" /></g>
    </>);
  if (kind === 3) return (
    <>
      {Array.from({ length: 6 }, (_, j) => <circle key={j} cx="0" cy="-8" r="4.6" fill="#ffc1d6" {...sw} transform={`rotate(${j * 60})`} />)}
      <circle r="6.4" fill="#ffe08a" {...sw} />
    </>);
  return <path d={STAR} fill="#ffe08a" {...sw} />;
}

/* ---------- COOL: nền đen nhiễu hạt, băng cảnh báo, số lớn, ô pixel, mã vạch ---------- */
function cool(r: R, id: string, card: Card): ReactNode {
  const bands: ReactNode[] = [];
  const nb = r.int(1, 3);
  for (let i = 0; i < nb; i++) {
    const y = r.range(30, 120), a = r.range(-35, 35), h = r.range(6, 12);
    bands.push(
      <g key={i} transform={`rotate(${a} 55 ${y})`}>
        <rect x="-40" y={y} width="190" height={h} fill={`url(#${id}hz)`} />
        {i === 0 && <><rect x="-40" y={y + h} width="190" height="5" fill="#ffd400" />
          <text x="-10" y={y + h + 3.8} fontFamily="JetBrains Mono,monospace" fontWeight="700" fontSize="3.4" fill="#0b0b0b">CHỈ DÀNH CHO LLEO · CHỈ DÀNH CHO LLEO · CHỈ DÀNH CHO LLEO</text></>}
      </g>);
  }
  const pixels: ReactNode[] = [];
  const gx = r.range(8, 60), gy = r.range(10, 100);
  for (let i = 0; i < r.int(8, 16); i++) {
    pixels.push(<rect key={i} x={gx + r.int(0, 7) * 5} y={gy + r.int(0, 5) * 5} width="4" height="4" fill={r.pick(['#ffd400', '#f1efe9', '#ff3b30', '#f1efe9'])} />);
  }
  const rings: ReactNode[] = [];
  const cx = r.range(20, 90), cy = r.range(20, 110);
  for (let k = 1; k <= 4; k++) rings.push(<circle key={k} cx={cx} cy={cy} r={k * 6} fill="none" stroke="#f1efe9" strokeWidth=".5" opacity=".5" />);
  let bx = 0;
  const ny = r.range(70, 120);
  const variant = card.seed % 3;
  return (
    <>
      <defs>
        <pattern id={`${id}hz`} width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="4" height="8" fill="#ffd400" /><rect x="4" width="4" height="8" fill="#0b0b0b" />
        </pattern>
        <filter id={`${id}gr`}>
          <feTurbulence type="fractalNoise" baseFrequency="1.3" numOctaves={2} seed={card.seed % 1000} />
          <feColorMatrix values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 .2 0" />
        </filter>
      </defs>
      <rect width={W} height={H} fill="#0e0e0e" />
      {variant === 0 && <text x="-6" y={ny} fontFamily="Big Shoulders Display,Impact,sans-serif" fontWeight="900" fontSize="92" fill="#1b1b1a">{String(card.n).padStart(2, '0')}</text>}
      {variant === 1 && <text transform="translate(78 150) rotate(-90)" fontFamily="Big Shoulders Display,Impact,sans-serif" fontWeight="900" fontSize="70" fill="#1b1b1a">LLEO</text>}
      {variant === 2 && <path d={Array.from({ length: 12 }, (_, i) => `M${i * 10} 0V${H}M0 ${i * 10}H${W}`).join('')} stroke="#1f1f1d" strokeWidth=".8" fill="none" />}
      {rings}
      {bands}
      {pixels}
      <g transform={`translate(${r.pick([8, 70])} ${r.pick([10, 112])})`}>
        {[2, 1, 1, 3, 1, 2, 1, 1, 2, 3, 1, 2].map((w, i) => { const el = <rect key={i} x={bx * 0.6} width={w * 0.6} height="12" fill="#f1efe9" />; bx += w + 1; return el; })}
      </g>
      <circle cx={r.range(15, 95)} cy={r.range(15, 120)} r="2.4" fill="#ff3b30" />
      <rect width={W} height={H} filter={`url(#${id}gr)`} />
    </>
  );
}

/* ---------- DREAMY: trời hoàng hôn về đêm, sao li ti, trăng, chòm sao ---------- */
function dream(r: R, id: string, card: Card): ReactNode {
  const x = rng(card.seed + 7);
  const clouds = Array.from({ length: x.int(0, 3) }, (_, i) => { const cx = x.range(10, 100), cy = x.range(70, 125), cs = x.range(0.6, 1.2); return <g key={'k' + i} fill="#fff" opacity=".18" transform={`translate(${cx} ${cy}) scale(${cs})`}><ellipse cx="0" cy="0" rx="16" ry="5" /><ellipse cx="-6" cy="-3" rx="8" ry="5" /><ellipse cx="6" cy="-4" rx="9" ry="6" /></g>; });
  const shoot = x.next() < 0.5 ? <g><line x1="85" y1="12" x2="60" y2="26" stroke="#fff" strokeWidth=".8" strokeLinecap="round" opacity=".8" /><circle cx="85" cy="12" r="1.4" fill="#fff" /></g> : null;
  const top = r.pick(['#141a3a', '#1b1640', '#0f2138']);
  const bottom = r.pick(['#f4a9c4', '#ffc7a8', '#c9b6ff', '#9fd3ff']);
  const stars: ReactNode[] = [];
  for (let i = 0; i < 70; i++) stars.push(<circle key={i} cx={r.range(0, W)} cy={r.range(0, H * 0.75)} r={r.range(0.25, 0.9)} fill="#fff" opacity={r.range(0.4, 1)} />);
  const pts: [number, number][] = [];
  const n = r.int(5, 7), ox = r.range(15, 50), oy = r.range(15, 60);
  for (let i = 0; i < n; i++) pts.push([ox + r.range(0, 50), oy + r.range(0, 45)]);
  pts.sort((a, b) => a[0] - b[0]);
  const mx = r.range(20, 90), my = r.range(18, 50), mr = r.range(9, 14), phase = r.range(-1, 1) * mr * 0.9;
  const sparkles: ReactNode[] = [];
  for (let i = 0; i < 4; i++) sparkles.push(<path key={i} d={SPARK} transform={`translate(${r.range(10, 100)} ${r.range(10, 110)}) scale(${r.range(0.2, 0.45)})`} fill="#fff8d6" />);
  return (
    <>
      <defs>
        <linearGradient id={`${id}sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={top} /><stop offset=".6" stopColor={top} stopOpacity=".85" /><stop offset="1" stopColor={bottom} />
        </linearGradient>
        <mask id={`${id}m`}>
          <circle cx={mx} cy={my} r={mr} fill="#fff" />
          <circle cx={mx + phase} cy={my - 2} r={mr} fill="#000" />
        </mask>
      </defs>
      <rect width={W} height={H} fill={`url(#${id}sky)`} />
      {stars}
      <circle cx={mx} cy={my} r={mr} fill="#fff6cf" mask={`url(#${id}m)`} />
      <polyline points={pts.map(p => p.join(',')).join(' ')} fill="none" stroke="#fff" strokeWidth=".45" opacity=".7" />
      {pts.map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r="1.3" fill="#fff" />)}
      {sparkles}{clouds}{shoot}
      <path d={`M0 ${H - 46} Q 30 ${H - 58 - r.range(0, 10)} 60 ${H - 48} T 110 ${H - 50} V ${H} H 0 Z`} fill={top} opacity=".55" />
    </>
  );
}

/* ---------- RETRO: in risograph hai màu chồng lên nhau, chấm tram, lệch nét ---------- */
function retro(r: R, id: string): ReactNode {
  const inks = r.pick([['#ff5fa2', '#3a5bff'], ['#ff6b3d', '#00a58a'], ['#ffb800', '#ff4f6d'], ['#3a5bff', '#00b38f']]);
  const shapes = (ink: string, k: number) => {
    const out: ReactNode[] = [];
    for (let i = 0; i < r.int(3, 5); i++) {
      const x = r.range(5, 105), y = r.range(8, 130), s = r.range(18, 40), t = r.pick(['circle', 'half', 'rect', 'arch']);
      const key = `${k}-${i}`;
      if (t === 'circle') out.push(<circle key={key} cx={x} cy={y} r={s / 2} fill={ink} />);
      if (t === 'half') out.push(<path key={key} d={`M${x - s / 2} ${y} a${s / 2} ${s / 2} 0 0 1 ${s} 0 z`} fill={ink} />);
      if (t === 'rect') out.push(<rect key={key} x={x - s / 2} y={y - s / 3} width={s} height={s / 1.5} fill={ink} transform={`rotate(${r.range(-20, 20)} ${x} ${y})`} />);
      if (t === 'arch') out.push(<path key={key} d={`M${x - s / 2} ${y + s / 2} v${-s / 2} a${s / 2} ${s / 2} 0 0 1 ${s} 0 v${s / 2}`} fill="none" stroke={ink} strokeWidth="5" />);
    }
    return out;
  };
  const hx = r.range(25, 85), hy = r.range(30, 100);
  const wave = Array.from({ length: 12 }, (_, i) => `${i === 0 ? 'M' : 'Q'}${i * 10} ${r.range(0, 1) > 0.5 ? 4 : -4} ${i * 10 + 5} 0`).join(' ');
  return (
    <>
      <defs>
        <pattern id={`${id}ht`} width="3.2" height="3.2" patternUnits="userSpaceOnUse" patternTransform="rotate(20)">
          <circle cx="1.6" cy="1.6" r=".9" fill={inks[1]} />
        </pattern>
      </defs>
      <rect width={W} height={H} fill="#f6efe2" />
      <g style={{ mixBlendMode: 'multiply' }} opacity=".9">{shapes(inks[0], 0)}</g>
      <g style={{ mixBlendMode: 'multiply' }} opacity=".85" transform="translate(1.4 1)">{shapes(inks[1], 1)}</g>
      <circle cx={hx} cy={hy} r={r.range(16, 26)} fill={`url(#${id}ht)`} style={{ mixBlendMode: 'multiply' }} />
      <path d={wave} transform={`translate(0 ${r.range(20, 120)})`} fill="none" stroke={inks[0]} strokeWidth="1.6" style={{ mixBlendMode: 'multiply' }} />
    </>
  );
}

/* ---------- HOLO (siêu hiếm): nền ánh cầu vồng, tia sáng toả, ngôi sao vàng lấp lánh ---------- */
function holo(r: R, id: string): ReactNode {
  const rays: ReactNode[] = [];
  const rot = r.range(0, 30);
  for (let i = 0; i < 24; i += 2) {
    const a1 = ((i * 15 + rot) * Math.PI) / 180, a2 = (((i + 1) * 15 + rot) * Math.PI) / 180;
    rays.push(<path key={i} d={`M55 72 L${55 + Math.cos(a1) * 200} ${72 + Math.sin(a1) * 200} L${55 + Math.cos(a2) * 200} ${72 + Math.sin(a2) * 200} Z`} fill="#fff" opacity=".28" />);
  }
  const sparkles: ReactNode[] = [];
  for (let i = 0; i < 14; i++) sparkles.push(<path key={i} d={SPARK} transform={`translate(${r.range(6, 104)} ${r.range(6, 125)}) scale(${r.range(0.2, 0.6)})`} fill="#fff" />);
  return (
    <>
      <defs>
        <linearGradient id={`${id}h`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffd6f0" /><stop offset=".3" stopColor="#d6f7ff" />
          <stop offset=".55" stopColor="#fff3c4" /><stop offset=".8" stopColor="#d9ffe8" /><stop offset="1" stopColor="#ffd6f0" />
        </linearGradient>
        <linearGradient id={`${id}g`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff6b0" /><stop offset=".5" stopColor="#ffc93d" /><stop offset="1" stopColor="#ffe68a" />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill={`url(#${id}h)`} />
      {rays}
      {sparkles}
      <path d={STAR} transform={`translate(55 72) rotate(${r.range(-8, 8)}) scale(2.9)`} fill={`url(#${id}g)`} stroke="#b8860b" strokeWidth=".5" strokeLinejoin="round" />
      <path d={SPARK} transform="translate(72 52) scale(.5)" fill="#fff" />
    </>
  );
}