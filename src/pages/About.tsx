import React from "react";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Github, Twitter, Mail, Heart, Code, Gamepad2 } from "lucide-react";
import { motion } from "framer-motion";

export const About: React.FC = () => {
  const teamMembers = [
    {
      name: "Enkhtuguldur",
      role: "Lead Developer",
      avatar: "",
      description: "Front-end developer",
      social: {
        github: "Eto376",
        twitter: "#",
        email: "togoldortoogii376@gmail.com",
      },
    },
    {
      name: "Ankhtuya",
      role: "Developer",
      avatar: "",
      description: "Front-end developer",
      social: { github: "#", twitter: "#", email: "#" },
    },
    {
      name: "Denzendash",
      role: "Developer",
      avatar: "",
      description: "Front-end developer",
      social: {
        github: "#",
        twitter: "#",
        email: "#",
      },
    },
  ];

  const features = [
    {
      icon: Gamepad2,
      title: "Multiple Mini-Games",
      description:
        "Enjoy Rock Paper Scissors, Racing, and Gambling games with unique anime-inspired mechanics.",
    },
    {
      icon: Code,
      title: "Modern Technology",
      description:
        "Built with React, TypeScript, and Framer Motion for smooth animations and interactions.",
    },
    {
      icon: Heart,
      title: "Community Driven",
      description:
        "Connect with other players, share achievements, and compete on global leaderboards.",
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
            <span className="text-gradient-1">About</span> ETO team game
          </h1>
          <p className="text-xl text-gray-300 max-w-4xl mx-auto font-body leading-relaxed">
            Welcome to ETO team game
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <Card className="p-12 bg-gradient-1 text-white border-0">
            <div className="text-center">
              <h2 className="text-4xl font-sans font-bold mb-6">Our Mission</h2>
              <p className="text-xl font-body leading-relaxed max-w-4xl mx-auto">
                To create the ultimate anime-inspired gaming experience that
                brings together players from around the world. We believe in the
                power of games to connect people, inspire creativity, and
                provide endless entertainment through beautiful design and
                engaging gameplay.
              </p>
            </div>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <h2 className="text-4xl font-sans font-bold text-foreground text-center mb-12">
            What Makes Us <span className="text-gradient-2">Special</span>
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
              >
                <Card className="p-8 bg-card text-card-foreground border-border hover:glow-border transition-all duration-300 h-full">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-6">
                      <feature.icon className="w-8 h-8 text-primary-foreground" />
                    </div>
                    <h3 className="text-xl font-sans font-semibold text-foreground mb-4">
                      {feature.title}
                    </h3>
                    <p className="text-gray-300 font-body">
                      {feature.description}
                    </p>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Team Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <h2 className="text-4xl font-sans font-bold text-foreground text-center mb-12">
            Meet Our <span className="text-gradient-1">Team</span>
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
              >
                <Card className="p-8 bg-card text-card-foreground border-border hover:glow-border transition-all duration-300">
                  <div className="text-center">
                    <img
                      src={member.avatar}
                      alt={`${member.name} avatar`}
                      className="w-24 h-24 rounded-full mx-auto mb-6 ring-4 ring-primary/30"
                    />
                    <h3 className="text-xl font-sans font-semibold text-foreground mb-2">
                      {member.name}
                    </h3>
                    <p className="text-primary font-label font-medium mb-4">
                      {member.role}
                    </p>
                    <p className="text-gray-300 font-body mb-6 text-sm">
                      {member.description}
                    </p>
                    <div className="flex justify-center gap-3">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="bg-transparent text-gray-400 hover:bg-primary/10 hover:text-primary p-2 font-label font-normal"
                      >
                        <Github className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="bg-transparent text-gray-400 hover:bg-tertiary/10 hover:text-tertiary p-2 font-label font-normal"
                      >
                        <Twitter className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="bg-transparent text-gray-400 hover:bg-accent/10 hover:text-accent p-2 font-label font-normal"
                      >
                        <Mail className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Technology Stack */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <Card className="p-12 bg-card text-card-foreground border-border">
            <h2 className="text-4xl font-sans font-bold text-foreground text-center mb-8">
              Built With{" "}
              <span className="text-gradient-2">Modern Technology</span>
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 text-center">
              {[
                { name: "React", description: "UI Framework" },
                { name: "TypeScript", description: "Type Safety" },
                { name: "Framer Motion", description: "Animations" },
                { name: "Tailwind CSS", description: "Styling" },
                { name: "Zustand", description: "State Management" },
                { name: "ShadCN/UI", description: "Components" },
                { name: "Lucide Icons", description: "Icon Library" },
                { name: "React Router", description: "Navigation" },
              ].map((tech, index) => (
                <div key={tech.name} className="p-4">
                  <h3 className="font-sans font-semibold text-foreground mb-2">
                    {tech.name}
                  </h3>
                  <p className="text-sm text-gray-300 font-body">
                    {tech.description}
                  </p>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <Card className="p-12 bg-gradient-2 text-white border-0">
            <h2 className="text-4xl font-sans font-bold mb-6">
              Ready to Play?
            </h2>
            <p className="text-xl font-body mb-8 max-w-2xl mx-auto">
              Join thousands of players in the ultimate anime gaming experience.
              Start your journey today and become a legend!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-white text-gray-900 hover:bg-gray-100 hover:text-gray-900 font-label font-normal"
              >
                <Gamepad2 className="w-5 h-5 mr-2" />
                Start Playing
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="bg-transparent text-white border-white hover:bg-white hover:text-gray-900 font-label font-normal"
              >
                Join Community
              </Button>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};
