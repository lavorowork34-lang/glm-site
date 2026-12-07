"use client";

import { motion } from "framer-motion";
import { Button } from "./ui/button";
import { Download, Smartphone, Sparkles, Bot } from "lucide-react";

export default function AppDownload3D() {
  return (
    <section className="py-24 px-4 bg-gradient-to-br from-indigo-900 via-blue-900 to-black text-white relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-500/20 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-indigo-500/20 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2 pointer-events-none" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-300 font-semibold mb-6">
            <Sparkles className="w-4 h-4" />
            <span>Coming Soon</span>
          </div>
          <h2 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Il Futuro del Fitness <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">
              con Intelligenza Artificiale
            </span>
          </h2>
          <p className="text-xl text-blue-100 mb-8 leading-relaxed max-w-lg">
            Un'app rivoluzionaria che impara da te. Piani di allenamento adattivi, nutrizione dinamica e un coach AI sempre al tuo fianco.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="https://github.com/lavorowork34-lang/gestore/releases/tag/glmapp" target="_blank" rel="noopener noreferrer">
              <Button size="lg" className="bg-white text-blue-900 hover:bg-blue-50 font-bold px-8 py-6 rounded-full text-lg shadow-xl shadow-blue-900/20">
                <Download className="w-5 h-5 mr-2" />
                Download
              </Button>
            </a>
          </div>

          <div className="mt-12 flex items-center gap-8 text-sm font-medium text-blue-300">
            <div className="flex items-center gap-2">
              <Bot className="w-5 h-5" />
              AI Coach
            </div>
            <div className="flex items-center gap-2">
              <Smartphone className="w-5 h-5" />
              iOS & Android
            </div>
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5" />
              Personalizzazione Totale
            </div>
          </div>
        </motion.div>

        {/* App Preview Visual */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="relative mx-auto w-[300px] h-[600px] bg-gray-900 rounded-[3rem] border-[8px] border-gray-800 shadow-2xl overflow-hidden">
             {/* Mock App Interface */}
             <div className="absolute inset-0 bg-gradient-to-b from-gray-900 to-black p-6 flex flex-col">
                <div className="flex justify-between items-center mb-8 pt-8">
                  <div className="w-8 h-8 bg-gray-800 rounded-full" />
                  <div className="w-24 h-6 bg-gray-800 rounded-full" />
                </div>
                
                <div className="w-full h-40 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl mb-6 p-4 flex flex-col justify-between">
                  <div className="w-8 h-8 bg-white/20 rounded-full" />
                  <div className="space-y-2">
                    <div className="w-3/4 h-4 bg-white/20 rounded" />
                    <div className="w-1/2 h-4 bg-white/20 rounded" />
                  </div>
                </div>

                <div className="space-y-4 flex-1">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="flex items-center gap-4 p-3 bg-gray-800/50 rounded-xl">
                      <div className="w-12 h-12 bg-gray-700/50 rounded-lg" />
                      <div className="flex-1 space-y-2">
                        <div className="w-full h-3 bg-gray-700/50 rounded" />
                        <div className="w-2/3 h-2 bg-gray-700/50 rounded" />
                      </div>
                    </div>
                  ))}
                </div>
                
                {/* AI Chat Bubble */}
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1, duration: 0.5 }}
                  className="absolute bottom-24 left-6 right-6 p-4 bg-blue-600/90 backdrop-blur-md rounded-2xl shadow-lg border border-blue-400/30"
                >
                  <div className="flex gap-3">
                    <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-white text-xs">AI</div>
                    <div className="flex-1">
                      <p className="text-xs text-blue-100 mb-1">Coach Virtuale</p>
                      <p className="text-sm text-white font-medium">Ottimo lavoro! Hai completato l'obiettivo calorico oggi.</p>
                    </div>
                  </div>
                </motion.div>
             </div>
          </div>
          
          {/* Decorative Rings */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] border border-blue-500/20 rounded-full -z-10" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] border border-indigo-500/10 rounded-full -z-20" />
        </motion.div>
      </div>
    </section>
  );
}
