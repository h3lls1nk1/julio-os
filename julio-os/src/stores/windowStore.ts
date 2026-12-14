import { create } from "zustand";
import type { WindowState } from "../types/window";
import type { Application } from "../config/applications";

interface WindowStore {
  windows: WindowState[];
  nextZIndex: number;

  openWindow: (app: Application) => void;
  closeWindow: (id: string) => void;
}

export const useWindowStore = create<WindowStore>((set) => ({
  windows: [],
  nextZIndex: 1,

  openWindow: (app) => {
    set((state) => ({
      windows: [
        ...state.windows,
        {
          id: crypto.randomUUID(),
          appId: app.id,
          title: app.name,

          position: {
            x: 100,
            y: 100,
          },

          size: {
            width: 700,
            height: 450,
          },

          isMinimized: false,
          isMaximized: false,
          zIndex: state.nextZIndex,
        },
      ],

      nextZIndex: state.nextZIndex + 1,
    }));
  },

  closeWindow: (id) => {
    set((state) => ({
      windows: state.windows.filter((window) => window.id !== id),
    }));
  },
}));
