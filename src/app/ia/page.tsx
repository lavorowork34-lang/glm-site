"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, Brain, Bot, Cpu, MessageSquare, Mic, Play, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Navigation3D from "@/components/Navigation3D";
import Footer3D from "@/components/Footer3D";
import CustomCursor from "@/components/CustomCursor";
import BackgroundEffects from "@/components/BackgroundEffects";

import HeyGenAvatar from "@/components/HeyGenAvatar";

export default function IAPage() {
  return (
    <main className="relative min-h-screen overflow-x-hidden">
      <CustomCursor />
      <BackgroundEffects />
      <Navigation3D />

      <div className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Hero Section */}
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
                <div className="p-4 bg-gradient-to-br from-blue-500/10 to-indigo-700/10 dark:from-blue-400/10 dark:to-indigo-600/10 rounded-2xl backdrop-blur-sm border border-blue-500/20">
                  <Sparkles className="w-16 h-16 text-blue-600 dark:text-blue-400" />
                </div>
              </motion.div>

              <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-600 via-indigo-500 to-sky-500 bg-clip-text text-transparent">
                Integrazione IA HeyGen
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed">
                Incontra il tuo assistente virtuale di nuova generazione. Grazie alla tecnologia HeyGen, 
                l'intelligenza artificiale prende vita con un avatar realistico pronto a guidarti nel tuo percorso di benessere.
              </p>
            </motion.div>

            {/* HeyGen Integration Logic Container */}
            <div className="grid lg:grid-cols-2 gap-12 items-center mb-24">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
              >
                <HeyGenAvatar />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
                className="space-y-8"
              >
                <div className="space-y-4">
                  <div className="flex items-center gap-3 text-blue-600 dark:text-blue-400">
                    <Brain className="w-6 h-6" />
                    <span className="font-bold uppercase tracking-widest text-sm">Tecnologia Avanzata</span>
                  </div>
                  <h2 className="text-4xl font-bold text-gray-900 dark:text-white">
                    Interazione Real-Time a Bassa Latenza
                  </h2>
                  <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
                    L'avatar non è solo un video, ma un'entità reattiva alimentata da modelli di linguaggio 
                    di ultima generazione e sincronizzazione labiale perfetta fornita da HeyGen.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {[
                    { title: "Sincronizzazione", desc: "Lip-sync perfetto in oltre 100 lingue.", icon: Bot },
                    { title: "Personalizzazione", desc: "Avatar che riflette il tuo stile unico.", icon: Settings },
                  ].map((item, i) => (
                    <div key={i} className="p-6 bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm rounded-3xl border border-gray-200 dark:border-gray-700">
                      <item.icon className="w-8 h-8 text-blue-500 mb-4" />
                      <h4 className="font-bold mb-2">{item.title}</h4>
                      <p className="text-xs text-gray-500 dark:text-gray-400">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Features Grid */}
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  title: "Streaming SDK",
                  icon: Cpu,
                  text: "Utilizziamo l'SDK HeyGen per garantire sessioni di streaming fluide e sicure direttamente nel browser."
                },
                {
                  title: "Interazione Vocale",
                  icon: Mic,
                  text: "Parla direttamente con l'avatar. Il sistema riconosce la tua voce e risponde istantaneamente."
                },
                {
                  title: "Knowledge Base",
                  icon: MessageSquare,
                  text: "L'avatar è addestrato sui contenuti del dottore per fornire risposte precise e contestualizzate."
                }
              ].map((feature, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 + i * 0.1 }}
                >
                  <Card className="p-8 h-full bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm border-blue-500/10 hover:border-blue-500/30 transition-all group">
                    <div className="w-12 h-12 rounded-2xl bg-blue-500/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                      <feature.icon className="w-6 h-6 text-blue-500" />
                    </div>
                    <h4 className="text-xl font-bold mb-4">{feature.title}</h4>
                    <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                      {feature.text}
                    </p>
                  </Card>
                </motion.div>
              ))}
            </div>
        </div>
      </div>

      <Footer3D />
    </main>
  );
}
