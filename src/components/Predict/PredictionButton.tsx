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
        height: '64px',
        padding: '0 20px',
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
          fontSize: '15px',
          letterSpacing: '0.18em',
          color: isActive ? '#2E3133' : '#8A6A48',
          fontWeight: 500,
          margin: 0,
        }}>
          {isLoading ? '생성 중...' : '칵테일 생성'}
        </p>
        <p style={{
          fontFamily: "'Montserrat', sans-serif",
          fontSize: '11px',
          letterSpacing: '0.2em',
          color: isActive ? 'rgba(46,49,51,0.7)' : '#6A5038',
          marginTop: '3px',
        }}>
          {method} 방식으로 추천받기
        </p>
      </div>
      <div
        className="flex items-center justify-center"
        style={{
          width: '36px', height: '36px',
          border: `2px solid ${isActive ? '#2E3133' : '#504D4A'}`,
          borderRadius: '50%',
          color: isActive ? '#2E3133' : '#6A5038',
          fontSize: '14px',
        }}
      >
        ▶
      </div>
    </button>
  );
}
