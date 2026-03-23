import React from 'react';
import { Tag } from 'lucide-react';

const Banner = () => {
  return (
    <div className="bg-indigo-600 text-white w-full sticky top-0 z-50 shadow-md">
      <div className="container mx-auto px-4 py-2 flex items-center justify-center text-sm font-medium">
        <Tag className="w-4 h-4 mr-2 hidden sm:block text-yellow-300" />
        <span>Book Direct & Save up to 20% – Use Code: <strong className="text-yellow-300 tracking-wider bg-black/20 px-2 py-0.5 rounded">DIRECT2026</strong></span>
      </div>
    </div>
  );
};

export default Banner;
