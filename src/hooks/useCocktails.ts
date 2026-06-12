import { useState, useCallback, useEffect, useRef } from 'react';
import { fetchCocktails } from '../api';
import type { Cocktail } from '../types';
import { type FilterParams, DEFAULT_FILTER_PARAMS } from '../components/Recipe/FilterContent';

function buildApiParams(p: FilterParams, page: number) {
  return {
    page,
    size: 20,
    keyword: p.keyword,
    method: p.method,
    isAlcohol: p.isAlcohol !== '' ? p.isAlcohol === 'true' : undefined,
    minProof: p.minProof, maxProof: p.maxProof,
    minSweetness: p.minSweetness, maxSweetness: p.maxSweetness,
    minSourness: p.minSourness, maxSourness: p.maxSourness,
    minBitterness: p.minBitterness, maxBitterness: p.maxBitterness,
    minUmamiSalty: p.minUmamiSalty, maxUmamiSalty: p.maxUmamiSalty,
    minFruity: p.minFruity, maxFruity: p.maxFruity,
    minCitrus: p.minCitrus, maxCitrus: p.maxCitrus,
    minFloral: p.minFloral, maxFloral: p.maxFloral,
    minHerbal: p.minHerbal, maxHerbal: p.maxHerbal,
    minSpicy: p.minSpicy, maxSpicy: p.maxSpicy,
    minWoodySmoky: p.minWoodySmoky, maxWoodySmoky: p.maxWoodySmoky,
    minBody: p.minBody, maxBody: p.maxBody,
    minFizzy: p.minFizzy, maxFizzy: p.maxFizzy,
  };
}

export function useCocktails() {
  const [cocktails, setCocktails] = useState<Cocktail[]>([]);
  const [params, setParams] = useState<FilterParams>(DEFAULT_FILTER_PARAMS);
  const [isLoading, setIsLoading] = useState(false);
  const [page, setPage] = useState(0);
  const [isLast, setIsLast] = useState(false);

  const loadingRef = useRef(false);
  const isLastRef = useRef(false);

  const load = useCallback(async (pageNum: number, p: FilterParams) => {
    if (loadingRef.current || (pageNum > 0 && isLastRef.current)) return;
    loadingRef.current = true;
    setIsLoading(true);
    try {
      const res = await fetchCocktails(buildApiParams(p, pageNum));
      const content = res.content ?? [];
      const last = res.last ?? content.length < 20;
      isLastRef.current = last;
      setIsLast(last);
      setCocktails(prev => pageNum === 0 ? content : [...prev, ...content]);
    } catch (e) {
      console.error(e);
    } finally {
      loadingRef.current = false;
      setIsLoading(false);
    }
  }, []);

  // 필터 변경 시 리셋 후 재조회
  useEffect(() => {
    isLastRef.current = false;
    setCocktails([]);
    setIsLast(false);
    setPage(0);
    load(0, params);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params]);

  // 페이지 증가 시 추가 조회
  useEffect(() => {
    if (page > 0) load(page, params);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page]);

  return { cocktails, params, setParams, isLoading, isLast, setPage };
}
