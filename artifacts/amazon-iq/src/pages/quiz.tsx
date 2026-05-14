import { useState } from "react";
import { useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { getNextQuestion, QuizState } from "@/lib/questions";
import { useAnalyzeQuiz } from "@workspace/api-client-react";
import { Progress } from "@/components/ui/progress";
import { ArrowLeft, Loader2 } from "lucide-react";

const TOTAL_QUESTIONS = 10;
const LOADING_MESSAGES = [
  "Analyzing your digital habits…",
  "Building your Amazon profile…",
  "Finding your best ecosystem match…",
  "Personalizing your recommendations…",
];

export default function Quiz() {
  const [, setLocation] = useLocation();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<QuizState>({});
  const [history, setHistory] = useState<number[]>([]);
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);

  const analyzeMutation = useAnalyzeQuiz();

  const currentQuestion = getNextQuestion(currentQuestionIndex, answers);

  const handleAnswer = (option: string) => {
    if (!currentQuestion) return;
    
    const newAnswers = { ...answers, [currentQuestion.id]: option };
    setAnswers(newAnswers);

    if (currentQuestionIndex < TOTAL_QUESTIONS - 1) {
      setHistory([...history, currentQuestionIndex]);
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      submitQuiz(newAnswers);
    }
  };

  const handleBack = () => {
    if (history.length > 0) {
      const prevIndex = history[history.length - 1];
      setHistory(history.slice(0, -1));
      setCurrentQuestionIndex(prevIndex);
    }
  };

  const submitQuiz = async (finalAnswers: QuizState) => {
    setIsSubmitting(true);
    
    // Cycle loading messages
    const interval = setInterval(() => {
      setLoadingStep((prev) => (prev + 1) % LOADING_MESSAGES.length);
    }, 1500);

    const formattedAnswers = Object.entries(finalAnswers).map(([id, answer]) => {
      // Find original question text (simplified approach for this demo)
      // Ideally we'd store the full question tree or just pass the answer text
      return { questionId: id, questionText: id, answer };
    });

    analyzeMutation.mutate(
      { data: { answers: formattedAnswers } },
      {
        onSuccess: (result) => {
          clearInterval(interval);
          // pass result state to next page via location state or sessionStorage
          sessionStorage.setItem('quizResult', JSON.stringify(result));
          setLocation("/results");
        },
        onError: (err) => {
          clearInterval(interval);
          console.error(err);
          setIsSubmitting(false);
          // Handle error, maybe show toast
        }
      }
    );
  };

  if (isSubmitting) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center min-h-[100dvh] p-6 text-center">
        <Loader2 className="w-16 h-16 text-primary animate-spin mb-8" />
        <AnimatePresence mode="wait">
          <motion.h2
            key={loadingStep}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="text-2xl font-semibold text-gradient"
          >
            {LOADING_MESSAGES[loadingStep]}
          </motion.h2>
        </AnimatePresence>
      </div>
    );
  }

  if (!currentQuestion) return null;

  const progress = ((currentQuestionIndex) / TOTAL_QUESTIONS) * 100;

  return (
    <div className="flex-1 flex flex-col min-h-[100dvh] p-6 max-w-2xl mx-auto w-full">
      <div className="w-full mb-8 pt-4">
        <div className="flex justify-between items-center mb-4">
          <button
            onClick={handleBack}
            disabled={history.length === 0}
            className="p-2 -ml-2 text-muted-foreground hover:text-foreground disabled:opacity-30 transition-colors"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <span className="text-sm font-medium text-muted-foreground">
            {currentQuestionIndex + 1} of {TOTAL_QUESTIONS}
          </span>
        </div>
        <Progress value={progress} className="h-2 bg-card" />
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentQuestion.id}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
          className="flex-1 flex flex-col justify-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-10 leading-tight">
            {currentQuestion.text}
          </h2>

          <div className="grid gap-4">
            {currentQuestion.options.map((option) => (
              <button
                key={option}
                onClick={() => handleAnswer(option)}
                className="glass-card text-left p-6 rounded-xl hover:bg-white/5 transition-all duration-200 border border-white/5 hover:border-primary/50 text-lg group"
              >
                <span className="group-hover:text-primary transition-colors">
                  {option}
                </span>
              </button>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
