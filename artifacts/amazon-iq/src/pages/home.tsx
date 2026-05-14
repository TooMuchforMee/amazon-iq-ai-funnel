import { Link } from "wouter";
import { motion } from "framer-motion";
import { ShoppingBag, Cloud, Play, Headphones } from "lucide-react";

export default function Home() {
  return (
    <main className="flex-1 flex flex-col items-center justify-center p-6 min-h-[100dvh] relative overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-3xl w-full text-center z-10 flex flex-col items-center"
      >
        <div className="mb-8 w-20 h-20 bg-card border border-white/10 rounded-2xl flex items-center justify-center electric-glow mx-auto">
          <ShoppingBag className="w-10 h-10 text-primary" />
        </div>
        
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 text-gradient">
          Discover Which Amazon Services Fit You Best
        </h1>
        
        <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
          An AI-powered experience that analyzes your lifestyle, shopping habits, entertainment preferences, and productivity needs.
        </p>

        <Link href="/quiz" className="inline-block group">
          <button className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8 py-4 rounded-full text-lg transition-all duration-300 electric-glow transform hover:scale-105">
            Start Your Amazon IQ
          </button>
        </Link>
      </motion.div>

      {/* Floating Preview Cards */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        {[
          { icon: Play, color: "text-blue-400", style: "top-1/4 left-1/6", delay: 0 },
          { icon: Cloud, color: "text-orange-400", style: "bottom-1/3 left-1/4", delay: 0.2 },
          { icon: Headphones, color: "text-yellow-500", style: "top-1/3 right-1/4", delay: 0.4 },
        ].map((card, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 0.5, y: [0, -20, 0] }}
            transition={{
              opacity: { duration: 1, delay: card.delay },
              y: { duration: 4, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }
            }}
            className={`absolute ${card.style} hidden md:flex glass-card p-6 rounded-2xl`}
          >
            <card.icon className={`w-12 h-12 ${card.color}`} />
          </motion.div>
        ))}
      </div>
    </main>
  );
}
