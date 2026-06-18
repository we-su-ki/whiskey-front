import type { Cocktail } from '../../types';

const TASTE_KR: Record<string, string> = {
  sweetness: '단맛', sourness: '산미', bitterness: '쓴맛',
  umamiSalty: '감칠/짠맛', fruity: '과일향', citrus: '시트러스',
  floral: '꽃향', herbal: '허브향', spicy: '스파이시',
  woodySmoky: '우디/스모키', body: '바디감', fizzy: '탄산감',
};

const DEBOSS = '-1px -1px 1px rgba(0,0,0,0.45), 1px 1px 1px rgba(255,255,255,0.07)';

interface Props {
  cocktail: Cocktail;
  rank: number;
  onClick: () => void;
}

export default function RecommendResultCard({ cocktail, rank, onClick }: Props) {
  const top3 = cocktail.tasteProfile
    ? Object.entries(cocktail.tasteProfile)
        .sort((a, b) => Number(b[1]) - Number(a[1]))
        .slice(0, 3)
    : [];

  const matchPct = cocktail.matchScore != null && cocktail.matchScore > 0
    ? Math.round(cocktail.matchScore * 100)
    : null;

  return (
    <div
      onClick={onClick}
      className="group"
      style={{
        display: 'flex',
        gap: '20px',
        padding: '20px',
        background: '#424040',
        border: '1px solid rgba(255,255,255,0.04)',
        borderRadius: '3px',
        cursor: 'pointer',
        transition: 'all 0.25s',
        boxShadow: 'inset 0 1px 4px rgba(0,0,0,0.2), 0 1px 0 rgba(255,255,255,0.04)',
        position: 'relative',
        overflow: 'hidden',
      }}
      onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(184,144,112,0.2)'; (e.currentTarget as HTMLDivElement).style.background = '#464442'; }}
      onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(255,255,255,0.04)'; (e.currentTarget as HTMLDivElement).style.background = '#424040'; }}
    >
      {/* Rank */}
      <div style={{ position: 'absolute', top: '14px', left: '16px', fontFamily: "'Cinzel', serif", fontSize: '10px', color: 'rgba(184,144,112,0.35)', letterSpacing: '0.1em', zIndex: 1 }}>
        {String(rank).padStart(2, '0')}
      </div>

      {/* Image */}
      <div style={{ width: '100px', height: '100px', flexShrink: 0, borderRadius: '2px', overflow: 'hidden', background: '#383533', marginTop: '4px' }}>
        {cocktail.imageUrl
          ? <img src={cocktail.imageUrl} alt={cocktail.name} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s', filter: 'brightness(0.9)' }}
              onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.05)')}
              onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')} />
          : <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ fontFamily: "'Cinzel', serif", fontSize: '20px', color: 'rgba(184,144,112,0.2)' }}>W</span>
            </div>
        }
      </div>

      {/* Info */}
      <div style={{ flex: 1, minWidth: 0, paddingLeft: '8px' }}>
        {/* Name + match */}
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '12px', marginBottom: '6px' }}>
          <h3 style={{ fontFamily: "'Cinzel', serif", fontSize: '15px', color: '#D2C2A8', letterSpacing: '0.08em', textShadow: DEBOSS, fontWeight: 500, lineHeight: 1.3, transition: 'color 0.2s' }}
            className="group-hover:text-[#C8A880]">
            {cocktail.name}
          </h3>
          {matchPct && (
            <span style={{ flexShrink: 0, fontFamily: "'Montserrat', sans-serif", fontSize: '10px', color: '#B89070', letterSpacing: '0.1em', background: 'rgba(184,144,112,0.08)', border: '1px solid rgba(184,144,112,0.2)', borderRadius: '2px', padding: '2px 8px', marginTop: '1px' }}>
              {matchPct}%
            </span>
          )}
        </div>

        {/* Meta */}
        <div style={{ display: 'flex', gap: '10px', marginBottom: '8px', alignItems: 'center' }}>
          {cocktail.methodCategory && (
            <span style={{ fontFamily: "'Montserrat', sans-serif", fontSize: '10px', color: '#5A4A40', letterSpacing: '0.2em', textTransform: 'uppercase' }}>
              {cocktail.methodCategory}
            </span>
          )}
          {cocktail.methodCategory && cocktail.isAlcohol != null && (
            <span style={{ width: '1px', height: '10px', background: 'rgba(184,144,112,0.15)', display: 'inline-block' }} />
          )}
          <span style={{ fontFamily: "'Montserrat', sans-serif", fontSize: '10px', color: '#5A4A40', letterSpacing: '0.15em' }}>
            {cocktail.isAlcohol ? 'ALCOHOL' : 'NON-ALCOHOL'}
          </span>
          {cocktail.proofInsideBracket != null && (
            <>
              <span style={{ width: '1px', height: '10px', background: 'rgba(184,144,112,0.15)', display: 'inline-block' }} />
              <span style={{ fontFamily: "'Montserrat', sans-serif", fontSize: '10px', color: '#5A4A40', letterSpacing: '0.1em' }}>
                {cocktail.proofInsideBracket.toFixed(1)}%
              </span>
            </>
          )}
        </div>

        {/* Review */}
        {cocktail.reviewText && (
          <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '14px', color: '#6A5A50', lineHeight: 1.6, letterSpacing: '0.02em', marginBottom: '10px', overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }}>
            {cocktail.reviewText}
          </p>
        )}

        {/* Taste tags */}
        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
          {top3.map(([key]) => (
            <span key={key} style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '12px', color: '#7A6A58', background: 'rgba(184,144,112,0.06)', border: '1px solid rgba(184,144,112,0.12)', borderRadius: '2px', padding: '2px 8px', letterSpacing: '0.04em' }}>
              {TASTE_KR[key] ?? key}
            </span>
          ))}
        </div>
      </div>

      {/* Arrow */}
      <div style={{ display: 'flex', alignItems: 'center', color: 'rgba(184,144,112,0.25)', fontSize: '16px', transition: 'all 0.2s', paddingRight: '4px' }}
        className="group-hover:text-[#B89070] group-hover:translate-x-0.5">
        ›
      </div>
    </div>
  );
}
