"use client";

import { Moon, Sun } from "lucide-react";
import { motion } from "framer-motion";
import { useTheme } from "./ThemeProvider";
import { Button } from "./ui/button";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
      <Button
        variant="ghost"
        size="icon"
        onClick={toggleTheme}
        className="relative overflow-hidden rounded-full bg-gradient-to-br from-sky-500/10 to-blue-700/10 hover:from-sky-500/20 hover:to-blue-700/20 border border-sky-500/20"
      >
        <motion.div
          initial={{ rotate: 0 }}
          animate={{ rotate: theme === "dark" ? 180 : 0 }}
          transition={{ duration: 0.5, type: "spring" }}
        >
          {theme === "dark" ? (
            <Moon className="w-5 h-5 text-sky-400" />
          ) : (
            <Sun className="w-5 h-5 text-sky-600" />
          )}
        </motion.div>
      </Button>
    </motion.div>
  );
}