import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import GradientText from "@/components/GradientText";

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 },
  },
};

const lineVariants = {
  hidden: { opacity: 0, y: 36, filter: "blur(8px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.75, ease: "easeOut" as const },
  },
};

export default function HeroHeading() {
  const ref = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, { damping: 50, stiffness: 60 });
  const springY = useSpring(mouseY, { damping: 50, stiffness: 60 });

  const rotateX = useTransform(springY, [-0.5, 0.5], ["3deg", "-3deg"]);
  const rotateY = useTransform(springX, [-0.5, 0.5], ["-3deg", "3deg"]);
  const translateX = useTransform(springX, [-0.5, 0.5], ["-6px", "6px"]);
  const translateY = useTransform(springY, [-0.5, 0.5], ["-4px", "4px"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const cx = (e.clientX - rect.left) / rect.width - 0.5;
    const cy = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(cx);
    mouseY.set(cy);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: 1000 }}
      className="w-full"
    >
      <motion.div
        style={{
          rotateX,
          rotateY,
          x: translateX,
          y: translateY,
          transformStyle: "preserve-3d",
        }}
      >
        <motion.h1
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-5xl md:text-7xl font-extrabold tracking-tight leading-[1.06] text-center"
        >
          {/* Line 1: "Discover Which" — plain, lighter weight for contrast */}
          <motion.span
            variants={lineVariants}
            className="block text-white/80 font-light text-4xl md:text-5xl tracking-wide mb-1"
          >
            Discover Which
          </motion.span>

          {/* Line 2: "Amazon Services" — the hero line, gradient + bold */}
          <motion.span
            variants={lineVariants}
            className="block leading-none mb-2"
          >
            <GradientText delay={0.1} className="text-5xl md:text-7xl font-black">
              Amazon
            </GradientText>
            {" "}
            <GradientText delay={0.18} italic className="text-5xl md:text-7xl font-black">
              Services
            </GradientText>
          </motion.span>

          {/* Line 3: "Fit You" plain + "Best" gradient highlight */}
          <motion.span
            variants={lineVariants}
            className="block leading-tight"
          >
            <span className="text-white/60 font-semibold text-4xl md:text-6xl">
              Fit You{" "}
            </span>
            <GradientText delay={0.26} className="text-4xl md:text-6xl font-black">
              Best
            </GradientText>
          </motion.span>
        </motion.h1>
      </motion.div>
    </motion.div>
  );
}
