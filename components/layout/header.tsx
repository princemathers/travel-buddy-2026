"use client";

import { useState } from "react";
import Link from "next/link";
import {
  User,
  Inbox,
  Map,
  Users,
  CreditCard,
  LogOut,
  ChevronDown,
  Menu,
  X,
  Plane,
} from "lucide-react";

export default function Header() {
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const userMenuItems = [
    { icon: User, label: "Personal Information", href: "/profile" },
    { icon: Inbox, label: "Inbox", href: "/inbox", badge: 3 },
    { icon: Map, label: "My Trips", href: "/trips" },
    { icon: Users, label: "My Travel Buddies", href: "/buddies" },
    { icon: CreditCard, label: "My Subscription", href: "/subscription" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-ivory-highlight/95 backdrop-blur-md border-b border-warm-gold-500/30 shadow-gold">
      <div className="container mx-auto px-4 md:px-8 lg:px-16 xl:px-24">
        <div className="flex items-center justify-between h-16 md:h-20">
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="relative w-12 h-12 md:w-14 md:h-14">
              <div className="absolute inset-0 bg-[image:var(--gradient-gold)] rounded-xl rotate-6 group-hover:rotate-12 transition-all duration-300 shadow-gold"></div>
              <div className="relative bg-gradient-to-br from-deep-navy to-charcoal rounded-xl p-2.5 flex items-center justify-center transform group-hover:scale-105 transition-transform">
                <Plane className="w-6 h-6 md:w-7 md:h-7 text-white" />
              </div>
            </div>
            <div className="hidden md:block">
              <h1 className="text-xl lg:text-2xl font-bold gradient-text">
                Your Travel Buddy
              </h1>
              <p className="text-sm text-soft-taupe-600 font-medium">
                AI-Powered Adventures
              </p>
            </div>
          </Link>

          <nav className="hidden md:flex items-center space-x-8">
            <Link
              href="/destinations"
              className="text-charcoal font-semibold hover:text-warm-gold-500 transition-all duration-200"
            >
              Destinations
            </Link>
            <Link
              href="/guides"
              className="text-charcoal font-semibold hover:text-warm-gold-500 transition-all duration-200"
            >
              Travel Guides
            </Link>
            <Link
              href="/community"
              className="text-charcoal font-semibold hover:text-warm-gold-500 transition-all duration-200"
            >
              Community
            </Link>
          </nav>

          <div className="flex items-center space-x-4">
            {isLoggedIn ? (
              <div className="relative">
                <button
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                  className="flex items-center space-x-2 p-2 rounded-lg"
                >
                  <div className="w-10 h-10 bg-[image:var(--gradient-gold)] rounded-full flex items-center justify-center shadow-gold">
                    <User className="w-6 h-6 text-white" />
                  </div>
                  <ChevronDown
                    className={`w-4 h-4 text-charcoal transition-transform ${
                      isUserMenuOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {isUserMenuOpen && (
                  <div className="absolute right-0 mt-2 w-64 card-glass overflow-hidden shadow-gold-lg">
                    <div
                      className="p-4"
                      style={{
                        background:
                          "linear-gradient(135deg, #c1aa7f 0%, #d4af37 50%, #8b6f47 100%)",
                      }}
                    >
                      <p className="text-white font-bold text-lg">
                        Welcome back!
                      </p>
                      <p className="text-white/90 text-sm">user@example.com</p>
                    </div>
                    {userMenuItems.map((item) => (
                      <Link
                        key={item.label}
                        href={item.href}
                        className="flex items-center justify-between px-4 py-3 hover:bg-cream-base transition-colors"
                        onClick={() => setIsUserMenuOpen(false)}
                      >
                        <div className="flex items-center space-x-3">
                          <item.icon className="w-5 h-5 text-soft-taupe-600" />
                          <span className="text-charcoal font-medium">
                            {item.label}
                          </span>
                        </div>
                        {item.badge && (
                          <span
                            className="text-white text-xs px-2 py-1 rounded-full font-bold"
                            style={{
                              background:
                                "linear-gradient(135deg, #c1aa7f 0%, #d4af37 50%, #8b6f47 100%)",
                            }}
                          >
                            {item.badge}
                          </span>
                        )}
                      </Link>
                    ))}
                    <div className="border-t border-warm-gold-300/30">
                      <button
                        onClick={() => {
                          setIsLoggedIn(false);
                          setIsUserMenuOpen(false);
                        }}
                        className="flex items-center space-x-3 px-4 py-3 w-full hover:bg-cream-base transition-colors"
                      >
                        <LogOut className="w-5 h-5 text-soft-taupe-600" />
                        <span className="text-charcoal font-medium">
                          Logout
                        </span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => setIsLoggedIn(true)}
                  className="text-charcoal font-semibold hover:text-warm-gold-500 transition-all px-4 py-2"
                >
                  Sign In
                </button>
                <button
                  onClick={() => setIsLoggedIn(true)}
                  className="btn-premium text-sm md:text-base"
                >
                  Get Started
                </button>
              </div>
            )}

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6 text-charcoal" />
              ) : (
                <Menu className="w-6 h-6 text-charcoal" />
              )}
            </button>
          </div>
        </div>

        {isMobileMenuOpen && (
          <nav className="md:hidden py-4 border-t border-warm-gold-500/30">
            <Link
              href="/destinations"
              className="block py-2 text-charcoal font-medium"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Destinations
            </Link>
            <Link
              href="/guides"
              className="block py-2 text-charcoal font-medium"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Travel Guides
            </Link>
            <Link
              href="/community"
              className="block py-2 text-charcoal font-medium"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Community
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}
