import { useState } from 'react';
import { Search } from 'lucide-react';
import CocktailDetailModal from '../../components/CocktailDetailModal';
import FilterContent from '../../components/Recipe/FilterContent';
import CocktailGrid from '../../components/Recipe/CocktailGrid';
import LoadingObserver from '../../components/LoadingObserver';
import { useCocktails } from '../../hooks/useCocktails';
import type { Cocktail } from '../../types';

export default function DesktopRecipePage() {
  const { cocktails, params, setParams, isLoading, isLast, setPage } = useCocktails();
  const [searchInput, setSearchInput] = useState('');
  const [selectedCocktail, setSelectedCocktail] = useState<Cocktail | null>(null);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setParams(p => ({ ...p, keyword: searchInput }));
  };

  return (
    <div className="flex gap-8 items-start animate-fadeIn">
      {/* 왼쪽 사이드바 (필터 영역) */}
      <aside className="w-[300px] shrink-0 sticky top-[100px]">
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
          <h2 className="text-xl font-bold text-gray-800 mb-6 border-b pb-4">상세 필터</h2>
          <FilterContent 
            params={params} 
            setParams={setParams} 
            showApplyButton={false} 
          />
        </div>
      </aside>

      {/* 오른쪽 메인 (검색바 및 그리드) */}
      <div className="flex-1 min-w-0">
        {/* 검색바 */}
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 mb-8 flex items-center">
          <form onSubmit={handleSearch} className="flex-1 relative flex items-center">
            <Search className="absolute left-4 text-gray-400" size={20} />
            <input 
              type="text" 
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="찾고 싶은 칵테일 이름을 검색해보세요."
              className="w-full bg-gray-50 rounded-full py-4 pl-12 pr-6 outline-none focus:ring-2 focus:ring-blue-500 transition-all text-lg"
            />
            <button type="submit" className="absolute right-2 px-6 py-2 bg-black text-white rounded-full font-medium hover:bg-gray-800 transition-colors">
              검색
            </button>
          </form>
        </div>

        {/* 칵테일 그리드 */}
        {cocktails.length === 0 && !isLoading ? (
          <div className="text-center py-20 text-gray-500">
            검색 결과가 없습니다.
          </div>
        ) : (
          <CocktailGrid 
            cocktails={cocktails} 
            onSelect={setSelectedCocktail} 
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 w-full"
          />
        )}

        {cocktails.length > 0 && (
          <LoadingObserver 
            onIntersect={() => setPage(p => p + 1)} 
            isLoading={isLoading} 
            isLast={isLast} 
          />
        )}
      </div>

      {selectedCocktail && (
        <CocktailDetailModal cocktail={selectedCocktail} onClose={() => setSelectedCocktail(null)} />
      )}
    </div>
  );
}
