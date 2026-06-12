// src/pages/mobile/HomePage.tsx (프로젝트 경로에 맞게 수정하세요)
import { DrinkCarousel } from '../../components/Home/DrinkCarousel';

export default function HomePage() {
  return (
    <div className="pt-5">
      {/* 캐러셀 컴포넌트 */}
      <DrinkCarousel />

      {/* 하단 홈 컨텐츠 */}
      <div className="px-6 space-y-4">
        <div className="p-4 bg-white rounded-2xl shadow-sm border border-gray-100">
          <h2 className="font-semibold text-gray-700 mb-1">모바일 퍼스트 시작! 🚀</h2>
          <p className="text-sm text-gray-500 leading-relaxed">
            현재 상단 헤더(<span className="font-mono text-blue-600">55px</span>)와 
            하단 탭바(<span className="font-mono text-blue-600">55px</span>)가 고정된 상태야.
          </p>
        </div>

        <button className="w-full h-12 bg-blue-600 text-white font-medium rounded-xl shadow-md shadow-blue-100 active:bg-blue-700 active:scale-[0.99] transition-all">
          기능 실행 버튼
        </button>

      </div>
    </div>
  );
}