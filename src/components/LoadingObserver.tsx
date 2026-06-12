import { useEffect, useRef } from 'react';

export default function LoadingObserver({ onIntersect, isLoading, isLast }: any) {
  const observerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isLast || isLoading) return;

    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        onIntersect();
      }
    }, { threshold: 0.1, rootMargin: '200px' });

    const currentRef = observerRef.current;
    if (currentRef) observer.observe(currentRef);
    return () => { if (currentRef) observer.unobserve(currentRef); };
  }, [isLoading, isLast, onIntersect]);

  return (
    <div ref={observerRef} className="h-32 flex items-center justify-center">
      {isLoading ? (
        <span className="text-sm text-gray-400">더 불러오는 중...</span>
      ) : isLast ? (
        <span className="text-sm text-gray-400">모든 레시피를 다 불러왔어요.</span>
      ) : null}
    </div>
  );
}