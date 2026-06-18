import { RecipeCocktailCard } from '../RecipeCocktailCard';

export default function CocktailGrid({ cocktails, onSelect, className }: any) {
  return (
    <div className={className || 'grid grid-cols-2 sm:grid-cols-3 gap-4 p-4 max-w-2xl mx-auto'}>
      {cocktails.map((c: any) => (
        <RecipeCocktailCard
          key={c.id}
          cocktail={c}
          onClick={() => onSelect(c)}
          className="w-full"
        />
      ))}
    </div>
  );
}
