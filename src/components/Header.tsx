import React, { useState } from "react";
import { Menu, X, Car } from "lucide-react";

interface HeaderProps {
  isMenuOpen: boolean;
  setIsMenuOpen: (isOpen: boolean) => void;
}

const Header: React.FC<HeaderProps> = ({ isMenuOpen, setIsMenuOpen }) => {
  return (
    <header className="bg-blue-900 text-white shadow-lg">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <Car className="h-8 w-8 text-blue-300" />
          <div>
            <h1 className="text-2xl font-bold tracking-tight">UBER</h1>
            <span className="text-blue-200 text-sm font-medium">DRIVER</span>
          </div>
        </div>
        
        {/* Desktop Navigation */}
        <nav className="hidden md:flex space-x-8 items-center">
          <a href="#" className="hover:text-blue-200 transition-colors font-medium">Home</a>
          <a href="#" className="hover:text-blue-200 transition-colors font-medium">Earnings</a>
          <a href="#" className="hover:text-blue-200 transition-colors font-medium">Cities</a>
          <a href="#" className="hover:text-blue-200 transition-colors font-medium">Help</a>
          <button className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-full font-medium transition-colors">
            Sign up
          </button>
        </nav>
        
        {/* Mobile Menu Button */}
        <button 
          className="md:hidden p-2 hover:bg-blue-800 rounded-lg transition-colors"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
      
      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden bg-blue-900 px-4 py-6 border-t border-blue-800">
          <div className="flex flex-col space-y-4">
            <a href="#" className="hover:text-blue-200 transition-colors font-medium py-2">Home</a>
            <a href="#" className="hover:text-blue-200 transition-colors font-medium py-2">Earnings</a>
            <a href="#" className="hover:text-blue-200 transition-colors font-medium py-2">Cities</a>
            <a href="#" className="hover:text-blue-200 transition-colors font-medium py-2">Help</a>
            <button className="bg-blue-500 hover:bg-blue-600 text-white py-3 px-4 rounded-full font-medium transition-colors mt-4">
              Sign up to drive
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;