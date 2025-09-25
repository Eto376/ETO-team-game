import React, { useState } from "react";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import {
  Mail,
  MessageCircle,
  MapPin,
  Clock,
  Send,
  CheckCircle,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsSubmitted(true);
    setIsSubmitting(false);
    setFormData({ name: "", email: "", subject: "", message: "" });

    setTimeout(() => setIsSubmitted(false), 5000);
  };

  const contactInfo = [
    {
      icon: Mail,
      title: "Email Us",
      description: "Get in touch via email",
      details: "EToteamgame@gmail.com",
      color: "text-primary",
    },
    {
      icon: MessageCircle,
      title: "Live Chat",
      description: "Chat with our support team",
      details: "Available 24/7",
      color: "text-tertiary",
    },
    {
      icon: MapPin,
      title: "Location",
      description: "Visit our headquarters",
      details: "Mongolia , Ulaanbaatar",
      color: "text-accent",
    },
    {
      icon: Clock,
      title: "Response Time",
      description: "We typically respond within",
      details: "24 hours",
      color: "text-success",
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
            <span className="text-gradient-1">Get In Touch</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto font-body">
            Have questions, feedback, or suggestions? We'd love to hear from
            you! Reach out to our team and we'll get back to you as soon as
            possible.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Card className="p-8 bg-card text-card-foreground border-border">
              <h2 className="text-3xl font-sans font-bold text-foreground mb-6">
                Send us a Message
              </h2>

              <AnimatePresence>
                {isSubmitted && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="mb-6 p-4 bg-success/10 border border-success/30 rounded-lg flex items-center gap-3"
                  >
                    <CheckCircle className="w-5 h-5 text-success" />
                    <p className="text-success font-body">
                      Thank you! Your message has been sent successfully. We'll
                      get back to you soon!
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-label font-medium text-foreground mb-2"
                    >
                      Name *
                    </label>
                    <Input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      className="bg-muted border-border text-foreground placeholder:text-gray-400 focus:ring-primary focus:border-primary"
                      placeholder="Your full name"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-label font-medium text-foreground mb-2"
                    >
                      Email *
                    </label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      className="bg-muted border-border text-foreground placeholder:text-gray-400 focus:ring-primary focus:border-primary"
                      placeholder="your.email@example.com"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="subject"
                    className="block text-sm font-label font-medium text-foreground mb-2"
                  >
                    Subject *
                  </label>
                  <Input
                    id="subject"
                    name="subject"
                    type="text"
                    required
                    value={formData.subject}
                    onChange={handleInputChange}
                    className="bg-muted border-border text-foreground placeholder:text-gray-400 focus:ring-primary focus:border-primary"
                    placeholder="What's this about?"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-label font-medium text-foreground mb-2"
                  >
                    Message *
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    required
                    rows={6}
                    value={formData.message}
                    onChange={handleInputChange}
                    className="bg-muted border-border text-foreground placeholder:text-gray-400 focus:ring-primary focus:border-primary resize-none"
                    placeholder="Tell us more about your inquiry..."
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-primary text-primary-foreground hover:bg-secondary hover:text-secondary-foreground font-label font-normal disabled:opacity-50"
                  size="lg"
                >
                  <motion.div
                    animate={isSubmitting ? { rotate: 360 } : {}}
                    transition={{
                      duration: 1,
                      repeat: isSubmitting ? Infinity : 0,
                      ease: "linear",
                    }}
                  >
                    <Send className="w-5 h-5 mr-2" />
                  </motion.div>
                  {isSubmitting ? "Sending..." : "Send Message"}
                </Button>
              </form>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <h2 className="text-3xl font-sans font-bold text-foreground mb-8">
              Other Ways to <span className="text-gradient-2">Connect</span>
            </h2>

            {contactInfo.map((info, index) => (
              <motion.div
                key={info.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
              >
                <Card className="p-6 bg-card text-card-foreground border-border hover:glow-border transition-all duration-300">
                  <div className="flex items-start gap-4">
                    <div
                      className={`w-12 h-12 rounded-full bg-muted flex items-center justify-center ${info.color}`}
                    >
                      <info.icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-lg font-sans font-semibold text-foreground mb-2">
                        {info.title}
                      </h3>
                      <p className="text-gray-300 font-body mb-1">
                        {info.description}
                      </p>
                      <p className={`font-label font-medium ${info.color}`}>
                        {info.details}
                      </p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}

            {/* FAQ Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              <Card className="p-6 bg-gradient-1 text-white border-0">
                <h3 className="text-xl font-sans font-bold mb-4">
                  Frequently Asked Questions
                </h3>
                <div className="space-y-3 text-sm font-body">
                  <div>
                    <p className="font-semibold mb-1">
                      How do I reset my game progress?
                    </p>
                    <p className="opacity-90">
                      Visit your profile page and click the reset button.
                    </p>
                  </div>
                  <div>
                    <p className="font-semibold mb-1">
                      Can I play on mobile devices?
                    </p>
                    <p className="opacity-90">
                      Yes! Our games are fully responsive and mobile-friendly.
                    </p>
                  </div>
                  <div>
                    <p className="font-semibold mb-1">
                      How are leaderboards updated?
                    </p>
                    <p className="opacity-90">
                      Leaderboards update in real-time as you play and score
                      points.
                    </p>
                  </div>
                </div>
              </Card>
            </motion.div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mt-20"
        >
          <Card className="p-8 bg-card text-card-foreground border-border">
            <h2 className="text-3xl font-sans font-bold text-foreground text-center mb-8">
              <span className="text-gradient-1">Headquarters</span>
            </h2>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};
