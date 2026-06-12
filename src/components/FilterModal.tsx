import { useState } from 'react';
import { X } from 'lucide-react';
import FilterContent, { type FilterParams } from './Recipe/FilterContent';

type Props = {
  params: FilterParams;
  setParams: React.Dispatch<React.SetStateAction<FilterParams>>;
  onClose: () => void;
};

export default function FilterModal({ params, setParams, onClose }: Props) {
  const [tempParams, setTempParams] = useState<FilterParams>(params);

  const handleApply = () => {
    setParams(tempParams);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-end z-50">
      <div className="w-full bg-white rounded-t-2xl p-6 animate-slideUp">
        <div className="flex justify-between items-center mb-6">
          <h2 className="font-bold text-xl text-gray-800">필터</h2>
          <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded-full transition-colors">
            <X size={24} className="text-gray-600" />
          </button>
        </div>

        <FilterContent 
          params={tempParams} 
          setParams={setTempParams} 
          onApply={handleApply} 
          showApplyButton={true} 
        />
      </div>
    </div>
  );
}