import { create } from 'zustand';

export interface ReadingSession {
  sessionId: string;
  question: string;
  spread: 'three' | 'celtic' | 'custom';
  hmac: string;
  selectedPositions: Set<number>;
  revealedCards: Array<{
    position: number;
    cardId: number;
    name: string;
    orientation: 'upright' | 'reversed';
    imageUrl: string;
  }>;
  interpretation?: {
    analysis: string;
    model: string;
    tokensUsed: number;
    fingerprint: string;
  };
}

interface ReadingStore {
  currentSession: ReadingSession | null;
  isLoading: boolean;
  error: string | null;
  
  // Actions
  startSession: (sessionId: string, question: string, spread: 'three' | 'celtic' | 'custom', hmac: string) => void;
  selectPosition: (position: number) => void;
  revealCards: (cards: Array<{
    position: number;
    cardId: number;
    name: string;
    orientation: 'upright' | 'reversed';
    imageUrl: string;
  }>) => void;
  setInterpretation: (interpretation: {
    analysis: string;
    model: string;
    tokensUsed: number;
    fingerprint: string;
  }) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  reset: () => void;
}

export const useReadingStore = create<ReadingStore>((set, get) => ({
  currentSession: null,
  isLoading: false,
  error: null,

  startSession: (sessionId, question, spread, hmac) => {
    set({
      currentSession: {
        sessionId,
        question,
        spread,
        hmac,
        selectedPositions: new Set(),
        revealedCards: [],
      },
      error: null,
    });
  },

  selectPosition: (position) => {
    const { currentSession } = get();
    if (!currentSession) return;

    const newSelectedPositions = new Set(currentSession.selectedPositions);
    if (newSelectedPositions.has(position)) {
      newSelectedPositions.delete(position);
    } else {
      newSelectedPositions.add(position);
    }

    set({
      currentSession: {
        ...currentSession,
        selectedPositions: newSelectedPositions,
      },
    });
  },

  revealCards: (cards) => {
    const { currentSession } = get();
    if (!currentSession) return;

    set({
      currentSession: {
        ...currentSession,
        revealedCards: [...currentSession.revealedCards, ...cards],
      },
    });
  },

  setInterpretation: (interpretation) => {
    const { currentSession } = get();
    if (!currentSession) return;

    set({
      currentSession: {
        ...currentSession,
        interpretation,
      },
    });
  },

  setLoading: (loading) => {
    set({ isLoading: loading });
  },

  setError: (error) => {
    set({ error });
  },

  reset: () => {
    set({
      currentSession: null,
      isLoading: false,
      error: null,
    });
  },
}));
