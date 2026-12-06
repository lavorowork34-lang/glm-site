"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  User,
  Phone,
  Heart,
  Home,
  FileText,
  LogIn,
  LogOut,
  Bot,
  ShoppingBag,
  Trophy,
    Smartphone,
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Button } from "./ui/button";
import ThemeToggle from "./ThemeToggle";
import { useAuth } from "@/lib/hooks/useAuth";
import { supabase } from "@/lib/supabase";

export default function Navigation3D() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const { user, loading } = useAuth();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.refresh();
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
  }, [isOpen]);

  const menuItems = [
    { name: "Home", icon: Home, href: "/" },
    { name: "Servizi", icon: Heart, href: "/servizi" },
    { name: "Chi Sono", icon: User, href: "/chi-sono" },
    { name: "App", icon: Smartphone, href: "/app" },
    { name: "IA", icon: Bot, href: "/ia" },
    { name: "Articoli", icon: FileText, href: "/articoli" },
    { name: "Store", icon: ShoppingBag, href: "/store" },
    { name: "Risultati", icon: Trophy, href: "/#risultati" },

    { name: "Contatti", icon: Phone, href: "/contatti" },
  ];

  return (
    <>
      {/* NAVBAR */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300
          ${scrolled
            ? "bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl shadow-2xl shadow-sky-500/5"
            : "bg-transparent"}
          `}
      >
        <div className="max-w-7xl mx-auto px-4">
          <div className="relative flex items-center h-16 md:h-20">
            <Link
              href="/"
              className="absolute left-1/2 -translate-x-1/2 md:static md:translate-x-0 flex items-center"
            >
              <img
                src="https://i.ibb.co/G4kx7N8Y/Immagine-2025-12-16-221913.png"
                alt="Logo"
                className="h-14 md:h-16 w-auto"
              />
            </Link>

            {/* DESKTOP MENU */}
            <div className="hidden md:flex items-center ml-auto space-x-4 lg:space-x-6">
              {menuItems.map((item, index) => {
                const isActive = pathname === item.href;
                return (
                  <Link key={item.name} href={item.href}>
                    <motion.div
                      initial={{ opacity: 0, y: -20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ scale: 1.1, y: -2 }}
                      className={`flex items-center gap-2 font-medium relative group
                        ${isActive
                          ? "text-sky-600 dark:text-sky-400"
                          : "text-gray-700 dark:text-gray-300 hover:text-sky-600 dark:hover:text-sky-400"}`}
                    >
                      <item.icon className="w-4 h-4" />
                      {item.name}
                      <span
                        className={`absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-sky-500 to-blue-700
                          ${isActive ? "scale-x-100" : "scale-x-0"} group-hover:scale-x-100 transition-transform origin-left`}
                      />
                    </motion.div>
                  </Link>
                );
              })}

                {user ? (
                  <div className="flex items-center gap-4">
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300 hidden lg:inline">
                      Ciao, {user.user_metadata?.full_name || user.email}
                    </span>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={handleLogout}
                      className="text-red-500 hover:text-red-600 hover:bg-red-500/10"
                    >
                      <LogOut className="w-4 h-4 mr-2" />
                      Esci
                    </Button>
                  </div>
                ) : (
                  <Link href="/login">
                    <Button
                      size="sm"
                      className="bg-gradient-to-r from-sky-500 to-blue-700 text-white shadow-lg shadow-sky-500/25"
                    >
                      <LogIn className="w-4 h-4 mr-2" />
                      Accedi
                    </Button>
                  </Link>
                )}

              <ThemeToggle />
            </div>

            {/* MOBILE ACTIONS */}
            <div className="ml-auto flex items-center gap-3 md:hidden">
              <ThemeToggle />
              <Button variant="ghost" size="icon" onClick={() => setIsOpen(true)}>
                <Menu className="w-6 h-6" />
              </Button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 260, damping: 25 }}
            className="fixed inset-0 z-50 bg-white dark:bg-gray-900 md:hidden"
          >
            <div className="absolute top-4 right-4">
              <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)}>
                <X className="w-6 h-6" />
              </Button>
            </div>

            <div className="flex flex-col items-center justify-center h-full space-y-6">
              {menuItems.map((item, index) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                  >
                    <motion.div
                      initial={{ opacity: 0, x: 40 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.08 }}
                      whileHover={{ scale: 1.1 }}
                      className={`flex items-center gap-4 text-2xl font-bold
                        ${isActive
                          ? "text-sky-600 dark:text-sky-400"
                          : "text-gray-800 dark:text-gray-200"}`}
                    >
                      <item.icon className="w-7 h-7" />
                      {item.name}
                    </motion.div>
                  </Link>
                );
              })}

                {user ? (
                  <div className="flex flex-col items-center gap-4">
                    <span className="text-lg font-medium text-gray-700 dark:text-gray-300">
                      Ciao, {user.user_metadata?.full_name || user.email}
                    </span>
                    <Button
                      size="lg"
                      variant="ghost"
                      onClick={() => {
                        handleLogout();
                        setIsOpen(false);
                      }}
                      className="text-red-500 hover:text-red-600 hover:bg-red-500/10"
                    >
                      <LogOut className="w-5 h-5 mr-2" />
                      Esci
                    </Button>
                  </div>
                ) : (
                  <Link href="/login" onClick={() => setIsOpen(false)}>
                    <Button
                      size="lg"
                      className="mt-4 bg-gradient-to-r from-sky-500 to-blue-700 text-white shadow-xl shadow-sky-500/30"
                    >
                      <LogIn className="w-5 h-5 mr-2" />
                      Accedi
                    </Button>
                  </Link>
                )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
