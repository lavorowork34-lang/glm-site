"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { useState } from "react";
import { Mail, Phone, MapPin, Clock, Send, Calendar } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Button } from "./ui/button";
import { Label } from "./ui/label";

const contactInfo = [
  {
    icon: Phone,
    title: "Telefono / WhatsApp",
    content: "+39 338 848 0688",
    href: "tel:+393388480688",
  },
  {
    icon: Mail,
    title: "Email",
    content: "info@gianlorenzomalvasi.it",
    href: "mailto:info@gianlorenzomalvasi.it",
  },
  {
    icon: MapPin,
    title: "Studio di Ricevimento",
    content: "BodyMind Clinic, Via Piomba 20, 65128 Pescara PE",
    href: "https://maps.app.goo.gl/xCB4rf3SYZMMxcab7",
  },
  {
    icon: Clock,
    title: "P. IVA",
    content: "02399700687",
    href: "#",
  },
];

export default function Contact3D() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    await new Promise((resolve) => setTimeout(resolve, 2000));

    alert("Messaggio inviato con successo! Ti contatteremo presto.");

    setFormData({
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    });

    setIsSubmitting(false);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section
      id="contact"
      className="relative py-24 px-4 bg-gradient-to-br from-white via-slate-50 to-blue-50 dark:from-gray-900 dark:via-blue-950 dark:to-black overflow-hidden"
    >
      <motion.div
        className="absolute inset-0 opacity-60"
        animate={{ opacity: [0.4, 0.6, 0.4] }}
        transition={{ duration: 12, repeat: Infinity }}
        style={{
          background:
            "radial-gradient(circle at 20% 20%, rgba(56,189,248,0.18), transparent 40%), radial-gradient(circle at 80% 40%, rgba(59,130,246,0.16), transparent 35%), radial-gradient(circle at 50% 80%, rgba(14,165,233,0.12), transparent 45%)",
        }}
      />

      <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(255,255,255,0.04)_25%,transparent_25%,transparent_50%,rgba(255,255,255,0.04)_50%,rgba(255,255,255,0.04)_75%,transparent_75%,transparent)] bg-[length:18px_18px] opacity-20" />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          ref={ref}
          className="text-center mb-16"
        >
          <h2
            className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-sky-500 to-blue-700 dark:from-sky-400 dark:to-blue-600 bg-clip-text text-transparent"
            style={{ fontFamily: "'Poppins', sans-serif" }}
          >
            Contatti diretti
          </h2>

          <p
            className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto"
            style={{ fontFamily: "'Poppins', sans-serif" }}
          >
            Hai domande o vuoi maggiori informazioni? Sono qui per aiutarti
            con risposte rapide e canali chiari.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-10 items-start">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div className="space-y-4">
              {contactInfo.map((info, index) => (
                <motion.a
                  key={info.title}
                  href={info.href}
                  initial={{ opacity: 0, x: -30 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{
                    delay: index * 0.1,
                    duration: 0.5,
                  }}
                  whileHover={{ x: 10, scale: 1.02 }}
                  className="block"
                >
                  <Card className="bg-white/75 dark:bg-gray-800/75 backdrop-blur-xl border border-sky-200/60 dark:border-blue-900/60 hover:border-sky-500 dark:hover:border-sky-400 transition-all duration-300 hover:shadow-xl">
                    <CardContent className="p-5 flex items-center gap-4">
                      <motion.div
                        whileHover={{ rotate: 360 }}
                        transition={{ duration: 0.6 }}
                        className="w-14 h-14 rounded-2xl bg-gradient-to-br from-sky-500 to-blue-700 flex items-center justify-center flex-shrink-0 shadow-lg"
                      >
                        <info.icon className="w-7 h-7 text-white" />
                      </motion.div>

                      <div>
                        <h4
                          className="font-bold text-gray-800 dark:text-white mb-1"
                          style={{ fontFamily: "'Poppins', sans-serif" }}
                        >
                          {info.title}
                        </h4>

                        <p
                          className="text-gray-600 dark:text-gray-300"
                          style={{ fontFamily: "'Poppins', sans-serif" }}
                        >
                          {info.content}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </motion.a>
              ))}
            </div>

            <Card className="bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 border border-blue-800 shadow-2xl">
              <CardContent className="p-6 space-y-4 text-white">
                <div className="flex items-center justify-between">
                  <span className="text-sm uppercase tracking-widest text-blue-200">
                    Tempi di risposta
                  </span>

                  <span className="text-lg font-semibold">entro 1h</span>
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm text-blue-100">
                  <div className="space-y-1">
                    <p>Lun-Ven</p>
                    <p className="text-xl font-bold text-white">
                      09:00 - 19:00
                    </p>
                  </div>

                  <div className="space-y-1">
                    <p>Sabato</p>
                    <p className="text-xl font-bold text-white">
                      Su appuntamento
                    </p>
                  </div>
                </div>

                <p className="text-sm text-blue-100">
                  Supporto per sito, app e richieste cliniche passa da questi
                  canali prioritari.
                </p>
              </CardContent>
            </Card>
          </motion.div>

          <div className="xl:col-span-2 space-y-6">
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.15 }}
            >
              <Card className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-2xl border border-sky-200/70 dark:border-blue-900/70 shadow-2xl">
                <CardHeader>
                  <CardTitle
                    className="text-2xl text-gray-900 dark:text-white"
                    style={{ fontFamily: "'Poppins', sans-serif" }}
                  >
                    Invia un Messaggio
                  </CardTitle>
                </CardHeader>

                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <Label
                          htmlFor="name"
                          className="text-gray-700 dark:text-gray-300"
                          style={{ fontFamily: "'Poppins', sans-serif" }}
                        >
                          Nome Completo *
                        </Label>

                        <Input
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          className="mt-2 bg-white dark:bg-gray-950 border-gray-300 dark:border-gray-700"
                          placeholder="Mario Rossi"
                          style={{ fontFamily: "'Poppins', sans-serif" }}
                        />
                      </div>

                      <div>
                        <Label
                          htmlFor="email"
                          className="text-gray-700 dark:text-gray-300"
                          style={{ fontFamily: "'Poppins', sans-serif" }}
                        >
                          Email *
                        </Label>

                        <Input
                          id="email"
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          className="mt-2 bg-white dark:bg-gray-950 border-gray-300 dark:border-gray-700"
                          placeholder="mario.rossi@email.com"
                          style={{ fontFamily: "'Poppins', sans-serif" }}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <Label
                          htmlFor="phone"
                          className="text-gray-700 dark:text-gray-300"
                          style={{ fontFamily: "'Poppins', sans-serif" }}
                        >
                          Telefono
                        </Label>

                        <Input
                          id="phone"
                          name="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={handleChange}
                          className="mt-2 bg-white dark:bg-gray-950 border-gray-300 dark:border-gray-700"
                          placeholder="+39 123 456 7890"
                          style={{ fontFamily: "'Poppins', sans-serif" }}
                        />
                      </div>

                      <div>
                        <Label
                          htmlFor="subject"
                          className="text-gray-700 dark:text-gray-300"
                          style={{ fontFamily: "'Poppins', sans-serif" }}
                        >
                          Oggetto
                        </Label>

                        <Input
                          id="subject"
                          name="subject"
                          value={formData.subject}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              subject: e.target.value,
                            })
                          }
                          className="mt-2 bg-white dark:bg-gray-950 border-gray-300 dark:border-gray-700"
                          placeholder="Supporto app, info visita, altro"
                          style={{ fontFamily: "'Poppins', sans-serif" }}
                        />
                      </div>
                    </div>

                    <div>
                      <Label
                        htmlFor="message"
                        className="text-gray-700 dark:text-gray-300"
                        style={{ fontFamily: "'Poppins', sans-serif" }}
                      >
                        Messaggio *
                      </Label>

                      <Textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={5}
                        className="mt-2 bg-white dark:bg-gray-950 border-gray-300 dark:border-gray-700"
                        placeholder="Descrivi brevemente la richiesta o l'eventuale malfunzionamento."
                        style={{ fontFamily: "'Poppins', sans-serif" }}
                      />
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4 sm:items-center sm:justify-between">
                      <div
                        className="text-sm text-gray-600 dark:text-gray-400"
                        style={{ fontFamily: "'Poppins', sans-serif" }}
                      >
                        Preferisci una chiamata? Indicalo nel messaggio
                        e verrai richiamato.
                      </div>

                      <Button
                        type="submit"
                        size="lg"
                        disabled={isSubmitting}
                        className="w-full sm:w-auto bg-gradient-to-r from-sky-500 to-blue-700 hover:from-sky-600 hover:to-blue-800 text-white font-bold shadow-lg hover:shadow-xl transition-all duration-300"
                        style={{ fontFamily: "'Poppins', sans-serif" }}
                      >
                        {isSubmitting ? (
                          <span className="flex items-center gap-2">
                            <motion.div
                              animate={{ rotate: 360 }}
                              transition={{
                                duration: 1,
                                repeat: Infinity,
                                ease: "linear",
                              }}
                              className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                            />
                            Invio in corso...
                          </span>
                        ) : (
                          <span className="flex items-center gap-2">
                            <Send className="w-5 h-5" />
                            Invia Messaggio
                          </span>
                        )}
                      </Button>
                    </div>
                  </form>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="grid grid-cols-1 md:grid-cols-3 gap-4"
            >
              {[
                {
                  title: "Segnala un problema tecnico",
                  text: "App o sito: indica dispositivo e passaggi compiuti.",
                  icon: Send,
                },
                {
                  title: "Richiedi una visita",
                  text: "Lascia recapito e città per fissare rapidamente.",
                  icon: Calendar,
                },
                {
                  title: "Linea diretta",
                  text: "Preferisci parlare subito? Usa telefono o WhatsApp.",
                  icon: Phone,
                },
              ].map((item) => (
                <Card
                  key={item.title}
                  className="bg-white/80 dark:bg-gray-900/80 border border-sky-200/60 dark:border-blue-900/60 backdrop-blur-xl shadow-xl"
                >
                  <CardContent className="p-5 space-y-2">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-sky-500 to-blue-700 flex items-center justify-center text-white">
                        <item.icon className="w-6 h-6" />
                      </div>

                      <h4
                        className="text-lg font-semibold text-gray-900 dark:text-white"
                        style={{ fontFamily: "'Poppins', sans-serif" }}
                      >
                        {item.title}
                      </h4>
                    </div>

                    <p
                      className="text-sm text-gray-600 dark:text-gray-300"
                      style={{ fontFamily: "'Poppins', sans-serif" }}
                    >
                      {item.text}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
