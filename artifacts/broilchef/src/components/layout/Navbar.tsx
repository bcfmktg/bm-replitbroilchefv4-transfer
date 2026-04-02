import { motion } from "framer-motion";
import { Link } from "wouter";

export function Navbar() {
  return (
    <header className="fixed top-0 w-full z-50 bg-teal-deep/90 backdrop-blur-md border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link href="/" className="text-xl font-sans font-medium tracking-[0.18em] uppercase text-white">
          Broil<span className="text-mint">Chef</span>
        </Link>
        <nav className="hidden md:flex gap-8 text-[11px] tracking-[0.12em] uppercase text-mint/50">
          <a href="#lineup" className="hover:text-mint transition-colors">Grills</a>
          <a href="#lineup" className="hover:text-mint transition-colors">Outdoor Kitchens</a>
          <a href="#story" className="hover:text-mint transition-colors">Our Story</a>
          <a href="#" className="text-aqua/75 hover:text-aqua transition-colors">Star Wars Grill</a>
        </nav>
        <div className="flex items-center gap-6">
          <a href="#" className="hidden md:block text-[11px] tracking-[0.1em] uppercase text-white/30 hover:text-white/60 transition-colors">Dealers</a>
          <a href="#" className="hidden md:block text-[11px] tracking-[0.1em] uppercase text-white/30 hover:text-white/60 transition-colors">Contact</a>
          <a href="#enquiry" className="px-5 py-2.5 bg-mint text-teal-deep text-[10px] font-medium tracking-[0.14em] uppercase hover:bg-white transition-colors">
            Find a Dealer
          </a>
        </div>
      </div>
    </header>
  );
}
