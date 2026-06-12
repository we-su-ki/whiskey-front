interface Props {
  onClick: () => void;
  isLoading: boolean;
  disabled: boolean;
  method: string;
}

export default function PredictionButton({ onClick, isLoading, disabled, method }: Props) {
  return (
    <div className=" mt-4">
      <button
        onClick={onClick}
        disabled={disabled || isLoading}
        className={`w-full h-[75px] bg-white rounded-[32px] flex items-center justify-between px-6 shadow-lg transition-all ${
          !disabled ? 'border-2 border-gray-500 opacity-100 hover:scale-[1.01]' : 'border border-gray-200 opacity-40'
        }`}
      >
        <div className="text-left">
          <p className="text-lg font-bold">{isLoading ? '생성 중...' : '칵테일 생성'}</p>
          <p className="text-sm text-gray-500 mt-1">{method} 방식으로 추천받기</p>
        </div>
        <div className="w-14 h-14 rounded-full border-[3px] border-black flex items-center justify-center">
          <span className="text-xl">▶</span>
        </div>
      </button>
    </div>
  );
}