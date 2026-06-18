import { useState } from 'react';
import IngredientPicker from '../../components/Predict/IngredientPicker';
import SelectedIngredients from '../../components/Predict/SelectedIngredients';
import MethodSelector from '../../components/Predict/MethodSelector';
import PredictionButton from '../../components/Predict/PredictionButton';
import PredictionResultCard from '../../components/Predict/PredictionResultCard';
import PredictGuide from '../../components/Predict/PredictGuide';
import DesktopCocktailDetailModal from '../../components/DesktopCocktailDetailModal';
import { usePredict } from '../../hooks/usePredict';
import type { Cocktail } from '../../types';

export default function DesktopPredictPage() {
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
    canPredict,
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
    <div className="flex gap-8 items-start animate-fadeIn">
      {/* Left column: ingredient selection */}
      <div className="flex-1 min-w-0">
        <PredictGuide />
        <IngredientPicker
          groupedCategories={groupedCategories}
          isSelected={(id) => selectedIngredients.some((s) => s.id === id)}
          onToggle={toggleIngredient}
          selectedItems={selectedIngredients}
        />
        <div className="mt-3">
          <SelectedIngredients
            items={selectedIngredients}
            onUpdateMl={updateMl}
            onRemove={removeIngredient}
          />
        </div>
      </div>

      {/* Right column: sticky panel */}
      <aside
        className="shrink-0 sticky top-0 max-h-[calc(100dvh-5.25rem)] overflow-y-auto scrollbar-none flex flex-col gap-3"
        style={{ width: 'clamp(220px, 28vw, 440px)' }}
      >
        <MethodSelector method={method} setMethod={setMethod} />

        <div ref={predictionRef} className="scroll-mt-[120px]">
          <PredictionResultCard prediction={prediction} />
        </div>

        <PredictionButton
          onClick={() => setShowModal(true)}
          isLoading={isLoading}
          disabled={!prediction}
          method={method}
        />
      </aside>

      {showModal && previewCocktail && (
        <DesktopCocktailDetailModal cocktail={previewCocktail} onClose={() => setShowModal(false)} />
      )}
    </div>
  );
}
