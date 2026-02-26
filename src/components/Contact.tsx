import { useState } from 'react';
import { Mail, Phone, Instagram, ExternalLink, Calendar, Users } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    checkin: '',
    checkout: '',
    guests: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = `Hi, I would like to book a room.\n\nName: ${formData.name}\nPhone: ${formData.phone}\nCheck-in: ${formData.checkin}\nCheck-out: ${formData.checkout}\nGuests: ${formData.guests}\nMessage: ${formData.message}`;
    const whatsappUrl = `https://wa.me/917760524738?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif text-gray-900 mb-4">
            Get in Touch
          </h2>
          <div className="w-24 h-1 bg-[#2EB8B0] mx-auto mb-4"></div>
          <p className="text-gray-600 max-w-2xl mx-auto">
            We're here to help you plan your perfect stay
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <h3 className="text-2xl font-serif mb-6">Contact Information</h3>

            <div className="space-y-6 mb-8">
              <a
                href="mailto:withinnhotel@gmail.com"
                className="flex items-center space-x-4 text-gray-700 hover:text-[#2EB8B0] transition-colors group"
              >
                <div className="w-12 h-12 bg-[#2EB8B0]/10 rounded-full flex items-center justify-center group-hover:bg-[#2EB8B0] transition-colors">
                  <Mail className="text-[#2EB8B0] group-hover:text-white transition-colors" size={20} />
                </div>
                <div>
                  <p className="font-semibold">Email</p>
                  <p>withinnhotel@gmail.com</p>
                </div>
              </a>

              <a
                href="https://wa.me/917760524738"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-4 text-gray-700 hover:text-[#2EB8B0] transition-colors group"
              >
                <div className="w-12 h-12 bg-[#2EB8B0]/10 rounded-full flex items-center justify-center group-hover:bg-[#2EB8B0] transition-colors">
                  <Phone className="text-[#2EB8B0] group-hover:text-white transition-colors" size={20} />
                </div>
                <div>
                  <p className="font-semibold">WhatsApp</p>
                  <p>+91 77605 24738</p>
                </div>
              </a>

              <a
                href="https://www.instagram.com/withinnhotel"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-4 text-gray-700 hover:text-[#2EB8B0] transition-colors group"
              >
                <div className="w-12 h-12 bg-[#2EB8B0]/10 rounded-full flex items-center justify-center group-hover:bg-[#2EB8B0] transition-colors">
                  <Instagram className="text-[#2EB8B0] group-hover:text-white transition-colors" size={20} />
                </div>
                <div>
                  <p className="font-semibold">Instagram</p>
                  <p>@withinnhotel</p>
                </div>
              </a>

              <a
                href="https://www.makemytrip.com/hotels/withinn_hotel-details-bangalore.html"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-4 text-gray-700 hover:text-[#2EB8B0] transition-colors group"
              >
                <div className="w-12 h-12 bg-[#2EB8B0]/10 rounded-full flex items-center justify-center group-hover:bg-[#2EB8B0] transition-colors">
                  <ExternalLink className="text-[#2EB8B0] group-hover:text-white transition-colors" size={20} />
                </div>
                <div>
                  <p className="font-semibold">Book on MakeMyTrip</p>
                  <p className="text-sm">Visit our listing</p>
                </div>
              </a>
            </div>

            <div className="rounded-xl overflow-hidden shadow-lg h-64">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.0!2d77.56!3d13.02!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTPCsDAxJzEyLjAiTiA3N8KwMzMnMzYuMCJF!5e0!3m2!1sen!2sin!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                title="Withinn Hotel Location"
              ></iframe>
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-serif mb-6">Book Your Stay</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-gray-700 font-medium mb-2">Name</label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#2EB8B0] transition-colors"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-2">Phone</label>
                <input
                  type="tel"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#2EB8B0] transition-colors"
                  placeholder="Your phone number"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-700 font-medium mb-2">Check-in</label>
                  <input
                    type="date"
                    name="checkin"
                    required
                    value={formData.checkin}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#2EB8B0] transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-medium mb-2">Check-out</label>
                  <input
                    type="date"
                    name="checkout"
                    required
                    value={formData.checkout}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#2EB8B0] transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-2">Number of Guests</label>
                <input
                  type="number"
                  name="guests"
                  required
                  min="1"
                  value={formData.guests}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#2EB8B0] transition-colors"
                  placeholder="Number of guests"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-2">Message</label>
                <textarea
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#2EB8B0] transition-colors resize-none"
                  placeholder="Any special requests or questions?"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-[#2EB8B0] text-white py-4 rounded-full font-semibold hover:bg-[#26a69e] transition-all duration-300 hover:shadow-lg"
              >
                Send Booking Request
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
