// src/components/Recipe/CocktailGrid.tsx
import { CocktailCard } from '../CocktailCard';

export default function CocktailGrid({ cocktails, onSelect, className }: any) {
  return (
    <div className={className || "grid grid-cols-2 gap-4 p-4 max-w-2xl mx-auto"}>
      {cocktails.map((c: any) => (
        <CocktailCard 
          key={c.id} 
          cocktail={c} 
          showTaste={false} 
          onClick={() => onSelect(c)} 
          className="w-full" 
        />
      ))}
    </div>
  );
}