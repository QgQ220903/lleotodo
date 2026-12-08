import { useRef, useState, type FormEvent } from 'react';
import type { Mode, Task } from '../types';
import { COPY } from '../config/copy';
import { burst } from '../lib/effects';
import { p2 } from '../lib/date';
import { Icon } from './Icons';

interface Props {
  task: Task; n: number; mode: Mode;
  onDone: () => void; onUndo: () => void; onStar: () => void; onWait: () => void; onRemove: () => void;
  onRename: (text: string) => void; onRenameSub: (sid: string, text: string) => void;
  onAddSub: (text: string) => void; onToggleSub: (sid: string) => void; onRemoveSub: (sid: string) => void;
}

export function TaskRow({ task, n, mode, onDone, onUndo, onStar, onWait, onRemove, onRename, onRenameSub, onAddSub, onToggleSub, onRemoveSub }: Props) {
  const [ticking, setTicking] = useState(false);
  const [open, setOpen] = useState(false);
  const [text, setText] = useState('');
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState('');
  const [editSid, setEditSid] = useState<string | null>(null);
  const [subDraft, setSubDraft] = useState('');
  const ck = useRef<HTMLButtonElement>(null);
  const done = task.k === 'done', cool = mode === 'cool';
  const subs = task.subs ?? [];
  const subDone = subs.filter(s => s.done).length;
  const pct = subs.length ? Math.round((subDone / subs.length) * 100) : 0;

  function tick() {
    if (done) { onUndo(); return; }
    setTicking(true);
    if (ck.current) burst(ck.current, mode, task.love ? 'heart' : 'star');
    setTimeout(onDone, cool ? 280 : 460); // đợi dấu tick vẽ xong
  }

  function startEdit() { setDraft(task.t); setEditing(true); }
  function saveEdit() {
    const v = draft.trim();
    setEditing(false);
    if (v && v !== task.t) onRename(v);
  }
  function startSub(sid: string, t: string) { setSubDraft(t); setEditSid(sid); }
  function saveSub() {
    const sid = editSid, v = subDraft.trim();
    setEditSid(null);
    if (sid && v) onRenameSub(sid, v);
  }
  const keys = (save: () => void, cancel: () => void) => (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') { e.preventDefault(); save(); }
    else if (e.key === 'Escape') { e.stopPropagation(); cancel(); }
  };

  function addSub(e: FormEvent) {
    e.preventDefault();
    const v = text.trim();
    if (!v) return;
    setText('');
    onAddSub(v);
  }

  const cls = ['ln', task.star && !done && 'star', task.love && 'love', done && 'done', ticking && cool && 'glitch'].filter(Boolean).join(' ');
  return (
    <div className={cls}>
      <span className="no">{done ? (cool ? '--' : mode === 'whimsy' ? '✦' : '♡') : p2(n)}</span>
      <button ref={ck} className={`ck ${done || ticking ? 'on' : ''} ${ticking ? 'draw' : ''}`} onClick={tick} aria-label={`${done ? 'Bỏ đánh dấu' : 'Đánh dấu xong'}: ${task.t}`}>
        <svg viewBox="0 0 24 24">
          <path d={cool ? 'M4.5 12.5l5 5L20 7' : 'M5 12.8c2 1.5 3.4 3.1 4.4 5C12.2 11.7 15.6 7.6 20 4.6'} />
        </svg>
      </button>
      <div className="tx">
        {editing ? (
          <input className="editIn" autoFocus value={draft} maxLength={200} aria-label="Sửa nội dung việc"
            onChange={e => setDraft(e.target.value)} onBlur={saveEdit} onKeyDown={keys(saveEdit, () => setEditing(false))} />
        ) : done ? <span className="t">{task.t}</span> : (
          <span className="t canEdit" onClick={startEdit}>{task.t}</span>
        )}
        {task.love && <span className="note love">{COPY[mode].love}</span>}
        {task.wait && !done && <span className="note">{cool ? '// delay bởi: ' : '↳ delay bởi: '}{task.wait}</span>}
        {subs.length > 0 && (
          <span className="sp" role="img" aria-label={`${subDone} trên ${subs.length} việc con, ${pct} phần trăm`}>
            <span className="bar"><i style={{ width: `${pct}%` }} /></span>
            <span className="num">{subDone}/{subs.length} · {pct}%</span>
          </span>
        )}
      </div>
      <div className="acts">
        {!done && (
          <>
            <button className={`ib ${task.star ? 'on' : ''}`} aria-label={task.star ? 'Bỏ ngôi sao' : 'Gắn ngôi sao'}
              onClick={e => { if (!task.star) burst(e.currentTarget, mode); onStar(); }}><Icon name="star" /></button>
            <button className="ib" aria-label="Sửa nội dung" onMouseDown={e => e.preventDefault()} onClick={startEdit}><Icon name="pen" /></button>
            <button className={`ib ${subs.length || open ? 'has' : ''}`} aria-expanded={open} aria-label="Việc con" onClick={() => setOpen(o => !o)}><Icon name="list" /></button>
            <button className="ib" aria-label="Ghi chú delay" onClick={onWait}><Icon name="note" /></button>
            <button className="ib" aria-label="Xoá" onClick={onRemove}><Icon name="x" /></button>
          </>
        )}
      </div>
      {!done && open && (
        <div className="subs">
          {subs.map(s => (
            <div key={s.id} className={`sub ${s.done ? 'on' : ''}`}>
              <button className="sck" onClick={() => onToggleSub(s.id)} aria-label={`${s.done ? 'Bỏ đánh dấu' : 'Đánh dấu xong'} việc con: ${s.t}`}>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.8l4.2 4.4L19.5 6.5" /></svg>
              </button>
              {editSid === s.id ? (
                <input className="editIn" autoFocus value={subDraft} maxLength={200} aria-label="Sửa việc con"
                  onChange={e => setSubDraft(e.target.value)} onBlur={saveSub} onKeyDown={keys(saveSub, () => setEditSid(null))} />
              ) : <span className="st canEdit" onClick={() => startSub(s.id, s.t)}>{s.t}</span>}
              <button className="ib" aria-label={`Xoá việc con: ${s.t}`} onClick={() => onRemoveSub(s.id)}><Icon name="x" /></button>
            </div>
          ))}
          <form className="subAdd" onSubmit={addSub}>
            <input value={text} onChange={e => setText(e.target.value)} placeholder="Thêm việc con" aria-label={`Thêm việc con cho: ${task.t}`} autoComplete="off" />
            <button type="submit">Thêm</button>
          </form>
        </div>
      )}
      {done && subs.length > 0 && <span className="subNote">{subs.length}/{subs.length} việc con</span>}
    </div>
  );
}