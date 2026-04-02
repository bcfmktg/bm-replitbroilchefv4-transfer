export function Footer() {
  return (
    <footer className="bg-teal-deep text-white/60 pt-16 pb-8 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 pb-12 border-b border-white/10">
        <div className="md:col-span-2">
          <h2 className="text-sm font-sans font-medium tracking-[0.18em] uppercase text-white mb-4">
            Broil<span className="text-mint">Chef</span>
          </h2>
          <p className="font-serif italic text-mint/30 text-lg leading-relaxed">
            Built for a lifetime<br />of gatherings.
          </p>
        </div>
        <div>
          <h4 className="text-white text-[9px] font-medium tracking-[0.18em] uppercase mb-5 text-mint/22">Grills</h4>
          <ul className="space-y-3 text-sm font-light">
            <li><a href="#" className="hover:text-white transition-colors">Paramount 540</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Freestanding Series</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Built-In Series</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Modular Kitchens</a></li>
            <li><a href="#" className="text-mint font-normal hover:text-aqua transition-colors">Star Wars Grill</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white text-[9px] font-medium tracking-[0.18em] uppercase mb-5 text-mint/22">Company</h4>
          <ul className="space-y-3 text-sm font-light">
            <li><a href="#" className="hover:text-white transition-colors">Our Story</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Manufacturing</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Find a Dealer</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Dealer Portal</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 mt-8 text-xs flex justify-between items-center flex-wrap gap-3">
        <p className="text-white/18">© 2026 BroilChef Grills — All Rights Reserved.</p>
        <div className="flex gap-5">
          <a href="#" className="text-white/18 hover:text-white/40 transition-colors">Privacy</a>
          <a href="#" className="text-white/18 hover:text-white/40 transition-colors">Terms</a>
        </div>
      </div>
    </footer>
  );
}
