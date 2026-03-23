import React from 'react';
import { MessageCircle, ArrowRight } from 'lucide-react';

const BottomCTA = () => {
  return (
    <section className="py-24 bg-gray-900 text-white text-center relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-10 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-indigo-500 rounded-full blur-3xl"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-blue-500 rounded-full blur-3xl"></div>
      </div>
      
      <div className="container mx-auto px-4 max-w-3xl relative z-10">
        <h2 className="text-4xl md:text-5xl font-extrabold mb-6 tracking-tight">Skip the Middleman. Save More.</h2>
        <p className="text-xl text-gray-300 mb-10 font-light">
          Get the lowest guaranteed price with zero commission fees when you book directly with us today.
        </p>

        <a 
          href="https://wa.me/919442593093?text=Hi%20I%20want%20to%20check%20room%20availability"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center justify-center bg-green-500 hover:bg-green-600 text-white text-xl font-bold px-10 py-5 rounded-full shadow-2xl hover:shadow-green-500/50 transition-all transform hover:-translate-y-1"
        >
          <MessageCircle className="w-6 h-6 mr-3" />
          Check Availability on WhatsApp
          <ArrowRight className="w-5 h-5 ml-3" />
        </a>
        
        <p className="mt-6 text-sm text-gray-400">Response time: Usually within 5 minutes</p>
      </div>
    </section>
  );
};

export default BottomCTA;
