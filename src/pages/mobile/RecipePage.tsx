import { useState, useEffect, useCallback, useRef } from 'react';
import { fetchCocktails } from '../../api';
import CocktailDetailModal from '../../components/CocktailDetailModal';
import type { Cocktail } from '../../types';

export default function RecipePage() {
  const [cocktails, setCocktails] = useState<Cocktail[]>([]);
  const [params, setParams] = useState({ keyword: '', method: '' });
  const [isLoading, setIsLoading] = useState(false);
  const [selectedCocktail, setSelectedCocktail] = useState<Cocktail | null>(null);
  const [page, setPage] = useState(0);
  const [isLast, setIsLast] = useState(false);
  
  const observerRef = useRef<HTMLDivElement>(null);

  // 1. 데이터 로드 로직
  const loadCocktails = useCallback(async (pageNum: number, currentParams: typeof params) => {
    if (currentParams.keyword && currentParams.keyword.length < 2) return;
    
    setIsLoading(true);
    try {
      const res = await fetchCocktails({ 
        page: pageNum, 
        size: 20, 
        keyword: currentParams.keyword, 
        method: currentParams.method 
      });
      
      setCocktails(prev => pageNum === 0 ? res.content : [...prev, ...res.content]);
      setIsLast(res.last);
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // 2. 검색어/필터 변경 시 페이지 초기화
  useEffect(() => {
    setPage(0);
    loadCocktails(0, params);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [params, loadCocktails]);

  // 3. 페이지 번호(page) 변경 시에만 데이터 로드
  useEffect(() => {
    if (page > 0) {
      loadCocktails(page, params);
    }
  }, [page, params, loadCocktails]);

  // 4. 무한 스크롤 Observer
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      // 로딩 중이 아니고, 마지막 페이지가 아닐 때만 다음 페이지 번호 업데이트
      if (entries[0].isIntersecting && !isLoading && !isLast) {
        setPage(prev => prev + 1);
      }
    }, { threshold: 0.1 });

    const currentRef = observerRef.current;
    if (currentRef) observer.observe(currentRef);
    
    return () => {
      if (currentRef) observer.unobserve(currentRef);
    };
  }, [isLoading, isLast]); // 의존성을 최소화하여 루프 방지

  return (
    <div className="w-full min-h-screen bg-gray-50 pb-6 overscroll-y-none">
      <div className="sticky top-0 bg-white p-4 shadow-sm z-10">
        <input
          className="w-full h-11 px-4 bg-gray-100 rounded-full text-sm mb-3"
          placeholder="검색어 (2글자 이상 입력)"
          onChange={(e) => setParams(p => ({ ...p, keyword: e.target.value }))}
        />
        <div className="flex gap-2">
          {['', 'Shaking', 'Stirring'].map((m) => (
            <button 
              key={m || 'All'}
              onClick={() => setParams(p => ({ ...p, method: m }))}
              className={`px-4 py-1 rounded-full text-xs ${params.method === m ? 'bg-blue-500 text-white' : 'bg-gray-200'}`}
            >
              {m || '전체'}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 p-4">
        {cocktails.map(c => (
          <div key={`${c.id}-${c.name}`} onClick={() => setSelectedCocktail(c)} className="bg-white p-4 rounded-3xl cursor-pointer">
            <img src={c.imageUrl} className="w-full aspect-square rounded-2xl mb-2 object-cover" />
            <h3 className="font-bold text-center truncate">{c.name}</h3>
          </div>
        ))}
      </div>
      
      {/* 상태 표시 영역 */}
      <div ref={observerRef} className="h-20 flex items-center justify-center">
        {isLoading && <span className="text-sm text-gray-400">불러오는 중...</span>}
        {!isLoading && isLast && cocktails.length > 0 && (
          <span className="text-sm text-gray-400">더 이상 불러올 레시피가 없습니다.</span>
        )}
      </div>
      
      {selectedCocktail && (
        <CocktailDetailModal 
          cocktail={selectedCocktail} 
          onClose={() => setSelectedCocktail(null)} 
        />
      )}
    </div>
  );
}