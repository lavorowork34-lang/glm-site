"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PhoneCall, MessageCircle } from "lucide-react";
import { Button } from "./ui/button";

export default function FixedDoctorButton() {
  const [open, setOpen] = useState(false);
  return (
    <div className="fixed bottom-6 left-4 z-50 flex flex-col items-start gap-2">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl border border-gray-200 dark:border-gray-700 rounded-2xl shadow-xl p-3 w-64"
          >
            <p className="text-sm font-semibold text-gray-800 dark:text-white mb-2" style={{ fontFamily: "'Poppins', sans-serif" }}>
              Contatta il dott. Gianlorenzo Malvasi
            </p>
            <div className="flex flex-col gap-2">
              <Button
                asChild
                className="bg-emerald-500 hover:bg-emerald-600 text-white"
              >
                <a href="https://wa.me/393388480688" target="_blank" rel="noreferrer">
                  <MessageCircle className="w-4 h-4 mr-2" /> WhatsApp
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                className="border-gray-300 dark:border-gray-700 text-gray-800 dark:text-white"
              >
                <a href="tel:+393388480688">
                  <PhoneCall className="w-4 h-4 mr-2" /> Chiama
                </a>
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <Button
        onClick={() => setOpen((v) => !v)}
        className="bg-gradient-to-r from-sky-500 to-indigo-700 text-white shadow-lg hover:shadow-xl"
      >
        {open ? "Chiudi" : "Contatta"}
      </Button>
    </div>
  );
}
