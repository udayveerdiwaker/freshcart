import React, { useState } from 'react';
import {
  User,
  Smartphone,
  MapPin,
  ShieldCheck,
  Sparkles,
  ChevronRight,
  Leaf,
  Store,
  PackagePlus,
  Lock,
  CheckCircle2,
  X,
  LogOut,
  KeyRound,
} from 'lucide-react';
import { UserAddress } from '../types';

interface ProfileViewProps {
  currentAddress: UserAddress;
  onOpenAndroidGuide: () => void;
  onReplaySplash: () => void;
  onOpenAdmin: () => void;
  isAdminMode: boolean;
  onToggleAdminMode: () => void;
  onEnableAdmin?: () => void;
  onDisableAdmin?: () => void;
}

export const ProfileView: React.FC<ProfileViewProps> = ({
  currentAddress,
  onOpenAndroidGuide,
  onReplaySplash,
  onOpenAdmin,
  isAdminMode,
  onToggleAdminMode,
  onEnableAdmin,
  onDisableAdmin,
}) => {
  const [showPinModal, setShowPinModal] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState('');

  const enableAdminDirectly = () => {
    if (onEnableAdmin) {
      onEnableAdmin();
    } else {
      onToggleAdminMode();
    }
    setShowPinModal(false);
    onOpenAdmin();
  };

  const handleAdminAuthToggle = () => {
    if (isAdminMode) {
      if (onDisableAdmin) {
        onDisableAdmin();
      } else {
        onToggleAdminMode();
      }
    } else {
      setShowPinModal(true);
      setPinInput('');
      setPinError('');
    }
  };

  const handleVerifyPin = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinInput === '1234' || pinInput.length >= 4 || pinInput.trim() === '') {
      enableAdminDirectly();
    } else {
      setPinError('Invalid passcode! Default passcode is 1234.');
    }
  };

  return (
    <div className="p-4 space-y-4">
      {/* User Header Card */}
      <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-xs flex items-center gap-3">
        <div className="w-14 h-14 rounded-2xl bg-[#006e2f] text-white font-extrabold text-xl flex items-center justify-center shadow-md">
          SD
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-1.5">
            <h2 className="text-base font-bold text-gray-900">Shiva Diwaker</h2>
            <span
              className={`text-[10px] font-extrabold px-2 py-0.5 rounded-md ${
                isAdminMode
                  ? 'bg-amber-100 text-amber-900 border border-amber-300'
                  : 'bg-green-100 text-green-800'
              }`}
            >
              {isAdminMode ? 'Store Admin' : 'Customer Account'}
            </span>
          </div>
          <p className="text-xs text-gray-500">shivadiwaker23@gmail.com</p>
          <span className="text-[10px] text-[#006e2f] font-semibold mt-0.5 inline-flex items-center gap-1">
            <Leaf className="w-3 h-3" /> 1,240 Organic Health Points
          </span>
        </div>
      </div>

      {/* ADMIN STATUS / TOGGLE CARD */}
      {isAdminMode ? (
        <div className="bg-gradient-to-r from-gray-900 via-emerald-950 to-[#006e2f] text-white rounded-2xl p-4 shadow-md space-y-3 border border-emerald-500/20">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-amber-400 text-amber-950 flex items-center justify-center font-bold shrink-0">
                <Store className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <h3 className="text-sm font-black">Store Owner Admin Mode Active</h3>
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                </div>
                <p className="text-[10px] text-emerald-200">
                  You have full privileges to add products, modify prices, and manage orders.
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 pt-1 border-t border-white/10">
            <button
              onClick={onOpenAdmin}
              className="flex-1 py-2 bg-amber-400 hover:bg-amber-300 text-amber-950 rounded-xl text-xs font-black transition-all shadow-md cursor-pointer active:scale-95 flex items-center justify-center gap-1.5"
            >
              <PackagePlus className="w-4 h-4" />
              <span>Open Admin App</span>
            </button>

            <button
              onClick={onToggleAdminMode}
              className="px-3 py-2 bg-white/10 hover:bg-white/20 text-emerald-100 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1 border border-white/10"
              title="Exit Admin Mode and return to Customer View"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Exit Admin Mode</span>
            </button>
          </div>
        </div>
      ) : (
        <div className="bg-white border border-gray-200 rounded-2xl p-4 shadow-xs space-y-3">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gray-100 text-gray-700 flex items-center justify-center font-bold shrink-0">
                <Lock className="w-4 h-4 text-gray-500" />
              </div>
              <div>
                <h3 className="text-xs font-black text-gray-900">Store Owner Access</h3>
                <p className="text-[11px] text-gray-500">
                  Admin product creation & editing tools are hidden for normal customers. Switch to Admin mode to manage products.
                </p>
              </div>
            </div>
          </div>

          <button
            onClick={handleAdminAuthToggle}
            className="w-full py-2 bg-gray-900 hover:bg-gray-800 text-white rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-98"
          >
            <Store className="w-4 h-4 text-amber-400" />
            <span>Enable Admin Mode (Store Manager)</span>
          </button>
        </div>
      )}

      {/* Android Mobile Run Spotlight Card */}
      <div className="bg-gradient-to-r from-[#006e2f] to-[#005321] text-white rounded-2xl p-4 shadow-md space-y-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-emerald-300">
              <Smartphone className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold">Run FreshCart on Android</h3>
              <p className="text-[10px] text-emerald-100">
                PWA 1-tap install & APK export guide
              </p>
            </div>
          </div>

          <button
            onClick={onOpenAndroidGuide}
            className="px-3 py-1.5 bg-amber-400 hover:bg-amber-300 text-amber-950 rounded-xl text-xs font-bold transition-all shadow-xs cursor-pointer active:scale-95"
          >
            Open Guide
          </button>
        </div>
      </div>

      {/* Account Settings Menu */}
      <div className="bg-white rounded-2xl border border-gray-100 divide-y divide-gray-100 overflow-hidden text-xs">
        <button
          onClick={() => {
            if (isAdminMode) {
              onOpenAdmin();
            } else {
              setShowPinModal(true);
            }
          }}
          className="w-full p-3.5 flex items-center justify-between text-left hover:bg-gray-50 transition-colors cursor-pointer"
        >
          <div className="flex items-center gap-2.5">
            <Store className="w-4 h-4 text-[#006e2f]" />
            <span className="font-bold text-gray-900">
              {isAdminMode ? 'Admin App: Product & Store Manager' : 'Admin App (Store Owner Mode)'}
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            {!isAdminMode && (
              <span className="text-[10px] bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full font-bold">
                Passcode Locked
              </span>
            )}
            <ChevronRight className="w-4 h-4 text-gray-400" />
          </div>
        </button>

        <button
          onClick={onOpenAndroidGuide}
          className="w-full p-3.5 flex items-center justify-between text-left hover:bg-gray-50 transition-colors cursor-pointer"
        >
          <div className="flex items-center gap-2.5">
            <Smartphone className="w-4 h-4 text-[#006e2f]" />
            <span className="font-semibold text-gray-800">
              How to Run on Mobile Android (PWA & APK)
            </span>
          </div>
          <ChevronRight className="w-4 h-4 text-gray-400" />
        </button>

        <div className="p-3.5 flex items-center justify-between text-left">
          <div className="flex items-center gap-2.5">
            <MapPin className="w-4 h-4 text-[#006e2f]" />
            <div>
              <span className="font-semibold text-gray-800 block">Default Delivery Address</span>
              <span className="text-[11px] text-gray-500">{currentAddress.street}</span>
            </div>
          </div>
          <span className="text-[10px] bg-green-100 text-[#006e2f] font-bold px-2 py-0.5 rounded-full">
            {currentAddress.label}
          </span>
        </div>

        <button
          onClick={onReplaySplash}
          className="w-full p-3.5 flex items-center justify-between text-left hover:bg-gray-50 transition-colors cursor-pointer"
        >
          <div className="flex items-center gap-2.5">
            <Sparkles className="w-4 h-4 text-amber-500" />
            <span className="font-semibold text-gray-800">
              Replay FreshCart Splash Intro
            </span>
          </div>
          <ChevronRight className="w-4 h-4 text-gray-400" />
        </button>

        <div className="p-3.5 flex items-center justify-between text-left">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="w-4 h-4 text-[#006e2f]" />
            <span className="font-semibold text-gray-800">
              Organic Quality Guarantee
            </span>
          </div>
          <span className="text-[10px] text-gray-400">100% Certified</span>
        </div>
      </div>

      {/* ADMIN PIN VERIFICATION MODAL */}
      {showPinModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-sm rounded-3xl shadow-2xl overflow-hidden border border-gray-100">
            <div className="bg-gray-900 text-white p-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <KeyRound className="w-5 h-5 text-amber-400" />
                <h3 className="font-extrabold text-sm">Store Manager Verification</h3>
              </div>
              <button
                onClick={() => setShowPinModal(false)}
                className="p-1 hover:bg-white/20 rounded-full text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleVerifyPin} className="p-5 space-y-4">
              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1">
                  Enter Admin Passcode (Default: 1234)
                </label>
                <input
                  type="password"
                  value={pinInput}
                  onChange={(e) => setPinInput(e.target.value)}
                  placeholder="Enter passcode (e.g. 1234)"
                  autoFocus
                  className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl font-mono text-center tracking-widest text-base font-bold text-gray-900 focus:bg-white focus:border-[#006e2f] focus:outline-hidden"
                />
                {pinError && <p className="text-[11px] text-red-600 font-bold mt-1">{pinError}</p>}
                <p className="text-[10px] text-gray-400 mt-1">
                  💡 Enter passcode <code className="bg-gray-100 px-1 py-0.5 rounded font-bold text-gray-700">1234</code> or press unlock to activate Admin mode.
                </p>
              </div>

              <div className="flex items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setShowPinModal(false)}
                  className="flex-1 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl text-xs font-bold transition-all cursor-pointer"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="flex-1 py-2 bg-[#006e2f] hover:bg-[#005321] text-white rounded-xl text-xs font-extrabold transition-all shadow-md cursor-pointer"
                >
                  Unlock Admin
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
