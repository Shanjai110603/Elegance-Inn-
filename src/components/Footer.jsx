import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-950 text-gray-400 py-12 border-t border-gray-900">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="grid md:grid-cols-3 gap-8">
          
          <div>
            <div className="text-xl font-bold text-white mb-4">Elegance Inn</div>
            <p className="text-sm">
              Providing comfortable, budget-friendly stays near Coimbatore Airport.
            </p>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#rooms" className="hover:text-white transition">Rooms & Pricing</a></li>
              <li><a href="#benefits" className="hover:text-white transition">Why Book Direct</a></li>
              <li><a href="#location" className="hover:text-white transition">Location</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">Contact Info</h4>
            <ul className="space-y-2 text-sm">
              <li>61-64, Periyar Nagar, Balan Nagar</li>
              <li>Coimbatore, Tamil Nadu 641004</li>
              <li className="pt-2 text-white font-medium">+91 94425 93093</li>
            </ul>
          </div>

        </div>

        <div className="mt-12 pt-8 border-t border-gray-800 text-center text-sm flex flex-col md:flex-row justify-between items-center">
          <p>&copy; {new Date().getFullYear()} Elegance Inn. All rights reserved.</p>
          <div className="mt-4 md:mt-0 space-x-4">
            <a href="#" className="hover:text-white transition">Privacy Policy</a>
            <a href="#" className="hover:text-white transition">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
