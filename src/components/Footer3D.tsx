"use client";

import { motion } from "framer-motion";
import {
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

export default function Footer3D() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: Facebook, href: "#", label: "Facebook" },
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Linkedin, href: "#", label: "LinkedIn" },
  ];

  const quickLinks = [
    { name: "Home", href: "#home" },
    { name: "Servizi", href: "#services" },
    { name: "Chi Sono", href: "#about" },
    { name: "Testimonianze", href: "#testimonials" },
    { name: "Contatti", href: "#contact" },
  ];

  return (
    <footer className="bg-gradient-to-br from-gray-900 via-blue-950 to-black text-white py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">

          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h3
              className="text-3xl font-bold mb-4 bg-gradient-to-r from-sky-400 to-blue-600 bg-clip-text text-transparent"
              style={{ fontFamily: "'Poppins', sans-serif" }}
            >
              GLM • Wellness
            </h3>

            <p
              className="text-gray-400 mb-6"
              style={{ fontFamily: "'Poppins', sans-serif" }}
            >
              Il tuo partner per il benessere attraverso nutrizione
              scientifica e approccio personalizzato.
            </p>

            <div className="flex gap-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{
                    delay: index * 0.1,
                    duration: 0.4,
                  }}
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  className="w-10 h-10 rounded-full bg-sky-600 hover:bg-sky-500 flex items-center justify-center transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h4
              className="text-xl font-bold mb-4 text-sky-400"
              style={{ fontFamily: "'Poppins', sans-serif" }}
            >
              Link Rapidi
            </h4>

            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-sky-400 transition-colors flex items-center gap-2 group"
                    style={{ fontFamily: "'Poppins', sans-serif" }}
                  >
                    <span className="w-0 group-hover:w-2 h-0.5 bg-sky-400 transition-all duration-300" />
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Services */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4
              className="text-xl font-bold mb-4 text-sky-400"
              style={{ fontFamily: "'Poppins', sans-serif" }}
            >
              Servizi
            </h4>

            <ul
              className="space-y-2 text-gray-400"
              style={{ fontFamily: "'Poppins', sans-serif" }}
            >
              <li>Consulenza Nutrizionale</li>
              <li>Macro Balance Synergy</li>
              <li>Nutrizione Funzionale</li>
              <li>Gestione Peso</li>
              <li>Nutrizione Sportiva</li>
              <li>Coaching Lifestyle</li>
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h4
              className="text-xl font-bold mb-4 text-sky-400"
              style={{ fontFamily: "'Poppins', sans-serif" }}
            >
              Contatti
            </h4>

            <ul className="space-y-4">
              <li
                className="flex items-start gap-3 text-gray-400"
                style={{ fontFamily: "'Poppins', sans-serif" }}
              >
                <MapPin className="w-5 h-5 text-sky-400 flex-shrink-0 mt-1" />

                <span>BodyMind Clinic, Via Piomba 20, 65128 Pescara PE</span>
              </li>

              <li
                className="flex items-center gap-3 text-gray-400"
                style={{ fontFamily: "'Poppins', sans-serif" }}
              >
                <Phone className="w-5 h-5 text-sky-400 flex-shrink-0" />

                <a
                  href="tel:+393388480688"
                  className="hover:text-sky-400 transition-colors"
                >
                  +39 338 848 0688
                </a>
              </li>

              <li
                className="flex items-center gap-3 text-gray-400"
                style={{ fontFamily: "'Poppins', sans-serif" }}
              >
                <Mail className="w-5 h-5 text-sky-400 flex-shrink-0" />

                <a
                  href="mailto:info@gianlorenzomalvasi.it"
                  className="hover:text-sky-400 transition-colors"
                >
                  info@gianlorenzomalvasi.it
                </a>
              </li>
            </ul>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="pt-8 border-t border-gray-700 flex flex-col md:flex-row justify-between items-center gap-4 text-gray-400 text-sm"
        >
          <p style={{ fontFamily: "'Poppins', sans-serif" }}>
            © {currentYear} Dott. Gianlorenzo Malvasi. Tutti i diritti riservati.
          </p>

          <div
            className="flex gap-6"
            style={{ fontFamily: "'Poppins', sans-serif" }}
          >
            <a href="#" className="hover:text-sky-400 transition-colors">
              Privacy Policy
            </a>

            <a href="#" className="hover:text-sky-400 transition-colors">
              Cookie Policy
            </a>

            <a href="#" className="hover:text-sky-400 transition-colors">
              Termini di Servizio
            </a>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
