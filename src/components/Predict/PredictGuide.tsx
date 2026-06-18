import React from 'react';

const DEBOSS = '-1px -1px 1px rgba(0,0,0,0.45), 1px 1px 1px rgba(255,255,255,0.07)';

export default function PredictGuide() {
  const steps = [
    { num: '01', text: '재료 선택' },
    { num: '02', text: '용량 선택' },
    { num: '03', text: '제조 방식 선택' },
    { num: '04', text: '맛 프로필 예측' },
  ];

  return (
    <div style={{ marginBottom: '28px' }}>
      {/* Title */}
      <div style={{ borderTop: '1px solid rgba(0,0,0,0.4)', borderBottom: '1px solid rgba(255,255,255,0.07)', marginBottom: '20px' }} />
      <p
        style={{
          fontFamily: "'Cinzel', serif",
          fontSize: '22px',
          letterSpacing: '0.18em',
          color: '#E0C8A0',
          textShadow: DEBOSS,
          marginBottom: '8px',
          fontWeight: 500,
        }}
      >
        AI 칵테일 맛 예측
      </p>
      <p
        style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: '16px',
          letterSpacing: '0.04em',
          color: '#8A6A48',
          marginBottom: '24px',
          lineHeight: 1.6,
        }}
      >
        재료를 조합하면 AI가 칵테일의 맛 프로필을 예측합니다.
      </p>

      {/* Steps — horizontal, desktop only */}
      <div className="hidden md:flex items-center gap-0 overflow-x-auto scrollbar-none">
        {steps.map((step, i) => (
          <React.Fragment key={step.num}>
            <div
              className="flex items-center gap-3"
              style={{
                background: '#424040',
                border: '1px solid rgba(255,255,255,0.05)',
                borderRadius: '2px',
                padding: '10px 16px',
                boxShadow: 'inset 0 1px 4px rgba(0,0,0,0.25)',
              }}
            >
              <span
                style={{
                  fontFamily: "'Cinzel', serif",
                  fontSize: '12px',
                  color: '#C59C7C',
                  letterSpacing: '0.08em',
                  opacity: 0.7,
                }}
              >
                {step.num}
              </span>
              <span
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: '15px',
                  color: '#C89A6E',
                  letterSpacing: '0.04em',
                  whiteSpace: 'nowrap',
                }}
              >
                {step.text}
              </span>
            </div>
            {i < steps.length - 1 && (
              <div style={{ flex: 1, height: '1px', background: 'rgba(197,156,124,0.2)', minWidth: '12px' }} />
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}
