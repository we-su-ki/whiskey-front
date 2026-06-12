// src/pages/desktop/DesktopHomePage.tsx
import { DrinkCarousel } from '../../components/Home/DrinkCarousel';

type Props = {
  onNavigate: (tab: 'recipe' | 'predict') => void;
};

export default function DesktopHomePage({ onNavigate }: Props) {
  return (
    <div className="w-full animate-fadeIn">
      {/* 캐러셀 영역 */}
      <section className="mb-16">
        <div className="bg-[#FCFBF8] rounded-[36px] border border-[#E7E0D7] overflow-hidden shadow-[0_10px_40px_rgba(0,0,0,0.04)]">
          <DrinkCarousel />
        </div>
      </section>

      {/* 기능 카드 */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
        {/* 레시피 카드 */}
        <div
          onClick={() => onNavigate('recipe')}
          className="
            group
            bg-[#FCFBF8]
            rounded-[36px]
            p-10
            border border-[#E7E0D7]
            cursor-pointer
            transition-all duration-300
            hover:-translate-y-1
            hover:shadow-[0_16px_50px_rgba(176,141,87,0.12)]
            min-h-[240px]
            flex flex-col justify-between
          "
        >
          <div>
            <h2 className="text-2xl font-bold text-[#1E1E1E] mb-4 transition-colors duration-300 group-hover:text-[#B08D57]">
              칵테일 레시피 탐색 🍸
            </h2>

            <p className="text-[#7A746B] leading-relaxed text-lg">
              다양한 베이스와 도수의 칵테일 레시피를 찾아보세요.
              <br />
              사이드바 필터를 통해 원하는 칵테일을 빠르게 찾을 수 있습니다.
            </p>
          </div>

          <div className="flex justify-end">
            <span className="text-[#B08D57] font-semibold flex items-center gap-2 text-lg">
              탐색하기
              <span className="group-hover:translate-x-1 transition-transform duration-300">
                →
              </span>
            </span>
          </div>
        </div>

        {/* AI 카드 */}
        <div
          onClick={() => onNavigate('predict')}
          className="
            group
            bg-[#FCFBF8]
            rounded-[36px]
            p-10
            border border-[#E7E0D7]
            cursor-pointer
            transition-all duration-300
            hover:-translate-y-1
            hover:shadow-[0_16px_50px_rgba(176,141,87,0.12)]
            min-h-[240px]
            flex flex-col justify-between
          "
        >
          <div>
            <h2 className="text-2xl font-bold text-[#1E1E1E] mb-4 transition-colors duration-300 group-hover:text-[#B08D57]">
              AI 칵테일 맛 예측 🔮
            </h2>

            <p className="text-[#7A746B] leading-relaxed text-lg">
              나만의 재료를 조합하여 어떤 맛의 칵테일이 탄생할지
              <br />
              AI 모델을 통해 미리 예측해 보세요.
            </p>
          </div>

          <div className="flex justify-end">
            <span className="text-[#B08D57] font-semibold flex items-center gap-2 text-lg">
              생성하기
              <span className="group-hover:translate-x-1 transition-transform duration-300">
                →
              </span>
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}