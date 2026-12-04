import { useRef } from 'react';
import type { Mode } from '../types';
import { COPY } from '../config/copy';
import { burst } from '../lib/effects';
import { CoverArt } from './CoverArt';
import { StarFace } from './Star';

interface Props { mode: Mode; todo: number; done: number; onSecret: () => void; }

export function Cover({ mode, todo, done, onSecret }: Props) {
  const c = COPY[mode];
  const timer = useRef<number>(undefined);
  const btn = useRef<HTMLButtonElement>(null);
  const stop = () => clearTimeout(timer.current);

  return (
    <section className="cover" aria-label="Bìa album hôm nay">
      <div className="art"><CoverArt mode={mode} /></div>
      <div className="cvTop">
        {/* Bấm: sao lấp lánh. Giữ ~1 giây: đếm ngày bên nhau */}
        <button
          ref={btn}
          className="logo"
          aria-label="Ngôi sao. Giữ lâu để xem điều bí mật"
          onPointerDown={e => { e.preventDefault(); timer.current = window.setTimeout(onSecret, 900); }}
          onPointerUp={stop} onPointerLeave={stop} onPointerCancel={stop}
          onContextMenu={e => e.preventDefault()}
          onClick={() => btn.current && burst(btn.current, mode, 'spark')}
          onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onSecret(); } }}
        >
          <svg viewBox="0 0 64 64" aria-hidden="true"><StarFace mode={mode} /></svg>
        </button>
        <span className="vtag">{c.ver}</span>
      </div>
      <div className="cvBot">
        <h1>{c.hello(new Date().getHours())}</h1>
        <p className="sub">{c.sub(todo, done)}</p>
      </div>
    </section>
  );
}