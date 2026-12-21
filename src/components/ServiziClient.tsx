"use client";

import Navigation3D from "@/components/Navigation3D";
import Services3D from "@/components/Services3D";
import Footer3D from "@/components/Footer3D";
import CustomCursor from "@/components/CustomCursor";
import BackgroundEffects from "@/components/BackgroundEffects";
import { motion } from "framer-motion";

export default function ServiziClient() {
  return (
    <main className="relative overflow-x-hidden">
      <CustomCursor />
      <BackgroundEffects />
      <Navigation3D />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-16 px-4 bg-gradient-to-br from-white via-slate-50 to-blue-50 dark:from-gray-900 dark:via-gray-800 dark:to-black transition-colors duration-500">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-6xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-sky-500 to-blue-700 bg-clip-text text-transparent">
              I miei servizi a Pescara
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-400 max-w-4xl mx-auto">
              Soluzioni personalizzate per il tuo benessere: dalla nutrizione clinica al coaching lifestyle
            </p>
          </motion.div>
        </div>
      </section>

      <Services3D />
      <Footer3D />
    </main>
  );
}
