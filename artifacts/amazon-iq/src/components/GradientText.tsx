import { useRef, useState } from "react";
import { motion, useSpring, useTransform, useMotionValue } from "framer-motion";

interface GradientTextProps {
  children: string;
  className?: string;
  italic?: boolean;
  delay?: number;
}

export default function GradientText({
  children,
  className = "",
  italic = false,
  delay = 0,
}: GradientTextProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [hovered, setHovered] = useState(false);

  const mouseX = useMotionValue(0);
  const shimmerX = useSpring(mouseX, { damping: 30, stiffness: 200 });
  const shimmerPos = useTransform(shimmerX, [-1, 1], ["-30%", "130%"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLSpanElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const relX = (e.clientX - rect.left) / rect.width;
    mouseX.set(relX * 2 - 1);
  };

  return (
    <motion.span
      ref={ref}
      className={`relative inline-block cursor-default select-none ${italic ? "italic" : ""} ${className}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onMouseMove={handleMouseMove}
      animate={{
        scale: hovered ? 1.04 : 1,
      }}
      transition={{ type: "spring", stiffness: 400, damping: 28 }}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      style={{ transitionDelay: `${delay}s` } as React.CSSProperties}
    >
      {/* Animated gradient text */}
      <motion.span
        className="relative z-10"
        style={{
          backgroundImage: hovered
            ? "linear-gradient(90deg, #22d3ee 0%, #818cf8 25%, #a78bfa 50%, #ec4899 75%, #f97316 100%)"
            : "linear-gradient(90deg, #22d3ee 0%, #60a5fa 30%, #a78bfa 60%, #22d3ee 100%)",
          backgroundSize: "200% auto",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
          animation: hovered
            ? "gradientSlide 1.5s linear infinite"
            : "gradientSlide 4s linear infinite",
          display: "inline",
        }}
      >
        {children}
      </motion.span>

      {/* Glow behind text */}
      <motion.span
        aria-hidden
        className="absolute inset-0 z-0 blur-xl pointer-events-none"
        animate={{
          opacity: hovered ? 0.55 : 0.2,
        }}
        transition={{ duration: 0.3 }}
        style={{
          backgroundImage:
            "linear-gradient(90deg, #22d3ee, #818cf8, #ec4899)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
          display: "inline",
        }}
      >
        {children}
      </motion.span>

      {/* Shimmer sweep */}
      {hovered && (
        <motion.span
          aria-hidden
          className="absolute inset-0 z-20 pointer-events-none overflow-hidden"
          style={{ display: "inline-block", borderRadius: 4 }}
        >
          <motion.span
            className="absolute inset-y-0 w-16 pointer-events-none"
            style={{
              left: shimmerPos,
              background:
                "linear-gradient(90deg, transparent, rgba(255,255,255,0.35), transparent)",
              mixBlendMode: "overlay",
            }}
          />
        </motion.span>
      )}
    </motion.span>
  );
}
