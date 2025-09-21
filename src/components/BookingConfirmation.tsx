import { MapPin, Clock, Phone, MessageCircle } from "lucide-react";

interface BookingConfirmationProps {
  className?: string;
}

export default function BookingConfirmation({ className = "" }: BookingConfirmationProps) {
  return (
    <div className={`w-full md:w-96 bg-white p-6 overflow-y-auto shadow-lg ${className}`}>
      <div className="text-center">
        {/* Animated Confirmation */}
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <div className="w-12 h-12 bg-green-500 rounded-full animate-pulse"></div>
        </div>
        
        <h2 className="text-3xl font-bold mb-3 text-gray-900">Ride Confirmed!</h2>
        <p className="text-gray-600 mb-8 text-lg">
          Your driver will arrive in approximately <span className="font-semibold">5 minutes</span>
        </p>
        
        {/* Ride Details Card */}
        <div className="bg-gray-50 p-6 rounded-2xl mb-8 border border-gray-200">
          <div className="flex justify-between items-center mb-4">
            <span className="font-bold text-xl text-gray-900">UberX</span>
            <span className="font-bold text-xl text-gray-900">$12.50</span>
          </div>
          
          <div className="space-y-3">
            <div className="flex items-center text-gray-600">
              <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
              <span>123 Main Street, Downtown</span>
            </div>
            
            <div className="flex items-center text-gray-600">
              <div className="w-3 h-3 bg-red-500 rounded-full mr-3"></div>
              <span>456 Oak Avenue, Uptown</span>
            </div>
            
            <div className="flex items-center text-sm text-gray-500 pt-3 border-t border-gray-200">
              <Clock className="w-4 h-4 mr-2" />
              <span>Estimated 15 min • 4.2 miles</span>
            </div>
          </div>
        </div>

        {/* Driver Info */}
        <div className="bg-white p-5 rounded-2xl border border-gray-200 mb-8 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <img 
                src="{`${process.env.SUPABASE_URL}/api/images/${imageId}`}" 
                alt="Driver David M. wearing a smile and professional attire in his vehicle"
                className="w-16 h-16 rounded-2xl mr-4"
              />
              <div>
                <div className="font-bold text-gray-900">David M.</div>
                <div className="text-sm text-gray-500">Toyota Camry • ABC123</div>
                <div className="flex items-center text-sm text-yellow-600 mt-1">
                  <span className="text-lg">⭐</span>
                  <span className="ml-1">4.92 (256 rides)</span>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Buttons */}
          <div className="flex space-x-3 mt-4">
            <button className="flex-1 bg-gray-100 text-gray-700 py-3 rounded-xl font-semibold flex items-center justify-center hover:bg-gray-200 transition-colors">
              <Phone className="w-5 h-5 mr-2" />
              Call
            </button>
            <button className="flex-1 bg-gray-100 text-gray-700 py-3 rounded-xl font-semibold flex items-center justify-center hover:bg-gray-200 transition-colors">
              <MessageCircle className="w-5 h-5 mr-2" />
              Message
            </button>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">
          <button className="w-full bg-black text-white py-4 rounded-xl font-semibold text-lg hover:bg-gray-800 transition-colors">
            Track driver
          </button>
          <button className="w-full border-2 border-gray-300 text-gray-700 py-4 rounded-xl font-semibold text-lg hover:bg-gray-50 transition-colors">
            Cancel ride
          </button>
        </div>
      </div>
    </div>
  );
}