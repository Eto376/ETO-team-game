import React, { useState } from "react";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Avatar } from "../components/ui/avatar";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "../components/ui/tabs";
import { Send, Heart, MessageCircle, Share2, Smile } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface Message {
  id: string;
  user: string;
  avatar: string;
  content: string;
  timestamp: Date;
  likes: number;
  replies: number;
}

interface ChatMessage {
  id: string;
  user: string;
  avatar: string;
  message: string;
  timestamp: Date;
}

export const Community: React.FC = () => {
  const [newPost, setNewPost] = useState("");
  const [chatMessage, setChatMessage] = useState("");
  const [posts, setPosts] = useState<Message[]>([
    {
      id: "1",
      user: "Sakura Master",
      avatar: "https://placehold.co/64x64",
      content: "Just hit level 10! The racing game is so addictive! 🏎️",
      timestamp: new Date(Date.now() - 1000 * 60 * 30),
      likes: 15,
      replies: 3,
    },
    {
      id: "2",
      user: "Dragon Slayer",
      avatar: "https://placehold.co/64x64",
      content:
        "Anyone else obsessed with the slot machine? Hit the jackpot twice today! 💎",
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2),
      likes: 8,
      replies: 7,
    },
    {
      id: "3",
      user: "Anime Hero",
      avatar: "https://c.animaapp.com/mfwckxu5JELYsp/img/ai_1.png",
      content:
        "Welcome to the ETO team game community! Share your achievements and connect with fellow players! ✨",
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24),
      likes: 42,
      replies: 12,
    },
  ]);

  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: "1",
      user: "Eto",
      avatar: "https://placehold.co/64x64",
      message: "Hey everyone! Great games today!",
      timestamp: new Date(Date.now() - 1000 * 60 * 5),
    },
    {
      id: "2",
      user: "Ankhaa",
      avatar: "https://placehold.co/64x64",
      message: "The new racing update is amazing!",
      timestamp: new Date(Date.now() - 1000 * 60 * 3),
    },
  ]);

  const handlePostSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPost.trim()) return;

    const post: Message = {
      id: Date.now().toString(),
      user: "You",
      avatar: "https://c.animaapp.com/mfwckxu5JELYsp/img/ai_1.png",
      content: newPost,
      timestamp: new Date(),
      likes: 0,
      replies: 0,
    };

    setPosts([post, ...posts]);
    setNewPost("");
  };

  const handleChatSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatMessage.trim()) return;

    const message: ChatMessage = {
      id: Date.now().toString(),
      user: "You",
      avatar: "https://c.animaapp.com/mfwckxu5JELYsp/img/ai_1.png",
      message: chatMessage,
      timestamp: new Date(),
    };

    setChatMessages([...chatMessages, message]);
    setChatMessage("");
  };

  const formatTimeAgo = (date: Date) => {
    const now = new Date();
    const diffInMinutes = Math.floor(
      (now.getTime() - date.getTime()) / (1000 * 60)
    );

    if (diffInMinutes < 1) return "Just now";
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`;
    return `${Math.floor(diffInMinutes / 1440)}d ago`;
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
            <span className="text-gradient-1">Community</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto font-body">
            Connect with fellow anime game enthusiasts, share your achievements,
            and chat in real-time!
          </p>
        </motion.div>

        <Tabs defaultValue="feed" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-8">
            <TabsTrigger value="feed" className="text-lg font-label">
              Community Feed
            </TabsTrigger>
            <TabsTrigger value="chat" className="text-lg font-label">
              Live Chat
            </TabsTrigger>
          </TabsList>

          <TabsContent value="feed" className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <Card className="p-6 bg-card text-card-foreground border-border">
                <form onSubmit={handlePostSubmit}>
                  <div className="flex gap-4">
                    <Avatar className="w-12 h-12">
                      <img
                        src="https://c.animaapp.com/mfwckxu5JELYsp/img/ai_1.png"
                        alt="Your avatar"
                        className="w-full h-full object-cover rounded-full"
                      />
                    </Avatar>
                    <div className="flex-grow">
                      <Input
                        value={newPost}
                        onChange={(e) => setNewPost(e.target.value)}
                        placeholder="Share your gaming achievements or thoughts..."
                        className="mb-4 bg-muted border-border text-foreground placeholder:text-gray-400"
                      />
                      <div className="flex justify-between items-center">
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          className="bg-transparent text-accent hover:bg-accent/10 hover:text-accent font-label font-normal"
                        >
                          <Smile className="w-4 h-4 mr-2" />
                          Add Emoji
                        </Button>
                        <Button
                          type="submit"
                          className="bg-primary text-primary-foreground hover:bg-secondary hover:text-secondary-foreground font-label font-normal"
                          disabled={!newPost.trim()}
                        >
                          <Send className="w-4 h-4 mr-2" />
                          Post
                        </Button>
                      </div>
                    </div>
                  </div>
                </form>
              </Card>
            </motion.div>

            {/* Posts Feed */}
            <div className="space-y-4">
              <AnimatePresence>
                {posts.map((post, index) => (
                  <motion.div
                    key={post.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <Card className="p-6 bg-card text-card-foreground border-border hover:glow-border transition-all duration-300">
                      <div className="flex gap-4">
                        <Avatar className="w-12 h-12">
                          <img
                            src={post.avatar}
                            alt={`${post.user} avatar`}
                            className="w-full h-full object-cover rounded-full"
                          />
                        </Avatar>
                        <div className="flex-grow">
                          <div className="flex items-center gap-2 mb-2">
                            <h3 className="font-sans font-semibold text-foreground">
                              {post.user}
                            </h3>
                            <span className="text-sm text-gray-400 font-body">
                              {formatTimeAgo(post.timestamp)}
                            </span>
                          </div>
                          <p className="text-foreground font-body mb-4">
                            {post.content}
                          </p>
                          <div className="flex items-center gap-6">
                            <Button
                              variant="ghost"
                              size="sm"
                              className="bg-transparent text-gray-400 hover:bg-destructive/10 hover:text-destructive font-label font-normal"
                            >
                              <Heart className="w-4 h-4 mr-2" />
                              {post.likes}
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              className="bg-transparent text-gray-400 hover:bg-tertiary/10 hover:text-tertiary font-label font-normal"
                            >
                              <MessageCircle className="w-4 h-4 mr-2" />
                              {post.replies}
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              className="bg-transparent text-gray-400 hover:bg-accent/10 hover:text-accent font-label font-normal"
                            >
                              <Share2 className="w-4 h-4 mr-2" />
                              Share
                            </Button>
                          </div>
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </TabsContent>

          <TabsContent value="chat" className="space-y-6">
            {/* Chat Container */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <Card className="bg-card text-card-foreground border-border">
                {/* Chat Messages */}
                <div className="h-96 overflow-y-auto p-6 space-y-4">
                  <AnimatePresence>
                    {chatMessages.map((message, index) => (
                      <motion.div
                        key={message.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                        transition={{ duration: 0.3 }}
                        className="flex gap-3"
                      >
                        <Avatar className="w-8 h-8">
                          <img
                            src={message.avatar}
                            alt={`${message.user} avatar`}
                            className="w-full h-full object-cover rounded-full"
                          />
                        </Avatar>
                        <div className="flex-grow">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-sans font-semibold text-foreground text-sm">
                              {message.user}
                            </span>
                            <span className="text-xs text-gray-400 font-body">
                              {formatTimeAgo(message.timestamp)}
                            </span>
                          </div>
                          <p className="text-foreground font-body">
                            {message.message}
                          </p>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>

                {/* Chat Input */}
                <div className="border-t border-border p-4">
                  <form onSubmit={handleChatSubmit} className="flex gap-3">
                    <Input
                      value={chatMessage}
                      onChange={(e) => setChatMessage(e.target.value)}
                      placeholder="Type your message..."
                      className="flex-grow bg-muted border-border text-foreground placeholder:text-gray-400"
                    />
                    <Button
                      type="submit"
                      className="bg-primary text-primary-foreground hover:bg-secondary hover:text-secondary-foreground font-label font-normal"
                      disabled={!chatMessage.trim()}
                    >
                      <Send className="w-4 h-4" />
                    </Button>
                  </form>
                </div>
              </Card>
            </motion.div>

            {/* Online Users */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <Card className="p-6 bg-card text-card-foreground border-border">
                <h3 className="text-lg font-sans font-semibold text-foreground mb-4">
                  Online Now
                </h3>
                <div className="flex flex-wrap gap-3">
                  {[
                    "Sakura Master",
                    "Dragon Slayer",
                    "Ninja Star",
                    "Anime Hero",
                  ].map((user, index) => (
                    <div
                      key={user}
                      className="flex items-center gap-2 bg-muted/50 rounded-full px-3 py-1"
                    >
                      <div className="w-2 h-2 bg-success rounded-full"></div>
                      <span className="text-sm font-body text-foreground">
                        {user}
                      </span>
                    </div>
                  ))}
                </div>
              </Card>
            </motion.div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};
