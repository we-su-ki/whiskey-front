import { SlidersHorizontal } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function RecipeSearchHeader({ onSearch, onOpenFilter }: any) {
  const [inputValue, setInputValue] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => {
      onSearch(inputValue);
    }, 500);
    return () => clearTimeout(timer);
  }, [inputValue, onSearch]);

  return (
    <div className="sticky top-0 bg-white p-3 shadow-sm z-10">
      <div className="flex items-center gap-2 max-w-2xl mx-auto">
        <input
          className="flex-1 h-10 px-4 bg-gray-100 rounded-full text-sm outline-none"
          placeholder="검색 (2글자 이상)"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />
        <button onClick={onOpenFilter} className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-100">
          <SlidersHorizontal size={18} />
        </button>
      </div>
    </div>
  );
}