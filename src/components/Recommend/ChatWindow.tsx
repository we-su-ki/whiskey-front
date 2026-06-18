import type { ChatEntry } from '../../hooks/useChat';

const DEBOSS = '-1px -1px 1px rgba(0,0,0,0.45), 1px 1px 1px rgba(255,255,255,0.07)';

interface Props {
  messages: ChatEntry[];
  input: string;
  setInput: (v: string) => void;
  isLoading: boolean;
  send: () => void;
  handleKeyDown: (e: React.KeyboardEvent) => void;
  bottomRef: React.RefObject<HTMLDivElement>;
}

function CocktailResultCard({ cocktail }: { cocktail: import('../../types').Cocktail }) {
  const top3 = cocktail.tasteProfile
    ? Object.entries(cocktail.tasteProfile)
        .sort((a, b) => Number(b[1]) - Number(a[1]))
        .slice(0, 3)
    : [];

  const TASTE_KR: Record<string, string> = {
    sweetness: '단맛', sourness: '산미', bitterness: '쓴맛',
    umamiSalty: '감칠/짠맛', fruity: '과일향', citrus: '시트러스',
    floral: '꽃향', herbal: '허브향', spicy: '스파이시',
    woodySmoky: '스모키', body: '바디감', fizzy: '탄산감',
  };

  return (
    <div style={{ display: 'flex', gap: '12px', background: '#3C3A37', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '3px', padding: '12px', boxShadow: 'inset 0 1px 3px rgba(0,0,0,0.2)' }}>
      {cocktail.imageUrl && (
        <img src={cocktail.imageUrl} alt={cocktail.name} style={{ width: '64px', height: '64px', objectFit: 'cover', borderRadius: '2px', flexShrink: 0 }} />
      )}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', marginBottom: '4px' }}>
          <span style={{ fontFamily: "'Cinzel', serif", fontSize: '13px', color: '#D2C2A8', letterSpacing: '0.08em' }}>{cocktail.name}</span>
          {cocktail.matchScore != null && cocktail.matchScore > 0 && (
            <span style={{ fontFamily: "'Montserrat', sans-serif", fontSize: '10px', color: '#B89070', letterSpacing: '0.05em' }}>
              {Math.round(cocktail.matchScore * 100)}% 일치
            </span>
          )}
        </div>
        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '6px' }}>
          {top3.map(([key]) => (
            <span key={key} style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '12px', color: '#8A7A6A', background: 'rgba(184,144,112,0.08)', border: '1px solid rgba(184,144,112,0.15)', borderRadius: '2px', padding: '1px 7px' }}>
              {TASTE_KR[key] ?? key}
            </span>
          ))}
        </div>
        {cocktail.reviewText && (
          <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '13px', color: '#5C5450', lineHeight: 1.5, overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }}>
            {cocktail.reviewText}
          </p>
        )}
      </div>
    </div>
  );
}

