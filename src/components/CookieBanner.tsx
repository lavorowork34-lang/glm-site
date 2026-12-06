"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Cookie, X, CheckCircle2 } from "lucide-react";
import { Button } from "./ui/button";
import { usePathname } from "next/navigation";
import Link from "next/link";

export default function CookieBanner() {
const [show, setShow] = useState(false);
const pathname = usePathname();

useEffect(() => {
// Only show on home page as requested by user
if (pathname !== "/") return;

const consent = localStorage.getItem("cookie-consent");
if (!consent) {
const timer = setTimeout(() => setShow(true), 3000);
return () => clearTimeout(timer);
}
}, [pathname]);

const acceptCookies = () => {
localStorage.setItem("cookie-consent", "true");
setShow(false);
};

return (
<AnimatePresence>
{show && (
<motion.div
initial={{ opacity: 0, y: 100, scale: 0.9 }}
animate={{ opacity: 1, y: 0, scale: 1 }}
exit={{ opacity: 0, y: 100, scale: 0.9 }}
className="fixed bottom-8 left-1/2 -translate-x-1/2 md:left-auto md:right-8 md:translate-x-0 z-[200] w-[calc(100%-2rem)] max-w-md"
>
<div className="relative group overflow-hidden bg-white/40 dark:bg-slate-900/40 backdrop-blur-3xl border border-white/20 dark:border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.2)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.5)] rounded-[2.5rem] p-8">
{/* Matrix Background Effect */}
<div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.07] pointer-events-none overflow-hidden">
<div className="absolute inset-0 bg-gradient-to-t from-sky-500/20 to-transparent" />
<div className="font-mono text-[8px] leading-none whitespace-pre select-none">
{Array.from({ length: 10 }).map((_, i) => (
<div key={i} className="animate-pulse" style={{ animationDelay: `${i * 0.2}s` }}>
{"01011010110101011010110101011010110101011010110101011010110101\n".repeat(2)}
</div>
))}
</div>
</div>

<div className="flex flex-col gap-6 relative z-10">
<div className="flex items-center justify-between">
<div className="flex items-center gap-4">
<div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-sky-500/20 to-blue-600/20 flex items-center justify-center border border-sky-500/20">
<Cookie className="w-6 h-6 text-sky-500" />
</div>
<div>
<h4 className="text-base font-bold text-slate-900 dark:text-white leading-none mb-1">
Privacy Digitale
</h4>
<p className="text-[10px] font-bold text-sky-500 uppercase tracking-[0.2em]">Cookie & Intelligence</p>
</div>
</div>
<button 
onClick={() => setShow(false)}
className="p-2 hover:bg-slate-200/50 dark:hover:bg-white/10 rounded-full transition-all active:scale-90"
>
<X className="w-5 h-5 text-slate-400" />
</button>
</div>

<p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
Utilizziamo algoritmi intelligenti e cookie per ottimizzare la tua esperienza di benessere digitale. Proseguendo la navigazione accetti la nostra configurazione di default.
</p>

<div className="flex flex-col sm:flex-row items-center gap-3 mt-2">
<Button
onClick={acceptCookies}
className="w-full sm:flex-1 bg-sky-500 hover:bg-sky-600 text-white rounded-2xl h-12 text-sm font-bold transition-all active:scale-95 shadow-lg shadow-sky-500/20 border-none"
>
Consenti Tutti
</Button>
<Link href="/privacy" className="w-full sm:flex-1">
<Button
variant="ghost"
className="w-full rounded-2xl h-12 text-sm font-bold text-slate-500 dark:text-slate-400 hover:bg-slate-200/50 dark:hover:bg-white/5 border border-slate-200 dark:border-white/10"
>
Configura
</Button>
</Link>
</div>
</div>
</div>
</motion.div>
)}
</AnimatePresence>
);
}

