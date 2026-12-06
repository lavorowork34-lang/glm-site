"use client";

import { motion } from "framer-motion";
import { LogIn, Mail, Lock, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import Link from "next/link";
import { useState } from "react";
import CustomCursor from "@/components/CustomCursor";
import BackgroundEffects from "@/components/BackgroundEffects";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export default function LoginPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [submissionError, setSubmissionError] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setSubmissionError(null);

    try {
      const { error: authError } = await supabase.auth.signInWithPassword({
        email: formData.email,
        password: formData.password,
      });

      if (authError) throw authError;
      
      toast.success("Accesso effettuato!");
      router.push("/");
      router.refresh();
    } catch (err: any) {
      setSubmissionError(err.message || "Errore durante il login");
      toast.error(err.message || "Errore durante il login");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="relative min-h-screen overflow-x-hidden flex items-center justify-center">
      <CustomCursor />
      <BackgroundEffects />

      {/* Back to home link */}
      <Link href="/">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="fixed top-8 left-8 z-50"
        >
          <Button
            variant="ghost"
            className="text-sky-600 hover:text-sky-700 dark:text-sky-400 dark:hover:text-sky-300"
          >
            ← Torna alla Home
          </Button>
        </motion.div>
      </Link>

      <div className="w-full max-w-md px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Header */}
          <div className="text-center mb-8">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.2 }}
              className="inline-block mb-6"
            >
              <div className="p-4 bg-gradient-to-br from-sky-500/10 to-blue-700/10 dark:from-sky-400/10 dark:to-blue-600/10 rounded-2xl backdrop-blur-sm border border-sky-500/20">
                <LogIn className="w-12 h-12 text-sky-600 dark:text-sky-400" />
              </div>
            </motion.div>

            <h1 className="text-4xl font-bold mb-3 bg-gradient-to-r from-sky-500 to-blue-700 dark:from-sky-400 dark:to-blue-600 bg-clip-text text-transparent">
              Accedi
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Benvenuto! Accedi al tuo account
            </p>
          </div>

            {/* Form Card */}
              <Card className="p-8 bg-white/50 dark:bg-gray-800/50 backdrop-blur-xl border-sky-500/20 shadow-2xl">
                {submissionError && (
                  <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-600 dark:text-red-400 text-sm font-medium">
                    {submissionError}
                  </div>
                )}
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Email */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Email
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <Input
                    type="email"
                    placeholder="tua@email.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="pl-10 border-sky-500/20 focus:border-sky-500 focus:ring-sky-500"
                    required
                  />
                </div>
              </div>

              {/* Password */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <Input
                    type="password"
                    placeholder="••••••••"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    className="pl-10 border-sky-500/20 focus:border-sky-500 focus:ring-sky-500"
                    required
                    autoComplete="off"
                  />
                </div>
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-sky-500 to-blue-700 hover:from-sky-600 hover:to-blue-800 text-white shadow-xl shadow-sky-500/25 hover:shadow-2xl hover:shadow-sky-500/40 transition-all duration-300"
                size="lg"
              >
                {loading ? "Accesso in corso..." : "Accedi"}
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </form>

            {/* Register Link */}
            <div className="mt-6 text-center">
              <p className="text-gray-600 dark:text-gray-400">
                Non hai un account?{" "}
                <Link href="/register">
                  <span className="text-sky-600 hover:text-sky-700 dark:text-sky-400 dark:hover:text-sky-300 font-medium">
                    Registrati ora
                  </span>
                </Link>
              </p>
            </div>
          </Card>
        </motion.div>
      </div>
    </main>
  );
}
