import {
  MOCK_COCKTAILS,
  MOCK_INGREDIENTS,
  mockRecommend,
  mockPredict,
} from './mockData';

import type {
  Cocktail,
  Ingredient,
  TasteProfile,
  PageResponse,
  FetchCocktailsParams,
} from './types';

const BASE = (import.meta.env.VITE_API_BASE as string) ?? '';

/* 예측 요청용 타입 */
export type PredictIngredient = {
  id: number;
  amount: number;
};

// 타임아웃 fetch
async function fetchWithTimeout(
  url: string,
  options: RequestInit = {},
  timeout = 10000
): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeout);

  try {
    const res = await fetch(url, { ...options, signal: controller.signal });
    clearTimeout(timer);
    return res;
  } catch (err) {
    clearTimeout(timer);
    throw err;
  }
}

/* ── 칵테일 추천 ── */
export async function recommendCocktails(query: string): Promise<Cocktail[]> {
  try {
    const res = await fetchWithTimeout(`${BASE}/cocktails/recommend`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query }),
    });

    if (!res.ok) throw new Error(`서버 오류 (${res.status})`);
    return res.json();
  } catch {
    console.warn('[API] /cocktails/recommend 실패 → 더미 데이터 사용');
    await new Promise((r) => setTimeout(r, 600));
    return mockRecommend(query);
  }
}

/* ── 칵테일 목록 조회 ── */
export async function fetchCocktails({
  page = 0,
  size = 20,
  method,
  keyword,
  is_alcohol,
}: FetchCocktailsParams = {}): Promise<PageResponse<Cocktail>> {
  try {
    const params = new URLSearchParams({
      page: page.toString(),
      size: size.toString(),
    });

    if (method) params.append('method', method);
    if (keyword) params.append('keyword', keyword);

    // ✅ boolean → string 변환
    if (typeof is_alcohol === 'boolean') {
      params.append('is_alcohol', String(is_alcohol));
    }

    const res = await fetchWithTimeout(
      `${BASE}/cocktails?${params.toString()}`
    );

    if (!res.ok) throw new Error(`서버 오류 (${res.status})`);

    return res.json() as Promise<PageResponse<Cocktail>>;
  } catch (err) {
    console.error('[API] /cocktails 호출 실패', err);

    return {
      content: MOCK_COCKTAILS as Cocktail[],
      pageNumber: page,
      pageSize: size,
      totalElements: MOCK_COCKTAILS.length,
      totalPages: 1,
      last: true,
    };
  }
}

/* ── 전체 재료 목록 ── */
export async function fetchIngredients(): Promise<Ingredient[]> {
  try {
    const res = await fetchWithTimeout(`${BASE}/ingredients`);
    if (!res.ok) throw new Error(`서버 오류 (${res.status})`);
    return res.json();
  } catch {
    console.warn('[API] /ingredients 실패 → 더미 데이터 사용');
    return MOCK_INGREDIENTS as Ingredient[];
  }
}

/* ── 맛 예측 ── */
export async function predictFlavors(ingredients: any[], methodCategory: string) {
  // 'NONE'을 서버가 이해하는 기본값 'Shake'로 변경
  const normalizedMethod = methodCategory === 'NONE' ? 'Shake' : methodCategory;

  const payload = {
    ingredients: ingredients,
    methodCategory: normalizedMethod,
  };

  try {
    const res = await fetchWithTimeout(`${BASE}/ingredients/predict`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      const errorMsg = await res.text();
      throw new Error(`서버 오류 (${res.status}): ${errorMsg}`);
    }
    return await res.json();
  } catch (err) {
    console.error('[API] /ingredients/predict 실패', err);
    throw err;
  }
}