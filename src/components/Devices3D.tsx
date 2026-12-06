"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useState } from "react";

export default function Devices3D() {
  const [isHovered, setIsHovered] = useState<"phone" | "pc" | null>(null);
  
  const phoneX = useMotionValue(0);
  const phoneY = useMotionValue(0);
  const pcX = useMotionValue(0);
  const pcY = useMotionValue(0);
  
  const phoneXSpring = useSpring(phoneX);
  const phoneYSpring = useSpring(phoneY);
  const pcXSpring = useSpring(pcX);
  const pcYSpring = useSpring(pcY);
  
  const phoneRotateX = useTransform(phoneYSpring, [-0.5, 0.5], ["25deg", "-25deg"]);
  const phoneRotateY = useTransform(phoneXSpring, [-0.5, 0.5], ["-25deg", "25deg"]);
  const pcRotateX = useTransform(pcYSpring, [-0.5, 0.5], ["15deg", "-15deg"]);
  const pcRotateY = useTransform(pcXSpring, [-0.5, 0.5], ["-15deg", "15deg"]);

  const handlePhoneMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / rect.width - 0.5;
    const yPct = mouseY / rect.height - 0.5;
    phoneX.set(xPct);
    phoneY.set(yPct);
  };

  const handlePcMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / rect.width - 0.5;
    const yPct = mouseY / rect.height - 0.5;
    pcX.set(xPct);
    pcY.set(yPct);
  };

  const resetPhone = () => {
    setIsHovered(null);
    phoneX.set(0);
    phoneY.set(0);
  };

  const resetPc = () => {
    setIsHovered(null);
    pcX.set(0);
    pcY.set(0);
  };

  return (
    <section className="py-24 px-4 bg-gradient-to-br from-white via-sky-50 to-blue-50 dark:from-gray-900 dark:via-blue-950 dark:to-black transition-colors duration-500 relative overflow-hidden">
      {/* Background pattern con i colori specificati */}
      <motion.div
        className="absolute top-0 left-1/4 w-96 h-96 rounded-full blur-3xl"
        style={{
          background: "radial-gradient(circle, rgba(135, 206, 250, 0.3) 0%, rgba(70, 130, 180, 0.2) 50%, rgba(25, 55, 109, 0) 100%)",
        }}
        animate={{
          scale: [1, 1.2, 1],
          x: [0, 100, 0],
          y: [0, -50, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear",
        }}
      />
      <motion.div
        className="absolute bottom-0 right-1/4 w-[500px] h-[500px] rounded-full blur-3xl dark:block hidden"
        style={{
          background: "radial-gradient(circle, rgba(135, 206, 250, 0.5) 0%, rgba(25, 55, 109, 0.4) 50%, rgba(0, 0, 0, 0) 100%)",
        }}
        animate={{
          scale: [1, 1.3, 1],
          x: [0, -100, 0],
          y: [0, 50, 0],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "linear",
        }}
      />

      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-sky-600 to-blue-600 bg-clip-text text-transparent px-4" style={{ fontFamily: "'Poppins', sans-serif" }}>
            Esperienza Multi-Device
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto px-4" style={{ fontFamily: "'Poppins', sans-serif" }}>
            Il tuo percorso di benessere accessibile ovunque: desktop, tablet e smartphone
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center perspective-1000 px-4">
          {/* PC 3D */}
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            onMouseMove={handlePcMove}
            onMouseEnter={() => setIsHovered("pc")}
            onMouseLeave={resetPc}
            style={{
              rotateX: pcRotateX,
              rotateY: pcRotateY,
              transformStyle: "preserve-3d",
            }}
            className="relative w-full max-w-2xl mx-auto"
          >
            <motion.div
              animate={isHovered === "pc" ? { scale: 1.05 } : { scale: 1 }}
              transition={{ duration: 0.3 }}
              className="relative"
            >
              {/* PC Screen */}
              <div className="relative bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-3 shadow-2xl">
                {/* Screen bezel */}
                <div className="bg-gradient-to-br from-sky-100 to-blue-100 dark:from-gray-900 dark:to-blue-950 rounded-lg overflow-hidden shadow-inner border-4 border-gray-700">
                  {/* Screen content */}
                  <div className="aspect-video bg-gradient-to-br from-white via-sky-50 to-blue-50 dark:from-gray-900 dark:via-blue-950 dark:to-black p-8 relative overflow-hidden">
                    {/* Mock interface */}
                    <motion.div
                      animate={{ y: [0, -10, 0] }}
                      transition={{ duration: 3, repeat: Infinity }}
                      className="space-y-4"
                    >
                      {/* Header */}
                      <div className="flex items-center gap-4 mb-6">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-sky-500 to-blue-500" />
                        <div className="flex-1 space-y-2">
                          <div className="h-3 bg-gradient-to-r from-sky-300 to-blue-300 dark:from-sky-700 dark:to-blue-700 rounded w-3/4" />
                          <div className="h-2 bg-gradient-to-r from-sky-200 to-blue-200 dark:from-sky-800 dark:to-blue-800 rounded w-1/2" />
                        </div>
                      </div>
                      {/* Content cards */}
                      <div className="grid grid-cols-3 gap-3">
                        {[...Array(6)].map((_, i) => (
                          <motion.div
                            key={i}
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: i * 0.1 }}
                            className="aspect-square bg-gradient-to-br from-sky-200 to-blue-200 dark:from-sky-900 dark:to-blue-900 rounded-lg"
                          />
                        ))}
                      </div>
                    </motion.div>
                    
                    {/* Floating particles */}
                    {[...Array(5)].map((_, i) => (
                      <motion.div
                        key={i}
                        className="absolute w-2 h-2 rounded-full"
                        style={{
                          background: "radial-gradient(circle, rgba(135, 206, 250, 0.8) 0%, rgba(70, 130, 180, 0.4) 100%)",
                          left: `${20 + i * 15}%`,
                          top: `${30 + i * 10}%`,
                        }}
                        animate={{
                          y: [0, -20, 0],
                          opacity: [0.3, 1, 0.3],
                        }}
                        transition={{
                          duration: 2 + i * 0.5,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                      />
                    ))}
                  </div>
                </div>
                {/* Camera notch */}
                <div className="absolute top-1 left-1/2 -translate-x-1/2 w-16 h-1.5 bg-gray-600 rounded-full" />
              </div>
              
              {/* PC Base */}
              <div className="relative mt-2">
                <div className="h-3 bg-gradient-to-b from-gray-700 to-gray-800 rounded-t-lg mx-auto" style={{ width: "60%" }} />
                <div className="h-2 bg-gradient-to-b from-gray-800 to-gray-900 mx-auto" style={{ width: "80%" }} />
                <div className="h-1 bg-gray-900 rounded-full mx-auto" style={{ width: "90%" }} />
              </div>

              {/* Glow effect */}
              <motion.div
                animate={isHovered === "pc" ? { opacity: 0.6 } : { opacity: 0 }}
                className="absolute inset-0 bg-gradient-to-br from-sky-500/30 to-blue-500/30 rounded-2xl blur-2xl -z-10"
              />
            </motion.div>
          </motion.div>

          {/* Smartphone 3D */}
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            onMouseMove={handlePhoneMove}
            onMouseEnter={() => setIsHovered("phone")}
            onMouseLeave={resetPhone}
            style={{
              rotateX: phoneRotateX,
              rotateY: phoneRotateY,
              transformStyle: "preserve-3d",
            }}
            className="relative mx-auto w-full max-w-[280px]"
          >
            <motion.div
              animate={isHovered === "phone" ? { scale: 1.1, rotateZ: 5 } : { scale: 1, rotateZ: 0 }}
              transition={{ duration: 0.3 }}
              className="relative w-[280px]"
            >
              {/* Phone body */}
              <div className="relative bg-gradient-to-br from-gray-800 to-gray-900 rounded-[3rem] p-3 shadow-2xl">
                {/* Screen */}
                <div className="bg-gradient-to-br from-white via-sky-50 to-blue-50 dark:from-gray-900 dark:via-blue-950 dark:to-black rounded-[2.5rem] overflow-hidden aspect-[9/19] relative shadow-inner border-4 border-gray-700">
                  {/* Dynamic island */}
                  <div className="absolute top-4 left-1/2 -translate-x-1/2 w-24 h-7 bg-black rounded-full z-20 flex items-center justify-center gap-2">
                    <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
                    <div className="w-3 h-3 bg-gray-800 rounded-full" />
                  </div>

                  {/* Screen content */}
                  <div className="p-6 pt-16 h-full overflow-hidden">
                    <motion.div
                      animate={{ y: [0, -20, 0] }}
                      transition={{ duration: 4, repeat: Infinity }}
                      className="space-y-6"
                    >
                      {/* Profile header */}
                      <div className="flex items-center gap-3">
                        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-sky-500 to-blue-500" />
                        <div className="flex-1 space-y-2">
                          <div className="h-3 bg-gradient-to-r from-sky-300 to-blue-300 dark:from-sky-700 dark:to-blue-700 rounded" />
                          <div className="h-2 bg-gradient-to-r from-sky-200 to-blue-200 dark:from-sky-800 dark:to-blue-800 rounded w-2/3" />
                        </div>
                      </div>

                      {/* Stats */}
                      <div className="grid grid-cols-3 gap-2">
                        {[...Array(3)].map((_, i) => (
                          <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.15 }}
                            className="p-3 bg-gradient-to-br from-sky-200 to-blue-200 dark:from-sky-900 dark:to-blue-900 rounded-xl"
                          >
                            <div className="h-8 bg-gradient-to-br from-sky-300 to-blue-300 dark:from-sky-800 dark:to-blue-800 rounded mb-2" />
                            <div className="h-2 bg-gradient-to-r from-sky-400 to-blue-400 dark:from-sky-700 dark:to-blue-700 rounded" />
                          </motion.div>
                        ))}
                      </div>

                      {/* Cards */}
                      {[...Array(3)].map((_, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.5 + i * 0.1 }}
                          className="p-4 bg-gradient-to-br from-white to-sky-50 dark:from-sky-950 dark:to-blue-950 rounded-2xl shadow-lg"
                        >
                          <div className="h-3 bg-gradient-to-r from-sky-400 to-blue-400 dark:from-sky-600 dark:to-blue-600 rounded mb-2" />
                          <div className="h-2 bg-gradient-to-r from-sky-300 to-blue-300 dark:from-sky-700 dark:to-blue-700 rounded w-3/4" />
                        </motion.div>
                      ))}
                    </motion.div>

                    {/* Floating elements */}
                    {[...Array(3)].map((_, i) => (
                      <motion.div
                        key={i}
                        className="absolute w-3 h-3 rounded-full"
                        style={{
                          background: "radial-gradient(circle, rgba(135, 206, 250, 0.9) 0%, rgba(25, 55, 109, 0.5) 100%)",
                          right: `${20 + i * 20}%`,
                          top: `${40 + i * 15}%`,
                        }}
                        animate={{
                          x: [0, 15, 0],
                          y: [0, -15, 0],
                          opacity: [0.4, 1, 0.4],
                        }}
                        transition={{
                          duration: 2.5 + i * 0.5,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                      />
                    ))}
                  </div>
                </div>

                {/* Side buttons */}
                <div className="absolute -right-1 top-24 w-1 h-12 bg-gray-700 rounded-r-full" />
                <div className="absolute -right-1 top-40 w-1 h-16 bg-gray-700 rounded-r-full" />
                <div className="absolute -left-1 top-32 w-1 h-8 bg-gray-700 rounded-l-full" />
              </div>

              {/* Glow effect */}
              <motion.div
                animate={isHovered === "phone" ? { opacity: 0.7, scale: 1.1 } : { opacity: 0, scale: 1 }}
                className="absolute inset-0 bg-gradient-to-br from-sky-500/40 to-blue-500/40 rounded-[3rem] blur-3xl -z-10"
              />
            </motion.div>
          </motion.div>
        </div>

        {/* Features */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 px-4"
        >
          {[
            { title: "Responsive Design", desc: "Interfaccia ottimizzata per ogni dispositivo" },
            { title: "Real-time Sync", desc: "I tuoi dati sincronizzati ovunque" },
            { title: "Progressive App", desc: "Esperienza nativa su mobile e desktop" },
          ].map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="p-6 bg-white/60 dark:bg-gray-800/60 backdrop-blur-xl rounded-2xl border-2 border-transparent hover:border-sky-500 transition-all shadow-lg"
            >
              <h3 className="text-lg sm:text-xl font-bold text-gray-800 dark:text-white mb-2" style={{ fontFamily: "'Poppins', sans-serif" }}>
                {feature.title}
              </h3>
              <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400" style={{ fontFamily: "'Poppins', sans-serif" }}>
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}