import React from "react";
import { Link } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { Play, Sparkles, Trophy, Users } from "lucide-react";
import { motion } from "framer-motion";

export const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-1">
      {/* Hero Section */}
      <section className="relative py-32 px-4 text-center">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-12"
          >
            <h1 className="text-5xl md:text-7xl font-sans font-bold text-foreground mb-6">
              Welcome to
              <span className="block text-gradient-2">Anime Playground</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-100 mb-8 max-w-3xl mx-auto font-body">
              Dive into an immersive world of anime-inspired mini-games, compete
              with friends, and climb the leaderboards!
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mb-16"
          >
            <img
              src="https://c.animaapp.com/mfwckxu5JELYsp/img/ai_1.png"
              alt="anime playground hero character"
              className="w-full max-w-2xl mx-auto rounded-2xl shadow-2xl animate-float"
              loading="lazy"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <Link to="/games">
              <Button
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-secondary hover:text-secondary-foreground text-lg px-8 py-4 rounded-2xl animate-glow font-label font-normal"
              >
                <Play className="w-6 h-6 mr-2" />
                Start Playing
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-32 px-4 bg-background">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-sans font-bold text-foreground mb-6">
              Why Choose{" "}
              <span className="text-gradient-1">Anime Playground</span>?
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto font-body">
              Experience the ultimate gaming destination with exciting features
              designed for anime lovers
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
            >
              <Card className="p-8 bg-card text-card-foreground border-border hover:glow-border transition-all duration-300 h-full">
                <div className="text-center">
                  <div className="w-16 h-16 bg-gradient-1 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Sparkles className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-sans font-semibold text-foreground mb-4">
                    Multiple Mini-Games
                  </h3>
                  <p className="text-gray-300 font-body">
                    Enjoy a variety of exciting games including Rock Paper
                    Scissors, Racing, and Gambling games with stunning anime
                    aesthetics.
                  </p>
                </div>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <Card className="p-8 bg-card text-card-foreground border-border hover:glow-border transition-all duration-300 h-full">
                <div className="text-center">
                  <div className="w-16 h-16 bg-gradient-2 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Trophy className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-sans font-semibold text-foreground mb-4">
                    Competitive Leaderboards
                  </h3>
                  <p className="text-gray-300 font-body">
                    Climb the ranks, earn badges, and showcase your skills on
                    our dynamic leaderboards with real-time updates.
                  </p>
                </div>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <Card className="p-8 bg-card text-card-foreground border-border hover:glow-border transition-all duration-300 h-full">
                <div className="text-center">
                  <div className="w-16 h-16 bg-tertiary rounded-full flex items-center justify-center mx-auto mb-6">
                    <Users className="w-8 h-8 text-tertiary-foreground" />
                  </div>
                  <h3 className="text-2xl font-sans font-semibold text-foreground mb-4">
                    Community Features
                  </h3>
                  <p className="text-gray-300 font-body">
                    Connect with fellow anime enthusiasts, share achievements,
                    and participate in community events and discussions.
                  </p>
                </div>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};
