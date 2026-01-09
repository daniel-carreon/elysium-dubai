"use client";

import { motion } from "framer-motion";
import { Menu, X, Home, Diamond, Phone, MapPin } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4">
      <div className="max-w-7xl mx-auto glass rounded-full px-8 py-3 flex items-center justify-between border-gold/10 glow">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-2xl font-bold tracking-tighter gold-gradient"
        >
          ELYSIUM DUBAI
        </motion.div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium tracking-widest text-[#AAA]">
          {["RESIDENCES", "PENTHOUSES", "INVEST", "ABOUT"].map((item) => (
            <motion.a
              key={item}
              href={`#${item.toLowerCase()}`}
              whileHover={{ color: "#D4AF37", y: -1 }}
              className="transition-colors"
            >
              {item}
            </motion.a>
          ))}
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="hidden md:block px-6 py-2 rounded-full gold-gradient font-bold text-xs tracking-widest text-black glow"
        >
          ENQUIRE NOW
        </motion.button>

        {/* Mobile Toggle */}
        <button className="md:hidden text-gold" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-20 left-6 right-6 glass rounded-2xl p-6 flex flex-col gap-4 md:hidden border-gold/10"
        >
          {["RESIDENCES", "PENTHOUSES", "INVEST", "ABOUT"].map((item) => (
            <a key={item} href="#" className="text-sm tracking-widest text-gold/80 hover:text-gold transition-colors">
              {item}
            </a>
          ))}
        </motion.div>
      )}
    </nav>
  );
}
