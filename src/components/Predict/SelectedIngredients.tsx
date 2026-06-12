interface Props {
  items: any[];
  onUpdateMl: (id: number, value: string) => void;
  onRemove: (id: number) => void;
}

export default function SelectedIngredients({ items, onUpdateMl, onRemove }: Props) {
  if (items.length === 0) return null;
  return (
    <div className="bg-white rounded-3xl border border-gray-200 p-4 shadow-sm mb-4">
      <h2 className="font-bold text-lg mb-4">선택한 재료</h2>
      <div className="space-y-3">
        {items.map((item) => (
          <div key={item.id} className="flex items-center justify-between">
            <span>{item.name}</span>
            <div className="flex items-center gap-2">
              <input
                type="number"
                value={item.ml}
                onChange={(e) => onUpdateMl(item.id, e.target.value)}
                className="w-20 h-10 rounded-xl border border-gray-300 px-3"
              />
              <span>ml</span>
              <button onClick={() => onRemove(item.id)} className="text-red-500">×</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}