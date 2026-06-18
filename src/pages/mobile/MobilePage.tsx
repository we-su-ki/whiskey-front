import { useState } from 'react';
import { Home, BookOpen, Sparkles, MessageCircle } from 'lucide-react';
import HomePage from './HomePage';
import RecipePage from './RecipePage';
import CreatePage from './PredictPage';
import RecommendPage from './RecommendPage';
import { recommendCocktails } from '../../api';
import type { Cocktail } from '../../types';

type MobileTabType = 'recipe' | 'home' | 'recommend' | 'create';

export default function MobilePage() {
  const [activeTab, setActiveTab] = useState<MobileTabType>('home');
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

  const renderContent = () => {
    switch (activeTab) {
      case 'recipe': return <RecipePage />;
      case 'home': return <HomePage onSearch={handleSearch} />;
      case 'recommend': return <RecommendPage cocktails={recommendResults} query={recommendQuery} isLoading={isSearching} error={searchError} onSearch={handleSearch} />;
      case 'create': return <CreatePage />;
      default: return null;
    }
  };

  const tabs: { key: MobileTabType; label: string; Icon: typeof Home }[] = [
    { key: 'recipe', label: 'Recipe', Icon: BookOpen },
    { key: 'home', label: 'Home', Icon: Home },
    { key: 'recommend', label: 'Chat', Icon: MessageCircle },
    { key: 'create', label: 'Create', Icon: Sparkles },
  ];

  return (
    <div className="w-full h-full flex justify-center items-center" style={{ background: '#383533' }}>
      <div
        className="w-full max-w-[430px] h-full flex flex-col relative overflow-hidden"
        style={{ background: '#2E3133' }}
      >
        <main
          className="flex-1 w-full overflow-y-auto"
          style={{ paddingTop: '0px', paddingBottom: '65px', background: '#2E3133' }}
        >
          {renderContent()}
        </main>

        <nav
          className="h-[65px] w-full flex justify-around items-center absolute bottom-0 left-0 z-10"
          style={{
            background: 'rgba(46,49,51,0.97)',
            borderTop: '1px solid rgba(255,255,255,0.06)',
          }}
        >
          {tabs.map(({ key, label, Icon }) => {
            const isActive = activeTab === key;
            return (
              <button
                key={key}
                onClick={() => setActiveTab(key)}
                className="flex flex-col items-center justify-center gap-1 transition-opacity"
                style={{ opacity: isActive ? 1 : 0.45 }}
              >
                {isActive && (
                  <div
                    style={{
                      position: 'absolute',
                      top: 0,
                      width: '32px',
                      height: '1px',
                      background: '#C59C7C',
                      boxShadow: '0 0 6px rgba(197,156,124,0.6)',
                    }}
                  />
                )}
                <Icon
                  size={18}
                  style={{ color: isActive ? '#C59C7C' : '#6A5038', strokeWidth: 1.5 }}
                />
                <span
                  style={{
                    fontFamily: "'Montserrat', sans-serif",
                    fontSize: '10px',
                    letterSpacing: '0.2em',
                    textTransform: 'uppercase',
                    color: isActive ? '#C59C7C' : '#6A5038',
                  }}
                >
                  {label}
                </span>
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
