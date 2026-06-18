import { useState, useMemo, useEffect, useRef } from 'react';
import { fetchIngredients, predictFlavors } from '../api';
import type { Ingredient, TasteProfile } from '../types';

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

export type MethodType = '' | 'Shake' | 'Stir' | 'NONE' | 'Build' | 'Blend' | 'Float';

export function usePredict() {
  const [ingredients, setIngredients] = useState<Ingredient[]>([]);
  const [selectedIngredients, setSelectedIngredients] = useState<any[]>([]);
  const [method, setMethod] = useState<MethodType>('Build');
  const [isLoading, setIsLoading] = useState(false);
  const [prediction, setPrediction] = useState<TasteProfile | null>(null);

  const predictionRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    fetchIngredients()
      .then(setIngredients)
      .catch(console.error);
  }, []);

  const CATEGORY_ORDER = [
    '증류주', '리큐르', '와인 / 베르무트', '맥주 / 사이다',
    '시럽류', '포장 주스 & 믹서', '냉장 / 팬트리', '생과일 / 채소', '비터·팅크처',
  ];

  const groupedCategories = useMemo(() => {
    const groups = ingredients.reduce((acc, item) => {
      const title = categoryMap[item.category] ?? '기타';
      if (!acc[title]) acc[title] = [];
      acc[title].push(item);
      return acc;
    }, {} as Record<string, Ingredient[]>);

    return Object.entries(groups)
      .sort(([a], [b]) => {
        const ai = CATEGORY_ORDER.indexOf(a);
        const bi = CATEGORY_ORDER.indexOf(b);
        return (ai === -1 ? 999 : ai) - (bi === -1 ? 999 : bi);
      })
      .map(([title, items]) => ({ title, items }));
  }, [ingredients]);

  const toggleIngredient = (ingredient: Ingredient) => {
    setSelectedIngredients((prev) => {
      const exists = prev.some((item) => item.id === ingredient.id);
      return exists
        ? prev.filter((item) => item.id !== ingredient.id)
        : [...prev, { ...ingredient, ml: 30 }];
    });
  };

  const updateMl = (id: number, value: string) => {
    setSelectedIngredients((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, ml: value === '' ? '' : Number(value) } : item
      )
    );
  };

  const removeIngredient = (id: number) => {
    setSelectedIngredients((prev) => prev.filter((item) => item.id !== id));
  };

  const canPredict = selectedIngredients.length >= 2 && method !== '';

  const runPredict = async (ingredients: typeof selectedIngredients, m: string) => {
    setIsLoading(true);
    try {
      const payload = ingredients.map((item) => ({
        id: item.id,
        amount: item.ml || 1,
      }));
      const data = await predictFlavors(payload, m);
      setPrediction(data);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handlePredict = () => {
    if (!canPredict) return;
    runPredict(selectedIngredients, method);
    setTimeout(() => {
      predictionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  };

  useEffect(() => {
    if (!canPredict) return;
    const timer = setTimeout(() => {
      runPredict(selectedIngredients, method);
    }, 300);
    return () => clearTimeout(timer);
  }, [selectedIngredients, method]);

  return {
    ingredients,
    selectedIngredients,
    method,
    setMethod,
    isLoading,
    prediction,
    predictionRef,
    groupedCategories,
    toggleIngredient,
    updateMl,
    removeIngredient,
    canPredict,
    handlePredict,
  };
}
