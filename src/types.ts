// src/types.ts

export interface TasteProfile {
  abv?: number;
  sweetness: number;
  sourness: number;
  bitterness: number;
  umamiSalty: number;
  fruity: number;
  citrus: number;
  floral: number;
  herbal: number;
  spicy: number;
  woodySmoky: number;
  body: number;
  fizzy: number;
}

export interface FetchCocktailsParams {
  page?: number;
  size?: number;
  method?: string;
  keyword?: string;

  is_alcohol?: boolean;
}

export interface PageResponse<T> {
  content: T[];
  pageNumber: number;
  pageSize: number;
  totalElements: number;
  totalPages: number;
  last: boolean;
}

export interface Ingredient {
  id: number;
  name: string;
  category: string;
  ml?: number;
}

export interface CocktailIngredient {
  name: string;
  ml: number;
}

export interface Cocktail {
  id: number;
  name: string;
  imageUrl: string;
  glassRaw: string;
  garnishRaw: string;
  methodRaw: string;
  methodCategory:
    | 'Build'
    | 'Stir'
    | 'Shake'
    | 'Blend'
    | 'Float';

  ingredients: CocktailIngredient[];

  pureAlcoholGrams: number;      // 추가
  proofInsideBracket: number;    // 추가 (이 필드가 도수입니다)

  scoreStrength: number;
  scoreSweetSour: number;

  reviewText: string;
  sourceUrl: string;

  tasteProfile: TasteProfile;
  matchScore: number;
}