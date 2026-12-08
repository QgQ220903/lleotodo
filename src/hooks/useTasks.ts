import { useCallback, useEffect, useRef, useState } from 'react';
import type { AppData, Card, Mode, Sub, Task } from '../types';
import { supabase } from '../lib/supabase';
import { dkey, since } from '../lib/date';
import { LOVE } from '../config/love';
import { CARD_LINES, COMMON_VIBES, EVERY, SSR_VIBES, rarityFor } from '../config/cards';

const KEY = 'lleo-v1';
const uid = () => Math.random().toString(36).slice(2, 9);

// Số việc đã xong luôn tính thẳng từ danh sách việc, không lưu số riêng nên không bao giờ lệch
const countDone = (items: Task[]) => items.filter(t => t.k === 'done').length;

function normalize(d: Partial<AppData> | null | undefined): AppData {
  const items = Array.isArray(d?.items) ? d!.items : [];
  return {
    mode: d?.mode === 'cool' || d?.mode === 'whimsy' ? d.mode : 'cute',
    items,
    loveDay: d?.loveDay ?? null,
    cards: Array.isArray(d?.cards) ? d!.cards : [],
    doneCount: countDone(items),
    updated: d?.updated ?? 0,
  };
}

// Chọn phong cách ngẫu nhiên, tránh trùng với thẻ liền trước
function pickVibe(seed: number, last?: Card['vibe']) {
  const pool = COMMON_VIBES.filter(v => v !== last);
  return pool[seed % pool.length];
}

// Tạo thẻ mới ở mốc `total` việc
function makeCard(total: number, n: number, lastVibe?: Card['vibe']): Card {
  const rarity = rarityFor(total);
  const seed = Math.floor(Math.random() * 2 ** 31);
  return {
    id: uid(), n, rarity, seed, total, at: Date.now(),
    vibe: rarity === 'ssr' ? SSR_VIBES[seed % SSR_VIBES.length] : pickVibe(seed, lastVibe),
    line: CARD_LINES[Math.floor(Math.random() * CARD_LINES.length)],
  };
}
function load(): AppData {
  try {
    const s = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (s && Array.isArray(s.items)) return normalize(s);
  } catch { /* bỏ qua */ }
  return normalize(null); // lần đầu: trống trơn
}

