import React from "react";
import { DollarSign, Clock, Shield, Users } from "lucide-react";

const Benefits: React.FC = () => {
  const benefits = [
    {
      icon: <DollarSign className="h-8 w-8" />,
      title: "Competitive Earnings",
      description: "Earn up to $35 per hour with surge pricing and tips",
      color: "text-green-500",
      bgColor: "bg-green-100"
    },
    {
      icon: <Clock className="h-8 w-8" />,
      title: "Flexible Schedule",
      description: "Drive full-time, part-time, or whenever you need extra income",
      color: "text-blue-500",
      bgColor: "bg-blue-100"
    },
    {
      icon: <Shield className="h-8 w-8" />,
      title: "24/7 Support",
      description: "Round-the-clock support and insurance coverage for every trip",
      color: "text-purple-500",
      bgColor: "bg-purple-100"
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: "Community",
      description: "Join a network of thousands of drivers across the country",
      color: "text-orange-500",
      bgColor: "bg-orange-100"
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Why choose Uber?
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            We provide everything you need to succeed as a driver partner
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => (
            <div key={index} className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
              <div className={`${benefit.bgColor} ${benefit.color} w-16 h-16 rounded-2xl flex items-center justify-center mb-6`}>
                {benefit.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">{benefit.title}</h3>
              <p className="text-gray-600 leading-relaxed">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Benefits;