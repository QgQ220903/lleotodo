export type Mode = 'cute' | 'cool' | 'whimsy';

export interface Sub { id: string; t: string; done: boolean; }

export interface Task {
  id: string;
  t: string;            // nội dung việc
  k: 'todo' | 'done';   // trạng thái
  star?: boolean;       // việc quan trọng
  love?: boolean;       // việc nhỏ "từ anh iu"
  subs?: Sub[];         // việc con (một cấp); tiến độ chia đều theo số việc con
  wait?: string;        // ghi chú đang chờ
  at: number;           // lúc tạo
  doneAt?: number;      // lúc xong
}

export type Vibe = 'cute' | 'cool' | 'dream' | 'retro' | 'holo' | 'garden' | 'ocean' | 'space' | 'y2k' | 'neon' | 'aurora' | 'glass' | 'bubble' | 'bokeh';
export type Rarity = 'n' | 'r' | 'ssr'; // thường, hiếm, siêu hiếm

export interface Card {
  id: string;
  n: number;       // số thứ tự thẻ
  vibe: Vibe;      // phong cách
  rarity: Rarity;
  seed: number;    // hạt giống để vẽ hoạ tiết ngẫu nhiên (cùng seed = cùng hình)
  total: number;   // nhận ở việc thứ mấy
  line: string;    // câu nhắn trên thẻ
  at: number;      // lúc nhận
}

export interface AppData {
  mode: Mode;
  items: Task[];
  loveDay: string | null; // ngày gần nhất đã thêm việc "từ anh iu"
  cards: Card[];          // bộ sưu tập thẻ
  doneCount: number;      // số việc đang ở trạng thái xong (tự tính từ danh sách việc)
  updated: number;        // lần sửa gần nhất, dùng để đồng bộ
}