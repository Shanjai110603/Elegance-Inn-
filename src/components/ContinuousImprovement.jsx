import React from 'react';
import { Hammer } from 'lucide-react';

const ContinuousImprovement = () => {
  return (
    <section className="bg-white py-12 border-b border-gray-100">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-6 md:p-8 flex items-start md:items-center gap-6">
          <div className="bg-indigo-600 text-white p-4 rounded-full flex-shrink-0 mt-1 md:mt-0">
            <Hammer className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Constantly Evolving for You</h3>
            <p className="text-gray-700 leading-relaxed">
              We are continuously improving our rooms, facilities, and services to provide a better experience for our guests. Your comfort is our priority, and every stay helps us enhance our hospitality.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContinuousImprovement;
