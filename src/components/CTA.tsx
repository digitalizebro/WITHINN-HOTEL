import { MessageCircle } from 'lucide-react';

const CTA = () => {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const openWhatsApp = () => {
    window.open('https://wa.me/917760524738', '_blank');
  };

  return (
    <section className="py-20 bg-gradient-to-r from-[#2EB8B0] to-[#26a69e] text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl md:text-5xl font-serif mb-6">
          Experience Comfort Within
        </h2>
        <p className="text-xl mb-8 opacity-90">
          Book your stay today and discover the perfect blend of comfort and convenience
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={scrollToContact}
            className="bg-white text-[#2EB8B0] px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-100 transition-all duration-300 hover:shadow-2xl hover:scale-105"
          >
            Book Your Stay Now
          </button>
          <button
            onClick={openWhatsApp}
            className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-white hover:text-[#2EB8B0] transition-all duration-300 hover:shadow-2xl hover:scale-105 flex items-center justify-center gap-2"
          >
            <MessageCircle size={24} />
            WhatsApp Us
          </button>
        </div>
      </div>
    </section>
  );
};

export default CTA;
