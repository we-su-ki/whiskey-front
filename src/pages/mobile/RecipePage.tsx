import { useState } from 'react';
import CocktailDetailModal from '../../components/CocktailDetailModal';
import FilterModal from '../../components/FilterModal';
import RecipeSearchHeader from '../../components/Recipe/RecipeSearchHeader';
import CocktailGrid from '../../components/Recipe/CocktailGrid';
import LoadingObserver from '../../components/LoadingObserver';
import { useCocktails } from '../../hooks/useCocktails';
import type { Cocktail } from '../../types';

export default function RecipePage() {
  const { cocktails, params, setParams, isLoading, isLast, setPage } = useCocktails();
  const [selectedCocktail, setSelectedCocktail] = useState<Cocktail | null>(null);
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  return (
    <div className="w-full min-h-full" style={{ background: '#2E3133' }}>
      <RecipeSearchHeader
        onSearch={(val: string) => setParams(p => ({ ...p, keyword: val }))}
        onOpenFilter={() => setIsFilterOpen(true)}
      />

      {cocktails.length === 0 && !isLoading ? (
        <div className="flex items-center justify-center py-20">
          <span style={{ fontFamily: "'Montserrat', sans-serif", fontSize: '10px', letterSpacing: '0.3em', color: '#6A5038', textTransform: 'uppercase' }}>
            검색 결과가 없습니다
          </span>
        </div>
      ) : (
        <CocktailGrid cocktails={cocktails} onSelect={setSelectedCocktail} />
      )}

      {cocktails.length > 0 && (
        <LoadingObserver
          onIntersect={() => setPage(p => p + 1)}
          isLoading={isLoading}
          isLast={isLast}
        />
      )}

      {selectedCocktail && <CocktailDetailModal cocktail={selectedCocktail} onClose={() => setSelectedCocktail(null)} />}
      {isFilterOpen && <FilterModal params={params} setParams={setParams} onClose={() => setIsFilterOpen(false)} />}
    </div>
  );
}
