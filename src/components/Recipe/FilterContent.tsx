import React, { useState, useRef } from 'react';

export type FilterParams = {
  keyword: string;
  method: string;
  isAlcohol: string;
  minProof: number; maxProof: number;
  minSweetness: number; maxSweetness: number;
  minSourness: number; maxSourness: number;
  minBitterness: number; maxBitterness: number;
  minUmamiSalty: number; maxUmamiSalty: number;
  minFruity: number; maxFruity: number;
  minCitrus: number; maxCitrus: number;
  minFloral: number; maxFloral: number;
  minHerbal: number; maxHerbal: number;
  minSpicy: number; maxSpicy: number;
  minWoodySmoky: number; maxWoodySmoky: number;
  minBody: number; maxBody: number;
  minFizzy: number; maxFizzy: number;
};

export const DEFAULT_FILTER_PARAMS: FilterParams = {
  keyword: '', method: '', isAlcohol: '',
  minProof: 0, maxProof: 60,
  minSweetness: 0, maxSweetness: 10,
  minSourness: 0, maxSourness: 10,
  minBitterness: 0, maxBitterness: 10,
  minUmamiSalty: 0, maxUmamiSalty: 10,
  minFruity: 0, maxFruity: 10,
  minCitrus: 0, maxCitrus: 10,
  minFloral: 0, maxFloral: 10,
  minHerbal: 0, maxHerbal: 10,
  minSpicy: 0, maxSpicy: 10,
  minWoodySmoky: 0, maxWoodySmoky: 10,
  minBody: 0, maxBody: 10,
  minFizzy: 0, maxFizzy: 10,
};

type Props = {
  params: FilterParams;
  setParams: React.Dispatch<React.SetStateAction<FilterParams>>;
  onApply?: () => void;
  showApplyButton?: boolean;
};

const labelStyle: React.CSSProperties = {
  fontFamily: "'Cinzel', serif",
  fontSize: '15px',
  letterSpacing: '0.2em',
  textTransform: 'uppercase',
  color: '#D4A860',
  marginBottom: '10px',
  display: 'block',
  fontWeight: 600,
  textShadow: '-1px -1px 1px rgba(255,255,255,0.12), 1px 1px 2px rgba(0,0,0,0.7)',
};

const dividerStyle: React.CSSProperties = {
  borderTop: '1px solid rgba(0,0,0,0.4)',
  borderBottom: '1px solid rgba(255,255,255,0.07)',
  marginBottom: '14px',
};

const emboss: React.CSSProperties = {
  textShadow: '-1px -1px 1px rgba(255,255,255,0.12), 1px 1px 2px rgba(0,0,0,0.7)',
};

const activePill: React.CSSProperties = {
  background: '#C59C7C', color: '#2E3133',
  border: '1px solid #C59C7C',
  fontFamily: "'Cormorant Garamond', serif",
  fontSize: '12px', letterSpacing: '0.1em',
  padding: '6px 14px', borderRadius: '2px',
  cursor: 'pointer', fontWeight: 600,
  textShadow: '0 1px 1px rgba(255,255,255,0.2), 0 -1px 1px rgba(0,0,0,0.3)',
};

const inactivePill: React.CSSProperties = {
  background: '#424040', color: '#C09060',
  border: '1px solid rgba(176,152,120,0.25)',
  fontFamily: "'Cormorant Garamond', serif",
  fontSize: '12px', letterSpacing: '0.1em',
  padding: '6px 14px', borderRadius: '2px',
  cursor: 'pointer',
  ...emboss,
};

