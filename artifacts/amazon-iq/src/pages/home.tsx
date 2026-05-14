import { Link } from "wouter";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ShoppingBag, Cloud, Play, Headphones, BookOpen, Zap } from "lucide-react";
import CursorGradient from "@/components/CursorGradient";

const FLOATING_CARDS = [
  { icon: Play,      label: "Prime Video", color: "#60a5fa", x: "8%",  y: "22%", delay: 0 },
  { icon: Cloud,     label: "AWS",         color: "#f97316", x: "80%", y: "18%", delay: 0.15 },
  { icon: Headphones,label: "Audible",     color: "#a78bfa", x: "6%",  y: "65%", delay: 0.3 },
  { icon: BookOpen,  label: "Kindle",      color: "#34d399", x: "82%", y: "60%", delay: 0.45 },
  { icon: Zap,       label: "Alexa",       color: "#22d3ee", x: "50%", y: "88%", delay: 0.6 },
];

export default function Home() {
  return (
    <main className="flex-1 flex flex-col items-center justify-center p-6 min-h-[100dvh] relative overflow-hidden">
      {/* Cursor gradient — sits below everything */}
      <CursorGradient />

      {/* Floating service cards */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-[1]">
        {FLOATING_CARDS.map((card, i) => (
          <FloatingCard key={i} {...card} index={i} />
        ))}
      </div>

      {/* Hero content */}
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 max-w-3xl w-full text-center flex flex-col items-center"
      >
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-8 inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm text-sm font-medium text-muted-foreground"
        >
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          AI-Powered Service Discovery
        </motion.div>

        {/* Icon mark */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mb-8 w-20 h-20 bg-card border border-white/10 rounded-2xl flex items-center justify-center electric-glow mx-auto"
          whileHover={{ scale: 1.08, rotate: 3 }}
        >
          <ShoppingBag className="w-10 h-10 text-primary" />
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 text-gradient leading-[1.05]"
        >
          Discover Which Amazon Services Fit You Best
        </motion.h1>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed"
        >
          An AI-powered experience that analyzes your lifestyle, shopping habits,
          entertainment preferences, and productivity needs.
        </motion.p>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <Link href="/quiz" className="inline-block">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="relative overflow-hidden bg-primary text-primary-foreground font-semibold px-10 py-4 rounded-full text-lg electric-glow group"
              data-testid="button-start-quiz"
            >
              {/* Shimmer sweep on hover */}
              <motion.span
                className="absolute inset-0 -skew-x-12 bg-white/15 translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-700 ease-in-out"
              />
              <span className="relative">Start Your Amazon IQ</span>
            </motion.button>
          </Link>
        </motion.div>

        {/* Scroll hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.4 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="mt-16 flex flex-col items-center gap-1"
        >
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            className="w-0.5 h-8 bg-gradient-to-b from-white/0 via-white/50 to-white/0 rounded-full"
          />
        </motion.div>
      </motion.div>
    </main>
  );
}

function FloatingCard({
  icon: Icon,
  label,
  color,
  x,
  y,
  delay,
  index,
}: {
  icon: React.ElementType;
  label: string;
  color: string;
  x: string;
  y: string;
  delay: number;
  index: number;
}) {
  const floatY = index % 2 === 0 ? [0, -14, 0] : [0, 14, 0];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.7, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.6 + delay, ease: [0.22, 1, 0.36, 1] }}
      style={{ position: "absolute", left: x, top: y }}
      className="hidden md:block"
    >
      <motion.div
        animate={{ y: floatY }}
        transition={{
          duration: 4 + index * 0.5,
          repeat: Infinity,
          repeatType: "loop",
          ease: "easeInOut",
        }}
        className="glass-card rounded-2xl px-5 py-4 flex items-center gap-3 select-none"
        style={{ boxShadow: `0 0 24px ${color}22` }}
      >
        <div
          className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{ background: `${color}18`, border: `1px solid ${color}30` }}
        >
          <Icon className="w-5 h-5" style={{ color }} />
        </div>
        <span className="text-sm font-semibold text-white/70 whitespace-nowrap">{label}</span>
      </motion.div>
    </motion.div>
  );
}
