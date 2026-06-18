import { useState } from 'react';
import IngredientPicker from '../../components/Predict/IngredientPicker';
import SelectedIngredients from '../../components/Predict/SelectedIngredients';
import MethodSelector from '../../components/Predict/MethodSelector';
import PredictionButton from '../../components/Predict/PredictionButton';
import PredictionResultCard from '../../components/Predict/PredictionResultCard';
import PredictGuide from '../../components/Predict/PredictGuide';
import CocktailDetailModal from '../../components/CocktailDetailModal';
import { usePredict } from '../../hooks/usePredict';
import type { Cocktail } from '../../types';

export default function CreatePage() {
  const [showModal, setShowModal] = useState(false);

  const {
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
    handlePredict,
  } = usePredict();

  const previewCocktail: Cocktail | null = prediction ? {
    id: 0,
    name: '나만의 칵테일',
    imageUrl: '/mystery-cocktail.jpg',
    glassRaw: '-',
    garnishRaw: '-',
    methodRaw: method,
    methodCategory: method as Cocktail['methodCategory'],
    ingredients: selectedIngredients.map(i => ({ name: i.name, ml: i.ml ?? 30 })),
    pureAlcoholGrams: 0,
    proofInsideBracket: prediction.abv ?? 0,
    scoreStrength: 0,
    scoreSweetSour: 0,
    reviewText: '',
    sourceUrl: '',
    tasteProfile: prediction,
    matchScore: 0,
  } : null;

  return (
    <div className="min-h-full px-4 py-4 pb-8" style={{ background: '#2E3133' }}>
      <div className="space-y-3">
        <PredictGuide />

        <IngredientPicker
          groupedCategories={groupedCategories}
          isSelected={(id) => selectedIngredients.some((s) => s.id === id)}
          onToggle={toggleIngredient}
          selectedItems={selectedIngredients}
        />

        <SelectedIngredients
          items={selectedIngredients}
          onUpdateMl={updateMl}
          onRemove={removeIngredient}
        />

        <MethodSelector method={method} setMethod={setMethod} />

        <div ref={predictionRef} className="scroll-mt-[60px]">
          <PredictionResultCard prediction={prediction} />
        </div>

        <PredictionButton
          onClick={() => setShowModal(true)}
          isLoading={isLoading}
          disabled={!prediction}
          method={method}
        />
      </div>

      {showModal && previewCocktail && (
        <CocktailDetailModal cocktail={previewCocktail} onClose={() => setShowModal(false)} />
      )}
    </div>
  );
}
