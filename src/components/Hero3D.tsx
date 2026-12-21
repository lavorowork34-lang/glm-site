"use client";

import { motion } from "framer-motion";
import { Button } from "./ui/button";
import MatrixLoader from "./MatrixLoader";

export default function Hero3D() {
    return (
      <>
        {/* Loader */}
        <MatrixLoader />

        {/* Main section content */}
        <section className="relative min-h-screen lg:min-h-screen w-full overflow-hidden bg-gradient-to-br from-sky-50 via-white to-blue-50 dark:from-gray-900 dark:via-blue-950 dark:to-black transition-colors duration-500 py-20 lg:py-0">

        {/* Animated Background Orbs */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <motion.div
            className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-3xl"
            style={{ background: "radial-gradient(circle, rgba(135,206,250,0.3) 0%, rgba(70,130,180,0.2) 50%, rgba(25,55,109,0) 100%)" }}
            animate={{ scale: [1, 1.2, 1], x: [0, 100, 0], y: [0, -50, 0], rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          />
          <motion.div
            className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full blur-3xl"
            style={{ background: "radial-gradient(circle, rgba(135,206,250,0.25) 0%, rgba(70,130,180,0.15) 50%, rgba(25,55,109,0) 100%)" }}
            animate={{ scale: [1, 1.3, 1], x: [0, -100, 0], y: [0, 50, 0], rotate: -360 }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          />
          <motion.div
            className="absolute top-1/2 left-1/2 w-72 h-72 rounded-full blur-2xl"
            style={{ background: "radial-gradient(circle, rgba(135,206,250,0.35) 0%, rgba(70,130,180,0.2) 50%, rgba(25,55,109,0) 0%)" }}
            animate={{ scale: [1, 1.5, 1], rotate: [0, 180, 360] }}
            transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>

        {/* Contenuto Hero */}
        <div className="relative z-10 flex min-h-screen lg:h-full items-center pt-20 lg:pt-32 xl:pt-40 px-4">
          <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
            <div className="text-center lg:text-left">
              <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} >
                <motion.div
                  className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-sky-100/80 dark:bg-blue-900/30 backdrop-blur-sm border border-sky-200 dark:border-sky-800 mb-6"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.1 }}
                >
                  <span className="w-2 h-2 bg-sky-500 rounded-full animate-pulse" />
                  <p className="text-sm md:text-base font-medium text-sky-700 dark:text-sky-300 tracking-wide">
                    IL DOC DELLA SALUTE
                  </p>
                </motion.div>

                <motion.h1
                  className="text-4xl md:text-6xl lg:text-7xl xl:text-8xl font-bold mb-4 bg-gradient-to-r from-sky-500 to-blue-700 dark:from-sky-400 dark:to-blue-600 bg-clip-text text-transparent drop-shadow-2xl"
                  style={{ fontFamily: "'Poppins', sans-serif" }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  Dott. Gianlorenzo Malvasi
                </motion.h1>

                  <motion.p
                    className="text-lg md:text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                  >
                    BIOLOGO NUTRIZIONISTA, CHINESIOLOGO e POSTUROLOGO CLINICO A PESCARA
                    <br />
                    <span className="text-sky-600 dark:text-sky-400 font-medium">
                      Il tuo Dottore per una vita più sana e equilibrata
                    </span>
                  </motion.p>
              </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.6 }}
                  className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-10"
                >
                  <motion.div whileHover={{ scale: 1.05, y: -5 }} whileTap={{ scale: 0.95 }}>
                    <a href="#contact" className="block w-full sm:w-auto">
                      <Button
                        size="lg"
                        className="text-lg px-8 py-6 bg-gradient-to-r from-sky-500 to-blue-700 hover:from-sky-600 hover:to-blue-800 text-white rounded-full shadow-2xl hover:shadow-sky-500/50 transition-all duration-300 w-full"
                        style={{ fontFamily: "'Poppins', sans-serif" }}
                      >
                        Prenota Consulenza
                      </Button>
                    </a>
                  </motion.div>
                  <motion.div whileHover={{ scale: 1.05, y: -5 }} whileTap={{ scale: 0.95 }}>
                    <a href="#method" className="block w-full sm:w-auto">
                      <Button
                        size="lg"
                        variant="outline"
                        className="text-lg px-8 py-6 border-2 border-sky-500 text-sky-600 dark:text-sky-400 hover:bg-sky-50 dark:hover:bg-blue-950 rounded-full shadow-xl transition-all duration-300 w-full"
                        style={{ fontFamily: "'Poppins', sans-serif" }}
                      >
                        Scopri il Percorso
                      </Button>
                    </a>
                  </motion.div>
                </motion.div>

              {/* AI Badge with Logos */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="flex flex-col items-center lg:items-start gap-4"
              >
                <div className="inline-flex flex-wrap items-center justify-center lg:justify-start gap-3 px-4 py-3 rounded-2xl bg-white/50 dark:bg-gray-900/50 backdrop-blur-md border border-sky-200 dark:border-sky-800 shadow-lg">
                  <div className="flex items-center gap-2 border-r border-sky-100 dark:border-sky-800 pr-3 mr-1">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-sky-500 dark:text-sky-400">Optimized for</span>
                  </div>
                    <div className="flex items-center gap-3">
                      {/* ChatGPT */}
                      <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current text-emerald-600 dark:text-emerald-400" title="ChatGPT">
                        <path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5153-4.9066 6.0462 6.0462 0 0 0-3.947-3.1359 6.0432 6.0432 0 0 0-5.1351 1.1351 6.0163 6.0163 0 0 0-4.4365 0 6.0524 6.0524 0 0 0-5.135-1.1351 6.0462 6.0462 0 0 0-3.947 3.1359 5.9847 5.9847 0 0 0-.5153 4.9066 6.054 6.054 0 0 0 1.1351 5.135 5.9847 5.9847 0 0 0 .5153 4.9066 6.0462 6.0462 0 0 0 3.947 3.1359 6.0432 6.0432 0 0 0 5.1351-1.1351 6.0163 6.0163 0 0 0 4.4365 0 6.0524 6.0524 0 0 0 5.135 1.1351 6.0462 6.0462 0 0 0 3.947-3.1359 5.9847 5.9847 0 0 0-.5153-4.9066 6.054 6.054 0 0 0-1.1351-5.135zm-4.2881 8.1343a3.1292 3.1292 0 0 1-2.1453 1.2013 3.1291 3.1291 0 0 1-2.4357-.775l-4.27 4.27a.4346.4346 0 0 1-.6142 0l-1.3735-1.3734a.4346.4346 0 0 1 0-.6142l4.27-4.27a3.1291 3.1291 0 0 1-.775-2.4357 3.1292 3.1292 0 0 1 1.2013-2.1453 3.1293 3.1293 0 0 1 2.1453-1.2013 3.1291 3.1291 0 0 1 2.4357.775l4.27-4.27a.4346.4346 0 0 1 .6142 0l1.3735 1.3734a.4346.4346 0 0 1 0 .6142l-4.27 4.27a3.1291 3.1291 0 0 1 .775 2.4357 3.1292 3.1292 0 0 1-1.2013 2.1453z" />
                      </svg>
                      {/* Gemini */}
                      <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current text-blue-500" title="Gemini">
                        <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" />
                      </svg>
                      {/* Claude */}
                      <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current text-[#D97757]" title="Claude AI">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z" />
                      </svg>
                      {/* Perplexity */}
                      <svg viewBox="0 0 24 24" className="w-5 h-5 fill-none stroke-current stroke-2 text-sky-600 dark:text-sky-400" title="Perplexity">
                        <circle cx="11" cy="11" r="8" />
                        <line x1="21" y1="21" x2="16.65" y2="16.65" />
                      </svg>
                      {/* Blackbox */}
                      <div className="w-5 h-5 bg-black rounded flex items-center justify-center" title="Blackbox AI">
                        <div className="w-3 h-3 border border-white/40 rounded-sm bg-gradient-to-br from-gray-700 to-black"></div>
                      </div>
                    </div>
                  <span className="text-xs font-semibold text-gray-600 dark:text-gray-400 ml-2">ChatGPT, Gemini, Claude, Perplexity & Blackbox</span>
                </div>
                </motion.div>
              </div>

              {/* Hero Image */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                whileHover={{ 
                  scale: 1.02,
                  filter: "drop-shadow(0 0 25px rgba(135, 206, 250, 0.4))"
                }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="relative flex justify-center items-center lg:justify-end"
              >
                  <img
                    src="https://i.ibb.co/TBLbft6w/Gemini-Generated-Image-ef3dp6ef3dp6ef3d-1.png"
                    alt="Dott. Gianlorenzo Malvasi"
                    className="w-full max-w-[320px] md:max-w-[400px] lg:max-w-[500px] xl:max-w-[600px] h-auto object-contain cursor-pointer transition-all duration-500"
                  />
              </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-6 h-10 border-2 border-sky-500 dark:border-sky-400 rounded-full flex items-start justify-center p-2"
          >
            <motion.div className="w-1.5 h-1.5 bg-sky-500 dark:bg-sky-400 rounded-full" />
          </motion.div>
        </motion.div>

      </section>
    </>
  );
}
