import React, { useState } from 'react';
import { MessageCircle, CalendarDays, Users } from 'lucide-react';

const Hero = () => {
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState('2');

  const handleBooking = () => {
    let message = "Hi, I want to check room availability";
    if (checkIn && checkOut) {
      message += ` for ${guests} guests from ${checkIn} to ${checkOut}`;
    }
    window.open(`https://wa.me/919442593093?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <section className="relative h-[85vh] min-h-[600px] flex items-center justify-center px-4 pt-10 overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: 'url("https://r1imghtlak.mmtcdn.com/cc4e90325bde11ebbbff0242ac110007.jpg?downsize=1080:*")', transform: 'scale(1.05)' }}
      />
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-gray-900/70 py-10 to-gray-900/40" />
      
      {/* Content */}
      <div className="relative z-10 w-full max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-10">
        
        {/* Left Side: Copy */}
        <div className="text-center md:text-left md:w-1/2 space-y-6 animate-fade-in-up">
          <span className="inline-block py-1 px-3 rounded-full bg-white/20 backdrop-blur-sm text-white text-sm font-medium border border-white/30">
            📍 Coimbatore, Tamil Nadu
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-tight">
            Comfortable Stay Near <span className="text-yellow-400">Coimbatore Airport</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-200 font-light">
            Budget-friendly rooms starting at ₹900/night • 24/7 Check-in
          </p>
          <div className="hidden md:flex items-center text-sm text-gray-300 pt-2 opacity-90 space-x-6">
            <span className="flex items-center"><svg className="w-4 h-4 mr-1.5 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg> Pay at Hotel</span>
            <span className="flex items-center"><svg className="w-4 h-4 mr-1.5 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg> Free Cancelation</span>
          </div>
        </div>

        {/* Right Side: Booking Form */}
        <div className="w-full md:w-[420px] bg-white rounded-3xl p-6 shadow-2xl animate-fade-in-up delay-100">
           <h3 className="text-xl font-bold text-gray-900 mb-6 text-center">Check Availability</h3>
           
           <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-sm font-semibold text-gray-700 block">Check-in</label>
                  <div className="relative">
                    <input type="date" value={checkIn} onChange={(e) => setCheckIn(e.target.value)} className="w-full bg-gray-50 border border-gray-200 text-gray-900 text-sm rounded-xl focus:ring-indigo-500 focus:border-indigo-500 block p-3 pr-2 outline-none transition" />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-semibold text-gray-700 block">Check-out</label>
                  <div className="relative">
                    <input type="date" value={checkOut} onChange={(e) => setCheckOut(e.target.value)} className="w-full bg-gray-50 border border-gray-200 text-gray-900 text-sm rounded-xl focus:ring-indigo-500 focus:border-indigo-500 block p-3 pr-2 outline-none transition" />
                  </div>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-gray-700 block text-left">Guests</label>
                <div className="relative flex items-center">
                  <Users className="w-5 h-5 absolute left-3 text-gray-400" />
                  <select value={guests} onChange={(e) => setGuests(e.target.value)} className="w-full bg-gray-50 border border-gray-200 text-gray-900 text-sm rounded-xl focus:ring-indigo-500 focus:border-indigo-500 block p-3 pl-10 outline-none transition appearance-none">
                    <option value="1">1 Guest</option>
                    <option value="2">2 Guests</option>
                    <option value="3">3 Guests</option>
                    <option value="4+">4+ Guests</option>
                  </select>
                </div>
              </div>

              <button 
                onClick={handleBooking}
                className="w-full mt-4 flex items-center justify-center bg-green-500 hover:bg-green-600 text-white text-lg font-bold px-6 py-4 rounded-xl shadow-lg hover:shadow-green-500/25 transition-all transform hover:-translate-y-0.5"
              >
                <MessageCircle className="w-5 h-5 mr-3" />
                Check Availability on WhatsApp
              </button>
              <div className="text-center text-xs text-gray-500 pt-2 font-medium">✨ Lowest Price Guaranteed</div>
           </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;
