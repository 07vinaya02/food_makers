import { Check } from 'lucide-react';

export interface FoodItem {
  id: string;
  name: string;
  category: string;
  image: string;
  description: string;
  isVeg: boolean;
}

interface FoodCardProps {
  item: FoodItem;
  selected: boolean;
  onToggle: (id: string) => void;
}

export default function FoodCard({ item, selected, onToggle }: FoodCardProps) {
  return (
    <button
      onClick={() => onToggle(item.id)}
      className={`relative w-full text-left rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1 group shadow-sm hover:shadow-lg ${
        selected
          ? 'ring-2 ring-orange-500 shadow-orange-200 shadow-lg'
          : 'border border-gray-100'
      } bg-white`}
    >
      <div className="relative h-40 overflow-hidden">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div
          className={`absolute inset-0 transition-all duration-300 ${
            selected
              ? 'bg-orange-500/20'
              : 'bg-gradient-to-t from-black/30 to-transparent'
          }`}
        />
        <div className="absolute top-2.5 left-2.5">
          <span
            className={`text-xs font-bold px-2 py-0.5 rounded-full border ${
              item.isVeg
                ? 'bg-green-50 text-green-700 border-green-300'
                : 'bg-red-50 text-red-700 border-red-300'
            }`}
          >
            {item.isVeg ? 'VEG' : 'NON-VEG'}
          </span>
        </div>
        {selected && (
          <div className="absolute top-2.5 right-2.5 bg-orange-500 text-white rounded-full p-1 shadow-lg">
            <Check size={14} strokeWidth={3} />
          </div>
        )}
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="font-bold text-gray-900 text-base leading-tight">{item.name}</h3>
            <p className="text-gray-500 text-xs mt-1 leading-relaxed">{item.description}</p>
          </div>
        </div>
        <div className="mt-3">
          <span
            className={`text-xs font-semibold px-2.5 py-1 rounded-full transition-colors ${
              selected
                ? 'bg-orange-500 text-white'
                : 'bg-gray-100 text-gray-600 group-hover:bg-orange-100 group-hover:text-orange-600'
            }`}
          >
            {selected ? 'Selected' : 'Tap to Select'}
          </span>
        </div>
      </div>
    </button>
  );
}
