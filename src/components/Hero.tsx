import React from "react";

const Hero: React.FC = () => {
  return (
    <section className="bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 text-white py-20">
      <div className="container mx-auto px-4 flex flex-col md:flex-row items-center">
        <div className="md:w-1/2 mb-12 md:mb-0">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
            Drive when you want,
            <br />
            <span className="text-blue-200">earn what you need</span>
          </h2>
          <p className="text-lg text-blue-100 mb-8 leading-relaxed">
            Flexible hours, weekly payments, and complete control over your schedule. 
            Join thousands of drivers earning on their own terms.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="bg-white text-blue-900 py-4 px-8 rounded-full font-semibold hover:bg-blue-50 transition-colors shadow-lg">
              Start driving today
            </button>
            <button className="border-2 border-white text-white py-4 px-8 rounded-full font-semibold hover:bg-white hover:text-blue-900 transition-colors">
              Learn more
            </button>
          </div>
        </div>
        <div className="md:w-1/2">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-transparent rounded-2xl"></div>
            <img 
              src="{`${process.env.SUPABASE_URL}/api/images/${imageId}`}" 
              alt="Modern car interior with smartphone showing Uber driver app interface" 
              className="rounded-2xl shadow-2xl relative z-10"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;