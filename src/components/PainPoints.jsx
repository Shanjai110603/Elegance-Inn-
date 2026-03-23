import React from 'react';
import { DollarSign, MessageSquareOff, Clock, CheckCircle2 } from 'lucide-react';

const PainPoints = () => {
  return (
    <section id="benefits" className="py-20 bg-white">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Why Pay Extra on Booking Apps?</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Online Travel Agencies charge hotels huge commissions, which get passed down to you. Plus, dealing with a middleman makes your stay complicated.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-gray-50 rounded-2xl p-8 border border-gray-100 text-center hover:shadow-lg transition">
            <div className="w-16 h-16 bg-red-100 text-red-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <DollarSign className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">20–30% Extra Cost</h3>
            <p className="text-gray-600">Booking apps add hefty commission fees to every room price. You pay more for the exact same room.</p>
          </div>

          <div className="bg-gray-50 rounded-2xl p-8 border border-gray-100 text-center hover:shadow-lg transition">
            <div className="w-16 h-16 bg-red-100 text-red-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <MessageSquareOff className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">No Direct Contact</h3>
            <p className="text-gray-600">Special requests? Late check-in? It's much harder to communicate your needs through a middleman platform.</p>
          </div>

          <div className="bg-gray-50 rounded-2xl p-8 border border-gray-100 text-center hover:shadow-lg transition">
            <div className="w-16 h-16 bg-red-100 text-red-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Clock className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Limited Flexibility</h3>
            <p className="text-gray-600">Changing your travel dates or canceling a booking is often a nightmare when dealing with third-party customer support.</p>
          </div>
        </div>

        <div className="mt-16 text-center">
          <div className="inline-flex items-center space-x-2 bg-green-50 text-green-700 px-6 py-3 rounded-full font-medium border border-green-200">
            <CheckCircle2 className="w-5 h-5" />
            <span>Book direct and save instantly!</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PainPoints;
