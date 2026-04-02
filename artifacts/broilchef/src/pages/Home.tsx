import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Check, ArrowRight, Star } from "lucide-react";

import heroBg from "@/assets/hero-bg.png";
import product1 from "@/assets/product-1.png";
import product2 from "@/assets/product-2.png";
import product3 from "@/assets/product-3.png";
import storyBg from "@/assets/story-bg.png";

const products = [
  {
    name: "Paramount 540",
    series: "Flagship",
    price: "From $2,999",
    spec: "82,000 BTU · 304-grade stainless throughout · 540 sq in cooking surface",
    image: product1,
    featured: true,
  },
  {
    name: "Modular Series",
    series: "Outdoor Kitchen",
    price: "Custom Pricing",
    spec: "Complete outdoor kitchen systems",
    image: product2,
    featured: false,
  },
  {
    name: "Built-In & Accessories",
    series: "Built-In Series",
    price: "From $2,499",
    spec: "For the permanent outdoor kitchen",
    image: product3,
    featured: false,
  }
];

const specRows = [
  ["BTU Output",      "82,000 BTU",                  "48,800 BTU",         "48,000 BTU"],
  ["Surface Steel",   "304 Commercial-Grade",         "430 Stainless",      "430 Stainless"],
  ["Built-In Body",   "304 Throughout",               "Partial",            "Partial"],
  ["Manufacturing",   "40+ Yrs Factory-Direct",       "Outsourced",         "Outsourced"],
  ["Design Origin",   "European-Inspired",            "American Industrial","Canadian Industrial"],
];

