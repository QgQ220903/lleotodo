import type { Card } from '../types';
import { RARITY_LABEL, VIBE_LABEL } from '../config/cards';
import { p2 } from '../lib/date';
import { CardArt } from './CardArt';

// Khung thẻ: hình vẽ + nhãn phong cách + độ hiếm + câu nhắn
export function CardView({ card, mini }: { card: Card; mini?: boolean }) {
  const d = new Date(card.at);
  return (
    <div className={`tcard v-${card.vibe} r-${card.rarity} ${mini ? 'mini' : ''}`}>
      <CardArt card={card} />
      <span className="vb">{VIBE_LABEL[card.vibe]}</span>
      {card.rarity !== 'n' && <span className="rr">{RARITY_LABEL[card.rarity]}</span>}
      <div className="cc">
        <b>{card.line}</b>
        <span>No.{p2(card.n)} · việc thứ {card.total} · {p2(d.getDate())}.{p2(d.getMonth() + 1)}.{d.getFullYear()}</span>
      </div>
    </div>
  );
}