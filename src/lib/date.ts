import { LOVE } from '../config/love';

const DAY = 864e5;
export const p2 = (n: number) => String(n).padStart(2, '0');
export const dkey = (t: number) => { const d = new Date(t); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; };
const mid = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
export const since = (a: readonly [number, number, number]) => Math.round((mid(new Date()).getTime() - new Date(a[0], a[1] - 1, a[2]).getTime()) / DAY);
export const isLate = () => { const h = new Date().getHours(); return h >= 22 || h < 4; };
export const fmt = (a: readonly [number, number, number]) => `${p2(a[2])}.${p2(a[1])}.${a[0]}`;

// Lời nhắn đặc biệt theo ngày
export function specialNote(): string | null {
  const d = new Date(), y = d.getFullYear(), m = d.getMonth() + 1, dd = d.getDate();
  const [ly, lm, ld] = LOVE.love, [my, mm, md] = LOVE.met;
  if (m === lm && dd === ld && y > ly) return `Tròn ${y - ly} năm yêu nhau rồi đó em iu.`;
  if (LOVE.birthday && m === LOVE.birthday[0] && dd === LOVE.birthday[1]) return `Chúc mừng sinh nhật ${LOVE.name}! Hôm nay em là ngôi sao sáng nhất.`;
  if (m === mm && dd === md && y > my) return 'Hôm nay là ngày mình biết nhau đó.';
  if (isLate()) return LOVE.late;
  return null;
}