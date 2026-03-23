import React, { useState } from 'react';
import { Wifi, AirVent, Tv, Coffee, MessageCircle, Clock, X, ChevronRight, ChevronLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const rooms = [
  {
    name: 'Standard Room',
    price: '900',
    img: 'https://r1imghtlak.mmtcdn.com/8cd482e000ca11ecb6b20a58a9feac02.jpg?downsize=540:*',
    features: ['Double Bed', 'Free WiFi', 'Attached Bath', 'Fan'],
    popular: false,
    scarcity: '',
    gallery: [
      'https://r1imghtlak.mmtcdn.com/8cd482e000ca11ecb6b20a58a9feac02.jpg',
      'https://r1imghtlak.mmtcdn.com/28314a2600ca11eca9ad0a58a9feac02.jpg'
    ]
  },
  {
    name: 'Deluxe Room',
    price: '1200',
    img: 'https://r1imghtlak.mmtcdn.com/6be5102c00ca11ecbf060a58a9feac02.jpg?downsize=540:*',
    features: ['Queen Bed', 'Free WiFi', 'AC', 'TV'],
    popular: true,
    scarcity: 'Only 2 rooms left at this price!',
    gallery: [
       'https://r1imghtlak.mmtcdn.com/6be5102c00ca11ecbf060a58a9feac02.jpg',
       'https://r1imghtlak.mmtcdn.com/cc53e06e5bde11eb95f70242ac110007.jpg'
    ]
  },
  {
    name: 'Suite Room',
    price: '1600',
    img: 'https://r1imghtlak.mmtcdn.com/28314a2600ca11eca9ad0a58a9feac02.jpg?downsize=540:*',
    features: ['King Bed', 'Free WiFi', 'AC', 'Mini Fridge', 'Sitting Area'],
    popular: false,
    scarcity: 'Someone just booked a Suite!',
    gallery: [
        'https://r1imghtlak.mmtcdn.com/28314a2600ca11eca9ad0a58a9feac02.jpg',
        'https://r1imghtlak.mmtcdn.com/cc4e90325bde11ebbbff0242ac110007.jpg'
    ]
  }
];

const FeatureIcon = ({ feature }) => {
  if (feature.includes('WiFi')) return <Wifi className="w-4 h-4 mr-2" />;
  if (feature.includes('AC')) return <AirVent className="w-4 h-4 mr-2" />;
  if (feature.includes('TV')) return <Tv className="w-4 h-4 mr-2" />;
  if (feature.includes('Fridge') || feature.includes('Coffee')) return <Coffee className="w-4 h-4 mr-2" />;
  return <span className="w-4 h-4 mr-2 inline-block rounded-full bg-indigo-100" />;
}

const Rooms = () => {
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [imgIndex, setImgIndex] = useState(0);

  const openLightbox = (room) => {
    setSelectedRoom(room);
    setImgIndex(0);
  };

  const nextImg = (e) => {
    e.stopPropagation();
    setImgIndex((prev) => (prev + 1) % selectedRoom.gallery.length);
  };

  const prevImg = (e) => {
    e.stopPropagation();
    setImgIndex((prev) => (prev - 1 + selectedRoom.gallery.length) % selectedRoom.gallery.length);
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.15, duration: 0.6, ease: "easeOut" }
    })
  };

  return (
    <section id="rooms" className="py-20 bg-gray-50 border-y border-gray-100 relative">
      <div className="container mx-auto px-4 max-w-6xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Choose Your Room</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Affordable comfort for every type of traveler. Book direct to skip the commission fees.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {rooms.map((room, index) => (
            <motion.div 
              key={index} 
              custom={index}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={cardVariants}
              whileHover={{ y: -8, scale: 1.01 }}
              className={`bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all border cursor-pointer ${room.popular ? 'border-indigo-500 ring-2 ring-indigo-500/20 relative' : 'border-gray-100'}`}
              onClick={() => openLightbox(room)}
            >
              
              {room.popular && (
                <div className="absolute top-0 inset-x-0 z-10 pointer-events-none">
                  <span className="bg-indigo-600 text-white text-xs font-bold uppercase tracking-wider py-1 px-4 rounded-b-lg shadow-sm mx-auto w-max block">Best Value</span>
                </div>
              )}
              
              <div 
                className="h-56 bg-cover bg-center relative group"
                style={{ backgroundImage: `url(${room.img})` }}
              >
                  {/* Overlay on hover */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition duration-300 flex items-center justify-center">
                      <span className="text-white font-bold bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full border border-white/30 text-sm">View Photos</span>
                  </div>
              </div>
              
              <div className="p-8 relative">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-2xl font-bold text-gray-900">{room.name}</h3>
                </div>
                
                {room.scarcity ? (
                  <div className="text-xs font-bold text-red-500 flex items-center mb-4 bg-red-50 w-max px-2 py-1 rounded">
                    <Clock className="w-3 h-3 mr-1" />
                    {room.scarcity}
                  </div>
                ) : (
                  <div className="h-6 mb-4"></div>
                )}
                
                <div className="mb-6 pb-6 border-b border-gray-100">
                  <span className="text-3xl font-bold text-indigo-600">₹{room.price}</span>
                  <span className="text-gray-500 text-sm"> / night</span>
                </div>

                <ul className="space-y-3 mb-8">
                  {room.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-gray-600 font-medium text-sm">
                      <FeatureIcon feature={feature} />
                      {feature}
                    </li>
                  ))}
                </ul>

                <a 
                  href={`https://wa.me/919442593093?text=Hi%20I%20want%20to%20book%20the%20${room.name}%20for%20%E2%82%B9${room.price}`}
                  onClick={(e) => e.stopPropagation()}
                  target="_blank"
                  rel="noreferrer"
                  className={`w-full flex items-center justify-center py-3.5 rounded-xl font-bold text-sm transition-all shadow-sm hover:shadow-md ${room.popular ? 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-indigo-600/30' : 'bg-green-50 text-green-700 hover:bg-green-100 border border-green-200'}`}
                >
                  <MessageCircle className="w-4 h-4 mr-2" />
                  Check Availability on WhatsApp
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedRoom && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4 backdrop-blur-sm"
            onClick={() => setSelectedRoom(null)}
          >
            <button 
              className="absolute top-6 right-6 text-white hover:text-gray-300 bg-white/10 p-2 rounded-full backdrop-blur-md transition"
              onClick={() => setSelectedRoom(null)}
            >
              <X className="w-8 h-8" />
            </button>

            <motion.div 
               initial={{ scale: 0.9, opacity: 0 }} 
               animate={{ scale: 1, opacity: 1 }} 
               exit={{ scale: 0.9, opacity: 0 }}
               className="relative max-w-5xl w-full h-[70vh] md:h-[80vh] flex flex-col items-center justify-center"
               onClick={(e) => e.stopPropagation()}
            >
                <img 
                  src={selectedRoom.gallery[imgIndex]} 
                  alt={selectedRoom.name} 
                  className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
                />

                {selectedRoom.gallery.length > 1 && (
                  <>
                    <button onClick={prevImg} className="absolute left-2 md:left-8 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 text-white p-3 rounded-full backdrop-blur-md transition">
                      <ChevronLeft className="w-8 h-8" />
                    </button>
                    <button onClick={nextImg} className="absolute right-2 md:right-8 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 text-white p-3 rounded-full backdrop-blur-md transition">
                      <ChevronRight className="w-8 h-8" />
                    </button>
                  </>
                )}

                <div className="absolute -bottom-20 w-full text-center">
                    <h3 className="text-white text-2xl font-bold mb-4">{selectedRoom.name} - ₹{selectedRoom.price}/night</h3>
                    <a 
                      href={`https://wa.me/919442593093?text=Hi%20I%20want%20to%20book%20the%20${selectedRoom.name}%20for%20%E2%82%B9${selectedRoom.price}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-full font-bold text-lg shadow-lg hover:shadow-green-500/50 transition transform hover:-translate-y-1"
                    >
                      <MessageCircle className="w-5 h-5 mr-3" /> Check Availability on WhatsApp
                    </a>
                </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
};

export default Rooms;
