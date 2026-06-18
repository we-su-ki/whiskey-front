// src/pages/desktop/DesktopHomePage.tsx
import { useState } from 'react';
import type { Dispatch, SetStateAction } from 'react';
import { DrinkCarousel } from '../../components/Home/DrinkCarousel';

type DesktopTabType = 'recipe' | 'home' | 'predict' | 'recommend';
type Props = { onNavigate: Dispatch<SetStateAction<DesktopTabType>>; onSearch: (query: string, isAlcohol?: boolean | null) => void };

const DEBOSS = '-1px -1px 1px rgba(0,0,0,0.45), 1px 1px 1px rgba(255,255,255,0.07)';
const DEBOSS_SUBTLE = '-1px -1px 1px rgba(0,0,0,0.6), 1px 1px 1px rgba(255,255,255,0.07)';

function HairlineDivider({ width = 'w-10' }: { width?: string }) {
  return <div className={`${width} mx-auto`} style={{ height: '1px', borderTop: '1px solid rgba(0,0,0,0.4)', borderBottom: '1px solid rgba(255,255,255,0.09)' }} />;
}

function FeatureCard({ label, title, description, cta, onClick }: { label: string; title: string; description: React.ReactNode; cta: string; onClick: () => void }) {
  return (
    <div onClick={onClick} className="group relative overflow-hidden cursor-pointer transition-all duration-500 hover:-translate-y-0.5 flex flex-col justify-between p-10 min-h-[260px]"
      style={{ background: '#2E3133', border: '1px solid rgba(0,0,0,0.75)', borderRadius: '3px', boxShadow: 'inset 0 2px 8px rgba(0,0,0,0.45), 0 1px 0 rgba(255,255,255,0.05)' }}>
      <div className="relative z-10">
        <p className="text-[11px] tracking-[0.5em] uppercase mb-3" style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 400, color: '#C59C7C', opacity: 0.75, textShadow: DEBOSS_SUBTLE }}>{label}</p>
        <HairlineDivider width="w-8" />
        <h2 className="text-[26px] tracking-[0.08em] mt-5 mb-5 transition-colors duration-300 group-hover:text-[#C89A6E]"
          style={{ fontFamily: "'Cinzel', serif", fontWeight: 500, color: '#E0C8A0', textShadow: DEBOSS }}>{title}</h2>
        <p className="leading-relaxed text-[15px]" style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 300, color: '#8A6A48', textShadow: '-1px -1px 1px rgba(0,0,0,0.4)' }}>{description}</p>
      </div>
      <div className="relative z-10 flex justify-end mt-8">
        <span className="flex items-center gap-2 text-[11px] tracking-[0.35em] uppercase transition-colors duration-300 group-hover:text-[#C89A6E]"
          style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 400, color: '#C59C7C', textShadow: DEBOSS_SUBTLE }}>
          {cta}<span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
        </span>
      </div>
    </div>
  );
}

export default function DesktopHomePage({ onNavigate, onSearch }: Props) {
  const [query, setQuery] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    onSearch(query);
    setQuery('');
  };

  return (
    <div className="w-full animate-fadeIn min-h-full">
      <section className="mb-10">
        <div className="text-center -mt-6 pb-10">
          <HairlineDivider width="w-14" />
          <h1 className="text-[48px] tracking-[0.2em] my-6" style={{ fontFamily: "'Cinzel', serif", fontWeight: 500, color: '#C59C7C', textShadow: DEBOSS }}>WESUKI</h1>
          <p className="text-[12px] tracking-[0.45em] uppercase mb-6" style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 300, color: '#C59C7C', opacity: 0.6, textShadow: DEBOSS_SUBTLE }}>Cocktail Guide</p>
          <HairlineDivider width="w-14" />

          <form onSubmit={handleSubmit} className="mx-auto mt-8" style={{ maxWidth: '480px' }}>
            <div style={{
              display: 'flex',
              border: '1px solid rgba(197,156,124,0.35)',
              borderRadius: '2px',
              background: 'rgba(40,38,36,0.6)',
              boxShadow: 'inset 0 2px 6px rgba(0,0,0,0.3)',
            }}>
              <input
                type="text"
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="어떤 칵테일을 찾고 계신가요?"
                style={{
                  flex: 1,
                  background: 'transparent',
                  border: 'none',
                  outline: 'none',
                  padding: '11px 18px',
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: '16px',
                  color: '#E0C8A0',
                  letterSpacing: '0.04em',
                }}
              />
              <button
                type="submit"
                style={{
                  padding: '11px 18px',
                  background: 'transparent',
                  border: 'none',
                  borderLeft: '1px solid rgba(197,156,124,0.2)',
                  color: '#C59C7C',
                  fontFamily: "'Cinzel', serif",
                  fontSize: '13px',
                  letterSpacing: '0.15em',
                  cursor: 'pointer',
                  transition: 'color 0.2s',
                }}
                onMouseEnter={e => (e.currentTarget.style.color = '#D4A860')}
                onMouseLeave={e => (e.currentTarget.style.color = '#C59C7C')}
              >
                →
              </button>
            </div>
          </form>
        </div>
        <div style={{ background: 'transparent', padding: '3px', borderRadius: '4px', boxShadow: '0 4px 16px rgba(0,0,0,0.25)' }}>
          <DrinkCarousel />
        </div>
      </section>
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-12">
        <FeatureCard label="Explore" title="칵테일 레시피 탐색" description={<>다양한 베이스와 도수의 칵테일 레시피를 탐색하세요.<br />원하는 스타일을 빠르게 찾을 수 있습니다.</>} cta="탐색하기" onClick={() => onNavigate('recipe')} />
        <FeatureCard label="AI Powered" title="AI 칵테일 맛 예측" description={<>재료를 조합해 어떤 맛의 칵테일이 탄생할지<br />AI 모델로 미리 예측해 보세요.</>} cta="생성하기" onClick={() => onNavigate('predict')} />
      </section>
    </div>
  );
}