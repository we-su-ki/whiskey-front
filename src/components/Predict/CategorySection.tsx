import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import type { Ingredient } from '../../types';

interface Props {
  title: string;
  items: Ingredient[];
  isSelected: (id: number) => boolean;
  onToggle: (item: Ingredient) => void;
}

export default function CategorySection({ title, items, isSelected, onToggle }: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredItems = items.filter((item) =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div
      className="mb-2 overflow-hidden"
      style={{
        background: '#424040',
        border: '1px solid rgba(255,255,255,0.05)',
        borderRadius: '3px',
      }}
    >
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full h-[54px] px-4 flex items-center justify-between transition-opacity hover:opacity-80"
        style={{
          fontFamily: "'Cinzel', serif",
          fontSize: '14px',
          letterSpacing: '0.16em',
          color: isOpen ? '#C59C7C' : '#906848',
          textShadow: isOpen ? '-1px -1px 1px rgba(0,0,0,0.45), 1px 1px 1px rgba(255,255,255,0.07)' : 'none',
        }}
      >
        <span>{title}</span>
        {isOpen
          ? <ChevronUp size={14} style={{ color: '#C59C7C' }} />
          : <ChevronDown size={14} style={{ color: '#6A5038' }} />
        }
      </button>

      {isOpen && (
        <div className="px-4 pb-4" style={{ borderTop: '1px solid rgba(255,255,255,0.04)' }}>
          <input
            type="text"
            placeholder="재료 검색..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full h-9 px-3 outline-none mt-3 mb-3"
            style={{
              background: '#2E3133',
              border: '1px solid rgba(255,255,255,0.06)',
              borderRadius: '2px',
              fontFamily: "'Montserrat', sans-serif",
              fontSize: '13px',
              color: '#E0C8A0',
              boxShadow: 'inset 0 1px 4px rgba(0,0,0,0.3)',
            }}
          />
          <div className="flex flex-wrap gap-2 max-h-48 overflow-y-auto scrollbar-none">
            {filteredItems.map((item) => (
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
                        fontSize: '14px',
                        letterSpacing: '0.04em',
                        padding: '5px 12px',
                        borderRadius: '2px',
                        cursor: 'pointer',
                        fontWeight: 600,
                      }
                    : {
                        background: '#2E3133',
                        color: '#B08860',
                        border: '1px solid rgba(197,156,124,0.15)',
                        fontFamily: "'Cormorant Garamond', serif",
                        fontSize: '14px',
                        letterSpacing: '0.04em',
                        padding: '5px 12px',
                        borderRadius: '2px',
                        cursor: 'pointer',
                      }
                }
              >
                {item.name}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
