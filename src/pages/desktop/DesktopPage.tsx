// src/pages/desktop/DesktopPage.tsx
import { useState } from 'react';
import DesktopHomePage from './DesktopHomePage';
import DesktopRecipePage from './DesktopRecipePage';
import DesktopPredictPage from './DesktopPredictPage';

type DesktopTabType = 'recipe' | 'home' | 'predict';

export default function DesktopPage() {
  const [activeTab, setActiveTab] = useState<DesktopTabType>('home');

  return (
    <div className="h-[100dvh] w-full bg-[#F5F3EF] flex flex-col overflow-y-auto">
      {/* 상단 내비게이션 */}
      <header className="h-[84px] w-full bg-[#FCFBF8]/90 backdrop-blur-md flex items-center justify-center px-8 lg:px-16 border-b border-[#E7E0D7] sticky top-0 z-50">
        <div className="w-full max-w-[1440px] flex items-center justify-between">
          
          {/* 로고 */}
          <h1
            className="text-4xl font-black text-[#1E1E1E] cursor-pointer tracking-[-0.04em] hover:text-[#B08D57] transition-colors duration-300"
            onClick={() => setActiveTab('home')}
          >
            WeSuKi
          </h1>

          {/* 메뉴 */}
          <nav className="flex gap-12">
            <button
              onClick={() => setActiveTab('home')}
              className={`relative font-semibold text-lg transition-all duration-300
              ${
                activeTab === 'home'
                  ? 'text-[#B08D57]'
                  : 'text-[#7A746B] hover:text-[#1E1E1E]'
              }`}
            >
              홈
              {activeTab === 'home' && (
                <span className="absolute left-0 -bottom-2 h-[2px] w-full bg-[#B08D57] rounded-full" />
              )}
            </button>

            <button
              onClick={() => setActiveTab('recipe')}
              className={`relative font-semibold text-lg transition-all duration-300
              ${
                activeTab === 'recipe'
                  ? 'text-[#B08D57]'
                  : 'text-[#7A746B] hover:text-[#1E1E1E]'
              }`}
            >
              레시피
              {activeTab === 'recipe' && (
                <span className="absolute left-0 -bottom-2 h-[2px] w-full bg-[#B08D57] rounded-full" />
              )}
            </button>

            <button
              onClick={() => setActiveTab('predict')}
              className={`relative font-semibold text-lg transition-all duration-300
              ${
                activeTab === 'predict'
                  ? 'text-[#B08D57]'
                  : 'text-[#7A746B] hover:text-[#1E1E1E]'
              }`}
            >
              칵테일 생성
              {activeTab === 'predict' && (
                <span className="absolute left-0 -bottom-2 h-[2px] w-full bg-[#B08D57] rounded-full" />
              )}
            </button>
          </nav>
        </div>
      </header>

      {/* 메인 컨텐츠 */}
      <main className="flex-1 w-full flex justify-center py-10 px-8 lg:px-16">
        <div className="w-full max-w-[1440px]">
          {activeTab === 'home' && (
            <DesktopHomePage onNavigate={setActiveTab} />
          )}
          {activeTab === 'recipe' && <DesktopRecipePage />}
          {activeTab === 'predict' && <DesktopPredictPage />}
        </div>
      </main>
    </div>
  );
}