import { useEffect, useState } from 'react';
import { ChevronDown, ChevronUp, Play } from 'lucide-react';
import { fetchIngredients, predictFlavors } from '../../api';
import type { Ingredient, TasteProfile } from '../../types';

type SelectedIngredient = Ingredient & { ml: number };
type Category = { title: string; items: Ingredient[] };

const categoryMap: Record<string, string> = {
  spirits: '증류주',
  liqueurs: '리큐르',
  'freshfruit&veg': '생과일 / 채소',
  'beers&cider': '맥주 / 사이다',
  'bitters&tinctures': '비터·팅크처',
  syrups: '시럽류',
  'packagedjuice&mixers': '포장 주스 & 믹서',
  'fridge&pantry': '냉장 / 팬트리',
  'wine&vermouth': '와인 / 베르무트',
};

export default function CreatePage() {
  const [openCategory, setOpenCategory] = useState<string>('증류주');
  const [ingredients, setIngredients] = useState<Ingredient[]>([]);
  const [selectedIngredients, setSelectedIngredients] = useState<SelectedIngredient[]>([]);
  const [prediction, setPrediction] = useState<TasteProfile | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [method, setMethod] = useState<'Shake' | 'Stir' | 'NONE'>('Shake');

  useEffect(() => {
    fetchIngredients()
      .then((data) => setIngredients(data))
      .catch((err) => console.error('재료 로드 실패', err));
  }, []);

  const groupedCategories: Category[] = Object.entries(
    ingredients.reduce((acc, ingredient) => {
      const title = categoryMap[ingredient.category] ?? '기타';
      if (!acc[title]) acc[title] = [];
      acc[title].push(ingredient);
      return acc;
    }, {} as Record<string, Ingredient[]>)
  ).map(([title, items]) => ({ title, items }));

  const isSelected = (id: number) => selectedIngredients.some((item) => item.id === id);

  const toggleIngredient = (ingredient: Ingredient) => {
    setSelectedIngredients((prev) => {
      const exists = prev.some((item) => item.id === ingredient.id);
      if (exists) return prev.filter((item) => item.id !== ingredient.id);
      return [...prev, { ...ingredient, ml: 30 }];
    });
  };

  const updateMl = (id: number, value: string) => {
    setSelectedIngredients((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, ml: Math.max(1, Number(value)) } : item
      )
    );
  };

  const removeIngredient = (id: number) => {
    setSelectedIngredients((prev) => prev.filter((item) => item.id !== id));
  };

  const handlePredict = async () => {
    if (selectedIngredients.length === 0 || isLoading) return;
    
    setIsLoading(true);
    setError(null);
    
    try {
      // 서버가 요구하는 { id, amount } 구조로 변환
      const payloadIngredients = selectedIngredients.map((item) => ({
        id: item.id,
        amount: Number(item.ml),
      }));

      const data = await predictFlavors(payloadIngredients, method);
      setPrediction(data);
    } catch (err: any) {
      console.error('예측 실패', err);
      setError(err.message || '예측 처리 중 오류가 발생했습니다.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-full bg-[#F7F7F7] px-4 py-4 space-y-3 pb-48">
      {groupedCategories.map((category) => {
        const isOpen = openCategory === category.title;
        return (
          <div key={category.title} className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
            <button
              onClick={() => setOpenCategory(isOpen ? '' : category.title)}
              className="w-full h-[58px] px-4 flex items-center justify-between"
            >
              <span className="font-semibold text-gray-800">{category.title}</span>
              {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
            </button>
            {isOpen && (
              <div className="px-4 pb-4">
                <div className="flex gap-2 overflow-x-auto scrollbar-hide">
                  {category.items.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => toggleIngredient(item)}
                      className={`shrink-0 px-4 py-2 rounded-full text-sm transition ${
                        isSelected(item.id) ? 'bg-black text-white' : 'bg-gray-100 text-gray-700'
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
      })}

      {selectedIngredients.length > 0 && (
        <div className="bg-white rounded-3xl border border-gray-200 p-4 shadow-sm">
          <h2 className="font-bold text-lg mb-4">선택한 재료</h2>
          <div className="space-y-3">
            {selectedIngredients.map((item) => (
              <div key={item.id} className="flex items-center justify-between">
                <span>{item.name}</span>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    min={1}
                    value={item.ml}
                    onChange={(e) => updateMl(item.id, e.target.value)}
                    className="w-20 h-10 rounded-xl border border-gray-300 px-3"
                  />
                  <span>ml</span>
                  <button onClick={() => removeIngredient(item.id)} className="w-8 h-8 rounded-full bg-red-50 text-red-500">×</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {error && <div className="p-4 text-red-500 bg-red-50 rounded-xl text-sm">{error}</div>}

      {prediction && (
        <div className="bg-white rounded-3xl border border-gray-200 p-4 shadow-sm">
          <h2 className="font-bold text-lg mb-4">예측 결과</h2>
          <pre className="text-xs overflow-auto">{JSON.stringify(prediction, null, 2)}</pre>
        </div>
      )}

      <div className="fixed bottom-4 left-4 right-4">
        <div className="flex bg-white rounded-2xl p-1 border border-gray-200 mb-3 shadow-sm">
          {(['Shake', 'Stir'] as const).map((m) => (
            <button
              key={m}
              onClick={() => setMethod(m)}
              className={`flex-1 py-2 text-sm font-bold rounded-xl transition ${
                method === m ? 'bg-black text-white' : 'text-gray-400'
              }`}
            >
              {m === 'Shake' ? '쉐이킹(Shake)' : '스터(Stir)'}
            </button>
          ))}
        </div>

        <button
          onClick={handlePredict}
          disabled={selectedIngredients.length === 0 || isLoading}
          className="w-full h-[100px] bg-white rounded-[32px] border border-gray-200 flex items-center justify-between px-6 shadow-lg disabled:opacity-50"
        >
          <div className="text-left">
            <p className="text-lg font-bold">{isLoading ? '생성 중...' : '칵테일 생성'}</p>
            <p className="text-sm text-gray-500 mt-1">{method} 방식으로 추천받기</p>
          </div>
          <div className="w-14 h-14 rounded-full border-[3px] border-black flex items-center justify-center">
            <Play size={24} className="translate-x-[2px]" />
          </div>
        </button>
      </div>
    </div>
  );
}