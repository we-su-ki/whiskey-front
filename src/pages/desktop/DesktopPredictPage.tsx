import IngredientPicker from '../../components/Predict/IngredientPicker';
import SelectedIngredients from '../../components/Predict/SelectedIngredients';
import MethodSelector from '../../components/Predict/MethodSelector';
import PredictionButton from '../../components/Predict/PredictionButton';
import PredictionResultCard from '../../components/Predict/PredictionResultCard';
import PredictGuide from '../../components/Predict/PredictGuide';
import { usePredict } from '../../hooks/usePredict';

export default function DesktopPredictPage() {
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
        className="w-[420px] shrink-0 sticky top-[100px] max-h-[calc(100vh-120px)] overflow-y-auto scrollbar-none flex flex-col gap-3"
      >
        <MethodSelector method={method} setMethod={setMethod} />

        {prediction && (
          <div ref={predictionRef} className="scroll-mt-[120px]">
            <PredictionResultCard prediction={prediction} />
          </div>
        )}

        <PredictionButton
          onClick={handlePredict}
          isLoading={isLoading}
          disabled={!canPredict}
          method={method}
        />
      </aside>
    </div>
  );
}
