import { create } from "zustand";

interface GameScore {
  game: string;
  score: number;
  timestamp: number;
}

interface Player {
  id: string;
  name: string;
  avatar: string;
  level: number;
  xp: number;
  badges: string[];
  totalScore: number;
}

interface GameState {
  currentPlayer: Player;
  leaderboard: Player[];
  gameScores: GameScore[];
  isGameActive: boolean;
  currentGame: string | null;

  // Actions
  setCurrentPlayer: (player: Player) => void;
  updatePlayerScore: (game: string, score: number) => void;
  setGameActive: (active: boolean, game?: string) => void;
  addGameScore: (score: GameScore) => void;
  updateLeaderboard: () => void;
}

export const useGameStore = create<GameState>((set, get) => ({
  currentPlayer: {
    id: "1",
    name: "Anime Hero",
    avatar: "https://c.animaapp.com/mfwckxu5JELYsp/img/ai_1.png",
    level: 1,
    xp: 0,
    badges: [],
    totalScore: 0,
  },
  leaderboard: [
    {
      id: "1",
      name: "Anime Hero",
      avatar: "https://c.animaapp.com/mfwckxu5JELYsp/img/ai_1.png",
      level: 1,
      xp: 0,
      badges: [],
      totalScore: 0,
    },
    {
      id: "2",
      name: "Sakura Master",
      avatar: "https://placehold.co/64x64",
      level: 5,
      xp: 1250,
      badges: ["winner", "streak"],
      totalScore: 2500,
    },
    {
      id: "3",
      name: "Dragon Slayer",
      avatar: "https://placehold.co/64x64",
      level: 3,
      xp: 750,
      badges: ["fighter"],
      totalScore: 1800,
    },
  ],
  gameScores: [],
  isGameActive: false,
  currentGame: null,

  setCurrentPlayer: (player) => set({ currentPlayer: player }),

  updatePlayerScore: (game, score) => {
    const state = get();
    const updatedPlayer = {
      ...state.currentPlayer,
      totalScore: state.currentPlayer.totalScore + score,
      xp: state.currentPlayer.xp + score,
      level: Math.floor((state.currentPlayer.xp + score) / 100) + 1,
    };

    set({ currentPlayer: updatedPlayer });
    get().addGameScore({ game, score, timestamp: Date.now() });
    get().updateLeaderboard();
  },

  setGameActive: (active, game) =>
    set({ isGameActive: active, currentGame: game || null }),

  addGameScore: (score) => {
    const state = get();
    set({ gameScores: [...state.gameScores, score] });
  },

  updateLeaderboard: () => {
    const state = get();
    const updatedLeaderboard = state.leaderboard
      .map((player) =>
        player.id === state.currentPlayer.id ? state.currentPlayer : player
      )
      .sort((a, b) => b.totalScore - a.totalScore);

    set({ leaderboard: updatedLeaderboard });
  },
}));
