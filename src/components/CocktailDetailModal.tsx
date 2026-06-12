import type { Cocktail } from '../types';

interface CocktailDetailModalProps {
  cocktail: Cocktail;
  onClose: () => void;
}

export default function CocktailDetailModal({
  cocktail,
  onClose,
}: CocktailDetailModalProps) {
  // 데이터가 없을 경우를 대비해 0을 기본값으로 설정
  const profile = cocktail.tasteProfile;

  const allStats = [
    {
      label: '🍭 단맛 (Sweetness)',
      value: profile?.sweetness ?? 0,
      color: 'bg-pink-400',
    },
    {
      label: '🍋 산미 (Sourness)',
      value: profile?.sourness ?? 0,
      color: 'bg-yellow-400',
    },
    {
      label: '🌿 쓴맛 (Bitterness)',
      value: profile?.bitterness ?? 0,
      color: 'bg-emerald-600',
    },
    {
      label: '🥩 감칠/짠맛 (Umami/Salty)',
      value: profile?.umamiSalty ?? 0,
      color: 'bg-red-400',
    },
    {
      label: '🍎 과일향 (Fruity)',
      value: profile?.fruity ?? 0,
      color: 'bg-purple-400',
    },
    {
      label: '🍊 시트러스 (Citrus)',
      value: profile?.citrus ?? 0,
      color: 'bg-orange-400',
    },
    {
      label: '🌸 꽃향기 (Floral)',
      value: profile?.floral ?? 0,
      color: 'bg-indigo-300',
    },
    {
      label: '🌱 허브향 (Herbal)',
      value: profile?.herbal ?? 0,
      color: 'bg-green-500',
    },
    {
      label: '🌶️ 스파이시 (Spicy)',
      value: profile?.spicy ?? 0,
      color: 'bg-amber-600',
    },
    {
      label: '🪵 우디/스모키 (Woody/Smoky)',
      value: profile?.woodySmoky ?? 0,
      color: 'bg-stone-500',
    },
    {
      label: '🥛 바디감 (Body)',
      value: profile?.body ?? 0,
      color: 'bg-slate-700',
    },
    {
      label: '🫧 탄산감 (Fizzy)',
      value: profile?.fizzy ?? 0,
      color: 'bg-blue-400',
    },
  ];

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-md w-full max-h-[85vh] overflow-y-auto shadow-2xl relative border border-gray-100 flex flex-col">

        {/* 이미지 영역 */}
        <div className="h-48 w-full relative shrink-0">
          <img
            src={cocktail.imageUrl}
            alt={cocktail.name}
            className="w-full h-full object-cover"
          />

          {/* 살짝 어둡게만 유지 */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />

          {/* 닫기 버튼 */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 bg-black/40 hover:bg-black/60 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm transition-colors"
          >
            ✕
          </button>
        </div>

        {/* 👇 제조 방식 + 칵테일 이름을 이미지 아래로 이동 */}
        <div className="px-5 pt-4 shrink-0">
          <span className="bg-amber-500 text-white text-[10px] font-bold px-2 py-0.5 rounded uppercase inline-block mb-2">
            {cocktail.methodCategory}
          </span>

          <h2 className="text-2xl font-bold text-gray-900 leading-tight">
            {cocktail.name}
          </h2>
        </div>

        {/* 본문 */}
        <div className="p-5 pt-4 overflow-y-auto space-y-5">
          <p className="text-gray-500 text-xs italic">
            "{cocktail.reviewText}"
          </p>

          {/* 레시피 */}
          <div className="bg-gray-50 p-3.5 rounded-2xl border border-gray-100">
            <h3 className="text-xs font-bold text-gray-800 mb-2">
              📋 레시피
            </h3>

            <div className="flex flex-wrap gap-1.5">
              {cocktail.ingredients.map((ing, idx) => (
                <span
                  key={idx}
                  className="text-[11px] bg-white border px-2 py-1 rounded-lg text-gray-600 shadow-sm"
                >
                  {ing.name}{' '}
                  <b className="text-amber-600 font-semibold">
                    {ing.ml}ml
                  </b>
                </span>
              ))}
            </div>

            <p className="text-[10px] text-gray-400 mt-2">
              유형: {cocktail.glassRaw} / 가니쉬:{' '}
              {cocktail.garnishRaw}
            </p>
          </div>

          {/* Taste Profile */}
          <div>
            <h3 className="text-xs font-bold text-gray-800 mb-3">
              📊 13가지 Taste Profile 세부 정보
            </h3>

            <div className="space-y-2.5">
              {/* ABV */}
              <div>
                <div className="flex justify-between text-[11px] font-medium text-gray-500 mb-0.5">
                  <span>알코올 도수 (ABV)</span>
                  <span className="text-red-500 font-bold">
                    {(cocktail.proofInsideBracket ?? 0).toFixed(1)}%
                  </span>
                </div>

                <div className="w-full bg-gray-100 h-1.5 rounded-full overflow-hidden">
                  <div
                    className="bg-red-500 h-full"
                    style={{
                      width: `${Math.min(
                        (cocktail.proofInsideBracket ?? 0) * 2.5,
                        100
                      )}%`,
                    }}
                  />
                </div>
              </div>

              {/* Taste Stats */}
              {allStats.map((stat, idx) => (
                <div key={idx}>
                  <div className="flex justify-between text-[11px] font-medium text-gray-500 mb-0.5">
                    <span>{stat.label}</span>

                    <span className="text-gray-900 font-bold">
                      {stat.value.toFixed(1)} / 10
                    </span>
                  </div>

                  <div className="w-full bg-gray-100 h-1.5 rounded-full overflow-hidden">
                    <div
                      className={`${stat.color} h-full rounded-full`}
                      style={{
                        width: `${stat.value * 10}%`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 조제 가이드 */}
          <div className="bg-gray-50 p-3.5 rounded-2xl text-[11px] text-gray-500 border border-gray-100">
            <span className="font-bold text-gray-800 block mb-1">
              🥄 조제 가이드
            </span>

            <p className="leading-relaxed">
              {cocktail.methodRaw}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}