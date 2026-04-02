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
    name: "The Sovereign 42\"",
    type: "Built-In",
    price: "$5,499",
    btu: "102,000",
    burners: "4 + Sear",
    image: product1
  },
  {
    name: "The Sovereign Freestanding",
    type: "Freestanding",
    price: "$6,299",
    btu: "102,000",
    burners: "4 + Sear",
    image: product2
  },
  {
    name: "The Estate 32\"",
    type: "Built-In",
    price: "$3,899",
    btu: "82,000",
    burners: "3 + Sear",
    image: product3
  }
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
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-5xl md:text-7xl lg:text-8xl font-serif text-white leading-tight mb-6"
          >
            The Art of <br/>
            <span className="italic font-light text-mint">Outdoor Fire</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-12 font-light tracking-wide"
          >
            Uncompromising European craftsmanship. 304 stainless steel. A culinary instrument designed to outlast the kitchen it's built into.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
          >
            <a href="#collection" className="inline-flex items-center gap-3 px-8 py-4 bg-mint text-teal-deep text-sm font-semibold tracking-widest hover:bg-white transition-all duration-300">
              EXPLORE THE COLLECTION <ArrowRight className="w-4 h-4" />
            </a>
          </motion.div>
        </div>
      </section>

      {/* Credential Bar */}
      <section className="py-12 border-y border-white/10 bg-teal-dark">
        <div className="max-w-7xl mx-auto px-6 flex flex-wrap justify-between items-center gap-8 text-center md:text-left text-sm tracking-widest font-bold text-mint/80">
          <div className="w-full md:w-auto">304 STAINLESS STEEL</div>
          <div className="hidden md:block w-1 h-1 bg-mint/30 rounded-full" />
          <div className="w-full md:w-auto">82,000+ BTU POWER</div>
          <div className="hidden md:block w-1 h-1 bg-mint/30 rounded-full" />
          <div className="w-full md:w-auto">40 YEARS MANUFACTURING</div>
          <div className="hidden md:block w-1 h-1 bg-mint/30 rounded-full" />
          <div className="w-full md:w-auto">EUROPEAN DESIGN</div>
        </div>
      </section>

      {/* Collection Section */}
      <section id="collection" className="py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-20">
            <h2 className="text-sm font-bold tracking-widest text-mint mb-4">THE COLLECTION</h2>
            <h3 className="text-4xl md:text-5xl font-serif text-white">Instruments of Precision</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {products.map((product, idx) => (
              <motion.div 
                key={product.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: idx * 0.2 }}
                className="group cursor-pointer"
              >
                <div className="aspect-[4/3] bg-teal-dark mb-8 overflow-hidden flex items-center justify-center p-8 relative border border-white/5 group-hover:border-mint/30 transition-colors">
                  <div className="absolute inset-0 bg-gradient-to-t from-teal-deep/50 to-transparent z-10" />
                  <img src={product.image} alt={product.name} className="w-full h-full object-contain relative z-20 group-hover:scale-105 transition-transform duration-700" />
                </div>
                <div className="flex justify-between items-end mb-4">
                  <div>
                    <div className="text-xs text-mint mb-2 tracking-widest uppercase">{product.type}</div>
                    <h4 className="text-2xl font-serif text-white">{product.name}</h4>
                  </div>
                  <div className="text-lg text-white/80">{product.price}</div>
                </div>
                <div className="flex gap-4 text-xs text-white/50 border-t border-white/10 pt-4">
                  <span>{product.btu} BTU</span>
                  <span>•</span>
                  <span>{product.burners} BURNERS</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Section */}
      <section id="compare" className="py-32 bg-teal-dark">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-sm font-bold tracking-widest text-mint mb-4">THE BENCHMARK</h2>
            <h3 className="text-4xl md:text-5xl font-serif text-white max-w-2xl mx-auto leading-tight">
              We Don't Make Grills For Everyone. <br/>
              <span className="italic font-light text-white/70">We Make Them For You.</span>
            </h3>
          </div>

          <div className="max-w-4xl mx-auto overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr>
                  <th className="pb-8 font-serif text-xl text-white/50 w-1/3">Feature</th>
                  <th className="pb-8 font-serif text-2xl text-mint w-1/4 border-b-2 border-mint">BroilChef</th>
                  <th className="pb-8 font-serif text-xl text-white/40 w-1/4">Weber Summit</th>
                  <th className="pb-8 font-serif text-xl text-white/40 w-1/4">Napoleon Prestige</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                {[
                  ["Construction", "100% 304 Stainless", "Mixed Materials", "Mixed Materials"],
                  ["BTU Output (32\")", "82,000", "60,000", "66,000"],
                  ["Ignition System", "Flame Thrower", "Snap-Jet", "Jetfire"],
                  ["Grates", "8mm Solid Hex", "9mm Rods", "Wave Rods"],
                  ["Warranty", "Lifetime Limited", "15 Years", "Lifetime Limited"],
                ].map((row, i) => (
                  <tr key={i} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                    <td className="py-6 font-medium tracking-wide text-white/70">{row[0]}</td>
                    <td className="py-6 text-white font-semibold flex items-center gap-2">
                      <Check className="w-4 h-4 text-mint" /> {row[1]}
                    </td>
                    <td className="py-6 text-white/40">{row[2]}</td>
                    <td className="py-6 text-white/40">{row[3]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Heritage Section */}
      <section id="heritage" className="relative py-32 md:py-48 flex items-center">
        <div className="absolute inset-0 z-0">
          <img src={storyBg} alt="Craftsmanship detail" className="w-full h-full object-cover opacity-30 mix-blend-luminosity" />
          <div className="absolute inset-0 bg-teal-deep/80" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
          <div>
            <h2 className="text-sm font-bold tracking-widest text-mint mb-4">OUR HERITAGE</h2>
            <h3 className="text-4xl md:text-6xl font-serif text-white mb-8 leading-tight">
              Four Decades of <br/>
              <span className="italic font-light text-white/80">Refinement.</span>
            </h3>
            <p className="text-lg text-white/70 font-light leading-relaxed mb-8">
              BroilChef was born from a singular obsession: to build an outdoor cooking instrument that rivals the finest indoor culinary equipment. 
              <br/><br/>
              Where others use plastic knobs and mixed metals to cut costs, we use solid cast zinc and 304 commercial-grade stainless steel. Every weld is hand-finished. Every burner is tested. Because true luxury isn't a logo—it's materials, engineering, and time.
            </p>
            <a href="#enquiry" className="border-b border-mint text-mint pb-1 hover:text-white hover:border-white transition-colors tracking-widest text-sm font-bold">
              READ OUR STORY
            </a>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-32 bg-teal-dark">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-teal-deep p-12 border border-white/5 relative"
            >
              <div className="flex gap-1 text-mint mb-8">
                {[1,2,3,4,5].map(i => <Star key={i} className="w-4 h-4 fill-current" />)}
              </div>
              <p className="text-xl md:text-2xl font-serif text-white leading-relaxed mb-8">
                "We were deciding between a built-in Napoleon and the BroilChef Sovereign. The moment we felt the weight of the hood and the solid brass valves, the decision was made. It's the crown jewel of our patio."
              </p>
              <div className="text-sm tracking-widest text-white/50 uppercase">
                <span className="text-white">James T.</span> — Scottsdale, AZ
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-teal-deep p-12 border border-white/5 relative"
            >
              <div className="flex gap-1 text-mint mb-8">
                {[1,2,3,4,5].map(i => <Star key={i} className="w-4 h-4 fill-current" />)}
              </div>
              <p className="text-xl md:text-2xl font-serif text-white leading-relaxed mb-8">
                "I've cooked on everything in my 20 years as a chef. The heat distribution and recovery time on the Estate model is astonishing. It looks like a piece of art but performs like a tank."
              </p>
              <div className="text-sm tracking-widest text-white/50 uppercase">
                <span className="text-white">Chef Marcus R.</span> — Austin, TX
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Dealer Enquiry */}
      <section id="enquiry" className="py-32">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-serif text-white mb-6">Ready to Build Your Kitchen?</h2>
          <p className="text-lg text-white/70 font-light mb-12">
            BroilChef is exclusively available through our network of premium outdoor living design centers. Contact us to find a showroom near you.
          </p>
          <form className="space-y-6 text-left" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-bold tracking-widest text-white/50 mb-2">FIRST NAME</label>
                <input type="text" className="w-full bg-teal-dark border border-white/10 p-4 text-white focus:outline-none focus:border-mint transition-colors" />
              </div>
              <div>
                <label className="block text-xs font-bold tracking-widest text-white/50 mb-2">LAST NAME</label>
                <input type="text" className="w-full bg-teal-dark border border-white/10 p-4 text-white focus:outline-none focus:border-mint transition-colors" />
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold tracking-widest text-white/50 mb-2">EMAIL</label>
              <input type="email" className="w-full bg-teal-dark border border-white/10 p-4 text-white focus:outline-none focus:border-mint transition-colors" />
            </div>
            <div>
              <label className="block text-xs font-bold tracking-widest text-white/50 mb-2">ZIP CODE</label>
              <input type="text" className="w-full bg-teal-dark border border-white/10 p-4 text-white focus:outline-none focus:border-mint transition-colors" />
            </div>
            <button className="w-full py-5 bg-mint text-teal-deep font-bold tracking-widest hover:bg-white transition-colors mt-8">
              FIND NEAREST DEALER
            </button>
          </form>
        </div>
      </section>

      <Footer />
    </div>
  );
}
