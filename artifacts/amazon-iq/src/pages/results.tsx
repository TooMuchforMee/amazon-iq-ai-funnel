import { useEffect, useState, useCallback } from "react";
import { Link, useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { QuizResult } from "@workspace/api-client-react";
import { ShoppingBag, Cloud, Headphones, BookOpen, Home, Music, Zap, Package, Play, Share2, Check, Copy } from "lucide-react";

const iconMap: Record<string, React.ElementType> = {
  prime: Play,
  aws: Cloud,
  audible: Headphones,
  kindle: BookOpen,
  alexa: Home,
  music: Music,
  fresh: ShoppingBag,
  business: Package,
};

function getServiceIcon(icon: string): React.ElementType {
  return iconMap[icon] ?? Zap;
}

export default function Results() {
  const [, setLocation] = useLocation();
  const [result, setResult] = useState<QuizResult | null>(null);
  const [shareState, setShareState] = useState<"idle" | "copied">("idle");

  const handleShare = useCallback(async () => {
    if (!result) return;
    const text = `I just discovered I'm a "${result.personalityType}" with an Amazon IQ Score of ${result.amazonIQScore}! Find out your Amazon personality at Amazon IQ.`;
    if (navigator.share) {
      try {
        await navigator.share({ title: "My Amazon IQ Result", text });
      } catch {
        // user cancelled — do nothing
      }
    } else {
      await navigator.clipboard.writeText(text);
      setShareState("copied");
      setTimeout(() => setShareState("idle"), 2500);
    }
  }, [result]);

  useEffect(() => {
    const stored = sessionStorage.getItem("quizResult");
    if (stored) {
      setResult(JSON.parse(stored));
    } else {
      setLocation("/");
    }
  }, [setLocation]);

  if (!result) return null;

  return (
    <div className="flex-1 flex flex-col p-6 max-w-4xl mx-auto w-full pt-12 pb-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <div className="inline-flex items-center justify-center p-3 rounded-2xl bg-card border border-white/10 mb-6 electric-glow">
          <span className="text-sm font-bold tracking-widest text-primary uppercase">IQ Score {result.amazonIQScore}</span>
        </div>
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 text-gradient">
          {result.personalityType}
        </h1>
        <p className="text-xl text-muted-foreground leading-relaxed">
          {result.summary}
        </p>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-6 mb-12">
        {result.recommendations.map((rec, idx) => {
          const Icon = getServiceIcon(rec.icon);
          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.2 }}
              className="glass-card rounded-2xl p-6 relative overflow-hidden group hover:border-primary/50 transition-colors"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-secondary opacity-50" />
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-xl bg-background/50 flex items-center justify-center text-primary">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-lg">{rec.serviceName}</h3>
              </div>
              <div className="mb-4">
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-muted-foreground">Match</span>
                  <span className="font-bold text-primary">{rec.matchPercentage}%</span>
                </div>
                <div className="w-full bg-background rounded-full h-2">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${rec.matchPercentage}%` }}
                    transition={{ duration: 1, delay: 0.5 + idx * 0.2 }}
                    className="bg-primary h-2 rounded-full electric-glow"
                  />
                </div>
              </div>
              <p className="text-sm text-muted-foreground mb-4">
                {rec.whyItMatches}
              </p>
              <p className="text-sm border-t border-white/10 pt-4">
                {rec.personalizedExplanation}
              </p>
            </motion.div>
          );
        })}
      </div>

      {/* Insights */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="glass-card rounded-2xl p-8 mb-12"
      >
        <h3 className="text-2xl font-bold mb-6">Behavioral Insights</h3>
        <div className="grid md:grid-cols-2 gap-8">
          {result.shoppingBehavior && (
            <div>
              <h4 className="text-sm text-primary font-semibold uppercase tracking-wider mb-2">Shopping</h4>
              <p className="text-muted-foreground">{result.shoppingBehavior}</p>
            </div>
          )}
          {result.entertainmentInterests && (
            <div>
              <h4 className="text-sm text-primary font-semibold uppercase tracking-wider mb-2">Entertainment</h4>
              <p className="text-muted-foreground">{result.entertainmentInterests}</p>
            </div>
          )}
          {result.productivityLevel && (
            <div>
              <h4 className="text-sm text-primary font-semibold uppercase tracking-wider mb-2">Productivity</h4>
              <p className="text-muted-foreground">{result.productivityLevel}</p>
            </div>
          )}
          {result.technologyAdoption && (
            <div>
              <h4 className="text-sm text-primary font-semibold uppercase tracking-wider mb-2">Tech Adoption</h4>
              <p className="text-muted-foreground">{result.technologyAdoption}</p>
            </div>
          )}
        </div>
      </motion.div>

      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Link href="/">
          <button className="px-8 py-4 rounded-full bg-card border border-white/10 hover:bg-white/5 transition-colors font-semibold w-full sm:w-auto">
            Retake Quiz
          </button>
        </Link>
        <motion.button
          onClick={handleShare}
          whileTap={{ scale: 0.96 }}
          className="relative px-8 py-4 rounded-full bg-primary text-primary-foreground hover:bg-primary/90 transition-colors font-semibold electric-glow w-full sm:w-auto overflow-hidden"
          data-testid="button-share"
        >
          <AnimatePresence mode="wait" initial={false}>
            {shareState === "copied" ? (
              <motion.span
                key="copied"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="flex items-center justify-center gap-2"
              >
                <Check className="w-4 h-4" />
                Copied to clipboard!
              </motion.span>
            ) : (
              <motion.span
                key="share"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="flex items-center justify-center gap-2"
              >
                {"share" in navigator ? <Share2 className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                Share Results
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>
      </div>
    </div>
  );
}
