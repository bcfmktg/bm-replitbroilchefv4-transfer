import { motion } from "framer-motion";
import { Link } from "wouter";

export function Navbar() {
  return (
    <header className="fixed top-0 w-full z-50 bg-teal-deep/90 backdrop-blur-md border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link href="/" className="text-2xl font-serif tracking-widest text-white">
          BROILCHEF
        </Link>
        <nav className="hidden md:flex gap-8 text-sm tracking-wide text-white/70">
          <a href="#collection" className="hover:text-mint transition-colors">COLLECTION</a>
          <a href="#heritage" className="hover:text-mint transition-colors">HERITAGE</a>
          <a href="#compare" className="hover:text-mint transition-colors">COMPARE</a>
        </nav>
        <div className="flex gap-4">
          <a href="#enquiry" className="px-5 py-2.5 bg-mint text-teal-deep text-sm font-medium tracking-wide hover:bg-white transition-colors">
            FIND A DEALER
          </a>
        </div>
      </div>
    </header>
  );
}
