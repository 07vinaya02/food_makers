import { useState } from 'react';
import FoodCard, { FoodItem } from './FoodCard';
import { ShoppingBag } from 'lucide-react';

const allFoodItems: FoodItem[] = [
  {
    id: 'biriyani',
    name: 'Malabar Biriyani',
    category: 'Main Course',
    image: 'https://images.pexels.com/photos/1624487/pexels-photo-1624487.jpeg?auto=compress&cs=tinysrgb&w=600',
    description: 'Fragrant Kerala-style biriyani with tender meat and aromatic spices.',
    isVeg: false,
  },
  {
    id: 'sadya',
    name: 'Kerala Sadya',
    category: 'Traditional',
    image: 'https://images.pexels.com/photos/5560763/pexels-photo-5560763.jpeg?auto=compress&cs=tinysrgb&w=600',
    description: 'Traditional banana-leaf feast with 20+ authentic Kerala side dishes.',
    isVeg: true,
  },
  {
    id: 'fried-rice',
    name: 'Veg Fried Rice',
    category: 'Main Course',
    image: 'https://images.pexels.com/photos/1893556/pexels-photo-1893556.jpeg?auto=compress&cs=tinysrgb&w=600',
    description: 'Wok-tossed fried rice with fresh vegetables and aromatic sauces.',
    isVeg: true,
  },
  {
    id: 'chicken-fry',
    name: 'Kerala Chicken Fry',
    category: 'Starter',
    image: 'https://images.pexels.com/photos/2338407/pexels-photo-2338407.jpeg?auto=compress&cs=tinysrgb&w=600',
    description: 'Crispy, spiced chicken fried to perfection in Kerala masala.',
    isVeg: false,
  },
  {
    id: 'chilli-chicken',
    name: 'Chilli Chicken',
    category: 'Starter',
    image: 'https://images.pexels.com/photos/5410400/pexels-photo-5410400.jpeg?auto=compress&cs=tinysrgb&w=600',
    description: 'Indo-Chinese style chilli chicken with capsicum and spicy sauce.',
    isVeg: false,
  },
  {
    id: 'ice-cream',
    name: 'Ice Cream',
    category: 'Dessert',
    image: 'https://images.pexels.com/photos/1352281/pexels-photo-1352281.jpeg?auto=compress&cs=tinysrgb&w=600',
    description: 'Creamy scoops in various flavors — a perfect event dessert.',
    isVeg: true,
  },
  {
    id: 'fish-curry',
    name: 'Kerala Fish Curry',
    category: 'Main Course',
    image: 'https://images.pexels.com/photos/5410397/pexels-photo-5410397.jpeg?auto=compress&cs=tinysrgb&w=600',
    description: 'Tangy, coconut-based fish curry cooked in traditional earthen pots.',
    isVeg: false,
  },
  {
    id: 'naan',
    name: 'Butter Naan & Curry',
    category: 'Main Course',
    image: 'https://images.pexels.com/photos/1117194/pexels-photo-1117194.jpeg?auto=compress&cs=tinysrgb&w=600',
    description: 'Soft, buttery naan served with rich, slow-cooked north Indian curry.',
    isVeg: true,
  },
  {
    id: 'payasam',
    name: 'Payasam',
    category: 'Dessert',
    image: 'https://images.pexels.com/photos/5560764/pexels-photo-5560764.jpeg?auto=compress&cs=tinysrgb&w=600',
    description: 'Classic Kerala payasam with vermicelli or rice in sweet coconut milk.',
    isVeg: true,
  },
];

const categories = ['All', ...Array.from(new Set(allFoodItems.map((i) => i.category)))];

interface FoodMenuProps {
  selectedItems: string[];
  onToggle: (id: string) => void;
}

export default function FoodMenu({ selectedItems, onToggle }: FoodMenuProps) {
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered =
    activeCategory === 'All'
      ? allFoodItems
      : allFoodItems.filter((i) => i.category === activeCategory);

  return (
    <section id="menu" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-block bg-orange-100 text-orange-600 text-xs font-bold tracking-widest uppercase px-3 py-1.5 rounded-full mb-4">
            Our Menu
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">
            Choose Your <span className="text-orange-500">Food Items</span>
          </h2>
          <p className="text-gray-600 max-w-lg mx-auto">
            Select the dishes you'd like at your event. Your selections will be
            automatically added to your booking form.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                activeCategory === cat
                  ? 'bg-orange-500 text-white shadow-md shadow-orange-200'
                  : 'bg-gray-100 text-gray-600 hover:bg-orange-100 hover:text-orange-600'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {filtered.map((item) => (
            <FoodCard
              key={item.id}
              item={item}
              selected={selectedItems.includes(item.id)}
              onToggle={onToggle}
            />
          ))}
        </div>

        {selectedItems.length > 0 && (
          <div className="mt-8 bg-orange-50 border border-orange-200 rounded-2xl p-5 flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2 text-orange-700 font-semibold text-sm">
              <ShoppingBag size={18} />
              <span>Selected ({selectedItems.length}):</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {selectedItems.map((id) => {
                const item = allFoodItems.find((i) => i.id === id);
                return item ? (
                  <span
                    key={id}
                    className="bg-orange-500 text-white text-xs font-semibold px-3 py-1 rounded-full"
                  >
                    {item.name}
                  </span>
                ) : null;
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export { allFoodItems };
