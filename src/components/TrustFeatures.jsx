import React from 'react';
import { ShieldCheck, Sparkles, MapPin, UserCheck, Plane } from 'lucide-react';

const TrustFeatures = () => {
  return (
    <section className="py-16 bg-gradient-to-br from-indigo-900 to-indigo-800 text-white">
      <div className="container mx-auto px-4 max-w-6xl">
        <h2 className="text-3xl font-bold text-center mb-12">Why Guests Choose Elegance Inn</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          
          <div className="text-center">
            <div className="w-16 h-16 mx-auto bg-white/10 rounded-full flex items-center justify-center mb-4 transition transform hover:scale-110">
              <UserCheck className="w-8 h-8 text-indigo-200" />
            </div>
            <h4 className="font-bold text-lg mb-2">24/7 Front Desk</h4>
            <p className="text-indigo-200 text-sm">Always available to welcome you</p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 mx-auto bg-white/10 rounded-full flex items-center justify-center mb-4 transition transform hover:scale-110">
              <Sparkles className="w-8 h-8 text-indigo-200" />
            </div>
            <h4 className="font-bold text-lg mb-2">Clean Rooms</h4>
            <p className="text-indigo-200 text-sm">Professionally cleaned daily</p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 mx-auto bg-white/10 rounded-full flex items-center justify-center mb-4 transition transform hover:scale-110">
              <ShieldCheck className="w-8 h-8 text-indigo-200" />
            </div>
            <h4 className="font-bold text-lg mb-2">Budget Friendly</h4>
            <p className="text-indigo-200 text-sm">Comfort that doesn't break the bank</p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 mx-auto bg-white/10 rounded-full flex items-center justify-center mb-4 transition transform hover:scale-110">
              <Plane className="w-8 h-8 text-indigo-200" />
            </div>
            <h4 className="font-bold text-lg mb-2">Quick Check-in</h4>
            <p className="text-indigo-200 text-sm">Ideal for transit & flights</p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default TrustFeatures;
