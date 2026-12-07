import React, { useState, useEffect } from 'react';
import { ArrowRight, Tag, Clock, ChevronLeft, ChevronRight } from 'lucide-react';

interface BannerCarouselProps {
  onClaimDeal: (dealQuery: string) => void;
}

export const BannerCarousel: React.FC<BannerCarouselProps> = ({ onClaimDeal }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const banners = [
    {
      id: 'banner-1',
      title: '25% OFF Organic Avocados',
      subtitle: 'SunValley Harvest • Rich & Creamy',
      tag: 'Deal of the Day',
      bgColor: 'from-[#006e2f] to-[#005321]',
      btnBg: 'bg-amber-400 hover:bg-amber-300 text-slate-950',
      image: 'https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?auto=format&fit=crop&w=600&q=80',
      dealQuery: 'avocado',
    },
    {
      id: 'banner-2',
      title: 'Farm Fresh Strawberries',
      subtitle: 'Pesticide-Free • Harvested This Morning',
      tag: 'Fresh Harvest',
      bgColor: 'from-rose-800 to-rose-950',
      btnBg: 'bg-white hover:bg-rose-50 text-rose-900',
      image: 'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?auto=format&fit=crop&w=600&q=80',
      dealQuery: 'strawberry',
    },
    {
      id: 'banner-3',
      title: 'Free 30-Min Delivery',
      subtitle: 'On all organic produce orders over $35',
      tag: 'Express Speed',
      bgColor: 'from-emerald-800 to-teal-950',
      btnBg: 'bg-emerald-300 hover:bg-emerald-200 text-emerald-950',
      image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=600&q=80',
      dealQuery: 'deals',
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % banners.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [banners.length]);

  const current = banners[currentIndex];

  return (
    <div className="px-4 py-3">
      <div
        className={`relative overflow-hidden rounded-2xl bg-gradient-to-r ${current.bgColor} text-white shadow-md p-4 sm:p-5 transition-all duration-500`}
      >
        <div className="relative z-10 max-w-[65%] flex flex-col justify-between min-h-[110px]">
          <div>
            <div className="inline-flex items-center gap-1 bg-white/20 backdrop-blur-md text-white text-[10px] font-bold px-2 py-0.5 rounded-full mb-1.5 uppercase tracking-wide">
              <Tag className="w-3 h-3" />
              {current.tag}
            </div>
            <h2 className="text-base sm:text-lg font-bold leading-snug drop-shadow-xs">
              {current.title}
            </h2>
            <p className="text-xs text-white/80 mt-0.5 line-clamp-1 font-medium">
              {current.subtitle}
            </p>
          </div>

          <div className="mt-3">
            <button
              onClick={() => onClaimDeal(current.dealQuery)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all shadow-xs flex items-center gap-1.5 cursor-pointer active:scale-95 ${current.btnBg}`}
            >
              <span>Shop Deal</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Right side product preview image */}
        <div className="absolute right-0 top-0 bottom-0 w-2/5 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/20 z-1 pointer-events-none" />
          <img
            src={current.image}
            alt={current.title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover transform scale-110 translate-x-2 transition-transform duration-700"
          />
        </div>

        {/* Carousel controls */}
        <div className="absolute bottom-2 right-3 z-10 flex items-center gap-1">
          {banners.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`h-1.5 rounded-full transition-all cursor-pointer ${
                idx === currentIndex ? 'w-5 bg-white' : 'w-1.5 bg-white/40'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
