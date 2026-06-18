// src/components/Home/DrinkCarousel.tsx
import { useState, useRef, useEffect, useMemo } from 'react';
import { fetchCocktails } from '../../api';
import DesktopCocktailDetailModal from '../DesktopCocktailDetailModal';
import { CocktailCard } from '../CocktailCard';
import type { Cocktail } from '../../types';

export function DrinkCarousel({ onCardClick }: { onCardClick?: (cocktail: Cocktail) => void } = {}) {
  const GAP_WIDTH = 20;
  const CARD_WIDTH = useMemo(() => {
    const vw = window.innerWidth;
    return vw >= 1440 ? 240 : vw >= 1280 ? 210 : 180;
  }, []);
  const SCROLL_AMOUNT = CARD_WIDTH + GAP_WIDTH;

  const [drinks, setDrinks] = useState<Cocktail[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedCocktail, setSelectedCocktail] = useState<Cocktail | null>(null);

  const scrollRef = useRef<HTMLDivElement>(null);
  const autoSlideRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const resumeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetchCocktails({ page: 0, size: 10, keyword: '', method: '' });
        setDrinks(res.content);
      } catch (e) {
        console.error(e);
      }
    };
    load();
  }, []);

  const N = drinks.length;

  const MULTI_DISPLAY_DATA = useMemo(
    () => (N > 0 ? Array.from({ length: 41 }, () => drinks).flat() : []),
    [drinks, N]
  );

  const centerOffset = 20 * N * SCROLL_AMOUNT;

  useEffect(() => {
    const container = scrollRef.current;
    if (!container || N === 0) return;

    container.style.scrollBehavior = 'auto';
    container.scrollLeft = centerOffset;

    // 초기 activeIndex를 뷰포트 중앙 기준으로 설정
    const hw = container.clientWidth / 2;
    const initIdx = Math.round((centerOffset + hw - CARD_WIDTH / 2) / SCROLL_AMOUNT);
    setActiveIndex(((initIdx % N) + N) % N);

    let isWarping = false;

    const moveNext = () => {
      if (!container || isWarping) return;
      container.scrollBy({ left: SCROLL_AMOUNT, behavior: 'smooth' });
    };

    const startAutoSlide = () => {
      if (autoSlideRef.current) clearInterval(autoSlideRef.current);
      autoSlideRef.current = setInterval(moveNext, 3000);
    };

    const stopAutoSlide = () => {
      if (autoSlideRef.current) clearInterval(autoSlideRef.current);
      if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
      resumeTimerRef.current = setTimeout(startAutoSlide, 5000);
    };

    const handleScroll = () => {
      if (isWarping) return;
      const currentScroll = container.scrollLeft;
      const minThreshold = 10 * N * SCROLL_AMOUNT;
      const maxThreshold = 30 * N * SCROLL_AMOUNT;

      if (currentScroll < minThreshold || currentScroll > maxThreshold) {
        isWarping = true;
        container.style.scrollBehavior = 'auto';
        const relativeIndex = Math.round(currentScroll / SCROLL_AMOUNT) % N;
        container.scrollLeft = centerOffset + relativeIndex * SCROLL_AMOUNT;
        requestAnimationFrame(() => { isWarping = false; });
      }

      // 뷰포트 중앙에 있는 카드를 active로
      const centerPos = currentScroll + container.clientWidth / 2 - CARD_WIDTH / 2;
      const displayIndex = Math.round(centerPos / SCROLL_AMOUNT);
      setActiveIndex(((displayIndex % N) + N) % N);

    };

    container.addEventListener('scroll', handleScroll);
    container.addEventListener('pointerdown', stopAutoSlide);
    startAutoSlide();

    return () => {
      container.removeEventListener('scroll', handleScroll);
      container.removeEventListener('pointerdown', stopAutoSlide);
      if (autoSlideRef.current) clearInterval(autoSlideRef.current);
      if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    };
  }, [N, centerOffset, SCROLL_AMOUNT]);

  if (N === 0) {
    return (
      <section className="w-full flex justify-center py-16">
        <span style={{ fontFamily: "'Montserrat', sans-serif", fontSize: '11px', letterSpacing: '0.2em', color: '#8A6A48' }}>
          LOADING...
        </span>
      </section>
    );
  }

  return (
    <section className="w-full flex flex-col relative select-none py-8">
      <div className="flex items-center gap-4 px-8 mb-2">
        <div style={{ flex: 1, height: '1px', background: 'linear-gradient(to right, transparent, rgba(197,156,124,0.3))' }} />
        <span style={{
          fontFamily: "'Cinzel', serif",
          fontSize: '11px',
          letterSpacing: '0.3em',
          textTransform: 'uppercase',
          color: '#C59C7C',
          textShadow: '-1px -1px 1px rgba(255,255,255,0.1), 1px 1px 2px rgba(0,0,0,0.7)',
        }}>
          Today's Pick
        </span>
        <div style={{ flex: 1, height: '1px', background: 'linear-gradient(to left, transparent, rgba(197,156,124,0.3))' }} />
      </div>

      <div
        ref={scrollRef}
        className="flex overflow-x-auto snap-x snap-mandatory scrollbar-none py-10 -my-4 px-8 w-full items-center"
        style={{ willChange: 'scroll-position', gap: `${GAP_WIDTH}px` }}
      >
        {MULTI_DISPLAY_DATA.map((drink, idx) => {
          const isActive = activeIndex === idx % N;
          return (
            <CocktailCard
              key={`${drink.id}-${idx}`}
              cocktail={drink}
              showTaste={true}
              onClick={() => onCardClick ? onCardClick(drink) : setSelectedCocktail(drink)}
              className={`flex-shrink-0 snap-center transition-all duration-300 ${
                isActive ? 'scale-110 opacity-100' : 'scale-90 opacity-35'
              }`}
              style={{ width: `${CARD_WIDTH}px` }}
            />
          );
        })}
      </div>

      <div className="flex justify-center gap-2 mt-4">
        {drinks.map((_, idx) => (
          <button
            key={idx}
            onClick={() => {
              const el = scrollRef.current;
              if (!el) return;
              el.scrollTo({ left: centerOffset + idx * SCROLL_AMOUNT - el.clientWidth / 2 + CARD_WIDTH / 2, behavior: 'smooth' });
            }}
            className="transition-all duration-300"
            style={{
              width: activeIndex === idx ? '28px' : '4px',
              height: '3px',
              borderRadius: '1px',
              background: activeIndex === idx ? '#C59C7C' : '#504D4A',
              boxShadow: activeIndex === idx
                ? '0 2px 6px rgba(0,0,0,0.7), inset 0 1px 0 rgba(255,255,255,0.2)'
                : '0 1px 3px rgba(0,0,0,0.5)',
            }}
          />
        ))}
      </div>

      {selectedCocktail && (
        <DesktopCocktailDetailModal cocktail={selectedCocktail} onClose={() => setSelectedCocktail(null)} />
      )}
    </section>
  );
}
