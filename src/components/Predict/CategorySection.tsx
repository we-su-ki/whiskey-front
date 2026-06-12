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
    <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden mb-3">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full h-[58px] px-4 flex items-center justify-between font-semibold text-gray-800"
      >
        {title}
        {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
      </button>
      
      {isOpen && (
        <div className="px-4 pb-4">
          <input
            type="text"
            placeholder="재료 검색..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full h-10 px-3 mb-3 rounded-xl border border-gray-200 outline-none focus:border-black"
          />
          <div className="flex flex-wrap gap-2 max-h-48 overflow-y-auto scrollbar-hide">
            {filteredItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onToggle(item)}
                className={`px-4 py-2 rounded-full text-sm transition ${
                  isSelected(item.id) 
                    ? 'bg-black text-white' 
                    : 'bg-gray-100 text-gray-700'
                }`}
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