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

  const activeCategory = groupedCategories[activeIndex]?.title ?? '';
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

  // scroll active tab into view on mount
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
        {/* Left arrow */}
        <button
          onClick={() => goTo(activeIndex - 1)}
          disabled={!canPrev}
          style={{
            flexShrink: 0,
            width: '36px',
            background: 'transparent',
            border: 'none',
            borderRight: '1px solid rgba(255,255,255,0.05)',
            color: canPrev ? '#B89070' : '#3C3A37',
            fontSize: '18px',
            cursor: canPrev ? 'pointer' : 'default',
            transition: 'color 0.2s',
          }}
        >
          ‹
        </button>

        {/* Tabs row */}
        <div
          className="flex overflow-x-auto scrollbar-none flex-1"
        >
          {groupedCategories.map((cat, i) => {
            const isActive = i === activeIndex;
            return (
              <button
                key={cat.title}
                ref={(el) => { tabRefs.current[i] = el; }}
                onClick={() => goTo(i)}
                className="flex-shrink-0 transition-colors"
                style={{
                  padding: '12px 18px',
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: '14px',
                  letterSpacing: '0.04em',
                  color: isActive ? '#D4B890' : '#7A6A5E',
                  background: isActive ? 'rgba(184,144,112,0.08)' : 'transparent',
                  border: 'none',
                  borderBottom: isActive ? '2px solid #B89070' : '2px solid transparent',
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                }}
              >
                {cat.title}
              </button>
            );
          })}
        </div>

        {/* Right arrow */}
        <button
          onClick={() => goTo(activeIndex + 1)}
          disabled={!canNext}
          style={{
            flexShrink: 0,
            width: '36px',
            background: 'transparent',
            border: 'none',
            borderLeft: '1px solid rgba(255,255,255,0.05)',
            color: canNext ? '#B89070' : '#3C3A37',
            fontSize: '18px',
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
            background: '#3C3A37',
            border: '1px solid rgba(255,255,255,0.06)',
            borderRadius: '2px',
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: '15px',
            color: '#D2C2A8',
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
                  gap: '6px',
                  background: 'rgba(184,144,112,0.12)',
                  border: '1px solid rgba(184,144,112,0.35)',
                  borderRadius: '2px',
                  padding: '3px 10px',
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: '13px',
                  color: '#C4A882',
                  cursor: 'pointer',
                }}
              >
                {item.name}
                <span style={{ fontSize: '12px', color: '#B89070', lineHeight: 1 }}>×</span>
              </button>
            ))}
          </div>
        )}

        <div className="flex flex-wrap gap-2 max-h-52 overflow-y-auto scrollbar-none">
          {filtered.map((item) => (
            <button
              key={item.id}
              onClick={() => onToggle(item)}
              style={
                isSelected(item.id)
                  ? {
                      background: '#B89070',
                      color: '#3C3A37',
                      border: '1px solid #B89070',
                      fontFamily: "'Cormorant Garamond', serif",
                      fontSize: '14px',
                      letterSpacing: '0.04em',
                      padding: '5px 14px',
                      borderRadius: '2px',
                      cursor: 'pointer',
                      fontWeight: 600,
                    }
                  : {
                      background: '#3C3A37',
                      color: '#A89878',
                      border: '1px solid rgba(184,144,112,0.15)',
                      fontFamily: "'Cormorant Garamond', serif",
                      fontSize: '14px',
                      letterSpacing: '0.04em',
                      padding: '5px 14px',
                      borderRadius: '2px',
                      cursor: 'pointer',
                    }
              }
            >
              {item.name}
            </button>
          ))}
          {filtered.length === 0 && (
            <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '14px', color: '#5C5450', padding: '8px 0' }}>
              검색 결과가 없습니다.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