function DualSlider({
  label, abbr, min, max, step, minVal, maxVal, onMinChange, onMaxChange, tickInterval,
}: {
  label: string; abbr?: string; min: number; max: number; step: number;
  minVal: number; maxVal: number;
  onMinChange: (v: number) => void;
  onMaxChange: (v: number) => void;
  tickInterval?: number;
}) {
  const minPct = ((minVal - min) / (max - min)) * 100;
  const maxPct = ((maxVal - min) / (max - min)) * 100;
  const isDefault = minVal === min && maxVal === max;
  const trackRef = useRef<HTMLDivElement>(null);
  const dragging = useRef<'min' | 'max' | null>(null);

  const ticks = tickInterval
    ? Array.from({ length: Math.floor((max - min) / tickInterval) + 1 }, (_, i) => min + i * tickInterval)
    : [];

  const getVal = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!trackRef.current) return null;
    const rect = trackRef.current.getBoundingClientRect();
    const pct = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const raw = min + pct * (max - min);
    return Math.round(raw / step) * step;
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const val = getVal(e);
    if (val === null) return;
    dragging.current = Math.abs(val - minVal) <= Math.abs(val - maxVal) ? 'min' : 'max';
    (e.currentTarget as HTMLDivElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging.current) return;
    const val = getVal(e);
    if (val === null) return;
    if (dragging.current === 'min') onMinChange(Math.max(min, Math.min(val, maxVal)));
    else onMaxChange(Math.min(max, Math.max(val, minVal)));
  };

  const handlePointerUp = () => { dragging.current = null; };

  return (
    <div style={{ marginBottom: '16px' }}>
      <div className="flex justify-between items-center" style={{ marginBottom: '8px' }}>
        <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '13px', letterSpacing: '0.06em', color: '#C89A6E', fontWeight: 500, textShadow: emboss.textShadow }}>
          {label}
        </span>
        <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '11px', color: isDefault ? '#8A6A48' : '#C59C7C', letterSpacing: '0.04em', textShadow: isDefault ? 'none' : emboss.textShadow }}>
          {isDefault ? '전체' : `${minVal}${abbr ?? ''} – ${maxVal}${abbr ?? ''}`}
        </span>
      </div>

      <div
        ref={trackRef}
        style={{ position: 'relative', height: ticks.length ? '28px' : '20px', cursor: 'pointer', touchAction: 'none' }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
      >
        {/* Track */}
        <div style={{ position: 'absolute', top: '50%', left: 0, right: 0, height: '2px', transform: 'translateY(-50%)', background: '#2C2A28', borderRadius: '1px' }}>
          <div style={{ position: 'absolute', left: `${minPct}%`, width: `${maxPct - minPct}%`, height: '100%', background: '#C59C7C', borderRadius: '1px' }} />
        </div>

        {/* Ticks */}
        {ticks.map(t => {
          const pct = ((t - min) / (max - min)) * 100;
          const inRange = t >= minVal && t <= maxVal;
          return (
            <div key={t} style={{ position: 'absolute', top: '62%', left: `${pct}%`, transform: 'translateX(-50%)', width: '1px', height: '5px', background: inRange ? 'rgba(197,156,124,0.7)' : 'rgba(197,156,124,0.2)', pointerEvents: 'none' }} />
          );
        })}

        {/* Thumbs */}
        <div style={{ position: 'absolute', top: '50%', left: `${minPct}%`, transform: 'translate(-50%, -50%)', width: '12px', height: '12px', background: '#C59C7C', borderRadius: '50%', border: '2px solid #2E3133', boxShadow: '0 1px 4px rgba(0,0,0,0.5)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', top: '50%', left: `${maxPct}%`, transform: 'translate(-50%, -50%)', width: '12px', height: '12px', background: '#C59C7C', borderRadius: '50%', border: '2px solid #2E3133', boxShadow: '0 1px 4px rgba(0,0,0,0.5)', pointerEvents: 'none' }} />
      </div>
    </div>
  );
}

