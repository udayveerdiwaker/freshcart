import React, { useState, useEffect } from 'react';
import {
  CheckCircle2,
  Clock,
  Phone,
  MessageSquare,
  MapPin,
  ShoppingBag,
  X,
  Sparkles,
  Truck,
  PackageCheck,
} from 'lucide-react';
import { Order } from '../types';

interface OrderTrackingModalProps {
  order: Order | null;
  onClose: () => void;
}

export const OrderTrackingModal: React.FC<OrderTrackingModalProps> = ({
  order,
  onClose,
}) => {
  const [step, setStep] = useState<number>(2); // 1: confirmed, 2: picking, 3: on the way

  useEffect(() => {
    if (!order) return;
    const interval = setInterval(() => {
      setStep((prev) => (prev < 3 ? prev + 1 : prev));
    }, 5000);
    return () => clearInterval(interval);
  }, [order]);

  if (!order) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-xs p-0 sm:p-4 animate-fade-in">
      <div className="bg-white w-full max-w-lg rounded-t-3xl sm:rounded-3xl overflow-hidden shadow-2xl max-h-[90vh] flex flex-col animate-slide-up">
        {/* Header Banner */}
        <div className="bg-[#006e2f] text-white p-5 relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/20 text-white flex items-center justify-center hover:bg-white/30 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="flex items-center gap-2 mb-1">
            <span className="bg-emerald-400/20 text-emerald-200 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
              {order.id}
            </span>
            <span className="text-xs text-emerald-100">{order.createdAt}</span>
          </div>

          <h2 className="text-xl font-extrabold flex items-center gap-2">
            <Truck className="w-6 h-6 text-emerald-300 animate-bounce" />
            Order is On Its Way!
          </h2>
          <p className="text-xs text-emerald-100 mt-1">
            Estimated arrival in <strong>{order.estimatedTime}</strong>
          </p>
        </div>

        {/* Status Stepper */}
        <div className="p-5 bg-[#f7f9fb] border-b border-gray-100">
          <div className="relative flex items-center justify-between">
            <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-1 bg-gray-200 z-0" />
            <div
              className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-[#006e2f] transition-all duration-700 z-0"
              style={{
                width: step === 1 ? '0%' : step === 2 ? '50%' : '100%',
              }}
            />

            {/* Step 1 */}
            <div className="relative z-10 flex flex-col items-center">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs ${
                  step >= 1
                    ? 'bg-[#006e2f] text-white ring-4 ring-green-100'
                    : 'bg-gray-200 text-gray-500'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
              </div>
              <span className="text-[10px] font-bold text-gray-700 mt-1">Confirmed</span>
            </div>

            {/* Step 2 */}
            <div className="relative z-10 flex flex-col items-center">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs ${
                  step >= 2
                    ? 'bg-[#006e2f] text-white ring-4 ring-green-100'
                    : 'bg-gray-200 text-gray-500'
                }`}
              >
                <PackageCheck className="w-4 h-4" />
              </div>
              <span className="text-[10px] font-bold text-gray-700 mt-1">Farm Harvest</span>
            </div>

            {/* Step 3 */}
            <div className="relative z-10 flex flex-col items-center">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs ${
                  step >= 3
                    ? 'bg-[#006e2f] text-white ring-4 ring-green-100'
                    : 'bg-gray-200 text-gray-500'
                }`}
              >
                <Truck className="w-4 h-4" />
              </div>
              <span className="text-[10px] font-bold text-gray-700 mt-1">On the Way</span>
            </div>
          </div>
        </div>

        {/* Courier Driver Card */}
        <div className="p-5 overflow-y-auto space-y-4">
          <div className="p-3.5 bg-gray-50 rounded-2xl border border-gray-100 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full bg-emerald-100 text-[#006e2f] font-bold flex items-center justify-center text-sm shadow-xs">
                MV
              </div>
              <div>
                <h4 className="text-xs font-bold text-gray-900">{order.driverName}</h4>
                <p className="text-[10px] text-gray-500 flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-amber-500" /> FreshCart Express Courier
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                onClick={() => alert(`Calling courier: ${order.driverPhone}`)}
                className="w-9 h-9 rounded-full bg-[#006e2f] text-white flex items-center justify-center hover:bg-[#005321] transition-colors cursor-pointer"
                title="Call driver"
              >
                <Phone className="w-4 h-4" />
              </button>
              <button
                onClick={() => alert('Opening in-app courier chat')}
                className="w-9 h-9 rounded-full bg-gray-200 text-gray-700 flex items-center justify-center hover:bg-gray-300 transition-colors cursor-pointer"
                title="Message driver"
              >
                <MessageSquare className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Delivery Location */}
          <div className="flex items-start gap-2.5 p-3 bg-green-50/50 rounded-xl border border-green-100 text-xs">
            <MapPin className="w-4 h-4 text-[#006e2f] shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-gray-900 block">Delivery Address</span>
              <span className="text-gray-600">{order.address}</span>
            </div>
          </div>

          {/* Order Summary Items */}
          <div>
            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">
              Ordered Fresh Produce
            </h4>
            <div className="space-y-2 max-h-40 overflow-y-auto">
              {order.items.map((item) => (
                <div
                  key={item.product.id}
                  className="flex items-center justify-between text-xs p-2 bg-gray-50 rounded-xl"
                >
                  <div className="flex items-center gap-2">
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      referrerPolicy="no-referrer"
                      className="w-8 h-8 rounded-lg object-cover"
                    />
                    <span className="font-semibold text-gray-800">
                      {item.quantity}x {item.product.name}
                    </span>
                  </div>
                  <span className="font-bold text-gray-900">
                    ${(item.product.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Total Paid */}
          <div className="p-3 bg-gray-900 text-white rounded-xl flex items-center justify-between text-xs font-bold">
            <span>Total Paid</span>
            <span className="text-sm text-emerald-400">${order.total.toFixed(2)}</span>
          </div>
        </div>

        {/* Footer Close */}
        <div className="p-4 bg-white border-t border-gray-100">
          <button
            onClick={onClose}
            className="w-full py-3 bg-[#006e2f] hover:bg-[#005321] text-white rounded-xl font-bold text-xs transition-all cursor-pointer"
          >
            Back to FreshCart Home
          </button>
        </div>
      </div>
    </div>
  );
};