export default function ChatWindow({ messages, input, setInput, isLoading, send, handleKeyDown, bottomRef }: Props) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      {/* Header */}
      <div style={{ padding: '20px 24px 16px', borderBottom: '1px solid rgba(0,0,0,0.4)', flexShrink: 0 }}>
        <p style={{ fontFamily: "'Cinzel', serif", fontSize: '18px', letterSpacing: '0.2em', color: '#D2C2A8', textShadow: DEBOSS, marginBottom: '4px', fontWeight: 500 }}>
          칵테일 추천
        </p>
        <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '14px', color: '#5C5450', letterSpacing: '0.04em' }}>
          원하는 느낌을 말하면 AI가 칵테일을 추천해 드립니다
        </p>
      </div>

      {/* Messages */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: '20px' }} className="scrollbar-none">
        {messages.map((entry, i) => {
          if (entry.role === 'user') {
            return (
              <div key={i} style={{ display: 'flex', justifyContent: 'flex-end' }}>
                <div style={{ maxWidth: '75%', padding: '10px 16px', borderRadius: '3px', background: 'rgba(184,144,112,0.12)', border: '1px solid rgba(184,144,112,0.25)', fontFamily: "'Cormorant Garamond', serif", fontSize: '16px', color: '#D2C2A8', lineHeight: 1.6, letterSpacing: '0.02em', whiteSpace: 'pre-wrap' }}>
                  {entry.content}
                </div>
              </div>
            );
          }

          return (
            <div key={i} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
              <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: 'rgba(184,144,112,0.15)', border: '1px solid rgba(184,144,112,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: '2px' }}>
                <span style={{ fontFamily: "'Cinzel', serif", fontSize: '10px', color: '#B89070' }}>W</span>
              </div>

              <div style={{ flex: 1, minWidth: 0 }}>
                {entry.type === 'error' ? (
                  <div style={{ padding: '10px 16px', borderRadius: '3px', background: '#424040', border: '1px solid rgba(255,255,255,0.05)', fontFamily: "'Cormorant Garamond', serif", fontSize: '16px', color: '#C4A882', lineHeight: 1.7, whiteSpace: 'pre-wrap' }}>
                    {entry.content}
                  </div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '14px', color: '#8A7A6A', letterSpacing: '0.04em', marginBottom: '4px' }}>
                      {entry.cocktails.length}개의 칵테일을 추천드립니다.
                    </p>
                    {entry.cocktails.map((c) => (
                      <CocktailResultCard key={c.id} cocktail={c} />
                    ))}
                  </div>
                )}
              </div>
            </div>
          );
        })}

        {isLoading && (
          <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
            <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: 'rgba(184,144,112,0.15)', border: '1px solid rgba(184,144,112,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <span style={{ fontFamily: "'Cinzel', serif", fontSize: '10px', color: '#B89070' }}>W</span>
            </div>
            <div style={{ background: '#424040', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '3px', padding: '12px 16px', display: 'flex', gap: '5px', alignItems: 'center' }}>
              {[0, 1, 2].map((n) => (
                <span key={n} style={{ width: '5px', height: '5px', borderRadius: '50%', background: '#B89070', opacity: 0.6, animation: `bounce 1.2s ${n * 0.2}s infinite` }} />
              ))}
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div style={{ padding: '16px 24px', borderTop: '1px solid rgba(0,0,0,0.4)', flexShrink: 0 }}>
        <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-end' }}>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="예) 달콤하고 상큼한 여름 칵테일..."
            rows={1}
            style={{ flex: 1, resize: 'none', background: '#3C3A37', border: '1px solid rgba(184,144,112,0.25)', borderRadius: '3px', padding: '10px 14px', fontFamily: "'Cormorant Garamond', serif", fontSize: '16px', color: '#D2C2A8', outline: 'none', boxShadow: 'inset 0 1px 4px rgba(0,0,0,0.3)', lineHeight: 1.5, maxHeight: '120px', overflowY: 'auto' }}
            onInput={(e) => { const t = e.currentTarget; t.style.height = 'auto'; t.style.height = Math.min(t.scrollHeight, 120) + 'px'; }}
          />
          <button
            onClick={send}
            disabled={!input.trim() || isLoading}
            style={{ width: '42px', height: '42px', flexShrink: 0, background: input.trim() && !isLoading ? '#B89070' : 'rgba(184,144,112,0.15)', border: '1px solid rgba(184,144,112,0.3)', borderRadius: '3px', color: input.trim() && !isLoading ? '#3C3A37' : '#5C5450', fontSize: '18px', cursor: input.trim() && !isLoading ? 'pointer' : 'default', transition: 'all 0.2s', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          >
            ↑
          </button>
        </div>
        <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: '10px', color: '#4A4440', marginTop: '6px', letterSpacing: '0.05em' }}>
          Enter로 전송 · Shift+Enter로 줄바꿈
        </p>
      </div>

      <style>{`
        @keyframes bounce {
          0%, 80%, 100% { transform: translateY(0); opacity: 0.4; }
          40% { transform: translateY(-5px); opacity: 1; }
        }
      `}</style>
    </div>
  );
}
