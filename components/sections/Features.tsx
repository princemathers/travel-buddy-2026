"use client";

import { Sparkles, Clock, Users, Map, Shield, Wallet } from "lucide-react";

export default function Features() {
  const features = [
    {
      icon: Sparkles,
      title: "AI-Powered Planning",
      description: "Get personalized itineraries crafted by advanced AI",
      gradient: "from-warm-gold-400 via-amber to-warm-gold-600",
    },
    {
      icon: Clock,
      title: "Save Hours of Research",
      description:
        "Skip endless browsing. Get curated recommendations instantly",
      gradient: "from-amber via-warm-gold-500 to-soft-taupe-500",
    },
    {
      icon: Users,
      title: "Connect with Buddies",
      description:
        "Find like-minded travelers. Share experiences and split costs",
      gradient: "from-soft-taupe-400 to-warm-gold-500",
    },
    {
      icon: Map,
      title: "Hidden Gems Discovery",
      description:
        "Go beyond tourist traps. Discover authentic local experiences",
      gradient: "from-warm-gold-500 via-bronze to-warm-gold-700",
    },
    {
      icon: Shield,
      title: "Trusted Recommendations",
      description: "All suggestions verified and updated in real-time",
      gradient: "from-bronze via-warm-gold-600 to-soft-taupe-600",
    },
    {
      icon: Wallet,
      title: "Budget Optimization",
      description: "Get the best deals. Our AI finds ways to save you money",
      gradient: "from-amber via-warm-gold-400 to-soft-taupe-400",
    },
  ];

  return (
    <section className="section-padding bg-gradient-warm">
      <div className="container mx-auto">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            <span className="text-charcoal block mb-2">Why Plan With</span>
            <span className="gradient-text text-5xl md:text-6xl lg:text-7xl">
              Your Travel Buddy?
            </span>
          </h2>
          <p className="text-xl md:text-2xl text-charcoal/70 max-w-3xl mx-auto font-medium">
            Experience the future of travel planning
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="card-premium p-8 border-t-4 border-warm-gold-500"
            >
              <div
                className={`w-16 h-16 bg-gradient-to-br ${feature.gradient} rounded-2xl flex items-center justify-center mb-6 shadow-gold`}
              >
                <feature.icon className="w-9 h-9 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-charcoal mb-4">
                {feature.title}
              </h3>
              <p className="text-charcoal/70 leading-relaxed text-lg">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
