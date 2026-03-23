import React from 'react';
import { DollarSign, MessageSquareOff, TrendingUp, CheckCircle2 } from 'lucide-react';

const PainPoints = () => {
  return (
    <section id="benefits" className="py-20 bg-white">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Stop Paying 20–30% Commission to Booking Apps</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Booking platforms like OYO and Goibibo charge a massive cut on every stay. By booking direct, you get a better price, and the hotel retains its profit.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-gray-50 rounded-2xl p-8 border border-gray-100 text-center hover:shadow-lg transition">
            <div className="w-16 h-16 bg-red-100 text-red-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <DollarSign className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">High Commission</h3>
            <p className="text-gray-600">Platforms charge 20-30% on top of the room rate. You end up paying more to cover their fees.</p>
          </div>

          <div className="bg-gray-50 rounded-2xl p-8 border border-gray-100 text-center hover:shadow-lg transition">
            <div className="w-16 h-16 bg-red-100 text-red-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <TrendingUp className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Reduced Hotel Profit</h3>
            <p className="text-gray-600">This heavy cut reduces hotel profit per booking, making it harder to constantly upgrade facilities for guests.</p>
          </div>

          <div className="bg-gray-50 rounded-2xl p-8 border border-gray-100 text-center hover:shadow-lg transition">
            <div className="w-16 h-16 bg-green-100 text-green-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Direct = Full Profit</h3>
            <p className="text-gray-600">Direct booking means full profit for the hotel and instant savings passed directly onto you.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PainPoints;
