import React from 'react';
import { Plus, Minus, Star, Leaf, Flame } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  quantity: number;
  onAddToCart: (product: Product) => void;
  onUpdateQuantity: (productId: string, delta: number) => void;
  onOpenDetail: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  quantity,
  onAddToCart,
  onUpdateQuantity,
  onOpenDetail,
}) => {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-xs hover:shadow-md transition-all duration-200 flex flex-col justify-between overflow-hidden group">
      {/* Product Image & Badges */}
      <div
        onClick={() => onOpenDetail(product)}
        className="relative bg-gray-50 aspect-4/3 overflow-hidden cursor-pointer"
      >
        <img
          src={product.image}
          alt={product.name}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />

        {/* Top Badges */}
        <div className="absolute top-2 left-2 flex flex-col gap-1 items-start">
          {product.isOrganic && (
            <span className="inline-flex items-center gap-0.5 bg-[#006e2f] text-white text-[10px] font-bold px-2 py-0.5 rounded-md shadow-xs">
              <Leaf className="w-2.5 h-2.5 text-emerald-300" />
              Organic
            </span>
          )}
          {product.badge && (
            <span className="bg-amber-400 text-amber-950 text-[10px] font-extrabold px-1.5 py-0.5 rounded-md shadow-xs">
              {product.badge}
            </span>
          )}
        </div>

        {/* Rating pill top right */}
        <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-md px-1.5 py-0.5 rounded-md text-[10px] font-bold text-gray-800 shadow-xs flex items-center gap-0.5">
          <Star className="w-2.5 h-2.5 fill-amber-400 text-amber-400" />
          <span>{product.rating}</span>
        </div>
      </div>

      {/* Card Info Content */}
      <div className="p-3 flex-1 flex flex-col justify-between">
        <div>
          <span className="text-[10px] font-medium text-gray-400 uppercase tracking-wider block">
            {product.category}
          </span>
          <h3
            onClick={() => onOpenDetail(product)}
            className="text-xs sm:text-sm font-bold text-gray-900 line-clamp-2 mt-0.5 leading-snug cursor-pointer hover:text-[#006e2f] transition-colors"
          >
            {product.name}
          </h3>
          <p className="text-[11px] text-gray-500 mt-0.5 font-medium">
            {product.unit}
          </p>
        </div>

        {/* Price & Quantity Selector Footer */}
        <div className="mt-3 pt-2 border-t border-gray-50 flex items-center justify-between gap-1">
          <div>
            <div className="flex items-baseline gap-1">
              <span className="text-sm sm:text-base font-extrabold text-[#006e2f]">
                ${product.price.toFixed(2)}
              </span>
              {product.originalPrice && (
                <span className="text-[10px] text-gray-400 line-through">
                  ${product.originalPrice.toFixed(2)}
                </span>
              )}
            </div>
          </div>

          {/* Tactile Quantity Selector */}
          <div>
            {quantity === 0 ? (
              <button
                onClick={() => onAddToCart(product)}
                className="px-3 py-1.5 bg-[#006e2f] hover:bg-[#005321] text-white rounded-xl text-xs font-bold transition-all shadow-xs flex items-center gap-1 cursor-pointer active:scale-95"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add</span>
              </button>
            ) : (
              <div className="flex items-center bg-[#006e2f] text-white rounded-xl px-1 py-0.5 shadow-xs">
                <button
                  onClick={() => onUpdateQuantity(product.id, -1)}
                  className="w-6 h-6 flex items-center justify-center hover:bg-white/20 rounded-lg transition-colors cursor-pointer"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-6 text-center text-xs font-bold">
                  {quantity}
                </span>
                <button
                  onClick={() => onUpdateQuantity(product.id, 1)}
                  className="w-6 h-6 flex items-center justify-center hover:bg-white/20 rounded-lg transition-colors cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
