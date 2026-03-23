import React from 'react';
import { ShieldCheck, MapPin, Sparkles, CheckCircle2, Clock } from 'lucide-react';

const TrustMarquee = () => {
  return (
    <div className="bg-indigo-950 text-indigo-100 py-3 overflow-hidden border-y border-indigo-900 flex whitespace-nowrap relative">
      <div className="flex animate-marquee min-w-max items-center">
        {/* Repeat content twice for seamless loop */}
        {[...Array(2)].map((_, i) => (
          <div key={i} className="flex items-center">
            <span className="mx-6 flex items-center font-medium"><Sparkles className="w-4 h-4 mr-2 text-yellow-400" /> Top Rated in Coimbatore</span>
            <span className="mx-6 text-indigo-800">•</span>
            <span className="mx-6 flex items-center font-medium"><MapPin className="w-4 h-4 mr-2 text-red-400" /> 10 Mins from Airport</span>
            <span className="mx-6 text-indigo-800">•</span>
            <span className="mx-6 flex items-center font-medium"><CheckCircle2 className="w-4 h-4 mr-2 text-green-400" /> Daily Housekeeping</span>
            <span className="mx-6 text-indigo-800">•</span>
            <span className="mx-6 flex items-center font-medium"><ShieldCheck className="w-4 h-4 mr-2 text-blue-400" /> Secure Premium Stays</span>
            <span className="mx-6 text-indigo-800">•</span>
            <span className="mx-6 flex items-center font-medium"><Clock className="w-4 h-4 mr-2 text-indigo-300" /> 24/7 Front Desk</span>
            <span className="mx-6 text-indigo-800">•</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TrustMarquee;
