import React from "react";
import { Card } from "../components/ui/card";
import { Avatar } from "../components/ui/avatar";
import { Progress } from "../components/ui/progress";
import { Button } from "../components/ui/button";
import { Trophy, Star, Target, Zap, Edit } from "lucide-react";
import { motion } from "framer-motion";
import { useGameStore } from "../stores/gameStore";

export const Profile: React.FC = () => {
  const { currentPlayer, gameScores } = useGameStore();

  const achievements = [
    {
      id: "first-win",
      name: "First Victory",
      description: "Win your first game",
      icon: Trophy,
      unlocked: currentPlayer.totalScore > 0,
    },
    {
      id: "score-master",
      name: "Score Master",
      description: "Reach 1000 total points",
      icon: Target,
      unlocked: currentPlayer.totalScore >= 1000,
    },
    {
      id: "level-up",
      name: "Level Up",
      description: "Reach level 5",
      icon: Star,
      unlocked: currentPlayer.level >= 5,
    },
    {
      id: "game-master",
      name: "Game Master",
      description: "Play all 3 games",
      icon: Zap,
      unlocked: gameScores.length >= 3,
    },
  ];

  const gameStats = {
    "rock-paper-scissors": gameScores.filter(
      (s) => s.game === "rock-paper-scissors"
    ).length,
    racing: gameScores.filter((s) => s.game === "racing").length,
    gambling: gameScores.filter((s) => s.game === "gambling").length,
  };

  const getBadgeEmoji = (badge: string) => {
    switch (badge) {
      case "winner":
        return "🏆";
      case "streak":
        return "🔥";
      case "fighter":
        return "⚔️";
      case "master":
        return "🎯";
      default:
        return "⭐";
    }
  };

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
            <span className="text-gradient-1">Player Profile</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto font-body">
            Track your progress and achievements in the Anime Playground
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Profile Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-1"
          >
            <Card className="p-8 bg-card text-card-foreground border-border">
              <div className="text-center">
                <div className="relative mb-6">
                  <Avatar className="w-32 h-32 mx-auto ring-4 ring-primary/50">
                    <img
                      src={currentPlayer.avatar}
                      alt="Player avatar"
                      className="w-full h-full object-cover rounded-full"
                    />
                  </Avatar>
                  <Button
                    size="sm"
                    className="absolute bottom-0 right-1/2 transform translate-x-1/2 translate-y-1/2 bg-primary text-primary-foreground hover:bg-secondary hover:text-secondary-foreground rounded-full p-2 font-label font-normal"
                  >
                    <Edit className="w-4 h-4" />
                  </Button>
                </div>

                <h2 className="text-2xl font-sans font-bold text-foreground mb-2">
                  {currentPlayer.name}
                </h2>

                <div className="flex justify-center gap-2 mb-6">
                  {currentPlayer.badges.map((badge, index) => (
                    <span key={index} className="text-2xl" title={badge}>
                      {getBadgeEmoji(badge)}
                    </span>
                  ))}
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-gray-300 font-body">Level</span>
                    <span className="text-primary font-sans font-bold">
                      {currentPlayer.level}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-300 font-body">XP</span>
                    <span className="text-accent font-sans font-bold">
                      {currentPlayer.xp}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-300 font-body">Total Score</span>
                    <span className="text-tertiary font-sans font-bold">
                      {currentPlayer.totalScore.toLocaleString()}
                    </span>
                  </div>
                </div>

                {/* XP Progress */}
                <div className="mt-6">
                  <div className="flex justify-between text-sm text-gray-400 mb-2">
                    <span>Level {currentPlayer.level}</span>
                    <span>Level {currentPlayer.level + 1}</span>
                  </div>
                  <Progress value={currentPlayer.xp % 100} className="h-3" />
                  <div className="text-xs text-gray-400 mt-1 text-center">
                    {currentPlayer.xp % 100}/100 XP to next level
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Stats and Achievements */}
          <div className="lg:col-span-2 space-y-8">
            {/* Game Stats */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
            >
              <Card className="p-6 bg-card text-card-foreground border-border">
                <h3 className="text-2xl font-sans font-bold text-foreground mb-6">
                  Game Statistics
                </h3>
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="text-4xl mb-2">✂️</div>
                    <div className="text-2xl font-bold text-primary mb-1">
                      {gameStats["rock-paper-scissors"]}
                    </div>
                    <div className="text-sm text-gray-300 font-body">
                      Rock Paper Scissors
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-4xl mb-2">🏎️</div>
                    <div className="text-2xl font-bold text-tertiary mb-1">
                      {gameStats["racing"]}
                    </div>
                    <div className="text-sm text-gray-300 font-body">
                      Racing Games
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-4xl mb-2">🎰</div>
                    <div className="text-2xl font-bold text-accent mb-1">
                      {gameStats["gambling"]}
                    </div>
                    <div className="text-sm text-gray-300 font-body">
                      Gambling Games
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <Card className="p-6 bg-card text-card-foreground border-border">
                <h3 className="text-2xl font-sans font-bold text-foreground mb-6">
                  Achievements
                </h3>
                <div className="grid md:grid-cols-2 gap-4">
                  {achievements.map((achievement) => (
                    <div
                      key={achievement.id}
                      className={`p-4 rounded-lg border transition-all duration-300 ${
                        achievement.unlocked
                          ? "bg-success/10 border-success/30 text-foreground"
                          : "bg-muted/50 border-muted text-gray-500"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <achievement.icon
                          className={`w-8 h-8 ${
                            achievement.unlocked
                              ? "text-success"
                              : "text-gray-500"
                          }`}
                        />
                        <div>
                          <h4 className="font-sans font-semibold">
                            {achievement.name}
                          </h4>
                          <p className="text-sm font-body">
                            {achievement.description}
                          </p>
                        </div>
                        {achievement.unlocked && (
                          <div className="ml-auto text-success">✓</div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </motion.div>

            {/* Recent Activity */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <Card className="p-6 bg-card text-card-foreground border-border">
                <h3 className="text-2xl font-sans font-bold text-foreground mb-6">
                  Recent Activity
                </h3>
                <div className="space-y-3">
                  {gameScores
                    .slice(-5)
                    .reverse()
                    .map((score, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between p-3 bg-muted/30 rounded-lg"
                      >
                        <div className="flex items-center gap-3">
                          <div className="text-2xl">
                            {score.game === "rock-paper-scissors" && "✂️"}
                            {score.game === "racing" && "🏎️"}
                            {score.game === "gambling" && "🎰"}
                          </div>
                          <div>
                            <div className="font-sans font-semibold text-foreground capitalize">
                              {score.game.replace("-", " ")}
                            </div>
                            <div className="text-sm text-gray-300 font-body">
                              {new Date(score.timestamp).toLocaleDateString()}
                            </div>
                          </div>
                        </div>
                        <div className="text-lg font-bold text-primary">
                          +{score.score}
                        </div>
                      </div>
                    ))}
                  {gameScores.length === 0 && (
                    <div className="text-center text-gray-400 py-8 font-body">
                      No games played yet. Start playing to see your activity!
                    </div>
                  )}
                </div>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};
