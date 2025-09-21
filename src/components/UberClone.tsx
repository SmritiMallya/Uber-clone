import Header from "./Title";
import MapSection from "./MapSection";
import BookingPanel from "./BookingPanel";
import BottomNavigation from "./BottomNavigation";

export default function UberClone() {
  return (
    <div className="flex flex-col h-screen bg-white">
      <Header />
      
      <div className="flex flex-1 overflow-hidden">
        <MapSection className="flex-1" />
        <BookingPanel className="flex-shrink-0" />
      </div>

      <BottomNavigation />
    </div>
  );
}