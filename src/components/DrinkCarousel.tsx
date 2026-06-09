// src/components/DrinkCarousel.tsx
import { useState, useRef, useEffect } from 'react';
import { MOCK_COCKTAILS } from '../mockData'; 
import CocktailDetailModal from './CocktailDetailModal'; 
import type { Cocktail } from '../types';

export interface DrinkItem {
  id: number;
  name: string;
  image: string;
}

const DRINK_DATA: DrinkItem[] = [
  { id: 1, name: "모히또", image: "https://images.unsplash.com/photo-1551538827-9c037cb4f32a?w=800&q=80" },
  { id: 2, name: "올드 패션드", image: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=800&q=80" },
  { id: 3, name: "마가리타", image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=800&q=80" },
  { id: 4, name: "네그로니", image: "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=800&q=80" },
];

const TASTE_LABELS: Record<string, string> = {
  sweetness: '단맛', sourness: '산미', bitterness: '쓴맛', umamiSalty: '감칠/짠맛',
  fruity: '과일향', citrus: '시트러스', floral: '꽃향', herbal: '허브향',
  spicy: '스파이시', woodySmoky: '스모키', body: '바디감', fizzy: '탄산감',
};

// 💡 앞뒤 가짜 카드는 전면 폐기! 순수 원본 데이터를 3번 반복하여 끊김 없는 루프 영역을 만듭니다.
const MULTI_DISPLAY_DATA = [...DRINK_DATA, ...DRINK_DATA, ...DRINK_DATA];

export function DrinkCarousel() {
  const N = DRINK_DATA.length;
  const GAP_WIDTH = 20;
  const CARD_WIDTH = 240; 
  const SCROLL_AMOUNT = CARD_WIDTH + GAP_WIDTH; 

  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedCocktail, setSelectedCocktail] = useState<Cocktail | null>(null); 
  const scrollRef = useRef<HTMLDivElement>(null);

  // 💡 정중앙 세트의 시작점 픽셀 위치
  const centerOffset = N * SCROLL_AMOUNT;

  // 💡 [끌림 및 지진 완벽 차단 핵심] 브라우저 네이티브 이벤트를 직접 핸들링합니다.
  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    // 1. 처음 켰을 때 가운데 세트 첫 번째 카드로 뚝 떨어뜨리기
    container.scrollLeft = centerOffset;

    let isWarping = false;

    const handleScrollNative = () => {
      if (isWarping) return;

      const currentScroll = container.scrollLeft;

      // 실시간 하단 도트 및 스케일 활성화 인덱스 연산 (가운데 세트 기준)
      const exactDisplayIndex = Math.round(currentScroll / SCROLL_AMOUNT);
      setActiveIndex(exactDisplayIndex % N);

      // 💡 [순간이동 가드] 왼쪽 끝 세트 진입 직전이나, 오른쪽 끝 세트 진입 직전에
      // 브라우저 자석(Snap)이 걸리기 전 고요한 순간에 중앙 세트로 좌표를 복제 워프합니다.
      if (currentScroll < centerOffset - SCROLL_AMOUNT * 0.5) {
        isWarping = true;
        container.style.scrollBehavior = 'auto'; // 애니메이션 죽이기
        container.scrollLeft = currentScroll + centerOffset;
        isWarping = false;
      } else if (currentScroll >= (centerOffset * 2) - SCROLL_AMOUNT * 0.5) {
        isWarping = true;
        container.style.scrollBehavior = 'auto';
        container.scrollLeft = currentScroll - centerOffset;
        isWarping = false;
      }
    };

    container.addEventListener('scroll', handleScrollNative);
    return () => container.removeEventListener('scroll', handleScrollNative);
  }, [SCROLL_AMOUNT, N, centerOffset]);

  return (
    <section className="w-full flex flex-col mb-6 overflow-visible relative block select-none">
      <h2 className="font-serif font-black text-2xl text-gray-900 px-6 mb-1 text-left">
        Today's Pick
      </h2>
      
      <div 
        ref={scrollRef}
        // 💡 리액트의 태그 바인딩 onScroll 대신, 위의 useEffect 네이티브 리스너가 가드를 칩니다.
        className="flex overflow-x-auto overflow-y-visible gap-5 snap-x snap-mandatory scrollbar-none py-10 -my-4 px-6 relative w-full items-center"
      >
        {/* 양옆 배치 밸런스를 위한 고정 마진 공간 제거: 3배 복사본 자체로 양옆이 꽉 찹니다. */}
        {MULTI_DISPLAY_DATA.map((drink, idx) => {
          const matchedCocktail = MOCK_COCKTAILS.find(c => c.name === drink.name);
          const topThreeTastes = matchedCocktail
            ? Object.entries(matchedCocktail.tasteProfile)
                .filter(([key]) => key !== 'abv') 
                .sort((a, b) => b[1] - a[1])       
                .slice(0, 3)                      
                .map(([key, val]) => ({ label: TASTE_LABELS[key] || key, value: val }))
            : []; 

          // 현재 카드가 실시간 활성화된 타겟 인덱스 세트인지 체크
          const isActive = activeIndex === (idx % N);

          return (
            <div
              key={`${drink.id}-${idx}`}
              onClick={() => {
                const found = MOCK_COCKTAILS.find(c => c.name === drink.name);
                if (found) setSelectedCocktail(found);
              }} 
              className={`w-[240px] flex-shrink-0 bg-white rounded-[32px] p-5 border border-gray-100/60 flex flex-col items-center snap-center transition-all duration-300 cursor-pointer will-change-transform ${
                isActive ? 'scale-100 opacity-100 shadow-[0_12px_30px_rgba(0,0,0,0.08)]' : 'scale-95 opacity-50 shadow-sm'
              } hover:shadow-[0_16px_36px_rgba(0,0,0,0.12)]`}
            >
              <div className="w-full aspect-square bg-gray-50 rounded-[24px] overflow-hidden mb-4 relative">
                <img src={drink.image} alt={drink.name} className="w-full h-full object-cover" />
              </div>
              
              <h3 className="font-bold text-base text-gray-900 mb-4 text-center">
                {drink.name}
              </h3>
              
              <div className="w-full space-y-2.5 px-1">
                {topThreeTastes.map((taste, tIdx) => (
                  <div key={tIdx} className="flex items-center text-xs">
                    <span className="w-12 text-gray-700 font-semibold text-left truncate">{taste.label}</span>
                    <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden relative ml-3">
                      <div className="h-full bg-black rounded-full" style={{ width: `${Math.min(taste.value * 10, 100)}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* 하단 페이지네이션 점 버튼 */}
      <div className="flex justify-center items-center gap-1.5 mt-4 relative z-40 w-full h-4">
        {DRINK_DATA.map((_, idx) => (
          <button
            key={idx}
            onClick={() => {
              if (scrollRef.current) {
                scrollRef.current.style.scrollBehavior = 'smooth';
                scrollRef.current.scrollLeft = centerOffset + (idx * SCROLL_AMOUNT);
              }
            }}
            className={`w-2 h-2 rounded-full transition-all duration-300 block ${
              activeIndex === idx ? 'bg-black scale-110' : 'bg-gray-300'
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>

      {selectedCocktail && (
        <CocktailDetailModal 
          cocktail={selectedCocktail} 
          onClose={() => setSelectedCocktail(null)} 
        />
      )}
    </section>
  );
}