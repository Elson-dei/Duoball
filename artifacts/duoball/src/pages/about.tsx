import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export function About() {
  return (
    <div className="container mx-auto px-4 py-16 max-w-3xl flex-1 flex flex-col justify-center items-center text-center">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-8"
      >
        <img src="/src/assets/images/mascot.png" alt="Mascot" className="w-48 h-48 mx-auto drop-shadow-xl mb-8" />
        
        <h1 className="text-5xl font-display font-black">About DuoBall</h1>
        
        <div className="prose prose-lg mx-auto text-muted-foreground font-medium">
          <p>
            DuoBall is the playful, energetic cousin of language learning apps, dedicated entirely to the beautiful game. 
            Whether you're a casual fan or a tactical mastermind, DuoBall tests your knowledge across history, records, clubs, and legendary moments.
          </p>
          <p className="text-2xl font-bold text-foreground mt-8">
            Created by Elson Gjergji
          </p>
        </div>

        <div className="pt-12">
          <Link href="/">
            <Button size="lg" className="h-14 px-8 text-lg rounded-full font-bold bg-secondary hover:bg-secondary/90 text-secondary-foreground">
              Back to Home
            </Button>
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
