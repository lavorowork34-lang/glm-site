"use client";

import { useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Activity, Ruler, Target, ShieldCheck, ArrowRight, Sparkles } from "lucide-react";
import { Card } from "./ui/card";

const services = [
  {
    icon: Activity,
    title: "Check-up e piani rapidi",
    description: "Valutazioni essenziali e piani mirati per iniziare subito con obiettivi chiari e misurabili. Analisi antropometrica e bioimpedenziometrica avanzata.",
    gradient: "from-sky-400 via-blue-500 to-indigo-600",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=1000",
    pattern: "radial-gradient(circle at 20% 20%, rgba(56, 189, 248, 0.15) 0%, transparent 50%)",
  },
  {
    icon: ShieldCheck,
    title: "Nutrizione terapeutica",
    description: "Strategie alimentari semplici e sostenibili per performance, prevenzione e gestione clinica. Piani personalizzati basati su evidenze scientifiche.",
    gradient: "from-blue-500 via-indigo-600 to-slate-900",
    image: "https://images.unsplash.com/photo-1490818387583-1baba5e638af?auto=format&fit=crop&q=80&w=1000",
    pattern: "radial-gradient(circle at 80% 80%, rgba(79, 70, 229, 0.15) 0%, transparent 50%)",
  },
  {
    icon: Ruler,
    title: "Postura e movimento",
    description: "Correzione posturale e protocolli di movimento per togliere dolori e ridurre il rischio di infortuni. Rieducazione funzionale personalizzata.",
    gradient: "from-indigo-600 via-slate-800 to-black",
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=1000",
    pattern: "radial-gradient(circle at 20% 80%, rgba(30, 41, 59, 0.15) 0%, transparent 50%)",
  },
  {
    icon: Target,
    title: "Percorsi integrati",
    description: "Un'unica regia su nutrizione, postura e allenamento con follow-up periodici e risultati verificabili. Coaching a 360 gradi per il tuo benessere.",
    gradient: "from-blue-400 via-sky-600 to-blue-800",
    image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80&w=1000",
    pattern: "radial-gradient(circle at 80% 20%, rgba(56, 189, 248, 0.15) 0%, transparent 50%)",
  },
];

