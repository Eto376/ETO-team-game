import React from "react";
import { Link } from "react-router-dom";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Scissors, Car, Dice6, Gamepad2 } from "lucide-react";
import { motion } from "framer-motion";

export const GamesHub: React.FC = () => {
  const games = [
    {
      id: "rock-paper-scissors",
      title: "Rock Paper Scissors",
      description: "Classic game with anime-style animations and effects",
      icon: Scissors,
      path: "/games/rock-paper-scissors",
      color: "bg-primary",
    },
    {
      id: "racing",
      title: "Racing Car Game",
      description: "High-speed side-scrolling racing adventure",
      icon: Car,
      path: "/games/racing",
      color: "bg-tertiary",
    },
    {
      id: "gambling",
      title: "Gambling Game",
      description: "Slot machine with spinning animations and rewards",
      icon: Dice6,
      path: "/games/gambling",
      color: "bg-accent",
    },
  ];

  return (
    <div className="min-h-screen bg-background py-32 px-4">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-6xl font-sans font-bold text-foreground mb-6">
            <span className="text-gradient-1">Game</span> Hub
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto font-body">
            Choose your adventure! Each game offers unique challenges and
            rewards to test your skills.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {games.map((game, index) => (
            <motion.div
              key={game.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
            >
              <Card className="p-8 bg-card text-card-foreground border-border hover:glow-border transition-all duration-300 group cursor-pointer h-full">
                <Link to={game.path} className="block h-full">
                  <div className="text-center h-full flex flex-col">
                    <div
                      className={`w-20 h-20 ${game.color} rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300`}
                    >
                      <game.icon className="w-10 h-10 text-white" />
                    </div>
                    <h3 className="text-2xl font-sans font-semibold text-foreground mb-4 group-hover:text-primary transition-colors">
                      {game.title}
                    </h3>
                    <p className="text-gray-300 font-body mb-6 flex-grow">
                      {game.description}
                    </p>
                    <Button
                      className="bg-primary text-primary-foreground hover:bg-secondary hover:text-secondary-foreground w-full font-label font-normal"
                      size="lg"
                    >
                      <Gamepad2 className="w-5 h-5 mr-2" />
                      Play Now
                    </Button>
                  </div>
                </Link>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-center mt-16"
        >
          <p className="text-lg text-gray-400 font-body mb-6">
            More games coming soon! Stay tuned for exciting updates.
          </p>
          <Link to="/leaderboard">
            <Button
              variant="outline"
              size="lg"
              className="bg-transparent text-tertiary border-tertiary hover:bg-tertiary hover:text-tertiary-foreground font-label font-normal"
            >
              View Leaderboard
            </Button>
          </Link>
        </motion.div>
      </div>
    </div>
  );
};
