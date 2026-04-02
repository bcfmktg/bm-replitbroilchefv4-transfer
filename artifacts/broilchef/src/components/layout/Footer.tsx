export function Footer() {
  return (
    <footer className="bg-teal-deep text-white/60 py-20 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-2">
          <h2 className="text-3xl font-serif text-white mb-6">BROILCHEF</h2>
          <p className="max-w-sm text-sm leading-relaxed">
            European craftsmanship meets uncompromising performance. We build outdoor culinary instruments for those who demand the extraordinary.
          </p>
        </div>
        <div>
          <h4 className="text-white text-xs font-bold tracking-widest mb-6">EXPLORE</h4>
          <ul className="space-y-4 text-sm">
            <li><a href="#collection" className="hover:text-mint transition-colors">The Collection</a></li>
            <li><a href="#heritage" className="hover:text-mint transition-colors">Our Heritage</a></li>
            <li><a href="#compare" className="hover:text-mint transition-colors">Comparison</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white text-xs font-bold tracking-widest mb-6">SUPPORT</h4>
          <ul className="space-y-4 text-sm">
            <li><a href="#" className="hover:text-mint transition-colors">Find a Dealer</a></li>
            <li><a href="#" className="hover:text-mint transition-colors">Warranty Info</a></li>
            <li><a href="#" className="hover:text-mint transition-colors">Contact Us</a></li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 mt-20 pt-8 border-t border-white/10 text-xs flex justify-between">
        <p>&copy; {new Date().getFullYear()} BroilChef. All rights reserved.</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
