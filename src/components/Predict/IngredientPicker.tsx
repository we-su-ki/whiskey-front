import { useState, useRef, useEffect } from 'react';
import type { Ingredient } from '../../types';

interface Props {
  groupedCategories: { title: string; items: Ingredient[] }[];
  isSelected: (id: number) => boolean;
  onToggle: (item: Ingredient) => void;
  selectedItems: Ingredient[];
}

export default function IngredientPicker({ groupedCategories, isSelected, onToggle, selectedItems }: Props) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const currentItems = groupedCategories[activeIndex]?.items ?? [];
  const filtered = currentItems.filter((item) =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const goTo = (index: number) => {
    setActiveIndex(index);
    setSearchTerm('');
    setTimeout(() => {
      tabRefs.current[index]?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    }, 0);
  };

  const canPrev = activeIndex > 0;
  const canNext = activeIndex < groupedCategories.length - 1;

  useEffect(() => {
    tabRefs.current[activeIndex]?.scrollIntoView({ block: 'nearest', inline: 'center' });
  }, []);

  return (
    <div
      style={{
        background: '#424040',
        border: '1px solid rgba(255,255,255,0.05)',
        borderRadius: '3px',
        boxShadow: 'inset 0 1px 4px rgba(0,0,0,0.25)',
      }}
    >
      {/* Category tabs + arrows */}
      <div style={{ display: 'flex', alignItems: 'stretch', borderBottom: '1px solid rgba(0,0,0,0.35)' }}>
        <button
          onClick={() => goTo(activeIndex - 1)}
          disabled={!canPrev}
          style={{
            flexShrink: 0,
            width: '2.25rem',
            background: 'transparent',
            border: 'none',
            borderRight: '1px solid rgba(255,255,255,0.05)',
            color: canPrev ? '#C59C7C' : '#2E3133',
            fontSize: '1.125rem',
            cursor: canPrev ? 'pointer' : 'default',
            transition: 'color 0.2s',
          }}
        >
          ‹
        </button>

        <div className="flex overflow-x-auto scrollbar-none flex-1">
          {groupedCategories.map((cat, i) => {
            const isActive = i === activeIndex;
            return (
              <button
                key={cat.title}
                ref={(el) => { tabRefs.current[i] = el; }}
                onClick={() => goTo(i)}
                className="flex-shrink-0 transition-colors"
                style={{
                  padding: '0.75rem 1.125rem',
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: '0.875rem',
                  letterSpacing: '0.04em',
                  color: isActive ? '#D4A860' : '#8A6A48',
                  background: isActive ? 'rgba(197,156,124,0.08)' : 'transparent',
                  border: 'none',
                  borderBottom: isActive ? '2px solid #C59C7C' : '2px solid transparent',
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                }}
              >
                {cat.title}
              </button>
            );
          })}
        </div>

        <button
          onClick={() => goTo(activeIndex + 1)}
          disabled={!canNext}
          style={{
            flexShrink: 0,
            width: '2.25rem',
            background: 'transparent',
            border: 'none',
            borderLeft: '1px solid rgba(255,255,255,0.05)',
            color: canNext ? '#C59C7C' : '#2E3133',
            fontSize: '1.125rem',
            cursor: canNext ? 'pointer' : 'default',
            transition: 'color 0.2s',
          }}
        >
          ›
        </button>
      </div>

      {/* Search + items */}
      <div className="p-4">
        <input
          type="text"
          placeholder="재료 검색..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full h-9 px-3 outline-none mb-4"
          style={{
            background: '#2E3133',
            border: '1px solid rgba(255,255,255,0.06)',
            borderRadius: '2px',
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: '0.9375rem',
            color: '#E0C8A0',
            boxShadow: 'inset 0 1px 4px rgba(0,0,0,0.3)',
          }}
        />

        {selectedItems.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {selectedItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onToggle(item)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.375rem',
                  background: 'rgba(197,156,124,0.12)',
                  border: '1px solid rgba(197,156,124,0.35)',
                  borderRadius: '2px',
                  padding: '0.1875rem 0.625rem',
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: '0.8125rem',
                  color: '#C89A6E',
                  cursor: 'pointer',
                }}
              >
                {item.name}
                <span style={{ fontSize: '0.75rem', color: '#C59C7C', lineHeight: 1 }}>×</span>
              </button>
            ))}
          </div>
        )}

        <div className="flex flex-wrap gap-2 max-h-52 overflow-y-auto scrollbar-thin-gold">
          {filtered.map((item) => (
            <button
              key={item.id}
              onClick={() => onToggle(item)}
              style={
                isSelected(item.id)
                  ? {
                      background: '#C59C7C',
                      color: '#2E3133',
                      border: '1px solid #C59C7C',
                      fontFamily: "'Cormorant Garamond', serif",
                      fontSize: '0.875rem',
                      letterSpacing: '0.04em',
                      padding: '0.3125rem 0.875rem',
                      borderRadius: '2px',
                      cursor: 'pointer',
                      fontWeight: 600,
                    }
                  : {
                      background: '#2E3133',
                      color: '#B08860',
                      border: '1px solid rgba(197,156,124,0.15)',
                      fontFamily: "'Cormorant Garamond', serif",
                      fontSize: '0.875rem',
                      letterSpacing: '0.04em',
                      padding: '0.3125rem 0.875rem',
                      borderRadius: '2px',
                      cursor: 'pointer',
                    }
              }
            >
              {item.name}
            </button>
          ))}
          {filtered.length === 0 && (
            <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '0.875rem', color: '#6A5038', padding: '0.5rem 0' }}>
              검색 결과가 없습니다.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
