export default function PredictGuide() {
  return (
    <div className="bg-white rounded-3xl border border-gray-200 p-5 shadow-sm">
      <div className="flex items-center gap-2 mb-3">
        <span className="text-xl"></span>

        <h2 className="font-bold text-lg text-gray-900">
          나만의 칵테일 만들기
        </h2>
      </div>

      <div className="space-y-2 text-sm text-gray-600">
        <div className="flex items-start gap-2">
          <span className="font-bold text-black">
            1.
          </span>

          <p>
            재료를 <b>2개 이상</b>{' '}
            선택해주세요.
          </p>
        </div>

        <div className="flex items-start gap-2">
          <span className="font-bold text-black">
            2.
          </span>

          <p>
            원하는 <b>제조 방식</b>을
            선택해주세요.
          </p>
        </div>

        <div className="flex items-start gap-2">
          <span className="font-bold text-black">
            3.
          </span>

          <p>
            <b>칵테일 생성</b> 버튼을 누르면
            예상 맛 프로필을 보여드려요.
          </p>
        </div>
      </div>
    </div>
  );
}