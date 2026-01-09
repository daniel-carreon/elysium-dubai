"use client";

import { motion } from "framer-motion";
import { MapPin, Diamond, ArrowUpRight } from "lucide-react";
import Image from "next/image";

const properties = [
    {
        title: "The Sky Palace",
        location: "Palm Jumeirah",
        price: "$12.5M",
        image: "/sky_palace.png",
        specs: "5 Beds | 7,200 sqft"
    },
    {
        title: "Horizon Penthouse",
        location: "Downtown Dubai",
        price: "$8.9M",
        image: "/horizon.png",
        specs: "4 Beds | 5,500 sqft"
    },
    {
        title: "Azure Villa",
        location: "Emirates Hills",
        price: "$15.0M",
        image: "/sky_palace.png",
        specs: "6 Beds | 11,000 sqft"
    }
];

export default function PropertyShowcase() {
    return (
        <section className="py-32 px-6 max-w-7xl mx-auto" id="residences">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                <div>
                    <span className="text-gold tracking-[0.3em] text-xs font-bold mb-4 block">CURATED PORTFOLIO</span>
                    <h2 className="text-4xl md:text-5xl font-black text-white">SIGNATURE <span className="gold-gradient">RESIDENCES</span></h2>
                </div>
                <p className="text-[#AAA] max-w-md text-sm leading-relaxed">
                    Nuestra selección de propiedades representa el pináculo del diseño arquitectónico y la exclusividad en los distritos más codiciados de los Emiratos.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                {properties.map((p, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        viewport={{ once: true }}
                        whileHover={{ y: -10 }}
                        className="glass rounded-3xl overflow-hidden group border-gold/5 glow"
                    >
                        <div className="relative h-80 overflow-hidden">
                            <Image
                                src={p.image}
                                alt={p.title}
                                fill
                                className="object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                            <div className="absolute top-6 right-6 px-4 py-2 bg-black/50 backdrop-blur-md rounded-full text-gold text-xs font-black tracking-widest border border-gold/20">
                                {p.price}
                            </div>
                        </div>

                        <div className="p-8">
                            <div className="flex items-center gap-2 text-gold-muted text-[10px] tracking-[0.2em] font-bold mb-2 uppercase">
                                <MapPin size={12} /> {p.location}
                            </div>
                            <h3 className="text-xl font-bold text-white mb-4 group-hover:text-gold transition-colors">{p.title}</h3>
                            <div className="flex items-center justify-between">
                                <span className="text-[#666] text-xs tracking-wider">{p.specs}</span>
                                <button className="w-10 h-10 rounded-full glass border-gold/10 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-black transition-all">
                                    <ArrowUpRight size={18} />
                                </button>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
