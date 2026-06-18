import IngredientPicker from '../../components/Predict/IngredientPicker';
import SelectedIngredients from '../../components/Predict/SelectedIngredients';
import MethodSelector from '../../components/Predict/MethodSelector';
import PredictionButton from '../../components/Predict/PredictionButton';
import PredictionResultCard from '../../components/Predict/PredictionResultCard';
import PredictGuide from '../../components/Predict/PredictGuide';
import { usePredict } from '../../hooks/usePredict';

export default function CreatePage() {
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
    <div className="min-h-full px-4 py-4 pb-8" style={{ background: '#3C3A37' }}>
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

        {prediction && (
          <div ref={predictionRef} className="scroll-mt-[60px]">
            <PredictionResultCard prediction={prediction} />
          </div>
        )}

        <PredictionButton
          onClick={handlePredict}
          isLoading={isLoading}
          disabled={!canPredict}
          method={method}
        />
      </div>
    </div>
  );
}
