import React from 'react';
import { Flame, Leaf, Home, Sparkles, ShieldCheck } from 'lucide-react';

interface CategoryChipsProps {
  activeFilter: string;
  onSelectFilter: (filterId: string) => void;
}

export const CategoryChips: React.FC<CategoryChipsProps> = ({
  activeFilter,
  onSelectFilter,
}) => {
  const filters = [
    { id: 'all', label: 'All Items', icon: Sparkles },
    { id: 'deals', label: 'Top Deals', icon: Flame, badge: 'Hot' },
    { id: 'organic', label: 'Organic', icon: Leaf },
    { id: 'local', label: 'Local Farm', icon: Home },
    { id: 'gluten-free', label: 'Gluten-Free', icon: ShieldCheck },
    { id: 'vegan', label: '100% Vegan' },
  ];

  return (
    <div className="px-4 py-2 overflow-x-auto no-scrollbar flex items-center gap-2 border-b border-gray-100 bg-white">
      {filters.map((filter) => {
        const Icon = filter.icon;
        const isActive = activeFilter === filter.id;

        return (
          <button
            key={filter.id}
            onClick={() => onSelectFilter(filter.id)}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all duration-200 flex items-center gap-1.5 shrink-0 cursor-pointer ${
              isActive
                ? 'bg-[#006e2f] text-white shadow-xs scale-102 ring-2 ring-emerald-600/20'
                : 'bg-[#f2f4f6] text-gray-700 hover:bg-gray-200 hover:text-gray-900 border border-transparent'
            }`}
          >
            {Icon && (
              <Icon
                className={`w-3.5 h-3.5 ${
                  isActive ? 'text-white' : 'text-[#006e2f]'
                }`}
              />
            )}
            <span>{filter.label}</span>
            {filter.badge && (
              <span
                className={`text-[9px] px-1.5 py-0.2 rounded-full font-bold uppercase ${
                  isActive
                    ? 'bg-amber-300 text-amber-950'
                    : 'bg-amber-100 text-amber-800'
                }`}
              >
                {filter.badge}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
};
