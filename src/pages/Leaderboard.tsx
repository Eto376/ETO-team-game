import React from "react";
import { Card } from "../components/ui/card";
import { Avatar } from "../components/ui/avatar";
import { Progress } from "../components/ui/progress";
import { Trophy, Medal, Award, Star } from "lucide-react";
import { motion } from "framer-motion";
import { useGameStore } from "../stores/gameStore";

export const Leaderboard: React.FC = () => {
  const { leaderboard } = useGameStore();

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Trophy className="w-6 h-6 text-accent" />;
      case 2:
        return <Medal className="w-6 h-6 text-gray-400" />;
      case 3:
        return <Award className="w-6 h-6 text-orange-500" />;
      default:
        return <Star className="w-6 h-6 text-gray-500" />;
    }
  };

  const getRankColor = (rank: number) => {
    switch (rank) {
      case 1:
        return "text-accent";
      case 2:
        return "text-gray-400";
      case 3:
        return "text-orange-500";
      default:
        return "text-gray-500";
    }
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
      <div className="container mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-6xl font-sans font-bold text-foreground mb-6">
            <span className="text-gradient-1">Leaderboard</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto font-body">
            See how you stack up against other players in the Anime Playground!
          </p>
        </motion.div>

        <div className="space-y-4">
          {leaderboard.map((player, index) => (
            <motion.div
              key={player.id}
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
            >
              <Card
                className={`p-6 bg-card text-card-foreground border-border hover:glow-border transition-all duration-300 ${
                  index === 0 ? "ring-2 ring-accent/50" : ""
                }`}
              >
                <div className="flex items-center gap-6">
                  {/* Rank */}
                  <div className="flex items-center justify-center w-16 h-16 rounded-full bg-muted">
                    <div className="text-center">
                      {getRankIcon(index + 1)}
                      <div
                        className={`text-sm font-sans font-bold ${getRankColor(
                          index + 1
                        )}`}
                      >
                        #{index + 1}
                      </div>
                    </div>
                  </div>

                  {/* Avatar */}
                  <Avatar className="w-16 h-16">
                    <img
                      src={player.avatar}
                      alt={`${player.name} avatar`}
                      className="w-full h-full object-cover rounded-full"
                    />
                  </Avatar>

                  {/* Player Info */}
                  <div className="flex-grow">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-xl font-sans font-semibold text-foreground">
                        {player.name}
                      </h3>
                      <div className="flex gap-1">
                        {player.badges.map((badge, badgeIndex) => (
                          <span
                            key={badgeIndex}
                            className="text-lg"
                            title={badge}
                          >
                            {getBadgeEmoji(badge)}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center gap-6 mb-3">
                      <div className="text-sm text-gray-300 font-body">
                        Level {player.level}
                      </div>
                      <div className="text-sm text-gray-300 font-body">
                        {player.xp} XP
                      </div>
                    </div>

                    {/* XP Progress Bar */}
                    <div className="mb-2">
                      <div className="flex justify-between text-xs text-gray-400 mb-1">
                        <span>Level {player.level}</span>
                        <span>Level {player.level + 1}</span>
                      </div>
                      <Progress value={player.xp % 100} className="h-2" />
                    </div>
                  </div>

                  {/* Score */}
                  <div className="text-right">
                    <div className="text-2xl font-sans font-bold text-primary mb-1">
                      {player.totalScore.toLocaleString()}
                    </div>
                    <div className="text-sm text-gray-300 font-body">
                      Total Score
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Stats Summary */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-16"
        >
          <Card className="p-8 bg-card text-card-foreground border-border">
            <h2 className="text-2xl font-sans font-bold text-foreground mb-6 text-center">
              Competition Stats
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-accent mb-2">
                  {leaderboard.length}
                </div>
                <div className="text-gray-300 font-body">Total Players</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">
                  {Math.max(
                    ...leaderboard.map((p) => p.totalScore)
                  ).toLocaleString()}
                </div>
                <div className="text-gray-300 font-body">Highest Score</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-tertiary mb-2">
                  {Math.max(...leaderboard.map((p) => p.level))}
                </div>
                <div className="text-gray-300 font-body">Highest Level</div>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};
