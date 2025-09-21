import { MapPin, X } from "lucide-react";

interface LocationInputProps {
  type: "pickup" | "destination";
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
}

export default function LocationInput({ type, value, onChange, placeholder }: LocationInputProps) {
  const dotColor = type === "pickup" ? "bg-green-500" : "bg-red-500";
  
  return (
    <div className="flex items-center bg-white p-4 rounded-xl border border-gray-200 shadow-sm hover:border-gray-300 transition-colors">
      <div className={`w-3 h-3 ${dotColor} rounded-full mr-4`}></div>
      <input
        type="text"
        placeholder={placeholder}
        className="bg-transparent flex-1 outline-none text-gray-800 placeholder-gray-500 text-lg"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      {value && (
        <button
          onClick={() => onChange('')}
          className="p-1 hover:bg-gray-100 rounded-full transition-colors ml-2"
        >
          <X className="w-4 h-4 text-gray-400" />
        </button>
      )}
      <MapPin className="w-5 h-5 text-gray-400 ml-2" />
    </div>
  );
}