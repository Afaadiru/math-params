"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLenis } from "lenis/react";
import { InlineMath } from "react-katex";
import "katex/dist/katex.min.css";

type Question = {
  text: string;
  answerValue: number;
};

function greatestCommonDivisor(a: number, b: number): number {
  return b === 0 ? Math.abs(a) : greatestCommonDivisor(b, a % b);
}

function generateQuestion(): Question {
  const useFraction = Math.random() > 0.5;

  if (useFraction) {
    const numeratorOne = Math.floor(Math.random() * 20) + 1;
    const denominatorOne = Math.floor(Math.random() * 20) + 1;
    const numeratorTwo = Math.floor(Math.random() * 20) + 1;
    const denominatorTwo = Math.floor(Math.random() * 20) + 1;
    const allowNegative = Math.random() > 0.5;

    const firstNumber = allowNegative && Math.random() > 0.5 ? -numeratorOne : numeratorOne;
    const secondNumber = allowNegative && Math.random() > 0.5 ? -numeratorTwo : numeratorTwo;
    const resultNumerator = firstNumber * secondNumber;
    const resultDenominator = denominatorOne * denominatorTwo;
    const divisor = greatestCommonDivisor(resultNumerator, resultDenominator);
    const simplifiedNumerator = resultNumerator / divisor;
    const simplifiedDenominator = resultDenominator / divisor;

    const answerValue = simplifiedNumerator / simplifiedDenominator;
    return {
      text: `\\frac{${firstNumber}}{${denominatorOne}} \\times \\frac{${secondNumber}}{${denominatorTwo}}`,
      answerValue,
    };
  }

  const numberOne = Math.floor(Math.random() * 20) + 1;
  const numberTwo = Math.floor(Math.random() * 20) + 1;
  const allowNegative = Math.random() > 0.5;
  const firstNumber = allowNegative && Math.random() > 0.5 ? -numberOne : numberOne;
  const secondNumber = allowNegative && Math.random() > 0.5 ? -numberTwo : numberTwo;

  return {
    text: `${firstNumber} \\times ${secondNumber}`,
    answerValue: firstNumber * secondNumber,
  };
}

function parseAnswer(input: string): number | null {
  const cleanAnswer = input.trim();
  if (!cleanAnswer) return null;

  if (cleanAnswer.includes("/")) {
    const parts = cleanAnswer.split("/").map((part) => part.trim());
    if (parts.length !== 2) return null;

    const numerator = Number(parts[0]);
    const denominator = Number(parts[1]);
    if (!Number.isFinite(numerator) || !Number.isFinite(denominator) || denominator === 0) {
      return null;
    }

    return numerator / denominator;
  }

  const value = Number(cleanAnswer);
  return Number.isFinite(value) ? value : null;
}

export function QuizSection() {
  const lenis = useLenis();
  const sectionRef = useRef<HTMLElement>(null);
  const [isInView, setIsInView] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [answer, setAnswer] = useState("");
  const [error, setError] = useState(false);
  const [solved, setSolved] = useState(false);
  const [question, setQuestion] = useState<Question | null>(null);

  useEffect(() => {
    setQuestion(generateQuestion());
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.5 },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isInView || solved || isOpen) return;

    const handleScrollAttempt = (event: Event) => {
      if (!isInView || solved || isOpen) return;

      event.preventDefault();
      setIsOpen(true);
      lenis?.stop();
    };

    window.addEventListener("wheel", handleScrollAttempt, { passive: false });
    window.addEventListener("touchmove", handleScrollAttempt, { passive: false });

    return () => {
      window.removeEventListener("wheel", handleScrollAttempt);
      window.removeEventListener("touchmove", handleScrollAttempt);
    };
  }, [isInView, isOpen, solved, lenis]);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!question) return;

    const userValue = parseAnswer(answer);
    const isCorrect =
      userValue !== null && Math.abs(userValue - question.answerValue) < 0.0001;

    if (isCorrect) {
      setSolved(true);
      setError(false);
      setIsOpen(false);
      lenis?.start();
    } else {
      setError(true);
      setAnswer("");
    }
  };

  return (
    <section ref={sectionRef} className="relative min-h-svh w-full overflow-hidden bg-[#0A0A0B] px-6 py-20 text-white flex flex-col items-center justify-center">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none z-10 text-center"
      >
        <h2 className="font-serif text-[clamp(3rem,10vw,10rem)] leading-[0.95] tracking-[-0.02em]">
          No trespass,
          <br />
          <span className="italic text-white/40">solve this first:</span>
        </h2>
      </motion.div>

      <AnimatePresence>
        {isOpen && !solved && question && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="w-full max-w-md rounded-2xl border border-white/10 bg-[#121212] p-8 shadow-2xl"
            >
              <h3 className="mb-2 font-serif text-3xl">Access Denied.</h3>
              <p className="mb-6 text-sm text-white/50">Prove you passed math.</p>

              <form onSubmit={handleSubmit}>
                <div className="mb-6">
                  <label htmlFor="quiz-answer" className="mb-3 block font-serif text-xl italic text-white/90">
                    What is <InlineMath math={question.text} />?
                  </label>
                  <input
                    id="quiz-answer"
                    type="text"
                    value={answer}
                    onChange={(event) => setAnswer(event.target.value)}
                    className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white transition-colors focus:border-white/30 focus:outline-none"
                    placeholder="Enter answer (e.g. -5 or 1/2)..."
                    autoFocus
                  />
                  {error && <p className="mt-2 text-xs text-red-400">Wrong. Try again.</p>}
                </div>
                <button
                  type="submit"
                  className="w-full rounded-lg bg-white py-3 font-semibold text-black transition-colors hover:bg-gray-200"
                >
                  Submit
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
