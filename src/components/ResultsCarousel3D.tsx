"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { X, Maximize2 } from "lucide-react";

/* ===================== TYPES ===================== */
interface Slide {
  title: string;
  subtitle: string;
  highlight: string;
  image: string;
}

/* ===================== DATA ===================== */
const slides: Slide[] = [
  {
    title: "Trasformazione",
    subtitle: "Analisi Posturale & Fitness",
    highlight: "Risultato",
    image: "https://i.ibb.co/B2gvWGgF/Immagine-Whats-App-2025-12-06-ore-12-49-12-c017fd7f.jpg",
  },
  {
    title: "Obiettivo Raggiunto",
    subtitle: "Percorso Personalizzato",
    highlight: "Paziente",
    image: "https://i.ibb.co/9kPsM70Y/Immagine-Whats-App-2025-12-06-ore-12-49-12-531113c8.jpg",
  },
  {
    title: "Benessere Totale",
    subtitle: "Costanza e Metodo",
    highlight: "Progressi",
    image: "https://i.ibb.co/21dSXNW1/Immagine-Whats-App-2025-12-06-ore-12-49-12-701db941.jpg",
  },
  {
    title: "Forza e Vitalità",
    subtitle: "Evoluzione Fisica",
    highlight: "Health",
    image: "https://i.ibb.co/PZY69hk3/Immagine-Whats-App-2025-12-06-ore-12-49-12-08a93ef7.jpg",
  },
  {
    title: "Performance",
    subtitle: "Ottimizzazione Metabolica",
    highlight: "Fitness",
    image: "https://i.ibb.co/JjzdT7Vq/IMG-20251206-WA0016.jpg",
  },
  {
    title: "Cambiamento",
    subtitle: "Focus e Determinazione",
    highlight: "Traguardo",
    image: "https://i.ibb.co/nNftLJtB/IMG-20251206-WA0015.jpg",
  },
  {
    title: "Salute Attiva",
    subtitle: "Miglioramento Funzionale",
    highlight: "Paziente",
    image: "https://i.ibb.co/HLD1RpNV/IMG-20251206-WA0014.jpg",
  },
  {
    title: "Equilibrio",
    subtitle: "Stile di Vita Sano",
    highlight: "Risultato",
    image: "https://i.ibb.co/W4Gv0MMj/IMG-20251206-WA0013.jpg",
  },
  {
    title: "Energia",
    subtitle: "Nuovo Mindset",
    highlight: "Wellness",
    image: "https://i.ibb.co/s9X91ymc/IMG-20251206-WA0012.jpg",
  },
  {
    title: "Successo",
    subtitle: "Supporto Continuo",
    highlight: "Insieme",
    image: "https://i.ibb.co/R4kTYcTD/IMG-20251206-WA0011.jpg",
  },
  {
    title: "Fisico Atletico",
    subtitle: "Impegno e Risultati",
    highlight: "Body",
    image: "https://i.ibb.co/r2hFTbGK/IMG-20251206-WA0010.jpg",
  },
];

/* ===================== COMPONENT ===================== */
export default function ResultsCarousel3D() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.15 });
  const [expandedImage, setExpandedImage] = useState<string | null>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  /* Scroll orizzontale con wheel */
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        e.preventDefault();
        track.scrollLeft += e.deltaY;
      }
    };

    track.addEventListener("wheel", onWheel, { passive: false });
    return () => track.removeEventListener("wheel", onWheel);
  }, []);

  return (
    <section
      id="risultati"
      className="py-24 px-4 bg-gradient-to-br from-slate-950 via-slate-900 to-sky-950 text-white relative overflow-hidden"
    >
      {/* Titolo Centrato */}
      <div className="max-w-7xl mx-auto mb-16 text-center">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-6xl font-black tracking-tight bg-gradient-to-r from-white via-sky-200 to-sky-400 bg-clip-text text-transparent"
        >
          Risultati dei miei pazienti
        </motion.h2>
        <motion.div 
          initial={{ width: 0 }}
          whileInView={{ width: "100px" }}
          transition={{ duration: 1, delay: 0.5 }}
          className="h-1.5 bg-sky-500 mx-auto mt-6 rounded-full shadow-[0_0_20px_rgba(56,189,248,0.6)]"
        />
      </div>

      {/* ===================== LIGHTBOX ===================== */}
      <AnimatePresence>
        {expandedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 backdrop-blur-xl p-4 md:p-12"
            onClick={() => setExpandedImage(null)}
          >
            <motion.div
              initial={{ scale: 0.8, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, y: 50 }}
              className="relative w-full h-full max-w-5xl max-h-screen flex items-center justify-center"
              onClick={e => e.stopPropagation()}
            >
              <button
                onClick={() => setExpandedImage(null)}
                className="absolute -top-12 right-0 p-3 rounded-full bg-white/10 hover:bg-white/20 transition z-50"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="relative w-full h-full rounded-3xl overflow-hidden shadow-[0_0_100px_rgba(56,189,248,0.4)] border border-white/10">
                <Image
                  src={expandedImage}
                  alt="Risultato espanso"
                  fill
                  className="object-contain"
                  quality={100}
                  priority
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ===================== CAROUSEL ===================== */}
      <div className="max-w-7xl mx-auto relative z-10">
        <div
          ref={trackRef}
          className="overflow-x-auto scrollbar-none pb-8 snap-x snap-mandatory"
        >
          <div className="flex gap-8 min-w-full pr-8">
            {slides.map((slide, idx) => (
              <motion.div
                key={slide.title + idx}
                ref={idx === 0 ? ref : undefined}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: idx * 0.05, duration: 0.6 }}
                whileHover={{ y: -10 }}
                onClick={() => setExpandedImage(slide.image)}
                className="relative flex-shrink-0 w-[320px] sm:w-[400px] md:w-[480px] aspect-[4/5] overflow-hidden rounded-[2.5rem] bg-white/5 border border-white/10 backdrop-blur-xl shadow-2xl shadow-sky-900/30 cursor-zoom-in group snap-center"
              >
                <Image
                  src={slide.image}
                  alt={slide.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="(max-width: 768px) 90vw, 600px"
                  placeholder="blur"
                  blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0EQVR42mP8/x8AAwMCAwD+o65kAAAAAElFTkSuQmCC"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />

                <div className="absolute top-6 right-6 p-3 rounded-2xl bg-black/40 backdrop-blur-md border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="w-5 h-5 text-sky-400" />
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-8 space-y-3 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <div className="inline-flex px-4 py-1.5 rounded-xl bg-sky-500 text-white text-xs font-bold uppercase tracking-widest shadow-lg shadow-sky-500/30">
                    {slide.highlight}
                  </div>
                  <h3 className="text-3xl font-black tracking-tight">
                    {slide.title}
                  </h3>
                  <p className="text-lg text-slate-200 font-medium">
                    {slide.subtitle}
                  </p>
                </div>

                <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-sky-500 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-1000" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}


