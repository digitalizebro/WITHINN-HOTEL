import { Clock, CheckCircle } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif text-gray-900 mb-4">
            About Withinn Hotel
          </h2>
          <div className="w-24 h-1 bg-[#2EB8B0] mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              Withinn Hotel offers a comfortable and convenient stay in the heart of Yeshwanthpur, Bangalore.
              Located just minutes from Yeshwanthpur Railway Station, ISKCON Temple, IISC, and JP Park,
              the hotel blends modern amenities with a warm and welcoming atmosphere.
            </p>
            <p className="text-lg text-gray-700 mb-8 leading-relaxed">
              Ideal for business travelers, families, and couples, our rooms are thoughtfully designed with
              air-conditioning, en-suite bathrooms, Wi-Fi, and flat-screen TVs to ensure a pleasant stay.
            </p>

            <div className="flex flex-col sm:flex-row gap-6">
              <div className="flex items-start space-x-3">
                <Clock className="text-[#2EB8B0] flex-shrink-0 mt-1" size={24} />
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Check-in</h3>
                  <p className="text-gray-600">12:00 PM</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Clock className="text-[#2EB8B0] flex-shrink-0 mt-1" size={24} />
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Check-out</h3>
                  <p className="text-gray-600">11:00 AM</p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {[
              'https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg?auto=compress&cs=tinysrgb&w=800',
              'https://images.pexels.com/photos/271619/pexels-photo-271619.jpeg?auto=compress&cs=tinysrgb&w=800',
              'https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&cs=tinysrgb&w=800',
              'https://images.pexels.com/photos/271639/pexels-photo-271639.jpeg?auto=compress&cs=tinysrgb&w=800',
            ].map((img, idx) => (
              <div
                key={idx}
                className="relative overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-all duration-300 group"
              >
                <img
                  src={img}
                  alt={`Hotel ${idx + 1}`}
                  className="w-full h-48 object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
