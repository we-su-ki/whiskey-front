interface Props {
  method: '' |'Shake' | 'Stir' | 'NONE' | 'Build' | 'Blend' | 'Float';
  setMethod: (method: any) => void;
}

export default function MethodSelector({ method, setMethod }: Props) {
  const methods = ['Build', 'Stir', 'Shake', 'Blend', 'Float'];

  return (
    <div className="bg-white rounded-3xl border border-gray-200 p-4 shadow-sm mb-4">
      <h2 className="font-bold text-lg mb-3">제조 방법</h2>
      <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-1">
        {methods.map((m) => (
          <button
            key={m}
            onClick={() => setMethod(m)}
            className={`flex-shrink-0 px-4 py-3 rounded-2xl border transition-all ${
              method === m
                ? 'bg-black text-white border-black shadow-md'
                : 'bg-gray-50 text-gray-700 border-gray-200'
            }`}
          >
            <span className="font-semibold text-sm">{m}</span>
          </button>
        ))}
      </div>
    </div>
  );
}