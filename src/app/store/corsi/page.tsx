"use client";

import { motion } from "framer-motion";
import { BookOpen, Star, Clock, Users, ArrowLeft, Loader2, ShoppingCart, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Link from "next/link";
import CustomCursor from "@/components/CustomCursor";
import BackgroundEffects from "@/components/BackgroundEffects";
import Navigation3D from "@/components/Navigation3D";
import Footer3D from "@/components/Footer3D";
import { FloatingCart } from "@/components/FloatingCart";
import { useCartStore } from "@/lib/store/cart-store";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

interface Course {
  id: number;
  titolo: string;
  difficolta: number;
  created_at: string;
  prezzo?: number;
}

export default function CorsiPage() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [addedItems, setAddedItems] = useState<Set<number>>(new Set());
  const { addItem, items } = useCartStore();

  useEffect(() => {
    async function fetchCourses() {
      try {
        const { data, error } = await supabase
          .from('corsi')
          .select('*')
          .order('created_at', { ascending: false });

        if (error) throw error;
        setCourses(data || []);
      } catch (error) {
        console.error('Error fetching courses:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchCourses();
  }, []);

  const handleAddToCart = (course: Course) => {
    addItem({
      id: course.id,
      name: course.titolo,
      price: course.prezzo || 49.99,
      type: 'corso',
    });
    setAddedItems(prev => new Set(prev).add(course.id));
    setTimeout(() => {
      setAddedItems(prev => {
        const next = new Set(prev);
        next.delete(course.id);
        return next;
      });
    }, 1500);
  };

  const isInCart = (id: number) => items.some(item => item.id === id && item.type === 'corso');

  return (
    <main className="relative min-h-screen overflow-x-hidden">
      <CustomCursor />
      <BackgroundEffects />
      <Navigation3D />

      <div className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12"
          >
            <Link href="/store">
              <Button variant="ghost" className="mb-6 hover:gap-2 transition-all">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Torna allo Store
              </Button>
            </Link>
            <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-sky-500 to-blue-700 dark:from-sky-400 dark:to-blue-600 bg-clip-text text-transparent">
              Corsi e Percorsi Formativi
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400">
              Approfondisci le tue conoscenze con i nostri esperti
            </p>
          </motion.div>

          {/* Courses Grid */}
          {loading ? (
            <div className="flex justify-center items-center py-20">
              <Loader2 className="w-8 h-8 animate-spin text-sky-500" />
            </div>
          ) : courses.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {courses.map((course, index) => (
                <motion.div
                  key={course.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                    <Card className="overflow-hidden bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm border-sky-500/20 hover:border-sky-500/40 transition-all duration-300 shadow-xl">
                      <div className="relative h-48 overflow-hidden bg-sky-500/10 flex items-center justify-center">
                        <BookOpen className="w-16 h-16 text-sky-500/20" />
                        <div className="absolute top-4 right-4 bg-white/90 dark:bg-gray-900/90 backdrop-blur-md px-3 py-1 rounded-full text-sm font-bold text-sky-600 dark:text-sky-400 border border-sky-500/20">
                          €{course.prezzo || 49.99}
                        </div>
                      </div>
                      <div className="p-6">
                        <h3 className="text-2xl font-bold mb-3">{course.titolo}</h3>
                        <div className="flex items-center gap-4 mb-6">
                          <div className="flex items-center gap-1 text-sm text-gray-500">
                            <Star className="w-4 h-4 text-yellow-500" />
                            <span>Difficoltà: {course.difficolta}/5</span>
                          </div>
                        </div>
                        <Button 
                          onClick={() => handleAddToCart(course)}
                          className={`w-full transition-all duration-300 ${
                            addedItems.has(course.id)
                              ? 'bg-green-500 hover:bg-green-600 text-white'
                              : isInCart(course.id)
                              ? 'bg-sky-600 hover:bg-sky-700 text-white'
                              : 'bg-gradient-to-r from-sky-500 to-blue-700 text-white shadow-lg'
                          }`}
                        >
                          {addedItems.has(course.id) ? (
                            <>
                              <Check className="w-4 h-4 mr-2" />
                              Aggiunto!
                            </>
                          ) : isInCart(course.id) ? (
                            <>
                              <ShoppingCart className="w-4 h-4 mr-2" />
                              Aggiungi Ancora
                            </>
                          ) : (
                            <>
                              <ShoppingCart className="w-4 h-4 mr-2" />
                              Aggiungi al Carrello
                            </>
                          )}
                        </Button>
                      </div>
                    </Card>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm rounded-3xl border border-sky-500/20">
              <p className="text-gray-500 dark:text-gray-400 text-lg">
                Nessun corso disponibile al momento. Torna a trovarci presto!
              </p>
            </div>
          )}
        </div>
      </div>

        <Footer3D />
        <FloatingCart />
      </main>
  );
}
