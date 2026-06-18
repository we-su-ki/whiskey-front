import { useState, useEffect } from 'react';
import RecommendResultCard from '../../components/Recommend/RecommendResultCard';
import CocktailDetailModal from '../../components/DesktopCocktailDetailModal';
import type { Cocktail } from '../../types';

const DEBOSS = '-1px -1px 1px rgba(0,0,0,0.45), 1px 1px 1px rgba(255,255,255,0.07)';

type AlcoholFilter = 'all' | 'alcohol' | 'non';
const ALCOHOL_OPTIONS: { key: AlcoholFilter; label: string; value: boolean | null }[] = [
  { key: 'all', label: '전체', value: null },
  { key: 'alcohol', label: '알코올', value: true },
  { key: 'non', label: '논알코올', value: false },
];
const SUGGESTIONS = ['달콤하고 상큼한', '묵직하고 스모키한', '가볍고 청량한', '쓴맛이 강한', '과일향 가득한'];

interface Props {
  cocktails: Cocktail[];
  query: string;
  isLoading: boolean;
  error: string;
  onSearch: (query: string, isAlcohol: boolean | null) => void;
}

export default function DesktopRecommendPage({ cocktails, query, isLoading, error, onSearch }: Props) {
  const [selected, setSelected] = useState<Cocktail | null>(null);
  const [input, setInput] = useState('');
  const [alcoholFilter, setAlcoholFilter] = useState<AlcoholFilter>('all');

  useEffect(() => { if (query) setInput(query); }, [query]);

  const submit = (text: string) => {
    if (!text.trim()) return;
    const isAlcohol = ALCOHOL_OPTIONS.find(o => o.key === alcoholFilter)?.value ?? null;
    onSearch(text, isAlcohol);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submit(input);
    setInput('');
  };

  const hasResults = !isLoading && cocktails.length > 0;
  const hasQuery = !!query;

  return (
    <div className="animate-fadeIn" style={{ minHeight: 'calc(100vh - 180px)' }}>

      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', paddingTop: '3.75rem', paddingBottom: '2.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', marginBottom: '2rem', width: '100%', maxWidth: '35rem' }}>
          <div style={{ flex: 1, height: '1px', background: 'linear-gradient(to right, transparent, rgba(197,156,124,0.25))' }} />
          <span style={{ fontFamily: "'Montserrat', sans-serif", fontSize: '0.625rem', letterSpacing: '0.4em', color: '#907050', textTransform: 'uppercase' }}>AI Powered</span>
          <div style={{ flex: 1, height: '1px', background: 'linear-gradient(to left, transparent, rgba(197,156,124,0.25))' }} />
        </div>

        <h1 style={{ fontFamily: "'Cinzel', serif", fontSize: '2.25rem', letterSpacing: '0.22em', color: '#E0C8A0', textShadow: DEBOSS, fontWeight: 500, marginBottom: '0.75rem', lineHeight: 1.3 }}>
          AI 칵테일 추천
        </h1>
        <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '1.0625rem', color: '#A07850', letterSpacing: '0.06em', marginBottom: '2.25rem', lineHeight: 1.7 }}>
          원하는 맛과 분위기를 자유롭게 표현하면<br />AI가 어울리는 칵테일을 추천해 드립니다
        </p>

        <div style={{ width: '2.5rem', height: '1px', background: 'rgba(197,156,124,0.2)', marginBottom: '2.25rem' }} />

        <form onSubmit={handleSubmit} style={{ width: '100%', maxWidth: '35rem', marginBottom: '1.25rem' }}>
          <div style={{ display: 'flex', border: '1px solid rgba(197,156,124,0.35)', borderRadius: '2px', background: 'rgba(40,38,36,0.7)', boxShadow: 'inset 0 2px 8px rgba(0,0,0,0.35)', marginBottom: '0.625rem' }}>
            <input
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder="어떤 칵테일을 찾고 계신가요?"
              style={{ flex: 1, background: 'transparent', border: 'none', outline: 'none', padding: '0.875rem 1.375rem', fontFamily: "'Cormorant Garamond', serif", fontSize: '1.125rem', color: '#E0C8A0', letterSpacing: '0.04em' }}
            />
            <button type="submit" style={{ padding: '0.875rem 1.375rem', background: 'transparent', border: 'none', borderLeft: '1px solid rgba(197,156,124,0.2)', color: '#C59C7C', fontFamily: "'Cinzel', serif", fontSize: '0.9375rem', cursor: 'pointer', transition: 'color 0.2s' }}
              onMouseEnter={e => (e.currentTarget.style.color = '#D4A860')}
              onMouseLeave={e => (e.currentTarget.style.color = '#C59C7C')}>
              →
            </button>
          </div>
          <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center' }}>
            {ALCOHOL_OPTIONS.map(opt => {
              const active = alcoholFilter === opt.key;
              return (
                <button key={opt.key} type="button" onClick={() => setAlcoholFilter(opt.key)}
                  style={{ padding: '0.25rem 1rem', borderRadius: '2px', border: active ? '1px solid rgba(197,156,124,0.5)' : '1px solid rgba(197,156,124,0.12)', background: active ? 'rgba(197,156,124,0.12)' : 'transparent', fontFamily: "'Cormorant Garamond', serif", fontSize: '0.8125rem', color: active ? '#D4A860' : '#907050', cursor: 'pointer', transition: 'all 0.15s' }}>
                  {opt.label}
                </button>
              );
            })}
          </div>
        </form>

        {!hasQuery && !isLoading && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.625rem', justifyContent: 'center', maxWidth: '35rem' }}>
            {SUGGESTIONS.map(s => (
              <button key={s} onClick={() => submit(s)}
                style={{ padding: '0.4375rem 1.125rem', background: 'transparent', border: '1px solid rgba(197,156,124,0.2)', borderRadius: '2px', fontFamily: "'Cormorant Garamond', serif", fontSize: '0.875rem', color: '#907050', cursor: 'pointer', letterSpacing: '0.04em', transition: 'all 0.2s' }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(197,156,124,0.5)'; e.currentTarget.style.color = '#C89A6E'; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(197,156,124,0.2)'; e.currentTarget.style.color = '#907050'; }}>
                {s}
              </button>
            ))}
          </div>
        )}
      </div>

      {(hasQuery || isLoading) && (
        <div style={{ maxWidth: '47.5rem', margin: '0 auto', paddingBottom: '3rem' }}>
          {!isLoading && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.25rem' }}>
              <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '0.9375rem', color: '#A07850', letterSpacing: '0.04em', whiteSpace: 'nowrap' }}>
                <span style={{ color: '#C89A6E', fontStyle: 'italic' }}>"{query}"</span> 검색 결과
              </span>
              <div style={{ flex: 1, height: '1px', background: 'rgba(197,156,124,0.1)' }} />
              <span style={{ fontFamily: "'Montserrat', sans-serif", fontSize: '0.6875rem', color: '#907050', letterSpacing: '0.15em', whiteSpace: 'nowrap' }}>
                {cocktails.length} RESULTS
              </span>
            </div>
          )}

          {isLoading && (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem', padding: '2.5rem 0' }}>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                {[0, 1, 2].map(n => (
                  <span key={n} style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#C59C7C', opacity: 0.6, animation: `dot 1.2s ${n * 0.2}s infinite` }} />
                ))}
              </div>
              <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '0.9375rem', color: '#A07850', letterSpacing: '0.08em' }}>AI가 칵테일을 찾고 있습니다</p>
              <style>{`@keyframes dot{0%,80%,100%{transform:translateY(0);opacity:0.3}40%{transform:translateY(-7px);opacity:1}}`}</style>
            </div>
          )}

          {!isLoading && error && (
            <div style={{ padding: '1rem 1.25rem', borderRadius: '3px', background: 'rgba(180,80,80,0.07)', border: '1px solid rgba(180,80,80,0.18)' }}>
              <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '1rem', color: '#C47A7A', letterSpacing: '0.04em' }}>{error}</p>
            </div>
          )}

          {!isLoading && !error && hasQuery && cocktails.length === 0 && (
            <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '1.0625rem', color: '#A07850', textAlign: 'center', padding: '2rem 0', lineHeight: 1.8 }}>
              검색 결과가 없습니다.<br />
              <span style={{ fontSize: '0.9375rem', color: '#806040' }}>다른 표현으로 다시 시도해 보세요.</span>
            </p>
          )}

          {hasResults && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.625rem' }}>
              {cocktails.map((c, i) => (
                <RecommendResultCard key={c.id} cocktail={c} rank={i + 1} onClick={() => setSelected(c)} />
              ))}
            </div>
          )}
        </div>
      )}

      {selected && <CocktailDetailModal cocktail={selected} onClose={() => setSelected(null)} />}
    </div>
  );
}
