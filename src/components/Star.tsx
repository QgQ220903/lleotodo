import type { Mode } from '../types';
import { isLate } from '../lib/date';

const STAR = 'M32 5l7.6 16.3 17.8 2-13.3 12.2 3.7 17.6L32 44.2 16.2 53.1l3.7-17.6L6.6 23.3l17.8-2z';

// Ngôi sao linh vật: Cute má hồng, Cool đeo kính râm. Sau 22h thì ngủ.
export function StarFace({ mode }: { mode: Mode }) {
  const late = isLate();
  if (mode === 'cute') {
    const ink = '#463c6b';
    return (
      <>
        <path d={STAR} fill="#ffe8a3" stroke={ink} strokeWidth="3" strokeLinejoin="round" />
        {late ? (
          <path d="M24 33q3 2.2 6 0M34 33q3 2.2 6 0" stroke={ink} strokeWidth="2.6" fill="none" strokeLinecap="round" />
        ) : (
          <>
            <ellipse cx="26.5" cy="32" rx="2.6" ry="3.2" fill={ink} />
            <ellipse cx="37.5" cy="32" rx="2.6" ry="3.2" fill={ink} />
            <circle cx="27.4" cy="30.8" r=".9" fill="#fff" />
            <circle cx="38.4" cy="30.8" r=".9" fill="#fff" />
          </>
        )}
        <path d="M29 38.5q3 2.8 6 0" stroke={ink} strokeWidth="2.4" fill="none" strokeLinecap="round" />
        <ellipse cx="21.5" cy="37.5" rx="3.4" ry="2.2" fill="#ffb3c8" />
        <ellipse cx="42.5" cy="37.5" rx="3.4" ry="2.2" fill="#ffb3c8" />
      </>
    );
  }
  if (mode === 'whimsy') {
    const ink = '#5f5d74';
    return (
      <>
        <defs>
          <linearGradient id="wstar" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" /><stop offset=".45" stopColor="#f6c9dd" /><stop offset="1" stopColor="#b7c8f2" /></linearGradient>
        </defs>
        <path d={STAR} fill="url(#wstar)" stroke="#fff" strokeWidth="2" strokeLinejoin="round" />
        <path d={STAR} fill="none" stroke={ink} strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M24 31.5q3 -2.4 6 0M34 31.5q3 -2.4 6 0" stroke={ink} strokeWidth="2.2" fill="none" strokeLinecap="round" />
        {late ? <path d="M29.5 38h5" stroke={ink} strokeWidth="2.2" strokeLinecap="round" /> : <path d="M28.5 37.5q3.5 3 7 0" stroke={ink} strokeWidth="2.2" fill="none" strokeLinecap="round" />}
        <circle cx="22.5" cy="19" r="2.2" fill="#fff" opacity=".95" />
        <path d="M52 8q.5 4 4 4.4-3.5.4-4 4.4-.5-4-4-4.4 3.5-.4 4-4.4z" fill="#fff" stroke={ink} strokeWidth=".8" />
      </>
    );
  }
  return (
    <>
      <path d={STAR} fill="#ffd400" stroke="#0b0b0b" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M19 28.5h26v2.2l-2.4 5.6h-6.8l-2-4.2h-3.6l-2 4.2h-6.8L19 30.7z" fill="#0b0b0b" />
      <path d="M22.5 30.5h3" stroke="#fff" strokeWidth="1.4" />
      {late
        ? <path d="M29 41h6" stroke="#0b0b0b" strokeWidth="2.4" strokeLinecap="round" />
        : <path d="M27.5 40.5q5 2.5 9-1.5" stroke="#0b0b0b" strokeWidth="2.4" fill="none" strokeLinecap="round" />}
    </>
  );
}