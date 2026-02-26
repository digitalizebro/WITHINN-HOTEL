import { Wifi, Wind, UtensilsCrossed, Phone, Clock, Zap, Shield, Car, Droplets, Plane, Accessibility, Home, Baby } from 'lucide-react';

const Amenities = () => {
  const amenities = [
    { icon: Wifi, text: 'Free Wi-Fi' },
    { icon: Wind, text: 'Air Conditioning' },
    { icon: UtensilsCrossed, text: 'Restaurant (Halal)' },
    { icon: Phone, text: 'Room Service' },
    { icon: Clock, text: '24-Hour Reception' },
    { icon: Home, text: 'Elevator/Lift' },
    { icon: Zap, text: 'Power Backup Generator' },
    { icon: Shield, text: 'CCTV Security' },
    { icon: Car, text: 'Parking' },
    { icon: Droplets, text: 'Laundry Service' },
    { icon: Plane, text: 'Airport Transfers (Paid)' },
    { icon: Accessibility, text: 'Wheelchair Accessible' },
    { icon: Home, text: 'Kitchens in Select Rooms' },
    { icon: Baby, text: 'Child Friendly' },
  ];

  return (
    <section id="amenities" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif text-gray-900 mb-4">
            Amenities
          </h2>
          <div className="w-24 h-1 bg-[#2EB8B0] mx-auto mb-4"></div>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Everything you need for a comfortable and convenient stay
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-8">
          {amenities.map((amenity, idx) => (
            <div
              key={idx}
              className="flex flex-col items-center text-center group cursor-pointer transform hover:-translate-y-2 transition-all duration-300"
            >
              <div className="w-16 h-16 bg-[#2EB8B0]/10 rounded-full flex items-center justify-center mb-3 group-hover:bg-[#2EB8B0] transition-colors duration-300">
                <amenity.icon className="text-[#2EB8B0] group-hover:text-white transition-colors duration-300" size={28} />
              </div>
              <p className="text-sm text-gray-700 font-medium">{amenity.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Amenities;
