import type { TasteProfile } from '../../types';

interface PredictionResultCardProps {
  prediction: TasteProfile;
}

export default function PredictionResultCard({
  prediction,
}: PredictionResultCardProps) {
  const stats = [
    { label: '🍭 단맛 (Sweetness)', value: prediction.sweetness, color: 'bg-pink-400' },
    { label: '🍋 산미 (Sourness)', value: prediction.sourness, color: 'bg-yellow-400' },
    { label: '🌿 쓴맛 (Bitterness)', value: prediction.bitterness, color: 'bg-emerald-600' },
    { label: '🥩 감칠/짠맛', value: prediction.umamiSalty, color: 'bg-red-400' },
    { label: '🍎 과일향', value: prediction.fruity, color: 'bg-purple-400' },
    { label: '🍊 시트러스', value: prediction.citrus, color: 'bg-orange-400' },
    { label: '🌸 플로럴', value: prediction.floral, color: 'bg-indigo-300' },
    { label: '🌱 허브', value: prediction.herbal, color: 'bg-green-500' },
    { label: '🌶️ 스파이시', value: prediction.spicy, color: 'bg-amber-600' },
    { label: '🪵 우디/스모키', value: prediction.woodySmoky, color: 'bg-stone-500' },
    { label: '🥛 바디감', value: prediction.body, color: 'bg-slate-700' },
    { label: '🫧 탄산감', value: prediction.fizzy, color: 'bg-blue-400' },
  ];

  const topFlavors = [
    { label: '🍭 달콤함', value: prediction.sweetness },
    { label: '🍋 상큼함', value: prediction.sourness },
    { label: '🌿 쌉쌀함', value: prediction.bitterness },
    { label: '🍎 과일향', value: prediction.fruity },
    { label: '🍊 시트러스', value: prediction.citrus },
    { label: '🫧 청량감', value: prediction.fizzy },
    { label: '🥛 묵직함', value: prediction.body },
  ]
    .sort((a, b) => b.value - a.value)
    .slice(0, 3);

  return (
    <div className="bg-white rounded-3xl border border-gray-200 p-5 shadow-sm">
      <div className="mb-5">
        <h2 className="text-xl font-bold text-gray-900">🍸 AI 예측 결과</h2>
        <p className="text-xs text-gray-500 mt-1">
          선택한 재료를 기반으로 예상되는 칵테일 프로필입니다.
        </p>
      </div>

      <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-2xl p-4 border border-amber-100 mb-5">
        <p className="text-xs text-gray-500 mb-2">AI가 분석한 주요 특징</p>
        <div className="flex flex-wrap gap-2">
          {topFlavors.map((flavor) => (
            <span
              key={flavor.label}
              className="px-3 py-1 bg-white rounded-full text-xs font-semibold border border-gray-200 shadow-sm"
            >
              {flavor.label}
            </span>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        {/* ABV */}
        <div>
          <div className="flex justify-between text-[11px] font-medium text-gray-500 mb-1">
            <span>🔥 예상 알코올 도수 (ABV)</span>
            <span className="font-bold text-red-500">
            {(prediction.abv ?? 0).toFixed(1)}%
            </span>

            <div
            className="h-full bg-red-500 rounded-full"
            style={{
                width: `${Math.min((prediction.abv ?? 0) * 2.5, 100)}%`,
            }}
            />
          </div>
        </div>

        {/* Taste Profiles */}
        {stats.map((stat) => (
          <div key={stat.label}>
            <div className="flex justify-between text-[11px] font-medium text-gray-500 mb-1">
              <span>{stat.label}</span>
              <span className="font-bold text-gray-900">
                {stat.value.toFixed(1)} / 10
              </span>
            </div>

            <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
              <div
                className={`${stat.color} h-full rounded-full transition-all duration-700`}
                style={{
                  width: `${Math.min(stat.value * 10, 100)}%`,
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}