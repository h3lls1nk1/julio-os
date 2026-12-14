import { create } from "zustand";
import type { WindowState } from "../types/window";
import type { Application } from "../config/applications";

interface WindowStore {
  windows: WindowState[];
  nextZIndex: number;

  openWindow: (app: Application) => void;
  closeWindow: (id: string) => void;

  moveWindow: (id: string, x: number, y: number) => void;

  resizeWindow: (
    id: string,
    width: number,
    height: number,
    x: number,
    y: number,
  ) => void;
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

  moveWindow: (id, x, y) => {
    set((state) => ({
      windows: state.windows.map((window) =>
        window.id === id
          ? {
              ...window,
              position: { x, y },
            }
          : window,
      ),
    }));
  },

  resizeWindow: (id, width, height, x, y) => {
    set((state) => ({
      windows: state.windows.map((window) =>
        window.id === id
          ? {
              ...window,
              size: { width, height },
              position: { x, y },
            }
          : window,
      ),
    }));
  },
}));
