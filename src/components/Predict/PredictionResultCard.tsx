import type { TasteProfile } from '../../types';

interface PredictionResultCardProps {
  prediction: TasteProfile | null;
}

const ZERO: TasteProfile = {
  sweetness: 0, sourness: 0, bitterness: 0, umamiSalty: 0,
  fruity: 0, citrus: 0, floral: 0, herbal: 0, spicy: 0,
  woodySmoky: 0, body: 0, fizzy: 0, abv: 0,
};

export default function PredictionResultCard({ prediction }: PredictionResultCardProps) {
  const data = prediction ?? ZERO;

  const stats = [
    { label: '단맛', value: data.sweetness },
    { label: '산미', value: data.sourness },
    { label: '쓴맛', value: data.bitterness },
    { label: '감칠/짠맛', value: data.umamiSalty },
    { label: '과일향', value: data.fruity },
    { label: '시트러스', value: data.citrus },
    { label: '플로럴', value: data.floral },
    { label: '허브', value: data.herbal },
    { label: '스파이시', value: data.spicy },
    { label: '우디/스모키', value: data.woodySmoky },
    { label: '바디감', value: data.body },
    { label: '탄산감', value: data.fizzy },
  ];

  const topFlavors = [
    { label: '달콤함', value: data.sweetness },
    { label: '상큼함', value: data.sourness },
    { label: '쌉쌀함', value: data.bitterness },
    { label: '과일향', value: data.fruity },
    { label: '시트러스', value: data.citrus },
    { label: '청량감', value: data.fizzy },
    { label: '묵직함', value: data.body },
  ]
    .sort((a, b) => b.value - a.value)
    .slice(0, 3);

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
      <p style={{ fontFamily: "'Cinzel', serif", fontSize: '15px', letterSpacing: '0.2em', color: '#B89070', textTransform: 'uppercase', marginBottom: '4px', textShadow: '0 1px 2px rgba(0,0,0,0.4)' }}>
        AI 예측 결과
      </p>
      <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: '12px', color: '#5C5450', letterSpacing: '0.08em', marginBottom: '16px' }}>
        선택한 재료를 기반으로 예상되는 칵테일 프로필
      </p>
      <div style={{ borderTop: '1px solid rgba(0,0,0,0.4)', borderBottom: '1px solid rgba(255,255,255,0.07)', marginBottom: '16px' }} />

      {/* Top flavors */}
      <div className="flex flex-wrap gap-2 mb-5">
        {topFlavors.map((flavor) => (
          <span
            key={flavor.label}
            style={{
              fontFamily: "'Montserrat', sans-serif",
              fontSize: '11px',
              letterSpacing: '0.2em',
              color: '#B89070',
              border: '1px solid rgba(184,144,112,0.4)',
              borderRadius: '2px',
              padding: '4px 10px',
            }}
          >
            {flavor.label}
          </span>
        ))}
      </div>

      <div className="space-y-3">
        {/* ABV */}
        <div>
          <div className="flex justify-between" style={{ marginBottom: '4px' }}>
            <span style={{ fontFamily: "'Montserrat', sans-serif", fontSize: '10px', color: '#7A6A5E' }}>예상 알코올 도수 (ABV)</span>
            <span style={{ fontFamily: "'Montserrat', sans-serif", fontSize: '10px', color: '#B89070', fontWeight: 600 }}>
              {(data.abv ?? 0).toFixed(1)}%
            </span>
          </div>
          <div style={{ width: '100%', height: '3px', background: '#383533', borderRadius: '1px', overflow: 'hidden', boxShadow: 'inset 0 1px 3px rgba(0,0,0,0.35)' }}>
            <div style={{ height: '100%', width: `${Math.min((data.abv ?? 0) * 2.5, 100)}%`, background: '#B89070' }} />
          </div>
        </div>

        {stats.map((stat) => (
          <div key={stat.label}>
            <div className="flex justify-between" style={{ marginBottom: '4px' }}>
              <span style={{ fontFamily: "'Montserrat', sans-serif", fontSize: '12px', color: '#7A6A5E' }}>{stat.label}</span>
              <span style={{ fontFamily: "'Montserrat', sans-serif", fontSize: '12px', color: '#B89070', fontWeight: 600 }}>
                {stat.value.toFixed(1)} / 10
              </span>
            </div>
            <div style={{ width: '100%', height: '3px', background: '#383533', borderRadius: '1px', overflow: 'hidden', boxShadow: 'inset 0 1px 3px rgba(0,0,0,0.35)' }}>
              <div
                style={{ height: '100%', width: `${Math.min(stat.value * 10, 100)}%`, background: '#B89070', transition: 'width 0.7s ease' }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
