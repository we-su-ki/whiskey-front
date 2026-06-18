import { useState, useEffect } from 'react';
import RecommendResultCard from '../../components/Recommend/RecommendResultCard';
import CocktailDetailModal from '../../components/CocktailDetailModal';
import type { Cocktail } from '../../types';

const DEBOSS = '-1px -1px 1px rgba(0,0,0,0.45), 1px 1px 1px rgba(255,255,255,0.07)';

type AlcoholFilter = 'all' | 'alcohol' | 'non';
const ALCOHOL_OPTIONS: { key: AlcoholFilter; label: string; value: boolean | null }[] = [
  { key: 'all', label: '전체', value: null },
  { key: 'alcohol', label: '알코올', value: true },
  { key: 'non', label: '논알코올', value: false },
];
const SUGGESTIONS = ['달콤하고 상큼한', '묵직하고 스모키한', '가볍고 청량한', '쓴맛이 강한'];

interface Props {
  cocktails: Cocktail[];
  query: string;
  isLoading: boolean;
  error: string;
  onSearch: (query: string, isAlcohol: boolean | null) => void;
}

export default function RecommendPage({ cocktails, query, isLoading, error, onSearch }: Props) {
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

  const hasQuery = !!query;
  const hasResults = !isLoading && cocktails.length > 0;

  return (
    <div style={{ background: '#2E3133', minHeight: 'calc(100dvh - 4.0625rem)', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '2rem 1rem' }}>

      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', marginBottom: '1.75rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.875rem', marginBottom: '1.25rem', width: '100%' }}>
          <div style={{ flex: 1, height: '1px', background: 'linear-gradient(to right, transparent, rgba(197,156,124,0.2))' }} />
          <span style={{ fontFamily: "'Montserrat', sans-serif", fontSize: '0.5625rem', letterSpacing: '0.4em', color: '#907050', textTransform: 'uppercase' }}>AI Powered</span>
          <div style={{ flex: 1, height: '1px', background: 'linear-gradient(to left, transparent, rgba(197,156,124,0.2))' }} />
        </div>

        <h1 style={{ fontFamily: "'Cinzel', serif", fontSize: '1.5rem', letterSpacing: '0.2em', color: '#E0C8A0', textShadow: DEBOSS, fontWeight: 500, marginBottom: '0.625rem' }}>
          AI 칵테일 추천
        </h1>
        <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '0.9375rem', color: '#A07850', letterSpacing: '0.04em', marginBottom: '1.75rem', lineHeight: 1.8 }}>
          원하는 맛과 분위기를 말하면<br />AI가 칵테일을 추천해 드립니다
        </p>

        <form onSubmit={handleSubmit} style={{ width: '100%', marginBottom: '1rem' }}>
          <div style={{ display: 'flex', border: '1px solid rgba(197,156,124,0.35)', borderRadius: '2px', background: 'rgba(40,38,36,0.7)', boxShadow: 'inset 0 2px 8px rgba(0,0,0,0.35)', marginBottom: '0.625rem' }}>
            <input
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder="어떤 칵테일을 찾고 계신가요?"
              style={{ flex: 1, background: 'transparent', border: 'none', outline: 'none', padding: '0.75rem 1rem', fontFamily: "'Cormorant Garamond', serif", fontSize: '1rem', color: '#E0C8A0', letterSpacing: '0.04em' }}
            />
            <button type="submit" style={{ padding: '0.75rem 1rem', background: 'transparent', border: 'none', borderLeft: '1px solid rgba(197,156,124,0.2)', color: '#C59C7C', fontFamily: "'Cinzel', serif", fontSize: '0.875rem', cursor: 'pointer' }}>
              →
            </button>
          </div>
          <div style={{ display: 'flex', gap: '0.375rem' }}>
            {ALCOHOL_OPTIONS.map(opt => {
              const active = alcoholFilter === opt.key;
              return (
                <button key={opt.key} type="button" onClick={() => setAlcoholFilter(opt.key)}
                  style={{ flex: 1, padding: '0.3125rem 0', borderRadius: '2px', border: active ? '1px solid rgba(197,156,124,0.5)' : '1px solid rgba(197,156,124,0.12)', background: active ? 'rgba(197,156,124,0.12)' : 'transparent', fontFamily: "'Cormorant Garamond', serif", fontSize: '0.8125rem', color: active ? '#D4A860' : '#907050', cursor: 'pointer' }}>
                  {opt.label}
                </button>
              );
            })}
          </div>
        </form>

        {!hasQuery && !isLoading && (
          <div style={{ width: '100%' }}>
            <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: '0.5625rem', letterSpacing: '0.3em', color: '#806040', textTransform: 'uppercase', marginBottom: '0.625rem' }}>추천 검색어</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', justifyContent: 'center' }}>
              {SUGGESTIONS.map(s => (
                <button key={s} onClick={() => submit(s)}
                  style={{ padding: '0.375rem 0.875rem', background: 'transparent', border: '1px solid rgba(197,156,124,0.25)', borderRadius: '2px', fontFamily: "'Cormorant Garamond', serif", fontSize: '0.875rem', color: '#B07850', cursor: 'pointer' }}>
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {(hasQuery || isLoading) && (
        <div>
          {!isLoading && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem', marginBottom: '0.875rem' }}>
              <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '0.8125rem', color: '#C89A6E', fontStyle: 'italic', whiteSpace: 'nowrap' }}>"{query}"</span>
              <div style={{ flex: 1, height: '1px', background: 'rgba(197,156,124,0.15)' }} />
              <span style={{ fontFamily: "'Montserrat', sans-serif", fontSize: '0.625rem', color: '#907050', letterSpacing: '0.1em', whiteSpace: 'nowrap' }}>{cocktails.length} RESULTS</span>
            </div>
          )}

          <div style={{ borderTop: '1px solid rgba(0,0,0,0.4)', borderBottom: '1px solid rgba(255,255,255,0.05)', marginBottom: '1rem' }} />

          {isLoading && (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.875rem', padding: '2rem 0' }}>
              <div style={{ display: 'flex', gap: '0.4375rem' }}>
                {[0, 1, 2].map(n => (
                  <span key={n} style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#C59C7C', opacity: 0.6, animation: `dot 1.2s ${n * 0.2}s infinite` }} />
                ))}
              </div>
              <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '0.875rem', color: '#A07850', letterSpacing: '0.06em' }}>AI가 칵테일을 찾고 있습니다</p>
              <style>{`@keyframes dot{0%,80%,100%{transform:translateY(0);opacity:0.3}40%{transform:translateY(-7px);opacity:1}}`}</style>
            </div>
          )}

          {!isLoading && error && (
            <div style={{ padding: '0.875rem 1rem', borderRadius: '3px', background: 'rgba(180,80,80,0.07)', border: '1px solid rgba(180,80,80,0.18)' }}>
              <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '0.9375rem', color: '#C47A7A' }}>{error}</p>
            </div>
          )}

          {!isLoading && !error && hasQuery && cocktails.length === 0 && (
            <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '0.9375rem', color: '#A07850', textAlign: 'center', padding: '1.75rem 0', lineHeight: 1.8 }}>
              검색 결과가 없습니다.<br />
              <span style={{ fontSize: '0.8125rem', color: '#806040' }}>다른 표현으로 시도해 보세요.</span>
            </p>
          )}

          {hasResults && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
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
