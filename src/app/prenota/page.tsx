"use client";

import Navigation3D from "@/components/Navigation3D";
import Footer3D from "@/components/Footer3D";
import CustomCursor from "@/components/CustomCursor";
import BackgroundEffects from "@/components/BackgroundEffects";
import { motion } from "framer-motion";
import { Calendar, Clock, Video, MapPin, CheckCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";

const bookingTypes = [
  {
    icon: Video,
    title: "Consulenza Online",
    duration: "60 minuti",
    price: "€80",
    description: "Videocall su piattaforma sicura con piano personalizzato completo",
    gradient: "from-emerald-500 to-teal-500",
  },
  {
    icon: MapPin,
    title: "Consulenza in Studio",
    duration: "90 minuti",
    price: "€120",
    description: "Visita completa con analisi corporea e piano nutrizionale dettagliato",
    gradient: "from-teal-500 to-cyan-500",
  },
  {
    icon: Calendar,
    title: "Pacchetto Mensile",
    duration: "4 consulenze",
    price: "€280",
    description: "Follow-up settimanali per risultati ottimali e supporto continuo",
    gradient: "from-cyan-500 to-blue-500",
  },
];

const availableSlots = [
  "09:00", "10:00", "11:00", "14:00", "15:00", "16:00", "17:00", "18:00"
];

export default function PrenotaPage() {
  const [selectedType, setSelectedType] = useState<number | null>(null);
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    notes: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log({ selectedType, selectedDate, selectedTime, formData });
    alert("Prenotazione inviata con successo! Ti contatteremo presto per confermare.");
  };

  return (
    <main className="relative overflow-x-hidden">
      <CustomCursor />
      <BackgroundEffects />
      <Navigation3D />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-16 px-4 bg-gradient-to-br from-emerald-50 via-teal-50 to-white dark:from-gray-900 dark:via-emerald-950 dark:to-gray-800 transition-colors duration-500">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-6xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
              Prenota Consulenza
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-400 max-w-4xl mx-auto">
              Inizia il tuo percorso verso il benessere. Scegli il tipo di consulenza più adatto a te
            </p>
          </motion.div>
        </div>
      </section>

      {/* Booking Types */}
      <section className="py-16 px-4 bg-gradient-to-br from-white via-emerald-50 to-teal-50 dark:from-gray-800 dark:via-gray-900 dark:to-emerald-950">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {bookingTypes.map((type, index) => (
              <motion.div
                key={type.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10, scale: 1.02 }}
                onClick={() => setSelectedType(index)}
              >
                <Card className={`h-full cursor-pointer transition-all duration-300 ${
                  selectedType === index 
                    ? "border-emerald-500 border-2 shadow-2xl shadow-emerald-500/30" 
                    : "border-transparent hover:border-emerald-300"
                } bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl relative overflow-hidden`}>
                  {selectedType === index && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="absolute top-4 right-4 z-10"
                    >
                      <CheckCircle className="w-8 h-8 text-emerald-500" />
                    </motion.div>
                  )}
                  
                  <CardHeader>
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${type.gradient} flex items-center justify-center mb-4 shadow-lg`}>
                      <type.icon className="w-8 h-8 text-white" />
                    </div>
                    <CardTitle className="text-2xl text-gray-800 dark:text-white">
                      {type.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3 mb-4">
                      <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                        <Clock className="w-5 h-5" />
                        <span>{type.duration}</span>
                      </div>
                      <div className="text-3xl font-bold text-emerald-600">
                        {type.price}
                      </div>
                    </div>
                    <p className="text-gray-600 dark:text-gray-400">
                      {type.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Booking Form */}
          {selectedType !== null && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl border-2 border-emerald-200 dark:border-emerald-800 shadow-2xl">
                <CardHeader>
                  <CardTitle className="text-3xl text-gray-800 dark:text-white">
                    Completa la Prenotazione
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Date Selection */}
                      <div>
                        <Label htmlFor="date" className="text-gray-700 dark:text-gray-300">
                          Data Preferita *
                        </Label>
                        <Input
                          id="date"
                          type="date"
                          value={selectedDate}
                          onChange={(e) => setSelectedDate(e.target.value)}
                          required
                          className="mt-2 bg-white dark:bg-gray-900"
                          min={new Date().toISOString().split('T')[0]}
                        />
                      </div>

                      {/* Time Selection */}
                      <div>
                        <Label className="text-gray-700 dark:text-gray-300">
                          Orario Preferito *
                        </Label>
                        <div className="grid grid-cols-4 gap-2 mt-2">
                          {availableSlots.map((time) => (
                            <Button
                              key={time}
                              type="button"
                              variant={selectedTime === time ? "default" : "outline"}
                              onClick={() => setSelectedTime(time)}
                              className={selectedTime === time ? "bg-emerald-600 hover:bg-emerald-700" : ""}
                            >
                              {time}
                            </Button>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <Label htmlFor="name" className="text-gray-700 dark:text-gray-300">
                          Nome Completo *
                        </Label>
                        <Input
                          id="name"
                          value={formData.name}
                          onChange={(e) => setFormData({...formData, name: e.target.value})}
                          required
                          className="mt-2 bg-white dark:bg-gray-900"
                        />
                      </div>

                      <div>
                        <Label htmlFor="email" className="text-gray-700 dark:text-gray-300">
                          Email *
                        </Label>
                        <Input
                          id="email"
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData({...formData, email: e.target.value})}
                          required
                          className="mt-2 bg-white dark:bg-gray-900"
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="phone" className="text-gray-700 dark:text-gray-300">
                        Telefono *
                      </Label>
                      <Input
                        id="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                        required
                        className="mt-2 bg-white dark:bg-gray-900"
                      />
                    </div>

                    <div>
                      <Label htmlFor="notes" className="text-gray-700 dark:text-gray-300">
                        Note o Richieste Particolari
                      </Label>
                      <Textarea
                        id="notes"
                        value={formData.notes}
                        onChange={(e) => setFormData({...formData, notes: e.target.value})}
                        rows={4}
                        className="mt-2 bg-white dark:bg-gray-900"
                        placeholder="Dicci qualcosa sui tuoi obiettivi o esigenze particolari..."
                      />
                    </div>

                    <Button
                      type="submit"
                      size="lg"
                      className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-bold text-lg shadow-lg"
                    >
                      Conferma Prenotazione
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </div>
      </section>

      <Footer3D />
    </main>
  );
}
