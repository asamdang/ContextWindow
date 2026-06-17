import { create } from 'zustand';

interface SimulationState {
  shiftTimer: number; // Max 300 seconds (5 hours)
  totalLOC: number;
  isRunning: boolean;
  gameStatus: 'idle' | 'running' | 'paused' | 'shift_ended' | 'victory' | 'gameover';
  bossBattleActive: boolean;
  notifications: { id: string; title: string; message: string; type: 'error' | 'warning' | 'info' }[];
  addNotification: (title: string, message: string, type: 'error' | 'warning' | 'info') => void;
  removeNotification: (id: string) => void;
  startBossBattle: (ticket: any) => void;
  startSprint: () => void;
  pauseSprint: () => void;
  tick: (deltaTimeMs: number) => void;
  resetSprint: () => void;
  addLOC: (amount: number) => void;
  setGameStatus: (status: 'idle' | 'running' | 'gameover' | 'victory' | 'shift_ended') => void;
  hardFlush: () => void;
  extendContext: () => void;
}

export const useSimulationStore = create<SimulationState>((set) => ({
  shiftTimer: 300,
  totalLOC: 0,
  isRunning: false,
  gameStatus: 'idle',
  bossBattleActive: false,
  notifications: [],
  addNotification: (title, message, type) => set((state) => ({
    notifications: [...state.notifications, { id: Math.random().toString(36).substr(2, 9), title, message, type }]
  })),
  removeNotification: (id) => set((state) => ({
    notifications: state.notifications.filter(n => n.id !== id)
  })),
  startBossBattle: () => set({ bossBattleActive: true, shiftTimer: 3600, gameStatus: 'running', isRunning: true }),
  startSprint: () => set({ isRunning: true, gameStatus: 'running' }),
  pauseSprint: () => set({ isRunning: false }),
  resetSprint: () => set({ shiftTimer: 300, totalLOC: 0, isRunning: false, gameStatus: 'idle' }),
  addLOC: (amount: number) => set((state) => ({ totalLOC: state.totalLOC + amount })),
  setGameStatus: (status) => set({ gameStatus: status }),
  tick: (deltaTimeMs) => set((state) => {
    if (!state.isRunning) return state;
    
    const timeDeltaS = deltaTimeMs / 1000;
    const newTimer = Math.max(0, state.shiftTimer - timeDeltaS);
    
    return { shiftTimer: newTimer };
  }),
  hardFlush: () => set((state) => ({ 
    totalLOC: Math.floor(state.totalLOC * 0.85), // Lose 15% LOC
    shiftTimer: 300,
    isRunning: true
  })),
  extendContext: () => set({ shiftTimer: 360, isRunning: true }) // extend to 6 hours
}));
