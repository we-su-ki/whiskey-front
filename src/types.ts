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
  keyword?: string;
  method?: string;
  isAlcohol?: boolean;
  minProof?: number;
  maxProof?: number;
  minSweetness?: number; maxSweetness?: number;
  minSourness?: number; maxSourness?: number;
  minBitterness?: number; maxBitterness?: number;
  minUmamiSalty?: number; maxUmamiSalty?: number;
  minFruity?: number; maxFruity?: number;
  minCitrus?: number; maxCitrus?: number;
  minFloral?: number; maxFloral?: number;
  minHerbal?: number; maxHerbal?: number;
  minSpicy?: number; maxSpicy?: number;
  minWoodySmoky?: number; maxWoodySmoky?: number;
  minBody?: number; maxBody?: number;
  minFizzy?: number; maxFizzy?: number;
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