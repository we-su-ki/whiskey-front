import React from 'react';

export type FilterParams = {
  keyword: string;
  method: string;
  is_alcohol: string;
  strength: string;
};

type Props = {
  params: FilterParams;
  setParams: React.Dispatch<React.SetStateAction<FilterParams>>;
  onApply?: () => void;
  showApplyButton?: boolean;
};

const labelStyle: React.CSSProperties = {
  fontFamily: "'Montserrat', sans-serif",
  fontSize: '9px',
  letterSpacing: '0.45em',
  textTransform: 'uppercase',
  color: '#B89070',
  marginBottom: '10px',
  display: 'block',
};

const dividerStyle: React.CSSProperties = {
  borderTop: '1px solid rgba(0,0,0,0.4)',
  borderBottom: '1px solid rgba(255,255,255,0.07)',
  marginBottom: '12px',
};

const activePill: React.CSSProperties = {
  background: '#B89070',
  color: '#3C3A37',
  border: '1px solid #B89070',
  fontFamily: "'Montserrat', sans-serif",
  fontSize: '10px',
  letterSpacing: '0.12em',
  padding: '6px 14px',
  borderRadius: '2px',
  cursor: 'pointer',
  fontWeight: 600,
};

const inactivePill: React.CSSProperties = {
  background: '#424040',
  color: '#7A6A5E',
  border: '1px solid rgba(255,255,255,0.06)',
  fontFamily: "'Montserrat', sans-serif",
  fontSize: '10px',
  letterSpacing: '0.12em',
  padding: '6px 14px',
  borderRadius: '2px',
  cursor: 'pointer',
};

export default function FilterContent({ params, setParams, onApply, showApplyButton = true }: Props) {
  return (
    <div className="w-full space-y-5">
      {/* 제조 방식 */}
      <div>
        <span style={labelStyle}>제조 방식</span>
        <div style={dividerStyle} />
        <div className="flex flex-wrap gap-2">
          {['', 'Shaking', 'Stirring'].map((m) => (
            <button
              key={m || 'all'}
              onClick={() => setParams(p => ({ ...p, method: m }))}
              style={params.method === m ? activePill : inactivePill}
            >
              {m || '전체'}
            </button>
          ))}
        </div>
      </div>

      {/* 알코올 여부 */}
      <div>
        <span style={labelStyle}>알코올</span>
        <div style={dividerStyle} />
        <div className="flex flex-wrap gap-2">
          {['', 'true', 'false'].map((v) => (
            <button
              key={v || 'all-alc'}
              onClick={() => setParams(p => ({ ...p, is_alcohol: v }))}
              style={params.is_alcohol === v ? activePill : inactivePill}
            >
              {v === '' ? '전체' : v === 'true' ? '알콜' : '논알콜'}
            </button>
          ))}
        </div>
      </div>

      {/* 도수 */}
      <div>
        <span style={labelStyle}>도수</span>
        <div style={dividerStyle} />
        <div className="flex flex-wrap gap-2">
          {['', 'low', 'mid', 'high'].map((v) => (
            <button
              key={v || 'all-strength'}
              onClick={() => setParams(p => ({ ...p, strength: v }))}
              style={params.strength === v ? activePill : inactivePill}
            >
              {v === '' ? '전체' : v === 'low' ? 'Low' : v === 'mid' ? 'Mid' : 'High'}
            </button>
          ))}
        </div>
      </div>

      {showApplyButton && (
        <button
          onClick={onApply}
          style={{
            width: '100%',
            height: '44px',
            background: '#B89070',
            color: '#3C3A37',
            fontFamily: "'Montserrat', sans-serif",
            fontSize: '10px',
            letterSpacing: '0.3em',
            textTransform: 'uppercase',
            fontWeight: 600,
            border: 'none',
            borderRadius: '2px',
            cursor: 'pointer',
            marginTop: '8px',
          }}
        >
          Apply
        </button>
      )}
    </div>
  );
}
