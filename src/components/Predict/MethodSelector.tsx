interface Props {
  method: '' | 'Shake' | 'Stir' | 'NONE' | 'Build' | 'Blend' | 'Float';
  setMethod: (method: any) => void;
}

export default function MethodSelector({ method, setMethod }: Props) {
  const methods = ['Build', 'Stir', 'Shake', 'Blend', 'Float'];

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
        제조 방법
      </p>
      <div style={{ borderTop: '1px solid rgba(0,0,0,0.4)', borderBottom: '1px solid rgba(255,255,255,0.07)', marginBottom: '0.75rem' }} />

      <div className="flex gap-2 overflow-x-auto scrollbar-none pb-1">
        {methods.map((m) => (
          <button
            key={m}
            onClick={() => setMethod(m)}
            className="flex-shrink-0 transition-opacity hover:opacity-80"
            style={
              method === m
                ? {
                    background: '#C59C7C',
                    color: '#2E3133',
                    border: '1px solid #C59C7C',
                    fontFamily: "'Montserrat', sans-serif",
                    fontSize: '0.75rem',
                    letterSpacing: '0.15em',
                    padding: '0.5rem 1rem',
                    borderRadius: '2px',
                    cursor: 'pointer',
                    fontWeight: 600,
                  }
                : {
                    background: '#2E3133',
                    color: '#8A6A48',
                    border: '1px solid rgba(255,255,255,0.05)',
                    fontFamily: "'Montserrat', sans-serif",
                    fontSize: '0.75rem',
                    letterSpacing: '0.15em',
                    padding: '0.5rem 1rem',
                    borderRadius: '2px',
                    cursor: 'pointer',
                  }
            }
          >
            {m}
          </button>
        ))}
      </div>
    </div>
  );
}
