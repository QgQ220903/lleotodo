import { useEffect, useState, type FormEvent } from 'react';
import type { Card, Mode, Task } from '../types';
import { COPY } from '../config/copy';
import { LOVE } from '../config/love';
import { dkey, fmt, p2, since } from '../lib/date';
import { Modal } from './Modal';
import { CardView } from './CardView';
import { EVERY, RARITY_LABEL } from '../config/cards';

type Base = { mode: Mode; onClose: () => void };

export function AllDoneDialog({ mode, onClose }: Base) {
  const c = COPY[mode];
  return (
    <Modal mode={mode} onClose={onClose}>
      <div className="kick">{c.doneK}</div>
      <h3>{c.doneH}</h3>
      <p className="msg">{LOVE.msg}</p>
      <div className="sg">— {LOVE.me}</div>
      <div className="row"><button className="btn" onClick={onClose}>{c.ok}</button></div>
    </Modal>
  );
}

export function CounterDialog({ mode, onClose }: Base) {
  const c = COPY[mode];
  return (
    <Modal mode={mode} onClose={onClose}>
      <div className="kick">{c.ctK}</div>
      <div className="big">{since(LOVE.love) + 1}</div>
      <h3>ngày bên nhau</h3>
      <p className="sm">Biết nhau từ {fmt(LOVE.met)}, hôm nay là ngày thứ {since(LOVE.met) + 1}.<br />Yêu nhau từ {fmt(LOVE.love)}.</p>
      <div className="row"><button className="btn" onClick={onClose}>{c.ctB}</button></div>
    </Modal>
  );
}

export function LetterDialog({ mode, onClose }: Base) {
  return (
    <Modal mode={mode} onClose={onClose}>
      <div className="kick">{COPY[mode].lt} · gửi {LOVE.name}</div>
      <h3>Em gọi anh hả?</h3>
      <p className="msg">{LOVE.msg}</p>
      <p className="sm">Hôm nay là ngày thứ {since(LOVE.love) + 1} mình yêu nhau.</p>
      <div className="sg">— {LOVE.me}</div>
      <div className="row"><button className="btn" onClick={onClose}>Gấp thư lại</button></div>
    </Modal>
  );
}

// Nhận thẻ mới: thẻ lật từ mặt sau sang mặt trước
export function NewCardDialog({ mode, onClose, card, allDone }: Base & { card: Card; allDone: boolean }) {
  const [flip, setFlip] = useState(false);
  useEffect(() => { const t = setTimeout(() => setFlip(true), 80); return () => clearTimeout(t); }, []);
  const big = card.rarity === 'ssr';
  return (
    <Modal mode={mode} onClose={onClose}>
      <div className="kick">Xong {card.total} việc · em nhận được</div>
      <h3>{big ? 'Thẻ siêu hiếm!' : card.rarity === 'r' ? 'Thẻ hiếm!' : 'Thẻ mới nè'}</h3>
      <div className="stage"><div className={`flip ${flip ? 'go' : ''}`}><div className="back"><span>SỔ VIỆC</span></div><CardView card={card} /></div></div>
      {allDone && <><p className="msg">{LOVE.msg}</p><div className="sg">— {LOVE.me}</div></>}
      <div className="row"><button className="btn" onClick={onClose}>Cất vào bộ thẻ</button></div>
    </Modal>
  );
}

// Bộ sưu tập: lưới thẻ nhỏ, bấm vào để xem to
export function CollectionDialog({ mode, onClose, cards, doneCount }: Base & { cards: Card[]; doneCount: number }) {
  const [view, setView] = useState<Card | null>(null);
  const left = EVERY - (doneCount % EVERY);
  const count = (r: Card['rarity']) => cards.filter(c => c.rarity === r).length;
  return (
    <Modal mode={mode} onClose={onClose}>
      <div className="kick">Bộ thẻ của {LOVE.name}</div>
      <h3>{view ? `Thẻ số ${view.n}` : `${cards.length} thẻ`}</h3>
      {view ? (
        <>
          <CardView card={view} />
          <div className="row"><button className="btn gh" onClick={() => setView(null)}>Quay lại bộ thẻ</button></div>
        </>
      ) : (
        <>
          <p className="sm" style={{ marginTop: 0 }}>
            Đã xong {doneCount} việc · {RARITY_LABEL.r} {count('r')} · {RARITY_LABEL.ssr} {count('ssr')}<br />
            Còn {left} việc nữa là có thẻ tiếp theo.
          </p>
          {cards.length ? (
            <div className="cgrid">
              {[...cards].reverse().map(c => (
                <button key={c.id} className="cbtn" onClick={() => setView(c)} aria-label={`Xem thẻ số ${c.n}`}><CardView card={c} mini /></button>
              ))}
            </div>
          ) : <p className="sm">Chưa có thẻ nào. Cứ xong {EVERY} việc là nhận một thẻ, hình vẽ ngẫu nhiên không thẻ nào giống thẻ nào.</p>}
          <div className="row"><button className="btn" onClick={onClose}>Đóng</button></div>
        </>
      )}
    </Modal>
  );
}

export function WaitDialog({ mode, onClose, task, onSave }: Base & { task: Task; onSave: (v: string) => void }) {
  const [v, setV] = useState(task.wait ?? '');
  const submit = (e: FormEvent) => { e.preventDefault(); onSave(v.trim()); onClose(); };
  return (
    <Modal mode={mode} onClose={onClose}>
      <div className="kick">Ghi chú</div>
      <h3>Công việc này đang bị delay</h3>
      <p className="sm" style={{ marginTop: 0 }}>{task.t}</p>
      <form onSubmit={submit}>
        <label className="fld">Em đang bị delay bởi
          <input value={v} onChange={e => setV(e.target.value)} />
        </label>
        <div className="row">
          <button type="button" className="btn gh" onClick={onClose}>Huỷ</button>
          {task.wait && <button type="button" className="btn gh" onClick={() => { onSave(''); onClose(); }}>Hết delay rồi</button>}
          <button className="btn" type="submit">Lưu</button>
        </div>
      </form>
    </Modal>
  );
}

