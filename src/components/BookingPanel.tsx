import { useState } from "react";
import { MapPin } from "lucide-react";
import LocationInput from "./LocationInput";
import RideOption from "./RideOption";
import BookingConfirmation from "./BookingConfirmation";

interface RideOption {
  id: string;
  name: string;
  price: string;
  time: string;
  capacity: string;
  imageDesc: string;
}

interface BookingPanelProps {
  className?: string;
}

export default function BookingPanel({ className = "" }: BookingPanelProps) {
  const [pickupLocation, setPickupLocation] = useState("");
  const [destination, setDestination] = useState("");
  const [selectedRide, setSelectedRide] = useState("uberX");
  const [isBookingConfirmed, setIsBookingConfirmed] = useState(false);

  const rideOptions: RideOption[] = [
    {
      id: "uberX",
      name: "UberX",
      price: "$12.50",
      time: "5 min",
      capacity: "4",
      imageDesc: "Standard UberX vehicle with comfortable seating for up to 4 passengers"
    },
    {
      id: "uberComfort",
      name: "Uber Comfort",
      price: "$17.25",
      time: "7 min",
      capacity: "4",
      imageDesc: "Premium Uber Comfort vehicle with extra legroom and newer cars"
    },
    {
      id: "uberBlack",
      name: "Uber Black",
      price: "$24.75",
      time: "3 min",
      capacity: "4",
      imageDesc: "Luxury Uber Black vehicle with professional driver in black attire"
    }
  ];

  const handleBookRide = () => {
    setIsBookingConfirmed(true);
  };

  if (isBookingConfirmed) {
    return <BookingConfirmation className={className} />;
  }

  return (
    <div className={`w-full md:w-96 bg-white p-6 overflow-y-auto shadow-lg ${className}`}>
      <div className="mb-8">
        <h2 className="text-3xl font-bold mb-6 text-gray-900">Where to?</h2>
        
        {/* Location Inputs */}
        <div className="space-y-4">
          <LocationInput
            type="pickup"
            value={pickupLocation}
            onChange={setPickupLocation}
            placeholder="Enter pickup location"
          />
          
          <LocationInput
            type="destination"
            value={destination}
            onChange={setDestination}
            placeholder="Enter destination"
          />
        </div>
      </div>

      {/* Ride Options */}
      <div className="mb-8">
        <h3 className="font-semibold mb-4 text-lg text-gray-800">Choose a ride</h3>
        <div className="space-y-4">
          {rideOptions.map((ride) => (
            <RideOption
              key={ride.id}
              ride={ride}
              isSelected={selectedRide === ride.id}
              onClick={() => setSelectedRide(ride.id)}
            />
          ))}
        </div>
      </div>

      {/* Confirm Ride Button */}
      <button
        className="w-full bg-black text-white py-4 rounded-xl font-semibold text-lg hover:bg-gray-800 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
        onClick={handleBookRide}
        disabled={!pickupLocation || !destination}
      >
        Confirm {rideOptions.find(r => r.id === selectedRide)?.name}
      </button>

      {/* Recent Locations */}
      <div className="mt-8">
        <h4 className="font-medium mb-3 text-gray-700">Recent locations</h4>
        <div className="space-y-2">
          <div className="flex items-center p-3 rounded-lg hover:bg-gray-50 cursor-pointer">
            <MapPin className="w-5 h-5 text-gray-400 mr-3" />
            <span className="text-gray-700">Home</span>
          </div>
          <div className="flex items-center p-3 rounded-lg hover:bg-gray-50 cursor-pointer">
            <MapPin className="w-5 h-5 text-gray-400 mr-3" />
            <span className="text-gray-700">Work</span>
          </div>
        </div>
      </div>
    </div>
  );
}