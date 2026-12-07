import React from 'react';
import { Category, Product } from '../types';
import { ArrowRight, Leaf } from 'lucide-react';

interface ExploreViewProps {
  categories: Category[];
  onSelectCategory: (categoryId: string) => void;
}

export const ExploreView: React.FC<ExploreViewProps> = ({
  categories,
  onSelectCategory,
}) => {
  return (
    <div className="p-4 space-y-4">
      <div>
        <h2 className="text-lg font-bold text-gray-900">Explore Fresh Categories</h2>
        <p className="text-xs text-gray-500">
          Directly sourced organic produce, dairy, bakery, and fresh beverages.
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {categories.map((cat) => (
          <div
            key={cat.id}
            onClick={() => onSelectCategory(cat.id)}
            className="group relative bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-xs hover:shadow-md transition-all cursor-pointer flex flex-col justify-between"
          >
            <div className="h-28 bg-gray-50 overflow-hidden relative">
              <img
                src={cat.image}
                alt={cat.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
              <span className="absolute bottom-2 left-2 text-[10px] bg-white/90 backdrop-blur-md px-2 py-0.5 rounded-full font-bold text-gray-800">
                {cat.itemCount} Items
              </span>
            </div>

            <div className="p-3 flex items-center justify-between">
              <div>
                <h3 className="text-xs font-bold text-gray-900 group-hover:text-[#006e2f] transition-colors">
                  {cat.name}
                </h3>
              </div>
              <div className="w-6 h-6 rounded-full bg-green-50 text-[#006e2f] flex items-center justify-center group-hover:bg-[#006e2f] group-hover:text-white transition-colors">
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
