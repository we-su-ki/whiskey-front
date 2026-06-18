import type { Cocktail } from '../types';

const DEBOSS = '-1px -1px 1px rgba(0,0,0,0.45), 1px 1px 1px rgba(255,255,255,0.07)';

interface Props {
  cocktail: Cocktail;
  onClose: () => void;
}

export default function DesktopCocktailDetailModal({ cocktail, onClose }: Props) {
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
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-8"
      style={{ background: 'rgba(0,0,0,0.82)' }}
      onClick={onClose}
    >
      <div
        style={{
          width: 'clamp(680px, 65vw, 960px)',
          maxHeight: '88vh',
          background: '#2E3133',
          borderRadius: '3px',
          border: '1px solid rgba(255,255,255,0.06)',
          boxShadow: '0 24px 60px rgba(0,0,0,0.8)',
          display: 'flex',
          overflow: 'hidden',
          position: 'relative',
        }}
        onClick={e => e.stopPropagation()}
      >
        {/* ── LEFT: image ── */}
        <div style={{ width: 'clamp(180px, 22vw, 300px)', flexShrink: 0, position: 'relative', background: '#1E2123' }}>
          {cocktail.imageUrl ? (
            <img
              src={cocktail.imageUrl}
              alt={cocktail.name}
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />
          ) : (
            <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ fontFamily: "'Cinzel', serif", fontSize: '3rem', color: 'rgba(197,156,124,0.12)' }}>W</span>
            </div>
          )}
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, transparent 60%, rgba(46,49,51,0.9) 100%)' }} />
        </div>

        {/* ── RIGHT: content ── */}
        <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', overflowY: 'auto' }} className="scrollbar-none">
          {/* Close */}
          <button
            onClick={onClose}
            style={{
              position: 'absolute', top: '1rem', right: '1rem',
              width: '1.75rem', height: '1.75rem',
              border: '1px solid #C59C7C', borderRadius: '2px',
              color: '#C59C7C', background: 'rgba(46,49,51,0.7)',
              fontFamily: "'Montserrat', sans-serif", fontSize: '0.875rem',
              cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
              zIndex: 1,
            }}
          >
            ✕
          </button>

          {/* Header */}
          <div style={{ padding: '1.75rem 2rem 1.25rem' }}>
            <span style={{
              display: 'inline-block',
              border: '1px solid #C59C7C', color: '#C59C7C',
              fontFamily: "'Montserrat', sans-serif", fontSize: '0.625rem',
              letterSpacing: '0.25em', padding: '0.1875rem 0.625rem', borderRadius: '2px',
              textTransform: 'uppercase', marginBottom: '0.75rem',
            }}>
              {cocktail.methodCategory}
            </span>
            <h2 style={{
              fontFamily: "'Cinzel', serif", fontSize: '1.625rem', fontWeight: 500,
              letterSpacing: '0.1em', color: '#E0C8A0', textShadow: DEBOSS, margin: 0,
            }}>
              {cocktail.name}
            </h2>
            {cocktail.reviewText && (
              <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '0.9375rem', color: '#C8B898', fontStyle: 'italic', lineHeight: 1.7, marginTop: '0.625rem' }}>
                "{cocktail.reviewText}"
              </p>
            )}
          </div>

          <div style={{ height: '1px', background: 'rgba(0,0,0,0.5)', margin: '0 2rem' }} />
          <div style={{ height: '1px', background: 'rgba(255,255,255,0.04)', margin: '0 2rem 0' }} />

          {/* Body: two pane */}
          <div style={{ display: 'flex', gap: '0', flex: 1 }}>
            {/* Left pane: recipe + method */}
            <div style={{ flex: 1, padding: '1.25rem 1.5rem 1.5rem 2rem', borderRight: '1px solid rgba(255,255,255,0.04)' }}>
              <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: '0.625rem', letterSpacing: '0.4em', textTransform: 'uppercase', color: '#C59C7C', marginBottom: '0.75rem' }}>
                Recipe
              </p>
              <div style={{ borderTop: '1px solid rgba(0,0,0,0.5)', borderBottom: '1px solid rgba(255,255,255,0.04)', marginBottom: '0.75rem' }} />
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.625rem' }}>
                {cocktail.ingredients.map((ing, idx) => (
                  <span key={idx} style={{
                    fontFamily: "'Montserrat', sans-serif", fontSize: '0.6875rem',
                    color: '#C8B898', background: '#383533',
                    border: '1px solid rgba(255,255,255,0.06)', borderRadius: '2px', padding: '0.25rem 0.625rem',
                  }}>
                    {ing.name} <b style={{ color: '#C59C7C', fontWeight: 600 }}>{ing.ml}ml</b>
                  </span>
                ))}
              </div>
              {cocktail.glassRaw && cocktail.glassRaw !== '-' && (
                <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: '0.6875rem', color: '#8A6A48', marginBottom: '1.25rem' }}>
                  {cocktail.glassRaw} / {cocktail.garnishRaw}
                </p>
              )}

              {/* ABV */}
              <div style={{ marginTop: '0.25rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
                  <span style={{ fontFamily: "'Montserrat', sans-serif", fontSize: '0.6875rem', color: '#C8B898' }}>알코올 도수 (ABV)</span>
                  <span style={{ fontFamily: "'Montserrat', sans-serif", fontSize: '0.6875rem', color: '#C59C7C', fontWeight: 600 }}>
                    {(cocktail.proofInsideBracket ?? 0).toFixed(1)}%
                  </span>
                </div>
                <div style={{ width: '100%', height: '3px', background: '#1E2123', borderRadius: '1px', overflow: 'hidden' }}>
                  <div style={{ height: '100%', width: `${Math.min((cocktail.proofInsideBracket ?? 0) * 2.5, 100)}%`, background: '#C59C7C' }} />
                </div>
              </div>

              {/* Method */}
              {cocktail.methodRaw && cocktail.methodRaw !== '-' && (
                <div style={{ marginTop: '1.25rem', background: '#383533', border: '1px solid rgba(255,255,255,0.04)', borderRadius: '3px', padding: '0.75rem 0.875rem' }}>
                  <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: '0.625rem', letterSpacing: '0.4em', textTransform: 'uppercase', color: '#C59C7C', marginBottom: '0.375rem' }}>
                    Method
                  </p>
                  <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: '0.75rem', color: '#C8B898', lineHeight: 1.7 }}>
                    {cocktail.methodRaw}
                  </p>
                </div>
              )}
            </div>

            {/* Right pane: taste profile 2-column */}
            <div style={{ flex: 1, padding: '1.25rem 2rem 1.5rem 1.5rem' }}>
              <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: '0.625rem', letterSpacing: '0.4em', textTransform: 'uppercase', color: '#C59C7C', marginBottom: '0.75rem' }}>
                Taste Profile
              </p>
              <div style={{ borderTop: '1px solid rgba(0,0,0,0.5)', borderBottom: '1px solid rgba(255,255,255,0.04)', marginBottom: '0.875rem' }} />
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.625rem 1.5rem' }}>
                {allStats.map((stat, idx) => (
                  <div key={idx}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.1875rem' }}>
                      <span style={{ fontFamily: "'Montserrat', sans-serif", fontSize: '0.6875rem', color: '#C8B898' }}>{stat.label}</span>
                      <span style={{ fontFamily: "'Montserrat', sans-serif", fontSize: '0.6875rem', color: '#C59C7C', fontWeight: 600 }}>
                        {stat.value.toFixed(1)}
                      </span>
                    </div>
                    <div style={{ width: '100%', height: '3px', background: '#1E2123', borderRadius: '1px', overflow: 'hidden' }}>
                      <div style={{ height: '100%', width: `${stat.value * 10}%`, background: '#C59C7C' }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
