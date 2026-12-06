"use client"

import { useRef, useState } from "react"
import { motion } from "framer-motion"

export default function VortexVideo() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isReady, setIsReady] = useState(false)

  const videoUrl = "/api/video-proxy"

  const togglePlay = () => {
    const video = videoRef.current
    if (!video) return
    if (video.paused) {
      video.play()
    } else {
      video.pause()
    }
  }

  return (
    <section className="relative w-full py-24 overflow-hidden bg-gradient-to-br from-sky-50 via-white to-blue-50 dark:from-gray-900 dark:via-blue-950 dark:to-black transition-colors duration-500">
      {/* Background orbs coerenti col sito */}
      <motion.div
        className="absolute top-0 left-1/4 w-[500px] h-[500px] rounded-full blur-3xl pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(135,206,250,0.25) 0%, rgba(70,130,180,0.15) 50%, rgba(25,55,109,0) 100%)" }}
        animate={{ scale: [1, 1.2, 1], x: [0, 80, 0], y: [0, -40, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="absolute bottom-0 right-1/4 w-[400px] h-[400px] rounded-full blur-3xl pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(135,206,250,0.2) 0%, rgba(70,130,180,0.1) 50%, rgba(25,55,109,0) 100%)" }}
        animate={{ scale: [1, 1.3, 1], x: [0, -60, 0], y: [0, 40, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
      />

      <div className="max-w-7xl mx-auto px-4 w-full flex flex-col items-center relative z-10">
        {/* Titolo */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-8 text-center"
        >
          <h3
            className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-white"
            style={{ fontFamily: "'Poppins', sans-serif" }}
          >
            Per saperne di più riproduci il video
          </h3>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="w-full max-w-6xl relative"
        >
          {/* Video Container */}
          <div
            className="relative group rounded-[2.5rem] overflow-hidden shadow-2xl border border-sky-200 dark:border-sky-800"
            style={{ paddingBottom: "56.25%" }}
          >
            <video
              ref={videoRef}
              playsInline
              preload="metadata"
              onClick={togglePlay}
              onCanPlay={() => setIsReady(true)}
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              onEnded={() => setIsPlaying(false)}
              className="absolute inset-0 w-full h-full object-cover cursor-pointer"
              src={videoUrl}
            />

            {/* Loading spinner */}
            {!isReady && (
              <div className="absolute inset-0 flex items-center justify-center bg-sky-50 dark:bg-gray-900 pointer-events-none">
                <div className="w-10 h-10 border-2 border-sky-400 border-t-transparent rounded-full animate-spin" />
              </div>
            )}

            {/* Bordo decorativo */}
            <div className="absolute inset-0 pointer-events-none border-2 border-sky-500/20 rounded-[2.5rem] group-hover:border-sky-500/40 transition-colors duration-500" />

            {/* Play overlay */}
            {!isPlaying && isReady && (
              <div
                onClick={togglePlay}
                className="absolute inset-0 flex items-center justify-center bg-black/20 cursor-pointer hover:bg-black/30 transition-colors"
              >
                <div className="w-16 h-16 rounded-full bg-sky-500/80 flex items-center justify-center backdrop-blur-sm hover:scale-110 transition-transform duration-300">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="white">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
