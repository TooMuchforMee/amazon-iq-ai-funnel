import { useEffect, useRef } from "react";
import { motion } from "framer-motion";

// Orbit ring config: radius (px), rotation offset, arc opacity, dot count, dot size
const RINGS = [
  { r: 220, tilt: "rotateX(72deg) rotateZ(-15deg)", opacity: 0.18, dots: 4, dotSize: 3 },
  { r: 340, tilt: "rotateX(68deg) rotateZ(10deg)",  opacity: 0.13, dots: 5, dotSize: 2.5 },
  { r: 470, tilt: "rotateX(74deg) rotateZ(-28deg)", opacity: 0.09, dots: 6, dotSize: 2 },
  { r: 620, tilt: "rotateX(70deg) rotateZ(5deg)",   opacity: 0.06, dots: 7, dotSize: 1.5 },
];

function OrbitRing({
  r,
  tilt,
  opacity,
  dots,
  dotSize,
  index,
}: (typeof RINGS)[0] & { index: number }) {
  const duration = 18 + index * 9;
  const diameter = r * 2;

  return (
    <div
      className="absolute pointer-events-none"
      style={{
        width: diameter,
        height: diameter,
        top: "50%",
        left: "50%",
        marginTop: -r,
        marginLeft: -r,
        transform: tilt,
      }}
    >
      {/* Ring arc */}
      <div
        className="absolute inset-0 rounded-full"
        style={{
          border: `1px solid rgba(123, 77, 255, ${opacity})`,
          boxShadow: `0 0 12px rgba(81, 38, 214, ${opacity * 0.6}), inset 0 0 12px rgba(81, 38, 214, ${opacity * 0.3})`,
        }}
      />

      {/* Orbit dots rotating around the ring */}
      <motion.div
        className="absolute inset-0"
        animate={{ rotate: 360 }}
        transition={{ duration, repeat: Infinity, ease: "linear" }}
      >
        {Array.from({ length: dots }).map((_, i) => {
          const angle = (360 / dots) * i;
          const rad = (angle * Math.PI) / 180;
          const cx = r + r * Math.cos(rad) - dotSize / 2;
          const cy = r + r * Math.sin(rad) - dotSize / 2;
          return (
            <motion.div
              key={i}
              className="absolute rounded-full"
              style={{
                width: dotSize,
                height: dotSize,
                left: cx,
                top: cy,
                background: `rgba(123, 77, 255, ${0.6 + 0.4 * Math.sin(i)})`,
                boxShadow: `0 0 ${dotSize * 3}px rgba(123, 77, 255, 0.9)`,
              }}
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{
                duration: 2 + i * 0.4,
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 0.3,
              }}
            />
          );
        })}
      </motion.div>
    </div>
  );
}

function StarField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const stars = Array.from({ length: 120 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: Math.random() * 1.2 + 0.3,
      alpha: Math.random() * 0.5 + 0.2,
      speed: Math.random() * 0.003 + 0.001,
      phase: Math.random() * Math.PI * 2,
    }));

    let frame = 0;
    let animId: number;

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const t = frame * 0.01;
      stars.forEach((s) => {
        const a = s.alpha * (0.6 + 0.4 * Math.sin(t * s.speed * 60 + s.phase));
        ctx.beginPath();
        ctx.arc(s.x * canvas.width, s.y * canvas.height, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(180, 160, 255, ${a})`;
        ctx.fill();
      });
      frame++;
      animId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
    />
  );
}

export default function OrbitalBackground() {
  return (
    <div
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden"
      aria-hidden="true"
    >
      {/* ── 1. Base deep-space gradient ── */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 40%, #1B1F4D 0%, #111633 40%, #080B1A 100%)",
        }}
      />

      {/* ── 2. Top-left spotlight ── */}
      <div
        className="absolute pointer-events-none"
        style={{
          top: "-10%",
          left: "-5%",
          width: "50%",
          height: "50%",
          background:
            "radial-gradient(ellipse at center, rgba(81,38,214,0.18) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
      />

      {/* ── 3. Center hero glow ── */}
      <motion.div
        className="absolute pointer-events-none"
        style={{
          top: "20%",
          left: "50%",
          transform: "translateX(-50%)",
          width: 700,
          height: 500,
          borderRadius: "50%",
          background:
            "radial-gradient(ellipse at center, rgba(81,38,214,0.28) 0%, rgba(27,31,77,0.18) 45%, transparent 70%)",
          filter: "blur(60px)",
        }}
        animate={{ scale: [1, 1.06, 1], opacity: [0.8, 1, 0.8] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* ── 4. Star field canvas ── */}
      <StarField />

      {/* ── 5. Orbital rings (perspective stage) ── */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
        style={{ perspective: 1200 }}
      >
        {RINGS.map((ring, i) => (
          <OrbitRing key={i} {...ring} index={i} />
        ))}
      </div>

      {/* ── 6. Bottom color bleed ── */}
      <div
        className="absolute bottom-0 left-0 right-0 h-1/3 pointer-events-none"
        style={{
          background:
            "linear-gradient(to top, rgba(43,28,106,0.25) 0%, transparent 100%)",
        }}
      />

      {/* ── 7. Edge vignette ── */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 40%, rgba(8,11,26,0.75) 100%)",
        }}
      />
    </div>
  );
}
