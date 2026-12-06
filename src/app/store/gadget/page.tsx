"use client";

import { motion } from "framer-motion";
import { Gift, ShoppingCart, Tag, ArrowLeft, Loader2, Star, Check } from "lucide-react";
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

interface Merce {
  id: number;
  nome: string;
  categoria: string;
  stelle: number;
  prezzo: number;
}

export default function GadgetPage() {
  const [items, setItems] = useState<Merce[]>([]);
  const [loading, setLoading] = useState(true);
  const [addedItems, setAddedItems] = useState<Set<number>>(new Set());
  const { addItem, items: cartItems } = useCartStore();

  useEffect(() => {
    async function fetchMerce() {
      try {
        const { data, error } = await supabase
          .from('merce')
          .select('*')
          .order('id', { ascending: false });

        if (error) throw error;
        setItems(data || []);
      } catch (error) {
        console.error('Error fetching merce:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchMerce();
  }, []);

  const handleAddToCart = (item: Merce) => {
    addItem({
      id: item.id,
      name: item.nome,
      price: item.prezzo,
      type: 'gadget',
    });
    setAddedItems(prev => new Set(prev).add(item.id));
    setTimeout(() => {
      setAddedItems(prev => {
        const next = new Set(prev);
        next.delete(item.id);
        return next;
      });
    }, 1500);
  };

  const isInCart = (id: number) => cartItems.some(item => item.id === id && item.type === 'gadget');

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
            <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-sky-500 to-blue-700 bg-clip-text text-transparent">
              Gadget ed eBook
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400">
              Accessori selezionati ed eBook per il tuo benessere quotidiano
            </p>
          </motion.div>

          {/* Gadgets Grid */}
          {loading ? (
            <div className="flex justify-center items-center py-20">
              <Loader2 className="w-8 h-8 animate-spin text-sky-500" />
            </div>
          ) : items.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {items.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -10 }}
                >
                  <Card className="overflow-hidden bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm border-sky-500/20 hover:border-sky-500/40 transition-all duration-300 shadow-xl group">
                    <div className="relative h-48 overflow-hidden bg-sky-500/10 flex items-center justify-center">
                      <Gift className="w-16 h-16 text-sky-500/20" />
                      <div className="absolute top-4 right-4 bg-white/90 dark:bg-gray-900/90 backdrop-blur-md px-3 py-1 rounded-full text-sm font-bold text-sky-600 dark:text-sky-400 border border-sky-500/20">
                        €{item.prezzo}
                      </div>
                    </div>
                    <div className="p-6">
                      <div className="text-xs font-bold text-sky-500 uppercase tracking-wider mb-2">
                        {item.categoria}
                      </div>
                      <h3 className="text-xl font-bold mb-2">{item.nome}</h3>
                      <div className="flex items-center gap-1 mb-6">
                        {[...Array(5)].map((_, i) => (
                          <Star 
                            key={i} 
                            className={`w-4 h-4 ${i < item.stelle ? 'text-yellow-500 fill-yellow-500' : 'text-gray-300'}`} 
                          />
                        ))}
                      </div>
                      <div className="flex items-center gap-4">
                          <Button 
                            onClick={() => handleAddToCart(item)}
                            className={`flex-1 transition-all duration-300 ${
                              addedItems.has(item.id)
                                ? 'bg-green-500 hover:bg-green-600 text-white'
                                : isInCart(item.id)
                                ? 'bg-purple-600 hover:bg-purple-700 text-white'
                                : 'bg-gradient-to-r from-purple-500 to-pink-600 text-white shadow-lg shadow-purple-500/20'
                            }`}
                          >
                            {addedItems.has(item.id) ? (
                              <>
                                <Check className="w-4 h-4 mr-2" />
                                Aggiunto!
                              </>
                            ) : isInCart(item.id) ? (
                              <>
                                <ShoppingCart className="w-4 h-4 mr-2" />
                                Aggiungi Ancora
                              </>
                            ) : (
                              <>
                                <ShoppingCart className="w-4 h-4 mr-2" />
                                Aggiungi
                              </>
                            )}
                          </Button>
                        </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm rounded-3xl border border-sky-500/20">
              <p className="text-gray-500 dark:text-gray-400 text-lg">
                Nessun gadget disponibile al momento. Torna a trovarci presto!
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
