import React, { useEffect, useState } from 'react';
import { ShoppingBasket } from 'lucide-react';

interface SplashScreenProps {
  onComplete: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ onComplete }) => {
  const [fadingOut, setFadingOut] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setFadingOut(true);
      setTimeout(() => {
        onComplete();
      }, 500);
    }, 2200);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-between bg-[#006e2f] text-white transition-opacity duration-500 select-none overflow-hidden ${
        fadingOut ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Background radial glows */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[20%] -left-[10%] w-[80vw] h-[80vw] max-w-[400px] max-h-[400px] rounded-full bg-[#6bff8f] opacity-15 blur-3xl" />
        <div className="absolute -bottom-[20%] -right-[10%] w-[90vw] h-[90vw] max-w-[500px] max-h-[500px] rounded-full bg-[#6bff8f] opacity-15 blur-3xl" />
      </div>

      {/* Main Center Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 relative z-10 animate-fade-in-up">
        <div className="relative flex flex-col items-center">
          {/* Pulse ring + logo container */}
          <div className="relative mb-6">
            <div className="absolute -inset-3 rounded-3xl border-2 border-white/30 animate-ping opacity-30" />
            <div className="w-24 h-24 bg-white rounded-3xl shadow-2xl flex items-center justify-center relative z-10">
              <ShoppingBasket className="w-12 h-12 text-[#006e2f]" />
            </div>
          </div>

          {/* Title and Tagline */}
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-1 drop-shadow-sm">
            FreshCart
          </h1>
          <p className="text-sm font-semibold tracking-wide text-[#4ae176] uppercase">
            Effortless Health
          </p>
        </div>
      </div>

      {/* Loading bottom area */}
      <div className="pb-12 flex flex-col items-center justify-center relative z-10">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-2.5 h-2.5 rounded-full bg-white animate-bounce [animation-delay:0s]" />
          <div className="w-2.5 h-2.5 rounded-full bg-white animate-bounce [animation-delay:0.2s]" />
          <div className="w-2.5 h-2.5 rounded-full bg-white animate-bounce [animation-delay:0.4s]" />
        </div>
        <p className="text-xs font-medium text-[#4ae176]/90 tracking-wide">
          Preparing your fresh experience...
        </p>

        <button
          onClick={() => {
            setFadingOut(true);
            setTimeout(onComplete, 300);
          }}
          className="mt-4 text-[11px] text-white/60 hover:text-white underline underline-offset-2 transition-colors cursor-pointer"
        >
          Tap to skip
        </button>
      </div>
    </div>
  );
};
