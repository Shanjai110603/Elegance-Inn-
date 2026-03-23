import React from 'react';
import { MapPin, Plane, Train } from 'lucide-react';

const Location = () => {
  return (
    <section id="location" className="py-20 bg-gray-50 border-t border-gray-100">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="flex flex-col md:flex-row items-center gap-12 bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-gray-100">
          
          <div className="w-full md:w-1/2 space-y-6">
            <h2 className="text-3xl font-bold text-gray-900">Prime Location in Coimbatore</h2>
            <p className="text-gray-600 leading-relaxed">
              Located perfectly at 61-64, Periyar Nagar, Balan Nagar, we give you immediate access to the airport and railway station while keeping you away from dense traffic.
            </p>

            <ul className="space-y-6 pt-4">
              <li className="flex items-start">
                <div className="bg-blue-100 p-3 rounded-full mr-4 text-blue-600">
                  <Plane className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">4.7 km from Airport</h4>
                  <p className="text-sm text-gray-500">Just a 10-15 minute quick drive to Coimbatore International Airport (CJB).</p>
                </div>
              </li>
              
              <li className="flex items-start">
                <div className="bg-orange-100 p-3 rounded-full mr-4 text-orange-600">
                  <Train className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">6.0 km from Railway Station</h4>
                  <p className="text-sm text-gray-500">Direct route access to the central Coimbatore Junction railway station.</p>
                </div>
              </li>

              <li className="flex items-start">
                <div className="bg-indigo-100 p-3 rounded-full mr-4 text-indigo-600">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">Periyar Nagar, Balan Nagar</h4>
                  <p className="text-sm text-gray-500">Accessible local transport, medical facilities, and restaurants nearby.</p>
                </div>
              </li>
            </ul>
          </div>

          <div className="w-full md:w-1/2 rounded-2xl overflow-hidden bg-gray-100 h-96 relative border border-gray-200">
            {/* Embedded Google Maps Box (Mock / Static Preview look) */}
            <div className="absolute inset-0 flex items-center justify-center p-4">
               <div className="bg-white rounded-2xl shadow-xl p-6 text-center max-w-sm w-full mx-auto relative z-10 border border-gray-100">
                 <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4 text-red-500">
                   <MapPin className="w-8 h-8" />
                 </div>
                 <h3 className="font-bold text-xl mb-2 text-gray-900">Elegance Inn</h3>
                 <p className="text-gray-500 text-sm mb-6">61-64, Periyar Nagar, Balan Nagar, Coimbatore, Tamil Nadu 641004</p>

                 <a href="https://maps.app.goo.gl/kEE2TnYGDdLf3eaC8" target="_blank" rel="noreferrer" className="block w-full bg-blue-600 text-white font-semibold py-3 rounded-xl hover:bg-blue-700 transition">
                   Open in Maps
                 </a>
               </div>
               
               {/* Map Pattern Overlay */}
               <div className="absolute inset-0 bg-map-pattern opacity-30 mix-blend-multiply pointer-events-none" 
                    style={{ backgroundImage: `url('data:image/svg+xml;utf8,<svg width="100" height="100" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M10 10h80v80H10z" stroke="currentColor" stroke-width="2"/></svg>')` }}>
               </div>
            </div>
            {/* Background Map Visual */}
             <div className="absolute inset-x-0 bottom-0 h-full bg-cover opacity-50" style={{backgroundImage: "url('https://maps.googleapis.com/maps/api/staticmap?center=Coimbatore+Airport&zoom=13&size=600x400&maptype=roadmap&style=feature:all|element:labels.text.fill|color:0x746855&style=feature:water|element:geometry|color:0xc9c9c9') "}}></div>
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default Location;