export function useTasks(userId: string | null) {
  const [data, setData] = useState<AppData>(load);
  const [status, setStatus] = useState('');
  const [loaded, setLoaded] = useState(!supabase);
  const dirty = useRef(false);
  const ref = useRef(data);
  ref.current = data;

  // Lưu trên máy mỗi khi đổi
  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(data)); } catch { /* đầy bộ nhớ */ } }, [data]);

  // Mọi thay đổi đi qua đây: đánh dấu cần đồng bộ
  const update = useCallback((fn: (d: AppData) => AppData) => {
    dirty.current = true;
    setData(d => { const n = fn(d); return { ...n, doneCount: countDone(n.items), updated: Date.now() }; });
  }, []);

  // Đẩy lên Supabase (chờ 0,4 giây để gộp nhiều thao tác)
  useEffect(() => {
    if (!supabase || !userId || !dirty.current) return;
    setStatus('Đang lưu…');
    const t = setTimeout(async () => {
      const { error } = await supabase!.from('lists').upsert({ user_id: userId, data: ref.current, updated_at: new Date().toISOString() });
      if (error) setStatus(navigator.onLine ? 'Chưa lưu được lên mạng' : 'Ngoại tuyến · sẽ tự đồng bộ');
      else { dirty.current = false; setStatus('Đã đồng bộ'); }
    }, 400);
    return () => clearTimeout(t);
  }, [data, userId]);

  // Kéo bản mới nhất về
  const pull = useCallback(async () => {
    if (!supabase || !userId) return;
    const { data: row, error } = await supabase.from('lists').select('data').eq('user_id', userId).maybeSingle();
    if (error) { setStatus('Chưa đọc được dữ liệu'); return; }
    if (!row) { dirty.current = true; setData(d => ({ ...d })); return; } // lần đầu: đẩy dữ liệu trên máy lên
    const remote = normalize(row.data as AppData);
    if (!dirty.current && remote.updated > ref.current.updated) setData(remote);
    setStatus('Đã đồng bộ');
  }, [userId]);

  useEffect(() => {
    if (!supabase || !userId) return;
    pull().then(() => setLoaded(true));
    const onVis = () => { if (document.visibilityState === 'visible') pull(); };
    const onOnline = () => { if (dirty.current) setData(d => ({ ...d })); pull(); };
    document.addEventListener('visibilitychange', onVis);
    addEventListener('focus', pull);
    addEventListener('online', onOnline);
    const iv = setInterval(pull, 60000);
    return () => {
      document.removeEventListener('visibilitychange', onVis);
      removeEventListener('focus', pull);
      removeEventListener('online', onOnline);
      clearInterval(iv);
    };
  }, [userId, pull]);

  // Mỗi ngày một việc nhỏ "từ anh iu": chỉ xuất hiện sau khi em đã tự thêm việc đầu tiên trong ngày
  const loveGuard = useRef('');
  useEffect(() => {
    if (!loaded) return;
    const today = dkey(Date.now());
    if (data.loveDay === today || loveGuard.current === today) return;
    if (!data.items.some(t => !t.love && dkey(t.at) === today)) return;
    loveGuard.current = today;
    update(d => ({
      ...d,
      loveDay: today,
      items: [...d.items, { id: uid(), t: LOVE.tasks[since(LOVE.love) % LOVE.tasks.length], k: 'todo', love: true, at: Date.now() }],
    }));
  }, [loaded, data, update]);

  // Thẻ mới nếu việc tiếp theo hoàn thành sẽ chạm mốc
  const earnCard = (d: AppData): Card | null => {
    const total = d.doneCount + 1;
    // Mỗi mốc chỉ có một thẻ: tick, bỏ tick rồi tick lại không nhận thêm
    return total % EVERY === 0 && !d.cards.some(c => c.total === total)
      ? makeCard(total, d.cards.length + 1, d.cards[d.cards.length - 1]?.vibe) : null;
  };

  // Sửa danh sách việc con của một việc đang làm; đủ hết thì việc lớn tự xong
  function setSubs(id: string, fn: (subs: Sub[]) => Sub[]): { completed: boolean; card: Card | null } {
    const d = ref.current, t = d.items.find(x => x.id === id);
    if (!t || t.k !== 'todo') return { completed: false, card: null };
    const subs = fn(t.subs ?? []);
    const all = subs.length > 0 && subs.every(s => s.done);
    const card = all ? earnCard(d) : null;
    update(x => ({
      ...x,
      items: x.items.map(i => (i.id !== id ? i : { ...i, subs: subs.length ? subs : undefined, ...(all ? { k: 'done' as const, doneAt: Date.now() } : {}) })),
      cards: card ? [...x.cards, card] : x.cards,
    }));
    return { completed: all, card };
  }

  const edit = (id: string, fn: (t: Task) => Task) => update(d => ({ ...d, items: d.items.map(t => (t.id === id ? fn(t) : t)) }));

  return {
    data, status,
    add: (t: string) => update(d => ({ ...d, items: [...d.items, { id: uid(), t, k: 'todo', at: Date.now() }] })),
    // Đánh dấu xong. Trả về thẻ mới nếu vừa chạm mốc, không thì null
    done: (id: string): Card | null => {
      const d = ref.current;
      if (d.items.find(t => t.id === id)?.k !== 'todo') return null;
      const card = earnCard(d);
      update(x => ({
        ...x,
        // việc có việc con: tick tay thì các việc con còn lại cũng xong
        items: x.items.map(t => (t.id === id ? { ...t, k: 'done', doneAt: Date.now(), subs: t.subs?.map(s => ({ ...s, done: true })) } : t)),
        cards: card ? [...x.cards, card] : x.cards,
      }));
      return card;
    },
    // Bỏ đánh dấu: việc quay lại danh sách, số việc đã xong tự giảm, việc con về chưa xong
    undo: (id: string) => update(x => ({
      ...x,
      items: x.items.map(t => (t.id === id ? { ...t, k: 'todo', doneAt: undefined, subs: t.subs?.map(s => ({ ...s, done: false })) } : t)),
    })),
    // Việc con. Đủ hết việc con thì việc lớn tự xong (kết quả cho biết có xong không, và có thẻ mới không)
    addSub: (id: string, text: string) => setSubs(id, subs => [...subs, { id: uid(), t: text, done: false }]),
    toggleSub: (id: string, sid: string) => setSubs(id, subs => subs.map(s => (s.id === sid ? { ...s, done: !s.done } : s))),
    removeSub: (id: string, sid: string) => setSubs(id, subs => subs.filter(s => s.id !== sid)),
    // Sửa chữ của việc con (không đổi trạng thái xong/chưa)
    renameSub: (id: string, sid: string, text: string) => { setSubs(id, subs => subs.map(s => (s.id === sid ? { ...s, t: text } : s))); },
    // Xoá sạch việc và thẻ, giữ lại phiên bản giao diện. Tự đồng bộ sang mọi thiết bị.
    reset: () => update(d => ({ ...normalize(null), mode: d.mode })),
    toggleStar: (id: string) => edit(id, t => ({ ...t, star: !t.star })),
    // Sửa nội dung việc (bỏ qua nếu để trống)
    rename: (id: string, t: string) => { const v = t.trim(); if (v) edit(id, x => ({ ...x, t: v })); },
    setWait: (id: string, wait: string) => edit(id, t => ({ ...t, wait: wait || undefined })),
    remove: (id: string) => update(d => ({ ...d, items: d.items.filter(t => t.id !== id) })),
    setMode: (mode: Mode) => update(d => ({ ...d, mode })),
  };
}