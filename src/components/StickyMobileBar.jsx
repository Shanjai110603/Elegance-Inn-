import React, { useState, useEffect } from 'react';
import { MessageCircle } from 'lucide-react';

const StickyMobileBar = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show when scrolled past 600px (roughly past the Hero)
      if (window.scrollY > 600) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div 
      className={`md:hidden fixed bottom-0 left-0 w-full bg-white border-t border-gray-200 shadow-[0_-10px_40px_-10px_rgba(0,0,0,0.1)] z-50 transform transition-transform duration-300 ${isVisible ? 'translate-y-0' : 'translate-y-full'}`}
    >
      <div className="flex items-center justify-between px-4 py-3">
        <div>
          <p className="text-xs text-gray-500 font-medium tracking-wide uppercase">Starts from</p>
          <p className="text-lg font-bold text-gray-900">₹900 <span className="text-sm font-normal text-gray-500">/night</span></p>
        </div>
        <a 
          href="https://wa.me/919442593093?text=Hi%20I%20want%20to%20check%20room%20availability"
          target="_blank"
          rel="noreferrer"
          className="bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-6 rounded-xl flex items-center transition shadow-lg shadow-green-500/30"
        >
          <MessageCircle className="w-4 h-4 mr-2" />
          Check Availability on WhatsApp
        </a>
      </div>
    </div>
  );
};

export default StickyMobileBar;
