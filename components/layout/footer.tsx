"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gradient-dark text-white py-12">
      <div className="container mx-auto px-4 text-center">
        <p className="text-white/70 text-base">
          © 2024{" "}
          <span className="gradient-text-warm font-bold">Delos Logic</span>. All
          rights reserved.
        </p>
        <div className="flex justify-center items-center space-x-4 mt-4">
          <Link
            href="/"
            className="text-white/70 hover:text-amber transition-colors"
          >
            Home
          </Link>
          <span>|</span>
          <Link
            href="/privacy"
            className="text-white/70 hover:text-amber transition-colors"
          >
            Privacy
          </Link>
          <span>|</span>
          <Link
            href="/terms"
            className="text-white/70 hover:text-amber transition-colors"
          >
            Terms
          </Link>
          <span>|</span>
          <Link
            href="/about"
            className="text-white/70 hover:text-amber transition-colors"
          >
            About
          </Link>
          <span>|</span>
          <Link
            href="/contact"
            className="text-white/70 hover:text-amber transition-colors"
          >
            Contact
          </Link>
          <span>|</span>
          <Link
            href="/faq"
            className="text-white/70 hover:text-amber transition-colors"
          >
            FAQs
          </Link>
        </div>
      </div>
    </footer>
  );
}
