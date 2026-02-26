import { Wifi, Tv, Wind, Droplets, Mountain, Home } from 'lucide-react';

const Rooms = () => {
  const rooms = [
    {
      title: 'Standard Room',
      image: 'https://images.pexels.com/photos/262048/pexels-photo-262048.jpeg?auto=compress&cs=tinysrgb&w=800',
      features: [
        { icon: Wind, text: 'Air Conditioning' },
        { icon: Tv, text: 'Flat Screen TV' },
        { icon: Wifi, text: 'Free Wi-Fi' },
        { icon: Droplets, text: 'En-suite Bathroom' },
        { icon: Home, text: 'Comfortable Bedding' },
      ],
    },
    {
      title: 'Deluxe Room',
      image: 'https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg?auto=compress&cs=tinysrgb&w=800',
      features: [
        { icon: Home, text: 'Larger space' },
        { icon: Mountain, text: 'Private Balcony' },
        { icon: Home, text: 'Iron & Toiletries' },
        { icon: Droplets, text: 'Mineral Water (chargeable)' },
        { icon: Wifi, text: 'All Standard Amenities' },
      ],
    },
    {
      title: 'Suite Room',
      image: 'https://images.pexels.com/photos/1743231/pexels-photo-1743231.jpeg?auto=compress&cs=tinysrgb&w=800',
      features: [
        { icon: Home, text: 'Separate Living Area' },
        { icon: Home, text: 'Sofa Seating' },
        { icon: Home, text: 'Kitchen Area with Sink' },
        { icon: Home, text: 'Ideal for families' },
        { icon: Wifi, text: 'Premium Amenities' },
      ],
    },
  ];

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="rooms" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif text-gray-900 mb-4">
            Our Rooms
          </h2>
          <div className="w-24 h-1 bg-[#2EB8B0] mx-auto mb-4"></div>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Choose from our thoughtfully designed rooms to suit your needs
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {rooms.map((room, idx) => (
            <div
              key={idx}
              className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group"
            >
              <div className="relative overflow-hidden h-64">
                <img
                  src={room.image}
                  alt={room.title}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-serif text-gray-900 mb-4">{room.title}</h3>
                <ul className="space-y-3 mb-6">
                  {room.features.map((feature, featureIdx) => (
                    <li key={featureIdx} className="flex items-center text-gray-700">
                      <feature.icon className="text-[#2EB8B0] mr-3 flex-shrink-0" size={18} />
                      <span>{feature.text}</span>
                    </li>
                  ))}
                </ul>
                <button
                  onClick={scrollToContact}
                  className="w-full bg-[#2EB8B0] text-white py-3 rounded-full hover:bg-[#26a69e] transition-all duration-300 hover:shadow-lg"
                >
                  Enquire Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Rooms;
