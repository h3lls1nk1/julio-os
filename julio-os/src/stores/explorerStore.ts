import { create } from "zustand";

interface NavigationRequest {
  id: string;
  path: string;
}

interface ExplorerStore {
  requests: Record<string, NavigationRequest>;

  requestNavigation: (windowId: string, path: string) => void;

  clearRequest: (windowId: string, requestId: string) => void;
}

export const useExplorerStore = create<ExplorerStore>((set) => ({
  requests: {},

  requestNavigation: (windowId, path) => {
    set((state) => ({
      requests: {
        ...state.requests,

        [windowId]: {
          id: crypto.randomUUID(),
          path,
        },
      },
    }));
  },

  clearRequest: (windowId, requestId) => {
    set((state) => {
      if (state.requests[windowId]?.id !== requestId) {
        return state;
      }

      const requests = { ...state.requests };

      delete requests[windowId];

      return { requests };
    });
  },
}));
