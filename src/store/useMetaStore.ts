import { create } from 'zustand';
import type { Ticket, Upgrades } from '../types';

interface MetaState {
  currentTicket: Ticket | null;
  upgrades: Upgrades;
  capital: number;
  setTicket: (ticket: Ticket | null) => void;
  purchaseUpgrade: (key: keyof Upgrades, cost: number) => void;
  addCapital: (amount: number) => void;
  deductCapital: (amount: number) => void;
}

export const useMetaStore = create<MetaState>((set) => ({
  currentTicket: null,
  upgrades: {
    vectorDB: false,
    rubberDuck: false,
    cloudflareVIP: false,
    promptIntern: false,
    espressoMachine: false,
  },
  capital: 50000, // Starting capital
  setTicket: (ticket) => set({ currentTicket: ticket }),
  purchaseUpgrade: (key, cost) => set((state) => {
    if (state.capital >= cost && !state.upgrades[key]) {
      return {
        capital: state.capital - cost,
        upgrades: { ...state.upgrades, [key]: true }
      };
    }
    return state;
  }),
  addCapital: (amount) => set((state) => ({ capital: state.capital + amount })),
  deductCapital: (amount) => set((state) => ({ capital: state.capital - amount })),
}));
