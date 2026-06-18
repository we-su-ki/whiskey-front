import { useState } from 'react';
import FilterContent, { type FilterParams, DEFAULT_FILTER_PARAMS } from './Recipe/FilterContent';

type Props = {
  params: FilterParams;
  setParams: React.Dispatch<React.SetStateAction<FilterParams>>;
  onClose: () => void;
};

export default function FilterModal({ params, setParams, onClose }: Props) {
  const [tempParams, setTempParams] = useState<FilterParams>({ ...DEFAULT_FILTER_PARAMS, ...params });

  const handleApply = () => {
    setParams(tempParams);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end"
      style={{ background: 'rgba(0,0,0,0.75)' }}
      onClick={onClose}
    >
      <div
        className="w-full p-6 max-h-[80vh] overflow-y-auto"
        style={{
          background: '#424040',
          borderTop: '1px solid rgba(255,255,255,0.07)',
          borderRadius: '3px 3px 0 0',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center mb-6">
          <h2 style={{ fontFamily: "'Cinzel', serif", fontSize: '20px', fontWeight: 500, letterSpacing: '0.18em', color: '#E0C8A0', textShadow: '-1px -1px 1px rgba(0,0,0,0.45), 1px 1px 1px rgba(255,255,255,0.07)', margin: 0 }}>
            Filter
          </h2>
          <button
            onClick={onClose}
            style={{
              width: '28px', height: '28px',
              border: '1px solid rgba(197,156,124,0.4)',
              borderRadius: '2px',
              color: '#C59C7C',
              background: 'transparent',
              fontFamily: "'Montserrat', sans-serif",
              fontSize: '14px',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}
          >
            ✕
          </button>
        </div>

        <FilterContent
          params={tempParams}
          setParams={setTempParams}
          onApply={handleApply}
          showApplyButton={true}
        />
      </div>
    </div>
  );
}
