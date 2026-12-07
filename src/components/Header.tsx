import React from 'react';
import {
  MapPin,
  Search,
  SlidersHorizontal,
  Smartphone,
  Maximize2,
  Minimize2,
  X,
  Sparkles,
} from 'lucide-react';
import { UserAddress } from '../types';

interface HeaderProps {
  currentAddress: UserAddress;
  onSelectAddressClick: () => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onOpenFilter: () => void;
  onOpenAndroidGuide: () => void;
  isFramedView: boolean;
  onToggleFramedView: () => void;
  onReplaySplash: () => void;
  isAdminMode: boolean;
  onToggleAdminMode: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentAddress,
  onSelectAddressClick,
  searchQuery,
  onSearchChange,
  onOpenFilter,
  onOpenAndroidGuide,
  isFramedView,
  onToggleFramedView,
  onReplaySplash,
  isAdminMode,
  onToggleAdminMode,
}) => {
  return (
    <header className="bg-white border-b border-gray-100 sticky top-0 z-30 shadow-xs">
      {/* Top Banner Row: Address & Device Tools */}
      <div className="px-4 py-2.5 flex items-center justify-between gap-2 bg-[#f7f9fb] border-b border-gray-100/80">
        {/* Address Picker */}
        <button
          onClick={onSelectAddressClick}
          className="flex items-center gap-1.5 text-left group max-w-[55%] sm:max-w-xs cursor-pointer"
        >
          <div className="w-7 h-7 rounded-full bg-green-100 text-[#006e2f] flex items-center justify-center shrink-0">
            <MapPin className="w-4 h-4" />
          </div>
          <div className="overflow-hidden">
            <div className="flex items-center gap-1">
              <span className="text-[11px] font-semibold text-gray-500 uppercase tracking-wider">
                Deliver to
              </span>
              <span className="text-[10px] bg-green-100 text-green-800 px-1.5 py-0.2 rounded-full font-bold">
                {currentAddress.label}
              </span>
            </div>
            <p className="text-xs font-bold text-gray-900 truncate group-hover:text-[#006e2f] transition-colors">
              {currentAddress.street}
            </p>
          </div>
        </button>

        {/* Action Controls: Android Guide & Frame Switcher */}
        <div className="flex items-center gap-1.5 shrink-0">
          {isAdminMode && (
            <button
              onClick={onToggleAdminMode}
              className="flex items-center gap-1 px-2 py-0.5 bg-amber-400 text-amber-950 rounded-full text-[10px] font-black shadow-xs hover:bg-amber-300 transition-all cursor-pointer border border-amber-500/30"
              title="Admin Mode Active. Click to switch to normal customer view."
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-700 animate-ping" />
              <span>Admin Active</span>
            </button>
          )}

          <button
            onClick={onOpenAndroidGuide}
            className="flex items-center gap-1 px-2.5 py-1 bg-[#006e2f] text-white rounded-full text-xs font-semibold shadow-xs hover:bg-[#005321] transition-all cursor-pointer active:scale-95"
            title="How to run in mobile Android"
          >
            <Smartphone className="w-3.5 h-3.5 text-emerald-300 animate-pulse" />
            <span className="hidden xs:inline">Run on</span> Android
          </button>

          <button
            onClick={onToggleFramedView}
            className="p-1.5 text-gray-600 hover:text-gray-900 hover:bg-gray-200/60 rounded-full transition-colors cursor-pointer"
            title={isFramedView ? 'Expand to Fullscreen' : 'Switch to Mobile Frame View'}
          >
            {isFramedView ? (
              <Maximize2 className="w-4 h-4" />
            ) : (
              <Minimize2 className="w-4 h-4" />
            )}
          </button>

          <button
            onClick={onReplaySplash}
            className="p-1.5 text-gray-500 hover:text-[#006e2f] hover:bg-green-50 rounded-full transition-colors cursor-pointer"
            title="Replay Splash Screen"
          >
            <Sparkles className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Search Input Bar */}
      <div className="px-4 py-3">
        <div className="flex items-center gap-2">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search organic avocados, milk, sourdough..."
              className="w-full pl-10 pr-9 py-2.5 bg-[#f2f4f6] border border-transparent rounded-xl text-xs sm:text-sm text-gray-900 placeholder-gray-400 focus:bg-white focus:border-[#006e2f] focus:outline-hidden transition-all shadow-inner"
            />
            {searchQuery && (
              <button
                onClick={() => onSearchChange('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 cursor-pointer p-0.5"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <button
            onClick={onOpenFilter}
            className="p-2.5 bg-[#f2f4f6] hover:bg-gray-200 text-gray-700 rounded-xl border border-gray-200/60 transition-colors flex items-center justify-center shrink-0 cursor-pointer active:scale-95"
            title="Filter options"
          >
            <SlidersHorizontal className="w-4 h-4 text-[#006e2f]" />
          </button>
        </div>
      </div>
    </header>
  );
};
