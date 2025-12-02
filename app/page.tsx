import HeroChat from "@/components/sections/HeroChat";
import Features from "@/components/sections/Features";
import TravelGuides from "@/components/sections/TravelGuides";

export default function Home() {
  return (
    <div className="min-h-screen">
      <HeroChat />
      <Features />
      <TravelGuides />

      {/* Placeholder sections - to be implemented */}
      <section className="section-padding bg-gradient-warm text-center">
        <h2 className="text-3xl font-bold gradient-text mb-4">Our Partners</h2>
        <p className="text-charcoal/70">
          Booking • Skyscanner • Airbnb • TripAdvisor
        </p>
      </section>

      <section className="section-padding bg-cream-base text-center">
        <h2 className="text-3xl font-bold gradient-text mb-8">
          What Our Travelers Say
        </h2>
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {[1, 2, 3].map((i) => (
            <div key={i} className="card-premium p-6">
              <p className="text-charcoal/70 mb-4">
                "Amazing experience! Best trip planner ever."
              </p>
              <p className="font-bold text-warm-gold-600">- Traveler {i}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section-padding bg-gradient-warm">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold gradient-text text-center mb-8">
            FAQs
          </h2>
          {["How does it work?", "Is it free?", "Can I customize my trip?"].map(
            (q, i) => (
              <div key={i} className="card-premium p-6 mb-4">
                <h3 className="font-bold text-charcoal mb-2">{q}</h3>
                <p className="text-charcoal/70">
                  Answer placeholder for FAQ {i + 1}
                </p>
              </div>
            )
          )}
        </div>
      </section>
    </div>
  );
}
