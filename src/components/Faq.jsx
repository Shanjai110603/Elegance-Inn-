import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const faqs = [
  {
    question: "Do I need to pay in advance?",
    answer: "No! When you book directly via WhatsApp, you secure your room instantly but only pay when you arrive at the hotel. No credit card required."
  },
  {
    question: "Are unmarried couples allowed?",
    answer: "Yes, we welcome all guests. As per government regulations, guests just need to provide a valid original ID proof (Aadhar, Voter ID, Passport) at the time of check-in."
  },
  {
    question: "How far is the airport exactly?",
    answer: "We are located 4.7 km away from Coimbatore International Airport. It typically takes 10-15 minutes by cab or auto."
  },
  {
    question: "Is early check-in or late check-out available?",
    answer: "Yes, we try our best to accommodate early check-ins and late check-outs subject to room availability. Please mention your timings when booking on WhatsApp."
  }
];

const Faq = () => {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="py-20 bg-gray-50 border-t border-gray-100">
      <div className="container mx-auto px-4 max-w-3xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
          <p className="text-gray-600">Got questions? We've got answers.</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className={`border rounded-2xl overflow-hidden transition-all duration-200 ${openIndex === index ? 'border-indigo-500 bg-white shadow-md' : 'border-gray-200 bg-white hover:border-gray-300'}`}
            >
              <button
                className="w-full text-left px-6 py-5 flex justify-between items-center focus:outline-none"
                onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
              >
                <span className="font-semibold text-gray-900 pr-4">{faq.question}</span>
                {openIndex === index ? (
                  <ChevronUp className="w-5 h-5 text-indigo-500 flex-shrink-0" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-gray-400 flex-shrink-0" />
                )}
              </button>
              
              <div 
                className={`px-6 overflow-hidden transition-all duration-300 ease-in-out ${openIndex === index ? 'max-h-40 pb-5 opacity-100' : 'max-h-0 opacity-0'}`}
              >
                <p className="text-gray-600 leading-relaxed pt-2 border-t border-gray-100">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Faq;
