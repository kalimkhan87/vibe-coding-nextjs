import Link from "next/link";
import { themeColors } from "@/lib/theme";

type Service = {
  id: number;
  name: string;
  description: string;
  icon: string;
};

type Testimonial = {
  id: number;
  name: string;
  comment: string;
  rating: number;
};

export default function Home() {
  const services: Service[] = [
    {
      id: 1,
      name: "General Dentistry",
      description: "Comprehensive dental care including cleanings, fillings, and routine check-ups.",
      icon: "🦷"
    },
    {
      id: 2,
      name: "Cosmetic Dentistry",
      description: "Enhance your smile with whitening, veneers, and cosmetic procedures.",
      icon: "✨"
    },
    {
      id: 3,
      name: "Orthodontics",
      description: "Straighten your teeth with braces, Invisalign, and other alignment treatments.",
      icon: "🦷"
    },
    {
      id: 4,
      name: "Oral Surgery",
      description: "Expert surgical procedures including extractions and implants.",
      icon: "🔧"
    }
  ];

  const testimonials: Testimonial[] = [
    {
      id: 1,
      name: "Sarah Johnson",
      comment: "Excellent service and very gentle approach. Highly recommend!",
      rating: 5
    },
    {
      id: 2,
      name: "Mike Davis",
      comment: "Professional staff and modern equipment. Great experience overall.",
      rating: 5
    },
    {
      id: 3,
      name: "Emily Chen",
      comment: "Finally found a dentist I trust. Amazing work on my smile makeover!",
      rating: 5
    }
  ];

  return (
    <div>
      <section className={`${themeColors.light} py-20`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6">
                Your Perfect
                <span className="text-blue-600"> Smile</span>
                <br />
                Starts Here
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Experience professional dental care in a comfortable and modern environment.
                We're committed to helping you achieve optimal oral health with personalized treatment plans.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/contact" className={`${themeColors.primary} px-8 py-3 rounded-lg text-center font-medium transition-colors duration-200`}>
                  Book Appointment
                </Link>
                <Link href="/services" className={`${themeColors.secondary} px-8 py-3 rounded-lg text-center font-medium border border-gray-300 hover:border-gray-400 transition-colors duration-200`}>
                  Our Services
                </Link>
              </div>
            </div>
            <div>
              <img
                src="https://picsum.photos/600/500/?dental,medical"
                alt="Modern dental office"
                className="rounded-lg shadow-xl w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Services</h2>
            <p className="text-xl text-gray-600">
              Comprehensive dental care tailored to your needs
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service) => (
              <div key={service.id} className={`${themeColors.light} p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-200`}>
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{service.name}</h3>
                <p className="text-gray-600">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={`${themeColors.secondary} py-20`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Choose Dentistary?</h2>
            <p className="text-xl text-gray-600">
              Experience the difference with our patient-centered approach
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-6xl mb-4">👨‍⚕️</div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-2">Expert Team</h3>
              <p className="text-gray-600">
                Highly qualified dentists with years of experience and continuous education.
              </p>
            </div>
            <div className="text-center">
              <div className="text-6xl mb-4">🏥</div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-2">Modern Technology</h3>
              <p className="text-gray-600">
                State-of-the-art equipment and techniques for precise and comfortable treatments.
              </p>
            </div>
            <div className="text-center">
              <div className="text-6xl mb-4">💝</div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-2">Gentle Care</h3>
              <p className="text-gray-600">
                Patient comfort is our priority with gentle techniques and anxiety management.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Patient Testimonials</h2>
            <p className="text-xl text-gray-600">
              Hear what our patients have to say about their experience
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <div key={testimonial.id} className={`${themeColors.light} p-6 rounded-lg shadow-lg`}>
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="text-yellow-400 text-xl">⭐</span>
                  ))}
                </div>
                <p className="text-gray-600 mb-4 italic">"{testimonial.comment}"</p>
                <p className="font-semibold text-gray-900">- {testimonial.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={`${themeColors.primary} py-20`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">Ready to Transform Your Smile?</h2>
          <p className="text-xl text-blue-100 mb-8">
            Schedule your consultation today and take the first step towards optimal oral health.
          </p>
          <Link href="/contact" className={`${themeColors.light} text-blue-600 px-8 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors duration-200 inline-block`}>
            Book Your Appointment
          </Link>
        </div>
      </section>
    </div>
  );
}