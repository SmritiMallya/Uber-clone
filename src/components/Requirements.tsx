import React from "react";
import { User, Car, FileText, CheckCircle } from "lucide-react";

const Requirements: React.FC = () => {
  const requirements = [
    {
      icon: <User className="h-6 w-6" />,
      title: "Driver Requirements",
      items: [
        "Minimum 21 years old",
        "1+ year of driving experience",
        "Valid driver's license",
        "Clean driving record"
      ]
    },
    {
      icon: <Car className="h-6 w-6" />,
      title: "Vehicle Requirements",
      items: [
        "4-door vehicle in excellent condition",
        "2007 model or newer",
        "Valid insurance and registration",
        "No commercial branding"
      ]
    },
    {
      icon: <FileText className="h-6 w-6" />,
      title: "Documentation",
      items: [
        "Proof of insurance",
        "Vehicle registration",
        "Driver's license",
        "Background check approval"
      ]
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Ready to start driving?
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Here's what you'll need to get started with Uber
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {requirements.map((requirement, index) => (
            <div key={index} className="bg-gradient-to-br from-blue-50 to-indigo-50 p-8 rounded-2xl border border-blue-100">
              <div className="flex items-center mb-6">
                <div className="bg-blue-600 text-white p-3 rounded-xl mr-4">
                  {requirement.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900">{requirement.title}</h3>
              </div>
              
              <ul className="space-y-4">
                {requirement.items.map((item, itemIndex) => (
                  <li key={itemIndex} className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-1 mr-3 flex-shrink-0" />
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="bg-blue-600 hover:bg-blue-700 text-white py-4 px-8 rounded-full font-semibold transition-colors shadow-lg">
            Check your eligibility
          </button>
        </div>
      </div>
    </section>
  );
};

export default Requirements;