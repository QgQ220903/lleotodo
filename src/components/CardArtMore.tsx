import type { ReactNode } from 'react';
import type { Card } from '../types';
import { rng } from '../lib/rng';

// Các phong cách thẻ bổ sung. Khung vẽ 110 x 170 (phần dưới ~40 bị khung chữ che).
type R = ReturnType<typeof rng>;
const W = 110, H = 170;
const SPARK = 'M0-10Q.7-.7 10 0Q.7 .7 0 10Q-.7 .7-10 0Q-.7-.7 0-10Z';
const STAR = 'M0-12l3.6 7.6 8.4.9-6.2 5.8 1.7 8.2L0 6.4l-7.5 4.1 1.7-8.2-6.2-5.8 8.4-.9z';

/* ---------- GARDEN: vườn hoa, nhiều bông nhiều màu ---------- */
export function garden(r: R): ReactNode {
  const bg = r.pick(['#fff1d6', '#e6f6e0', '#ffe6ee', '#e4efff']);
  const petals = ['#ff8fb1', '#ffd166', '#ffffff', '#b79cff', '#ff9a6b', '#7fd6c2'];
  const items: ReactNode[] = [];
  for (let i = 0; i < r.int(5, 7); i++) {
    const x = r.range(0, W), y = r.range(0, 130), s = r.range(14, 30);
    items.push(<ellipse key={'l' + i} cx={x} cy={y} rx={s * 0.9} ry={s * 0.35} fill={r.pick(['#8fd19e', '#6fbf8b', '#a7e0a0'])} transform={`rotate(${r.range(0, 180)} ${x} ${y})`} />);
  }
  const n = r.int(8, 12);
  for (let i = 0; i < n; i++) {
    const x = r.range(8, W - 8), y = r.range(8, 135), s = r.range(5, 12), k = r.int(5, 8), c = r.pick(petals);
    const rot = r.range(0, 360);
    items.push(
      <g key={'f' + i} transform={`translate(${x} ${y}) rotate(${rot})`}>
        {Array.from({ length: k }, (_, j) => <ellipse key={j} cx="0" cy={-s * 0.9} rx={s * 0.5} ry={s * 0.8} fill={c} stroke="#5a4a42" strokeWidth=".5" transform={`rotate(${(360 / k) * j})`} />)}
        <circle r={s * 0.45} fill="#ffcf4a" stroke="#5a4a42" strokeWidth=".5" />
      </g>);
  }
  for (let i = 0; i < 14; i++) items.push(<circle key={'d' + i} cx={r.range(0, W)} cy={r.range(0, 140)} r={r.range(0.6, 1.4)} fill="#fff" opacity=".9" />);
  return <><rect width={W} height={H} fill={bg} />{items}</>;
}

