export default function PredictGuide() {
  const steps = [
    { num: '01', text: '재료를 2개 이상 선택해주세요.' },
    { num: '02', text: '원하는 제조 방식을 선택해주세요.' },
    { num: '03', text: '칵테일 생성 버튼을 누르면 예상 맛 프로필을 보여드려요.' },
  ];

  return (
    <div
      style={{
        background: '#424040',
        border: '1px solid rgba(255,255,255,0.05)',
        borderRadius: '3px',
        padding: '20px',
        boxShadow: 'inset 0 1px 4px rgba(0,0,0,0.25), 0 1px 0 rgba(255,255,255,0.05)',
      }}
    >
      <p style={{ fontFamily: "'Cinzel', serif", fontSize: '15px', letterSpacing: '0.2em', color: '#B89070', textTransform: 'uppercase', marginBottom: '16px', textShadow: '0 1px 2px rgba(0,0,0,0.4)' }}>
        How to Use
      </p>
      <div style={{ borderTop: '1px solid rgba(0,0,0,0.4)', borderBottom: '1px solid rgba(255,255,255,0.07)', marginBottom: '16px' }} />
      <div className="space-y-3">
        {steps.map((step) => (
          <div key={step.num} className="flex items-start gap-4">
            <span style={{ fontFamily: "'Cinzel', serif", fontSize: '13px', color: '#B89070', letterSpacing: '0.1em', minWidth: '24px', lineHeight: 1.6 }}>
              {step.num}
            </span>
            <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: '13px', color: '#7A6A5E', lineHeight: 1.7 }}>
              {step.text}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
