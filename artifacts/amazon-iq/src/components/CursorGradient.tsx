import { useEffect, useRef } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";

function useIsMobile() {
  const ref = useRef(
    typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches
  );
  return ref.current;
}

export default function CursorGradient() {
  const isMobile = useIsMobile();

  const rawX = useMotionValue(
    typeof window !== "undefined" ? window.innerWidth / 2 : 0
  );
  const rawY = useMotionValue(
    typeof window !== "undefined" ? window.innerHeight / 2 : 0
  );

  const springConfig = { damping: 40, stiffness: 80, mass: 1.2 };
  const x = useSpring(rawX, springConfig);
  const y = useSpring(rawY, springConfig);

  const translateX = useTransform(x, (v) => `${v}px`);
  const translateY = useTransform(y, (v) => `${v}px`);

  useEffect(() => {
    if (isMobile) return;
    const onMove = (e: MouseEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [isMobile, rawX, rawY]);

  return (
    <div
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden"
      aria-hidden="true"
    >
      {/* ── Cursor-tracking primary orb ── */}
      {!isMobile && (
        <motion.div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            x: useTransform(x, (v) => v - 400),
            y: useTransform(y, (v) => v - 400),
            width: 800,
            height: 800,
            borderRadius: "50%",
            background:
              "radial-gradient(circle at center, rgba(139,92,246,0.35) 0%, rgba(59,130,246,0.2) 35%, rgba(6,182,212,0.1) 60%, transparent 70%)",
            filter: "blur(60px)",
            mixBlendMode: "screen" as const,
          }}
        />
      )}

      {/* ── Mobile idle float animation ── */}
      {isMobile && (
        <motion.div
          animate={{
            x: ["10vw", "60vw", "30vw", "70vw", "10vw"],
            y: ["20vh", "40vh", "70vh", "30vh", "20vh"],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          style={{
            position: "absolute",
            width: 600,
            height: 600,
            borderRadius: "50%",
            background:
              "radial-gradient(circle at center, rgba(139,92,246,0.3) 0%, rgba(59,130,246,0.18) 40%, transparent 70%)",
            filter: "blur(80px)",
            mixBlendMode: "screen" as const,
          }}
        />
      )}

      {/* ── Secondary trailing orb (slower spring for depth) ── */}
      {!isMobile && (
        <SecondaryOrb x={x} y={y} />
      )}

      {/* ── Static ambient orbs ── */}
      <motion.div
        animate={{ scale: [1, 1.15, 1], opacity: [0.4, 0.65, 0.4] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        style={{
          position: "absolute",
          top: "10%",
          right: "5%",
          width: 500,
          height: 500,
          borderRadius: "50%",
          background:
            "radial-gradient(circle at center, rgba(236,72,153,0.22) 0%, rgba(139,92,246,0.15) 50%, transparent 70%)",
          filter: "blur(90px)",
          mixBlendMode: "screen" as const,
        }}
      />

      <motion.div
        animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        style={{
          position: "absolute",
          bottom: "5%",
          left: "10%",
          width: 450,
          height: 450,
          borderRadius: "50%",
          background:
            "radial-gradient(circle at center, rgba(6,182,212,0.2) 0%, rgba(59,130,246,0.12) 50%, transparent 70%)",
          filter: "blur(80px)",
          mixBlendMode: "screen" as const,
        }}
      />

      <motion.div
        animate={{ scale: [1, 1.08, 1], opacity: [0.25, 0.4, 0.25] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 4 }}
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: 700,
          height: 700,
          borderRadius: "50%",
          background:
            "radial-gradient(circle at center, rgba(99,102,241,0.12) 0%, transparent 65%)",
          filter: "blur(100px)",
          mixBlendMode: "screen" as const,
        }}
      />

      {/* ── Animated dot-grid ── */}
      <motion.div
        animate={{ opacity: [0.025, 0.055, 0.025] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "radial-gradient(circle, rgba(255,255,255,0.7) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* ── Vignette edges ── */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse at center, transparent 50%, rgba(5,7,20,0.7) 100%)",
        }}
      />
    </div>
  );
}

function SecondaryOrb({
  x,
  y,
}: {
  x: ReturnType<typeof useSpring>;
  y: ReturnType<typeof useSpring>;
}) {
  const slowX = useSpring(x, { damping: 60, stiffness: 40, mass: 2 });
  const slowY = useSpring(y, { damping: 60, stiffness: 40, mass: 2 });

  return (
    <motion.div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        x: useTransform(slowX, (v) => v - 300),
        y: useTransform(slowY, (v) => v - 300),
        width: 600,
        height: 600,
        borderRadius: "50%",
        background:
          "radial-gradient(circle at center, rgba(236,72,153,0.2) 0%, rgba(99,102,241,0.15) 40%, transparent 68%)",
        filter: "blur(70px)",
        mixBlendMode: "screen" as const,
      }}
    />
  );
}
