import React from 'react';
import { Star } from 'lucide-react';
import { motion } from 'framer-motion';

const testimonials = [
  {
    name: "Rahul S.",
    text: "Saved ₹500 by booking directly! The hotel is incredibly close to the airport and the staff was very welcoming.",
    type: "Business Traveler"
  },
  {
    name: "Priya K.",
    text: "Smooth 2 AM check-in for my transit flight. Clean, safe, and budget-friendly. Skipped OYO and I don't regret it.",
    type: "Transit Guest"
  },
  {
    name: "Manoj T.",
    text: "Skip the booking apps and book here on WhatsApp. The front desk was very helpful and the room was exactly as shown.",
    type: "Family Stay"
  }
];

const Testimonials = () => {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100 } }
  };

  return (
    <section className="py-20 bg-white border-t border-gray-100 relative overflow-hidden">
      <div className="absolute top-0 right-0 -mt-20 -mr-20 w-80 h-80 bg-blue-50 rounded-full blur-3xl opacity-50 pointer-events-none"></div>
      
      <div className="container mx-auto px-4 max-w-6xl relative z-10">
        <motion.div 
           initial={{ opacity: 0, scale: 0.95 }}
           whileInView={{ opacity: 1, scale: 1 }}
           viewport={{ once: true, margin: "-100px" }}
           className="text-center mb-16"
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Loved by Direct Guests</h2>
          <p className="text-lg text-gray-600">See what our recent guests have to say</p>
        </motion.div>

        <motion.div 
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          className="grid md:grid-cols-3 gap-8"
        >
          {testimonials.map((review, index) => (
            <motion.div 
              variants={item}
              whileHover={{ y: -5, scale: 1.02 }}
              key={index} 
              className="bg-gray-50 border border-gray-100 rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <div className="flex space-x-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-700 italic mb-8 relative leading-relaxed">
                <span className="text-4xl text-gray-300 absolute -top-4 -left-2 font-serif">"</span>
                &nbsp;&nbsp;{review.text}
              </p>
              
              <div className="flex items-center">
                <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold mr-3">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 text-sm">{review.name}</h4>
                  <p className="text-xs text-gray-500">{review.type}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
        
        <motion.div 
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ delay: 0.6 }}
           className="mt-12 text-center"
        >
             <div className="inline-block bg-green-50 text-green-800 text-sm font-semibold px-4 py-2 rounded-full border border-green-200">
               <span className="animate-pulse inline-block w-2 h-2 rounded-full bg-green-500 mr-2"></span>
               20+ guests booked directly this week
             </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
