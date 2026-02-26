import { Instagram, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          <div>
            <div className="flex items-center mb-4">
              <div className="text-2xl font-bold text-[#2EB8B0]">WITHINN</div>
              <div className="ml-2 text-sm text-gray-400">HOTEL</div>
            </div>
            <p className="text-gray-400 mb-4">
              Comfort Within. Stay Refined.
            </p>
            <p className="text-gray-400 text-sm">
              Your peaceful retreat in the heart of Yeshwanthpur, Bangalore.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {['Home', 'About', 'Rooms', 'Gallery', 'Contact'].map((item) => (
                <li key={item}>
                  <button
                    onClick={() => scrollToSection(item.toLowerCase())}
                    className="text-gray-400 hover:text-[#2EB8B0] transition-colors"
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Amenities</h3>
            <ul className="space-y-2 text-gray-400">
              <li>Free Wi-Fi</li>
              <li>Air Conditioning</li>
              <li>Restaurant (Halal)</li>
              <li>24-Hour Reception</li>
              <li>Parking</li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Contact</h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="mailto:withinnhotel@gmail.com"
                  className="flex items-center text-gray-400 hover:text-[#2EB8B0] transition-colors"
                >
                  <Mail size={18} className="mr-2" />
                  withinnhotel@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/917760524738"
                  className="flex items-center text-gray-400 hover:text-[#2EB8B0] transition-colors"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Phone size={18} className="mr-2" />
                  +91 77605 24738
                </a>
              </li>
              <li className="flex items-start text-gray-400">
                <MapPin size={18} className="mr-2 mt-1 flex-shrink-0" />
                <span>Yeshwanthpur, Bangalore</span>
              </li>
            </ul>

            <div className="flex space-x-4 mt-4">
              <a
                href="https://www.instagram.com/withinnhotel"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-[#2EB8B0] transition-colors"
              >
                <Instagram size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-gray-400 text-sm">
          <p>© 2026 Withinn Hotel. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
