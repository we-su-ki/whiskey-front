import CategorySection from '../../components/Predict/CategorySection';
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

        <div className="space-y-2">
          {groupedCategories.map((cat) => (
            <CategorySection
              key={cat.title}
              title={cat.title}
              items={cat.items}
              isSelected={(id) => selectedIngredients.some((s) => s.id === id)}
              onToggle={toggleIngredient}
            />
          ))}
        </div>

        <SelectedIngredients
          items={selectedIngredients}
          onUpdateMl={updateMl}
          onRemove={removeIngredient}
        />

        <MethodSelector method={method} setMethod={setMethod} />

        <PredictionButton
          onClick={handlePredict}
          isLoading={isLoading}
          disabled={!canPredict}
          method={method}
        />

        {prediction && (
          <div ref={predictionRef} className="scroll-mt-[60px]">
            <PredictionResultCard prediction={prediction} />
          </div>
        )}
      </div>
    </div>
  );
}
