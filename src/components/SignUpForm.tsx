import React from "react";
import { ArrowRight } from "lucide-react";

interface SignUpFormProps {
  formData: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    city: string;
    vehicle: string;
  };
  handleInputChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
  handleSubmit: (e: React.FormEvent) => void;
}

const SignUpForm: React.FC<SignUpFormProps> = ({ formData, handleInputChange, handleSubmit }) => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Ready to start earning?
            </h2>
            <p className="text-lg text-gray-600">
              Join thousands of drivers already making money with Uber
            </p>
          </div>

          <div className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-3xl p-8 shadow-2xl">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="firstName" className="block text-white font-medium mb-2">
                    First name
                  </label>
                  <input
                    type="text"
                    id="firstName"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-blue-300 focus:ring-2 focus:ring-white focus:border-white bg-blue-500 text-white placeholder-blue-200"
                    placeholder="Enter your first name"
                  />
                </div>
                <div>
                  <label htmlFor="lastName" className="block text-white font-medium mb-2">
                    Last name
                  </label>
                  <input
                    type="text"
                    id="lastName"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-blue-300 focus:ring-2 focus:ring-white focus:border-white bg-blue-500 text-white placeholder-blue-200"
                    placeholder="Enter your last name"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="block text-white font-medium mb-2">
                  Email address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 rounded-xl border border-blue-300 focus:ring-2 focus:ring-white focus:border-white bg-blue-500 text-white placeholder-blue-200"
                  placeholder="your.email@example.com"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-white font-medium mb-2">
                  Phone number
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 rounded-xl border border-blue-300 focus:ring-2 focus:ring-white focus:border-white bg-blue-500 text-white placeholder-blue-200"
                  placeholder="(555) 123-4567"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="city" className="block text-white font-medium mb-2">
                    City
                  </label>
                  <input
                    type="text"
                    id="city"
                    name="city"
                    value={formData.city}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-blue-300 focus:ring-2 focus:ring-white focus:border-white bg-blue-500 text-white placeholder-blue-200"
                    placeholder="Enter your city"
                  />
                </div>
                <div>
                  <label htmlFor="vehicle" className="block text-white font-medium mb-2">
                    Vehicle type
                  </label>
                  <select
                    id="vehicle"
                    name="vehicle"
                    value={formData.vehicle}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-blue-300 focus:ring-2 focus:ring-white focus:border-white bg-blue-500 text-white"
                  >
                    <option value="" className="text-gray-600">Select vehicle type</option>
                    <option value="sedan" className="text-gray-600">Sedan</option>
                    <option value="suv" className="text-gray-600">SUV</option>
                    <option value="luxury" className="text-gray-600">Luxury</option>
                    <option value="hybrid" className="text-gray-600">Hybrid/Electric</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-white text-blue-600 py-4 px-6 rounded-xl font-semibold hover:bg-gray-100 transition-colors flex items-center justify-center"
              >
                Start driving today
                <ArrowRight className="ml-2 h-5 w-5" />
              </button>

              <p className="text-blue-200 text-sm text-center">
                By clicking "Start driving today", you agree to our Terms and Privacy Policy
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SignUpForm;