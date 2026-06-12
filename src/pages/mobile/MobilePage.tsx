import { useState } from 'react';
import { Home, BookOpen, Sparkles } from 'lucide-react';
import HomePage from './HomePage';
import RecipePage from './RecipePage';
import CreatePage from './PredictPage';

type MobileTabType = 'recipe' | 'home' | 'create';

export default function MobilePage() {
  const [activeTab, setActiveTab] = useState<MobileTabType>('home');

  const renderContent = () => {
    switch (activeTab) {
      case 'recipe': return <RecipePage />;
      case 'home': return <HomePage />;
      case 'create': return <CreatePage />;
      default: return null;
    }
  };

  const tabs: { key: MobileTabType; label: string; Icon: typeof Home }[] = [
    { key: 'recipe', label: 'Recipe', Icon: BookOpen },
    { key: 'home', label: 'Home', Icon: Home },
    { key: 'create', label: 'Create', Icon: Sparkles },
  ];

  return (
    <div className="w-full h-full flex justify-center items-center" style={{ background: '#383533' }}>
      <div
        className="w-full max-w-[430px] h-full flex flex-col relative overflow-hidden"
        style={{ background: '#3C3A37' }}
      >
        {/* Header */}
        <header
          className="h-[55px] w-full flex items-center justify-center absolute top-0 left-0 z-10"
          style={{
            background: 'rgba(60,58,55,0.95)',
            borderBottom: '1px solid rgba(255,255,255,0.06)',
            backdropFilter: 'blur(8px)',
          }}
        >
          <h1
            style={{
              fontFamily: "'Cinzel', serif",
              fontSize: '20px',
              fontWeight: 500,
              letterSpacing: '0.28em',
              color: '#B89070',
              textShadow: '0 1px 2px rgba(0,0,0,0.4)',
              margin: 0,
            }}
          >
            WESUKI
          </h1>
        </header>

        {/* Main content */}
        <main
          className="flex-1 w-full overflow-y-auto"
          style={{ paddingTop: '55px', paddingBottom: '65px', background: '#3C3A37' }}
        >
          {renderContent()}
        </main>

        {/* Tab bar */}
        <nav
          className="h-[65px] w-full flex justify-around items-center absolute bottom-0 left-0 z-10"
          style={{
            background: 'rgba(60,58,55,0.97)',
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
                      background: '#B89070',
                      boxShadow: '0 0 6px rgba(184,144,112,0.6)',
                    }}
                  />
                )}
                <Icon
                  size={18}
                  style={{ color: isActive ? '#B89070' : '#5C5450', strokeWidth: 1.5 }}
                />
                <span
                  style={{
                    fontFamily: "'Montserrat', sans-serif",
                    fontSize: '10px',
                    letterSpacing: '0.2em',
                    textTransform: 'uppercase',
                    color: isActive ? '#B89070' : '#5C5450',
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
