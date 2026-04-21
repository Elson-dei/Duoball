import { Link, useLocation } from "wouter";
import { Flame, Star } from "lucide-react";
import { useGameState } from "@/hooks/use-game-state";
import { ChatBot } from "@/components/chat-bot";

export function Layout({ children }: { children: React.ReactNode }) {
  const { stats } = useGameState();
  const [location] = useLocation();

  return (
    <div className="min-h-[100dvh] flex flex-col font-sans relative">
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/40">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center text-secondary-foreground font-bold group-hover:scale-110 transition-transform p-1">
              <img src="/src/assets/images/mascot.png" alt="Logo" className="w-full h-full object-contain" />
            </div>
            <span className="font-display font-bold text-2xl tracking-tight text-primary">DuoBall</span>
          </Link>
          
          <div className="flex items-center gap-4 sm:gap-6">
            {location !== "/" && (
              <div className="flex items-center gap-4 hidden sm:flex font-bold">
                <div className="flex items-center gap-1.5 text-accent">
                  <Star className="w-5 h-5 fill-current" />
                  <span>{stats.xp}</span>
                </div>
                <div className="flex items-center gap-1.5 text-destructive">
                  <Flame className="w-5 h-5 fill-current" />
                  <span>{stats.currentStreak}</span>
                </div>
              </div>
            )}
            <nav className="flex items-center gap-4 font-bold text-muted-foreground">
              <Link href="/about" className="hover:text-primary transition-colors">About</Link>
            </nav>
          </div>
        </div>
      </header>

      <main className="flex-1 flex flex-col">
        {children}
      </main>

      <footer className="py-8 text-center text-muted-foreground border-t border-border/40 mt-auto">
        <p className="font-display font-medium">DuoBall © 2026 — Created by Elson Gjergji</p>
      </footer>

      <ChatBot />
    </div>
  );
}
