"use client";

import { useState } from "react";
import { themeColors } from "@/lib/theme";

type GalleryItem = {
  id: number;
  title: string;
  description: string;
  category: string;
  image: string;
  beforeImage?: string;
};

export default function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);

  const categories = [
    { id: "all", name: "All" },
    { id: "cosmetic", name: "Cosmetic Dentistry" },
    { id: "orthodontics", name: "Orthodontics" },
    { id: "general", name: "General Dentistry" },
    { id: "surgery", name: "Oral Surgery" },
    { id: "office", name: "Our Office" }
  ];

  const galleryItems: GalleryItem[] = [
    {
      id: 1,
      title: "Smile Makeover Transformation",
      description: "Complete smile transformation with porcelain veneers",
      category: "cosmetic",
      image: "https://picsum.photos/400/300/?dental,smile",
      beforeImage: "https://picsum.photos/400/300/?dental,before"
    },
    {
      id: 2,
      title: "Teeth Whitening Results",
      description: "Professional teeth whitening treatment results",
      category: "cosmetic",
      image: "https://picsum.photos/400/300/?teeth,white"
    },
    {
      id: 3,
      title: "Invisalign Treatment Progress",
      description: "Clear aligner treatment showing progressive straightening",
      category: "orthodontics",
      image: "https://picsum.photos/400/300/?orthodontics,clear"
    },
    {
      id: 4,
      title: "Reception Area",
      description: "Welcoming and modern reception area",
      category: "office",
      image: "https://picsum.photos/400/300/?office,reception"
    },
    {
      id: 5,
      title: "Treatment Room",
      description: "State-of-the-art treatment room with modern equipment",
      category: "office",
      image: "https://picsum.photos/400/300/?medical,room"
    },
    {
      id: 6,
      title: "Dental Crown Restoration",
      description: "High-quality ceramic crown restoration",
      category: "general",
      image: "https://picsum.photos/400/300/?dental,crown"
    },
    {
      id: 7,
      title: "Orthodontic Braces",
      description: "Traditional metal braces treatment progress",
      category: "orthodontics",
      image: "https://picsum.photos/400/300/?braces,metal",
      beforeImage: "https://picsum.photos/400/300/?teeth,crooked"
    },
    {
      id: 8,
      title: "Dental Implant Placement",
      description: "Successful dental implant restoration",
      category: "surgery",
      image: "https://picsum.photos/400/300/?dental,implant"
    },
    {
      id: 9,
      title: "Porcelain Veneers",
      description: "Beautiful porcelain veneer transformation",
      category: "cosmetic",
      image: "https://picsum.photos/400/300/?veneers,porcelain",
      beforeImage: "https://picsum.photos/400/300/?teeth,damaged"
    },
    {
      id: 10,
      title: "Consultation Room",
      description: "Comfortable consultation space for patient discussions",
      category: "office",
      image: "https://picsum.photos/400/300/?office,consultation"
    },
    {
      id: 11,
      title: "Gum Disease Treatment",
      description: "Periodontal therapy results showing healthy gums",
      category: "general",
      image: "https://picsum.photos/400/300/?gums,healthy"
    },
    {
      id: 12,
      title: "X-Ray Equipment",
      description: "Advanced digital X-ray technology",
      category: "office",
      image: "https://picsum.photos/400/300/?xray,dental"
    }
  ];

  const filteredItems = selectedCategory === "all"
    ? galleryItems
    : galleryItems.filter(item => item.category === selectedCategory);

  return (
    <div>
      <section className={`${themeColors.primary} py-20`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-6xl font-bold text-white mb-6">Gallery</h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            Explore our work and see the amazing transformations we've achieved for our patients.
            Browse through our modern facilities and successful treatment outcomes.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Browse Our Work</h2>

            <div className="flex flex-wrap justify-center gap-2 mb-12">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`px-4 py-2 rounded-full font-medium transition-colors duration-200 ${
                    selectedCategory === category.id
                      ? themeColors.primary
                      : `${themeColors.secondary} hover:bg-gray-200`
                  }`}
                >
                  {category.name}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                className={`${themeColors.light} rounded-lg shadow-lg overflow-hidden cursor-pointer hover:shadow-xl transition-shadow duration-200`}
                onClick={() => setSelectedImage(item)}
              >
                <div className="relative">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-64 object-cover"
                  />
                  {item.beforeImage && (
                    <div className="absolute top-4 left-4">
                      <span className="bg-blue-600 text-white px-2 py-1 rounded-full text-xs font-medium">
                        Before/After
                      </span>
                    </div>
                  )}
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-gray-600 text-sm">{item.description}</p>
                  <div className="mt-4">
                    <span className="inline-block bg-blue-100 text-blue-800 text-xs font-medium px-2 py-1 rounded">
                      {categories.find(cat => cat.id === item.category)?.name}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {selectedImage && (
        <div className="fixed inset-0 bg-black bg-opacity-75 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-screen overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{selectedImage.title}</h3>
                  <p className="text-gray-600">{selectedImage.description}</p>
                </div>
                <button
                  onClick={() => setSelectedImage(null)}
                  className="text-gray-500 hover:text-gray-700 text-2xl font-bold"
                >
                  ×
                </button>
              </div>

              <div className={`${selectedImage.beforeImage ? 'grid grid-cols-1 md:grid-cols-2 gap-4' : ''}`}>
                {selectedImage.beforeImage && (
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">Before</h4>
                    <img
                      src={selectedImage.beforeImage}
                      alt={`${selectedImage.title} - Before`}
                      className="w-full h-64 md:h-80 object-cover rounded-lg"
                    />
                  </div>
                )}
                <div>
                  {selectedImage.beforeImage && (
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">After</h4>
                  )}
                  <img
                    src={selectedImage.image}
                    alt={selectedImage.title}
                    className={`w-full object-cover rounded-lg ${selectedImage.beforeImage ? 'h-64 md:h-80' : 'h-96'}`}
                  />
                </div>
              </div>

              <div className="mt-6">
                <span className="inline-block bg-blue-100 text-blue-800 text-sm font-medium px-3 py-1 rounded">
                  {categories.find(cat => cat.id === selectedImage.category)?.name}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      <section className={`${themeColors.secondary} py-20`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Ready for Your Transformation?</h2>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Join the many satisfied patients who have transformed their smiles with us.
              Schedule your consultation today to discuss your goals.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/contact"
                className={`${themeColors.primary} px-8 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors duration-200 inline-block`}
              >
                Schedule Consultation
              </a>
              <a
                href="/services"
                className={`${themeColors.light} text-blue-600 px-8 py-3 rounded-lg font-medium border border-blue-600 hover:bg-blue-50 transition-colors duration-200 inline-block`}
              >
                View Our Services
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}