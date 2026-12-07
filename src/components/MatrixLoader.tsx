"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function MatrixLoader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const hide = () => setVisible(false);

    // Mostra il loader per almeno 2 secondi
    const minDisplayTime = setTimeout(hide, 2000);

    // Nasconde il loader quando la pagina è completamente caricata
    const handleLoad = () => hide();
    if (document.readyState === "complete") hide();
    window.addEventListener("load", handleLoad);

    return () => {
      clearTimeout(minDisplayTime);
      window.removeEventListener("load", handleLoad);
    };
  }, []);

  const LOGO_URL = "https://i.ibb.co/G4kx7N8Y/Immagine-2025-12-16-221913.png";

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[9999] bg-gradient-to-br from-black via-blue-950 to-black flex items-center justify-center overflow-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Glow ambientale */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(59,130,246,0.15),transparent_50%),radial-gradient(circle_at_30%_70%,rgba(37,99,235,0.12),transparent_45%)]" />

          {/* Logo centrato */}
          <motion.img
            src={LOGO_URL}
            alt="Logo"
            className="w-40 md:w-52 lg:w-60 object-contain"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{
              opacity: 1,
              scale: [1, 1.05, 1],
              filter: [
                "drop-shadow(0 0 15px rgba(59,130,246,0.6))",
                "drop-shadow(0 0 30px rgba(59,130,246,0.9))",
                "drop-shadow(0 0 15px rgba(59,130,246,0.6))",
              ],
            }}
            transition={{
              duration: 1.8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          {/* Glow sotto */}
          <motion.div
            className="absolute bottom-6 w-48 h-10 bg-blue-500/20 blur-3xl"
            animate={{ scale: [0.8, 1.1, 0.8], opacity: [0.4, 0.9, 0.4] }}
            transition={{ duration: 1.6, repeat: Infinity }}
          />

          {/* Testo */}
          <motion.div
            className="absolute bottom-8 text-xs md:text-sm font-mono uppercase tracking-widest text-blue-400/80 bg-black/40 px-4 py-2 rounded backdrop-blur-sm"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            LA RIVOLUZIONE DEL FITNESS E DELL'ALIMENTAZIONE
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

