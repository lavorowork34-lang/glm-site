"use client";

import { motion } from "framer-motion";
import { ShoppingBag, BookOpen, Gift, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Link from "next/link";
import CustomCursor from "@/components/CustomCursor";
import BackgroundEffects from "@/components/BackgroundEffects";
import Navigation3D from "@/components/Navigation3D";
import Footer3D from "@/components/Footer3D";
import { FloatingCart } from "@/components/FloatingCart";

export default function StorePage() {
  const categories = [
    {
      id: "corsi",
      title: "Corsi",
      description: "Percorsi formativi completi per la tua salute e il tuo benessere.",
      icon: BookOpen,
      href: "/store/corsi",
      color: "from-sky-500 to-blue-600",
      image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&q=80"
    },
    {
      id: "gadget",
      title: "Gadget ed eBook",
      description: "Accessori, prodotti esclusivi ed eBook per il tuo stile di vita sano.",
      icon: Gift,
      href: "/store/gadget",
      color: "from-purple-500 to-pink-600",
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80"
    }
  ];

  return (
    <main className="relative min-h-screen overflow-x-hidden">
      <CustomCursor />
      <BackgroundEffects />
      <Navigation3D />

      <div className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200, damping: 15 }}
              className="inline-block mb-6"
            >
              <div className="p-4 bg-gradient-to-br from-sky-500/10 to-blue-700/10 dark:from-sky-400/10 dark:to-blue-600/10 rounded-2xl backdrop-blur-sm border border-sky-500/20">
                <ShoppingBag className="w-16 h-16 text-sky-600 dark:text-sky-400" />
              </div>
            </motion.div>

            <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-sky-500 to-blue-700 dark:from-sky-400 dark:to-blue-600 bg-clip-text text-transparent">
              Il Nostro Store
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Scegli tra i nostri percorsi formativi o scopri i gadget esclusivi
            </p>
          </motion.div>

          {/* Categories Grid */}
          <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            {categories.map((category, index) => (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, x: index === 0 ? -50 : 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + index * 0.1 }}
                whileHover={{ y: -10 }}
              >
                <Link href={category.href}>
                  <Card className="group overflow-hidden bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm border-sky-500/20 hover:border-sky-500/40 transition-all duration-500 shadow-2xl hover:shadow-sky-500/20 cursor-pointer h-full">
                    <div className="relative h-64 overflow-hidden">
                      <motion.img
                        src={category.image}
                        alt={category.title}
                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                        whileHover={{ scale: 1.1 }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                      <div className="absolute bottom-6 left-6 flex items-center gap-3">
                        <div className={`p-3 rounded-xl bg-gradient-to-br ${category.color} text-white shadow-lg`}>
                          <category.icon className="w-8 h-8" />
                        </div>
                        <h2 className="text-3xl font-bold text-white uppercase tracking-wider">
                          {category.title}
                        </h2>
                      </div>
                    </div>
                    <div className="p-8">
                      <p className="text-lg text-gray-600 dark:text-gray-400 mb-6">
                        {category.description}
                      </p>
                      <Button
                        className={`w-full bg-gradient-to-r ${category.color} text-white group-hover:shadow-lg transition-all duration-300`}
                      >
                        Esplora {category.title}
                        <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </div>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

        <Footer3D />
        <FloatingCart />
      </main>
  );
}
