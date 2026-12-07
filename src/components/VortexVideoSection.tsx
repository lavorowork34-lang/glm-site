"use client"

import { motion } from "framer-motion"
import { Vortex } from "./ui/vortex"
import { Play } from "lucide-react"

export function VortexVideoSection() {
  return (
    <section className="relative w-full py-24 bg-black overflow-hidden">
      <Vortex
        text="GLM Revolution"
        rangeY={200}
        particleCount={500}
        baseHue={200}
        className="flex items-center justify-center"
      >
        <div className="container mx-auto px-4 relative z-20">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="flex flex-col items-center"
          >
            {/* Video Container */}
            <div className="relative w-full max-w-5xl aspect-video rounded-3xl overflow-hidden border border-white/10 shadow-[0_0_50px_rgba(56,189,248,0.2)] bg-gray-900/50 backdrop-blur-sm group">
              {/* This is where the video goes */}
              <div className="absolute inset-0 flex items-center justify-center bg-black/40 group-hover:bg-black/20 transition-colors duration-500">
                <div className="w-24 h-24 rounded-full bg-sky-500/20 backdrop-blur-xl border border-sky-400/50 flex items-center justify-center group-hover:scale-110 group-hover:bg-sky-500/40 transition-all duration-500 cursor-pointer">
                  <Play className="w-10 h-10 text-white fill-white ml-1" />
                </div>
              </div>
              
              {/* Video Placeholder or actual video tag */}
              {/* <video 
                src="/path-to-video.mp4" 
                className="w-full h-full object-cover"
                poster="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=1600"
                controls
              /> */}
              <img 
                src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=1600" 
                alt="GLM Revolution Video"
                className="w-full h-full object-cover opacity-60"
              />

              {/* Decorative Overlay */}
              <div className="absolute inset-0 pointer-events-none border-[20px] border-black/10 mix-blend-overlay" />
            </div>

            <div className="mt-12 text-center">
              <h3 className="text-3xl md:text-5xl font-black text-white mb-4 tracking-tighter uppercase italic">
                Entra nella <span className="text-sky-400">Rivoluzione</span>
              </h3>
              <p className="text-gray-400 max-w-2xl mx-auto text-lg">
                Scopri come il metodo Macro Balance Synergy sta trasformando la vita di migliaia di persone.
              </p>
            </div>
          </motion.div>
        </div>
      </Vortex>
    </section>
  )
}
