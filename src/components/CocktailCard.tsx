// src/components/CocktailCard.tsx
import type { Cocktail } from '../types';

const TASTE_LABELS: Record<string, string> = {
  sweetness: '단맛',
  sourness: '산미',
  bitterness: '쓴맛',
  umamiSalty: '감칠/짠맛',
  fruity: '과일향',
  citrus: '시트러스',
  floral: '꽃향',
  herbal: '허브향',
  spicy: '스파이시',
  woodySmoky: '스모키',
  body: '바디감',
  fizzy: '탄산감',
};

interface CardProps {
  cocktail: Cocktail;
  onClick: () => void;
  showTaste?: boolean;
  className?: string;
}

export function CocktailCard({
  cocktail,
  onClick,
  showTaste = false,
  className = '',
}: CardProps) {
  const topThreeTastes = cocktail.tasteProfile
    ? Object.entries(cocktail.tasteProfile)
        .sort((a, b) => Number(b[1]) - Number(a[1]))
        .slice(0, 3)
        .map(([key, value]) => ({
          label: TASTE_LABELS[key] ?? key,
          value: Number(value),
        }))
    : [];

  return (
    <div
      onClick={onClick}
      className={`
        bg-[#FCFBF8]
        rounded-[32px]
        p-5
        border border-[#E7E0D7]
        transition-all duration-300
        cursor-pointer
        shadow-[0_4px_20px_rgba(0,0,0,0.04)]
        hover:shadow-[0_14px_40px_rgba(0,0,0,0.08)]
        hover:-translate-y-1
        ${className}
      `}
    >
      {/* 이미지 */}
      <div className="w-full aspect-square bg-[#F4F0EA] rounded-[24px] overflow-hidden mb-5">
        <img
          src={cocktail.imageUrl}
          alt={cocktail.name}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
        />
      </div>

      {/* 칵테일 이름 */}
      <h3 className="font-semibold text-[17px] text-[#1E1E1E] text-center truncate mb-4 tracking-tight">
        {cocktail.name}
      </h3>

      {/* 맛 프로필 */}
      {showTaste && (
        <div className="w-full space-y-3 px-1">
          {topThreeTastes.map((taste, tIdx) => (
            <div key={tIdx}>
              {/* 라벨 + 값 */}
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[12px] font-medium text-[#6E675E]">
                  {taste.label}
                </span>

                <span className="text-[12px] font-semibold text-[#2A2927]">
                  {taste.value.toFixed(1)}
                </span>
              </div>

              {/* 프로그레스 바 */}
              <div className="w-full h-[6px] bg-[#ECE7E0] rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full bg-[#B08D57] transition-all duration-500"
                  style={{
                    width: `${Math.min(
                      Number(taste.value) * 10,
                      100
                    )}%`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}