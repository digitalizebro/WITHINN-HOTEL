import { useEffect, useState } from 'react';

const Hero = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: 'url(https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg?auto=compress&cs=tinysrgb&w=1920)',
        }}
      >
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      <div
        className={`relative z-10 text-center text-white px-4 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <h1 className="text-5xl md:text-7xl font-serif mb-4 leading-tight">
          Your Comfortable Stay<br />in Yeshwanthpur
        </h1>
        <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto font-light">
          A peaceful boutique hotel near railway station, ISKCON & JP Park
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => scrollToSection('contact')}
            className="bg-[#2EB8B0] text-white px-8 py-4 rounded-full text-lg hover:bg-[#26a69e] transition-all duration-300 hover:shadow-2xl hover:scale-105"
          >
            Book Now
          </button>
          <button
            onClick={() => scrollToSection('rooms')}
            className="bg-white text-gray-800 px-8 py-4 rounded-full text-lg hover:bg-gray-100 transition-all duration-300 hover:shadow-2xl hover:scale-105"
          >
            View Rooms
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
