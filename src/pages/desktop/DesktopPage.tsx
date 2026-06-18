import { useState } from 'react';
import DesktopHomePage from './DesktopHomePage';
import DesktopRecipePage from './DesktopRecipePage';
import DesktopPredictPage from './DesktopPredictPage';
import DesktopRecommendPage from './DesktopRecommendPage';
import { recommendCocktails } from '../../api';
import type { Cocktail } from '../../types';

type DesktopTabType = 'recipe' | 'home' | 'predict' | 'recommend';
const DEBOSS_TEXT = '-1px -1px 1px rgba(0,0,0,0.45), 1px 1px 1px rgba(255,255,255,0.07)';

export default function DesktopPage() {
  const [activeTab, setActiveTab] = useState<DesktopTabType>('home');
  const [recommendResults, setRecommendResults] = useState<Cocktail[]>([]);
  const [recommendQuery, setRecommendQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [searchError, setSearchError] = useState('');

  const handleSearch = async (query: string, isAlcohol: boolean | null = null) => {
    if (!query.trim()) return;
    setRecommendQuery(query);
    setRecommendResults([]);
    setSearchError('');
    setActiveTab('recommend');
    setIsSearching(true);
    try {
      const results = await recommendCocktails(query, isAlcohol);
      setRecommendResults(results);
    } catch {
      setRecommendResults([]);
    } finally {
      setIsSearching(false);
    }
  };

  return (
    <div className="h-[100dvh] w-full flex flex-col">
      <header className="h-[5.25rem] w-full shrink-0 backdrop-blur-md z-50 flex items-center justify-center px-4 sm:px-8 lg:px-16"
        style={{ background: 'rgba(46,49,51,0.92)', borderBottom: '1px solid rgba(0,0,0,0.85)', boxShadow: '0 1px 0 rgba(255,255,255,0.055)' }}>
        <div className="w-full max-w-[1440px] flex items-center justify-between">
          <button className="text-[1.625rem] text-[#C59C7C] cursor-pointer tracking-[0.28em] transition-colors duration-300 hover:text-[#C89A6E] bg-transparent border-none p-0"
            style={{ fontFamily: "'Cinzel', serif", fontWeight: 500, textShadow: DEBOSS_TEXT }}
            onClick={() => setActiveTab('home')}>WESUKI</button>
          <nav className="flex gap-4 sm:gap-8 lg:gap-12">
            {([{ id: 'home', label: '홈' },{ id: 'recommend', label: '추천' },{ id: 'recipe', label: '레시피' },{ id: 'predict', label: '칵테일 생성' }] as const).map((tab) => (
              <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                className="relative text-[0.8125rem] tracking-[0.22em] uppercase transition-all duration-300 bg-transparent border-none p-0 cursor-pointer"
                style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: activeTab === tab.id ? 500 : 300, color: activeTab === tab.id ? '#C59C7C' : '#8A6A48', textShadow: activeTab === tab.id ? DEBOSS_TEXT : 'none' }}>
                {tab.label}
                {activeTab === tab.id && <span className="absolute left-0 -bottom-2 w-full" style={{ height: '1px', background: '#C59C7C', boxShadow: '0 -1px 0 rgba(0,0,0,0.6)' }} />}
              </button>
            ))}
          </nav>
        </div>
      </header>
      <main className="flex-1 w-full overflow-y-auto flex justify-center py-10 px-4 sm:px-8 lg:px-16">
        <div className="w-full max-w-[1440px] p-8">
          {activeTab === 'home' && <DesktopHomePage onNavigate={setActiveTab} onSearch={handleSearch} />}
          {activeTab === 'recipe' && <DesktopRecipePage />}
          {activeTab === 'recommend' && <DesktopRecommendPage cocktails={recommendResults} query={recommendQuery} isLoading={isSearching} error={searchError} onSearch={handleSearch} />}
          {activeTab === 'predict' && <DesktopPredictPage />}
        </div>
      </main>
    </div>
  );
}
