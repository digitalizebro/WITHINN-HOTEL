import { MapPin, Train, Church, Trees, School } from 'lucide-react';

const NearbyAttractions = () => {
  const attractions = [
    { icon: Train, name: 'Yeshwanthpur Railway Station', distance: '2 km' },
    { icon: Church, name: 'ISKCON Temple', distance: '3 km' },
    { icon: Trees, name: 'Sankey Tank Park', distance: '4 km' },
    { icon: Trees, name: 'JP Park', distance: '750 m' },
    { icon: School, name: 'IISC', distance: '750 m' },
    { icon: School, name: 'M.S Ramaiah Institute', distance: '1 km' },
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif text-gray-900 mb-4">
            Nearby Attractions
          </h2>
          <div className="w-24 h-1 bg-[#2EB8B0] mx-auto mb-4"></div>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Perfectly located near major landmarks and destinations
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {attractions.map((attraction, idx) => (
            <div
              key={idx}
              className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
            >
              <div className="flex items-center space-x-4">
                <div className="w-14 h-14 bg-[#2EB8B0]/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <attraction.icon className="text-[#2EB8B0]" size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">{attraction.name}</h3>
                  <p className="text-[#2EB8B0] font-medium">{attraction.distance}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NearbyAttractions;
