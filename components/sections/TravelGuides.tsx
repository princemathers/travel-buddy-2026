"use client";

import Image from "next/image";

export default function TravelGuides() {
  const guides = [
    {
      title: "Paris, France",
      image:
        "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800",
    },
    {
      title: "Tokyo, Japan",
      image:
        "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800",
    },
    {
      title: "Santorini, Greece",
      image:
        "https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=800",
    },
    {
      title: "New York, USA",
      image:
        "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800",
    },
    {
      title: "Bali, Indonesia",
      image:
        "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800",
    },
    {
      title: "Barcelona, Spain",
      image:
        "https://images.unsplash.com/photo-1539037116277-4db20889f2d4?w=800",
    },
  ];

  return (
    <section className="section-padding bg-cream-base">
      <div className="container mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">
          <span className="gradient-text">Discover Popular Destinations</span>
        </h2>
        <div className="overflow-x-auto">
          <div className="flex space-x-6 pb-4">
            {guides.map((guide, index) => (
              <div
                key={index}
                className="flex-shrink-0 w-80 card-premium overflow-hidden cursor-pointer"
              >
                <div className="relative h-64">
                  <Image
                    src={guide.image}
                    alt={guide.title}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 to-transparent"></div>
                  <h3 className="absolute bottom-4 left-4 text-white text-2xl font-bold">
                    {guide.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
