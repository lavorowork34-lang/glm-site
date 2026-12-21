"use client";

import Navigation3D from "@/components/Navigation3D";
import Footer3D from "@/components/Footer3D";
import CustomCursor from "@/components/CustomCursor";
import BackgroundEffects from "@/components/BackgroundEffects";
import { motion } from "framer-motion";

export default function ChiSonoClient() {
  return (
    <main className="relative overflow-x-hidden">
      <CustomCursor />
      <BackgroundEffects showParticles={false} />
      <Navigation3D />

      {/* HERO */}
      <section className="relative pt-32 pb-16 px-4 bg-gradient-to-br from-white via-slate-50 to-blue-50 dark:from-gray-900 dark:via-gray-800 dark:to-black transition-colors duration-500">
        <div className="max-w-7xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-6xl md:text-7xl font-bold bg-gradient-to-r from-sky-500 to-blue-700 bg-clip-text text-transparent"
          >
            Chi sono: le mie specializzazioni
          </motion.h1>
        </div>
      </section>

      {/* BOX VERTICALE - 1200px */}
      <section className="py-20 px-4">
        <div className="mx-auto max-w-[1200px]">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-2xl overflow-hidden shadow-xl"
          >
            <iframe
              src="https://posture-glow.lovable.app/"
              className="w-full h-[1000px] border-none"
              loading="lazy"
            />
          </motion.div>
        </div>
      </section>

      <Footer3D />
    </main>
  );
}
