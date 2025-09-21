import React from "react";
interface BottomNavigationProps {
  className?: string;
}

export default function BottomNavigation({ className = "" }: BottomNavigationProps) {
  const navItems = [
    {
      name: "Ride",
      icon: (
        <img 
          src="{`${process.env.SUPABASE_URL}/api/images/${imageId}`}" 
          alt="Modern ride service icon with sleek car silhouette and gradient design"
          className="w-7 h-7"
        />
      ),
      active: true
    },
    {
      name: "Food",
      icon: (
        <img 
          src="{`${process.env.SUPABASE_URL}/api/images/${imageId}`}" 
          alt="Modern food delivery icon with utensil and delivery bag in gradient colors"
          className="w-7 h-7"
        />
      ),
      active: false
    },
    {
      name: "Package",
      icon: (
        <img 
          src="{`${process.env.SUPABASE_URL}/api/images/${imageId}`}" 
          alt="Modern package delivery icon with box and shipping label in gradient design"
          className="w-7 h-7"
        />
      ),
      active: false
    },
    {
      name: "Reserve",
      icon: (
        <img 
          src="{`${process.env.SUPABASE_URL}/api/images/${imageId}`}" 
          alt="Modern reserve rides icon with calendar and clock in gradient design"
          className="w-7 h-7"
        />
      ),
      active: false
    }
  ];

  return (
    <nav className={`bg-white border-t border-gray-200 p-4 flex justify-around shadow-lg ${className}`}>
      {navItems.map((item) => (
        <button
          key={item.name}
          className={`flex flex-col items-center transition-all duration-200 ${
            item.active 
              ? "text-black transform scale-105" 
              : "text-gray-400 hover:text-gray-600"
          }`}
        >
          <div className={`p-2 rounded-lg ${item.active ? "bg-blue-50" : ""}`}>
            {item.icon}
          </div>
          <span className={`text-xs mt-2 font-medium ${item.active ? "font-semibold" : ""}`}>
            {item.name}
          </span>
        </button>
      ))}
    </nav>
  );
}