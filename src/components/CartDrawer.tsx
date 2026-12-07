import React, { useState } from 'react';
import {
  ShoppingBasket,
  X,
  Plus,
  Minus,
  Trash2,
  Clock,
  Tag,
  ArrowRight,
  Check,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { CartItem, Order, UserAddress } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (productId: string, delta: number) => void;
  onClearCart: () => void;
  currentAddress: UserAddress;
  onPlaceOrder: (order: Order) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onClearCart,
  currentAddress,
  onPlaceOrder,
}) => {
  const [deliveryOption, setDeliveryOption] = useState<'express' | 'standard' | 'scheduled'>('express');
  const [tipAmount, setTipAmount] = useState<number>(3);
  const [promoCode, setPromoCode] = useState('');
  const [discountPercent, setDiscountPercent] = useState<number>(0);
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoError, setPromoError] = useState('');

  if (!isOpen) return null;

  const subtotal = cartItems.reduce(
    (acc, item) => acc + item.product.price * item.quantity,
    0
  );
  const deliveryFee = deliveryOption === 'express' ? 2.99 : subtotal > 35 ? 0 : 1.99;
  const discountAmount = (subtotal * discountPercent) / 100;
  const tax = (subtotal - discountAmount) * 0.0825;
  const grandTotal = subtotal - discountAmount + deliveryFee + tax + tipAmount;

  const handleApplyPromo = () => {
    if (promoCode.trim().toUpperCase() === 'FRESH20') {
      setDiscountPercent(20);
      setPromoApplied(true);
      setPromoError('');
    } else {
      setPromoError('Invalid code. Try "FRESH20" for 20% off!');
    }
  };

  const handleCheckoutSubmit = () => {
    const newOrder: Order = {
      id: `ORD-${Math.floor(100000 + Math.random() * 900000)}`,
      items: [...cartItems],
      subtotal,
      deliveryFee,
      tax,
      discount: discountAmount,
      tip: tipAmount,
      total: grandTotal,
      status: 'confirmed',
      createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      estimatedTime: deliveryOption === 'express' ? '20-30 mins' : '45-60 mins',
      address: currentAddress.street,
      driverName: 'Marco Vance (Fresh Express Driver)',
      driverPhone: '+1 (555) 019-2834',
    };

    onPlaceOrder(newOrder);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-xs animate-fade-in">
      <div className="bg-white w-full max-w-md h-full shadow-2xl flex flex-col justify-between animate-slide-left">
        {/* Header */}
        <div className="p-4 border-b border-gray-100 flex items-center justify-between bg-[#f7f9fb]">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-[#006e2f] text-white flex items-center justify-center">
              <ShoppingBasket className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-gray-900">Your Fresh Cart</h2>
              <p className="text-[10px] text-gray-500 font-medium">
                {cartItems.length} items • Delivering to {currentAddress.label}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-gray-200 text-gray-500 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body Content */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {cartItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-3">
              <div className="w-20 h-20 rounded-full bg-green-50 text-[#006e2f] flex items-center justify-center">
                <ShoppingBasket className="w-10 h-10" />
              </div>
              <h3 className="text-base font-bold text-gray-900">
                Your cart is empty
              </h3>
              <p className="text-xs text-gray-500 max-w-xs">
                Explore our farm-fresh fruits, vegetables, and artisan pantry staples.
              </p>
              <button
                onClick={onClose}
                className="px-5 py-2.5 bg-[#006e2f] text-white rounded-xl text-xs font-bold shadow-sm hover:bg-[#005321] cursor-pointer"
              >
                Start Shopping
              </button>
            </div>
          ) : (
            <>
              {/* Item List */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                    Basket Items
                  </span>
                  <button
                    onClick={onClearCart}
                    className="text-[11px] text-rose-600 hover:text-rose-800 flex items-center gap-1 font-semibold cursor-pointer"
                  >
                    <Trash2 className="w-3 h-3" /> Clear All
                  </button>
                </div>

                {cartItems.map((item) => (
                  <div
                    key={item.product.id}
                    className="flex items-center justify-between gap-3 p-2.5 bg-gray-50 rounded-2xl border border-gray-100"
                  >
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      referrerPolicy="no-referrer"
                      className="w-14 h-14 object-cover rounded-xl shrink-0"
                    />

                    <div className="flex-1 min-w-0">
                      <h4 className="text-xs font-bold text-gray-900 truncate">
                        {item.product.name}
                      </h4>
                      <p className="text-[10px] text-gray-400">
                        ${item.product.price.toFixed(2)} / {item.product.unit}
                      </p>
                      <p className="text-xs font-extrabold text-[#006e2f] mt-0.5">
                        ${(item.product.price * item.quantity).toFixed(2)}
                      </p>
                    </div>

                    {/* Quantity Pill */}
                    <div className="flex items-center bg-[#006e2f] text-white rounded-xl px-1 py-0.5 shadow-xs">
                      <button
                        onClick={() => onUpdateQuantity(item.product.id, -1)}
                        className="w-6 h-6 flex items-center justify-center hover:bg-white/20 rounded-lg cursor-pointer"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-6 text-center text-xs font-bold">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => onUpdateQuantity(item.product.id, 1)}
                        className="w-6 h-6 flex items-center justify-center hover:bg-white/20 rounded-lg cursor-pointer"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Delivery Speed Options */}
              <div className="pt-3 border-t border-gray-100 space-y-2">
                <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block">
                  Delivery Speed
                </span>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => setDeliveryOption('express')}
                    className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                      deliveryOption === 'express'
                        ? 'border-[#006e2f] bg-green-50/50 text-[#006e2f] font-bold shadow-xs'
                        : 'border-gray-200 text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" /> Express 30m
                      </span>
                      {deliveryOption === 'express' && (
                        <Check className="w-3.5 h-3.5 text-[#006e2f]" />
                      )}
                    </div>
                    <span className="text-[10px] text-gray-500 font-normal block mt-0.5">
                      $2.99 • Fast Priority
                    </span>
                  </button>

                  <button
                    onClick={() => setDeliveryOption('standard')}
                    className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                      deliveryOption === 'standard'
                        ? 'border-[#006e2f] bg-green-50/50 text-[#006e2f] font-bold shadow-xs'
                        : 'border-gray-200 text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" /> Standard 1h
                      </span>
                      {deliveryOption === 'standard' && (
                        <Check className="w-3.5 h-3.5 text-[#006e2f]" />
                      )}
                    </div>
                    <span className="text-[10px] text-gray-500 font-normal block mt-0.5">
                      {subtotal > 35 ? 'FREE' : '$1.99'} • Eco Delivery
                    </span>
                  </button>
                </div>
              </div>

              {/* Promo Code Input */}
              <div className="pt-2 border-t border-gray-100 space-y-1.5">
                <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block">
                  Promo Code
                </span>
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value)}
                      placeholder="Enter promo code (e.g. FRESH20)"
                      className="w-full pl-9 pr-3 py-2 bg-gray-50 border border-gray-200 rounded-xl text-xs uppercase font-semibold text-gray-900 placeholder-gray-400 focus:outline-hidden focus:border-[#006e2f]"
                    />
                  </div>
                  <button
                    onClick={handleApplyPromo}
                    className="px-3.5 py-2 bg-gray-900 hover:bg-black text-white rounded-xl text-xs font-bold cursor-pointer transition-colors"
                  >
                    Apply
                  </button>
                </div>
                {promoApplied && (
                  <p className="text-[11px] text-[#006e2f] font-bold flex items-center gap-1">
                    <Sparkles className="w-3 h-3" /> FRESH20 Applied! You saved 20%
                  </p>
                )}
                {promoError && (
                  <p className="text-[11px] text-rose-600 font-medium">
                    {promoError}
                  </p>
                )}
              </div>

              {/* Courier Tip */}
              <div className="pt-2 border-t border-gray-100 space-y-1.5">
                <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block">
                  Driver Tip
                </span>
                <div className="flex gap-2">
                  {[2, 3, 5, 7].map((tip) => (
                    <button
                      key={tip}
                      onClick={() => setTipAmount(tip)}
                      className={`flex-1 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                        tipAmount === tip
                          ? 'bg-[#006e2f] text-white shadow-xs'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      ${tip}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Breakdown */}
              <div className="pt-3 border-t border-gray-100 space-y-1 text-xs">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span className="font-semibold">${subtotal.toFixed(2)}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-[#006e2f] font-bold">
                    <span>Discount (20% OFF)</span>
                    <span>-${discountAmount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between text-gray-600">
                  <span>Delivery Fee</span>
                  <span className="font-semibold">
                    {deliveryFee === 0 ? 'FREE' : `$${deliveryFee.toFixed(2)}`}
                  </span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Tax & Fees</span>
                  <span className="font-semibold">${tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Driver Tip</span>
                  <span className="font-semibold">${tipAmount.toFixed(2)}</span>
                </div>

                <div className="pt-2 mt-2 border-t border-gray-200 flex justify-between items-baseline text-sm font-extrabold text-gray-900">
                  <span>Total</span>
                  <span className="text-lg text-[#006e2f]">
                    ${grandTotal.toFixed(2)}
                  </span>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Footer Checkout CTA */}
        {cartItems.length > 0 && (
          <div className="p-4 bg-white border-t border-gray-100 space-y-2">
            <button
              onClick={handleCheckoutSubmit}
              className="w-full py-3.5 bg-[#006e2f] hover:bg-[#005321] text-white rounded-xl font-bold text-sm transition-all shadow-lg flex items-center justify-center gap-2 cursor-pointer active:scale-98"
            >
              <span>Place Order • ${grandTotal.toFixed(2)}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <p className="text-[10px] text-center text-gray-400 flex items-center justify-center gap-1">
              <ShieldCheck className="w-3 h-3 text-[#006e2f]" /> 100% Organic Freshness Guaranteed
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
