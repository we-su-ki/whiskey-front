// src/components/Home/DrinkCarousel.tsx
import { useState, useRef, useEffect, useMemo } from 'react';
import { fetchCocktails } from '../../api';
import CocktailDetailModal from '../CocktailDetailModal';
import { CocktailCard } from '../CocktailCard';
import type { Cocktail } from '../../types';

export function DrinkCarousel() {
  const GAP_WIDTH = 20;
  const CARD_WIDTH = 240;
  const SCROLL_AMOUNT = CARD_WIDTH + GAP_WIDTH;

  const [drinks, setDrinks] = useState<Cocktail[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedCocktail, setSelectedCocktail] =
    useState<Cocktail | null>(null);

  const scrollRef = useRef<HTMLDivElement>(null);
  const autoSlideRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const resumeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetchCocktails({
          page: 0,
          size: 10,
          keyword: '',
          method: '',
        });

        setDrinks(res.content);
      } catch (e) {
        console.error(e);
      }
    };

    load();
  }, []);

  const N = drinks.length;

  const MULTI_DISPLAY_DATA = useMemo(
    () =>
      N > 0
        ? Array.from({ length: 41 }, () => drinks).flat()
        : [],
    [drinks, N]
  );

  const centerOffset = 20 * N * SCROLL_AMOUNT;

  useEffect(() => {
    const container = scrollRef.current;

    if (!container || N === 0) return;

    container.style.scrollBehavior = 'auto';
    container.scrollLeft = centerOffset;

    let isWarping = false;

    const moveNext = () => {
      if (!container || isWarping) return;

      container.scrollBy({
        left: SCROLL_AMOUNT,
        behavior: 'smooth',
      });
    };

    const startAutoSlide = () => {
      if (autoSlideRef.current) {
        clearInterval(autoSlideRef.current);
      }

      autoSlideRef.current = setInterval(moveNext, 3000);
    };

    const stopAutoSlide = () => {
      if (autoSlideRef.current) {
        clearInterval(autoSlideRef.current);
      }

      if (resumeTimerRef.current) {
        clearTimeout(resumeTimerRef.current);
      }

      resumeTimerRef.current = setTimeout(startAutoSlide, 5000);
    };

    const handleScroll = () => {
      if (isWarping) return;

      const currentScroll = container.scrollLeft;

      const minThreshold = 10 * N * SCROLL_AMOUNT;
      const maxThreshold = 30 * N * SCROLL_AMOUNT;

      if (
        currentScroll < minThreshold ||
        currentScroll > maxThreshold
      ) {
        isWarping = true;

        container.style.scrollBehavior = 'auto';

        const relativeIndex =
          Math.round(currentScroll / SCROLL_AMOUNT) % N;

        container.scrollLeft =
          centerOffset +
          relativeIndex * SCROLL_AMOUNT;

        requestAnimationFrame(() => {
          isWarping = false;
        });
      }

      const displayIndex = Math.round(
        currentScroll / SCROLL_AMOUNT
      );

      setActiveIndex(
        ((displayIndex % N) + N) % N
      );
    };

    container.addEventListener('scroll', handleScroll);
    container.addEventListener('pointerdown', stopAutoSlide);

    startAutoSlide();

    return () => {
      container.removeEventListener(
        'scroll',
        handleScroll
      );

      container.removeEventListener(
        'pointerdown',
        stopAutoSlide
      );

      if (autoSlideRef.current) {
        clearInterval(autoSlideRef.current);
      }

      if (resumeTimerRef.current) {
        clearTimeout(resumeTimerRef.current);
      }
    };
  }, [N, centerOffset, SCROLL_AMOUNT]);

  if (N === 0) {
    return (
      <section className="w-full flex justify-center py-16 text-[#7A746B]">
        로딩 중...
      </section>
    );
  }

  return (
    <section className="w-full flex flex-col mb-6 overflow-visible relative select-none py-6">
      <h2 className="font-serif font-black text-[28px] px-8 mb-3 text-[#1E1E1E]">
        Today's Pick
      </h2>

      <div
        ref={scrollRef}
        className="flex overflow-x-auto gap-5 snap-x snap-mandatory scrollbar-none py-10 -my-4 px-8 w-full items-center"
        style={{ willChange: 'scroll-position' }}
      >
        {MULTI_DISPLAY_DATA.map((drink, idx) => {
          const isActive = activeIndex === idx % N;

          return (
            <CocktailCard
              key={`${drink.id}-${idx}`}
              cocktail={drink}
              showTaste={true}
              onClick={() => setSelectedCocktail(drink)}
              className={`w-[240px] flex-shrink-0 snap-center transition-all duration-300 ${
                isActive
                  ? 'scale-100 opacity-100'
                  : 'scale-95 opacity-50'
              }`}
            />
          );
        })}
      </div>

      <div className="flex justify-center gap-2 mt-4">
        {drinks.map((_, idx) => (
          <button
            key={idx}
            onClick={() =>
              scrollRef.current?.scrollTo({
                left:
                  centerOffset +
                  idx * SCROLL_AMOUNT,
                behavior: 'smooth',
              })
            }
            className={`rounded-full transition-all duration-300 ${
              activeIndex === idx
                ? 'w-7 h-2 bg-[#B08D57]'
                : 'w-2 h-2 bg-[#D8D1C7]'
            }`}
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