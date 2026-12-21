"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import {
  GraduationCap,
  Target,
  Activity,
  Heart,
  Bot,
} from "lucide-react";
import { Card, CardContent } from "./ui/card";

const credentials = [
  {
    icon: GraduationCap,
    title: "Biologo Nutrizionista Sportivo",
    description:
      "Specialista in Nutrizione Clinica e Sportiva per ottimizzare performance e salute.",
  },
  {
    icon: Activity,
    title: "Chinesiologo",
    description:
      "Esperto nella scienza del movimento umano e rieducazione motoria.",
  },
  {
    icon: Target,
    title: "Posturologo Clinico",
    description:
      "Valutazione e correzione degli squilibri del sistema tonico-posturale.",
  },
  {
    icon: Heart,
    title: "Approccio Olistico",
    description:
      "Visione integrata per trattare la persona nella sua interezza.",
  },
];

export default function About3D() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section
      id="about"
      className="py-24 px-4 bg-gradient-to-br from-white via-slate-50 to-blue-50 dark:from-gray-900 dark:via-slate-900 dark:to-black"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center lg:flex-row-reverse">
          {/* TEXT CONTENT (NOW LEFT ON DESKTOP) */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="order-2 lg:order-1"
            >
              <div className="space-y-6 mb-8 mt-4 lg:mt-0">
                <p
                  className="text-lg sm:text-xl text-gray-700 dark:text-gray-300 leading-relaxed font-medium"
                  style={{ fontFamily: "'Poppins', sans-serif" }}
                >
                  Approccio integrato tra nutrizione, postura e movimento per
                  risultati concreti e sostenibili, senza fronzoli né ripetizioni.
                </p>
                <p
                  className="text-lg sm:text-xl text-gray-700 dark:text-gray-300 leading-relaxed font-medium"
                  style={{ fontFamily: "'Poppins', sans-serif" }}
                >
                  Ogni percorso è costruito su misurazioni chiare, follow-up
                  regolari e obiettivi condivisi con il paziente.
                </p>
              </div>

            {/* CREDENTIALS */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {credentials.map((cred, index) => (
                <motion.div
                  key={cred.title}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.4 + index * 0.1, duration: 0.5 }}
                  whileHover={{ scale: 1.05 }}
                >
                  <Card className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-lg border-sky-200 dark:border-sky-800 hover:border-sky-500 dark:hover:border-sky-400 transition-colors h-full">
                    <CardContent className="p-4">
                      <cred.icon className="w-8 h-8 text-sky-600 dark:text-sky-400 mb-3" />
                      <h4
                        className="font-bold text-gray-800 dark:text-white mb-1"
                        style={{ fontFamily: "'Poppins', sans-serif" }}
                      >
                        {cred.title}
                      </h4>
                      <p
                        className="text-sm text-gray-600 dark:text-gray-400"
                        style={{ fontFamily: "'Poppins', sans-serif" }}
                      >
                        {cred.description}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>

            {/* IMAGE (NOW RIGHT ON DESKTOP) */}
            <motion.div
              ref={ref}
              initial={{ opacity: 0, x: 50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
              className="relative order-1 lg:order-2"
            >
                <div className="relative w-full h-[400px] sm:h-[500px] rounded-3xl overflow-hidden shadow-2xl">
                  <img
                    src="https://i.ibb.co/mVVKXpHq/IMG-20251206-WA0006.jpg"
                    alt="Dott. Gianlorenzo Malvasi"
                    className="w-full h-full object-cover"
                  />

                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 to-transparent" />

                <div className="absolute bottom-8 left-8 right-8 text-white">
                  <h3
                    className="text-2xl sm:text-3xl font-bold mb-2"
                    style={{ fontFamily: "'Poppins', sans-serif" }}
                  >
                    Dott. Gianlorenzo Malvasi
                  </h3>
                  <p
                    className="text-base sm:text-lg opacity-90"
                    style={{ fontFamily: "'Poppins', sans-serif" }}
                  >
                    CHINESIOLOGO POSTUROLOGO CLINICO • BIOLOGO NUTRIZIONISTA
                  </p>
                </div>
              </div>

                {/* STATS CARD — UNIFIED RESPONSIVE POSITIONING */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.3, duration: 0.8 }}
                    className="
                      relative md:absolute 
                      mt-8 md:mt-0
                      md:-bottom-10 md:-right-16 lg:-right-32
                      bg-white dark:bg-gray-800
                    rounded-2xl shadow-2xl
                    p-6
                    border-2 border-sky-500 dark:border-sky-400
                    w-fit
                    mx-auto md:mx-0
                    z-20
                  "
                >
                <div className="text-center">
                  <div
                    className="text-4xl font-bold text-sky-600 dark:text-sky-400 mb-2"
                    style={{ fontFamily: "'Poppins', sans-serif" }}
                  >
                    1000+
                  </div>
                  <div
                    className="text-sm text-gray-600 dark:text-gray-400"
                    style={{ fontFamily: "'Poppins', sans-serif" }}
                  >
                    Pazienti Soddisfatti
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

  );
}
