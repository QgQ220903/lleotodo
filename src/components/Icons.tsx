// Bộ biểu tượng dùng chung, gọi bằng <use href="#tên" />
export function IconDefs() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
      <symbol id="star" viewBox="0 0 24 24"><path d="M12 2.6l2.7 5.8 6.3.7-4.7 4.3 1.3 6.2L12 16.5l-5.6 3.1 1.3-6.2L3 9.1l6.3-.7z" /></symbol>
      <symbol id="spark" viewBox="0 0 24 24"><path d="M12 1Q12.8 11.2 23 12Q12.8 12.8 12 23Q11.2 12.8 1 12Q11.2 11.2 12 1Z" /></symbol>
      <symbol id="heart" viewBox="0 0 24 24"><path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 4.5 6.7 4.5c2.1 0 3.5 1.1 5.3 3 1.8-1.9 3.2-3 5.3-3 3.7 0 5.8 3.9 4.3 7.3C19.5 16.4 12 21 12 21z" /></symbol>
      <symbol id="bubble" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" /></symbol>
      <symbol id="sq" viewBox="0 0 24 24"><rect x="5" y="5" width="14" height="14" /></symbol>
      <symbol id="note" viewBox="0 0 24 24"><path d="M5 4h11l3 3v13H5z" /><path d="M9 10h6M9 14h4" /></symbol>
      <symbol id="list" viewBox="0 0 24 24"><path d="M9 6h11M9 12h11M9 18h11" /><path d="M4 6h.01M4 12h.01M4 18h.01" /></symbol>
      <symbol id="pen" viewBox="0 0 24 24"><path d="M4 20l1-4L16.5 4.5a2 2 0 013 3L8 19z" /><path d="M14.5 6.5l3 3" /></symbol>
      <symbol id="x" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18" /></symbol>
    </svg>
  );
}

export const Icon = ({ name }: { name: string }) => <svg><use href={`#${name}`} /></svg>;