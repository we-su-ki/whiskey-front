interface Props {
  onClick: () => void;
  isLoading: boolean;
  disabled: boolean;
  method: string;
}

export default function PredictionButton({ onClick, isLoading, disabled, method }: Props) {
  const isActive = !disabled && !isLoading;

  return (
    <button
      onClick={onClick}
      disabled={disabled || isLoading}
      className="w-full flex items-center justify-between transition-all"
      style={{
        height: '4rem',
        padding: '0 1.25rem',
        background: isActive ? '#C59C7C' : '#424040',
        border: isActive ? '1px solid #C59C7C' : '1px solid rgba(255,255,255,0.05)',
        borderRadius: '3px',
        cursor: isActive ? 'pointer' : 'not-allowed',
        opacity: disabled && !isLoading ? 0.4 : 1,
        boxShadow: isActive
          ? '0 4px 16px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.15)'
          : 'inset 0 2px 8px rgba(0,0,0,0.4)',
      }}
    >
      <div className="text-left">
        <p style={{
          fontFamily: "'Cinzel', serif",
          fontSize: '0.9375rem',
          letterSpacing: '0.18em',
          color: isActive ? '#2E3133' : '#8A6A48',
          fontWeight: 500,
          margin: 0,
        }}>
          {isLoading ? '예측 중...' : '상세보기'}
        </p>
        <p style={{
          fontFamily: "'Montserrat', sans-serif",
          fontSize: '0.6875rem',
          letterSpacing: '0.2em',
          color: isActive ? 'rgba(46,49,51,0.7)' : '#6A5038',
          marginTop: '0.1875rem',
        }}>
          예측 결과 상세보기
        </p>
      </div>
      <div
        className="flex items-center justify-center"
        style={{
          width: '2.25rem', height: '2.25rem',
          border: `1px solid ${isActive ? 'rgba(46,49,51,0.4)' : '#504D4A'}`,
          borderRadius: '2px',
          color: isActive ? '#2E3133' : '#6A5038',
          fontFamily: "'Cinzel', serif",
          fontSize: '1.125rem',
          letterSpacing: 0,
        }}
      >
        →
      </div>
    </button>
  );
}
