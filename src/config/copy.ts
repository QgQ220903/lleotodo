import type { Mode } from '../types';
import { LOVE } from './love';

// Cách mỗi phiên bản "nói chuyện"
export const COPY: Record<Mode, {
  hello: (h: number) => string;
  sub: (todo: number, done: number) => string;
  ver: string; ph: string; add: string; todo: string; done: string;
  n: (n: number) => string; empty: string; sig: string; toastAdd: string; love: string;
  doneK: string; doneH: string; ok: string; ctK: string; ctB: string; modeT: string; lt: string;
  prog: (left: number) => string; deck: string;
}> = {
  cute: {
    hello: h => (h < 11 ? 'Sáng rồi nè' : h < 14 ? 'Trưa rồi nè' : h < 18 ? 'Chiều rồi nè' : 'Tối rồi nè') + ', ' + LOVE.name,
    sub: (t, d) => t ? `Còn ${t} việc xíu xiu thui${d ? ', xong ' + d + ' rồi nè' : ''}` : 'Hôm nay trống trơn, quá đã',
    ver: 'VER. CUTE ♡', ph: 'Hôm nay mình làm gì nà?', add: 'Thêm nè', todo: 'Tracklist hôm nay', done: 'Xong rùi nè',
    n: n => n + ' bài', empty: 'Hết việc rồi, nhắn cho anh ikkk!', sig: 'làm bởi Quinn IT Quận 7 của LLEO, cho LLeo Sale 3♡',
    toastAdd: 'Thêm vào tracklist rồi nè!', love: 'từ anh iu Quinn IT của em hehehe ♡',
    doneK: 'Xong hết việc hôm nay', doneH: `Giỏi quá đi ${LOVE.name}!`, ok: 'Hihi',
    ctK: 'Bí mật của ngôi sao', ctB: 'Thương anh iu', modeT: 'Đổi sang Ver. Cute nè', lt: 'Track bonus',
    prog: l => `Còn ${l} việc nữa là có thẻ mới nè`, deck: 'Bộ thẻ',
  },
  cool: {
    hello: h => (h < 11 ? 'Ca sáng' : h < 14 ? 'Ca trưa' : h < 18 ? 'Ca chiều' : 'Ca đêm'),
    sub: (t, d) => `${LOVE.name} · ${t} track đang mở · ${d} đã xong`,
    ver: 'VER. COOL', ph: 'Nhập track mới_', add: 'Thêm ↵', todo: 'Tracklist', done: 'Đã thu xong',
    n: n => '[' + String(n).padStart(2, '0') + ']', empty: 'Không còn track nào. So fresh so clean.', sig: 'Produced by Quinn IT quận 7 của LLEO · for LLeo Sale 3',
    toastAdd: 'Đã thêm track', love: 'feat. anh iu',
    doneK: 'All tracks cleared', doneH: 'Full album', ok: 'Đóng',
    ctK: 'Hidden track · đếm ngày', ctB: 'Đã nhận', modeT: 'Ver. Cool: loaded', lt: 'Hidden track',
    prog: l => `Thẻ tiếp theo: còn ${l} track`, deck: 'Bộ thẻ',
  },
  whimsy: {
    hello: h => (h < 11 ? 'Buổi sáng' : h < 14 ? 'Buổi trưa' : h < 18 ? 'Buổi chiều' : 'Buổi tối') + ' của ' + LOVE.name,
    sub: (t, d) => t ? `${t} việc đang chờ trong ánh sao${d ? ', ' + d + ' việc đã toả sáng' : ''}` : 'Hôm nay trời trong, không còn gì chờ em',
    ver: 'VER. WHIMSICAL', ph: 'Hôm nay mình làm gì nào?', add: 'Thêm vào', todo: 'Những việc đang đợi', done: 'Những việc đã toả sáng',
    n: n => n + ' việc', empty: 'Không còn việc nào. Em có thể ngắm sao rồi.', sig: 'anh iu viết riêng cho LLeo ✦', toastAdd: 'Đã thêm vào danh sách',
    love: 'từ anh iu ✦',
    doneK: 'Một ngày trọn vẹn', doneH: 'Người toả sáng là em', ok: 'Cảm ơn anh iu', ctK: 'Điều bí mật', ctB: 'Thương anh iu', modeT: 'Ver. Whimsical đã sáng lên', lt: 'Lời thì thầm',
    prog: l => `Còn ${l} việc nữa là có thẻ mới nè`, deck: 'Bộ thẻ',
  },
};