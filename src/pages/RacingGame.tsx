import React, { useState, useEffect, useCallback } from "react";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { ArrowLeft, RotateCcw, Play, Pause } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useGameStore } from "../stores/gameStore";

interface CarPosition {
  x: number;
  y: number;
}

export const RacingGame: React.FC = () => {
  const [carPosition, setCarPosition] = useState<CarPosition>({
    x: 50,
    y: 300,
  });
  const [obstacles, setObstacles] = useState<CarPosition[]>([]);
  const [gameRunning, setGameRunning] = useState(false);
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [speed, setSpeed] = useState(2);

  const { updatePlayerScore, setGameActive } = useGameStore();

  useEffect(() => {
    setGameActive(true, "racing");
    return () => setGameActive(false);
  }, [setGameActive]);

  const resetGame = useCallback(() => {
    setCarPosition({ x: 50, y: 300 });
    setObstacles([]);
    setScore(0);
    setGameOver(false);
    setSpeed(2);
    setGameRunning(false);
  }, []);

  const startGame = () => {
    if (gameOver) {
      resetGame();
    }
    setGameRunning(true);
  };

  const pauseGame = () => {
    setGameRunning(false);
  };

  // Handle keyboard input
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (!gameRunning || gameOver) return;

      setCarPosition((prev) => {
        let newY = prev.y;
        if (e.key === "ArrowUp" && prev.y > 50) {
          newY = prev.y - 20;
        } else if (e.key === "ArrowDown" && prev.y < 550) {
          newY = prev.y + 20;
        }
        return { ...prev, y: newY };
      });
    };

    window.addEventListener("keydown", handleKeyPress);
    return () => window.removeEventListener("keydown", handleKeyPress);
  }, [gameRunning, gameOver]);

  // Game loop
  useEffect(() => {
    if (!gameRunning || gameOver) return;

    const gameLoop = setInterval(() => {
      // Move obstacles
      setObstacles((prev) => {
        const newObstacles = prev
          .map((obstacle) => ({ ...obstacle, x: obstacle.x - speed }))
          .filter((obstacle) => obstacle.x > -50);

        // Add new obstacles randomly
        if (Math.random() < 0.02) {
          newObstacles.push({
            x: 800,
            y: Math.random() * 500 + 50,
          });
        }

        return newObstacles;
      });

      // Update score
      setScore((prev) => prev + 1);

      // Increase speed gradually
      setSpeed((prev) => prev + 0.001);
    }, 50);

    return () => clearInterval(gameLoop);
  }, [gameRunning, gameOver, speed]);

  // Collision detection
  useEffect(() => {
    if (!gameRunning) return;

    const checkCollision = () => {
      for (const obstacle of obstacles) {
        const distance = Math.sqrt(
          Math.pow(carPosition.x - obstacle.x, 2) +
            Math.pow(carPosition.y - obstacle.y, 2)
        );

        if (distance < 40) {
          setGameOver(true);
          setGameRunning(false);
          updatePlayerScore("racing", score);
          return;
        }
      }
    };

    checkCollision();
  }, [carPosition, obstacles, gameRunning, score, updatePlayerScore]);

  const moveUp = () => {
    if (!gameRunning || gameOver) return;
    setCarPosition((prev) => ({ ...prev, y: Math.max(50, prev.y - 30) }));
  };

  const moveDown = () => {
    if (!gameRunning || gameOver) return;
    setCarPosition((prev) => ({ ...prev, y: Math.min(550, prev.y + 30) }));
  };

  return (
    <div className="min-h-screen bg-background py-32 px-4">
      <div className="container mx-auto max-w-6xl">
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
          <div className="flex gap-4">
            <Button
              onClick={resetGame}
              className="bg-accent text-accent-foreground hover:bg-accent/80 hover:text-accent-foreground font-label font-normal"
            >
              <RotateCcw className="w-5 h-5 mr-2" />
              Reset
            </Button>
            <Button
              onClick={gameRunning ? pauseGame : startGame}
              className="bg-primary text-primary-foreground hover:bg-secondary hover:text-secondary-foreground font-label font-normal"
            >
              {gameRunning ? (
                <Pause className="w-5 h-5 mr-2" />
              ) : (
                <Play className="w-5 h-5 mr-2" />
              )}
              {gameRunning ? "Pause" : "Start"}
            </Button>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl md:text-5xl font-sans font-bold text-foreground mb-4">
            <span className="text-gradient-1">Racing Game</span>
          </h1>
          <p className="text-xl text-gray-300 font-body">
            Dodge obstacles and race to the highest score!
          </p>
        </motion.div>

        {/* Score */}
        <Card className="p-4 bg-card text-card-foreground border-border mb-6">
          <div className="flex justify-between items-center">
            <div className="text-2xl font-sans font-bold text-primary">
              Score: {score}
            </div>
            <div className="text-lg font-body text-gray-300">
              Speed: {speed.toFixed(1)}x
            </div>
          </div>
        </Card>

        {/* Game Canvas */}
        <Card className="p-4 bg-card text-card-foreground border-border mb-6">
          <div
            className="relative w-full h-96 bg-gray-800 rounded-lg overflow-hidden"
            style={{
              background:
                "linear-gradient(90deg, #1a1a2e 0%, #16213e 50%, #1a1a2e 100%)",
            }}
          >
            {/* Road lines */}
            <div className="absolute inset-0">
              {[...Array(8)].map((_, i) => (
                <div
                  key={i}
                  className="absolute w-2 h-8 bg-white opacity-50"
                  style={{
                    left: `${i * 12.5 + 6.25}%`,
                    top: "50%",
                    transform: "translateY(-50%)",
                    animation: gameRunning
                      ? "moveLeft 1s linear infinite"
                      : "none",
                  }}
                />
              ))}
            </div>

            {/* Player Car */}
            <motion.div
              className="absolute w-12 h-8 bg-primary rounded-lg flex items-center justify-center text-white font-bold"
              style={{
                left: carPosition.x,
                top: carPosition.y,
              }}
              animate={gameRunning ? { scale: [1, 1.05, 1] } : {}}
              transition={{ duration: 0.5, repeat: Infinity }}
            >
              🏎️
            </motion.div>

            {/* Obstacles */}
            {obstacles.map((obstacle, index) => (
              <div
                key={index}
                className="absolute w-10 h-6 bg-destructive rounded flex items-center justify-center"
                style={{
                  left: obstacle.x,
                  top: obstacle.y,
                }}
              >
                🚧
              </div>
            ))}

            {/* Game Over Overlay */}
            {gameOver && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="absolute inset-0 bg-black/80 flex items-center justify-center"
              >
                <div className="text-center">
                  <h2 className="text-4xl font-sans font-bold text-destructive mb-4">
                    Game Over!
                  </h2>
                  <p className="text-xl text-foreground mb-6">
                    Final Score: {score}
                  </p>
                  <Button
                    onClick={startGame}
                    className="bg-primary text-primary-foreground hover:bg-secondary hover:text-secondary-foreground font-label font-normal"
                  >
                    Play Again
                  </Button>
                </div>
              </motion.div>
            )}
          </div>
        </Card>

        {/* Controls */}
        <div className="grid grid-cols-2 gap-4 md:hidden">
          <Button
            onTouchStart={moveUp}
            onClick={moveUp}
            className="bg-tertiary text-tertiary-foreground hover:bg-tertiary/80 hover:text-tertiary-foreground p-6 font-label font-normal"
            disabled={!gameRunning || gameOver}
          >
            ⬆️ Up
          </Button>
          <Button
            onTouchStart={moveDown}
            onClick={moveDown}
            className="bg-tertiary text-tertiary-foreground hover:bg-tertiary/80 hover:text-tertiary-foreground p-6 font-label font-normal"
            disabled={!gameRunning || gameOver}
          >
            ⬇️ Down
          </Button>
        </div>

        <div className="text-center mt-6 text-gray-400 font-body">
          <p className="hidden md:block">Use arrow keys to move up and down</p>
          <p className="md:hidden">Tap the buttons to move up and down</p>
        </div>
      </div>

      <style>{`
        @keyframes moveLeft {
          from {
            transform: translateX(0) translateY(-50%);
          }
          to {
            transform: translateX(-100px) translateY(-50%);
          }
        }
      `}</style>
    </div>
  );
};