/* ---------- OCEAN: biển, sóng, cá, bong bóng ---------- */
export function ocean(r: R, id: string): ReactNode {
  const top = r.pick(['#bfeaff', '#c9f1ef', '#d6ecff']);
  const deep = r.pick(['#1b6fa8', '#0f5c8a', '#1a7f94']);
  const wave = (y: number, amp: number, fill: string, op: number, k: number) => {
    let d = `M0 ${y}`;
    for (let x = 0; x < W + 20; x += 20) d += ` Q${x + 10} ${y + (r.next() > 0.5 ? amp : -amp)} ${x + 20} ${y}`;
    return <path key={k} d={d + ` V${H} H0 Z`} fill={fill} opacity={op} />;
  };
  const fish: ReactNode[] = [];
  for (let i = 0; i < r.int(2, 4); i++) {
    const x = r.range(15, 95), y = r.range(60, 125), s = r.range(0.7, 1.3), f = r.next() > 0.5 ? 1 : -1, c = r.pick(['#ffb347', '#ff7f9c', '#ffe066', '#9be7ff']);
    fish.push(
      <g key={'f' + i} transform={`translate(${x} ${y}) scale(${s * f} ${s})`}>
        <path d="M-9 0L-15 -5V5Z" fill={c} /><ellipse rx="9" ry="5.5" fill={c} stroke="#103a58" strokeWidth=".7" />
        <circle cx="4" cy="-1" r="1.2" fill="#103a58" />
      </g>);
  }
  const bubbles: ReactNode[] = [];
  for (let i = 0; i < r.int(10, 16); i++) bubbles.push(<circle key={'b' + i} cx={r.range(4, W - 4)} cy={r.range(5, 130)} r={r.range(1, 4.5)} fill="#fff" fillOpacity=".25" stroke="#fff" strokeWidth=".6" />);
  const rays = Array.from({ length: 4 }, (_, i) => <path key={'r' + i} d={`M${r.range(10, 100)} 0 l-8 ${H} h18 z`} fill="#fff" opacity=".12" />);
  return (
    <>
      <defs><linearGradient id={`${id}o`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={top} /><stop offset="1" stopColor={deep} /></linearGradient></defs>
      <rect width={W} height={H} fill={`url(#${id}o)`} />
      {rays}{wave(34, 5, '#fff', 0.25, 0)}{wave(52, 6, '#7cc7ec', 0.25, 1)}{wave(140, 5, '#0d4468', 0.35, 2)}
      {bubbles}{fish}
    </>
  );
}

/* ---------- SPACE: vũ trụ, hành tinh có vành đai, tinh vân ---------- */
export function space(r: R, id: string): ReactNode {
  const neb = r.pick([['#7b2ff7', '#ff4fa3'], ['#2f6bff', '#27e1c1'], ['#ff7a3d', '#b13dff']]);
  const px = r.range(30, 80), py = r.range(40, 90), pr = r.range(16, 26), pc = r.pick([['#ffd29a', '#e0884a'], ['#9ad4ff', '#4a7fe0'], ['#f9a8d4', '#c04a9a'], ['#b5f5c8', '#3aa072']]);
  const tilt = r.range(-30, 30);
  const stars = Array.from({ length: 80 }, (_, i) => <circle key={i} cx={r.range(0, W)} cy={r.range(0, H)} r={r.range(0.2, 0.9)} fill="#fff" opacity={r.range(0.3, 1)} />);
  const craters = Array.from({ length: 3 }, (_, i) => <circle key={i} cx={px + r.range(-pr * 0.5, pr * 0.5)} cy={py + r.range(-pr * 0.5, pr * 0.5)} r={r.range(1.5, 4)} fill="#000" opacity=".15" />);
  const sx = r.range(10, 70), sy = r.range(10, 50);
  return (
    <>
      <defs>
        <radialGradient id={`${id}n1`}><stop offset="0" stopColor={neb[0]} stopOpacity=".6" /><stop offset="1" stopColor={neb[0]} stopOpacity="0" /></radialGradient>
        <radialGradient id={`${id}n2`}><stop offset="0" stopColor={neb[1]} stopOpacity=".5" /><stop offset="1" stopColor={neb[1]} stopOpacity="0" /></radialGradient>
        <radialGradient id={`${id}p`} cx=".35" cy=".3"><stop offset="0" stopColor={pc[0]} /><stop offset="1" stopColor={pc[1]} /></radialGradient>
      </defs>
      <rect width={W} height={H} fill="#070a1c" />
      <circle cx={r.range(10, 50)} cy={r.range(20, 60)} r="55" fill={`url(#${id}n1)`} />
      <circle cx={r.range(60, 100)} cy={r.range(80, 130)} r="60" fill={`url(#${id}n2)`} />
      {stars}
      <g transform={`rotate(${tilt} ${px} ${py})`}>
        <ellipse cx={px} cy={py} rx={pr * 1.9} ry={pr * 0.5} fill="none" stroke="#ffe9b8" strokeWidth="2.2" opacity=".55" />
        <circle cx={px} cy={py} r={pr} fill={`url(#${id}p)`} />{craters}
        <path d={`M${px - pr * 1.9} ${py} A${pr * 1.9} ${pr * 0.5} 0 0 0 ${px + pr * 1.9} ${py}`} fill="none" stroke="#ffe9b8" strokeWidth="2.2" />
      </g>
      <line x1={sx} y1={sy} x2={sx + 26} y2={sy - 9} stroke="#fff" strokeWidth=".8" opacity=".8" strokeLinecap="round" />
      <path d={SPARK} transform={`translate(${sx} ${sy}) scale(.35)`} fill="#fff" />
    </>
  );
}

/* ---------- Y2K: bóng kim loại, lấp lánh, lưới ---------- */
export function y2k(r: R, id: string): ReactNode {
  const [a, b] = r.pick([['#ffd0f0', '#cfe3ff'], ['#d9ccff', '#ffd9ec'], ['#c9f3ff', '#e9d5ff']]);
  const orbs = Array.from({ length: r.int(4, 6) }, (_, i) => {
    const x = r.range(10, 100), y = r.range(10, 130), s = r.range(5, 14);
    return <g key={i}><circle cx={x} cy={y} r={s} fill={`url(#${id}b)`} stroke="#fff" strokeWidth=".6" /><ellipse cx={x - s * 0.3} cy={y - s * 0.4} rx={s * 0.35} ry={s * 0.2} fill="#fff" opacity=".9" /></g>;
  });
  const sparks = Array.from({ length: r.int(6, 10) }, (_, i) => <path key={i} d={SPARK} transform={`translate(${r.range(8, 102)} ${r.range(8, 130)}) scale(${r.range(0.3, 0.8)}) rotate(${r.range(-15, 15)})`} fill={`url(#${id}c)`} stroke="#6b5b95" strokeWidth=".8" />);
  const gy = r.range(20, 60);
  return (
    <>
      <defs>
        <linearGradient id={`${id}g`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={a} /><stop offset="1" stopColor={b} /></linearGradient>
        <linearGradient id={`${id}c`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" /><stop offset=".5" stopColor="#c7d2e8" /><stop offset="1" stopColor="#8d9bb8" /></linearGradient>
        <radialGradient id={`${id}b`} cx=".35" cy=".3"><stop offset="0" stopColor="#fff" /><stop offset=".5" stopColor="#d9c8ff" /><stop offset="1" stopColor="#8f7ae0" /></radialGradient>
        <pattern id={`${id}gr`} width="10" height="10" patternUnits="userSpaceOnUse"><path d="M10 0H0V10" fill="none" stroke="#fff" strokeWidth=".6" opacity=".8" /></pattern>
      </defs>
      <rect width={W} height={H} fill={`url(#${id}g)`} />
      <rect width={W} height={H} fill={`url(#${id}gr)`} />
      <rect x="0" y={gy} width={W} height="12" fill="#fff" opacity=".35" />
      {orbs}{sparks}
    </>
  );
}

/* ---------- NEON: synthwave, mặt trời sọc, lưới, hình neon ---------- */
export function neon(r: R, id: string): ReactNode {
  const cols = ['#ff2d95', '#00e5ff', '#b6ff00', '#ffd400'];
  const shapes = Array.from({ length: r.int(3, 5) }, (_, i) => {
    const x = r.range(10, 100), y = r.range(8, 60), s = r.range(5, 12), c = r.pick(cols), t = r.int(0, 3);
    const p = { fill: 'none', stroke: c, strokeWidth: 1.6, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const };
    if (t === 0) return <circle key={i} cx={x} cy={y} r={s} {...p} />;
    if (t === 1) return <path key={i} d={`M${x} ${y - s} L${x + s} ${y + s} L${x - s} ${y + s} Z`} {...p} />;
    if (t === 2) return <path key={i} d={`M${x - s} ${y} q${s / 2} ${-s} ${s} 0 t${s} 0 t${s} 0`} {...p} />;
    return <path key={i} d={`M${x - s} ${y - s} L${x + s} ${y + s} M${x + s} ${y - s} L${x - s} ${y + s}`} {...p} />;
  });
  const hor = 98, cx = 55;
  const lines = Array.from({ length: 13 }, (_, i) => <line key={'v' + i} x1={cx + (i - 6) * 4} y1={hor} x2={cx + (i - 6) * 26} y2={H} stroke="#ff2d95" strokeWidth=".7" />);
  const hz = [4, 10, 18, 28, 42].map((d, i) => <line key={'h' + i} x1="0" x2={W} y1={hor + d} y2={hor + d} stroke="#ff2d95" strokeWidth=".7" />);
  const sunR = r.range(22, 30);
  return (
    <>
      <defs>
        <linearGradient id={`${id}s`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffe14a" /><stop offset="1" stopColor="#ff2d95" /></linearGradient>
        <mask id={`${id}m`}><rect width={W} height={H} fill="#fff" />{[0.45, 0.6, 0.74, 0.86].map((k, i) => <rect key={i} x="0" y={hor - sunR + sunR * 2 * k * 0.55 + 6} width={W} height={1 + i * 0.9} fill="#000" />)}</mask>
        <filter id={`${id}glow`} x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="1.4" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
      </defs>
      <rect width={W} height={H} fill="#0a0518" />
      {Array.from({ length: 30 }, (_, i) => <circle key={i} cx={r.range(0, W)} cy={r.range(0, 80)} r={r.range(0.3, 0.8)} fill="#fff" opacity=".7" />)}
      <circle cx={cx} cy={hor - sunR * 0.3} r={sunR} fill={`url(#${id}s)`} mask={`url(#${id}m)`} />
      <rect x="0" y={hor} width={W} height={H - hor} fill="#12082a" />
      <g filter={`url(#${id}glow)`}>{lines}{hz}<line x1="0" x2={W} y1={hor} y2={hor} stroke="#00e5ff" strokeWidth="1" />{shapes}</g>
    </>
  );
}

/* ---------- AURORA (siêu hiếm): cực quang trên núi tuyết ---------- */
export function aurora(r: R, id: string): ReactNode {
  const sets = r.pick([['#3dffa8', '#7a5cff', '#ff6bd6'], ['#5cf2ff', '#3dff9a', '#c06bff'], ['#9dff6b', '#27d6c0', '#ff8ad8']]);
  const ribbons = sets.map((c, i) => {
    const y = 25 + i * 20 + r.range(-6, 6), a = r.range(8, 16);
    const d = `M-10 ${y} C 20 ${y - a}, 40 ${y + a}, 70 ${y - a * 0.4} S 105 ${y + a}, 125 ${y - a * 0.5} V${y + 45} C 90 ${y + 55}, 50 ${y + 30}, -10 ${y + 50} Z`;
    return <path key={i} d={d} fill={c} opacity=".55" filter={`url(#${id}bl)`} />;
  });
  const mx = r.range(20, 60);
  return (
    <>
      <defs>
        <linearGradient id={`${id}sky`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#050818" /><stop offset="1" stopColor="#10244a" /></linearGradient>
        <filter id={`${id}bl`}><feGaussianBlur stdDeviation="4" /></filter>
      </defs>
      <rect width={W} height={H} fill={`url(#${id}sky)`} />
      {Array.from({ length: 70 }, (_, i) => <circle key={i} cx={r.range(0, W)} cy={r.range(0, 120)} r={r.range(0.2, 0.9)} fill="#fff" opacity={r.range(0.4, 1)} />)}
      {ribbons}
      {Array.from({ length: 5 }, (_, i) => <path key={'s' + i} d={SPARK} transform={`translate(${r.range(8, 102)} ${r.range(8, 90)}) scale(${r.range(0.25, 0.55)})`} fill="#fff6c8" />)}
      <path d={`M0 ${H - 36} L${mx} ${H - 70} L${mx + 22} ${H - 50} L${mx + 48} ${H - 84} L${mx + 80} ${H - 46} L${W} ${H - 58} V${H} H0 Z`} fill="#0a1226" />
      <path d={`M${mx + 48} ${H - 84} l-7 14 5 -3 4 5 4 -5 5 3z`} fill="#dbe9ff" opacity=".9" />
      <path d={STAR} transform="translate(88 22) scale(.7)" fill="#ffe27a" opacity=".9" />
    </>
  );
}

/* ---------- Dùng chung cho 3 phong cách Whimsical ---------- */
const GEM_COLORS: [string, string][] = [['#ffe3cf', '#f6b98f'], ['#e3f0ff', '#9ec2ee'], ['#e4f8ee', '#9fd8bb'], ['#f0e6ff', '#bba6e8'], ['#ffe3ee', '#f2a9c8']];
function wDefs(id: string): ReactNode {
  return (
    <defs>
      {GEM_COLORS.map(([a, b], i) => <linearGradient key={i} id={`${id}g${i}`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={a} /><stop offset="1" stopColor={b} /></linearGradient>)}
      <radialGradient id={`${id}bub`}><stop offset=".55" stopColor="#fff" stopOpacity=".04" /><stop offset=".85" stopColor="#d9c8ff" stopOpacity=".35" /><stop offset="1" stopColor="#bfeadf" stopOpacity=".75" /></radialGradient>
      <radialGradient id={`${id}glow`}><stop offset="0" stopColor="#fff" /><stop offset=".4" stopColor="#fff" stopOpacity=".7" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
    </defs>
  );
}
function wGem(id: string, k: number, x: number, y: number, s: number, rot: number, g: number): ReactNode {
  return (
    <g key={'gm' + k} transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <path d={STAR} fill={`url(#${id}g${g})`} stroke="#fff" strokeOpacity=".85" strokeWidth=".9" strokeLinejoin="round" />
      <path d={STAR} transform="scale(.55) translate(-1.5 -2)" fill="#fff" opacity=".4" />
      <circle cx="-3.2" cy="-4.6" r="1.2" fill="#fff" opacity=".9" />
    </g>
  );
}
function wBubble(id: string, k: number, x: number, y: number, rad: number): ReactNode {
  return (
    <g key={'bb' + k}>
      <circle cx={x} cy={y} r={rad} fill={`url(#${id}bub)`} stroke="#fff" strokeOpacity=".8" strokeWidth=".7" />
      <ellipse cx={x - rad * 0.38} cy={y - rad * 0.4} rx={rad * 0.22} ry={rad * 0.12} fill="#fff" opacity=".9" transform={`rotate(-30 ${x - rad * 0.38} ${y - rad * 0.4})`} />
    </g>
  );
}

/* ---------- GLASS: sao thuỷ tinh bóng trên giấy kem ---------- */
export function glass(r: R, id: string): ReactNode {
  const bg = r.pick(['#fbeee4', '#f3eefc', '#eaf3fa', '#eef7f0']);
  const gems: ReactNode[] = [];
  for (let i = 0; i < r.int(7, 10); i++) gems.push(wGem(id, i, r.range(10, 100), r.range(12, 128), r.range(0.7, 2.2), r.range(-25, 25), r.int(0, 4)));
  const bubs: ReactNode[] = [];
  for (let i = 0; i < r.int(5, 8); i++) bubs.push(wBubble(id, i, r.range(6, 104), r.range(6, 130), r.range(3, 8)));
  const trail = r.range(30, 110);
  return (
    <>
      {wDefs(id)}
      <rect width={W} height={H} fill={bg} />
      <circle cx={r.range(30, 80)} cy={r.range(30, 90)} r="60" fill={`url(#${id}glow)`} opacity=".55" />
      <path d={`M-5 ${trail} Q 40 ${trail - 40} 115 ${trail - 10}`} fill="none" stroke="#c9b6e8" strokeWidth="1.2" strokeLinecap="round" strokeDasharray="1 6" />
      {gems}{bubs}
      {Array.from({ length: 5 }, (_, i) => <path key={'sp' + i} d={SPARK} transform={`translate(${r.range(6, 104)} ${r.range(6, 130)}) scale(${r.range(0.25, 0.6)})`} fill="#fff" stroke="#c9b6e8" strokeWidth=".6" />)}
    </>
  );
}

/* ---------- BUBBLE: bong bóng ánh cầu vồng trên nền trời mơ ---------- */
export function bubble(r: R, id: string): ReactNode {
  const [a, b] = r.pick([['#bfe3f2', '#e9d8f7'], ['#f7d9e6', '#cfe0f7'], ['#cdeee3', '#f1e3f6']]);
  const bubs: ReactNode[] = [];
  for (let i = 0; i < r.int(26, 38); i++) bubs.push(wBubble(id, i, r.range(0, W), r.range(0, 135), r.range(2, 13)));
  return (
    <>
      {wDefs(id)}
      <defs><linearGradient id={`${id}sk`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={a} /><stop offset="1" stopColor={b} /></linearGradient></defs>
      <rect width={W} height={H} fill={`url(#${id}sk)`} />
      <circle cx={r.range(30, 80)} cy={r.range(25, 70)} r="50" fill={`url(#${id}glow)`} opacity=".7" />
      {Array.from({ length: 50 }, (_, i) => <circle key={'d' + i} cx={r.range(0, W)} cy={r.range(0, H)} r={r.range(0.3, 1.1)} fill="#fff" opacity={r.range(0.4, 1)} />)}
      {bubs}
      {Array.from({ length: 4 }, (_, i) => <path key={'sp' + i} d={SPARK} transform={`translate(${r.range(8, 102)} ${r.range(8, 120)}) scale(${r.range(0.3, 0.7)})`} fill="#fff" />)}
    </>
  );
}

/* ---------- BOKEH: đèn đêm nhoè, vệt sáng dọc, sao trắng ---------- */
export function bokeh(r: R, id: string): ReactNode {
  const [t, b] = r.pick([['#2b2350', '#7a4a86'], ['#1f2a55', '#6a5ba8'], ['#33224a', '#a2587c']]);
  const cols = ['#ffd9a0', '#ffffff', '#cfe0ff', '#f9cfe6', '#ffb87a'];
  const lights: ReactNode[] = [];
  for (let i = 0; i < r.int(18, 26); i++) {
    const c = r.pick(cols);
    lights.push(<circle key={'l' + i} cx={r.range(0, W)} cy={r.range(0, 140)} r={r.range(3, 15)} fill={c} opacity={r.range(0.25, 0.8)} />);
  }
  const streaks = Array.from({ length: r.int(6, 10) }, (_, i) => <rect key={'s' + i} x={r.range(0, W)} y={r.range(0, 60)} width={r.range(1, 3)} height={r.range(40, 120)} fill="#fff" opacity={r.range(0.12, 0.35)} />);
  const stars = Array.from({ length: r.int(14, 22) }, (_, i) => <path key={'st' + i} d={STAR} transform={`translate(${r.range(4, 106)} ${r.range(4, 140)}) rotate(${r.range(-20, 20)}) scale(${r.range(0.25, 0.75)})`} fill="#f1e9f7" opacity={r.range(0.55, 0.95)} />);
  return (
    <>
      <defs><linearGradient id={`${id}n`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={t} /><stop offset="1" stopColor={b} /></linearGradient></defs>
      <rect width={W} height={H} fill={`url(#${id}n)`} />
      {streaks}{lights}{stars}
      <circle cx={r.range(20, 90)} cy={r.range(20, 60)} r="26" fill="#fff" opacity=".18" />
    </>
  );
}