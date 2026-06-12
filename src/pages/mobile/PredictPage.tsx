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
    <div className="min-h-full bg-[#F7F7F7] px-4 py-4 pb-32 max-w-2xl mx-auto">
      <div className="space-y-4">
        {/* 선택한 재료 */}
        <PredictGuide />

        {/* 재료 선택 영역 */}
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

        {/* 선택한 재료 */}
        <SelectedIngredients
          items={selectedIngredients}
          onUpdateMl={updateMl}
          onRemove={removeIngredient}
        />

        {/* 제조 방법 */}
        <MethodSelector
          method={method}
          setMethod={setMethod}
        />

        {/* 하단 버튼 */}
        <PredictionButton
          onClick={handlePredict}
          isLoading={isLoading}
          disabled={!canPredict}
          method={method}
        />

        {/* 결과 카드 */}
        {prediction && (
          <div ref={predictionRef} className="scroll-mt-[60px]">
            <PredictionResultCard prediction={prediction} />
          </div>
        )}
      </div>
    </div>
  );
}