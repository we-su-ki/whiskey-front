import { useEffect, useRef } from 'react';

export default function LoadingObserver({ onIntersect, isLoading, isLast }: any) {
  const observerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isLast || isLoading) return;

    const observer = new IntersectionObserver(
      (entries) => { if (entries[0].isIntersecting) onIntersect(); },
      { threshold: 0.1, rootMargin: '200px' }
    );

    const currentRef = observerRef.current;
    if (currentRef) observer.observe(currentRef);
    return () => { if (currentRef) observer.unobserve(currentRef); };
  }, [isLoading, isLast, onIntersect]);

  return (
    <div ref={observerRef} className="h-28 flex items-center justify-center">
      {isLoading ? (
        <div className="flex flex-col items-center gap-3">
          <div
            className="w-5 h-5 border-t-transparent animate-spin"
            style={{
              border: '1px solid #504D4A',
              borderTopColor: '#B89070',
              borderRadius: '50%',
            }}
          />
          <span style={{ fontFamily: "'Montserrat', sans-serif", fontSize: '11px', letterSpacing: '0.3em', color: '#7A6A5E', textTransform: 'uppercase' }}>
            Loading
          </span>
        </div>
      ) : isLast ? (
        <span style={{ fontFamily: "'Montserrat', sans-serif", fontSize: '11px', letterSpacing: '0.3em', color: '#5C5450', textTransform: 'uppercase' }}>
          — End of Collection —
        </span>
      ) : null}
    </div>
  );
}
