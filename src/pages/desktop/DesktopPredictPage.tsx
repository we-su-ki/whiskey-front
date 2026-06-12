import CategorySection from '../../components/Predict/CategorySection';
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
        <div className="space-y-2 mt-4">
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
      </div>

      {/* Right column: sticky panel */}
      <aside
        className="w-[420px] shrink-0 sticky top-[100px] max-h-[calc(100vh-120px)] overflow-y-auto scrollbar-none flex flex-col gap-3"
      >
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
          <div ref={predictionRef} className="scroll-mt-[120px]">
            <PredictionResultCard prediction={prediction} />
          </div>
        )}
      </aside>
    </div>
  );
}
