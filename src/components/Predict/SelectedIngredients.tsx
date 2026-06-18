interface Props {
  items: any[];
  onUpdateMl: (id: number, value: string) => void;
  onRemove: (id: number) => void;
}

export default function SelectedIngredients({ items, onUpdateMl, onRemove }: Props) {
  if (items.length === 0) return null;

  return (
    <div
      style={{
        background: '#424040',
        border: '1px solid rgba(255,255,255,0.05)',
        borderRadius: '3px',
        padding: '1rem',
        boxShadow: 'inset 0 1px 4px rgba(0,0,0,0.25), 0 1px 0 rgba(255,255,255,0.05)',
        marginBottom: '0.5rem',
      }}
    >
      <p style={{ fontFamily: "'Cinzel', serif", fontSize: '0.8125rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#D4A860', marginBottom: '0.75rem', textShadow: '-1px -1px 1px rgba(255,255,255,0.12), 1px 1px 2px rgba(0,0,0,0.7)' }}>
        선택한 재료
      </p>
      <div style={{ borderTop: '1px solid rgba(0,0,0,0.4)', borderBottom: '1px solid rgba(255,255,255,0.07)', marginBottom: '0.75rem' }} />

      <div className="space-y-3">
        {items.map((item) => (
          <div key={item.id} className="flex items-center justify-between">
            <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '0.9375rem', color: '#C89A6E', letterSpacing: '0.04em' }}>
              {item.name}
            </span>
            <div className="flex items-center gap-2">
              <input
                type="number"
                value={item.ml}
                onChange={(e) => onUpdateMl(item.id, e.target.value)}
                className="outline-none"
                style={{
                  width: '4rem', height: '2rem',
                  background: '#2E3133',
                  border: '1px solid rgba(255,255,255,0.06)',
                  borderRadius: '2px',
                  fontFamily: "'Montserrat', sans-serif",
                  fontSize: '0.8125rem',
                  color: '#E0C8A0',
                  textAlign: 'center',
                  boxShadow: 'inset 0 1px 4px rgba(0,0,0,0.3)',
                }}
              />
              <span style={{ fontFamily: "'Montserrat', sans-serif", fontSize: '0.6875rem', color: '#6A5038', letterSpacing: '0.1em' }}>ml</span>
              <button
                onClick={() => onRemove(item.id)}
                style={{
                  width: '1.5rem', height: '1.5rem',
                  border: '1px solid rgba(197,156,124,0.3)',
                  borderRadius: '2px',
                  color: '#C59C7C',
                  background: 'transparent',
                  fontSize: '0.875rem',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  cursor: 'pointer',
                }}
              >
                ×
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
