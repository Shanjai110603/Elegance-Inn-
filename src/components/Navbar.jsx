import React, { useState } from 'react';
import { Menu, X, Phone } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white shadow-sm sticky top-9 z-40">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <div className="text-xl font-bold tracking-tight text-gray-900 border-l-4 border-indigo-600 pl-3">
          Elegance Inn
        </div>
        
        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-6 text-sm font-medium text-gray-700">
          <a href="#rooms" className="hover:text-indigo-600 transition">Rooms</a>
          <a href="#location" className="hover:text-indigo-600 transition">Location</a>
          <a href="#benefits" className="hover:text-indigo-600 transition">Why Book Direct</a>
          
          <a href="https://wa.me/919442593093?text=Hi%20I%20want%20to%20check%20room%20availability" target="_blank" rel="noreferrer" className="flex items-center bg-gray-900 text-white px-4 py-2 rounded-full hover:bg-gray-800 transition shadow-lg shadow-gray-200">
            <Phone className="w-4 h-4 mr-2" />
            +91 94425 93093
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden p-2 text-gray-600">
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-4 py-4 space-y-4 absolute w-full shadow-lg">
          <a href="#rooms" className="block text-gray-700 hover:text-indigo-600" onClick={() => setIsOpen(false)}>Rooms</a>
          <a href="#location" className="block text-gray-700 hover:text-indigo-600" onClick={() => setIsOpen(false)}>Location</a>
          <a href="#benefits" className="block text-gray-700 hover:text-indigo-600" onClick={() => setIsOpen(false)}>Why Book Direct</a>
          <a href="https://wa.me/919442593093?text=Hi%20I%20want%20to%20check%20room%20availability" target="_blank" rel="noreferrer" className="block text-center flex justify-center items-center bg-gray-900 text-white px-4 py-3 rounded-xl mt-4">
            <Phone className="w-4 h-4 mr-2" />
            +91 94425 93093
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