function Card3D({ service, index }: { service: typeof services[0]; index: number }) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [isHovered, setIsHovered] = useState(false);
  
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);
  
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["15deg", "-15deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-15deg", "15deg"]);
  const shadowX = useTransform(mouseXSpring, [-0.5, 0.5], [20, -20]);
  const shadowY = useTransform(mouseYSpring, [-0.5, 0.5], [20, -20]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.9, y: 50 }}
      animate={inView ? { opacity: 1, scale: 1, y: 0 } : {}}
      transition={{ duration: 1, delay: index * 0.15, ease: [0.23, 1, 0.32, 1] }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className="group perspective-2000 w-full"
    >
      <Card className="relative overflow-hidden bg-white dark:bg-slate-950 border-0 transition-all duration-700 rounded-[2.5rem] h-full shadow-2xl overflow-visible">
        {/* Main Background with Pattern */}
        <div 
          className="absolute inset-0 opacity-40 dark:opacity-20 transition-opacity duration-500 group-hover:opacity-100"
          style={{ background: service.pattern }}
        />
        
        {/* Dynamic Border Gradient */}
        <div className="absolute inset-0 p-[2px] rounded-[2.5rem] bg-gradient-to-br from-slate-200 to-slate-100 dark:from-slate-800 dark:to-slate-900 group-hover:bg-gradient-to-br group-hover:from-sky-400 group-hover:via-blue-500 group-hover:to-indigo-600 transition-all duration-500">
           <div className="absolute inset-0 bg-white dark:bg-slate-950 rounded-[2.4rem]" />
        </div>

        <div className="relative flex flex-col md:flex-row h-full z-10">
          {/* Image Section - 45% width */}
          <div className="relative w-full md:w-[45%] h-64 md:h-auto overflow-hidden rounded-[2.3rem] m-2">
            <motion.div
              style={{ transformStyle: "preserve-3d" }}
              className="w-full h-full"
            >
              <motion.img 
                src={service.image} 
                alt={service.title}
                className="w-full h-full object-cover transition-all duration-1000 group-hover:scale-110 grayscale-0 group-hover:grayscale-0"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
              
              {/* Floating Icon in Image */}
              <motion.div
                style={{ transform: "translateZ(100px)" }}
                className={`absolute bottom-6 right-6 p-4 rounded-3xl bg-gradient-to-br ${service.gradient} shadow-[0_0_30px_rgba(56,189,248,0.5)]`}
              >
                <service.icon className="w-8 h-8 text-white" />
              </motion.div>
            </motion.div>
          </div>

          {/* Content Section - 55% width */}
          <div className="relative w-full md:w-[55%] p-8 md:p-12 flex flex-col justify-center">
            <div style={{ transform: "translateZ(80px)" }} className="space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-600 dark:text-sky-400 text-xs font-bold uppercase tracking-tighter">
                <Sparkles className="w-3 h-3" />
                <span>Excellence</span>
              </div>
              
              <h3 className="text-3xl md:text-4xl font-black text-slate-900 dark:text-white leading-[1.1] tracking-tight group-hover:text-sky-500 transition-colors duration-300">
                {service.title}
              </h3>
              
              <p className="text-slate-600 dark:text-slate-400 text-lg leading-relaxed font-medium">
                {service.description}
              </p>
              
              <motion.div 
                whileHover={{ x: 10 }}
                className="flex items-center gap-3 text-sky-600 dark:text-sky-400 font-black cursor-pointer group/btn"
              >
                <span className="text-sm uppercase tracking-widest">Esplora Dettagli</span>
                <div className="w-10 h-10 rounded-full bg-sky-100 dark:bg-sky-900/30 flex items-center justify-center transition-all group-hover/btn:bg-sky-500 group-hover/btn:text-white">
                  <ArrowRight className="w-5 h-5" />
                </div>
              </motion.div>
            </div>

            {/* Background Text Effect */}
            <div className="absolute -bottom-4 -right-4 text-9xl font-black text-slate-100 dark:text-white/5 pointer-events-none select-none -z-10 transition-transform duration-700 group-hover:-translate-x-8 group-hover:-translate-y-8">
              {index + 1}
            </div>
          </div>
        </div>

        {/* Hover Glow Effect */}
        <motion.div
          style={{ x: shadowX, y: shadowY }}
          className="absolute -inset-10 bg-gradient-to-br from-sky-500/20 via-blue-500/10 to-transparent rounded-[3rem] blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 -z-20"
        />
      </Card>
    </motion.div>
  );
}

export default function Services3D() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id="services" className="py-32 px-4 bg-slate-50 dark:bg-black transition-colors duration-700 relative overflow-hidden">
      {/* Cinematic Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
        <motion.div 
          animate={{ 
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
            opacity: [0.1, 0.2, 0.1]
          }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="absolute -top-[20%] -left-[10%] w-[60%] h-[60%] bg-sky-500/10 rounded-full blur-[150px]" 
        />
        <motion.div 
          animate={{ 
            scale: [1.2, 1, 1.2],
            rotate: [90, 0, 90],
            opacity: [0.1, 0.2, 0.1]
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute -bottom-[20%] -right-[10%] w-[60%] h-[60%] bg-blue-600/10 rounded-full blur-[150px]" 
        />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: [0.23, 1, 0.32, 1] }}
          ref={ref}
          className="text-center mb-24"
        >
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={inView ? { scale: 1, opacity: 1 } : {}}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="inline-flex items-center gap-2 px-6 py-2 mb-8 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl"
          >
            <span className="w-2 h-2 rounded-full bg-sky-500 animate-pulse" />
            <span className="text-xs font-black uppercase tracking-widest text-slate-500 dark:text-slate-400">Mastering Health</span>
          </motion.div>
          
          <h2 className="text-6xl md:text-8xl font-black mb-8 tracking-tighter text-slate-950 dark:text-white">
            Servizi <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-500 to-blue-600">Essenziali</span>
          </h2>
          
          <div className="w-24 h-1.5 bg-gradient-to-r from-sky-500 to-blue-600 mx-auto mb-8 rounded-full" />
          
          <p className="text-2xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto font-medium leading-relaxed">
            Un'esperienza clinica rivoluzionaria che fonde tecnologia, scienza e coaching d'elite.
          </p>
        </motion.div>

        {/* 2x2 Grid with crazy spacing */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {services.map((service, index) => (
            <Card3D key={service.title} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
