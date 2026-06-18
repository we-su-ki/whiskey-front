import type { Cocktail } from '../types';

interface CocktailDetailModalProps {
  cocktail: Cocktail;
  onClose: () => void;
}

export default function CocktailDetailModal({ cocktail, onClose }: CocktailDetailModalProps) {
  const profile = cocktail.tasteProfile;

  const allStats = [
    { label: '단맛', value: profile?.sweetness ?? 0 },
    { label: '산미', value: profile?.sourness ?? 0 },
    { label: '쓴맛', value: profile?.bitterness ?? 0 },
    { label: '감칠/짠맛', value: profile?.umamiSalty ?? 0 },
    { label: '과일향', value: profile?.fruity ?? 0 },
    { label: '시트러스', value: profile?.citrus ?? 0 },
    { label: '플로럴', value: profile?.floral ?? 0 },
    { label: '허브향', value: profile?.herbal ?? 0 },
    { label: '스파이시', value: profile?.spicy ?? 0 },
    { label: '우디/스모키', value: profile?.woodySmoky ?? 0 },
    { label: '바디감', value: profile?.body ?? 0 },
    { label: '탄산감', value: profile?.fizzy ?? 0 },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(0,0,0,0.82)' }}>
      <div
        className="max-w-md w-full max-h-[88vh] overflow-y-auto scrollbar-none flex flex-col relative"
        style={{
          background: '#2E3133',
          borderRadius: '3px',
          border: '1px solid rgba(255,255,255,0.06)',
          boxShadow: '0 24px 60px rgba(0,0,0,0.8)',
        }}
      >
        {/* Image */}
        <div className="h-52 w-full relative shrink-0">
          <img
            src={cocktail.imageUrl}
            alt={cocktail.name}
            className="w-full h-full object-cover"
            style={{ borderRadius: '2px 2px 0 0' }}
          />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(46,49,51,0.95) 0%, rgba(0,0,0,0.2) 60%, transparent 100%)' }} />
          <button
            onClick={onClose}
            className="absolute top-4 right-4 flex items-center justify-center transition-opacity hover:opacity-70"
            style={{
              width: '1.75rem', height: '1.75rem',
              border: '1px solid #C59C7C',
              borderRadius: '2px',
              color: '#C59C7C',
              background: 'rgba(46,49,51,0.7)',
              fontFamily: "'Montserrat', sans-serif",
              fontSize: '0.875rem',
            }}
          >
            ✕
          </button>
        </div>

        {/* Header */}
        <div className="px-6 pt-4 pb-2 shrink-0">
          <span
            style={{
              display: 'inline-block',
              border: '1px solid #C59C7C',
              color: '#C59C7C',
              fontFamily: "'Montserrat', sans-serif",
              fontSize: '0.6875rem',
              letterSpacing: '0.22em',
              padding: '0.1875rem 0.5rem',
              borderRadius: '2px',
              textTransform: 'uppercase',
              marginBottom: '0.625rem',
            }}
          >
            {cocktail.methodCategory}
          </span>
          <h2
            style={{
              fontFamily: "'Cinzel', serif",
              fontSize: '1.5rem',
              fontWeight: 500,
              letterSpacing: '0.08em',
              color: '#E0C8A0',
              textShadow: '-1px -1px 1px rgba(0,0,0,0.45), 1px 1px 1px rgba(255,255,255,0.07)',
              margin: 0,
            }}
          >
            {cocktail.name}
          </h2>
        </div>

        {/* Body */}
        <div className="px-6 pb-6 overflow-y-auto space-y-5">
          <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: '0.8125rem', color: '#C8B898', fontStyle: 'italic', lineHeight: 1.7 }}>
            "{cocktail.reviewText}"
          </p>

          {/* Recipe */}
          <div style={{ background: '#424040', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '3px', padding: '0.875rem' }}>
            <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: '0.6875rem', letterSpacing: '0.4em', textTransform: 'uppercase', color: '#C59C7C', marginBottom: '0.625rem' }}>
              Recipe
            </p>
            <div style={{ borderTop: '1px solid rgba(0,0,0,0.6)', borderBottom: '1px solid rgba(255,255,255,0.07)', marginBottom: '0.625rem' }} />
            <div className="flex flex-wrap gap-2">
              {cocktail.ingredients.map((ing, idx) => (
                <span
                  key={idx}
                  style={{
                    fontFamily: "'Montserrat', sans-serif",
                    fontSize: '0.75rem',
                    color: '#906848',
                    background: '#2E3133',
                    border: '1px solid rgba(255,255,255,0.06)',
                    borderRadius: '2px',
                    padding: '0.25rem 0.5rem',
                  }}
                >
                  {ing.name}{' '}
                  <b style={{ color: '#C59C7C', fontWeight: 600 }}>{ing.ml}ml</b>
                </span>
              ))}
            </div>
            <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: '0.6875rem', color: '#6A5038', marginTop: '0.5rem' }}>
              {cocktail.glassRaw} / {cocktail.garnishRaw}
            </p>
          </div>

          {/* Taste Profile */}
          <div>
            <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: '0.6875rem', letterSpacing: '0.4em', textTransform: 'uppercase', color: '#C59C7C', marginBottom: '0.75rem' }}>
              Taste Profile
            </p>
            <div style={{ borderTop: '1px solid rgba(0,0,0,0.6)', borderBottom: '1px solid rgba(255,255,255,0.07)', marginBottom: '0.75rem' }} />

            <div className="space-y-3">
              {/* ABV */}
              <div>
                <div className="flex justify-between" style={{ marginBottom: '0.25rem' }}>
                  <span style={{ fontFamily: "'Montserrat', sans-serif", fontSize: '0.75rem', color: '#C8B898' }}>알코올 도수 (ABV)</span>
                  <span style={{ fontFamily: "'Montserrat', sans-serif", fontSize: '0.75rem', color: '#C59C7C', fontWeight: 600 }}>
                    {(cocktail.proofInsideBracket ?? 0).toFixed(1)}%
                  </span>
                </div>
                <div style={{ width: '100%', height: '3px', background: '#383533', borderRadius: '1px', overflow: 'hidden', boxShadow: 'inset 0 1px 3px rgba(0,0,0,0.35)' }}>
                  <div
                    style={{
                      height: '100%',
                      width: `${Math.min((cocktail.proofInsideBracket ?? 0) * 2.5, 100)}%`,
                      background: '#C59C7C',
                    }}
                  />
                </div>
              </div>

              {allStats.map((stat, idx) => (
                <div key={idx}>
                  <div className="flex justify-between" style={{ marginBottom: '0.25rem' }}>
                    <span style={{ fontFamily: "'Montserrat', sans-serif", fontSize: '0.75rem', color: '#C8B898' }}>{stat.label}</span>
                    <span style={{ fontFamily: "'Montserrat', sans-serif", fontSize: '0.75rem', color: '#C59C7C', fontWeight: 600 }}>
                      {stat.value.toFixed(1)} / 10
                    </span>
                  </div>
                  <div style={{ width: '100%', height: '3px', background: '#383533', borderRadius: '1px', overflow: 'hidden', boxShadow: 'inset 0 1px 3px rgba(0,0,0,0.35)' }}>
                    <div style={{ height: '100%', width: `${stat.value * 10}%`, background: '#C59C7C' }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Method Guide */}
          <div style={{ background: '#424040', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '3px', padding: '0.875rem' }}>
            <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: '0.6875rem', letterSpacing: '0.4em', textTransform: 'uppercase', color: '#C59C7C', marginBottom: '0.5rem' }}>
              Method
            </p>
            <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: '0.8125rem', color: '#C8B898', lineHeight: 1.7 }}>
              {cocktail.methodRaw}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
