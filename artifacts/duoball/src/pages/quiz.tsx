import { useState, useEffect } from "react";
import { useRoute, useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, X, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { questions, Difficulty } from "@/data/questions";
import { useGameState } from "@/hooks/use-game-state";

const QUESTIONS_PER_ROUND = 10;
const INITIAL_LIVES = 5;

function shuffle<T>(array: T[]): T[] {
  return array.sort(() => Math.random() - 0.5);
}

export function Quiz() {
  const [, params] = useRoute("/play/:level");
  const [, setLocation] = useLocation();
  const { updateStreak } = useGameState();
  const level = (params?.level as Difficulty) || "rookie";

  const [roundQuestions, setRoundQuestions] = useState(
    () => shuffle([...questions[level]]).slice(0, QUESTIONS_PER_ROUND)
  );
  
  const [currentIndex, setCurrentIndex] = useState(0);
  const [lives, setLives] = useState(INITIAL_LIVES);
  const [score, setScore] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);

  const currentQ = roundQuestions[currentIndex];
  const isCorrect = selectedOption === currentQ?.correctIndex;

  useEffect(() => {
    // If questions run out or lives hit 0, go to results
    if (currentIndex >= QUESTIONS_PER_ROUND || lives <= 0) {
      const finalScore = score;
      // Navigate to results with score in state
      sessionStorage.setItem("lastScore", finalScore.toString());
      sessionStorage.setItem("lastQuestions", Math.min(currentIndex + 1, QUESTIONS_PER_ROUND).toString());
      setLocation(`/result/${level}`);
    }
  }, [currentIndex, lives, score, level, setLocation]);

  if (!currentQ || lives <= 0 || currentIndex >= QUESTIONS_PER_ROUND) {
    return <div className="flex-1 flex items-center justify-center">Loading...</div>;
  }

  const handleSelect = (idx: number) => {
    if (isAnswered) return;
    setSelectedOption(idx);
  };

  const handleCheck = () => {
    if (selectedOption === null) return;
    
    setIsAnswered(true);
    updateStreak(isCorrect);
    
    if (isCorrect) {
      setScore(s => s + 1);
    } else {
      setLives(l => l - 1);
    }
  };

  const handleContinue = () => {
    setSelectedOption(null);
    setIsAnswered(false);
    setCurrentIndex(i => i + 1);
  };

  return (
    <div className="flex-1 flex flex-col max-w-3xl mx-auto w-full px-4 py-6">
      {/* Top Bar */}
      <div className="flex items-center gap-4 mb-8">
        <Button variant="ghost" size="icon" onClick={() => setLocation("/")} className="text-muted-foreground hover:text-foreground">
          <X className="w-6 h-6" />
        </Button>
        <Progress value={(currentIndex / QUESTIONS_PER_ROUND) * 100} className="flex-1 h-4 rounded-full" />
        <div className="flex items-center gap-2 text-destructive font-bold text-xl">
          <Heart className="w-6 h-6 fill-current" />
          <span>{lives}</span>
        </div>
      </div>

      {/* Question */}
      <div className="flex-1 flex flex-col">
        <h2 className="text-3xl md:text-4xl font-display font-bold mb-8">
          {currentQ.question}
        </h2>

        {/* Options */}
        <div className="grid gap-4 mt-auto mb-12">
          {currentQ.options.map((opt, idx) => {
            const isSelected = selectedOption === idx;
            const isThisCorrect = isAnswered && idx === currentQ.correctIndex;
            const isWrongSelected = isAnswered && isSelected && !isThisCorrect;

            let bgColor = "bg-card";
            let borderColor = "border-border";
            let textColor = "text-foreground";

            if (isAnswered) {
              if (isThisCorrect) {
                bgColor = "bg-primary/10";
                borderColor = "border-primary";
                textColor = "text-primary";
              } else if (isWrongSelected) {
                bgColor = "bg-destructive/10";
                borderColor = "border-destructive";
                textColor = "text-destructive";
              } else {
                bgColor = "bg-card opacity-50";
              }
            } else if (isSelected) {
              bgColor = "bg-blue-50";
              borderColor = "border-blue-400";
              textColor = "text-blue-700";
            }

            return (
              <motion.button
                key={idx}
                whileTap={!isAnswered ? { scale: 0.98 } : {}}
                onClick={() => handleSelect(idx)}
                disabled={isAnswered}
                className={`p-5 rounded-2xl border-2 text-left text-lg font-bold transition-all shadow-sm
                  ${bgColor} ${borderColor} ${textColor}
                  ${!isAnswered && !isSelected ? "hover:bg-muted" : ""}
                `}
              >
                {opt}
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Bottom Action Bar */}
      <AnimatePresence>
        {isAnswered && (
          <motion.div 
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className={`fixed bottom-0 left-0 right-0 p-6 border-t-2 ${
              isCorrect ? 'bg-primary/10 border-primary' : 'bg-destructive/10 border-destructive'
            }`}
          >
            <div className="max-w-3xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className={`flex items-center gap-4 ${isCorrect ? 'text-primary' : 'text-destructive'}`}>
                <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center">
                  {isCorrect ? <Check className="w-8 h-8" /> : <X className="w-8 h-8" />}
                </div>
                <div>
                  <h3 className="text-2xl font-display font-bold">
                    {isCorrect ? "Excellent!" : "Not quite!"}
                  </h3>
                  <p className="text-sm font-bold opacity-80 mt-1">
                    {currentQ.explanation}
                  </p>
                </div>
              </div>
              <Button 
                size="lg" 
                onClick={handleContinue}
                className={`w-full sm:w-auto h-14 px-10 text-xl rounded-xl font-bold text-white shadow-[0_4px_0_0_rgba(0,0,0,0.2)] hover:translate-y-1 hover:shadow-none transition-all ${
                  isCorrect ? 'bg-primary hover:bg-primary/90' : 'bg-destructive hover:bg-destructive/90'
                }`}
              >
                Continue
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {!isAnswered && (
        <div className="fixed bottom-0 left-0 right-0 p-6 bg-background border-t">
          <div className="max-w-3xl mx-auto flex justify-end">
             <Button 
                size="lg" 
                disabled={selectedOption === null}
                onClick={handleCheck}
                className="w-full sm:w-auto h-14 px-10 text-xl rounded-xl font-bold bg-primary hover:bg-primary/90 text-primary-foreground shadow-[0_4px_0_0_#15803d] hover:translate-y-1 hover:shadow-none transition-all disabled:opacity-50 disabled:shadow-none"
              >
                Check
              </Button>
          </div>
        </div>
      )}
    </div>
  );
}
