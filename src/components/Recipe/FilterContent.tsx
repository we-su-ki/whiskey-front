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

export default function FilterContent({ params, setParams, onApply, showApplyButton = true }: Props) {
  return (
    <div className="w-full">
      {/* 제조 방식 */}
      <div className="mb-6">
        <p className="text-sm font-semibold mb-3 text-gray-800">제조 방식</p>
        <div className="flex flex-wrap gap-2">
          {['', 'Shaking', 'Stirring'].map((m) => (
            <button
              key={m || 'all'}
              onClick={() => setParams(p => ({ ...p, method: m }))}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                params.method === m 
                  ? 'bg-blue-600 text-white shadow-sm' 
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {m || '전체'}
            </button>
          ))}
        </div>
      </div>

      {/* 알코올 여부 */}
      <div className="mb-6">
        <p className="text-sm font-semibold mb-3 text-gray-800">알코올</p>
        <div className="flex flex-wrap gap-2">
          {['', 'true', 'false'].map((v) => (
            <button
              key={v || 'all-alc'}
              onClick={() => setParams(p => ({ ...p, is_alcohol: v }))}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                params.is_alcohol === v 
                  ? 'bg-green-600 text-white shadow-sm' 
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {v === '' ? '전체' : v === 'true' ? '알콜' : '논알콜'}
            </button>
          ))}
        </div>
      </div>

      {/* 도수 */}
      <div className="mb-8">
        <p className="text-sm font-semibold mb-3 text-gray-800">도수</p>
        <div className="flex flex-wrap gap-2">
          {['', 'low', 'mid', 'high'].map((v) => (
            <button
              key={v || 'all-strength'}
              onClick={() => setParams(p => ({ ...p, strength: v }))}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                params.strength === v 
                  ? 'bg-purple-600 text-white shadow-sm' 
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {v === '' ? '전체' : v === 'low' ? 'Low' : v === 'mid' ? 'Mid' : 'High'}
            </button>
          ))}
        </div>
      </div>

      {showApplyButton && (
        <button 
          onClick={onApply} 
          className="w-full h-12 bg-black text-white rounded-xl font-semibold hover:bg-gray-800 transition-colors shadow-md"
        >
          적용
        </button>
      )}
    </div>
  );
}
