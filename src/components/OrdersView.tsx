import React from 'react';
import { Order, CartItem } from '../types';
import { ShoppingBag, Truck, CheckCircle2, ChevronRight, Clock, ArrowRight } from 'lucide-react';

interface OrdersViewProps {
  orders: Order[];
  onOpenOrderTracking: (order: Order) => void;
  onReorder: (items: CartItem[]) => void;
}

export const OrdersView: React.FC<OrdersViewProps> = ({
  orders,
  onOpenOrderTracking,
  onReorder,
}) => {
  return (
    <div className="p-4 space-y-4">
      <div>
        <h2 className="text-lg font-bold text-gray-900">Your Fresh Orders</h2>
        <p className="text-xs text-gray-500">Track live deliveries and re-order previous baskets.</p>
      </div>

      {orders.length === 0 ? (
        <div className="bg-white rounded-2xl p-8 text-center border border-gray-100 space-y-3">
          <div className="w-16 h-16 rounded-full bg-green-50 text-[#006e2f] flex items-center justify-center mx-auto">
            <ShoppingBag className="w-8 h-8" />
          </div>
          <h3 className="text-sm font-bold text-gray-900">No orders placed yet</h3>
          <p className="text-xs text-gray-500">
            When you order fresh organic groceries, your live tracking status will appear here!
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {orders.map((order) => (
            <div
              key={order.id}
              className="bg-white rounded-2xl border border-gray-100 shadow-xs p-4 space-y-3"
            >
              <div className="flex items-center justify-between border-b border-gray-100 pb-2.5">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-gray-900">
                      {order.id}
                    </span>
                    <span className="bg-green-100 text-[#006e2f] text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                      <Truck className="w-3 h-3" /> Live Delivery
                    </span>
                  </div>
                  <span className="text-[10px] text-gray-400 block mt-0.5">
                    Ordered at {order.createdAt} • {order.items.length} items
                  </span>
                </div>

                <span className="text-sm font-extrabold text-[#006e2f]">
                  ${order.total.toFixed(2)}
                </span>
              </div>

              {/* Items summary */}
              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
                {order.items.map((item) => (
                  <div key={item.product.id} className="relative shrink-0">
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      referrerPolicy="no-referrer"
                      className="w-12 h-12 rounded-xl object-cover border border-gray-100"
                    />
                    <span className="absolute -top-1 -right-1 bg-[#006e2f] text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                      {item.quantity}
                    </span>
                  </div>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="pt-2 border-t border-gray-100 flex items-center justify-between gap-2">
                <button
                  onClick={() => onOpenOrderTracking(order)}
                  className="flex-1 py-2 bg-[#006e2f] text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1 hover:bg-[#005321] transition-colors cursor-pointer"
                >
                  <Truck className="w-3.5 h-3.5" />
                  <span>Track Courier Live</span>
                </button>

                <button
                  onClick={() => onReorder(order.items)}
                  className="px-3 py-2 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-xl text-xs font-bold transition-colors cursor-pointer"
                >
                  Reorder Basket
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
