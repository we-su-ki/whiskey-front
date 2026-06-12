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
    <div className="flex gap-10 items-start animate-fadeIn relative">
      {/* 왼쪽 컬럼: 재료 선택 (스크롤 가능 영역) */}
      <div className="flex-1 min-w-0">
        <PredictGuide />
        
        <div className="space-y-6 mt-8">
          {groupedCategories.map((cat) => (
            <div key={cat.title} className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
              <CategorySection
                title={cat.title}
                items={cat.items}
                isSelected={(id) => selectedIngredients.some((s) => s.id === id)}
                onToggle={toggleIngredient}
              />
            </div>
          ))}
        </div>
      </div>

      {/* 오른쪽 컬럼: 선택 상태 및 결과 (Sticky 영역) */}
      <aside className="w-[450px] shrink-0 sticky top-[100px] max-h-[calc(100vh-120px)] overflow-y-auto custom-scrollbar flex flex-col gap-6">
        
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 flex flex-col gap-6">
          {/* 선택한 재료 */}
          <SelectedIngredients
            items={selectedIngredients}
            onUpdateMl={updateMl}
            onRemove={removeIngredient}
          />

          <hr className="border-gray-100" />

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
        </div>

        {/* 결과 카드 */}
        {prediction && (
          <div ref={predictionRef} className="scroll-mt-[120px]">
            <PredictionResultCard prediction={prediction} />
          </div>
        )}
      </aside>
    </div>
  );
}
