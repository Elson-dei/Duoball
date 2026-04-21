import { Link } from "wouter";
import { motion } from "framer-motion";
import { Trophy, Flame, Star, Target, Shield, Zap, Crown } from "lucide-react";
import { useGameState } from "@/hooks/use-game-state";
import { Button } from "@/components/ui/button";
import { Difficulty } from "@/data/questions";

const LEVELS: { id: Difficulty; title: string; desc: string; icon: React.ElementType; color: string }[] = [
  { id: "rookie", title: "Rookie", desc: "Basic trivia & recent history.", icon: Shield, color: "text-blue-500" },
  { id: "pro", title: "Pro", desc: "Harder questions for real fans.", icon: Target, color: "text-green-500" },
  { id: "legend", title: "Legend", desc: "Deep history & classic records.", icon: Zap, color: "text-purple-500" },
  { id: "goat", title: "G.O.A.T.", desc: "The ultimate football test.", icon: Crown, color: "text-amber-500" },
];

export function Home() {
  const { stats } = useGameState();

  return (
    <div className="flex flex-col min-h-full">
      {/* Hero Section */}
      <section className="relative py-20 px-4 overflow-hidden border-b border-border/40">
        <div className="absolute inset-0 bg-[url('/src/assets/images/stadium.png')] bg-cover bg-center opacity-10" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/50 to-background" />
        
        <div className="container mx-auto relative z-10 flex flex-col md:flex-row items-center gap-12 max-w-5xl">
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", bounce: 0.5 }}
            className="flex-1 text-center md:text-left"
          >
            <h1 className="text-5xl md:text-7xl font-display font-black text-foreground mb-6 leading-tight">
              Learn the <span className="text-primary">Beautiful Game</span>.
            </h1>
            <p className="text-xl text-muted-foreground mb-8 font-medium max-w-lg mx-auto md:mx-0">
              The fun, fast, and free way to test your football knowledge. From World Cups to Sunday Leagues.
            </p>
            <Link href="/play/rookie">
              <Button size="lg" className="h-16 px-10 text-xl rounded-full font-bold shadow-[0_6px_0_0_#15803d] hover:-translate-y-1 hover:shadow-[0_8px_0_0_#15803d] active:translate-y-1 active:shadow-[0_2px_0_0_#15803d] transition-all bg-primary hover:bg-primary/90 text-primary-foreground">
                Start Playing
              </Button>
            </Link>
          </motion.div>
          
          <motion.div 
            animate={{ y: [0, -15, 0] }} 
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            className="flex-1 flex justify-center"
          >
            <img src="/src/assets/images/mascot.png" alt="DuoBall Mascot" className="w-64 h-64 md:w-96 md:h-96 object-contain drop-shadow-2xl" />
          </motion.div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-16 px-4 container mx-auto max-w-5xl flex flex-col lg:flex-row gap-12">
        {/* Levels Grid */}
        <div className="flex-1 space-y-6">
          <h2 className="text-3xl font-display font-bold">Select Level</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {LEVELS.map((level, i) => {
              const Icon = level.icon;
              return (
                <Link key={level.id} href={`/play/${level.id}`}>
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="cursor-pointer bg-card border-2 border-border/60 rounded-2xl p-6 shadow-sm hover:border-primary hover:shadow-md transition-all h-full"
                  >
                    <div className="flex items-start gap-4">
                      <div className={`p-3 rounded-xl bg-muted ${level.color}`}>
                        <Icon className="w-8 h-8" />
                      </div>
                      <div>
                        <h3 className="font-display font-bold text-xl">{level.title}</h3>
                        <p className="text-muted-foreground font-medium text-sm mt-1">{level.desc}</p>
                        <p className="text-xs font-bold text-primary mt-3 uppercase tracking-wider">
                          Best Score: {stats.bestScores[level.id]}/10
                        </p>
                      </div>
                    </div>
                  </motion.div>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Stats Card */}
        <div className="lg:w-80 space-y-6">
          <h2 className="text-3xl font-display font-bold">Your Stats</h2>
          <div className="bg-card border-2 border-border/60 rounded-2xl p-6 shadow-sm space-y-6">
            <div className="flex items-center gap-4 border-b border-border/40 pb-4">
              <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center text-accent">
                <Star className="w-6 h-6 fill-current" />
              </div>
              <div>
                <p className="text-sm font-bold text-muted-foreground uppercase">Total XP</p>
                <p className="text-2xl font-black">{stats.xp}</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4 border-b border-border/40 pb-4">
              <div className="w-12 h-12 rounded-full bg-destructive/10 flex items-center justify-center text-destructive">
                <Flame className="w-6 h-6 fill-current" />
              </div>
              <div>
                <p className="text-sm font-bold text-muted-foreground uppercase">Longest Streak</p>
                <p className="text-2xl font-black">{stats.longestStreak}</p>
              </div>
            </div>

            <div className="flex items-center gap-4 border-b border-border/40 pb-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <Trophy className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm font-bold text-muted-foreground uppercase">Correct Answers</p>
                <p className="text-2xl font-black">{stats.totalCorrect} <span className="text-sm text-muted-foreground font-medium">/ {stats.totalQuestions}</span></p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
