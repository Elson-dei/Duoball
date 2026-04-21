import { useEffect, useState } from "react";
import { useRoute, Link } from "wouter";
import { motion } from "framer-motion";
import { Trophy, Star, Target } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Difficulty } from "@/data/questions";
import { useGameState } from "@/hooks/use-game-state";

export function Result() {
  const [, params] = useRoute("/result/:level");
  const level = (params?.level as Difficulty) || "rookie";
  const { recordQuizResult } = useGameState();

  const [score, setScore] = useState(0);
  const [total, setTotal] = useState(10);
  const [recorded, setRecorded] = useState(false);

  useEffect(() => {
    const s = parseInt(sessionStorage.getItem("lastScore") || "0", 10);
    const t = parseInt(sessionStorage.getItem("lastQuestions") || "10", 10);
    setScore(s);
    setTotal(t);

    if (!recorded && t > 0) {
      recordQuizResult(level, s, t, s);
      setRecorded(true);
    }
  }, [level, recordQuizResult, recorded]);

  const accuracy = total > 0 ? Math.round((score / total) * 100) : 0;
  const passed = accuracy >= 70;

  return (
    <div className="flex-1 flex flex-col items-center justify-center p-4 max-w-xl mx-auto w-full">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", bounce: 0.5 }}
        className="text-center w-full"
      >
        <div className="relative w-48 h-48 mx-auto mb-8">
          <img 
            src="/src/assets/images/mascot.png" 
            alt="Mascot" 
            className="w-full h-full object-contain drop-shadow-2xl"
          />
          {passed && (
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="absolute -top-4 -right-4 bg-accent text-accent-foreground p-3 rounded-full shadow-lg"
            >
              <Trophy className="w-8 h-8" />
            </motion.div>
          )}
        </div>

        <h1 className={`text-5xl font-display font-black mb-2 ${passed ? 'text-primary' : 'text-foreground'}`}>
          {passed ? "Lesson Complete!" : "Good Effort!"}
        </h1>
        <p className="text-xl text-muted-foreground font-medium mb-12">
          {passed ? "You're a true fan of the game." : "Keep practicing, you'll get there!"}
        </p>

        <div className="grid grid-cols-2 gap-4 mb-12">
          <div className="bg-card border-2 border-border/60 rounded-2xl p-6 shadow-sm">
            <Target className="w-8 h-8 mx-auto mb-2 text-blue-500" />
            <p className="text-sm font-bold text-muted-foreground uppercase mb-1">Total Score</p>
            <p className="text-3xl font-black">{score}/{total}</p>
          </div>
          <div className="bg-card border-2 border-border/60 rounded-2xl p-6 shadow-sm">
            <Star className="w-8 h-8 mx-auto mb-2 text-accent" />
            <p className="text-sm font-bold text-muted-foreground uppercase mb-1">XP Earned</p>
            <p className="text-3xl font-black text-accent">+{score * 10}</p>
          </div>
        </div>

        <div className="space-y-4 flex flex-col">
          <Link href={`/play/${level}`}>
            <Button size="lg" className="w-full h-16 text-xl rounded-2xl font-bold bg-primary hover:bg-primary/90 text-primary-foreground shadow-[0_6px_0_0_#15803d] hover:translate-y-1 hover:shadow-[0_2px_0_0_#15803d] transition-all">
              Play Again
            </Button>
          </Link>
          <Link href="/">
            <Button size="lg" variant="outline" className="w-full h-16 text-xl rounded-2xl font-bold border-2 shadow-sm">
              Back to Home
            </Button>
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
