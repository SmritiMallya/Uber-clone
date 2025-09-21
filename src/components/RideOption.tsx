import { Car, Clock, Users } from "lucide-react";

interface RideOption {
  id: string;
  name: string;
  price: string;
  time: string;
  capacity: string;
  imageDesc: string;
}

interface RideOptionProps {
  ride: RideOption;
  isSelected: boolean;
  onClick: () => void;
}

export default function RideOption({ ride, isSelected, onClick }: RideOptionProps) {
  return (
    <div
      className={`flex items-center p-4 rounded-xl cursor-pointer transition-all duration-200 ${
        isSelected
          ? "bg-blue-50 border-2 border-blue-500 shadow-md"
          : "bg-white border border-gray-200 hover:border-gray-300 hover:shadow-sm"
      }`}
      onClick={onClick}
    >
      <div className="w-14 h-14 bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl mr-4 flex items-center justify-center">
        <Car className="w-7 h-7 text-gray-600" />
      </div>
      <div className="flex-1">
        <div className="font-semibold text-gray-900">{ride.name}</div>
        <div className="flex items-center text-sm text-gray-500 mt-1">
          <Clock className="w-4 h-4 mr-1" />
          <span>{ride.time}</span>
          <Users className="w-4 h-4 ml-3 mr-1" />
          <span>{ride.capacity} seats</span>
        </div>
      </div>
      <div className="font-bold text-lg text-gray-900">{ride.price}</div>
    </div>
  );
}