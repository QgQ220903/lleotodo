import { useEffect, useRef, type ReactNode } from 'react';
import type { Mode } from '../types';

interface Props { mode: Mode; onClose: () => void; locked?: boolean; children: ReactNode; }

// Hộp thoại dùng chung. locked = không cho đóng (màn hình đăng nhập)
export function Modal({ mode, onClose, locked, children }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const close = useRef(onClose);
  close.current = onClose;

  // Chỉ focus một lần khi hộp mở (không focus lại mỗi lần gõ phím)
  useEffect(() => {
    const t = setTimeout(() => (box.current?.querySelector('input') ?? box.current?.querySelector<HTMLElement>('.btn:last-child'))?.focus(), 60);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape' && !locked) close.current(); };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, [locked]);

  return (
    <div className="ov show" onClick={e => { if (e.target === e.currentTarget && !locked) close.current(); }}>
      <div className="card" ref={box} role="dialog" aria-modal="true">
        {mode === 'cool' && <div className="tape" />}
        {children}
      </div>
    </div>
  );
}