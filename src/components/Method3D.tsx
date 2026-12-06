"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Scale, Activity, Zap, Brain, TrendingUp, Moon, Smile, ShieldCheck } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";

export default function Method3D() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const steps = [
    {
      number: "1",
      title: "MACRO",
      subtitle: "Pianificazione e bilanciamento personalizzato dei macronutrienti",
      description: "Analisi del fabbisogno calorico e ripartizione personalizzata dei macronutrienti. Il corretto bilanciamento di proteine, carboidrati e grassi è essenziale.",
      details: [
        "Proteine: 1,4–2,2 g/kg per sintesi proteica",
        "Carboidrati: Energia per alta intensità",
        "Grassi: 0,8–1,2 g/kg per equilibrio ormonale"
      ],
      icon: Scale,
      color: "from-sky-400 to-blue-500"
    },
    {
      number: "2",
      title: "BALANCE",
      subtitle: "Equilibrio tra nutrizione, attività fisica e recupero",
      description: "Integrazione tra nutrizione e allenamento per mantenere equilibrio ormonale e prevenire il catabolismo.",
      details: [
        "Gestione del tempo di recupero",
        "Monitoraggio progressi",
        "Prevenzione infortuni"
      ],
      icon: Activity,
      color: "from-blue-500 to-indigo-600"
    },
    {
      number: "3",
      title: "SINERGY",
      subtitle: "Coordinamento continuo tra nutrizione e attività fisica",
      description: "L'interazione tra stimolo allenante e nutrizione mirata crea un effetto moltiplicativo sugli adattamenti fisiologici.",
      details: [
        "Anamnesi iniziale e raccolta dati",
        "Definizione obiettivi",
        "Monitoraggio periodico"
      ],
      icon: Zap,
      color: "from-indigo-600 to-violet-600"
    }
  ];

  const benefits = [
    {
      icon: Brain,
      title: "Migliora la funzione cerebrale",
      description: "Favorisce una migliore circolazione sanguigna per una mente più libera e lucida.",
      image: "https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&q=80&w=800",
      color: "from-blue-400/20 to-indigo-400/20"
    },
    {
      icon: Zap,
      title: "Aumenta l'energia",
      description: "Affronta le tue giornate con vitalità, eliminando lo stress e migliorando i livelli energetici.",
      image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80&w=800",
      color: "from-yellow-400/20 to-orange-400/20"
    },
      {
        icon: Moon,
        title: "Migliora la qualità del sonno",
        description: "Notti più tranquille e riposanti, riducendo tensioni e dolori che disturbano il riposo.",
        image: "https://images.unsplash.com/photo-1541480601022-2308c0f02487?auto=format&fit=crop&q=80&w=800",
        color: "from-indigo-400/20 to-purple-400/20"
      },
    {
      icon: Smile,
      title: "Torna ad apprezzarti",
      description: "Riscopri il tuo corpo e ricomincia a valorizzarti, ritrovando fiducia in te stesso.",
      image: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&q=80&w=800",
      color: "from-pink-400/20 to-rose-400/20"
    }
  ];

  return (
    <section className="py-24 px-4 bg-gradient-to-br from-white via-blue-50 to-indigo-50 dark:from-gray-900 dark:via-blue-950 dark:to-indigo-950 overflow-hidden relative">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-64 w-[500px] h-[500px] bg-blue-400/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-64 w-[500px] h-[500px] bg-indigo-400/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400 bg-clip-text text-transparent" style={{ fontFamily: "'Poppins', sans-serif" }}>
            Metodo Macro Balance Sinergy
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-4xl mx-auto mb-4" style={{ fontFamily: "'Poppins', sans-serif" }}>
            Il sistema integrato per l'ottimizzazione della composizione corporea, della salute metabolica e della performance fisica.
          </p>
          <div className="text-sm font-semibold text-indigo-500 tracking-wider uppercase">
            Ideato dal Dott. Gianlorenzo Malvasi • 2024
          </div>
        </motion.div>

        {/* Steps */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-24">
          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              className="relative group"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${step.color} opacity-0 group-hover:opacity-5 rounded-3xl transition-opacity duration-500`} />
              <Card className="h-full border-2 border-transparent hover:border-blue-200 dark:hover:border-blue-800 transition-all duration-300 bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm overflow-hidden">
                <CardHeader>
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center text-white font-bold text-3xl mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    {step.number}
                  </div>
                  <CardTitle className="text-2xl font-bold text-gray-800 dark:text-white mb-2">{step.title}</CardTitle>
                  <p className="text-indigo-600 dark:text-indigo-400 font-medium text-sm">{step.subtitle}</p>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                    {step.description}
                  </p>
                  <ul className="space-y-3">
                    {step.details.map((detail, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-gray-700 dark:text-gray-400">
                        <div className={`mt-1.5 w-1.5 h-1.5 rounded-full bg-gradient-to-r ${step.color}`} />
                        {detail}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Scientific Validation */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="mb-24 p-8 rounded-3xl bg-gradient-to-br from-blue-900 to-indigo-900 text-white shadow-2xl relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <ShieldCheck className="w-8 h-8 text-blue-300" />
                <h3 className="text-3xl font-bold">Validazione Scientifica</h3>
              </div>
              <p className="text-blue-100 leading-relaxed mb-6">
                Questo metodo integra fisiologia, nutrizione e biochimica. Il modello operativo con feedback garantisce adattamenti ciclici basati su parametri antropometrici e performance reali.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {["Preservazione massa muscolare", "Miglioramento sensibilità insulinica", "Prevenzione effetto yo-yo", "Protezione funzione ormonale"].map((item, i) => (
                  <div key={i} className="flex items-center gap-2 text-sm font-medium text-blue-200">
                    <div className="w-1 h-1 bg-blue-400 rounded-full" />
                    {item}
                  </div>
                ))}
              </div>
            </div>
            <div className="relative h-64 bg-white/10 rounded-2xl border border-white/20 p-6 backdrop-blur-md flex flex-col justify-center items-center text-center">
               <TrendingUp className="w-16 h-16 text-blue-300 mb-4" />
               <p className="text-lg font-medium text-white">Risultati Misurabili</p>
               <p className="text-sm text-blue-200 mt-2">Dati e feedback continui per il massimo della performance</p>
            </div>
          </div>
        </motion.div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.8 + index * 0.1, duration: 0.6 }}
              whileHover={{ scale: 1.05, rotateY: 10 }}
              className="relative group h-[400px] rounded-[2rem] overflow-hidden cursor-pointer perspective-1000"
            >
              {/* Image Background with Blur */}
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                style={{ backgroundImage: `url(${benefit.image})` }}
              />
              <div className={`absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500`} />
              
              {/* Glassmorphism Layer */}
              <div className="absolute inset-0 backdrop-blur-[2px] group-hover:backdrop-blur-[8px] transition-all duration-500" />
              
                {/* Content Container */}
                <div className="absolute inset-0 p-8 flex flex-col justify-end items-center text-center">
                  <div className={`mb-6 p-4 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl group-hover:scale-125 group-hover:-translate-y-4 transition-all duration-500`}>
                    <benefit.icon className="w-10 h-10 text-white" />
                  </div>
                  
                  <h4 className="text-2xl font-black text-white mb-3 tracking-tight leading-tight drop-shadow-lg">
                    {benefit.title}
                  </h4>
                  
                    <div className="h-auto lg:h-0 lg:group-hover:h-auto overflow-hidden transition-all duration-500">
                      <p className="text-sm text-gray-200 font-medium leading-relaxed opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity duration-700 delay-100">
                        {benefit.description}
                      </p>
                    </div>

                  {/* Decorative Elements */}
                <div className={`absolute top-4 right-4 w-12 h-12 bg-gradient-to-br ${benefit.color} rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
              </div>

              {/* Border Glow */}
              <div className="absolute inset-0 border-2 border-white/0 group-hover:border-white/30 rounded-[2rem] transition-colors duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
