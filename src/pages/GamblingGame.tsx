import React, { useState, useEffect } from "react";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { ArrowLeft, RotateCcw, Coins } from "lucide-react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useGameStore } from "../stores/gameStore";

type SlotSymbol = "🍒" | "🍋" | "🍊" | "🍇" | "⭐" | "💎" | "7️⃣";

interface SlotResult {
  symbols: [SlotSymbol, SlotSymbol, SlotSymbol];
  payout: number;
}

export const GamblingGame: React.FC = () => {
  const [credits, setCredits] = useState(1000);
  const [bet, setBet] = useState(10);
  const [spinning, setSpinning] = useState(false);
  const [currentSymbols, setCurrentSymbols] = useState<
    [SlotSymbol, SlotSymbol, SlotSymbol]
  >(["🍒", "🍒", "🍒"]);
  const [lastWin, setLastWin] = useState(0);
  const [totalWinnings, setTotalWinnings] = useState(0);

  const { updatePlayerScore, setGameActive } = useGameStore();

  useEffect(() => {
    setGameActive(true, "gambling");
    return () => setGameActive(false);
  }, [setGameActive]);

  const symbols: SlotSymbol[] = ["🍒", "🍋", "🍊", "🍇", "⭐", "💎", "7️⃣"];

  const payoutTable: { [key: string]: number } = {
    "🍒🍒🍒": 50,
    "🍋🍋🍋": 75,
    "🍊🍊🍊": 100,
    "🍇🍇🍇": 150,
    "⭐⭐⭐": 300,
    "💎💎💎": 500,
    "7️⃣7️⃣7️⃣": 1000,

    "🍒🍒": 5,
    "🍋🍋": 8,
    "🍊🍊": 10,
    "🍇🍇": 15,
    "⭐⭐": 25,
    "💎💎": 50,
    "7️⃣7️⃣": 100,
  };

  const getRandomSymbol = (): SlotSymbol => {
    return symbols[Math.floor(Math.random() * symbols.length)];
  };

  const calculatePayout = (
    result: [SlotSymbol, SlotSymbol, SlotSymbol]
  ): number => {
    const [a, b, c] = result;

    // Check for three of a kind
    if (a === b && b === c) {
      return payoutTable[`${a}${b}${c}`] || 0;
    }

    // Check for two of a kind
    if (a === b) return payoutTable[`${a}${b}`] || 0;
    if (b === c) return payoutTable[`${b}${c}`] || 0;
    if (a === c) return payoutTable[`${a}${c}`] || 0;

    return 0;
  };

  const spin = async () => {
    if (spinning || credits < bet) return;

    setSpinning(true);
    setCredits((prev) => prev - bet);
    setLastWin(0);

    const spinDuration = 2000;
    const spinInterval = 100;
    const spinSteps = spinDuration / spinInterval;

    for (let i = 0; i < spinSteps; i++) {
      await new Promise((resolve) => setTimeout(resolve, spinInterval));
      setCurrentSymbols([
        getRandomSymbol(),
        getRandomSymbol(),
        getRandomSymbol(),
      ]);
    }

    const finalResult: [SlotSymbol, SlotSymbol, SlotSymbol] = [
      getRandomSymbol(),
      getRandomSymbol(),
      getRandomSymbol(),
    ];

    setCurrentSymbols(finalResult);

    const payout = calculatePayout(finalResult);
    const winAmount = payout * bet;

    if (winAmount > 0) {
      setCredits((prev) => prev + winAmount);
      setLastWin(winAmount);
      setTotalWinnings((prev) => prev + winAmount);
      updatePlayerScore("gambling", winAmount);
    }

    setSpinning(false);
  };

  const resetGame = () => {
    setCredits(1000);
    setBet(10);
    setCurrentSymbols(["🍒", "🍒", "🍒"]);
    setLastWin(0);
    setTotalWinnings(0);
  };

  const adjustBet = (amount: number) => {
    setBet((prev) => Math.max(1, Math.min(credits, prev + amount)));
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
            <span className="text-gradient-1">Slot Machine</span>
          </h1>
          <p className="text-xl text-gray-300 font-body">Wow big win !</p>
        </motion.div>

        {/* Stats */}
        <div className="grid md:grid-cols-3 gap-4 mb-8">
          <Card className="p-4 bg-card text-card-foreground border-border">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">{credits}</div>
              <div className="text-sm text-gray-300 font-body">Credits</div>
            </div>
          </Card>
          <Card className="p-4 bg-card text-card-foreground border-border">
            <div className="text-center">
              <div className="text-2xl font-bold text-accent">{lastWin}</div>
              <div className="text-sm text-gray-300 font-body">Last Win</div>
            </div>
          </Card>
          <Card className="p-4 bg-card text-card-foreground border-border">
            <div className="text-center">
              <div className="text-2xl font-bold text-success">
                {totalWinnings}
              </div>
              <div className="text-sm text-gray-300 font-body">
                Total Winnings
              </div>
            </div>
          </Card>
        </div>

        {/* Slot Machine */}
        <Card className="p-8 bg-card text-card-foreground border-border mb-8">
          <div className="text-center">
            <div className="bg-gradient-1 p-8 rounded-2xl mb-6">
              <div className="flex justify-center items-center gap-4 mb-4">
                {currentSymbols.map((symbol, index) => (
                  <motion.div
                    key={index}
                    className="w-24 h-24 bg-white rounded-lg flex items-center justify-center text-4xl"
                    animate={
                      spinning
                        ? {
                            rotateY: [0, 360],
                            scale: [1, 1.1, 1],
                          }
                        : {}
                    }
                    transition={{
                      duration: 0.1,
                      repeat: spinning ? Infinity : 0,
                      delay: index * 0.1,
                    }}
                  >
                    {symbol}
                  </motion.div>
                ))}
              </div>

              <AnimatePresence>
                {lastWin > 0 && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.5 }}
                    className="text-2xl font-bold text-white mb-4"
                  >
                    🎉 You won {lastWin} credits! 🎉
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Bet Controls */}
            <div className="flex items-center justify-center gap-4 mb-6">
              <Button
                onClick={() => adjustBet(-5)}
                disabled={bet <= 5}
                className="bg-secondary text-secondary-foreground hover:bg-secondary/80 hover:text-secondary-foreground font-label font-normal"
              >
                -5
              </Button>
              <Button
                onClick={() => adjustBet(-1)}
                disabled={bet <= 1}
                className="bg-secondary text-secondary-foreground hover:bg-secondary/80 hover:text-secondary-foreground font-label font-normal"
              >
                -1
              </Button>
              <div className="px-6 py-2 bg-muted rounded-lg">
                <span className="text-lg font-sans font-semibold text-foreground">
                  Bet: {bet}
                </span>
              </div>
              <Button
                onClick={() => adjustBet(1)}
                disabled={bet >= credits}
                className="bg-secondary text-secondary-foreground hover:bg-secondary/80 hover:text-secondary-foreground font-label font-normal"
              >
                +1
              </Button>
              <Button
                onClick={() => adjustBet(5)}
                disabled={bet + 5 > credits}
                className="bg-secondary text-secondary-foreground hover:bg-secondary/80 hover:text-secondary-foreground font-label font-normal"
              >
                +5
              </Button>
            </div>

            <Button
              onClick={spin}
              disabled={spinning || credits < bet}
              className="bg-primary text-primary-foreground hover:bg-secondary hover:text-secondary-foreground text-xl px-12 py-4 font-label font-normal disabled:opacity-50"
              size="lg"
            >
              <motion.div
                animate={spinning ? { rotate: 360 } : {}}
                transition={{
                  duration: 1,
                  repeat: spinning ? Infinity : 0,
                  ease: "linear",
                }}
              >
                <Coins className="w-6 h-6 mr-2" />
              </motion.div>
              {spinning ? "Spinning..." : "SPIN"}
            </Button>
          </div>
        </Card>

        <Card className="p-6 bg-card text-card-foreground border-border">
          <h3 className="text-xl font-sans font-semibold text-foreground mb-4 text-center">
            Payout Table
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div className="text-center">
              <div className="text-2xl mb-1">🍒🍒🍒</div>
              <div className="text-gray-300 font-body">50x</div>
            </div>
            <div className="text-center">
              <div className="text-2xl mb-1">🍋🍋🍋</div>
              <div className="text-gray-300 font-body">75x</div>
            </div>
            <div className="text-center">
              <div className="text-2xl mb-1">🍊🍊🍊</div>
              <div className="text-gray-300 font-body">100x</div>
            </div>
            <div className="text-center">
              <div className="text-2xl mb-1">🍇🍇🍇</div>
              <div className="text-gray-300 font-body">150x</div>
            </div>
            <div className="text-center">
              <div className="text-2xl mb-1">⭐⭐⭐</div>
              <div className="text-gray-300 font-body">300x</div>
            </div>
            <div className="text-center">
              <div className="text-2xl mb-1">💎💎💎</div>
              <div className="text-gray-300 font-body">500x</div>
            </div>
            <div className="text-center">
              <div className="text-2xl mb-1">7️⃣7️⃣7️⃣</div>
              <div className="text-success font-body">1000x</div>
            </div>
            <div className="text-center">
              <div className="text-lg mb-1">Any 2</div>
              <div className="text-gray-300 font-body">5-100x</div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};
