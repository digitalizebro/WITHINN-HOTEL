import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      name: 'Rajesh Kumar',
      rating: 5,
      text: 'Excellent location near the railway station. The rooms are clean and comfortable. Staff is very friendly and helpful. Highly recommended for business travelers.',
    },
    {
      name: 'Priya Sharma',
      rating: 5,
      text: 'We had a wonderful stay with our family. The rooms are spacious and well-maintained. The location is perfect for visiting ISKCON temple. Will definitely come back!',
    },
    {
      name: 'Amit Patel',
      rating: 4,
      text: 'Great value for money. Clean rooms, good amenities, and convenient location. The staff went out of their way to make our stay comfortable.',
    },
    {
      name: 'Sneha Reddy',
      rating: 5,
      text: 'Perfect for a weekend getaway. The hotel is peaceful and well-located. Close to parks and temples. The room service was prompt and the food was delicious.',
    },
  ];

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    const interval = setInterval(nextTestimonial, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif text-gray-900 mb-4">
            Guest Reviews
          </h2>
          <div className="w-24 h-1 bg-[#2EB8B0] mx-auto mb-4"></div>
          <p className="text-gray-600">
            What our guests say about their experience
          </p>
        </div>

        <div className="relative bg-white rounded-2xl shadow-xl p-8 md:p-12">
          <div className="text-center">
            <div className="flex justify-center mb-4">
              {[...Array(testimonials[currentIndex].rating)].map((_, idx) => (
                <Star key={idx} className="text-yellow-400 fill-current" size={24} />
              ))}
            </div>
            <p className="text-xl text-gray-700 mb-6 italic leading-relaxed">
              "{testimonials[currentIndex].text}"
            </p>
            <p className="text-lg font-semibold text-gray-900">
              {testimonials[currentIndex].name}
            </p>
          </div>

          <button
            onClick={prevTestimonial}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white rounded-full p-2 shadow-lg hover:bg-gray-50 transition-colors"
          >
            <ChevronLeft className="text-gray-700" size={24} />
          </button>
          <button
            onClick={nextTestimonial}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white rounded-full p-2 shadow-lg hover:bg-gray-50 transition-colors"
          >
            <ChevronRight className="text-gray-700" size={24} />
          </button>

          <div className="flex justify-center mt-8 space-x-2">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  idx === currentIndex ? 'bg-[#2EB8B0] w-8' : 'bg-gray-300'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
