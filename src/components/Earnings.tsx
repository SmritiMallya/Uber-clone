import React from "react";

const Earnings: React.FC = () => {
  return (
    <section className="py-20 bg-gradient-to-r from-gray-50 to-blue-50">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center justify-between">
          <div className="lg:w-1/2 mb-12 lg:mb-0">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              See your earning potential
            </h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Our earnings calculator helps you estimate how much you could make 
              driving with Uber in your city. Many drivers earn between $800-$1,200 
              per week with flexible hours.
            </p>
            
            <div className="bg-white p-6 rounded-2xl shadow-lg">
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Estimated weekly earnings</h3>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-gray-600">Based on 30 hours/week</span>
                  <span className="text-2xl font-bold text-green-600">$800 - $1,200</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div 
                    className="bg-gradient-to-r from-green-400 to-green-600 h-3 rounded-full transition-all duration-1000"
                    style={{width: '75%'}}
                  ></div>
                </div>
                <div className="flex justify-between text-sm text-gray-500 mt-2">
                  <span>$0</span>
                  <span>$2,000</span>
                </div>
              </div>
              
              <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 px-6 rounded-xl font-semibold transition-colors">
                Calculate your earnings
              </button>
            </div>
          </div>
          
          <div className="lg:w-1/2 lg:pl-12">
            <div className="relative">
              <div className="absolute -inset-4 bg-blue-100 rounded-3xl rotate-3"></div>
              <img 
                src="{`${process.env.SUPABASE_URL}/api/images/${imageId}`}" 
                alt="Modern smartphone displaying Uber driver app with earnings dashboard and analytics" 
                className="relative rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Earnings;