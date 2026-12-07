import React from 'react';
import { Product } from '../types';
import { ProductCard } from './ProductCard';
import { Flame, Clock, Sparkles } from 'lucide-react';

interface DealsViewProps {
  products: Product[];
  cartQuantities: Record<string, number>;
  onAddToCart: (product: Product) => void;
  onUpdateQuantity: (productId: string, delta: number) => void;
  onOpenDetail: (product: Product) => void;
}

export const DealsView: React.FC<DealsViewProps> = ({
  products,
  cartQuantities,
  onAddToCart,
  onUpdateQuantity,
  onOpenDetail,
}) => {
  const dealProducts = products.filter((p) => p.isDeal || p.discountPercent);

  return (
    <div className="p-4 space-y-4">
      {/* Banner */}
      <div className="bg-gradient-to-r from-amber-500 to-amber-600 text-white rounded-2xl p-4 shadow-sm flex items-center justify-between">
        <div>
          <span className="bg-amber-900/40 text-amber-100 text-[10px] font-extrabold px-2 py-0.5 rounded-full uppercase tracking-wider inline-flex items-center gap-1">
            <Flame className="w-3 h-3 fill-amber-300 text-amber-300" /> Flash Discounts
          </span>
          <h2 className="text-lg font-extrabold mt-1">Farm Produce Deals</h2>
          <p className="text-xs text-amber-100 mt-0.5">
            Up to 25% off fresh organic harvests today!
          </p>
        </div>

        <div className="bg-white/20 backdrop-blur-md rounded-xl p-2 text-center shrink-0">
          <Clock className="w-4 h-4 mx-auto mb-0.5 text-amber-200" />
          <span className="text-[10px] font-bold block text-white uppercase">Ends in</span>
          <span className="text-xs font-mono font-extrabold text-amber-200">08:42:15</span>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {dealProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            quantity={cartQuantities[product.id] || 0}
            onAddToCart={onAddToCart}
            onUpdateQuantity={onUpdateQuantity}
            onOpenDetail={onOpenDetail}
          />
        ))}
      </div>
    </div>
  );
};
