"use client";

import { useState, useRef, useEffect } from "react";
import { Send, Sparkles, MapPin, Calendar, Users, Loader2 } from "lucide-react";

export default function HeroChat() {
  const [message, setMessage] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState<
    Array<{ role: string; content: string }>
  >([]);
  const chatRef = useRef<HTMLDivElement>(null);

  const suggestions = [
    { icon: MapPin, text: "Plan a romantic trip to Paris" },
    { icon: Calendar, text: "3-day itinerary for Tokyo" },
    { icon: Users, text: "Family vacation in Santorini" },
  ];

  const handleSendMessage = async () => {
    if (!message.trim()) return;

    const userMessage = { role: "user", content: message };
    setMessages((prev) => [...prev, userMessage]);
    setMessage("");
    setIsTyping(true);

    // Placeholder for LLM integration
    setTimeout(() => {
      const aiResponse = {
        role: "assistant",
        content: `Great choice! I'd love to help you plan "${message}". This is a placeholder - LLM integration will be added here!`,
      };
      setMessages((prev) => [...prev, aiResponse]);
      setIsTyping(false);
    }, 2000);
  };

  useEffect(() => {
    if (chatRef.current) {
      chatRef.current.scrollTop = chatRef.current.scrollHeight;
    }
  }, [messages]);

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Animated Background with Maps/Travel Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-cream-base via-ivory-highlight to-warm-gold-100"></div>

        {/* Animated Travel Icons */}
        <div className="absolute inset-0 opacity-10">
          {[...Array(15)].map((_, i) => (
            <div
              key={i}
              className="absolute animate-float"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${4 + Math.random() * 4}s`,
              }}
            >
              <MapPin className="w-6 h-6 text-warm-gold-500" />
            </div>
          ))}
        </div>

        {/* Floating Gradient Orbs */}
        <div className="absolute top-20 left-10 w-64 h-64 bg-warm-gold-300/30 rounded-full blur-3xl animate-float"></div>
        <div
          className="absolute bottom-20 right-10 w-80 h-80 bg-soft-taupe-300/30 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "2s" }}
        ></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 container mx-auto px-4 md:px-8 lg:px-16 xl:px-24 py-12">
        <div className="text-center mb-12 animate-fade-in-up">
          <h1 className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold mb-6 leading-tight">
            <span className="text-charcoal text-shadow-gold block mb-2">
              Your Next Adventure
            </span>
            <span className="gradient-text block">Starts Here</span>
          </h1>
          <p className="text-xl md:text-2xl lg:text-3xl text-charcoal/80 max-w-3xl mx-auto font-medium leading-relaxed">
            Plan your perfect trip with{" "}
            <span className="gradient-text-warm font-bold">AI assistance</span>
          </p>
        </div>

        {/* Chat Interface */}
        <div className="max-w-5xl mx-auto mt-12">
          <div className="card-glass overflow-hidden shadow-gold-xl">
            <div className="bg-gradient-gold p-6">
              <div className="flex items-center space-x-4">
                <div className="w-14 h-14 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center shadow-lg animate-pulse-slow">
                  <Sparkles className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="text-white font-bold text-xl">
                    AI Travel Assistant
                  </h3>
                  <p className="text-white/90 text-base font-medium">
                    Ready to plan your perfect trip
                  </p>
                </div>
              </div>
            </div>

            <div
              ref={chatRef}
              className="h-96 overflow-y-auto p-6 space-y-4 bg-gradient-to-b from-transparent to-cream-base/50"
            >
              {messages.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full space-y-8">
                  <div className="text-center animate-fade-in">
                    <h4 className="text-2xl md:text-3xl font-bold text-charcoal mb-3">
                      Where would you like to go?
                    </h4>
                    <p className="text-lg text-charcoal/70 font-medium">
                      Tell me your dream destination and I'll help you plan the
                      <span className="gradient-text-warm font-bold">
                        {" "}
                        perfect trip
                      </span>
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full">
                    {suggestions.map((suggestion, index) => (
                      <button
                        key={index}
                        onClick={() => setMessage(suggestion.text)}
                        className="group p-5 bg-white/80 backdrop-blur-sm rounded-xl border-2 border-warm-gold-300/30 hover:border-warm-gold-500 hover:shadow-gold transition-all duration-300 hover:scale-105"
                      >
                        <suggestion.icon className="w-6 h-6 text-warm-gold-500 mb-3 group-hover:scale-125 transition-transform" />
                        <p className="text-base font-semibold text-charcoal">
                          {suggestion.text}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <>
                  {messages.map((msg, index) => (
                    <div
                      key={index}
                      className={`flex ${
                        msg.role === "user" ? "justify-end" : "justify-start"
                      }`}
                    >
                      <div
                        className={`max-w-[70%] p-5 rounded-2xl ${
                          msg.role === "user"
                            ? "bg-gradient-gold text-white shadow-gold font-medium"
                            : "bg-white/90 backdrop-blur-sm border-2 border-warm-gold-300/30 text-charcoal shadow-gold"
                        }`}
                      >
                        {msg.content}
                      </div>
                    </div>
                  ))}
                  {isTyping && (
                    <div className="flex justify-start">
                      <div className="bg-white/90 backdrop-blur-sm border-2 border-warm-gold-300/30 p-5 rounded-2xl shadow-gold">
                        <Loader2 className="w-6 h-6 text-warm-gold-500 animate-spin" />
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>

            <div className="p-6 border-t-2 border-warm-gold-300/30 bg-white/80 backdrop-blur-sm">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSendMessage();
                }}
                className="flex space-x-4"
              >
                <input
                  type="text"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Ask about destinations, itineraries, travel tips..."
                  className="flex-1 px-6 py-4 bg-cream-base rounded-xl border-2 border-warm-gold-300/30 focus:outline-none focus:border-warm-gold-500 focus:shadow-gold transition-all duration-300 text-base font-medium"
                />
                <button
                  type="submit"
                  disabled={!message.trim() || isTyping}
                  className="px-8 py-4 bg-gradient-gold text-white rounded-xl hover:shadow-gold-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2 font-bold text-base hover:scale-105 disabled:hover:scale-100"
                >
                  <Send className="w-6 h-6" />
                  <span className="hidden md:inline">Send</span>
                </button>
              </form>
            </div>
          </div>

          {/* Stats */}
          <div className="mt-10 grid grid-cols-3 gap-6 text-center">
            <div
              className="animate-slide-in"
              style={{ animationDelay: "0.1s" }}
            >
              <p className="text-4xl md:text-5xl font-bold gradient-text mb-2">
                10K+
              </p>
              <p className="text-base text-charcoal/70 font-semibold">
                Trips Planned
              </p>
            </div>
            <div
              className="animate-slide-in"
              style={{ animationDelay: "0.2s" }}
            >
              <p className="text-4xl md:text-5xl font-bold gradient-text mb-2">
                50+
              </p>
              <p className="text-base text-charcoal/70 font-semibold">
                Destinations
              </p>
            </div>
            <div
              className="animate-slide-in"
              style={{ animationDelay: "0.3s" }}
            >
              <p className="text-4xl md:text-5xl font-bold gradient-text mb-2">
                4.9★
              </p>
              <p className="text-base text-charcoal/70 font-semibold">
                User Rating
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
