import { create } from "zustand";
import type { WindowState } from "../types/window";
import type { Application } from "../types/application";
import type { SnapZone } from "../utils/windowSnap";
import type { FileNode } from "../types/filesystem";

interface WindowStore {
  windows: WindowState[];
  nextZIndex: number;
  activeWindowId: string | null;
  minimizeWindow: (id: string) => void;
  restoreWindow: (id: string) => void;
  toggleMaximize: (id: string) => void;

  focusWindow: (id: string) => void;

  openWindow: (app: Application, file?: FileNode) => string;
  closeWindow: (id: string) => void;

  moveWindow: (id: string, x: number, y: number) => void;

  resizeWindow: (
    id: string,
    width: number,
    height: number,
    x: number,
    y: number,
  ) => void;

  snapZone: SnapZone;
  setSnapZone: (zone: SnapZone) => void;

  snapWindow: (id: string, zone: "left" | "right" | null) => void;
}

export const useWindowStore = create<WindowStore>((set) => ({
  windows: [],
  nextZIndex: 1,
  activeWindowId: null,
  snapZone: null,

  openWindow: (app, file) => {
    const id = crypto.randomUUID();

    set((state) => ({
      windows: [
        ...state.windows,
        {
          id,
          appId: app.id,

          title: file?.name ?? app.name,

          position: app.defaultPosition ?? {
            x: 100 + (state.windows.length % 6) * 30,
            y: 60 + (state.windows.length % 6) * 30,
          },

          size: {
            ...app.defaultSize,
          },

          isMinimized: false,
          isMaximized: false,
          snapped: null,
          zIndex: state.nextZIndex,

          ...(file ? { file } : {}),
        },
      ],

      activeWindowId: id,
      nextZIndex: state.nextZIndex + 1,
    }));

    return id;
  },

  closeWindow: (id) => {
    set((state) => {
      const windows = state.windows.filter((window) => window.id !== id);

      if (state.activeWindowId !== id) {
        return { windows };
      }

      const nextWindow = windows
        .filter((window) => !window.isMinimized)
        .sort((a, b) => b.zIndex - a.zIndex)[0];

      return {
        windows,
        activeWindowId: nextWindow?.id ?? null,
      };
    });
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

  focusWindow: (id) => {
    set((state) => {
      if (state.activeWindowId === id) return state;

      return {
        windows: state.windows.map((window) =>
          window.id === id ? { ...window, zIndex: state.nextZIndex } : window,
        ),
        activeWindowId: id,
        nextZIndex: state.nextZIndex + 1,
      };
    });
  },

  minimizeWindow: (id) => {
    set((state) => {
      const windows = state.windows.map((window) =>
        window.id === id ? { ...window, isMinimized: true } : window,
      );

      const nextWindow = windows
        .filter((window) => !window.isMinimized)
        .sort((a, b) => b.zIndex - a.zIndex)[0];

      return {
        windows,
        activeWindowId: nextWindow?.id ?? null,
      };
    });
  },

  restoreWindow: (id) => {
    set((state) => ({
      windows: state.windows.map((window) =>
        window.id === id
          ? {
              ...window,
              isMinimized: false,
              zIndex: state.nextZIndex,
            }
          : window,
      ),

      activeWindowId: id,
      nextZIndex: state.nextZIndex + 1,
    }));
  },

  toggleMaximize: (id) => {
    set((state) => ({
      windows: state.windows.map((window) =>
        window.id === id
          ? {
              ...window,
              isMaximized: !window.isMaximized,
              snapped: null,
            }
          : window,
      ),
      snapZone: null,
    }));
  },

  setSnapZone: (zone) => {
    set((state) => {
      if (state.snapZone === zone) return state;

      return { snapZone: zone };
    });
  },

  snapWindow: (id, zone) => {
    set((state) => ({
      windows: state.windows.map((window) =>
        window.id === id
          ? {
              ...window,
              snapped: zone,
              isMaximized: false,
            }
          : window,
      ),
      snapZone: null,
    }));
  },
}));
