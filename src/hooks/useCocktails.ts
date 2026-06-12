import { useState, useCallback, useEffect } from 'react';
import { fetchCocktails } from '../api';
import type { Cocktail } from '../types';
import type { FilterParams } from '../components/Recipe/FilterContent';

export function useCocktails() {
  const [cocktails, setCocktails] = useState<Cocktail[]>([]);
  const [params, setParams] = useState<FilterParams>({ keyword: '', method: '', is_alcohol: '', strength: '' });
  const [isLoading, setIsLoading] = useState(false);
  const [page, setPage] = useState(0);
  const [isLast, setIsLast] = useState(false);

  const loadCocktails = useCallback(async (pageNum: number, currentParams: FilterParams) => {
    if (isLoading || isLast) return;
    
    setIsLoading(true);
    try {
      const res = await fetchCocktails({ 
        page: pageNum, 
        size: 20, 
        keyword: currentParams.keyword, 
        method: currentParams.method,
        is_alcohol: currentParams.is_alcohol !== '' ? currentParams.is_alcohol === 'true' : undefined 
      });
      
      const newContent = res.content || [];
      const isNowLast = res.last || newContent.length < 20;
      
      setCocktails(prev => pageNum === 0 ? newContent : [...prev, ...newContent]);
      setIsLast(isNowLast);
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  }, [isLoading, isLast]);

  // 검색어/필터 변경 시 리셋 및 다시 불러오기
  useEffect(() => {
    setPage(0);
    setCocktails([]);
    setIsLast(false);
    loadCocktails(0, params);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params.keyword, params.method, params.is_alcohol, params.strength]);

  // 페이지 증가 시 호출 (무한 스크롤)
  useEffect(() => {
    if (page > 0) loadCocktails(page, params);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page]);

  return {
    cocktails,
    params,
    setParams,
    isLoading,
    isLast,
    setPage,
  };
}
