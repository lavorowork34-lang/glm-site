"use client";

import { motion } from "framer-motion";
import { FileText, Plus, Calendar, User, Eye, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Link from "next/link";
import CustomCursor from "@/components/CustomCursor";
import BackgroundEffects from "@/components/BackgroundEffects";
import Navigation3D from "@/components/Navigation3D";
import Footer3D from "@/components/Footer3D";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

interface Article {
  id: number;
  nome: string;
  Categoria: string;
  Visualizzazioni: number;
  data_creazione: string;
  link_articolo: string;
}

export default function ArticoliPage() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchArticles() {
      try {
        const { data, error } = await supabase
          .from("articoli")
          .select("*")
          .order("data_creazione", { ascending: false });

        if (error) throw error;
        if (data) setArticles(data);
      } catch (error) {
        console.error("Error fetching articles:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchArticles();
  }, []);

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
            className="text-center mb-16"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200, damping: 15 }}
              className="inline-block mb-6"
            >
              <div className="p-4 bg-gradient-to-br from-sky-500/10 to-blue-700/10 dark:from-sky-400/10 dark:to-blue-600/10 rounded-2xl backdrop-blur-sm border border-sky-500/20">
                <FileText className="w-16 h-16 text-sky-600 dark:text-sky-400" />
              </div>
            </motion.div>

            <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-sky-500 to-blue-700 dark:from-sky-400 dark:to-blue-600 bg-clip-text text-transparent">
              Articoli
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-8">
              Scopri i nostri articoli su nutrizione, benessere e salute
            </p>
          </motion.div>

          {/* Articles Grid */}
          {loading ? (
            <div className="flex justify-center items-center py-20">
              <Loader2 className="w-12 h-12 text-sky-500 animate-spin" />
            </div>
          ) : articles.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {articles.map((article, index) => (
                <motion.div
                  key={article.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -10 }}
                >
                  <Card className="overflow-hidden bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm border-sky-500/20 hover:border-sky-500/40 transition-all duration-300 shadow-xl hover:shadow-2xl hover:shadow-sky-500/20">
                    {/* Placeholder Image or Category badge */}
                    <div className="relative h-48 overflow-hidden bg-sky-500/10 flex items-center justify-center">
                      <FileText className="w-16 h-16 text-sky-500/20" />
                      <div className="absolute top-4 left-4 bg-white/90 dark:bg-gray-900/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-sky-600 dark:text-sky-400 border border-sky-500/20">
                        {article.Categoria}
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-6">
                      <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white line-clamp-2">
                        {article.nome}
                      </h3>

                      {/* Meta */}
                      <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-500 mb-6">
                        <div className="flex items-center gap-2">
                          <Eye className="w-4 h-4" />
                          <span>{article.Visualizzazioni || 0} visualizzazioni</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4" />
                          <span>{article.data_creazione ? new Date(article.data_creazione).toLocaleDateString("it-IT") : 'N/D'}</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-end">
                        <a 
                          href={article.link_articolo} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="w-full"
                        >
                          <Button
                            variant="outline"
                            className="w-full text-sky-600 hover:text-white hover:bg-sky-600 dark:text-sky-400 border-sky-500/50 hover:border-sky-500"
                          >
                            Leggi l'articolo →
                          </Button>
                        </a>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm rounded-3xl border border-sky-500/20">
              <p className="text-gray-500 dark:text-gray-400 text-lg">Nessun articolo trovato al momento.</p>
            </div>
          )}
        </div>
      </div>

      <Footer3D />
    </main>
  );
}
