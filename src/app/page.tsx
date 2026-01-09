import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import AIChat from "@/components/Chat/AIChat";
import PropertyShowcase from "@/components/PropertyShowcase";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#050505]">
      <Navbar />
      <Hero />
      <PropertyShowcase />

      {/* AI Agent */}
      <AIChat />

      {/* Footer Minimalist */}
      <footer className="py-20 border-t border-gold/5 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-10">
          <div className="text-xl font-black text-white tracking-widest">
            ELYSIUM <span className="text-gold">DUBAI</span>
          </div>
          <div className="text-[#444] text-[10px] tracking-[0.3em] font-medium">
            © 2026 ELYSIUM ESTATES. ALL RIGHTS RESERVED. PRIVATE PORTFOLIO.
          </div>
          <div className="flex gap-8 text-[#AAA] text-xs tracking-widest">
            <a href="#" className="hover:text-gold transition-colors">PRIVACY</a>
            <a href="#" className="hover:text-gold transition-colors">TERMS</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
