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
        background: isActive ? '#B89070' : '#424040',
        border: isActive ? '1px solid #B89070' : '1px solid rgba(255,255,255,0.05)',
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
          color: isActive ? '#3C3A37' : '#7A6A5E',
          fontWeight: 500,
          margin: 0,
        }}>
          {isLoading ? '생성 중...' : '칵테일 생성'}
        </p>
        <p style={{
          fontFamily: "'Montserrat', sans-serif",
          fontSize: '11px',
          letterSpacing: '0.2em',
          color: isActive ? 'rgba(60,58,55,0.7)' : '#5C5450',
          marginTop: '3px',
        }}>
          {method} 방식으로 추천받기
        </p>
      </div>
      <div
        className="flex items-center justify-center"
        style={{
          width: '36px', height: '36px',
          border: `2px solid ${isActive ? '#3C3A37' : '#504D4A'}`,
          borderRadius: '50%',
          color: isActive ? '#3C3A37' : '#5C5450',
          fontSize: '14px',
        }}
      >
        ▶
      </div>
    </button>
  );
}
