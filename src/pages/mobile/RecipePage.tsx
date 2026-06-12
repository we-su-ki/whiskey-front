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
    <div className="w-full min-h-screen bg-gray-50 pb-6">
      <RecipeSearchHeader 
        onSearch={(val: string) => setParams(p => ({ ...p, keyword: val }))}
        onOpenFilter={() => setIsFilterOpen(true)}
      />

      <CocktailGrid cocktails={cocktails} onSelect={setSelectedCocktail} />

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