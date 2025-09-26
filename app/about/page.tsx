import { themeColors } from "@/lib/theme";

type TeamMember = {
  id: number;
  name: string;
  role: string;
  experience: string;
  specialties: string[];
  image: string;
};

type Value = {
  id: number;
  title: string;
  description: string;
  icon: string;
};

export default function About() {
  const teamMembers: TeamMember[] = [
    {
      id: 1,
      name: "Dr. Sarah Mitchell",
      role: "Lead Dentist & Founder",
      experience: "15+ years",
      specialties: ["General Dentistry", "Cosmetic Procedures", "Preventive Care"],
      image: "https://picsum.photos/300/400/?portrait,doctor"
    },
    {
      id: 2,
      name: "Dr. Michael Rodriguez",
      role: "Orthodontist",
      experience: "12+ years",
      specialties: ["Orthodontics", "Invisalign", "TMJ Treatment"],
      image: "https://picsum.photos/300/400/?portrait,professional"
    },
    {
      id: 3,
      name: "Dr. Emily Wang",
      role: "Oral Surgeon",
      experience: "10+ years",
      specialties: ["Oral Surgery", "Dental Implants", "Wisdom Teeth"],
      image: "https://picsum.photos/300/400/?portrait,medical"
    },
    {
      id: 4,
      name: "Lisa Thompson",
      role: "Dental Hygienist",
      experience: "8+ years",
      specialties: ["Teeth Cleaning", "Periodontal Care", "Patient Education"],
      image: "https://picsum.photos/300/400/?portrait,healthcare"
    }
  ];

  const values: Value[] = [
    {
      id: 1,
      title: "Patient-Centered Care",
      description: "Every treatment plan is tailored to meet individual patient needs and preferences.",
      icon: "❤️"
    },
    {
      id: 2,
      title: "Excellence & Quality",
      description: "We maintain the highest standards in dental care using cutting-edge technology.",
      icon: "⭐"
    },
    {
      id: 3,
      title: "Integrity & Trust",
      description: "Honest communication and transparent treatment options build lasting relationships.",
      icon: "🤝"
    },
    {
      id: 4,
      title: "Continuous Learning",
      description: "Our team stays current with the latest techniques and dental innovations.",
      icon: "📚"
    }
  ];

  return (
    <div>
      <section className={`${themeColors.primary} py-20`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-6xl font-bold text-white mb-6">About Dentistary</h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            Dedicated to providing exceptional dental care with a personal touch since 2010.
            Your oral health and comfort are our top priorities.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Story</h2>
              <div className="space-y-4 text-gray-600 text-base leading-relaxed">
                <p>
                  Founded in 2010 by Dr. Sarah Mitchell, Dentistary began with a simple mission:
                  to provide high-quality dental care in a warm, welcoming environment where
                  patients feel comfortable and valued.
                </p>
                <p>
                  Over the years, we've grown from a small practice to a comprehensive dental
                  center, but our core values remain unchanged. We believe that great dental
                  care combines clinical excellence with genuine compassion for our patients.
                </p>
                <p>
                  Today, our team of experienced professionals serves hundreds of families,
                  helping them achieve and maintain optimal oral health through personalized
                  treatment plans and preventive care.
                </p>
              </div>
            </div>
            <div>
              <img
                src="https://picsum.photos/600/500/?dental,office"
                alt="Our dental office"
                className="rounded-lg shadow-xl w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      <section className={`${themeColors.secondary} py-20`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Values</h2>
            <p className="text-xl text-gray-600">
              The principles that guide everything we do
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value) => (
              <div key={value.id} className={`${themeColors.light} p-6 rounded-lg shadow-lg text-center`}>
                <div className="text-4xl mb-4">{value.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Meet Our Team</h2>
            <p className="text-xl text-gray-600">
              Experienced professionals dedicated to your oral health
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member) => (
              <div key={member.id} className={`${themeColors.light} rounded-lg shadow-lg overflow-hidden`}>
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-64 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-1">{member.name}</h3>
                  <p className="text-blue-600 font-medium mb-2">{member.role}</p>
                  <p className="text-sm text-gray-600 mb-3">{member.experience} experience</p>
                  <div>
                    <h4 className="text-sm font-medium text-gray-900 mb-2">Specialties:</h4>
                    <div className="flex flex-wrap gap-1">
                      {member.specialties.map((specialty, index) => (
                        <span
                          key={index}
                          className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded"
                        >
                          {specialty}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={`${themeColors.light} py-20`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">2500+</div>
              <p className="text-gray-600">Happy Patients</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">13+</div>
              <p className="text-gray-600">Years of Service</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">4.9/5</div>
              <p className="text-gray-600">Patient Satisfaction</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}