import { User, Menu } from "lucide-react";

interface HeaderProps {
  className?: string;
}

export default function Header({ className = "" }: HeaderProps) {
  return (
    <header className={`bg-black text-white p-5 flex justify-between items-center sticky top-0 z-50 shadow-md ${className}`}>
      <div className="flex items-center space-x-3">
        <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
          <span className="text-black font-bold text-lg">U</span>
        </div>
        <h1 className="text-2xl font-bold">Uber</h1>
      </div>
      <div className="flex items-center space-x-5">
        <button className="p-2 hover:bg-gray-800 rounded-full transition-colors">
          <User className="w-6 h-6" />
        </button>
        <button className="p-2 hover:bg-gray-800 rounded-full transition-colors">
          <Menu className="w-6 h-6" />
        </button>
      </div>
    </header>
  );
}