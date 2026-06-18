import { useState } from 'react';
import DesktopCocktailDetailModal from '../../components/DesktopCocktailDetailModal';
import FilterContent from '../../components/Recipe/FilterContent';
import CocktailGrid from '../../components/Recipe/CocktailGrid';
import LoadingObserver from '../../components/LoadingObserver';
import { useCocktails } from '../../hooks/useCocktails';
import type { Cocktail } from '../../types';

export default function DesktopRecipePage() {
  const { cocktails, params, setParams, isLoading, isLast, setPage } = useCocktails();
  const [searchInput, setSearchInput] = useState('');
  const [selectedCocktail, setSelectedCocktail] = useState<Cocktail | null>(null);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setParams(p => ({ ...p, keyword: searchInput }));
  };

  return (
    <div className="flex gap-8 items-start animate-fadeIn">
      {/* Sidebar filter */}
      <aside className="w-[260px] shrink-0 sticky top-0" style={{ height: 'calc((100dvh - 156px) * 0.9)' }}>
        <div
          className="scrollbar-thin-gold"
          style={{
            height: '100%',
            overflowY: 'auto',
            background: '#424040',
            border: '1px solid rgba(255,255,255,0.05)',
            borderRadius: '3px',
            padding: '20px 20px 0 20px',
            boxShadow: 'inset 0 1px 4px rgba(0,0,0,0.25), 0 1px 0 rgba(255,255,255,0.05)',
          }}
        >
          <p style={{ fontFamily: "'Cinzel', serif", fontSize: '13px', letterSpacing: '0.2em', color: '#C59C7C', textTransform: 'uppercase', marginBottom: '12px', textShadow: '-1px -1px 1px rgba(0,0,0,0.45), 1px 1px 1px rgba(255,255,255,0.07)' }}>
            Filter
          </p>
          <div style={{ borderTop: '1px solid rgba(0,0,0,0.4)', borderBottom: '1px solid rgba(255,255,255,0.07)', marginBottom: '16px' }} />
          <FilterContent params={params} setParams={setParams} showApplyButton={false} />
          <div style={{ height: '20px', flexShrink: 0 }} />
        </div>
      </aside>

      {/* Main area */}
      <div className="flex-1 min-w-0">
        {/* Search bar */}
        <div className="mb-6">
          <form onSubmit={handleSearch} className="flex items-center gap-2">
            <div className="flex-1 relative">
              <input
                type="text"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="칵테일 이름을 검색해보세요."
                className="w-full h-11 px-4 outline-none"
                style={{
                  background: '#424040',
                  border: '1px solid rgba(255,255,255,0.06)',
                  borderRadius: '2px',
                  fontFamily: "'Montserrat', sans-serif",
                  fontSize: '12px',
                  color: '#E0C8A0',
                  letterSpacing: '0.08em',
                  boxShadow: 'inset 0 1px 4px rgba(0,0,0,0.3)',
                }}
              />
            </div>
            <button
              type="submit"
              style={{
                height: '44px',
                padding: '0 20px',
                background: '#C59C7C',
                color: '#2E3133',
                border: 'none',
                borderRadius: '2px',
                fontFamily: "'Montserrat', sans-serif",
                fontSize: '10px',
                letterSpacing: '0.3em',
                textTransform: 'uppercase',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              Search
            </button>
          </form>
        </div>

        {cocktails.length === 0 && !isLoading ? (
          <div className="flex items-center justify-center py-20">
            <span style={{ fontFamily: "'Montserrat', sans-serif", fontSize: '10px', letterSpacing: '0.3em', color: '#6A5038', textTransform: 'uppercase' }}>
              검색 결과가 없습니다
            </span>
          </div>
        ) : (
          <CocktailGrid
            cocktails={cocktails}
            onSelect={setSelectedCocktail}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 w-full"
          />
        )}

        {cocktails.length > 0 && (
          <LoadingObserver
            onIntersect={() => setPage(p => p + 1)}
            isLoading={isLoading}
            isLast={isLast}
          />
        )}
      </div>

      {selectedCocktail && (
        <DesktopCocktailDetailModal cocktail={selectedCocktail} onClose={() => setSelectedCocktail(null)} />
      )}
    </div>
  );
}
