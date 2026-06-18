import React from 'react';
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
  style?: React.CSSProperties;
}

export function CocktailCard({ cocktail, onClick, showTaste = false, className = '', style }: CardProps) {
  const topThreeTastes = cocktail.tasteProfile
    ? Object.entries(cocktail.tasteProfile)
        .sort((a, b) => Number(b[1]) - Number(a[1]))
        .slice(0, 3)
        .map(([key, value]) => ({ label: TASTE_LABELS[key] ?? key, value: Number(value) }))
    : [];

  return (
    <div
      onClick={onClick}
      className={`group relative overflow-hidden cursor-pointer ${className}`}
      style={{
        aspectRatio: '3 / 4',
        borderRadius: '3px',
        background: '#424040',
        border: '1px solid rgba(0,0,0,0.6)',
        boxShadow: '0 2px 8px rgba(0,0,0,0.4)',
        ...style,
      }}
    >
      {/* Full-bleed image */}
      <img
        src={cocktail.imageUrl}
        alt={cocktail.name}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
      />

      {/* Method badge — top left */}
      {cocktail.method && (
        <div
          className="absolute top-3 left-3"
          style={{
            fontFamily: "'Montserrat', sans-serif",
            fontSize: '0.5rem',
            letterSpacing: '0.25em',
            textTransform: 'uppercase',
            color: '#E0C8A0',
            background: 'rgba(46,49,51,0.82)',
            border: '1px solid rgba(197,156,124,0.3)',
            borderRadius: '2px',
            padding: '3px 8px',
            backdropFilter: 'blur(4px)',
          }}
        >
          {cocktail.method}
        </div>
      )}

      {/* Bottom gradient + name */}
      <div
        className="absolute bottom-0 left-0 right-0"
        style={{
          background: 'linear-gradient(to top, rgba(20,18,16,0.92) 0%, rgba(20,18,16,0.55) 50%, transparent 100%)',
          padding: showTaste ? '48px 14px 14px' : '40px 14px 14px',
        }}
      >
        <h3
          className="text-center truncate tracking-[0.14em] uppercase mb-0"
          style={{
            fontFamily: "'Cinzel', serif",
            fontSize: '0.75rem',
            fontWeight: 500,
            color: '#E0C8A0',
            textShadow: '-1px -1px 1px rgba(0,0,0,0.6), 1px 1px 1px rgba(255,255,255,0.07)',
          }}
        >
          {cocktail.name}
        </h3>

        {showTaste && (
          <div className="w-full space-y-2 mt-3">
            {topThreeTastes.map((taste, tIdx) => (
              <div key={tIdx}>
                <div className="flex items-center justify-between mb-1">
                  <span style={{ fontFamily: "'Montserrat', sans-serif", fontSize: '0.6875rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(210,194,168,0.85)' }}>
                    {taste.label}
                  </span>
                  <span style={{ fontFamily: "'Montserrat', sans-serif", fontSize: '0.6875rem', color: '#C59C7C' }}>
                    {taste.value.toFixed(1)}
                  </span>
                </div>
                <div style={{ width: '100%', height: '1px', background: 'rgba(255,255,255,0.08)' }}>
                  <div style={{ height: '100%', width: `${Math.min(taste.value * 10, 100)}%`, background: '#C59C7C' }} />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
