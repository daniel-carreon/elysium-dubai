"use client";

import { motion } from "framer-motion";
import { ChevronRight, Play } from "lucide-react";
import Image from "next/image";

export default function Hero() {
    return (
        <section className="relative h-screen flex items-center justify-center overflow-hidden">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="/dubai_skyline_luxury.png"
                    alt="Dubai Luxury Skyline"
                    fill
                    className="object-cover scale-105"
                    priority
                />
                <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px]" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent" />
            </div>

            <div className="relative z-10 text-center px-6 max-w-5xl">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <span className="text-gold tracking-[0.3em] text-xs font-bold mb-4 block">
                        INTRODUCING THE APEX OF LUXURY
                    </span>
                    <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-6 text-white leading-[0.9]">
                        REDEFINING <br />
                        <span className="gold-gradient">THE HORIZON</span>
                    </h1>
                    <p className="text-[#AAA] text-lg md:text-xl max-w-2xl mx-auto mb-10 font-light tracking-wide">
                        Exclusive residences in the heart of the world's most vibrant city. Where architectural mastery meets the Arabian Gulf.
                    </p>

                    <div className="flex flex-col md:flex-row items-center justify-center gap-6">
                        <motion.button
                            whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(212, 175, 55, 0.4)" }}
                            className="px-10 py-5 rounded-full bg-gold text-black font-black text-sm tracking-widest flex items-center gap-3"
                        >
                            VIEW LISTINGS <ChevronRight size={18} />
                        </motion.button>

                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            className="px-10 py-5 rounded-full glass border-gold/20 text-white font-bold text-sm tracking-widest flex items-center gap-3"
                        >
                            TOUR VIRTUAL <Play size={18} fill="white" />
                        </motion.button>
                    </div>
                </motion.div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute bottom-10 left-10 hidden lg:block">
                <div className="flex items-center gap-4 text-xs tracking-widest text-[#666]">
                    <div className="w-12 h-[1px] bg-gold-muted" />
                    ESTABLISHED 1998
                </div>
            </div>
        </section>
    );
}
