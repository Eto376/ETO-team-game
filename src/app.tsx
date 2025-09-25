"use client";
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AppShell } from "./components/AppShell";
import { HomePage } from "./pages/HomePage";
import { GamesHub } from "./pages/GamesHub";
import { RockPaperScissorsGame } from "./pages/RockPaperScissorsGame";
import { RacingGame } from "./pages/RacingGame";
import { GamblingGame } from "./pages/GamblingGame";
import { Leaderboard } from "./pages/Leaderboard";
import { Profile } from "./pages/Profile";
import { Community } from "./pages/Community";
import { About } from "./pages/About";
import { Contact } from "./pages/Contact";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<AppShell />}>
          <Route index element={<HomePage />} />
          <Route path="games" element={<GamesHub />} />
          <Route
            path="games/rock-paper-scissors"
            element={<RockPaperScissorsGame />}
          />
          <Route path="games/racing" element={<RacingGame />} />
          <Route path="games/gambling" element={<GamblingGame />} />
          <Route path="leaderboard" element={<Leaderboard />} />
          <Route path="profile" element={<Profile />} />
          <Route path="community" element={<Community />} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
