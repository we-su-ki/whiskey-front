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

  const left = allStats.slice(0, 6);
  const right = allStats.slice(6);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-8"
      style={{ background: 'rgba(0,0,0,0.82)' }}
      onClick={onClose}
    >
      <div
        style={{
          width: '900px',
          maxWidth: '95vw',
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
        <div style={{ width: '260px', flexShrink: 0, position: 'relative', background: '#1E2123' }}>
          {cocktail.imageUrl ? (
            <img
              src={cocktail.imageUrl}
              alt={cocktail.name}
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />
          ) : (
            <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ fontFamily: "'Cinzel', serif", fontSize: '48px', color: 'rgba(197,156,124,0.12)' }}>W</span>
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
              position: 'absolute', top: '16px', right: '16px',
              width: '28px', height: '28px',
              border: '1px solid #C59C7C', borderRadius: '2px',
              color: '#C59C7C', background: 'rgba(46,49,51,0.7)',
              fontFamily: "'Montserrat', sans-serif", fontSize: '14px',
              cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
              zIndex: 1,
            }}
          >
            ✕
          </button>

          {/* Header */}
          <div style={{ padding: '28px 32px 20px' }}>
            <span style={{
              display: 'inline-block',
              border: '1px solid #C59C7C', color: '#C59C7C',
              fontFamily: "'Montserrat', sans-serif", fontSize: '10px',
              letterSpacing: '0.25em', padding: '3px 10px', borderRadius: '2px',
              textTransform: 'uppercase', marginBottom: '12px',
            }}>
              {cocktail.methodCategory}
            </span>
            <h2 style={{
              fontFamily: "'Cinzel', serif", fontSize: '26px', fontWeight: 500,
              letterSpacing: '0.1em', color: '#E0C8A0', textShadow: DEBOSS, margin: 0,
            }}>
              {cocktail.name}
            </h2>
            {cocktail.reviewText && (
              <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '15px', color: '#C8B898', fontStyle: 'italic', lineHeight: 1.7, marginTop: '10px' }}>
                "{cocktail.reviewText}"
              </p>
            )}
          </div>

          <div style={{ height: '1px', background: 'rgba(0,0,0,0.5)', margin: '0 32px' }} />
          <div style={{ height: '1px', background: 'rgba(255,255,255,0.04)', margin: '0 32px 0' }} />

          {/* Body: two pane */}
          <div style={{ display: 'flex', gap: '0', flex: 1 }}>
            {/* Left pane: recipe + method */}
            <div style={{ flex: 1, padding: '20px 24px 24px 32px', borderRight: '1px solid rgba(255,255,255,0.04)' }}>
              {/* Recipe */}
              <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: '10px', letterSpacing: '0.4em', textTransform: 'uppercase', color: '#C59C7C', marginBottom: '12px' }}>
                Recipe
              </p>
              <div style={{ borderTop: '1px solid rgba(0,0,0,0.5)', borderBottom: '1px solid rgba(255,255,255,0.04)', marginBottom: '12px' }} />
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '10px' }}>
                {cocktail.ingredients.map((ing, idx) => (
                  <span key={idx} style={{
                    fontFamily: "'Montserrat', sans-serif", fontSize: '11px',
                    color: '#C8B898', background: '#383533',
                    border: '1px solid rgba(255,255,255,0.06)', borderRadius: '2px', padding: '4px 10px',
                  }}>
                    {ing.name} <b style={{ color: '#C59C7C', fontWeight: 600 }}>{ing.ml}ml</b>
                  </span>
                ))}
              </div>
              {cocktail.glassRaw && cocktail.glassRaw !== '-' && (
                <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: '11px', color: '#8A6A48', marginBottom: '20px' }}>
                  {cocktail.glassRaw} / {cocktail.garnishRaw}
                </p>
              )}

              {/* ABV */}
              <div style={{ marginTop: '4px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                  <span style={{ fontFamily: "'Montserrat', sans-serif", fontSize: '11px', color: '#C8B898' }}>알코올 도수 (ABV)</span>
                  <span style={{ fontFamily: "'Montserrat', sans-serif", fontSize: '11px', color: '#C59C7C', fontWeight: 600 }}>
                    {(cocktail.proofInsideBracket ?? 0).toFixed(1)}%
                  </span>
                </div>
                <div style={{ width: '100%', height: '3px', background: '#1E2123', borderRadius: '1px', overflow: 'hidden' }}>
                  <div style={{ height: '100%', width: `${Math.min((cocktail.proofInsideBracket ?? 0) * 2.5, 100)}%`, background: '#C59C7C' }} />
                </div>
              </div>

              {/* Method */}
              {cocktail.methodRaw && cocktail.methodRaw !== '-' && (
                <div style={{ marginTop: '20px', background: '#383533', border: '1px solid rgba(255,255,255,0.04)', borderRadius: '3px', padding: '12px 14px' }}>
                  <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: '10px', letterSpacing: '0.4em', textTransform: 'uppercase', color: '#C59C7C', marginBottom: '6px' }}>
                    Method
                  </p>
                  <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: '12px', color: '#C8B898', lineHeight: 1.7 }}>
                    {cocktail.methodRaw}
                  </p>
                </div>
              )}
            </div>

            {/* Right pane: taste profile 2-column */}
            <div style={{ flex: 1, padding: '20px 32px 24px 24px' }}>
              <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: '10px', letterSpacing: '0.4em', textTransform: 'uppercase', color: '#C59C7C', marginBottom: '12px' }}>
                Taste Profile
              </p>
              <div style={{ borderTop: '1px solid rgba(0,0,0,0.5)', borderBottom: '1px solid rgba(255,255,255,0.04)', marginBottom: '14px' }} />
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px 24px' }}>
                {allStats.map((stat, idx) => (
                  <div key={idx}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '3px' }}>
                      <span style={{ fontFamily: "'Montserrat', sans-serif", fontSize: '11px', color: '#C8B898' }}>{stat.label}</span>
                      <span style={{ fontFamily: "'Montserrat', sans-serif", fontSize: '11px', color: '#C59C7C', fontWeight: 600 }}>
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
