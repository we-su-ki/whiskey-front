// src/components/CocktailCard.tsx
import type { Cocktail } from '../types';

const TASTE_LABELS: Record<string, string> = {
  sweetness: '단맛', sourness: '산미', bitterness: '쓴맛',
  umamiSalty: '감칠/짠맛', fruity: '과일향', citrus: '시트러스',
  floral: '꽃향', herbal: '허브향', spicy: '스파이시',
  woodySmoky: '스모키', body: '바디감', fizzy: '탄산감',
};

interface CardProps {
  cocktail: Cocktail;
  onClick: () => void;
  showTaste?: boolean;
  className?: string;
}

export function CocktailCard({ cocktail, onClick, showTaste = false, className = '' }: CardProps) {
  const topThreeTastes = cocktail.tasteProfile
    ? Object.entries(cocktail.tasteProfile)
        .sort((a, b) => Number(b[1]) - Number(a[1]))
        .slice(0, 3)
        .map(([key, value]) => ({ label: TASTE_LABELS[key] ?? key, value: Number(value) }))
    : [];

  return (
    <div
      onClick={onClick}
      className={`group relative overflow-hidden transition-all duration-500 cursor-pointer hover:-translate-y-0.5 ${className}`}
      style={{
        background: '#3C3A37',
        border: '1px solid rgba(0,0,0,0.7)',
        borderRadius: '3px',
        padding: '20px',
        boxShadow: 'inset 0 1px 4px rgba(0,0,0,0.25), 0 1px 0 rgba(255,255,255,0.05)',
      }}
    >
      <div className="relative w-full aspect-square overflow-hidden mb-5" style={{ borderRadius: '2px', background: '#424040' }}>
        <img src={cocktail.imageUrl} alt={cocktail.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
      </div>

      <h3
        className="text-center text-[14px] truncate mb-4 tracking-[0.12em] uppercase"
        style={{ fontFamily: "'Cinzel', serif", fontWeight: 500, color: '#D2C2A8', textShadow: '-1px -1px 1px rgba(0,0,0,0.8), 1px 1px 1px rgba(255,255,255,0.1)' }}
      >
        {cocktail.name}
      </h3>

      {showTaste && (
        <div className="w-full space-y-3 px-1">
          {topThreeTastes.map((taste, tIdx) => (
            <div key={tIdx}>
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[10px] tracking-[0.14em] uppercase" style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 300, color: '#7A6A5E' }}>{taste.label}</span>
                <span className="text-[10px]" style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 400, color: '#B89070' }}>{taste.value.toFixed(1)}</span>
              </div>
              <div className="w-full overflow-hidden" style={{ height: '3px', borderRadius: '1px', background: '#424040', boxShadow: 'inset 0 1px 3px rgba(0,0,0,0.7)' }}>
                <div className="h-full transition-all duration-700" style={{ width: `${Math.min(taste.value * 10, 100)}%`, borderRadius: '1px', background: '#B89070' }} />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}