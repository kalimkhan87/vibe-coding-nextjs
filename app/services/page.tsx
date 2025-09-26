import Link from "next/link";
import { themeColors } from "@/lib/theme";

type Service = {
  id: number;
  name: string;
  description: string;
  features: string[];
  price: string;
  duration: string;
  icon: string;
  image: string;
};

export default function Services() {
  const services: Service[] = [
    {
      id: 1,
      name: "General Dentistry",
      description: "Comprehensive dental care to maintain your oral health with routine check-ups, cleanings, and preventive treatments.",
      features: [
        "Routine dental exams",
        "Professional teeth cleaning",
        "Cavity detection and fillings",
        "Oral health education",
        "Fluoride treatments"
      ],
      price: "Starting from $120",
      duration: "45-60 minutes",
      icon: "🦷",
      image: "https://picsum.photos/400/300/?dental,cleaning"
    },
    {
      id: 2,
      name: "Cosmetic Dentistry",
      description: "Transform your smile with our advanced cosmetic procedures designed to enhance the appearance of your teeth.",
      features: [
        "Teeth whitening treatments",
        "Porcelain veneers",
        "Dental bonding",
        "Smile makeovers",
        "Gum contouring"
      ],
      price: "Starting from $300",
      duration: "60-90 minutes",
      icon: "✨",
      image: "https://picsum.photos/400/300/?dental,cosmetic"
    },
    {
      id: 3,
      name: "Orthodontics",
      description: "Straighten your teeth and improve your bite with traditional braces or modern clear aligners.",
      features: [
        "Traditional metal braces",
        "Clear ceramic braces",
        "Invisalign treatment",
        "Retainers and maintenance",
        "Bite correction"
      ],
      price: "Starting from $3,000",
      duration: "12-24 months",
      icon: "📐",
      image: "https://picsum.photos/400/300/?dental,braces"
    },
    {
      id: 4,
      name: "Oral Surgery",
      description: "Expert surgical procedures performed with precision and care in a comfortable environment.",
      features: [
        "Tooth extractions",
        "Wisdom teeth removal",
        "Dental implant placement",
        "Bone grafting",
        "Oral pathology treatment"
      ],
      price: "Starting from $200",
      duration: "30-120 minutes",
      icon: "🔧",
      image: "https://picsum.photos/400/300/?dental,surgery"
    },
    {
      id: 5,
      name: "Periodontal Care",
      description: "Specialized treatment for gum disease and maintenance of healthy gums and supporting structures.",
      features: [
        "Gum disease treatment",
        "Deep cleaning (scaling)",
        "Root planing",
        "Gum grafts",
        "Maintenance therapy"
      ],
      price: "Starting from $200",
      duration: "60-90 minutes",
      icon: "🌱",
      image: "https://picsum.photos/400/300/?dental,gums"
    },
    {
      id: 6,
      name: "Emergency Care",
      description: "Immediate dental care for urgent situations including pain relief and emergency treatments.",
      features: [
        "24/7 emergency hotline",
        "Pain management",
        "Broken tooth repair",
        "Lost filling replacement",
        "Urgent extractions"
      ],
      price: "Starting from $150",
      duration: "30-60 minutes",
      icon: "🚨",
      image: "https://picsum.photos/400/300/?dental,emergency"
    }
  ];

  return (
    <div>
      <section className={`${themeColors.primary} py-20`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-6xl font-bold text-white mb-6">Our Services</h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            Comprehensive dental care services tailored to meet all your oral health needs.
            From routine cleanings to advanced procedures, we've got you covered.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
            {services.map((service, index) => (
              <div key={service.id} className={`${themeColors.light} rounded-lg shadow-lg overflow-hidden ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} lg:flex`}>
                <div className="lg:w-1/2">
                  <img
                    src={service.image}
                    alt={service.name}
                    className="w-full h-64 lg:h-full object-cover"
                  />
                </div>
                <div className="p-6 lg:w-1/2 lg:flex lg:flex-col lg:justify-center">
                  <div className="flex items-center mb-4">
                    <span className="text-3xl mr-3">{service.icon}</span>
                    <h3 className="text-2xl font-bold text-gray-900">{service.name}</h3>
                  </div>
                  <p className="text-gray-600 mb-4">{service.description}</p>
                  <div className="mb-4">
                    <h4 className="font-semibold text-gray-900 mb-2">What's included:</h4>
                    <ul className="text-sm text-gray-600 space-y-1">
                      {service.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center">
                          <span className="text-green-500 mr-2">✓</span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="flex justify-between items-center mb-4">
                    <div>
                      <p className="text-sm text-gray-500">Price</p>
                      <p className="font-semibold text-blue-600">{service.price}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Duration</p>
                      <p className="font-semibold text-gray-900">{service.duration}</p>
                    </div>
                  </div>
                  <Link
                    href="/contact"
                    className={`${themeColors.primary} text-center py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors duration-200 inline-block`}
                  >
                    Book Appointment
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={`${themeColors.secondary} py-20`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Choose Our Services?</h2>
            <p className="text-xl text-gray-600">
              Experience the difference with our comprehensive approach to dental care
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-6xl mb-4">🏆</div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-2">Award-Winning Care</h3>
              <p className="text-gray-600">
                Recognized for excellence in patient care and clinical outcomes by dental associations.
              </p>
            </div>
            <div className="text-center">
              <div className="text-6xl mb-4">🔬</div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-2">Advanced Technology</h3>
              <p className="text-gray-600">
                Latest dental equipment and techniques for precise diagnosis and comfortable treatment.
              </p>
            </div>
            <div className="text-center">
              <div className="text-6xl mb-4">📋</div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-2">Personalized Plans</h3>
              <p className="text-gray-600">
                Customized treatment plans tailored to your specific needs, goals, and budget.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className={`${themeColors.primary} py-20`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">Ready to Get Started?</h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Schedule your consultation today and let us help you achieve your best smile.
            We accept most insurance plans and offer flexible payment options.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className={`${themeColors.light} text-blue-600 px-8 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors duration-200 inline-block`}
            >
              Schedule Consultation
            </Link>
            <a
              href="tel:+1-555-DENTIST"
              className="border-2 border-white text-white px-8 py-3 rounded-lg font-medium hover:bg-white hover:text-blue-600 transition-colors duration-200"
            >
              Call Now: (555) DENTIST
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}