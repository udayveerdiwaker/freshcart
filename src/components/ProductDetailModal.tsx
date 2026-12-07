import React from 'react';
import { X, Star, Leaf, MapPin, Plus, Minus, ShoppingBasket, CheckCircle2 } from 'lucide-react';
import { Product } from '../types';

interface ProductDetailModalProps {
  product: Product | null;
  quantity: number;
  onClose: () => void;
  onAddToCart: (product: Product) => void;
  onUpdateQuantity: (productId: string, delta: number) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  quantity,
  onClose,
  onAddToCart,
  onUpdateQuantity,
}) => {
  if (!product) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-xs p-0 sm:p-4 animate-fade-in">
      <div className="bg-white w-full max-w-lg rounded-t-3xl sm:rounded-3xl overflow-hidden shadow-2xl max-h-[90vh] flex flex-col animate-slide-up">
        {/* Modal Image Header */}
        <div className="relative h-64 bg-gray-100 shrink-0">
          <img
            src={product.image}
            alt={product.name}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-black/70 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="absolute bottom-3 left-4 flex gap-1.5">
            {product.isOrganic && (
              <span className="bg-[#006e2f] text-white text-xs font-bold px-2.5 py-1 rounded-lg flex items-center gap-1 shadow-sm">
                <Leaf className="w-3.5 h-3.5 text-emerald-300" />
                100% Certified Organic
              </span>
            )}
            {product.isLocal && (
              <span className="bg-amber-400 text-amber-950 text-xs font-bold px-2.5 py-1 rounded-lg shadow-sm">
                🚜 Local Farm Direct
              </span>
            )}
          </div>
        </div>

        {/* Modal Content Details */}
        <div className="p-5 overflow-y-auto space-y-4">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                {product.category}
              </span>
              <div className="flex items-center gap-1 bg-amber-50 text-amber-800 text-xs font-bold px-2 py-0.5 rounded-full">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                <span>{product.rating} ({product.reviewsCount} reviews)</span>
              </div>
            </div>

            <h2 className="text-xl font-bold text-gray-900 mt-1">
              {product.name}
            </h2>
            <p className="text-sm font-semibold text-gray-500 mt-0.5">
              Unit: {product.unit}
            </p>
          </div>

          {/* Price Banner */}
          <div className="flex items-baseline gap-2 bg-[#f7f9fb] p-3 rounded-xl border border-gray-100">
            <span className="text-2xl font-extrabold text-[#006e2f]">
              ${product.price.toFixed(2)}
            </span>
            {product.originalPrice && (
              <span className="text-sm text-gray-400 line-through">
                ${product.originalPrice.toFixed(2)}
              </span>
            )}
            {product.discountPercent && (
              <span className="ml-auto bg-green-100 text-[#006e2f] text-xs font-bold px-2 py-0.5 rounded-full">
                Save {product.discountPercent}%
              </span>
            )}
          </div>

          {/* Farm Origin */}
          {product.origin && (
            <div className="flex items-center gap-2 text-xs font-medium text-gray-700 bg-emerald-50/60 p-2.5 rounded-xl border border-emerald-100">
              <MapPin className="w-4 h-4 text-[#006e2f] shrink-0" />
              <span>Sourced from <strong>{product.origin}</strong></span>
            </div>
          )}

          {/* Description */}
          <div>
            <h4 className="text-xs font-bold text-gray-900 uppercase tracking-wider mb-1">
              About This Product
            </h4>
            <p className="text-xs text-gray-600 leading-relaxed">
              {product.description}
            </p>
          </div>

          {/* Quick Nutritional / Quality Highlights */}
          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-gray-100 text-xs">
            {product.calories && (
              <div className="bg-gray-50 p-2.5 rounded-xl">
                <span className="text-gray-400 block text-[10px]">Calories</span>
                <span className="font-bold text-gray-900">{product.calories} kcal / serving</span>
              </div>
            )}
            <div className="bg-gray-50 p-2.5 rounded-xl">
              <span className="text-gray-400 block text-[10px]">Freshness Guarantee</span>
              <span className="font-bold text-[#006e2f] flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" /> Same-day Harvest
              </span>
            </div>
          </div>
        </div>

        {/* Footer Add/Modify Controls */}
        <div className="p-4 bg-white border-t border-gray-100 flex items-center justify-between gap-3">
          {quantity > 0 ? (
            <div className="flex items-center bg-[#006e2f] text-white rounded-xl px-2 py-1.5 shadow-xs w-36 justify-between">
              <button
                onClick={() => onUpdateQuantity(product.id, -1)}
                className="w-8 h-8 flex items-center justify-center hover:bg-white/20 rounded-lg transition-colors cursor-pointer"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="font-bold text-sm">{quantity} in cart</span>
              <button
                onClick={() => onUpdateQuantity(product.id, 1)}
                className="w-8 h-8 flex items-center justify-center hover:bg-white/20 rounded-lg transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div className="w-36 text-xs text-gray-500 font-medium">
              Not in cart yet
            </div>
          )}

          <button
            onClick={() => {
              if (quantity === 0) {
                onAddToCart(product);
              }
              onClose();
            }}
            className="flex-1 py-3 bg-[#006e2f] hover:bg-[#005321] text-white rounded-xl font-bold text-xs sm:text-sm transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer active:scale-98"
          >
            <ShoppingBasket className="w-4 h-4" />
            <span>{quantity > 0 ? 'Done & Close' : `Add $${product.price.toFixed(2)}`}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
