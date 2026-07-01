"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Sun, Moon } from "lucide-react";
import { useTheme } from "./theme-provider";

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";
  return (
    <motion.button
      onClick={toggleTheme}
      whileTap={{ scale: 0.85 }}
      aria-label={isDark ? "Light mode" : "Dark mode"}
      className="relative flex h-9 w-9 items-center justify-center"
      style={{ border: "1px solid var(--border)", background: "var(--paper-2)" }}
    >
      <AnimatePresence mode="wait">
        <motion.span
          key={theme}
          initial={{ rotate: -90, scale: 0, opacity: 0 }}
          animate={{ rotate: 0, scale: 1, opacity: 1 }}
          exit={{ rotate: 90, scale: 0, opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          {isDark
            ? <Sun className="h-4 w-4" style={{ color: "var(--gold)" }} />
            : <Moon className="h-4 w-4" style={{ color: "var(--ink-2)" }} />
          }
        </motion.span>
      </AnimatePresence>
    </motion.button>
  );
}
