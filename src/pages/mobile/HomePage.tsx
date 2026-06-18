import { useState } from 'react';
import { DrinkCarousel } from '../../components/Home/DrinkCarousel';
import CocktailDetailModal from '../../components/CocktailDetailModal';
import type { Cocktail } from '../../types';

const DEBOSS = '-1px -1px 1px rgba(0,0,0,0.45), 1px 1px 1px rgba(255,255,255,0.07)';
const DEBOSS_SUBTLE = '-1px -1px 1px rgba(0,0,0,0.6), 1px 1px 1px rgba(255,255,255,0.07)';

function HairlineDivider() {
  return <div className="w-10 mx-auto" style={{ height: '1px', borderTop: '1px solid rgba(0,0,0,0.4)', borderBottom: '1px solid rgba(255,255,255,0.09)' }} />;
}

interface Props { onSearch: (query: string, isAlcohol?: boolean | null) => void }

export default function HomePage({ onSearch }: Props) {
  const [query, setQuery] = useState('');
  const [selectedCocktail, setSelectedCocktail] = useState<Cocktail | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    onSearch(query);
    setQuery('');
  };

  return (
    <div style={{ background: '#2E3133', minHeight: '100%' }}>
      <div className="text-center px-6 pt-4 pb-6">
        <HairlineDivider />
        <h1 style={{ fontFamily: "'Cinzel', serif", fontWeight: 500, fontSize: '2rem', letterSpacing: '0.2em', color: '#C59C7C', textShadow: DEBOSS, margin: '1rem 0' }}>WESUKI</h1>
        <p style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 300, fontSize: '0.625rem', letterSpacing: '0.45em', textTransform: 'uppercase', color: '#C59C7C', opacity: 0.6, textShadow: DEBOSS_SUBTLE, marginBottom: '1rem' }}>Cocktail Guide</p>
        <HairlineDivider />

        <form onSubmit={handleSubmit} className="mt-6">
          <div style={{
            display: 'flex',
            border: '1px solid rgba(197,156,124,0.35)',
            borderRadius: '2px',
            background: 'rgba(40,38,36,0.6)',
            boxShadow: 'inset 0 2px 6px rgba(0,0,0,0.3)',
          }}>
            <input
              type="text"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="어떤 칵테일을 찾고 계신가요?"
              style={{
                flex: 1,
                background: 'transparent',
                border: 'none',
                outline: 'none',
                padding: '0.625rem 0.875rem',
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: '0.9375rem',
                color: '#E0C8A0',
                letterSpacing: '0.04em',
              }}
            />
            <button
              type="submit"
              style={{
                padding: '0.625rem 0.875rem',
                background: 'transparent',
                border: 'none',
                borderLeft: '1px solid rgba(197,156,124,0.2)',
                color: '#C59C7C',
                fontFamily: "'Cinzel', serif",
                fontSize: '0.8125rem',
                cursor: 'pointer',
              }}
            >
              →
            </button>
          </div>
        </form>
      </div>

      <DrinkCarousel onCardClick={setSelectedCocktail} />

      {selectedCocktail && (
        <CocktailDetailModal cocktail={selectedCocktail} onClose={() => setSelectedCocktail(null)} />
      )}
    </div>
  );
}
