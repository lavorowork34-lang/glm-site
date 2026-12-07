"use client";

import { motion } from "framer-motion";
import { UserPlus, Mail, Lock, User, ArrowRight } from "lucide-react";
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

export default function RegisterPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [submissionError, setSubmissionError] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setSubmissionError(null);

    if (formData.password !== formData.confirmPassword) {
      toast.error("Le password non coincidono!");
      setSubmissionError("Le password non coincidono!");
      setLoading(false);
      return;
    }

    try {
      const { error: authError } = await supabase.auth.signUp({
        email: formData.email,
        password: formData.password,
        options: {
          data: {
            full_name: formData.name,
          },
        },
      });

      if (authError) throw authError;
      
      toast.success("Registrazione completata!", {
        description: "Controlla la tua email per confermare l'account.",
      });
      router.push("/login");
    } catch (err: any) {
      setSubmissionError(err.message || "Errore durante la registrazione");
      toast.error(err.message || "Errore durante la registrazione");
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (field: keyof typeof formData, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  return (
    <main className="relative min-h-screen overflow-x-hidden flex items-center justify-center py-12">
      <CustomCursor />
      <BackgroundEffects />

      <Link href="/" passHref>
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="fixed top-8 left-8 z-50"
        >
          <Button
            variant="ghost"
            className="text-sky-600 hover:text-sky-700 dark:text-sky-400 dark:hover:text-sky-300"
            aria-label="Torna alla Home"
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
          <div className="text-center mb-8">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.2 }}
              className="inline-block mb-6"
            >
              <div className="p-4 bg-gradient-to-br from-sky-500/10 to-blue-700/10 dark:from-sky-400/10 dark:to-blue-600/10 rounded-2xl backdrop-blur-sm border border-sky-500/20">
                <UserPlus className="w-12 h-12 text-sky-600 dark:text-sky-400" />
              </div>
            </motion.div>

            <h1 className="text-4xl font-bold mb-3 bg-gradient-to-r from-sky-500 to-blue-700 dark:from-sky-400 dark:to-blue-600 bg-clip-text text-transparent">
              Registrati
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Crea il tuo account per iniziare
            </p>
          </div>

            <Card className="p-8 bg-white/50 dark:bg-gray-800/50 backdrop-blur-xl border-sky-500/20 shadow-2xl">
              {submissionError && (
                <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-600 dark:text-red-400 text-sm font-medium">
                  {submissionError}
                </div>
              )}
            <form onSubmit={handleSubmit} className="space-y-6">
              <InputField
                label="Nome Completo"
                id="name"
                icon={User}
                placeholder="Mario Rossi"
                type="text"
                value={formData.name}
                onChange={(e) => handleInputChange("name", e.target.value)}
              />

              <InputField
                label="Email"
                id="email"
                icon={Mail}
                placeholder="tua@email.com"
                type="email"
                value={formData.email}
                onChange={(e) => handleInputChange("email", e.target.value)}
              />

              <InputField
                label="Password"
                id="password"
                icon={Lock}
                placeholder="••••••••"
                type="password"
                value={formData.password}
                onChange={(e) => handleInputChange("password", e.target.value)}
                autoComplete="off"
              />

              <InputField
                label="Conferma Password"
                id="confirmPassword"
                icon={Lock}
                placeholder="••••••••"
                type="password"
                value={formData.confirmPassword}
                onChange={(e) => handleInputChange("confirmPassword", e.target.value)}
                autoComplete="off"
              />

              <label htmlFor="terms" className="flex items-start gap-2 text-sm">
                <input
                  id="terms"
                  type="checkbox"
                  className="mt-1 rounded border-sky-500/20 text-sky-600 focus:ring-sky-500"
                  required
                />
                <span className="text-gray-600 dark:text-gray-400">
                  Accetto i{" "}
                  <Link href="/termini" passHref>
                    <span className="text-sky-600 hover:text-sky-700 dark:text-sky-400 dark:hover:text-sky-300 font-medium cursor-pointer">
                      Termini e Condizioni
                    </span>
                  </Link>
                </span>
              </label>

              <Button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-sky-500 to-blue-700 hover:from-sky-600 hover:to-blue-800 text-white shadow-xl shadow-sky-500/25 hover:shadow-2xl hover:shadow-sky-500/40 transition-all duration-300"
                size="lg"
              >
                {loading ? "Registrazione..." : "Registrati"}
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-gray-600 dark:text-gray-400">
                Hai già un account?{" "}
                <Link href="/login" passHref>
                  <span className="text-sky-600 hover:text-sky-700 dark:text-sky-400 dark:hover:text-sky-300 font-medium cursor-pointer">
                    Accedi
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

interface InputFieldProps {
  label: string;
  id: string;
  icon: React.ElementType;
  placeholder: string;
  type: string;
  value: string;
  onChange: React.ChangeEventHandler<HTMLInputElement>;
  autoComplete?: string;
}

const InputField: React.FC<InputFieldProps> = ({
  label,
  id,
  icon: Icon,
  placeholder,
  type,
  value,
  onChange,
  autoComplete = "on",
}) => (
  <div className="space-y-2">
    <label htmlFor={id} className="text-sm font-medium text-gray-700 dark:text-gray-300">
      {label}
    </label>
    <div className="relative">
      <Icon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
      <Input
        id={id}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className="pl-10 border-sky-500/20 focus:border-sky-500 focus:ring-sky-500"
        required
        autoComplete={autoComplete}
      />
    </div>
  </div>
);