export function LoginDialog({ mode, onSignIn }: { mode: Mode; onSignIn: (email: string, pw: string) => Promise<string | null> }) {
  const cool = mode === 'cool';
  const [email, setEmail] = useState('');
  const [pw, setPw] = useState('');
  const [err, setErr] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  async function submit(e: FormEvent) {
    e.preventDefault(); setBusy(true);
    setErr(await onSignIn(email.trim(), pw));
    setBusy(false);
  }
  return (
    <Modal mode={mode} onClose={() => {}} locked>
      <div className="kick">{cool ? 'Access · chỉ dành cho LLeo' : 'Chào mừng em iu'}</div>
      <h3>{cool ? 'Đăng nhập' : 'Đăng nhập nè'}</h3>
      <form onSubmit={submit}>
        <label className="fld">Email<input type="email" autoComplete="username" required value={email} onChange={e => setEmail(e.target.value)} /></label>
        <label className="fld">Mật khẩu<input type="password" autoComplete="current-password" required value={pw} onChange={e => setPw(e.target.value)} /></label>
        {err && <p className="sm" style={{ color: cool ? '#ff3b30' : '#e35d8a' }}>{err}</p>}
        <div className="row"><button className="btn" type="submit" disabled={busy}>{cool ? 'Vào ↵' : 'Vào thôi'}</button></div>
      </form>
      <p className="sm">Đăng nhập một lần trên mỗi máy là xong. Việc sẽ tự đồng bộ giữa laptop và điện thoại.</p>
    </Modal>
  );
}

// Lịch sử: mọi việc đã xong, xem theo ngày hoặc theo tháng, mỗi nhóm thu gọn / mở ra được
export function HistoryDialog({ mode, onClose, items }: Base & { items: Task[] }) {
  const [view, setView] = useState<'day' | 'month'>('day');
  const done = items.filter(t => t.k === 'done' && t.doneAt).sort((a, b) => (b.doneAt ?? 0) - (a.doneAt ?? 0));
  const todayKey = dkey(Date.now());
  const thisMonth = new Date().getFullYear() + '-' + (new Date().getMonth() + 1);

  const groups: { key: string; label: string; list: Task[] }[] = [];
  for (const t of done) {
    const d = new Date(t.doneAt!);
    const k = view === 'day' ? dkey(t.doneAt!) : d.getFullYear() + '-' + (d.getMonth() + 1);
    let g = groups[groups.length - 1];
    if (!g || g.key !== k) {
      const label = view === 'day'
        ? (k === todayKey ? 'Hôm nay' : d.toLocaleDateString('vi-VN', { weekday: 'long' }) + ' · ' + p2(d.getDate()) + '.' + p2(d.getMonth() + 1) + '.' + d.getFullYear())
        : (k === thisMonth ? 'Tháng này' : 'Tháng ' + (d.getMonth() + 1) + ' · ' + d.getFullYear());
      g = { key: k, label, list: [] };
      groups.push(g);
    }
    g.list.push(t);
  }
  const dd = (t: Task) => { const d = new Date(t.doneAt!); return p2(d.getDate()) + '.' + p2(d.getMonth() + 1); };

  return (
    <Modal mode={mode} onClose={onClose}>
      <div className="kick">Lịch sử công việc</div>
      <h3>{done.length} việc đã xong</h3>
      <div className="seg" role="group" aria-label="Kiểu xem">
        <button aria-pressed={view === 'day'} onClick={() => setView('day')}>Theo ngày</button>
        <button aria-pressed={view === 'month'} onClick={() => setView('month')}>Theo tháng</button>
      </div>
      {groups.length ? (
        <div className="hist">
          {groups.map((g, i) => (
            <details key={view + g.key} open={i === 0}>
              <summary><span>{g.label}</span><em>{g.list.length}</em></summary>
              <ul>{g.list.map(t => (
                <li key={t.id}>
                  {view === 'month' && <b>{dd(t)}</b>}{t.t}
                  {t.subs && t.subs.length > 0 && <ul className="hsub">{t.subs.map(s => <li key={s.id}>{s.t}</li>)}</ul>}
                </li>
              ))}</ul>
            </details>
          ))}
        </div>
      ) : <p className="sm">Chưa có việc nào xong. Xong việc nào là nó nằm ở đây.</p>}
      <div className="row"><button className="btn" onClick={onClose}>Đóng</button></div>
    </Modal>
  );
}

export function ResetDialog({ mode, onClose, onConfirm }: Base & { onConfirm: () => void }) {
  return (
    <Modal mode={mode} onClose={onClose}>
      <div className="kick">Cẩn thận nha</div>
      <h3>Xoá hết dữ liệu?</h3>
      <p className="sm" style={{ marginTop: 0 }}>Tất cả việc, lịch sử và bộ thẻ sẽ bị xoá, trên mọi thiết bị. Không lấy lại được.</p>
      <div className="row">
        <button className="btn gh" onClick={onClose}>Thôi</button>
        <button className="btn" onClick={() => { onConfirm(); onClose(); }}>Xoá hết</button>
      </div>
    </Modal>
  );
}