export default function Home() {
  return (
    <div className="min-h-screen bg-teal-deep text-white selection:bg-mint selection:text-teal-deep font-sans">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center pt-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={heroBg}
            alt="Luxury outdoor kitchen"
            className="w-full h-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-teal-deep/80 via-teal-deep/40 to-teal-deep" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="flex items-center justify-center gap-3 mb-8"
          >
            <span className="block w-6 h-px bg-mint/50" />
            <span className="text-[10px] font-medium tracking-[0.22em] uppercase text-mint">
              Precision-Engineered · European-Inspired
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-5xl md:text-7xl lg:text-8xl font-serif italic font-light text-white leading-tight mb-4"
          >
            The fire is where<br />it starts.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.35 }}
            className="text-2xl md:text-3xl font-serif text-mint/70 font-light leading-snug mb-14"
          >
            The people are why<br />you keep coming back.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.55 }}
            className="flex items-center justify-center gap-8 flex-wrap"
          >
            <a href="#lineup" className="inline-flex items-center gap-3 px-8 py-4 bg-mint text-teal-deep text-[10px] font-semibold tracking-[0.16em] uppercase hover:bg-white transition-all duration-300">
              Explore the Lineup <ArrowRight className="w-3.5 h-3.5" />
            </a>
            <a href="#enquiry" className="text-[10px] tracking-[0.14em] uppercase text-white/40 border-b border-white/20 pb-0.5 hover:text-white/70 hover:border-white/40 transition-colors">
              Find a Dealer →
            </a>
          </motion.div>
        </div>
      </section>

      {/* Credential Bar */}
      <section className="border-y border-white/10 bg-teal-dark grid grid-cols-2 md:grid-cols-4 divide-x divide-white/5">
        {[
          { val: "304",       label: "Commercial-Grade Stainless Steel" },
          { val: "82,000",    label: "BTU Output · Paramount 540" },
          { val: "40+",       label: "Years Manufacturing Mastery" },
          { val: "European",  label: "Design Tradition", serif: true },
        ].map(({ val, label, serif }) => (
          <div key={label} className="py-7 px-5 text-center">
            <span className={`block text-3xl md:text-4xl text-mint leading-none mb-1.5 ${serif ? "font-serif text-lg md:text-xl tracking-wide pt-1.5" : "font-serif"}`}>
              {val}
            </span>
            <span className="text-[10px] tracking-[0.12em] uppercase text-mint/38">
              {label}
            </span>
          </div>
        ))}
      </section>

      {/* Lineup Section */}
      <section id="lineup" className="py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-16">
            <div className="flex items-center gap-3 mb-4">
              <span className="block w-6 h-px bg-mint/50" />
              <span className="text-[10px] font-medium tracking-[0.22em] uppercase text-mint">The Lineup</span>
            </div>
            <h3 className="text-4xl md:text-5xl font-serif text-white leading-tight">
              Built without compromise.<br />
              <em className="font-light text-mint/75">Designed to be admired.</em>
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/5">
            {products.map((product, idx) => (
              <motion.div
                key={product.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: idx * 0.2 }}
                className="group cursor-pointer bg-teal-dark border border-white/5 group-hover:border-mint/20 transition-colors"
              >
                <div className={`${product.featured ? "h-72" : "h-52"} bg-teal-deep overflow-hidden flex items-center justify-center p-8 relative border-b border-white/5`}>
                  <div className="absolute inset-0 bg-gradient-to-t from-teal-deep/50 to-transparent z-10" />
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-contain relative z-20 group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="p-5">
                  <div className="text-[9px] font-medium tracking-[0.18em] uppercase text-mint mb-1">{product.series}</div>
                  <h4 className="text-xl font-serif text-white mb-2">{product.name}</h4>
                  <p className="text-[11px] text-white/32 leading-relaxed mb-2">{product.spec}</p>
                  <p className="text-xs text-white/50 mb-3">{product.price}</p>
                  <a href="#enquiry" className="text-[10px] font-medium tracking-[0.1em] uppercase text-mint border-b border-mint/30 pb-px hover:text-aqua transition-colors">
                    View Grill →
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Section */}
      <section id="compare" className="py-32 bg-teal-dark">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-16">
            <div className="flex items-center gap-3 mb-4">
              <span className="block w-6 h-px bg-mint/50" />
              <span className="text-[10px] font-medium tracking-[0.22em] uppercase text-mint">How We Compare</span>
            </div>
            <h3 className="text-4xl md:text-5xl font-serif text-white">The numbers speak.</h3>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse" style={{ tableLayout: "fixed" }}>
              <thead>
                <tr>
                  <th className="pb-6 text-[10px] font-medium tracking-[0.1em] uppercase text-white/20 w-40 border-b border-mint/15" />
                  <th className="pb-6 text-[10px] font-medium tracking-[0.1em] uppercase text-mint border-b-2 border-mint bg-mint/5 px-4">
                    BroilChef Paramount 540
                  </th>
                  <th className="pb-6 text-[10px] font-medium tracking-[0.1em] uppercase text-white/30 border-b border-white/10 px-4">
                    Weber Summit S-670
                  </th>
                  <th className="pb-6 text-[10px] font-medium tracking-[0.1em] uppercase text-white/30 border-b border-white/10 px-4">
                    Napoleon Prestige Pro 665
                  </th>
                </tr>
              </thead>
              <tbody className="text-sm">
                {specRows.map((row, i) => (
                  <tr key={i} className="border-b border-white/5 hover:bg-white/3 transition-colors">
                    <td className="py-5 text-[10px] font-medium tracking-[0.1em] uppercase text-white/20">{row[0]}</td>
                    <td className="py-5 text-white font-medium bg-mint/5 px-4">
                      <span className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-mint flex-shrink-0" />
                        {row[1]}
                      </span>
                    </td>
                    <td className="py-5 text-white/38 px-4">{row[2]}</td>
                    <td className="py-5 text-white/38 px-4">{row[3]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Story / Heritage Section */}
      <section id="story" className="relative py-32 md:py-48 flex items-center">
        <div className="absolute inset-0 z-0">
          <img src={storyBg} alt="Craftsmanship detail" className="w-full h-full object-cover opacity-30 mix-blend-luminosity" />
          <div className="absolute inset-0 bg-teal-deep/80" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
          <div>
            <div className="flex items-center gap-3 mb-5">
              <span className="block w-6 h-px bg-mint/50" />
              <span className="text-[10px] font-medium tracking-[0.22em] uppercase text-mint">The BroilChef Story</span>
            </div>
            <h3 className="text-4xl md:text-5xl font-serif text-white mb-8 leading-tight">
              Some things are<br />
              <em className="font-light text-white/80">worth doing right.</em>
            </h3>
            <p className="text-base text-white/52 font-light leading-relaxed mb-8">
              Forty years of manufacturing mastery. Commercial-grade 304 stainless steel on every cooking surface. European design that treats a grill like what it actually is — the centrepiece of your outdoor life.
              <br /><br />
              Built to outlast everything except the moments you create around it.
            </p>
            <a href="#" className="text-[10px] font-medium tracking-[0.14em] uppercase text-mint border-b border-mint/30 pb-0.5 inline-block hover:text-aqua hover:border-aqua/40 transition-colors">
              Our Story →
            </a>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-32 bg-teal-dark">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-5">
            <span className="block w-6 h-px bg-mint/50" />
            <span className="text-[10px] font-medium tracking-[0.22em] uppercase text-mint">What Owners Say</span>
          </div>
          <h3 className="text-4xl md:text-5xl font-serif text-white mb-16 leading-tight">
            The grill your guests<br />
            <em className="font-light text-mint/75">will ask about.</em>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-white/5">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-teal-deep p-12 border border-white/5"
            >
              <div className="flex gap-1 text-mint mb-8">
                {[1,2,3,4,5].map(i => <Star key={i} className="w-3.5 h-3.5 fill-current" />)}
              </div>
              <p className="text-xl md:text-2xl font-serif text-white leading-relaxed mb-8 italic">
                "The 82,000 BTUs hits differently. Preheated in under 8 minutes — the sear on a ribeye is better than restaurants I've paid $60 for. The 304 stainless still looks brand new after two seasons."
              </p>
              <div className="text-[11px] tracking-[0.1em] uppercase text-white/50">
                <span className="text-white">Tina W.</span> — Scottsdale, AZ
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-teal-deep p-12 border border-white/5"
            >
              <div className="flex gap-1 text-mint mb-8">
                {[1,2,3,4,5].map(i => <Star key={i} className="w-3.5 h-3.5 fill-current" />)}
              </div>
              <p className="text-xl md:text-2xl font-serif text-white leading-relaxed mb-8 italic">
                "I compared this to Napoleon and Weber for three weeks. The build quality at this price point is not close. The stainless is noticeably heavier gauge. It doesn't feel like a consumer grill."
              </p>
              <div className="text-[11px] tracking-[0.1em] uppercase text-white/50">
                <span className="text-white">Marcus T.</span> — Austin, TX
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Dealer Strip + Enquiry */}
      <section id="enquiry" className="py-32">
        <div className="max-w-7xl mx-auto px-6">
          {/* Dealer Strip */}
          <div className="flex items-center justify-between gap-8 flex-wrap mb-24 pb-16 border-b border-white/8">
            <div>
              <h3 className="text-3xl md:text-4xl font-serif text-white mb-2">
                Carry BroilChef in your showroom.
              </h3>
              <p className="text-sm text-mint/42 font-light">
                Industry-leading margins. A product your customers will ask for by name.
              </p>
            </div>
            <a href="mailto:dealers@broilchef.com" className="flex-shrink-0 px-6 py-3 border border-mint/30 text-mint text-[10px] font-medium tracking-[0.14em] uppercase hover:border-mint hover:text-aqua transition-colors">
              Dealer Enquiries →
            </a>
          </div>

          {/* Consumer Enquiry Form */}
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="block w-6 h-px bg-mint/50" />
              <span className="text-[10px] font-medium tracking-[0.22em] uppercase text-mint">Find a Dealer</span>
            </div>
            <h3 className="text-3xl md:text-4xl font-serif text-white mb-10">
              Ready to build your outdoor kitchen?
            </h3>
            <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-[10px] font-bold tracking-[0.12em] uppercase text-white/50 mb-2">First Name</label>
                  <input type="text" className="w-full bg-teal-dark border border-white/10 p-4 text-white focus:outline-none focus:border-mint transition-colors" />
                </div>
                <div>
                  <label className="block text-[10px] font-bold tracking-[0.12em] uppercase text-white/50 mb-2">Last Name</label>
                  <input type="text" className="w-full bg-teal-dark border border-white/10 p-4 text-white focus:outline-none focus:border-mint transition-colors" />
                </div>
              </div>
              <div>
                <label className="block text-[10px] font-bold tracking-[0.12em] uppercase text-white/50 mb-2">Email</label>
                <input type="email" className="w-full bg-teal-dark border border-white/10 p-4 text-white focus:outline-none focus:border-mint transition-colors" />
              </div>
              <div>
                <label className="block text-[10px] font-bold tracking-[0.12em] uppercase text-white/50 mb-2">ZIP / Postal Code</label>
                <input type="text" className="w-full bg-teal-dark border border-white/10 p-4 text-white focus:outline-none focus:border-mint transition-colors" />
              </div>
              <button className="w-full py-4 bg-mint text-teal-deep text-[10px] font-bold tracking-[0.16em] uppercase hover:bg-white transition-colors mt-4">
                Find Nearest Dealer
              </button>
            </form>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
