// src/pages/mobile/MobilePage.tsx
import { useState } from 'react';
import HomePage from './HomePage';     // 방금 분리한 홈 페이지
import RecipePage from './RecipePage';   // 기존 레시피 페이지
import CreatePage from './PredictPage';   // 기존 생성 페이지

type MobileTabType = 'recipe' | 'home' | 'create';

export default function MobilePage() {
  const [activeTab, setActiveTab] = useState<MobileTabType>('home');

  // 👉 탭별 헤더 타이틀
  const getHeaderTitle = () => {
    switch (activeTab) {
      case 'recipe':
        return '레시피';
      case 'create':
        return '칵테일 생성';
      case 'home':
      default:
        return 'Wesuki';
    }
  };

  const renderMobileContent = () => {
    switch (activeTab) {
      case 'recipe':
        return <RecipePage />;
      case 'home':
        return <HomePage />;
      case 'create':
        return <CreatePage />;
      default:
        return null;
    }
  };

  return (
    <div className="w-full h-full bg-gray-100 flex justify-center items-center">
      {/* 모바일 컨테이너 기기 너비 제한 */}
      <div className="w-full max-w-[430px] h-full bg-white shadow-2xl flex flex-col relative overflow-hidden">
        
        {/* 1. 상단 고정 헤더 */}
        <header className="h-[55px] w-full border-b border-gray-200 bg-white flex items-center justify-between px-4 absolute top-0 left-0 z-10">
          <h1 className="text-base font-bold text-gray-800">
            {getHeaderTitle()}
          </h1>
          <button className="p-2 text-xl hover:opacity-70 active:scale-95 transition-transform">🔔</button>
        </header>

        {/* 2. 메인 본문 영역 (헤더/탭바 제외 영역 스크롤) */}
        <main className="flex-1 w-full pt-[55px] pb-[55px] py-10 overflow-y-auto bg-gray-50">
          {renderMobileContent()}
        </main>

        {/* 3. 하단 고정 탭바 */}
        <nav className="h-[65px] w-full border-t border-gray-200 bg-white flex justify-around items-center absolute bottom-0 left-0 z-10">
          <button
            onClick={() => setActiveTab('recipe')}
            className={`flex flex-col items-center justify-center transition-colors ${
              activeTab === 'recipe'
                ? 'text-blue-600 font-semibold'
                : 'text-gray-500'
            }`}
          >
            <span className="text-2xl">📖</span>
            <span className="text-xs mt-1">레시피</span>
          </button>

          <button
            onClick={() => setActiveTab('home')}
            className={`flex flex-col items-center justify-center transition-colors ${
              activeTab === 'home'
                ? 'text-blue-600 font-semibold'
                : 'text-gray-500'
            }`}
          >
            <span className="text-2xl">🏠</span>
            <span className="text-xs mt-1">홈</span>
          </button>

          <button
            onClick={() => setActiveTab('create')}
            className={`flex flex-col items-center justify-center transition-colors ${
              activeTab === 'create'
                ? 'text-blue-600 font-semibold'
                : 'text-gray-500'
            }`}
          >
            <span className="text-2xl">🍸</span>
            <span className="text-xs mt-1">칵테일 생성</span>
          </button>
        </nav>

      </div>
    </div>
  );
}