export default function FilterContent({ params, setParams, onApply, showApplyButton = true }: Props) {
  const set = <K extends keyof FilterParams>(key: K, val: FilterParams[K]) =>
    setParams(p => ({ ...p, [key]: val }));

  const tasteSliders: { label: string; minKey: keyof FilterParams; maxKey: keyof FilterParams }[] = [
    { label: '단맛', minKey: 'minSweetness', maxKey: 'maxSweetness' },
    { label: '산미', minKey: 'minSourness', maxKey: 'maxSourness' },
    { label: '쓴맛', minKey: 'minBitterness', maxKey: 'maxBitterness' },
    { label: '감칠/짠맛', minKey: 'minUmamiSalty', maxKey: 'maxUmamiSalty' },
    { label: '과일향', minKey: 'minFruity', maxKey: 'maxFruity' },
    { label: '시트러스', minKey: 'minCitrus', maxKey: 'maxCitrus' },
    { label: '꽃향', minKey: 'minFloral', maxKey: 'maxFloral' },
    { label: '허브향', minKey: 'minHerbal', maxKey: 'maxHerbal' },
    { label: '스파이시', minKey: 'minSpicy', maxKey: 'maxSpicy' },
    { label: '우디/스모키', minKey: 'minWoodySmoky', maxKey: 'maxWoodySmoky' },
    { label: '바디감', minKey: 'minBody', maxKey: 'maxBody' },
    { label: '탄산감', minKey: 'minFizzy', maxKey: 'maxFizzy' },
  ];

  return (
    <div className="w-full space-y-5">

      {/* 제조 방식 */}
      <div>
        <span style={labelStyle}>제조 방식</span>
        <div style={dividerStyle} />
        <div className="flex flex-wrap gap-2">
          {['', 'Shake', 'Build', 'Stir', 'Blend', 'Float'].map((m) => (
            <button key={m || 'all'} onClick={() => set('method', m)}
              style={params.method === m ? activePill : inactivePill}>
              {m || '전체'}
            </button>
          ))}
        </div>
      </div>

      {/* 알코올 유무 */}
      <div>
        <span style={labelStyle}>알코올</span>
        <div style={dividerStyle} />
        <div className="flex flex-wrap gap-2">
          {(['', 'true', 'false'] as const).map((v) => (
            <button key={v || 'all-alc'} onClick={() => set('isAlcohol', v)}
              style={params.isAlcohol === v ? activePill : inactivePill}>
              {v === '' ? '전체' : v === 'true' ? '알코올' : '논알코올'}
            </button>
          ))}
        </div>
      </div>

      {/* 도수 */}
      <div>
        <span style={labelStyle}>도수 (ABV)</span>
        <div style={dividerStyle} />
        <DualSlider
          label="" abbr="%" min={0} max={60} step={1} tickInterval={10}
          minVal={params.minProof} maxVal={params.maxProof}
          onMinChange={v => set('minProof', v)}
          onMaxChange={v => set('maxProof', v)}
        />
      </div>

      {/* 맛 지표 */}
      <div>
        <span style={labelStyle}>맛 지표</span>
        <div style={dividerStyle} />
        <div>
          {tasteSliders.map(({ label, minKey, maxKey }) => (
            <DualSlider
              key={label}
              label={label}
              min={0} max={10} step={0.5} tickInterval={1}
              minVal={params[minKey] as number}
              maxVal={params[maxKey] as number}
              onMinChange={v => set(minKey, v as FilterParams[typeof minKey])}
              onMaxChange={v => set(maxKey, v as FilterParams[typeof maxKey])}
            />
          ))}
        </div>
      </div>

      {/* 초기화 */}
      <button
        onClick={() => setParams(p => ({ ...DEFAULT_FILTER_PARAMS, keyword: p.keyword }))}
        style={{
          width: '100%', height: '38px',
          background: 'transparent',
          color: '#907050',
          fontFamily: "'Cinzel', serif",
          fontSize: '10px', letterSpacing: '0.2em',
          textTransform: 'uppercase',
          textShadow: emboss.textShadow,
          border: '1px solid rgba(255,255,255,0.06)',
          borderRadius: '2px', cursor: 'pointer',
        }}
      >
        초기화
      </button>

      {showApplyButton && (
        <button
          onClick={onApply}
          style={{
            width: '100%', height: '44px',
            background: '#C59C7C', color: '#2E3133',
            fontFamily: "'Cinzel', serif",
            fontSize: '11px', letterSpacing: '0.25em',
            textTransform: 'uppercase', fontWeight: 600,
            textShadow: '0 1px 1px rgba(255,255,255,0.15), 0 -1px 1px rgba(0,0,0,0.4)',
            border: 'none', borderRadius: '2px', cursor: 'pointer',
          }}
        >
          Apply
        </button>
      )}
    </div>
  );
}
