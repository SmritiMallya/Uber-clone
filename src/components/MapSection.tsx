import React from 'react';
interface MapSectionProps {
  className?: string;
}

export default function MapSection({ className = "" }: MapSectionProps) {
  return (
    <div className={`flex-1 relative ${className}`}>
      <img 
        src="{`${process.env.SUPABASE_URL}/api/images/${imageId}`}" 
        alt="Interactive city map with streets, buildings, and traffic patterns displayed in clean modern style" 
        className="w-full h-full object-cover"
      />
      
      {/* Current Location Marker */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
        <div className="w-6 h-6 bg-blue-600 rounded-full border-4 border-white shadow-lg animate-pulse"></div>
      </div>

      {/* Map Controls */}
      <div className="absolute top-4 right-4 flex flex-col space-y-3">
        <button className="w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors">
          <span className="text-2xl">+</span>
        </button>
        <button className="w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors">
          <span className="text-2xl">-</span>
        </button>
        <button className="w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors">
          <img 
            src="{`${process.env.SUPABASE_URL}/api/images/${imageId}`}" 
            alt="Location targeting icon for centering map on current position"
            className="w-6 h-6"
          />
        </button>
      </div>
    </div>
  );
}