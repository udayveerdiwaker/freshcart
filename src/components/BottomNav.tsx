import React from 'react';
import {
  Home,
  Grid,
  Flame,
  ShoppingBag,
  User,
  Store,
} from 'lucide-react';
import { NavTab } from '../types';

interface BottomNavProps {
  activeTab: NavTab;
  onTabChange: (tab: NavTab) => void;
  cartCount: number;
  onOpenCart: () => void;
  activeOrdersCount: number;
  isAdminMode?: boolean;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  activeTab,
  onTabChange,
  cartCount,
  onOpenCart,
  activeOrdersCount,
  isAdminMode = false,
}) => {
  const allTabs = [
    { id: 'home' as NavTab, label: 'Home', icon: Home },
    { id: 'explore' as NavTab, label: 'Explore', icon: Grid },
    { id: 'deals' as NavTab, label: 'Deals', icon: Flame, badge: '20%' },
    { id: 'orders' as NavTab, label: 'Orders', icon: ShoppingBag, badgeCount: activeOrdersCount },
    { id: 'admin' as NavTab, label: 'Admin', icon: Store, isSpecial: true, isAdminOnly: true },
    { id: 'profile' as NavTab, label: 'Profile', icon: User },
  ];

  // Only show Admin tab to admin users
  const tabs = allTabs.filter((tab) => !tab.isAdminOnly || isAdminMode);

  return (
    <nav className="bg-white border-t border-gray-100 sticky bottom-0 z-30 shadow-lg px-1 py-1.5 flex items-center justify-around">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.id;

        return (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`relative flex flex-col items-center justify-center py-1 px-2.5 rounded-2xl transition-all cursor-pointer ${
              isActive
                ? tab.isSpecial
                  ? 'text-amber-600 font-extrabold'
                  : 'text-[#006e2f] font-extrabold'
                : 'text-gray-400 hover:text-gray-600 font-medium'
            }`}
          >
            <div className="relative">
              <Icon className={`w-5 h-5 ${isActive ? 'scale-110' : ''}`} />
              {tab.badge && (
                <span className="absolute -top-1 -right-2 bg-amber-400 text-amber-950 text-[9px] font-extrabold px-1 rounded-full">
                  {tab.badge}
                </span>
              )}
              {tab.badgeCount !== undefined && tab.badgeCount > 0 && (
                <span className="absolute -top-1 -right-2 bg-[#006e2f] text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {tab.badgeCount}
                </span>
              )}
              {tab.isSpecial && !isActive && (
                <span className="absolute -top-1 -right-1.5 bg-emerald-700 text-white text-[8px] font-black px-1 rounded-full uppercase">
                  Admin
                </span>
              )}
            </div>
            <span className="text-[10px] mt-0.5 tracking-tight">{tab.label}</span>
          </button>
        );
      })}
    </nav>
  );
};
