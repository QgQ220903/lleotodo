import { useRef, useState } from 'react';
import type { Mode, Task } from '../types';
import { COPY } from '../config/copy';
import { burst } from '../lib/effects';
import { p2 } from '../lib/date';
import { Icon } from './Icons';

interface Props {
  task: Task; n: number; mode: Mode;
  onDone: () => void; onUndo: () => void; onStar: () => void; onWait: () => void; onRemove: () => void;
}

export function TaskRow({ task, n, mode, onDone, onUndo, onStar, onWait, onRemove }: Props) {
  const [ticking, setTicking] = useState(false);
  const ck = useRef<HTMLButtonElement>(null);
  const done = task.k === 'done', cool = mode === 'cool';

  function tick() {
    if (done) { onUndo(); return; }
    setTicking(true);
    if (ck.current) burst(ck.current, mode, task.love ? 'heart' : 'star');
    setTimeout(onDone, cool ? 280 : 460); // đợi dấu tick vẽ xong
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
        <span className="t">{task.t}</span>
        {task.love && <span className="note love">{COPY[mode].love}</span>}
        {task.wait && !done && <span className="note">{cool ? '// delay bởi: ' : '↳ delay bởi: '}{task.wait}</span>}
      </div>
      <div className="acts">
        {!done && (
          <>
            <button className={`ib ${task.star ? 'on' : ''}`} aria-label={task.star ? 'Bỏ ngôi sao' : 'Gắn ngôi sao'}
              onClick={e => { if (!task.star) burst(e.currentTarget, mode); onStar(); }}><Icon name="star" /></button>
            <button className="ib" aria-label="Ghi chú delay" onClick={onWait}><Icon name="note" /></button>
            <button className="ib" aria-label="Xoá" onClick={onRemove}><Icon name="x" /></button>
          </>
        )}
      </div>
    </div>
  );
}