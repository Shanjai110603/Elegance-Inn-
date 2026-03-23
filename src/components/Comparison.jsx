import React from 'react';
import { Check, X } from 'lucide-react';

const Comparison = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Direct Booking vs Online Platforms</h2>
          <p className="text-lg text-gray-600">See why smart travelers skip OYO and Goibibo</p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 text-gray-900 uppercase text-sm tracking-widest border-b border-gray-200">
                <th className="py-6 px-6 md:px-8 font-semibold">Feature</th>
                <th className="py-6 px-6 md:px-8 font-semibold text-center bg-red-50/50 border-r border-gray-100 text-gray-500">OTAs (OYO, Goibibo)</th>
                <th className="py-6 px-6 md:px-8 font-bold text-center bg-indigo-50/50 border-l border-indigo-100 text-indigo-700">Direct Booking (Elegance Inn)</th>
              </tr>
            </thead>
            <tbody className="text-gray-700 text-md">
              <tr className="border-b border-gray-100">
                <td className="py-5 px-6 md:px-8 font-medium">Commission Costs</td>
                <td className="py-5 px-6 md:px-8 text-center bg-red-50/20 text-red-400">20–30% loss</td>
                <td className="py-5 px-6 md:px-8 text-center bg-indigo-50/20 font-bold text-green-600">0%</td>
              </tr>
              <tr className="border-b border-gray-100 bg-gray-50/50">
                <td className="py-5 px-6 md:px-8 font-medium">Price</td>
                <td className="py-5 px-6 md:px-8 text-center bg-red-50/20 text-gray-600">Higher</td>
                <td className="py-5 px-6 md:px-8 text-center bg-indigo-50/20 font-bold text-indigo-600">Lower</td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="py-5 px-6 md:px-8 font-medium">Customer Data</td>
                <td className="py-5 px-6 md:px-8 text-center bg-red-50/20 text-red-400">Not owned</td>
                <td className="py-5 px-6 md:px-8 text-center bg-indigo-50/20 font-bold text-green-600">Owned</td>
              </tr>
              <tr className="border-b border-gray-100 bg-gray-50/50">
                <td className="py-5 px-6 md:px-8 font-medium">Flexibility</td>
                <td className="py-5 px-6 md:px-8 text-center bg-red-50/20 text-gray-500">Limited</td>
                <td className="py-5 px-6 md:px-8 text-center bg-indigo-50/20 font-bold text-gray-900">Full control</td>
              </tr>
              <tr className="border-b border-gray-100 bg-gray-50/50">
                <td className="py-5 px-6 md:px-8 font-medium">Customer Support</td>
                <td className="py-5 px-6 md:px-8 text-center bg-red-50/20 text-gray-500 text-sm">Automated Bots</td>
                <td className="py-5 px-6 md:px-8 text-center bg-indigo-50/20 font-bold text-gray-900">Direct Contact with Hotel</td>
              </tr>
              <tr>
                <td className="py-5 px-6 md:px-8 font-medium">Communication</td>
                <td className="py-5 px-6 md:px-8 text-center bg-red-50/20 flex items-center justify-center text-red-500 font-medium"><X className="w-5 h-5 mr-1" /> Blocked</td>
                <td className="py-5 px-6 md:px-8 text-center bg-indigo-50/20 font-bold text-green-600 flex items-center justify-center"><Check className="w-5 h-5 mr-1" /> WhatsApp / Phone</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

export default Comparison;
