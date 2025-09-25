import React, { useState, useEffect } from "react";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { ArrowLeft, RotateCcw } from "lucide-react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useGameStore } from "../stores/gameStore";

type Choice = "rock" | "paper" | "scissors" | null;
type Result = "win" | "lose" | "tie" | null;

export const RockPaperScissorsGame: React.FC = () => {
  const [playerChoice, setPlayerChoice] = useState<Choice>(null);
  const [computerChoice, setComputerChoice] = useState<Choice>(null);
  const [result, setResult] = useState<Result>(null);
  const [score, setScore] = useState({ player: 0, computer: 0 });
  const [isPlaying, setIsPlaying] = useState(false);

  const { updatePlayerScore, setGameActive } = useGameStore();

  useEffect(() => {
    setGameActive(true, "rock-paper-scissors");
    return () => setGameActive(false);
  }, [setGameActive]);

  const choices: { [key in NonNullable<Choice>]: string } = {
    rock: "🪨",
    paper: "📄",
    scissors: "✂️",
  };

  const getRandomChoice = (): NonNullable<Choice> => {
    const options: NonNullable<Choice>[] = ["rock", "paper", "scissors"];
    return options[Math.floor(Math.random() * options.length)];
  };

  const determineWinner = (
    player: NonNullable<Choice>,
    computer: NonNullable<Choice>
  ): Result => {
    if (player === computer) return "tie";
    if (
      (player === "rock" && computer === "scissors") ||
      (player === "paper" && computer === "rock") ||
      (player === "scissors" && computer === "paper")
    ) {
      return "win";
    }
    return "lose";
  };

  const playGame = (choice: NonNullable<Choice>) => {
    if (isPlaying) return;

    setIsPlaying(true);
    setPlayerChoice(choice);
    setComputerChoice(null);
    setResult(null);

    setTimeout(() => {
      const compChoice = getRandomChoice();
      setComputerChoice(compChoice);

      const gameResult = determineWinner(choice, compChoice);
      setResult(gameResult);

      if (gameResult === "win") {
        setScore((prev) => ({ ...prev, player: prev.player + 1 }));
        updatePlayerScore("rock-paper-scissors", 100);
      } else if (gameResult === "lose") {
        setScore((prev) => ({ ...prev, computer: prev.computer + 1 }));
      }

      setIsPlaying(false);
    }, 1500);
  };

  const resetGame = () => {
    setPlayerChoice(null);
    setComputerChoice(null);
    setResult(null);
    setScore({ player: 0, computer: 0 });
  };

  const getResultMessage = () => {
    switch (result) {
      case "win":
        return "You Win! 🎉";
      case "lose":
        return "You Lose! 😢";
      case "tie":
        return "It's a Tie! 🤝";
      default:
        return "Make your choice!";
    }
  };

  const getResultColor = () => {
    switch (result) {
      case "win":
        return "text-success";
      case "lose":
        return "text-destructive";
      case "tie":
        return "text-accent";
      default:
        return "text-foreground";
    }
  };

  return (
    <div className="min-h-screen bg-background py-32 px-4">
      <div className="container mx-auto max-w-4xl">
        <div className="flex items-center justify-between mb-8">
          <Link to="/games">
            <Button
              variant="outline"
              className="bg-transparent text-tertiary border-tertiary hover:bg-tertiary hover:text-tertiary-foreground font-label font-normal"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              Back to Games
            </Button>
          </Link>
          <Button
            onClick={resetGame}
            className="bg-accent text-accent-foreground hover:bg-accent/80 hover:text-accent-foreground font-label font-normal"
          >
            <RotateCcw className="w-5 h-5 mr-2" />
            Reset
          </Button>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-sans font-bold text-foreground mb-4">
            <span className="text-gradient-1">Rock Paper Scissors</span>
          </h1>
          <p className="text-xl text-gray-300 font-body">
            Classic game with anime-style effects!
          </p>
        </motion.div>

        {/* Score */}
        <Card className="p-6 bg-card text-card-foreground border-border mb-8">
          <div className="flex justify-between items-center">
            <div className="text-center">
              <h3 className="text-lg font-sans font-semibold text-foreground mb-2">
                You
              </h3>
              <div className="text-3xl font-bold text-primary">
                {score.player}
              </div>
            </div>
            <div className="text-2xl font-sans font-bold text-foreground">
              VS
            </div>
            <div className="text-center">
              <h3 className="text-lg font-sans font-semibold text-foreground mb-2">
                Computer
              </h3>
              <div className="text-3xl font-bold text-secondary">
                {score.computer}
              </div>
            </div>
          </div>
        </Card>

        {/* Game Area */}
        <Card className="p-8 bg-card text-card-foreground border-border mb-8">
          <div className="grid md:grid-cols-3 gap-8 items-center">
            {/* Player Choice */}
            <div className="text-center">
              <h3 className="text-xl font-sans font-semibold text-foreground mb-4">
                Your Choice
              </h3>
              <div className="w-32 h-32 mx-auto bg-primary/20 rounded-full flex items-center justify-center border-2 border-primary">
                <AnimatePresence>
                  {playerChoice && (
                    <motion.div
                      initial={{ scale: 0, rotate: -180 }}
                      animate={{ scale: 1, rotate: 0 }}
                      exit={{ scale: 0, rotate: 180 }}
                      className="text-6xl"
                    >
                      {choices[playerChoice]}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Result */}
            <div className="text-center">
              <motion.h2
                className={`text-2xl font-sans font-bold mb-4 ${getResultColor()}`}
                key={result}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5 }}
              >
                {getResultMessage()}
              </motion.h2>
              {isPlaying && (
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  className="text-4xl"
                >
                  ⚡
                </motion.div>
              )}
            </div>

            {/* Computer Choice */}
            <div className="text-center">
              <h3 className="text-xl font-sans font-semibold text-foreground mb-4">
                Computer Choice
              </h3>
              <div className="w-32 h-32 mx-auto bg-secondary/20 rounded-full flex items-center justify-center border-2 border-secondary">
                <AnimatePresence>
                  {computerChoice && (
                    <motion.div
                      initial={{ scale: 0, rotate: 180 }}
                      animate={{ scale: 1, rotate: 0 }}
                      exit={{ scale: 0, rotate: -180 }}
                      className="text-6xl"
                    >
                      {choices[computerChoice]}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </Card>

        {/* Choice Buttons */}
        <div className="grid grid-cols-3 gap-4">
          {Object.entries(choices).map(([choice, emoji]) => (
            <Button
              key={choice}
              onClick={() => playGame(choice as NonNullable<Choice>)}
              disabled={isPlaying}
              className="bg-tertiary text-tertiary-foreground hover:bg-tertiary/80 hover:text-tertiary-foreground p-8 text-4xl font-label font-normal disabled:opacity-50"
              size="lg"
            >
              <motion.div
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="flex flex-col items-center gap-2"
              >
                <span>{emoji}</span>
                <span className="text-sm capitalize">{choice}</span>
              </motion.div>
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
};
