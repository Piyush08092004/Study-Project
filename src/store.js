import { create } from 'zustand';

export const useStore = create((set) => ({
  // Global user properties
  streak: 12,
  points: 1240,
  level: 4,
  
  // Progress in modes
  gamesPlayed: 8,
  storiesRead: 5,
  newsArticlesRead: 15,
  
  // Unlocked items/badges
  badges: [
    { id: 'first_game', name: 'First Steps', icon: '🎮' },
    { id: 'book_worm', name: 'Book Worm', icon: '📚' },
    { id: 'curious', name: 'Curious Mind', icon: '🐘' },
  ],
  
  // Functions to update state
  incrementStreak: () => set((state) => ({ streak: state.streak + 1 })),
  addPoints: (amount) => set((state) => ({ points: state.points + amount })),
  unlockBadge: (badge) => set((state) => ({ 
    badges: state.badges.find(b => b.id === badge.id) ? state.badges : [...state.badges, badge]
  })),
}));
