import type { Rarity, Vibe } from '../types';

// Cứ xong bao nhiêu việc thì nhận 1 thẻ
export const EVERY = 5;

// Mốc chia hết cho 50 = siêu hiếm, chia hết cho 10 = hiếm, còn lại = thường
export function rarityFor(total: number): Rarity {
  if (total % 50 === 0) return 'ssr';
  if (total % 10 === 0) return 'r';
  return 'n';
}

export const RARITY_LABEL: Record<Rarity, string> = { n: 'Thường', r: 'Hiếm', ssr: 'Siêu hiếm' };

export const VIBE_LABEL: Record<Vibe, string> = {
  cute: 'Ver. Cute',
  cool: 'Ver. Cool',
  dream: 'Ver. Dreamy',
  retro: 'Ver. Retro',
  holo: 'Ver. Holo',
  garden: 'Ver. Garden',
  ocean: 'Ver. Ocean',
  space: 'Ver. Space',
  y2k: 'Ver. Y2K',
  neon: 'Ver. Neon',
  aurora: 'Ver. Aurora',
  glass: 'Ver. Glass',
  bubble: 'Ver. Bubble',
  bokeh: 'Ver. Bokeh',
};

// Phong cách thẻ thường / hiếm
export const COMMON_VIBES: Vibe[] = ['cute', 'cool', 'dream', 'retro', 'garden', 'ocean', 'space', 'y2k', 'neon', 'glass', 'bubble', 'bokeh'];
// Phong cách thẻ siêu hiếm
export const SSR_VIBES: Vibe[] = ['holo', 'aurora'];

// Câu nhắn in trên thẻ, chọn ngẫu nhiên. Thêm bớt tuỳ ý.
export const CARD_LINES = [
  'Giỏi quá đi em iu',
  'Anh tự hào về em',
  'Thêm một bước nữa rồi',
  'Em làm được hết mà',
  'Nghỉ xíu rồi chiến tiếp nha',
  'Ngôi sao sáng nhất văn phòng',
  'Thưởng em một cái ôm',
  'Hôm nay em đỉnh vãi ò',
  'Có anh ở đây với em nè',
  'Mệt thì nghỉ, anh đợi em',
  'Em iu vất vả ùi',
  'Việc nào em cũng xử lý được đỉnh vãi ò ',
  'Nhớ uống nước nha em iu hehe',
  'Cười lên một cái nà, xiu cấp đáng iu vũ trụ',
  'Anh luôn ủng hộ em',
  'Từng chút một cũng là tiến bộ',
  'Hôm nay em đã làm rất tốt',
  'Đừng áp lực quá nha',
  'Em là số một của anh',
  'Vươn vai một cái đi em',
  'Anh nhớ em rồi đó',
  'Em đáng được nghỉ ngơi',
  'Tối nay có ai muốn call a hem',
  'Cố lên em iu của anh',
  'Một tick nữa, một niềm vui nữa',
  'Hít thở sâu rồi làm tiếp nè',
  'Giỏi lắm, anh thương',
  'Đi chậm cũng được, miễn là đi cùng nhau',
  'Thêm một điểm cộng cho em',
  'Nhớ ăn uống đầy đủ nha',
  'Anh ở đây với em nà, lúc nào em cần',
  'Ngôi sao sáng cụa anhhhhh',
  'Việc khó em cũng vượt qua được, khó quá kể a nghe với ',
  'Em iu xứng đáng được iu thương (bởi a kkkk)',
  'Hôm nay và ngày nào cũng nhớ em',
  'Mai lại là một ngày mới rùi nà, sắp được gặp nhau',
];