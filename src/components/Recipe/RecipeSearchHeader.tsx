import { SlidersHorizontal } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function RecipeSearchHeader({ onSearch, onOpenFilter }: any) {
  const [inputValue, setInputValue] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => { onSearch(inputValue); }, 500);
    return () => clearTimeout(timer);
  }, [inputValue, onSearch]);

  return (
    <div
      className="sticky top-0 z-10 px-4 py-3"
      style={{
        background: 'rgba(46,49,51,0.96)',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
        backdropFilter: 'blur(8px)',
      }}
    >
      <div className="flex items-center gap-2 max-w-2xl mx-auto">
        <div className="flex-1 relative">
          <input
            className="w-full h-10 px-4 outline-none"
            placeholder="검색 (2글자 이상)"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            style={{
              background: '#424040',
              border: '1px solid rgba(255,255,255,0.06)',
              borderRadius: '2px',
              fontFamily: "'Montserrat', sans-serif",
              fontSize: '14px',
              color: '#E0C8A0',
              letterSpacing: '0.08em',
              boxShadow: 'inset 0 1px 4px rgba(0,0,0,0.3)',
            }}
          />
        </div>
        <button
          onClick={onOpenFilter}
          className="flex items-center justify-center transition-opacity hover:opacity-70"
          style={{
            width: '40px', height: '40px',
            background: '#424040',
            border: '1px solid rgba(197,156,124,0.3)',
            borderRadius: '2px',
            color: '#C59C7C',
          }}
        >
          <SlidersHorizontal size={16} />
        </button>
      </div>
    </div>
  );
}
